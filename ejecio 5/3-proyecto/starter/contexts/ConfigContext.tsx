// ============================================
// PROYECTO FINANCIERO: ConfigContext
// Archivo: contexts/ConfigContext.tsx
// ============================================

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react';

// ============================================
// TIPOS
// ============================================

interface ConfigState {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  density: 'compact' | 'normal' | 'spacious';
  notifications: {
    email: boolean;
    push: boolean;
    sound: boolean;
  };
}

type ConfigAction =
  | { type: 'SET_THEME'; payload: ConfigState['theme'] }
  | { type: 'SET_FONT_SIZE'; payload: ConfigState['fontSize'] }
  | { type: 'SET_DENSITY'; payload: ConfigState['density'] }
  | {
      type: 'SET_NOTIFICATION';
      payload: {
        key: keyof ConfigState['notifications'];
        value: boolean;
      };
    }
  | { type: 'RESET' };

// ============================================
// CONSTANTES
// ============================================

const STORAGE_KEY = 'financial-app-config';

const defaultConfig: ConfigState = {
  theme: 'system',
  fontSize: 'medium',
  density: 'normal',
  notifications: {
    email: true,
    push: true,
    sound: false,
  },
};

// ============================================
// REDUCER
// ============================================

const configReducer = (
  state: ConfigState,
  action: ConfigAction,
): ConfigState => {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };

    case 'SET_FONT_SIZE':
      return { ...state, fontSize: action.payload };

    case 'SET_DENSITY':
      return { ...state, density: action.payload };

    case 'SET_NOTIFICATION':
      return {
        ...state,
        notifications: {
          ...state.notifications,
          [action.payload.key]: action.payload.value,
        },
      };

    case 'RESET':
      return defaultConfig;

    default:
      return state;
  }
};

// ============================================
// CONTEXT
// ============================================

interface ConfigContextValue extends ConfigState {
  setTheme: (theme: ConfigState['theme']) => void;
  setFontSize: (size: ConfigState['fontSize']) => void;
  setDensity: (density: ConfigState['density']) => void;
  setNotification: (
    key: keyof ConfigState['notifications'],
    value: boolean,
  ) => void;
  reset: () => void;
}

const ConfigContext = createContext<ConfigContextValue | undefined>(
  undefined,
);

// ============================================
// HOOK
// ============================================

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider');
  }
  return context;
};

// ============================================
// PROVIDER
// ============================================

interface ConfigProviderProps {
  children: ReactNode;
}

export const ConfigProvider = ({ children }: ConfigProviderProps) => {
  // Inicialización desde localStorage
  const initializer = (): ConfigState => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultConfig;
    } catch {
      return defaultConfig;
    }
  };

  const [state, dispatch] = useReducer(configReducer, defaultConfig, initializer);

  // Persistencia
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Aplicar tema al DOM
  useEffect(() => {
    const root = document.documentElement;

    const resolvedTheme =
      state.theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : state.theme;

    root.setAttribute('data-theme', resolvedTheme);
  }, [state.theme]);

  // Detectar cambios del sistema
  useEffect(() => {
    if (state.theme !== 'system') return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const listener = () => {
      const root = document.documentElement;
      root.setAttribute('data-theme', media.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [state.theme]);

  // ============================================
  // ACTIONS
  // ============================================

  const setTheme = (theme: ConfigState['theme']) =>
    dispatch({ type: 'SET_THEME', payload: theme });

  const setFontSize = (size: ConfigState['fontSize']) =>
    dispatch({ type: 'SET_FONT_SIZE', payload: size });

  const setDensity = (density: ConfigState['density']) =>
    dispatch({ type: 'SET_DENSITY', payload: density });

  const setNotification = (
    key: keyof ConfigState['notifications'],
    value: boolean,
  ) =>
    dispatch({
      type: 'SET_NOTIFICATION',
      payload: { key, value },
    });

  const reset = () => dispatch({ type: 'RESET' });

  return (
    <ConfigContext.Provider
      value={{
        ...state,
        setTheme,
        setFontSize,
        setDensity,
        setNotification,
        reset,
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
};
