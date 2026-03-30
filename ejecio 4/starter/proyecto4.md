# Resumen del Proyecto: Catálogo Financiero en React

## Estructura de Archivos

/src
├─ /components
│ ├─ Catalog.tsx → Componente principal del catálogo financiero
│ ├─ ItemCard.tsx → Tarjeta para cada registro financiero
│ ├─ ItemList.tsx → Lista de registros
│ ├─ SearchBar.tsx → Barra de búsqueda
│ ├─ FilterPanel.tsx → Panel de filtros
│ ├─ SortSelector.tsx → Selector de ordenamiento
│ └─ EmptyState.tsx → Estado vacío cuando no hay resultados
├─ /data
│ └─ items.ts → Datos mock de registros financieros
├─ /hooks
│ └─ useDebounce.ts → Hook para debounce en búsqueda
├─ types.ts → Tipos e interfaces del dominio financiero
├─ App.tsx → Componente raíz
└─ App.css → Estilos globales


## Tipos Principales
```ts
interface Item {
  id: number;
  name: string;
  category: 'income' | 'expense' | 'investment';
  price: number;
  rating: number;
  isAvailable: boolean;
  createdAt: string;
}

type Category = 'all' | 'income' | 'expense' | 'investment';

type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'rating';
Funcionalidades
Búsqueda: Filtra registros por nombre con debounce.
Filtros: Por categoría y disponibilidad.
Ordenamiento: Por nombre, precio o rating.
Gestión de registros: Ver detalles y eliminar.
Estados de UI: Loading, error y vacío.
Datos mock: Incluyen ingresos, gastos e inversiones con monto y rating.
Componentes Clave
Catalog: Orquesta todos los componentes del catálogo.
ItemCard: Muestra información detallada de cada registro financiero.
ItemList: Renderiza la lista filtrada y ordenada.
SearchBar: Entrada de búsqueda en tiempo real.
FilterPanel: Selector de categoría y checkbox de disponibilidad.
SortSelector: Selector de criterio de ordenamiento.
EmptyState: Mensaje cuando no hay resultados.
useDebounce: Hook para retrasar la actualización de la búsqueda.
Datos Mock
items: Item[] = [
  { id:1, name:'Depósito Inicial', category:'income', price:1000, rating:5, isAvailable:true, createdAt:'2024-01-15' },
  { id:2, name:'Compra Acciones XYZ', category:'investment', price:500, rating:4.8, isAvailable:true, createdAt:'2024-02-20' },
  ...
];
Categorías
💵 Ingresos (income)
🧾 Gastos (expense)
📈 Inversiones (investment)
Ordenamiento
Nombre (A-Z / Z-A)
Monto (menor a mayor / mayor a menor)
Prioridad / Rendimiento (rating)
Este resumen muestra la estructura, tipos, datos y funcionalidades esenciales del catálogo financiero en React.