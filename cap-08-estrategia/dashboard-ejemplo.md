# Dashboard de Calidad — Ejemplo

> Ejemplo de dashboard para reportar estado de calidad a stakeholders.

---

## Proyecto: E-Shop v3.2 — Sprint 14

**Fecha:** 2026-03-10 | **QA Lead:** [Nombre] | **Status:** En progreso

---

## Resumen Ejecutivo

| Indicador | Valor | Tendencia | Estado |
|-----------|-------|-----------|--------|
| Pass Rate | 94.5% | +2.1% vs sprint anterior | Atención |
| Bugs Abiertos | 12 | -3 vs sprint anterior | OK |
| Bugs Críticos | 1 | +1 vs sprint anterior | Riesgo |
| Cobertura E2E | 78% | +5% vs sprint anterior | OK |
| Defect Leakage | 3.2% | -1.8% vs sprint anterior | OK |

---

## Ejecución de Tests

### Por Tipo

| Tipo | Total | Pass | Fail | Skip | Pass Rate |
|------|-------|------|------|------|-----------|
| Unitarios | 342 | 340 | 2 | 0 | 99.4% |
| Integración | 48 | 46 | 1 | 1 | 95.8% |
| E2E | 87 | 79 | 6 | 2 | 90.8% |
| **Total** | **477** | **465** | **9** | **3** | **97.5%** |

### Por Módulo

| Módulo | Tests | Pass | Fail | Riesgo |
|--------|-------|------|------|--------|
| Autenticación | 45 | 45 | 0 | Bajo |
| Catálogo | 62 | 60 | 2 | Medio |
| Carrito | 38 | 35 | 3 | Alto |
| Checkout | 54 | 51 | 3 | Alto |
| Perfil | 28 | 28 | 0 | Bajo |
| Búsqueda | 22 | 21 | 1 | Medio |

---

## Defectos

### Distribución por Severidad

| Severidad | Abiertos | En Fix | Cerrados Sprint | Total Sprint |
|-----------|----------|--------|-----------------|-------------|
| Crítica | 1 | 0 | 0 | 1 |
| Alta | 3 | 2 | 1 | 6 |
| Media | 5 | 1 | 4 | 10 |
| Baja | 3 | 0 | 2 | 5 |
| **Total** | **12** | **3** | **7** | **22** |

### Bug Crítico Abierto

| ID | Título | Módulo | Estado |
|----|--------|--------|--------|
| BUG-3421 | Doble cobro al reintentar pago fallido | Checkout | En investigación |

### Métricas de Defectos

| Métrica | Valor | Objetivo | Estado |
|---------|-------|----------|--------|
| MTTR (críticos) | 6h | < 4h | Atención |
| MTTR (altos) | 18h | < 24h | OK |
| Bug Reopen Rate | 8% | < 10% | OK |
| Defect Leakage | 3.2% | < 5% | OK |

---

## Cobertura de Automatización

| Área | Manual | Automatizado | % Auto | Objetivo |
|------|--------|-------------|--------|----------|
| Smoke tests | 0 | 15 | 100% | 100% |
| Regresión | 12 | 87 | 88% | >= 80% |
| Nuevas features | 8 | 4 | 33% | >= 50% |
| **Total** | **20** | **106** | **84%** | >= 70% |

---

## Rendimiento

| Endpoint | p50 | p95 | p99 | Umbral p95 | Estado |
|----------|-----|-----|-----|-----------|--------|
| GET /products | 45ms | 120ms | 280ms | < 500ms | OK |
| POST /checkout | 180ms | 450ms | 890ms | < 500ms | OK |
| GET /search | 95ms | 380ms | 720ms | < 500ms | OK |
| POST /payment | 320ms | 680ms | 1.2s | < 1000ms | OK |

---

## Riesgos Activos

| # | Riesgo | Impacto | Acción |
|---|--------|---------|--------|
| 1 | Bug crítico en checkout sin fix | Bloquea release | Escalar a desarrollo senior |
| 2 | 3 E2E tests flaky en carrito | Baja confianza en CI | Estabilizar esta semana |
| 3 | Mobile testing pendiente | Regresión mobile posible | Agendar para siguiente sprint |

---

## Recomendación

**Status: NO-GO para release**

**Razón:** Bug crítico BUG-3421 (doble cobro en checkout) sin resolver. No se puede liberar con riesgo financiero para usuarios.

**Condiciones para GO:**
1. Fix de BUG-3421 deployado y verificado
2. Regresión de checkout pasando al 100%
3. Smoke test de pagos ejecutado sin errores

**Fecha estimada de GO:** 2 días hábiles después del fix.

---

> Este dashboard se genera con datos de: Playwright reports, Vitest coverage, Linear/Jira defect tracker, k6 performance results.
