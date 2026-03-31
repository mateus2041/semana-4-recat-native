// ============================================
// PROYECTO FINANCIERO: FinancialLayout Component
// Archivo: components/FinancialLayout/FinancialLayout.tsx
// ============================================

import { type ReactNode, type CSSProperties } from 'react';
// import { useConfig } from '../../contexts/ConfigContext';

// ============================================
// LAYOUT PROPS
// ============================================

interface FinancialLayoutProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

// ============================================
// LAYOUT COMPONENT
// ============================================

export const FinancialLayout = ({
  children,
  sidebar,
}: FinancialLayoutProps) => {
  // Simulación de configuración global (puedes conectar useConfig aquí)
  const theme: 'light' | 'dark' = 'light';
  const fontSize: 'small' | 'medium' | 'large' = 'medium';
  const density: 'compact' | 'normal' | 'spacious' = 'normal';

  // ============================================
  // CONFIGURACIONES DINÁMICAS
  // ============================================

  const getFontSizeValue = () => {
    switch (fontSize) {
      case 'small':
        return '14px';
      case 'medium':
        return '16px';
      case 'large':
        return '18px';
      default:
        return '16px';
    }
  };

  const getPaddingValue = () => {
    switch (density) {
      case 'compact':
        return '8px';
      case 'normal':
        return '16px';
      case 'spacious':
        return '24px';
      default:
        return '16px';
    }
  };

  const themeStyles: Record<string, CSSProperties> = {
    light: {
      background: '#f9fafb',
      color: '#111827',
    },
    dark: {
      background: '#111827',
      color: '#f9fafb',
    },
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div
      data-theme={theme}
      style={{
        ...themeStyles[theme],
        fontSize: getFontSizeValue(),
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* HEADER FINANCIERO */}
      <header
        style={{
          padding: getPaddingValue(),
          borderBottom: '1px solid #e5e7eb',
          fontWeight: 600,
        }}
      >
        💰 Financial Dashboard
      </header>

      {/* MAIN CONTENT */}
      <main
        style={{
          display: 'flex',
          flex: 1,
        }}
      >
        {/* SIDEBAR */}
        {sidebar && (
          <aside
            style={{
              width: '250px',
              padding: getPaddingValue(),
              borderRight: '1px solid #e5e7eb',
              background: theme === 'dark' ? '#1f2937' : '#ffffff',
            }}
          >
            {sidebar}
          </aside>
        )}

        {/* CONTENT */}
        <div
          style={{
            flex: 1,
            padding: getPaddingValue(),
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
};
