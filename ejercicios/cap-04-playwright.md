# Ejercicios Capítulo 4: Automatización E2E con Playwright

## Ejercicio 1: Refactorizar a Page Object Model

**Enunciado:** Dado el siguiente test sin POM, refactorízalo usando Page Object Model.

### Test original (sin POM)

```typescript
test('login y agregar producto al carrito', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await expect(page.locator('.title')).toHaveText('Products');
  await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
```

### Solución de referencia

```typescript
// pages/login.page.ts
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.fill('[data-test="username"]', username);
    await this.page.fill('[data-test="password"]', password);
    await this.page.click('[data-test="login-button"]');
  }
}

// pages/inventory.page.ts
import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addToCart(productTestId: string) {
    await this.page.click(`[data-test="add-to-cart-${productTestId}"]`);
  }

  async expectCartCount(count: number) {
    await expect(this.page.locator('.shopping_cart_badge'))
      .toHaveText(String(count));
  }

  async expectToBeVisible() {
    await expect(this.page.locator('.title')).toHaveText('Products');
  }
}

// tests/add-to-cart.spec.ts
import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

test('login y agregar producto al carrito', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.expectToBeVisible();
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.expectCartCount(1);
});
```

**Ventajas del refactor:**
- Selectores centralizados (cambiar una vez, se refleja en todos los tests)
- Tests más legibles (leer el test describe el flujo en lenguaje natural)
- Reutilización (login se usa en múltiples specs)

---

## Ejercicio 2: Test con Datos Parametrizados

**Enunciado:** Escribe un test parametrizado que verifique el login con diferentes tipos de usuarios de Sauce Demo.

### Solución de referencia

```typescript
import { test, expect } from '@playwright/test';

const testUsers = [
  { username: 'standard_user', shouldPass: true, description: 'usuario estándar' },
  { username: 'locked_out_user', shouldPass: false, description: 'usuario bloqueado' },
  { username: 'problem_user', shouldPass: true, description: 'usuario con problemas' },
  { username: 'performance_glitch_user', shouldPass: true, description: 'usuario lento' },
];

for (const user of testUsers) {
  test(`login con ${user.description}: ${user.username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('[data-test="username"]', user.username);
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');

    if (user.shouldPass) {
      await expect(page.locator('.title')).toHaveText('Products');
    } else {
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }
  });
}
```

**Nota:** Usar un array de objetos con datos y expectativas mantiene los tests DRY y fáciles de extender.
