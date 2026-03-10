import { type Locator, type Page, expect } from '@playwright/test';

/**
 * Page Object: Login Page
 * URL: https://www.saucedemo.com/
 *
 * Encapsula todos los elementos y acciones de la pagina de login.
 * Usa data-test selectors propios de Sauce Demo para maxima estabilidad.
 */
export class LoginPage {
  // --- Locators ---
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
  }

  // --- Actions ---

  /** Navega a la pagina de login */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /** Realiza login con las credenciales proporcionadas */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Obtiene el texto del mensaje de error */
  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: 'visible' });
    return (await this.errorMessage.textContent()) ?? '';
  }

  /** Cierra el mensaje de error */
  async dismissError(): Promise<void> {
    await this.errorButton.click();
  }

  // --- Assertions ---

  /** Verifica que la pagina de login esta visible */
  async expectToBeVisible(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
  }

  /** Verifica que se muestra un mensaje de error */
  async expectErrorVisible(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
  }
}
