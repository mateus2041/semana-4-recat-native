// ============================================
// PROYECTO FINANCIERO: FinancialCard Component
// Archivo: components/FinancialCard/FinancialCard.tsx
// ============================================

import {
  createContext,
  useContext,
  type ReactNode,
  type CSSProperties,
} from 'react';

// ============================================
// CONTEXT INTERNO
// ============================================

interface FinancialCardContextValue {
  variant?: 'default' | 'outlined' | 'elevated';
}

const FinancialCardContext = createContext<
  FinancialCardContextValue | undefined
>(undefined);

const useFinancialCard = () => {
  const context = useContext(FinancialCardContext);
  if (!context) {
    throw new Error('FinancialCard components must be used within FinancialCard');
  }
  return context;
};

// ============================================
// CARD ROOT
// ============================================

interface FinancialCardRootProps {
  children: ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  className?: string;
  style?: CSSProperties;
}

const FinancialCardRoot = ({
  children,
  variant = 'default',
  className = '',
  style,
}: FinancialCardRootProps) => {
  const baseStyles: CSSProperties = {
    borderRadius: '12px',
    padding: '16px',
    background: '#ffffff',
    transition: 'all 0.2s ease',
  };

  const variants: Record<string, CSSProperties> = {
    default: {
      border: '1px solid #e5e7eb',
    },
    outlined: {
      border: '2px solid #10b981',
    },
    elevated: {
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    },
  };

  return (
    <FinancialCardContext.Provider value={{ variant }}>
      <div
        className={className}
        style={{ ...baseStyles, ...variants[variant], ...style }}
      >
        {children}
      </div>
    </FinancialCardContext.Provider>
  );
};

// ============================================
// CARD HEADER
// ============================================

interface FinancialCardHeaderProps {
  children: ReactNode;
  className?: string;
}

const FinancialCardHeader = ({
  children,
  className = '',
}: FinancialCardHeaderProps) => {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CARD TITLE
// ============================================

interface FinancialCardTitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const FinancialCardTitle = ({
  children,
  as: Tag = 'h3',
}: FinancialCardTitleProps) => {
  return (
    <Tag
      style={{
        margin: 0,
        fontWeight: 600,
        color: '#111827',
      }}
    >
      {children}
    </Tag>
  );
};

// ============================================
// CARD ACTIONS
// ============================================

interface FinancialCardActionsProps {
  children: ReactNode;
}

const FinancialCardActions = ({ children }: FinancialCardActionsProps) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '8px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CARD BODY
// ============================================

interface FinancialCardBodyProps {
  children: ReactNode;
  className?: string;
}

const FinancialCardBody = ({
  children,
  className = '',
}: FinancialCardBodyProps) => {
  return (
    <div
      className={className}
      style={{
        fontSize: '14px',
        color: '#374151',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// CARD FOOTER
// ============================================

interface FinancialCardFooterProps {
  children: ReactNode;
  className?: string;
}

const FinancialCardFooter = ({
  children,
  className = '',
}: FinancialCardFooterProps) => {
  return (
    <div
      className={className}
      style={{
        marginTop: '16px',
        borderTop: '1px solid #e5e7eb',
        paddingTop: '12px',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// COMPOUND COMPONENT EXPORT
// ============================================

export const FinancialCard = Object.assign(FinancialCardRoot, {
  Header: FinancialCardHeader,
  Title: FinancialCardTitle,
  Actions: FinancialCardActions,
  Body: FinancialCardBody,
  Footer: FinancialCardFooter,
});
