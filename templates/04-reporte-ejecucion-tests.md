# Reporte de Ejecución de Tests

> Resumen ejecutivo post-ejecución. El primer párrafo debe ser suficiente para tomar una decisión de Go/No-Go.

---

## Template

### Información General

| Campo | Valor |
|-------|-------|
| **Proyecto** | [COMPLETAR] |
| **Sprint/Release** | [COMPLETAR] |
| **Fecha de ejecución** | [COMPLETAR] |
| **Ambiente** | [COMPLETAR] |
| **Build/Versión** | [COMPLETAR] |
| **QA Responsable** | [COMPLETAR] |

### Resumen Ejecutivo

> [COMPLETAR: 2-3 oraciones. Estado general, principal riesgo y recomendación Go/No-Go]

### Resultados Generales

| Métrica | Cantidad | % |
|---------|----------|---|
| **Total ejecutados** | [COMPLETAR] | 100% |
| **Pasados** | [COMPLETAR] | [COMPLETAR]% |
| **Fallados** | [COMPLETAR] | [COMPLETAR]% |
| **Bloqueados** | [COMPLETAR] | [COMPLETAR]% |
| **No ejecutados** | [COMPLETAR] | [COMPLETAR]% |

### Cobertura por Módulo

| Módulo | Total | Pasados | Fallados | Bloqueados | Cobertura |
|--------|-------|---------|----------|------------|-----------|
| [COMPLETAR] | [X] | [X] | [X] | [X] | [X]% |
| [COMPLETAR] | [X] | [X] | [X] | [X] | [X]% |
| [COMPLETAR] | [X] | [X] | [X] | [X] | [X]% |

### Bugs Encontrados

| ID | Título | Severidad | Estado | Módulo |
|----|--------|-----------|--------|--------|
| [COMPLETAR] | [COMPLETAR] | Crítica/Alta/Media/Baja | Abierto/Resuelto | [COMPLETAR] |

**Resumen de bugs:**
- Críticos: [X]
- Altos: [X]
- Medios: [X]
- Bajos: [X]

### Riesgos Pendientes

| Riesgo | Impacto | Recomendación |
|--------|---------|---------------|
| [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

### Comparación con Sprint Anterior

| Métrica | Sprint Anterior | Sprint Actual | Tendencia |
|---------|----------------|---------------|-----------|
| Tasa de paso | [X]% | [X]% | [mejora/empeora] |
| Bugs críticos | [X] | [X] | [mejora/empeora] |
| Cobertura | [X]% | [X]% | [mejora/empeora] |

### Recomendación

- [ ] **GO** — Listo para release
- [ ] **GO con condiciones** — Release con los siguientes pendientes: [COMPLETAR]
- [ ] **NO-GO** — Bloqueos críticos: [COMPLETAR]

### Acciones Requeridas

| Acción | Responsable | Fecha Límite |
|--------|-------------|-------------|
| [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

---

## Ejemplo Completado

<details>
<summary>Ver ejemplo: Sprint 14 — E-Shop Checkout</summary>

### Resumen Ejecutivo

> Testing del módulo de Checkout completado al 95%. Se encontraron 2 bugs de severidad Alta relacionados con cálculo de impuestos para direcciones internacionales. Recomendación: **GO con condiciones** — los bugs afectan solo a envíos internacionales (3% del tráfico) y tienen workaround.

### Resultados Generales

| Métrica | Cantidad | % |
|---------|----------|---|
| **Total ejecutados** | 127 | 100% |
| **Pasados** | 118 | 93% |
| **Fallados** | 6 | 5% |
| **Bloqueados** | 3 | 2% |

### Bugs Encontrados
| ID | Título | Severidad | Estado |
|----|--------|-----------|--------|
| BUG-2847 | Descuento duplicado al cambiar cantidad | Crítica | Resuelto |
| BUG-2851 | Tax rate incorrecto para Canadá | Alta | Abierto |
| BUG-2853 | Timeout en pasarela de pago > $10,000 | Alta | Abierto |

</details>

---

> **Tip**: El primer párrafo del resumen ejecutivo debe ser suficiente para que el Product Owner tome una decisión sin leer el resto del documento.
