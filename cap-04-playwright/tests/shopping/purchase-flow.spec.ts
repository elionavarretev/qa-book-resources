import { test, expect } from '../../fixtures/test-fixtures';

/**
 * Test Suite: Flujo de Compra E2E
 *
 * Verifica el flujo completo de compra en Sauce Demo:
 * - Flujo completo: login -> agregar producto -> checkout -> confirmar
 * - Agregar multiples items y verificar carrito
 * - Remover items del carrito
 */
test.describe('Purchase Flow', () => {
  // Antes de cada test, hacemos login con usuario estandar
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectToBeVisible();
  });

  test('should complete a full purchase flow', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // 1. Agregar un producto al carrito
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.expectCartCount(1);

    // 2. Ir al carrito
    await inventoryPage.goToCart();
    await cartPage.expectToBeVisible();
    await cartPage.expectItemInCart('Sauce Labs Backpack');

    // 3. Proceder al checkout
    await cartPage.checkout();
    await checkoutPage.expectStepOneVisible();

    // 4. Completar informacion personal
    await checkoutPage.fillInfo('John', 'Doe', '12345');
    await checkoutPage.continue();

    // 5. Verificar overview y finalizar
    await checkoutPage.expectStepTwoVisible();
    await checkoutPage.finish();

    // 6. Verificar confirmacion de compra
    await checkoutPage.expectOrderComplete();
    const confirmationMessage = await checkoutPage.getConfirmationMessage();
    expect(confirmationMessage).toBe('Thank you for your order!');
  });

  test('should add multiple items and verify cart count', async ({
    inventoryPage,
    cartPage,
  }) => {
    // Agregar 3 productos al carrito
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');

    // Verificar el badge del carrito muestra 3
    await inventoryPage.expectCartCount(3);

    // Ir al carrito y verificar los 3 items
    await inventoryPage.goToCart();
    await cartPage.expectToBeVisible();
    await cartPage.expectItemCount(3);

    // Verificar que cada producto esta presente
    const items = await cartPage.getCartItems();
    expect(items).toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bike Light');
    expect(items).toContain('Sauce Labs Bolt T-Shirt');
  });

  test('should remove an item from the cart', async ({
    inventoryPage,
    cartPage,
  }) => {
    // Agregar 2 productos
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.expectCartCount(2);

    // Ir al carrito
    await inventoryPage.goToCart();
    await cartPage.expectToBeVisible();
    await cartPage.expectItemCount(2);

    // Remover uno
    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.expectItemCount(1);

    // Verificar que solo queda el otro producto
    const items = await cartPage.getCartItems();
    expect(items).not.toContain('Sauce Labs Backpack');
    expect(items).toContain('Sauce Labs Bike Light');
  });

  test('should continue shopping from cart', async ({
    inventoryPage,
    cartPage,
  }) => {
    // Agregar un producto y ir al carrito
    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.goToCart();
    await cartPage.expectToBeVisible();

    // Regresar a seguir comprando
    await cartPage.continueShopping();
    await inventoryPage.expectToBeVisible();
  });
});
