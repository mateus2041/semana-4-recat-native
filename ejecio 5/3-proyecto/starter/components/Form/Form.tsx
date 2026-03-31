// ============================================
// PROYECTO FINANCIERO: FinancialForm Component
// Archivo: components/FinancialForm/FinancialForm.tsx
// ============================================

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type FormEvent,
  type InputHTMLAttributes,
} from 'react';

// ============================================
// CONTEXT INTERNO
// ============================================

interface FinancialFormContextValue {
  values: Record<string, string>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  setValue: (name: string, value: string) => void;
  setError: (name: string, error: string) => void;
  setTouched: (name: string) => void;
}

const FinancialFormContext = createContext<
  FinancialFormContextValue | undefined
>(undefined);

const useFinancialForm = () => {
  const context = useContext(FinancialFormContext);
  if (!context) {
    throw new Error('Form components must be used within FinancialForm');
  }
  return context;
};

// ============================================
// FIELD CONTEXT
// ============================================

interface FieldContextValue {
  name: string;
}

const FieldContext = createContext<FieldContextValue | undefined>(undefined);

const useField = () => {
  const context = useContext(FieldContext);
  if (!context) {
    throw new Error('Field components must be used within Form.Field');
  }
  return context;
};

// ============================================
// FORM ROOT
// ============================================

interface FinancialFormRootProps {
  children: ReactNode;
  onSubmit: (values: Record<string, string>) => void;
  initialValues?: Record<string, string>;
}

const FinancialFormRoot = ({
  children,
  onSubmit,
  initialValues = {},
}: FinancialFormRootProps) => {
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouchedState] = useState<Record<string, boolean>>({});

  const setValue = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const setError = (name: string, error: string) => {
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const setTouched = (name: string) => {
    setTouchedState((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <FinancialFormContext.Provider
      value={{ values, errors, touched, setValue, setError, setTouched }}
    >
      <form onSubmit={handleSubmit}>{children}</form>
    </FinancialFormContext.Provider>
  );
};

// ============================================
// FORM FIELD
// ============================================

interface FinancialFormFieldProps {
  children: ReactNode;
  name: string;
}

const FinancialFormField = ({
  children,
  name,
}: FinancialFormFieldProps) => {
  return (
    <FieldContext.Provider value={{ name }}>
      <div style={{ marginBottom: '12px' }}>{children}</div>
    </FieldContext.Provider>
  );
};

// ============================================
// FORM LABEL
// ============================================

interface FinancialFormLabelProps {
  children: ReactNode;
  required?: boolean;
}

const FinancialFormLabel = ({
  children,
  required,
}: FinancialFormLabelProps) => {
  const { name } = useField();

  return (
    <label
      htmlFor={name}
      style={{
        display: 'block',
        marginBottom: '4px',
        fontWeight: 500,
      }}
    >
      {children} {required && <span style={{ color: 'red' }}>*</span>}
    </label>
  );
};

// ============================================
// FORM INPUT
// ============================================

interface FinancialFormInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {}

const FinancialFormInput = (props: FinancialFormInputProps) => {
  const { name } = useField();
  const { values, setValue, setTouched } = useFinancialForm();

  return (
    <input
      {...props}
      id={name}
      name={name}
      value={values[name] || ''}
      onChange={(e) => setValue(name, e.target.value)}
      onBlur={() => setTouched(name)}
      style={{
        width: '100%',
        padding: '8px',
        borderRadius: '6px',
        border: '1px solid #d1d5db',
      }}
    />
  );
};

// ============================================
// FORM ERROR
// ============================================

interface FinancialFormErrorProps {
  children?: ReactNode;
}

const FinancialFormError = ({ children }: FinancialFormErrorProps) => {
  const { name } = useField();
  const { errors, touched } = useFinancialForm();

  const error = errors[name];

  if (!error || !touched[name]) return null;

  return (
    <span
      style={{
        color: '#ef4444',
        fontSize: '12px',
      }}
    >
      {children || error}
    </span>
  );
};

// ============================================
// FORM ACTIONS
// ============================================

interface FinancialFormActionsProps {
  children: ReactNode;
}

const FinancialFormActions = ({
  children,
}: FinancialFormActionsProps) => {
  return (
    <div
      style={{
        marginTop: '16px',
        display: 'flex',
        gap: '8px',
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// FORM SUBMIT
// ============================================

interface FinancialFormSubmitProps {
  children: ReactNode;
  disabled?: boolean;
}

const FinancialFormSubmit = ({
  children,
  disabled,
}: FinancialFormSubmitProps) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      style={{
        padding: '10px 16px',
        borderRadius: '6px',
        background: '#10b981',
        color: '#fff',
        border: 'none',
        cursor: 'pointer',
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
};

// ============================================
// COMPOUND COMPONENT EXPORT
// ============================================

export const FinancialForm = Object.assign(FinancialFormRoot, {
  Field: FinancialFormField,
  Label: FinancialFormLabel,
  Input: FinancialFormInput,
  Error: FinancialFormError,
  Actions: FinancialFormActions,
  Submit: FinancialFormSubmit,
});
