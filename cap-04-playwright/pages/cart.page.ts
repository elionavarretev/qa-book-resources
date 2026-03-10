import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object: Shopping Cart Page
 * URL: https://www.saucedemo.com/cart.html
 *
 * Encapsula los elementos y acciones de la pagina del carrito de compras.
 * Permite verificar items, remover productos, y proceder al checkout.
 */
export class CartPage {
  // --- Locators ---
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly pageTitle: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
    this.cartItemPrices = page.locator('[data-test="inventory-item-price"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.pageTitle = page.locator('[data-test="title"]');
  }

  // --- Actions ---

  /** Obtiene la lista de nombres de items en el carrito */
  async getCartItems(): Promise<string[]> {
    return this.cartItemNames.allTextContents();
  }

  /** Obtiene la cantidad de items en el carrito */
  async getCartItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  /** Remueve un item del carrito por su nombre */
  async removeItem(productName: string): Promise<void> {
    const item = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });

    const removeButton = item.locator('button', { hasText: 'Remove' });
    await removeButton.click();
  }

  /** Procede al checkout */
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /** Regresa a la pagina de productos */
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  // --- Assertions ---

  /** Verifica que la pagina del carrito cargo correctamente */
  async expectToBeVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /** Verifica que un producto esta en el carrito */
  async expectItemInCart(productName: string): Promise<void> {
    const item = this.page
      .locator('[data-test="inventory-item"]')
      .filter({ hasText: productName });
    await expect(item).toBeVisible();
  }

  /** Verifica que el carrito tiene N items */
  async expectItemCount(count: number): Promise<void> {
    await expect(this.cartItems).toHaveCount(count);
  }
}
