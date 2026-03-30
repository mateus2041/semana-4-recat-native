// ============================================
// COMPONENTE: FilterPanel (Financiero)
// ============================================
// Panel con filtros para registros financieros

import React from 'react';
import { Category } from '../types';
import { categories } from '../data/items';

interface FilterPanelProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  showOnlyAvailable: boolean;
  onAvailableChange: (value: boolean) => void;
  onClearFilters: () => void;
}

/**
 * Panel de filtros del catálogo financiero
 */
export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedCategory,
  onCategoryChange,
  showOnlyAvailable,
  onAvailableChange,
  onClearFilters,
}) => {
  return (
    <div className="filter-panel">
      {/* Selector de categoría (ingresos, gastos, inversiones, etc.) */}
      <div className="filter-group">
        <label htmlFor="category">Tipo de registro:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value as Category)}
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Checkbox de disponibilidad (ej: activos vigentes) */}
      <div className="filter-group">
        <label>
          <input
            type="checkbox"
            checked={showOnlyAvailable}
            onChange={(e) => onAvailableChange(e.target.checked)}
          />
          Solo registros activos
        </label>
      </div>

      {/* Botón limpiar filtros */}
      <button onClick={onClearFilters} className="btn-clear">
        🔄 Limpiar filtros
      </button>
    </div>
  );
};
