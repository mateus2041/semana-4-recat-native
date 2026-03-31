// ============================================
// PROYECTO FINANCIERO: App Principal
// Archivo: App.tsx
// ============================================

import { ConfigProvider } from './contexts/ConfigContext';
import { FinancialLayout as Layout } from './components/FinancialLayout/FinancialLayout';
import { SettingsPanel } from './components/SettingsPanel/SettingsPanel';
import { FinancialCard as Card } from './components/FinancialCard/FinancialCard';

// ============================================
// DATOS DE EJEMPLO (DOMINIO FINANCIERO)
// ============================================

const financialData = [
  {
    id: '1',
    title: 'Balance General',
    amount: '$12,500',
    status: 'Positivo',
  },
  {
    id: '2',
    title: 'Gastos Mensuales',
    amount: '$4,200',
    status: 'Controlado',
  },
  {
    id: '3',
    title: 'Ingresos',
    amount: '$8,700',
    status: 'Estable',
  },
];

// ============================================
// CONTENIDO PRINCIPAL
// ============================================

const MainContent = () => {
  return (
    <div>
      <h1>💰 Dashboard Financiero</h1>
      <p>
        Administra tus finanzas personales con una interfaz configurable usando
        Context API y Compound Components.
      </p>

      {/* GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '16px',
          marginTop: '20px',
        }}
      >
        {financialData.map((item) => (
          <Card key={item.id} variant="elevated">
            <Card.Header>
              <Card.Title>{item.title}</Card.Title>
            </Card.Header>

            <Card.Body>
              <p>
                <strong>Monto:</strong> {item.amount}
              </p>
              <p>
                <strong>Estado:</strong> {item.status}
              </p>
            </Card.Body>

            <Card.Footer>
              <Card.Actions>
                <button
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    border: 'none',
                    background: '#3b82f6',
                    color: '#fff',
                    cursor: 'pointer',
                  }}
                >
                  Ver detalles
                </button>
              </Card.Actions>
            </Card.Footer>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============================================
// APLICACIÓN PRINCIPAL
// ============================================

export const App = () => {
  return (
    <ConfigProvider>
      <Layout sidebar={<SettingsPanel />}>
        <MainContent />
      </Layout>
    </ConfigProvider>
  );
};
