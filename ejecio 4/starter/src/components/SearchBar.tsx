// ============================================
// COMPONENTE: SearchBar (Financiero)
// ============================================
// Barra de búsqueda en tiempo real para registros financieros

import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/**
 * Barra de búsqueda
 */
export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Buscar transacciones, activos o inversiones...',
}) => {
  return (
    <div className="search-bar">
      {/* Input de búsqueda */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />

      {/* Botón para limpiar */}
      {value && (
        <button
          onClick={() => onChange('')}
          className="clear-button"
          aria-label="Limpiar búsqueda"
        >
          ✕
        </button>
      )}
    </div>
  );
};
