# Test Plan Ejecutivo

> Documento de una página para comunicar la estrategia de testing a stakeholders no técnicos.

---

## Información del Proyecto

| Campo | Valor |
|-------|-------|
| **Proyecto** | [COMPLETAR] |
| **Versión** | [COMPLETAR] |
| **Fecha** | [COMPLETAR] |
| **QA Responsable** | [COMPLETAR] |
| **Sprint/Release** | [COMPLETAR] |

## Alcance

### Qué se prueba
- [COMPLETAR: Feature o módulo 1]
- [COMPLETAR: Feature o módulo 2]
- [COMPLETAR: Feature o módulo 3]

### Qué NO se prueba (y por qué)
- [COMPLETAR: Módulo excluido — razón]

## Criterios de Entrada
- [ ] Ambiente de testing disponible y estable
- [ ] Datos de prueba preparados
- [ ] Requisitos revisados y aprobados
- [ ] Build desplegado en ambiente de QA

## Criterios de Salida
- [ ] 100% de test cases críticos ejecutados
- [ ] 0 bugs de severidad Crítica o Alta abiertos
- [ ] Cobertura de regresión >90%
- [ ] Reporte de ejecución enviado a stakeholders

## Riesgos Identificados

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|---------|------------|
| [COMPLETAR] | Alta/Media/Baja | Alto/Medio/Bajo | [COMPLETAR] |
| [COMPLETAR] | Alta/Media/Baja | Alto/Medio/Bajo | [COMPLETAR] |

## Cronograma de Testing

| Fase | Fecha Inicio | Fecha Fin | Responsable |
|------|-------------|-----------|-------------|
| Análisis de requisitos | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| Diseño de test cases | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| Ejecución de pruebas | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| Regresión | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| Reporte final | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

## Métricas de Éxito

| Métrica | Target |
|---------|--------|
| Defectos escapados a producción | < 2 críticos |
| Cobertura de test cases | > 95% |
| Tasa de automatización | > 60% |
| Tiempo de ciclo de testing | < [X] días |

---

## Ejemplo Completado

<details>
<summary>Ver ejemplo: App de E-commerce - Módulo de Checkout</summary>

| Campo | Valor |
|-------|-------|
| **Proyecto** | E-Shop v3.2 — Módulo de Checkout |
| **Versión** | 3.2.0 |
| **Fecha** | 2026-03-15 |
| **QA Responsable** | María García |
| **Sprint/Release** | Sprint 14 — Release Q1 |

### Alcance
**Qué se prueba:**
- Flujo de checkout completo (carrito → pago → confirmación)
- Integración con pasarela de pago Stripe
- Cálculo de impuestos y envío

**Qué NO se prueba:**
- Módulo de inventario (sin cambios en este sprint)
- App móvil nativa (se probará en Sprint 15)

### Riesgos
| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|---------|------------|
| Sandbox de Stripe inestable | Media | Alto | Tener mocks preparados como fallback |
| Datos de prueba insuficientes | Baja | Medio | Generar datos con Faker antes del sprint |

</details>

---

> **Tip**: Usa lenguaje de negocio, no técnico. El stakeholder necesita saber si puede lanzar, no cómo funciona Playwright.
