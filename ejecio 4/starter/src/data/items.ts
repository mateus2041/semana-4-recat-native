// ============================================
// DATOS MOCK FINANCIEROS
// ============================================
// Adaptación de datos al dominio financiero (transacciones, inversiones, activos)

import { Item } from '../types';

// Registros financieros de ejemplo
export const items: Item[] = [
  {
    id: 1,
    name: 'Depósito Inicial',
    category: 'income', // ingreso
    price: 1000.00,
    rating: 5, // prioridad o rendimiento
    isAvailable: true, // activo
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    name: 'Compra Acciones XYZ',
    category: 'investment',
    price: 500.00,
    rating: 4.8,
    isAvailable: true,
    createdAt: '2024-02-20',
  },
  {
    id: 3,
    name: 'Pago Factura Luz',
    category: 'expense',
    price: 120.00,
    rating: 4.2,
    isAvailable: false,
    createdAt: '2024-01-10',
  },
  {
    id: 4,
    name: 'Inversión Fondo A',
    category: 'investment',
    price: 1500.00,
    rating: 4.9,
    isAvailable: true,
    createdAt: '2024-03-05',
  },
  {
    id: 5,
    name: 'Compra Material Oficina',
    category: 'expense',
    price: 250.00,
    rating: 4.0,
    isAvailable: true,
    createdAt: '2024-02-15',
  },
  {
    id: 6,
    name: 'Dividendos Recibidos',
    category: 'income',
    price: 300.00,
    rating: 4.6,
    isAvailable: false,
    createdAt: '2024-01-25',
  },
  {
    id: 7,
    name: 'Pago Suscripción Software',
    category: 'expense',
    price: 50.00,
    rating: 3.9,
    isAvailable: true,
    createdAt: '2024-03-10',
  },
  {
    id: 8,
    name: 'Compra Bonos Corporativos',
    category: 'investment',
    price: 800.00,
    rating: 4.7,
    isAvailable: true,
    createdAt: '2024-02-28',
  },
];

// Categorías financieras
export const categories = [
  { value: 'all', label: 'Todos los registros' },
  { value: 'income', label: '💵 Ingresos' },
  { value: 'expense', label: '🧾 Gastos' },
  { value: 'investment', label: '📈 Inversiones' },
];

// Opciones de ordenamiento financieras
export const sortOptions = [
  { value: 'name-asc', label: 'Nombre (A-Z)' },
  { value: 'name-desc', label: 'Nombre (Z-A)' },
  { value: 'price-asc', label: 'Monto (menor a mayor)' },
  { value: 'price-desc', label: 'Monto (mayor a menor)' },
  { value: 'rating', label: 'Prioridad / Rendimiento' },
];
