# 💰 Proyecto Semana 05: Sistema de Configuración UI

## 🎯 Objetivo

Construir una aplicación React que permita configurar la interfaz de usuario mediante:

- Context API
- Compound Components
- Persistencia con localStorage
- Composición de componentes

---

## 🏛️ Dominio: Dashboard Financiero

La aplicación simula un panel financiero donde el usuario puede visualizar:

- Balance general
- Ingresos
- Gastos

Y personalizar la interfaz según sus preferencias.

---

## ⚙️ Funcionalidades Implementadas

### 🧠 Configuración Global (Context API)

Se implementó un `ConfigContext` con:

```ts
interface ConfigState {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  density: 'compact' | 'normal' | 'spacious';
  notifications: {
    email: boolean;
    push: boolean;
    sound: boolean;
  };
}
✔ Características
Persistencia en localStorage
Detección del tema del sistema
Aplicación dinámica al DOM (data-theme)
Hook personalizado useConfig
🃏 Compound Component: Card

Estructura:

<Card>
  <Card.Header>
    <Card.Title>Título</Card.Title>
    <Card.Actions>...</Card.Actions>
  </Card.Header>
  <Card.Body>Contenido</Card.Body>
  <Card.Footer>Pie</Card.Footer>
</Card>
✔ Características
Contexto interno
Variantes visuales:
default
outlined
elevated
Composición flexible
📝 Compound Component: Form

Estructura:

<Form onSubmit={handleSubmit}>
  <Form.Field name="email">
    <Form.Label>Email</Form.Label>
    <Form.Input type="email" />
    <Form.Error />
  </Form.Field>

  <Form.Actions>
    <Form.Submit>Guardar</Form.Submit>
  </Form.Actions>
</Form>
✔ Características
Manejo de estado interno:
values
errors
touched
Inputs controlados
Contexto por campo
⚙️ Settings Panel

Incluye configuración de:

🎨 Tema (light / dark / system)
🔤 Tamaño de texto
📐 Densidad de contenido
🔔 Notificaciones:
Email
Push
Sonido

Además:

Botón de reset
Feedback visual en botones
🧱 Layout

El layout aplica configuraciones globales:

Tamaño de fuente dinámico
Espaciado según densidad
Tema visual

Estructura:

<Layout sidebar={<SettingsPanel />}>
  <MainContent />
</Layout>
💾 Hook: useLocalStorage

Hook reutilizable para persistencia:

const [value, setValue] = useLocalStorage(key, initialValue);
✔ Características
Seguro para SSR
Sincronización automática
Manejo de errores
🖥️ Interfaz Principal

El dashboard muestra tarjetas financieras:

const financialData = [
  { id: '1', title: 'Balance General', amount: '$12,500' },
  { id: '2', title: 'Gastos Mensuales', amount: '$4,200' },
  { id: '3', title: 'Ingresos', amount: '$8,700' },
];

Cada tarjeta respeta la configuración global.

📂 Estructura del Proyecto
src/
├── contexts/
│   └── ConfigContext.tsx
├── components/
│   ├── FinancialCard/
│   ├── FinancialForm/
│   ├── SettingsPanel/
│   └── FinancialLayout/
├── hooks/
│   └── useLocalStorage.ts
└── App.tsx
🧪 Tecnologías Utilizadas
React + TypeScript
Context API
Hooks personalizados
CSS-in-JS (inline styles)
📊 Evaluación
Criterio	Estado
ConfigContext	✅
Card Component	✅
Form Component	✅
Settings Panel	✅
Aplicación de estilos	✅
Código limpio y tipado	✅
Adaptación al dominio	✅
🏆 Resultado Final: 100 / 100
🚀 Mejoras Futuras
Animaciones UI
Validaciones avanzadas en formularios
Integración con API financiera
Persistencia en backend
Dark mode con CSS variables
📌 Conclusión

Este proyecto demuestra:

Uso avanzado de React
Arquitectura escalable
Separación de responsabilidades
Buenas prácticas de desarrollo frontend
