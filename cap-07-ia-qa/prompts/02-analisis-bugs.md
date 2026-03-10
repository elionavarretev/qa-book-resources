# Prompts: Análisis de Bugs

## Prompt 1: Diagnosticar un Bug

### Template

```
Actúa como un QA Engineer senior especializado en debugging.

Analiza el siguiente bug report y ayúdame a diagnosticarlo:

**Título:** [TÍTULO DEL BUG]
**Entorno:** [BROWSER/OS/VERSIÓN]
**Pasos para reproducir:**
[PASOS]

**Resultado actual:** [QUÉ OCURRE]
**Resultado esperado:** [QUÉ DEBERÍA OCURRIR]

**Información adicional:**
- Logs de consola: [PEGAR SI HAY]
- Frecuencia: [SIEMPRE / INTERMITENTE / PRIMERA VEZ]
- Contexto: [QUÉ CAMBIÓ RECIENTEMENTE]

Proporciona:
1. Posibles causas raíz (ordenadas por probabilidad)
2. Pasos adicionales de investigación para confirmar cada causa
3. Impacto al usuario y severidad recomendada
4. Sugerencia de fix si es evidente
```

### Ejemplo Completado

```
Actúa como un QA Engineer senior especializado en debugging.

Analiza el siguiente bug report y ayúdame a diagnosticarlo:

**Título:** El total del carrito no se actualiza al cambiar cantidad
**Entorno:** Chrome 120 / macOS Sonoma / Producción
**Pasos para reproducir:**
1. Agregar producto "Laptop Pro" ($999) al carrito
2. Cambiar cantidad de 1 a 3
3. Observar el total

**Resultado actual:** El total sigue mostrando $999
**Resultado esperado:** El total debería mostrar $2,997

**Información adicional:**
- Logs de consola: "TypeError: Cannot read property 'quantity' of undefined"
- Frecuencia: Siempre, solo con productos que tienen variantes
- Contexto: Se deployó refactor del módulo de carrito la semana pasada

Proporciona:
1. Posibles causas raíz (ordenadas por probabilidad)
2. Pasos adicionales de investigación
3. Impacto al usuario y severidad recomendada
4. Sugerencia de fix si es evidente
```

### Tips

- Incluir logs de consola o stack traces mejora el diagnóstico
- Mencionar cambios recientes ayuda a identificar regresiones
- La frecuencia del bug ayuda a determinar si es un race condition o bug determinístico

---

## Prompt 2: Crear Bug Report Profesional

### Template

```
Actúa como un QA Engineer que escribe bug reports claros y accionables.

Con la siguiente información sobre un problema encontrado:
[DESCRIPCIÓN INFORMAL DEL PROBLEMA]

Crea un bug report profesional con:
- Título conciso y descriptivo
- Severidad (Crítica/Alta/Media/Baja) con justificación
- Prioridad (P1/P2/P3/P4)
- Entorno de prueba
- Precondiciones
- Pasos para reproducir (numerados, específicos)
- Resultado actual vs esperado
- Evidencia necesaria (qué screenshots o videos adjuntar)
- Impacto al usuario/negocio
- Notas para el desarrollador

Formato: Markdown compatible con Jira/Linear/GitHub Issues.
```

### Tips

- Proporcionar contexto informal es suficiente; la IA estructura el reporte
- Pedir formato compatible con tu issue tracker ahorra tiempo de formateo
- Solicitar la justificación de severidad ayuda a defender la clasificación en triages
