import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object: Checkout Pages
 * URLs:
 *   - Step One:  /checkout-step-one.html
 *   - Step Two:  /checkout-step-two.html
 *   - Complete:  /checkout-complete.html
 *
 * Encapsula todos los pasos del flujo de checkout de Sauce Demo.
 */
export class CheckoutPage {
  // --- Locators: Step One (Information) ---
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly zipCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // --- Locators: Step Two (Overview) ---
  readonly finishButton: Locator;
  readonly summaryItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;

  // --- Locators: Complete ---
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  // --- Locator: Title (shared) ---
  readonly pageTitle: Locator;

  constructor(private readonly page: Page) {
    // Step One
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.zipCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step Two
    this.finishButton = page.locator('[data-test="finish"]');
    this.summaryItems = page.locator('[data-test="inventory-item"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');

    // Complete
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');

    // Shared
    this.pageTitle = page.locator('[data-test="title"]');
  }

  // --- Actions ---

  /** Completa el formulario de informacion personal */
  async fillInfo(firstName: string, lastName: string, zip: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.zipCodeInput.fill(zip);
  }

  /** Hace click en Continue para avanzar al overview */
  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  /** Hace click en Finish para completar la compra */
  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  /** Obtiene el mensaje de confirmacion de compra exitosa */
  async getConfirmationMessage(): Promise<string> {
    await this.completeHeader.waitFor({ state: 'visible' });
    return (await this.completeHeader.textContent()) ?? '';
  }

  /** Obtiene el texto descriptivo de la confirmacion */
  async getConfirmationText(): Promise<string> {
    return (await this.completeText.textContent()) ?? '';
  }

  /** Regresa a la pagina de productos desde la confirmacion */
  async backToHome(): Promise<void> {
    await this.backHomeButton.click();
  }

  /** Obtiene el texto del mensaje de error */
  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: 'visible' });
    return (await this.errorMessage.textContent()) ?? '';
  }

  // --- Assertions ---

  /** Verifica que estamos en Checkout: Your Information */
  async expectStepOneVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    await expect(this.firstNameInput).toBeVisible();
  }

  /** Verifica que estamos en Checkout: Overview */
  async expectStepTwoVisible(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Overview');
    await expect(this.finishButton).toBeVisible();
  }

  /** Verifica que la compra se completo exitosamente */
  async expectOrderComplete(): Promise<void> {
    await expect(this.completeHeader).toBeVisible();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
