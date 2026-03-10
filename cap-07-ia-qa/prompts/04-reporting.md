# Prompts: Reporting y Documentación

## Prompt 1: Generar Reporte de Ejecución de Tests

### Template

```
Actúa como un QA Lead que reporta resultados de testing a stakeholders.

Con los siguientes resultados de ejecución:
[PEGAR RESULTADOS O RESUMEN]

Genera un reporte ejecutivo que incluya:
1. Resumen ejecutivo (2-3 oraciones)
2. Métricas clave (total, pasados, fallidos, bloqueados, tasa de éxito)
3. Defectos encontrados (tabla con severidad, módulo, estado)
4. Áreas de riesgo identificadas
5. Recomendación Go/No-Go con justificación
6. Próximos pasos

Formato: Markdown. Tono: profesional pero directo.
Audiencia: Product Manager y Tech Lead.
```

### Ejemplo Completado

```
Actúa como un QA Lead que reporta resultados de testing a stakeholders.

Con los siguientes resultados de ejecución:
"Sprint 14 - Módulo de Checkout
- 45 test cases ejecutados en 3 navegadores
- 41 pasados, 3 fallidos, 1 bloqueado
- Bug crítico: doble cobro al reintentar pago con tarjeta
- Bug medio: spinner infinito al seleccionar envío express
- Bug bajo: tooltip cortado en mobile
- Cobertura de regresión: 85%
- Tiempo total: 4 horas"

Genera un reporte ejecutivo...
```

### Tips

- Incluir números concretos mejora la calidad del reporte
- Especificar la audiencia ajusta el nivel de detalle
- Pedir recomendación Go/No-Go fuerza una conclusión accionable

---

## Prompt 2: Resumir Resultados de Regresión

### Template

```
Actúa como un QA Analyst que necesita comunicar resultados rápidamente.

Tengo los siguientes resultados de regresión:
[PEGAR RESULTADOS]

Genera:
1. Un resumen en 3 bullets para el daily standup
2. Una tabla resumen por módulo
3. Lista de regresiones detectadas (funcionalidad que antes funcionaba)
4. Acción inmediata recomendada

Sé conciso. Enfócate en lo que necesita atención.
```

### Tips

- Pedir diferentes formatos (bullets, tabla) facilita la comunicación en distintos contextos
- Solicitar "acciones inmediatas" fuerza priorización
- Resaltar regresiones específicamente ayuda a identificar el impacto de cambios recientes
