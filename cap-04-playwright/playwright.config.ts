import { defineConfig, devices } from '@playwright/test';

/**
 * Configuracion profesional de Playwright
 * Capitulo 5: Automatizacion Web con Playwright
 *
 * Documentacion: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Directorio donde estan los tests
  testDir: './tests',

  // Tiempo maximo que puede tomar un test individual
  timeout: 30_000,

  // Tiempo maximo para expect() assertions
  expect: {
    timeout: 5_000,
  },

  // Ejecuta todos los tests en todos los archivos en paralelo
  fullyParallel: true,

  // Falla el build en CI si accidentalmente dejamos test.only
  forbidOnly: !!process.env.CI,

  // Reintentos: 1 reintento para capturar flaky tests
  retries: 1,

  // Workers en paralelo
  workers: process.env.CI ? 1 : undefined,

  // Reporter: HTML por defecto, lista en CI
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]
    : [['html', { open: 'on-failure' }]],

  // Configuracion global para todos los proyectos
  use: {
    // URL base para todas las navegaciones
    baseURL: 'https://www.saucedemo.com',

    // Captura screenshot solo cuando falla
    screenshot: 'only-on-failure',

    // Graba video en el primer reintento
    video: 'on-first-retry',

    // Captura trace para debugging
    trace: 'on-first-retry',

    // Timeout para acciones individuales (click, fill, etc.)
    actionTimeout: 10_000,

    // Timeout para navegacion
    navigationTimeout: 15_000,
  },

  // Proyectos: testing cross-browser
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
