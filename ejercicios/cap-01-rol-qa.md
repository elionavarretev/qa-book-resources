# Ejercicios Capítulo 1: El Rol del QA

## Ejercicio 1: Mapa de Stakeholders de QA

**Enunciado:** Identifica todos los stakeholders con los que un QA interactúa en un equipo ágil y describe qué información intercambia con cada uno.

### Solución de referencia

| Stakeholder | QA proporciona | QA recibe |
|-------------|---------------|-----------|
| Product Manager | Riesgos de calidad, feedback de usabilidad | Requisitos, prioridades, criterios de aceptación |
| Desarrolladores | Bug reports, test cases, criterios de aceptación | Contexto técnico, fixes, code reviews |
| UX/UI Designer | Bugs de usabilidad, feedback de accesibilidad | Diseños, flujos de usuario, prototipos |
| Tech Lead | Métricas de calidad, reporte de regresión | Decisiones arquitectónicas, dependencias técnicas |
| Scrum Master | Impedimentos de testing, estimaciones QA | Facilitación, resolución de bloqueadores |
| DevOps/SRE | Requisitos de ambientes, bugs de infraestructura | Ambientes de testing, pipelines CI/CD |
| Soporte/CS | Escenarios de prueba basados en tickets | Bugs reportados por usuarios, feedback real |

---

## Ejercicio 2: QA en Diferentes Metodologías

**Enunciado:** Compara el rol del QA en Waterfall vs Scrum. Identifica ventajas y desventajas de cada enfoque.

### Solución de referencia

| Aspecto | Waterfall | Scrum |
|---------|-----------|-------|
| Cuándo testea QA | Al final, fase dedicada | Continuamente en cada sprint |
| Documentación | Extensa, formal | Ligera, criterios de aceptación |
| Feedback al dev | Tardío (semanas/meses) | Inmediato (misma semana) |
| Automatización | Opcional, al final | Esencial, desde el inicio |
| Riesgo principal | Bugs caros de corregir | Deuda técnica de testing |
| Ventaja | Testing exhaustivo planificado | Feedback rápido, adaptable |
| Desventaja | Inflexible, costo alto de cambios | Presión por velocidad sobre calidad |

**Conclusión:** En Scrum, el QA debe ser más versátil y proactivo. Shift-left testing (testear temprano) es clave para reducir el costo de los defectos.
