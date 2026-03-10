# Ejercicios Capítulo 8: Estrategia y Métricas

## Ejercicio 1: Seleccionar Métricas para tu Proyecto

**Enunciado:** Para un startup de fintech con 3 desarrolladores y 1 QA, selecciona las 5 métricas más importantes y justifica.

### Solución de referencia

| # | Métrica | Fórmula | Justificación |
|---|---------|---------|---------------|
| 1 | Defect Leakage | Bugs prod / Total bugs | En fintech, un bug en producción puede tener consecuencias financieras |
| 2 | Pass Rate | Tests pass / Total × 100 | Indicador rápido de la estabilidad del release |
| 3 | MTTR (críticos) | Avg tiempo de fix | Tiempo de recuperación ante incidentes financieros |
| 4 | Cobertura de tests E2E | Flujos cubiertos / Total flujos | Con equipo pequeño, asegurar que lo automatizado cubre lo crítico |
| 5 | Tasa de bugs reabiertos | Reabiertos / Cerrados | Calidad de los fixes; en fintech no puedes deployar fixes parciales |

**Por qué estas y no otras:**
- Equipo pequeño = pocas métricas, bien medidas
- Fintech = priorizar métricas de impacto al usuario y riesgo financiero
- No incluí cobertura de código porque con 1 QA es más importante la cobertura funcional

---

## Ejercicio 2: Risk-Based Testing

**Enunciado:** Realiza un análisis de riesgo para el módulo de pagos de un e-commerce y prioriza el testing.

### Solución de referencia

| Riesgo | Probabilidad | Impacto | Score | Prioridad de test |
|--------|-------------|---------|-------|-------------------|
| Cobro duplicado | Baja | Crítico | Alto | 1 - Testear primero |
| Timeout en pasarela de pago | Media | Alto | Alto | 2 |
| Cálculo incorrecto de impuestos | Media | Alto | Alto | 3 |
| Descuento aplicado incorrectamente | Media | Medio | Medio | 4 |
| Error en formato de tarjeta | Alta | Bajo | Medio | 5 |
| Moneda incorrecta en display | Baja | Medio | Bajo | 6 |
| Logo de tarjeta incorrecto | Baja | Bajo | Bajo | 7 - Puede esperar |

**Distribución de esfuerzo sugerida:**
- 50% del tiempo en riesgos score Alto (items 1-3)
- 30% en score Medio (items 4-5)
- 20% en score Bajo (items 6-7) si hay tiempo

**Resultado:** Con 20 horas disponibles: 10h en cobro/timeout/impuestos, 6h en descuentos/formato, 4h en display/logos.
