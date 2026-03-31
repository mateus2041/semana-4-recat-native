// ============================================
// PROYECTO FINANCIERO: SettingsPanel Component
// Archivo: components/SettingsPanel/SettingsPanel.tsx
// ============================================

import { type CSSProperties } from 'react';
// import { useConfig } from '../../contexts/ConfigContext';
import { FinancialCard as Card } from '../FinancialCard/FinancialCard';

// ============================================
// MOCK CONFIG (reemplazar con useConfig real)
// ============================================

const useConfig = () => {
  return {
    theme: 'light',
    setTheme: (v: string) => console.log('theme:', v),
    fontSize: 'medium',
    setFontSize: (v: string) => console.log('fontSize:', v),
    density: 'normal',
    setDensity: (v: string) => console.log('density:', v),
    notifications: {
      email: true,
      push: false,
      sound: true,
    },
    setNotification: (key: string, value: boolean) =>
      console.log(key, value),
    reset: () => console.log('reset config'),
  };
};

// ============================================
// THEME SELECTOR
// ============================================

const ThemeSelector = () => {
  const { theme, setTheme } = useConfig();

  const options = ['light', 'dark', 'system'];

  return (
    <Card>
      <Card.Header>
        <Card.Title>🎨 Tema</Card.Title>
      </Card.Header>
      <Card.Body>
        <div style={row}>
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => setTheme(opt)}
              style={{
                ...button,
                background: theme === opt ? '#10b981' : '#e5e7eb',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

// ============================================
// FONT SIZE SELECTOR
// ============================================

const FontSizeSelector = () => {
  const { fontSize, setFontSize } = useConfig();

  const options = ['small', 'medium', 'large'];

  return (
    <Card>
      <Card.Header>
        <Card.Title>🔤 Tamaño de Texto</Card.Title>
      </Card.Header>
      <Card.Body>
        <div style={row}>
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => setFontSize(opt)}
              style={{
                ...button,
                background: fontSize === opt ? '#10b981' : '#e5e7eb',
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        <p style={{ marginTop: 12 }}>
          Vista previa del texto financiero 💵
        </p>
      </Card.Body>
    </Card>
  );
};

// ============================================
// DENSITY SELECTOR
// ============================================

const DensitySelector = () => {
  const { density, setDensity } = useConfig();

  const options = ['compact', 'normal', 'spacious'];

  return (
    <Card>
      <Card.Header>
        <Card.Title>📐 Densidad</Card.Title>
      </Card.Header>
      <Card.Body>
        <div style={row}>
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => setDensity(opt)}
              style={{
                ...button,
                background: density === opt ? '#10b981' : '#e5e7eb',
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
};

// ============================================
// NOTIFICATION SETTINGS
// ============================================

const NotificationSettings = () => {
  const { notifications, setNotification } = useConfig();

  return (
    <Card>
      <Card.Header>
        <Card.Title>🔔 Notificaciones</Card.Title>
      </Card.Header>
      <Card.Body>
        {Object.entries(notifications).map(([key, value]) => (
          <label key={key} style={toggleRow}>
            <span>{key}</span>
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => setNotification(key, e.target.checked)}
            />
          </label>
        ))}
      </Card.Body>
    </Card>
  );
};

// ============================================
// RESET BUTTON
// ============================================

const ResetSettings = () => {
  const { reset } = useConfig();

  return (
    <button onClick={reset} style={resetButton}>
      Restaurar valores por defecto
    </button>
  );
};

// ============================================
// SETTINGS PANEL PRINCIPAL
// ============================================

export const SettingsPanel = () => {
  return (
    <div style={container}>
      <h2 style={{ marginBottom: 16 }}>⚙️ Configuración Financiera</h2>

      <ThemeSelector />
      <FontSizeSelector />
      <DensitySelector />
      <NotificationSettings />
      <ResetSettings />
    </div>
  );
};

// ============================================
// STYLES
// ============================================

const container: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  maxWidth: '500px',
};

const row: CSSProperties = {
  display: 'flex',
  gap: '8px',
};

const button: CSSProperties = {
  padding: '8px 12px',
  borderRadius: '6px',
  border: 'none',
  cursor: 'pointer',
};

const toggleRow: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '8px',
};

const resetButton: CSSProperties = {
  marginTop: '12px',
  padding: '10px',
  borderRadius: '6px',
  background: '#ef4444',
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
};
