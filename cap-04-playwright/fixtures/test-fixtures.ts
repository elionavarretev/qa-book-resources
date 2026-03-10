import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';

/**
 * Custom Fixtures para los tests de Sauce Demo
 *
 * Extiende el test base de Playwright para inyectar Page Objects
 * automaticamente en cada test. Esto elimina la necesidad de
 * instanciar Page Objects manualmente en cada archivo de test.
 *
 * Uso:
 *   import { test, expect } from '../fixtures/test-fixtures';
 *
 *   test('mi test', async ({ loginPage, inventoryPage }) => {
 *     await loginPage.goto();
 *     await loginPage.login('standard_user', 'secret_sauce');
 *     await inventoryPage.expectToBeVisible();
 *   });
 */

// Definimos los tipos de nuestros fixtures
type SauceDemoFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

// Extendemos el test base con nuestros fixtures
export const test = base.extend<SauceDemoFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },
});

// Re-exportamos expect para conveniencia
export { expect } from '@playwright/test';
