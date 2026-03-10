# Catálogo de Métricas de QA

> Métricas clave para medir y comunicar la calidad del software.

---

## Métricas de Ejecución de Tests

### Tasa de Éxito (Pass Rate)

| | |
|---|---|
| **Fórmula** | `(Tests pasados / Total ejecutados) × 100` |
| **Objetivo** | >= 95% para release |
| **Frecuencia** | Cada ejecución |
| **Acción si falla** | Investigar tests fallidos, no deployar |

### Tasa de Tests Automatizados

| | |
|---|---|
| **Fórmula** | `(Tests automatizados / Total tests) × 100` |
| **Objetivo** | >= 70% para producto maduro |
| **Frecuencia** | Mensual |
| **Acción si falla** | Priorizar automatización en sprint backlog |

### Cobertura de Código

| | |
|---|---|
| **Fórmula** | `(Líneas cubiertas por tests / Total líneas) × 100` |
| **Objetivo** | >= 80% líneas, >= 70% branches |
| **Frecuencia** | Cada PR |
| **Acción si falla** | Bloquear merge hasta alcanzar umbral |

---

## Métricas de Defectos

### Densidad de Defectos

| | |
|---|---|
| **Fórmula** | `Total defectos / Miles de líneas de código (KLOC)` |
| **Objetivo** | < 5 defectos/KLOC |
| **Frecuencia** | Por release |
| **Interpretación** | Indica calidad general del código |

### Defect Leakage (Fuga de Defectos)

| | |
|---|---|
| **Fórmula** | `(Defectos encontrados en producción / Total defectos) × 100` |
| **Objetivo** | < 5% |
| **Frecuencia** | Mensual |
| **Acción si falla** | Revisar cobertura de tests, agregar regresión |

### Defect Removal Efficiency (DRE)

| | |
|---|---|
| **Fórmula** | `(Defectos encontrados pre-release / Total defectos) × 100` |
| **Objetivo** | >= 95% |
| **Frecuencia** | Por release |
| **Interpretación** | Efectividad del proceso de testing |

### Distribución por Severidad

| | |
|---|---|
| **Fórmula** | `Defectos por severidad / Total defectos` |
| **Referencia saludable** | Críticos < 5%, Altos < 15%, Medios ~50%, Bajos ~30% |
| **Frecuencia** | Semanal |
| **Acción si falla** | Si muchos críticos: revisar procesos de desarrollo |

---

## Métricas de Proceso

### Tiempo Medio de Detección (MTTD)

| | |
|---|---|
| **Fórmula** | `Promedio(Fecha detección - Fecha introducción)` |
| **Objetivo** | < 2 días |
| **Frecuencia** | Mensual |
| **Interpretación** | Qué tan rápido QA encuentra bugs |

### Tiempo Medio de Resolución (MTTR)

| | |
|---|---|
| **Fórmula** | `Promedio(Fecha fix - Fecha reporte)` |
| **Objetivo** | Críticos < 4h, Altos < 24h, Medios < 1 sprint |
| **Frecuencia** | Semanal |
| **Acción si falla** | Escalar al Tech Lead, revisar priorización |

### Tasa de Reapertura de Bugs

| | |
|---|---|
| **Fórmula** | `(Bugs reabiertos / Total bugs cerrados) × 100` |
| **Objetivo** | < 10% |
| **Frecuencia** | Por sprint |
| **Interpretación** | Calidad de los fixes de desarrollo |

---

## Métricas de Rendimiento

### Tiempo de Respuesta (Response Time)

| | |
|---|---|
| **Métricas** | p50, p90, p95, p99 |
| **Objetivo** | p95 < 500ms para APIs, p95 < 3s para páginas |
| **Frecuencia** | Continuo (monitoreo) |
| **Herramienta** | k6, Lighthouse, New Relic |

### Throughput

| | |
|---|---|
| **Fórmula** | `Requests exitosos / segundo` |
| **Objetivo** | Según capacidad planificada |
| **Frecuencia** | Pre-release |
| **Herramienta** | k6 |

### Tasa de Errores en Producción

| | |
|---|---|
| **Fórmula** | `(Requests con error / Total requests) × 100` |
| **Objetivo** | < 0.1% |
| **Frecuencia** | Continuo |
| **Acción si falla** | Alerta inmediata, rollback si necesario |

---

## Tabla Resumen por Madurez

| Métrica | Startup/MVP | Crecimiento | Producto Maduro |
|---------|-------------|-------------|-----------------|
| Pass Rate | >= 90% | >= 95% | >= 98% |
| Automatización | >= 30% | >= 60% | >= 80% |
| Cobertura código | >= 50% | >= 70% | >= 85% |
| Defect Leakage | < 15% | < 8% | < 3% |
| MTTR (críticos) | < 24h | < 8h | < 4h |
| Bug Reopen Rate | < 20% | < 12% | < 5% |

---

> **Tip**: No midas todo. Elige 3-5 métricas relevantes para tu contexto actual y agrégalas gradualmente. Las métricas deben impulsar mejoras, no burocracia.
