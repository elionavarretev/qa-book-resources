import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object: Inventory Page (Products)
 * URL: https://www.saucedemo.com/inventory.html
 *
 * Encapsula los elementos y acciones de la pagina de productos.
 * Permite agregar items al carrito, ordenar productos, y navegar al carrito.
 */
export class InventoryPage {
  // --- Locators ---
  readonly productList: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly pageTitle: Locator;

  constructor(private readonly page: Page) {
    this.productList = page.locator('[data-test="inventory-list"]');
    this.productItems = page.locator('[data-test="inventory-item"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.pageTitle = page.locator('[data-test="title"]');
  }

  // --- Actions ---

  /** Obtiene la lista de nombres de productos visibles */
  async getProductNames(): Promise<string[]> {
    await this.productList.waitFor({ state: 'visible' });
    const names = await this.productNames.allTextContents();
    return names;
  }

  /** Obtiene la lista de precios de productos */
  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.productPrices.allTextContents();
    return priceTexts.map((text) => parseFloat(text.replace('$', '')));
  }

  /** Agrega un producto al carrito por su nombre */
  async addToCart(productName: string): Promise<void> {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });

    const addButton = product.locator('button', { hasText: 'Add to cart' });
    await addButton.click();
  }

  /** Remueve un producto del carrito desde la pagina de inventario */
  async removeFromCart(productName: string): Promise<void> {
    const product = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });

    const removeButton = product.locator('button', { hasText: 'Remove' });
    await removeButton.click();
  }

  /** Obtiene el numero que aparece en el badge del carrito */
  async getCartCount(): Promise<number> {
    const isVisible = await this.cartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.cartBadge.textContent();
    return parseInt(text ?? '0', 10);
  }

  /** Navega al carrito de compras */
  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  /** Ordena productos usando el dropdown */
  async sortBy(
    option: 'az' | 'za' | 'lohi' | 'hilo'
  ): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  // --- Assertions ---

  /** Verifica que la pagina de inventario cargo correctamente */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.productList).toBeVisible();
  }

  /** Verifica que el badge del carrito muestra la cantidad esperada */
  async expectCartCount(count: number): Promise<void> {
    if (count === 0) {
      await expect(this.cartBadge).not.toBeVisible();
    } else {
      await expect(this.cartBadge).toHaveText(count.toString());
    }
  }
}
