# Prompts: Estrategia y Planificación

## Prompt 1: Crear Estrategia de Testing

### Template

```
Actúa como un QA Manager con experiencia en ISTQB y metodologías ágiles.

Diseña una estrategia de testing para el siguiente proyecto:

**Proyecto:** [NOMBRE Y DESCRIPCIÓN]
**Equipo:** [TAMAÑO Y COMPOSICIÓN]
**Timeline:** [DURACIÓN]
**Stack técnico:** [TECNOLOGÍAS]
**Usuarios esperados:** [VOLUMEN]
**Regulaciones:** [SI APLICA]

Incluye:
1. Alcance del testing (qué sí y qué no se testea)
2. Niveles de testing (unitarios, integración, E2E, exploraatorio)
3. Tipos de testing (funcional, rendimiento, seguridad, accesibilidad)
4. Herramientas recomendadas con justificación
5. Criterios de entrada y salida por fase
6. Métricas a rastrear
7. Gestión de riesgos (tabla riesgo-mitigación)
8. Estimación de esfuerzo

Formato: documento profesional en Markdown.
```

### Ejemplo Completado

```
Actúa como un QA Manager con experiencia en ISTQB y metodologías ágiles.

Diseña una estrategia de testing para el siguiente proyecto:

**Proyecto:** E-commerce de moda con marketplace de terceros
**Equipo:** 2 QA Engineers, 5 devs, 1 PM
**Timeline:** MVP en 3 meses, release público en 6 meses
**Stack técnico:** Next.js, Node.js, PostgreSQL, Stripe, AWS
**Usuarios esperados:** 10K mensuales en el primer año
**Regulaciones:** PCI DSS para pagos, GDPR para datos de usuarios

Incluye:
1. Alcance del testing
2. Niveles de testing
3. Tipos de testing
4. Herramientas recomendadas
5. Criterios de entrada y salida
6. Métricas a rastrear
7. Gestión de riesgos
8. Estimación de esfuerzo
```

### Tips

- Cuanto más contexto del proyecto, más relevante la estrategia
- Incluir regulaciones genera consideraciones de compliance
- Mencionar el tamaño del equipo ayuda a dimensionar el esfuerzo realista

---

## Prompt 2: Análisis de Riesgos para Testing

### Template

```
Actúa como un QA Lead realizando análisis de riesgos.

Para el siguiente módulo/feature:
[DESCRIPCIÓN DEL MÓDULO]

Realiza un análisis de riesgos que incluya:

1. Identificación de riesgos (tabla):
   - ID del riesgo
   - Descripción
   - Probabilidad (Alta/Media/Baja)
   - Impacto (Alto/Medio/Bajo)
   - Score de riesgo (Probabilidad × Impacto)

2. Priorización de testing basada en riesgo:
   - Qué testear primero
   - Qué puede esperar
   - Qué se puede aceptar sin testing

3. Mitigaciones propuestas para los riesgos top 5

Aplica el enfoque de risk-based testing de ISTQB.
```

### Tips

- Describir el módulo con sus integraciones produce análisis más completo
- Pedir score numérico facilita la priorización objetiva
- Solicitar "qué se puede aceptar sin testing" ayuda a tomar decisiones pragmáticas

---

## Prompt 3: Planificar Sprint de QA

### Template

```
Actúa como un QA Lead planificando el testing de un sprint.

**Sprint Goal:** [OBJETIVO]
**Duración:** [X semanas]
**Features del sprint:**
[LISTA DE FEATURES/STORIES]

**QA disponible:** [HORAS/PERSONAS]
**Deuda técnica de testing:** [SI HAY]

Genera un plan de testing del sprint que incluya:
1. Distribución de esfuerzo por feature (tabla con horas)
2. Dependencias entre features para el orden de testing
3. Tests de regresión necesarios
4. Riesgos del sprint y mitigaciones
5. Criterios de aceptación del sprint (DoD de QA)
6. Timeline día a día
```

### Tips

- Incluir el sprint goal ayuda a priorizar qué features son más críticas
- Mencionar deuda técnica de testing evita subestimar el esfuerzo
- Pedir timeline día a día produce un plan accionable inmediatamente
