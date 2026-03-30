// ============================================
// COMPONENTE: EmptyState (Financiero)
// ============================================
// Muestra mensaje cuando no hay registros financieros

import React from 'react';

interface EmptyStateProps {
  message?: string;
  onClearFilters?: () => void;
}

/**
 * Estado vacío del catálogo financiero
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No se encontraron registros financieros',
  onClearFilters,
}) => {
  return (
    <div className="empty-state">
      <span className="icon">💸</span>
      <h3>Sin resultados financieros</h3>
      <p>{message}</p>

      {/* Botón condicional para limpiar filtros */}
      {onClearFilters && (
        <button
          onClick={onClearFilters}
          className="btn-clear">
          Limpiar filtros
        </button>
      )}
    </div>
  );
};
