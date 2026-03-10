# Quality Gates — Documentación

> Criterios de calidad obligatorios que cada cambio debe superar antes de avanzar en el pipeline.

---

## Qué es un Quality Gate

Un quality gate es un punto de verificación automatizado en el pipeline CI/CD que evalúa si el código cumple con estándares mínimos de calidad. Si no los cumple, el pipeline se detiene.

---

## Gate 1: Análisis Estático

**Cuándo se ejecuta:** En cada Pull Request

| Verificación | Herramienta | Criterio |
|--------------|-------------|----------|
| Linting | ESLint | 0 warnings permitidos |
| Type checking | TypeScript (`tsc --noEmit`) | 0 errores de tipos |
| Formato | Prettier (opcional) | Código formateado |

**Resultado:** Si falla, el PR no puede ser mergeado.

---

## Gate 2: Tests Unitarios

**Cuándo se ejecuta:** En cada Pull Request

| Verificación | Herramienta | Criterio |
|--------------|-------------|----------|
| Tests unitarios | Vitest | 100% tests pasando |
| Cobertura de líneas | Vitest Coverage | >= 80% |
| Cobertura de branches | Vitest Coverage | >= 70% |
| Cobertura de funciones | Vitest Coverage | >= 80% |

**Resultado:** Si la cobertura baja del umbral, el PR es bloqueado.

---

## Gate 3: Tests E2E

**Cuándo se ejecuta:** En cada Pull Request

| Verificación | Herramienta | Criterio |
|--------------|-------------|----------|
| Tests E2E Chromium | Playwright | 100% tests pasando |
| Tests E2E Firefox | Playwright | 100% tests pasando |
| Tests E2E WebKit | Playwright | 100% tests pasando |
| Sharding | Playwright shards | 2 shards por navegador |

**Resultado:** Si falla en cualquier navegador, el PR es bloqueado.

---

## Gate 4: Pre-Deploy (Staging)

**Cuándo se ejecuta:** Antes de deploy a staging

| Verificación | Criterio |
|--------------|----------|
| Gate 1 pasado | Análisis estático OK |
| Gate 2 pasado | Tests unitarios OK |
| Gate 3 pasado | Tests E2E OK |
| Branch actualizado | Sin conflictos con main |

---

## Gate 5: Post-Deploy (Staging)

**Cuándo se ejecuta:** Después de deploy a staging

| Verificación | Herramienta | Criterio |
|--------------|-------------|----------|
| Smoke tests | Playwright (@smoke) | Flujos críticos funcionando |
| E2E en staging | Playwright (Chromium + Firefox) | Suite completa pasando |
| Health check | curl / API | Endpoints respondiendo |

**Resultado:** Si falla, no se procede a producción.

---

## Gate 6: Pre-Deploy (Producción)

**Cuándo se ejecuta:** Antes de deploy a producción

| Verificación | Criterio |
|--------------|----------|
| Gates 1-5 pasados | Todos los gates anteriores OK |
| Aprobación manual | Environment protection rule en GitHub |
| Changelog | Release notes documentadas |

---

## Gate 7: Post-Deploy (Producción)

**Cuándo se ejecuta:** Después de deploy a producción

| Verificación | Criterio |
|--------------|----------|
| Health check | Aplicación respondiendo correctamente |
| Smoke tests producción | Flujos críticos verificados |
| Monitoreo | Sin incremento de errores en logs |

---

## Configuración en GitHub

### Branch Protection Rules

```
main branch:
  - Require status checks to pass:
    - lint-and-typecheck
    - unit-tests
    - e2e-tests (all matrix combinations)
    - quality-gate
  - Require pull request reviews: 1
  - Require branches to be up to date
  - Include administrators: yes
```

### Environment Protection Rules

```
staging:
  - Required reviewers: 0 (auto-deploy)
  - Wait timer: 0

production:
  - Required reviewers: 1
  - Wait timer: 5 minutes
  - Deployment branches: main only
```

---

## Umbrales Recomendados por Fase del Proyecto

| Fase | Cobertura | E2E Browsers | Review |
|------|-----------|--------------|--------|
| MVP / Startup | >= 60% | Solo Chromium | Opcional |
| Producto en crecimiento | >= 75% | Chromium + Firefox | 1 reviewer |
| Producto maduro | >= 85% | Los 3 navegadores | 2 reviewers |
| Regulado (fintech, salud) | >= 90% | Los 3 + mobile | 2 reviewers + QA |

---

> **Tip**: Empieza con gates simples y aumenta la rigurosidad gradualmente. Es mejor tener gates que se cumplan que gates ambiciosos que el equipo ignora.
