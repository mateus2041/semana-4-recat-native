// ============================================
// COMPONENTE: ItemCard (Financiero)
// ============================================
// Muestra una tarjeta con la información de un registro financiero

import React from 'react';
import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onDelete?: (id: number) => void;
  onView?: (id: number) => void;
}

/**
 * Tarjeta de elemento financiero
 * (Ej: transacción, inversión, activo)
 */
export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  onDelete,
  onView,
}) => {
  return (
    <div className="item-card">
      {/* Nombre del registro */}
      <h3>{item.name}</h3>

      {/* Categoría (ej: ingreso, gasto, inversión) */}
      <span className={`badge ${item.category}`}>
        {item.category}
      </span>

      {/* Monto (antes "price") */}
      <p className="price">
        ${item.price.toFixed(2)}
      </p>

      {/* Indicador (antes "rating" → puede ser rendimiento o prioridad) */}
      <p className="rating">
        📊 {item.rating}
      </p>

      {/* Estado (ej: activo/inactivo) */}
      {item.isAvailable ? (
        <span className="status available">✅ Activo</span>
      ) : (
        <span className="status unavailable">❌ Inactivo</span>
      )}

      {/* Acciones */}
      <div className="actions">
        {onView && (
          <button onClick={() => onView(item.id)}>
            Ver detalles
          </button>
        )}
        {onDelete && (
          <button onClick={() => onDelete(item.id)}>
            Eliminar
          </button>
        )}
      </div>
    </div>
  );
};
