import { test, expect } from '../../fixtures/test-fixtures';

/**
 * Test Suite: Autenticacion - Login
 *
 * Verifica los escenarios de login en Sauce Demo:
 * - Login exitoso con credenciales validas
 * - Login fallido con password incorrecto
 * - Login bloqueado con usuario locked_out_user
 * - Validacion de campos requeridos
 */
test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    // Verificamos que llegamos a la pagina de productos
    await inventoryPage.expectToBeVisible();
  });

  test('should show error with invalid password', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'wrong_password');

    // Verificamos que se muestra el mensaje de error
    await loginPage.expectErrorVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain(
      'Username and password do not match any user in this service'
    );
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Verificamos que el usuario esta bloqueado
    await loginPage.expectErrorVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Sorry, this user has been locked out');
  });

  test('should require username field', async ({ loginPage }) => {
    // Intentamos login sin username
    await loginPage.login('', 'secret_sauce');

    await loginPage.expectErrorVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username is required');
  });

  test('should require password field', async ({ loginPage }) => {
    // Intentamos login sin password
    await loginPage.login('standard_user', '');

    await loginPage.expectErrorVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Password is required');
  });

  test('should require both fields', async ({ loginPage }) => {
    // Intentamos login sin ningún campo
    await loginPage.login('', '');

    await loginPage.expectErrorVisible();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Username is required');
  });
});
