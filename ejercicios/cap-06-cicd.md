# Ejercicios Capítulo 6: CI/CD y Quality Gates

## Ejercicio 1: Diseñar un Pipeline de PR

**Enunciado:** Diseña un pipeline de GitHub Actions para Pull Requests que incluya: lint, tests unitarios, tests E2E en 2 navegadores, y un quality gate final.

### Solución de referencia

```yaml
name: PR Pipeline

on:
  pull_request:
    branches: [main]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npx eslint . --max-warnings 0
      - run: npx tsc --noEmit

  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npx vitest run --coverage

  e2e:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        browser: [chromium, firefox]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - env:
          BROWSER: ${{ matrix.browser }}
        run: npx playwright install --with-deps "$BROWSER"
      - env:
          BROWSER: ${{ matrix.browser }}
        run: npx playwright test --project="$BROWSER"

  quality-gate:
    needs: [lint, unit-tests, e2e]
    runs-on: ubuntu-latest
    if: always()
    steps:
      - name: Verificar resultados
        env:
          LINT: ${{ needs.lint.result }}
          UNIT: ${{ needs.unit-tests.result }}
          E2E: ${{ needs.e2e.result }}
        run: |
          if [ "$LINT" != "success" ] || \
             [ "$UNIT" != "success" ] || \
             [ "$E2E" != "success" ]; then
            echo "Quality gate FAILED"
            exit 1
          fi
          echo "Quality gate PASSED"
```

**Puntos clave:**
- `fail-fast: false` en la matrix para que un browser no cancele al otro
- Quality gate como job final que verifica todos los anteriores
- Uso de `env:` para evitar inyección de comandos con variables de GitHub

---

## Ejercicio 2: Definir Quality Gates

**Enunciado:** Define 5 quality gates para un proyecto de e-commerce, incluyendo criterios, herramientas y acciones si falla.

### Solución de referencia

| Gate | Cuándo | Criterio | Herramienta | Si falla |
|------|--------|----------|-------------|----------|
| 1. Análisis estático | Cada PR | 0 errores lint, 0 errores tipos | ESLint + tsc | Bloquear merge |
| 2. Tests unitarios | Cada PR | 100% pass, >= 80% cobertura | Vitest | Bloquear merge |
| 3. Tests E2E | Cada PR | 100% pass en Chromium y Firefox | Playwright | Bloquear merge |
| 4. Smoke tests staging | Post-deploy staging | 10 flujos críticos pasando | Playwright | No promover a prod |
| 5. Health check prod | Post-deploy prod | API respondiendo < 500ms | curl + k6 | Rollback automático |
