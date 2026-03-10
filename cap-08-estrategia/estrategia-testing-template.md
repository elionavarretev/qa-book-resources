# Estrategia de Testing — Template

> Documento vivo que define el enfoque de testing del proyecto.

---

## 1. Información del Proyecto

| Campo | Valor |
|-------|-------|
| **Proyecto** | [COMPLETAR] |
| **Versión del documento** | 1.0 |
| **Autor** | [COMPLETAR] |
| **Fecha** | [COMPLETAR] |
| **Aprobado por** | [COMPLETAR] |

---

## 2. Alcance

### En alcance

| Módulo/Feature | Tipos de testing | Prioridad |
|---------------|-----------------|-----------|
| [COMPLETAR] | Funcional, E2E, Regresión | Alta |
| [COMPLETAR] | Funcional, Integración | Media |
| [COMPLETAR] | Funcional | Baja |

### Fuera de alcance

- [COMPLETAR: features o áreas que no se testean y por qué]

---

## 3. Enfoque de Testing

### Niveles de Testing

| Nivel | Responsable | Herramienta | Cobertura objetivo |
|-------|------------|-------------|-------------------|
| Unitarios | Desarrollo | Vitest / Jest | >= 80% líneas |
| Integración | Dev + QA | Vitest / pytest | Endpoints críticos |
| E2E | QA | Playwright | Flujos principales |
| Exploratorio | QA | Manual | Cada feature nueva |

### Tipos de Testing

| Tipo | Cuándo | Herramienta | Criterio de éxito |
|------|--------|-------------|-------------------|
| Funcional | Cada sprint | Playwright + Manual | 100% test cases pasando |
| Regresión | Pre-release | Playwright (automated) | 0 regresiones |
| Rendimiento | Pre-release | k6 | p95 < 500ms |
| Seguridad | Trimestral | OWASP ZAP | 0 vulnerabilidades altas |
| Accesibilidad | Cada feature | axe-core | WCAG 2.1 AA |

---

## 4. Ambientes

| Ambiente | URL | Propósito | Datos |
|----------|-----|-----------|-------|
| Local | localhost:3000 | Desarrollo | Mock/seed |
| Staging | staging.example.com | QA / UAT | Copia sanitizada |
| Producción | app.example.com | Smoke tests | Datos reales |

---

## 5. Criterios de Entrada y Salida

### Criterios de Entrada (para comenzar testing)

- [ ] Feature deployada en staging
- [ ] Tests unitarios pasando (>= 80% cobertura)
- [ ] Documentación/criterios de aceptación disponibles
- [ ] Datos de prueba preparados
- [ ] No hay bloqueadores de ambientes

### Criterios de Salida (para dar Go)

- [ ] 100% test cases ejecutados
- [ ] 0 bugs de severidad Crítica o Alta abiertos
- [ ] Bugs medios documentados con workarounds
- [ ] Regresión completa pasando
- [ ] Performance dentro de umbrales
- [ ] Aprobación del QA Lead

---

## 6. Gestión de Defectos

### Severidades

| Severidad | Definición | SLA de fix |
|-----------|-----------|------------|
| Crítica | Sistema caído o pérdida de datos | 4 horas |
| Alta | Feature principal no funciona | 24 horas |
| Media | Feature funciona con workaround | Sprint actual |
| Baja | Cosmético o mejora menor | Backlog |

### Workflow de Defectos

```
Nuevo → En Análisis → Confirmado → En Desarrollo → En QA → Cerrado
                   ↓                                    ↓
               No Reproducible                     Reabierto
```

---

## 7. Riesgos y Mitigaciones

| # | Riesgo | Probabilidad | Impacto | Mitigación |
|---|--------|-------------|---------|------------|
| 1 | Timeline agresivo | Alta | Alto | Priorizar por riesgo, automatizar primero |
| 2 | Datos de prueba incompletos | Media | Alto | Seed scripts, factories |
| 3 | Dependencias de terceros | Media | Medio | Mocks, contract testing |
| 4 | Rotación del equipo de QA | Baja | Alto | Documentar todo, pair testing |
| 5 | Ambientes inestables | Media | Alto | Ambientes dedicados, monitoreo |

---

## 8. Métricas

| Métrica | Fórmula | Objetivo |
|---------|---------|----------|
| Tasa de éxito de tests | (Pasados / Total) × 100 | >= 95% |
| Densidad de defectos | Defectos / KLOC | < 5 |
| Defect leakage | Bugs prod / Total bugs | < 5% |
| Cobertura de automatización | Tests auto / Total tests | >= 70% |
| Tiempo medio de fix | Suma tiempo fix / Total bugs | < 48h |

---

## 9. Cronograma

| Fase | Inicio | Fin | Entregable |
|------|--------|-----|-----------|
| Planificación | [FECHA] | [FECHA] | Este documento |
| Diseño de tests | [FECHA] | [FECHA] | Test cases documentados |
| Preparación | [FECHA] | [FECHA] | Ambiente + datos + framework |
| Ejecución | [FECHA] | [FECHA] | Reportes de ejecución |
| Cierre | [FECHA] | [FECHA] | Reporte final + lecciones |

---

## Historial de Cambios

| Versión | Fecha | Autor | Cambios |
|---------|-------|-------|---------|
| 1.0 | [FECHA] | [NOMBRE] | Versión inicial |
