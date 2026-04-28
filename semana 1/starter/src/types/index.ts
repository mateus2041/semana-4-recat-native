// ============================================================
// TYPES — src/types/index.ts
// ============================================================
// Interfaz para productos y servicios del sistema bancario.
// Se utiliza en mockData.ts, ItemCard.tsx y HomeScreen.tsx
// ============================================================

export interface Item {
  id: string;
  name: string;          // Nombre del producto financiero
  imageUri: string;      // Imagen representativa
  subtitle: string;      // Descripción breve
  balance: string;       // Saldo o monto disponible
  type: string;          // Tipo de producto (Cuenta, Tarjeta, Crédito)
}