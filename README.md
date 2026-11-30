# RutaAndina Viajes — Pruebas Unitarias e Integración Frontend (Semana 6)

Aplicación web desarrollada en **React 19**, **Vite** y **React Router** para una agencia de viajes, con suite de pruebas automatizadas en **Jest 30** y **React Testing Library**, correspondiente a la actividad de la **Semana 6** de la asignatura **Desarrollo Frontend II (`PFY2202`)**.

## Información del proyecto

- **Repositorio:** `pruebas-unitarias-rodrigo-olavarria-pfy2202`
- **Cobertura de código actual:** `92.55% Stmts` | `81.33% Branch` | `93.54% Funcs` | `95.34% Lines` (supera el requisito mínimo del 50%)

## Descripción general

La aplicación permite explorar destinos turísticos y consultar opciones de vuelos y hoteles por destino, integrando flujos de **API REST** y **GraphQL** con **Apollo Client** y mocks con **Mock Service Worker (`MSW`)**.

- **Catálogo de destinos (REST):** Carga destinos con país, descripción y actividades populares, con manejo de carga, error y reintento.
- **Planificador de viaje (GraphQL + Apollo Client):** Consulta vuelos y hoteles por destino, incluyendo períodos de disponibilidad, cálculo de totales estimados de estadía en CLP, cambio de destino y manejo de errores de consulta.
- **Navegación con React Router:** Maneja rutas principales, rutas dinámicas (`/destino/:destinoId`) y redirección ante rutas inexistentes.

## Estructura del proyecto

```text
evidencias/
├── 01_test_coverage.png
└── 02_navegador_hoteles.png
src/
├── components/
│   ├── DestinoCard.jsx
│   ├── DestinoCard.test.jsx
│   ├── Navbar.jsx
│   └── Navbar.test.jsx
├── mocks/
│   ├── browser.js
│   └── handlers.js
├── pages/
│   ├── DestinosPage.jsx
│   ├── DestinosPage.test.jsx
│   ├── PlanificadorPage.jsx
│   └── PlanificadorPage.test.jsx
├── services/
│   ├── destinosService.js
│   └── destinosService.test.js
├── App.css
├── App.jsx
├── App.test.jsx
├── index.css
├── main.jsx
└── setupTests.js
```

## Instalación y ejecución de pruebas

1. **Instalar dependencias:**
```bash
npm install
```

2. **Ejecutar la suite de pruebas:**
```bash
npm test
```

3. **Ejecutar pruebas con reporte de cobertura:**
```bash
npm run test:coverage
```

4. **Iniciar el servidor de desarrollo:**
```bash
npm run dev
```

5. **Generar la compilación de producción:**
```bash
npm run build
```

## Evidencias de Ejecución y Cobertura

### 1. Ejecución de pruebas y cobertura (`npm run test:coverage`)
Se cumple y supera el mínimo del 50% exigido en la rúbrica (`92.55% Stmts`, `93.54% Funcs`, `95.34% Lines` con 6/6 suites y 15/15 tests aprobados):

![Reporte de cobertura y pruebas](evidencias/01_test_coverage.png)

### 2. Verificación funcional en navegador
Validación de la interfaz y actualización de fechas de disponibilidad en alojamientos:

![Vista funcional en navegador](evidencias/02_navegador_hoteles.png)
