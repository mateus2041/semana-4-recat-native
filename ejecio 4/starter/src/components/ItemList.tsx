// ============================================
// COMPONENTE: ItemList (Financiero)
// ============================================
// Renderiza la lista de registros financieros

import React from 'react';
import { Item } from '../types';
import { ItemCard } from './ItemCard';
import { EmptyState } from './EmptyState';

interface ItemListProps {
  items: Item[];
  isLoading?: boolean;
  error?: string | null;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
  onClearFilters?: () => void;
}

/**
 * Lista de elementos del catálogo financiero
 */
export const ItemList: React.FC<ItemListProps> = ({
  items,
  isLoading = false,
  error = null,
  onDelete,
  onView,
  onClearFilters,
}) => {
  // 1. Estado de carga
  if (isLoading) {
    return <div className="loading">⏳ Cargando datos financieros...</div>;
  }

  // 2. Estado de error
  if (error) {
    return (
      <div className="error">
        <p>❌ {error}</p>
      </div>
    );
  }

  // 3. Estado vacío
  if (items.length === 0) {
    return (
      <EmptyState
        message="No hay registros financieros que coincidan con los filtros"
        onClearFilters={onClearFilters}
      />
    );
  }

  // 4. Lista de registros
  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id} // clave única
          item={item}
          onDelete={onDelete}
          onView={onView}
        />
      ))}
    </div>
  );
};