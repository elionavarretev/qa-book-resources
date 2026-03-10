import { test, expect } from '../../fixtures/test-fixtures';

/**
 * Test Suite: Ordenamiento de Productos
 *
 * Verifica que el dropdown de ordenamiento funciona correctamente:
 * - Ordenar por nombre A-Z (default)
 * - Ordenar por nombre Z-A
 * - Ordenar por precio de menor a mayor
 * - Ordenar por precio de mayor a menor
 */
test.describe('Product Sorting', () => {
  // Antes de cada test, hacemos login y verificamos la pagina de inventario
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.expectToBeVisible();
  });

  test('should sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('az');

    const names = await inventoryPage.getProductNames();

    // Verificamos que la lista esta ordenada alfabeticamente
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('should sort products by name Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.getProductNames();

    // Verificamos que la lista esta ordenada en reversa
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  test('should sort products by price low to high', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.getProductPrices();

    // Verificamos que los precios van de menor a mayor
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('should sort products by price high to low', async ({
    inventoryPage,
  }) => {
    await inventoryPage.sortBy('hilo');

    const prices = await inventoryPage.getProductPrices();

    // Verificamos que los precios van de mayor a menor
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('should default to A-Z sorting', async ({ inventoryPage }) => {
    // Sin seleccionar nada, la pagina deberia estar A-Z por defecto
    const names = await inventoryPage.getProductNames();

    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });
});
