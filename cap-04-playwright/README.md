# Capitulo 5: Automatizacion Web con Playwright

Framework profesional de automatizacion web usando [Playwright](https://playwright.dev/) con TypeScript, Page Object Model y Custom Fixtures.

**Aplicacion bajo test**: [Sauce Demo](https://www.saucedemo.com/) - E-commerce de practica de Sauce Labs.

## Estructura del Proyecto

```
cap-04-playwright/
├── fixtures/
│   └── test-fixtures.ts        # Custom fixtures con Page Objects inyectados
├── pages/
│   ├── login.page.ts           # Page Object: Login
│   ├── inventory.page.ts       # Page Object: Inventario/Productos
│   ├── cart.page.ts            # Page Object: Carrito de Compras
│   └── checkout.page.ts       # Page Object: Checkout (3 pasos)
├── tests/
│   ├── auth/
│   │   └── login.spec.ts       # Tests de autenticacion
│   ├── shopping/
│   │   └── purchase-flow.spec.ts # Tests E2E de flujo de compra
│   └── inventory/
│       └── sort-products.spec.ts # Tests de ordenamiento de productos
├── playwright.config.ts        # Configuracion de Playwright
├── package.json
├── tsconfig.json
└── README.md
```

## Requisitos Previos

- **Node.js** 20 o superior
- **npm** 10 o superior

## Instalacion

```bash
# Instalar dependencias del proyecto
npm install

# Instalar los navegadores de Playwright (Chromium, Firefox, WebKit)
npx playwright install
```

## Ejecucion de Tests

```bash
# Ejecutar todos los tests en todos los navegadores
npm test

# Ejecutar solo en Chromium
npm run test:chromium

# Ejecutar solo en Firefox
npm run test:firefox

# Ejecutar solo en WebKit (Safari)
npm run test:webkit

# Ejecutar tests en modo visual (headed)
npm run test:headed

# Ejecutar tests en modo debug (paso a paso)
npm run test:debug

# Abrir UI mode de Playwright (interactivo)
npm run test:ui
```

## Ver Reportes

```bash
# Abrir el reporte HTML de la ultima ejecucion
npm run report
```

El reporte se genera automaticamente despues de cada ejecucion en `playwright-report/`.

## Credenciales de Test

Sauce Demo proporciona estos usuarios de prueba:

| Usuario | Password | Comportamiento |
|---------|----------|----------------|
| `standard_user` | `secret_sauce` | Usuario normal, funciona correctamente |
| `locked_out_user` | `secret_sauce` | Usuario bloqueado, no puede hacer login |
| `problem_user` | `secret_sauce` | Usuario con bugs intencionales en la UI |
| `performance_glitch_user` | `secret_sauce` | Usuario con delays artificiales |
| `error_user` | `secret_sauce` | Usuario que genera errores |
| `visual_user` | `secret_sauce` | Usuario con diferencias visuales |

## Conceptos Clave Implementados

### Page Object Model (POM)
Cada pagina de la aplicacion tiene su propia clase que encapsula:
- **Locators**: Selectores de elementos usando `data-test` attributes
- **Actions**: Metodos que ejecutan acciones del usuario
- **Assertions**: Verificaciones especificas de la pagina

### Custom Fixtures
Los fixtures extienden el `test` base de Playwright para inyectar automaticamente los Page Objects en cada test, eliminando boilerplate.

### Selectores Estables
Se priorizan selectores `data-test` proporcionados por Sauce Demo, que son resistentes a cambios de CSS o estructura HTML.

### Cross-Browser Testing
La configuracion incluye tres proyectos: Chromium, Firefox y WebKit, permitiendo validar que la aplicacion funciona en los tres motores de navegacion.

## Configuracion Destacada

- **Retries**: 1 reintento para detectar tests flaky
- **Screenshots**: Captura automatica solo cuando falla un test
- **Video**: Grabacion en el primer reintento
- **Trace**: Trace viewer disponible en reintentos
- **Paralelismo**: Workers en paralelo para ejecucion rapida
