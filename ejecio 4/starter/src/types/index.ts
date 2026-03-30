// ============================================
// TIPOS E INTERFACES FINANCIEROS
// ============================================
// Adaptación de tipos al dominio financiero (transacciones, inversiones, activos)

export interface Item {
  id: number;
  name: string;
  category: 'income' | 'expense' | 'investment'; // Tipo de registro financiero
  price: number; // Monto de la transacción
  rating: number; // Prioridad o rendimiento
  isAvailable: boolean; // Activo o inactivo
  createdAt: string; // Fecha de registro
}

// Categorías financieras
export type Category = 'all' | 'income' | 'expense' | 'investment';

// Opciones de ordenamiento
export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'price-asc'
  | 'price-desc'
  | 'rating';

// Estado de los filtros
export interface FilterState {
  searchTerm: string;
  category: Category;
  showOnlyAvailable: boolean; // Solo activos
  sortBy: SortOption;
  minPrice?: number;
  maxPrice?: number;
}