# Ejercicios Capítulo 9: Desarrollo de Carrera en QA

## Ejercicio 1: Plan de Desarrollo Personal

**Enunciado:** Crea un plan de desarrollo a 12 meses para avanzar de QA Manual a QA Automation Engineer.

### Solución de referencia

| Trimestre | Foco | Actividades | Entregable |
|-----------|------|------------|-----------|
| Q1 (Meses 1-3) | Fundamentos de programación | Aprender JavaScript/TypeScript, curso online, ejercicios diarios | Portfolio con 10 scripts básicos |
| Q2 (Meses 4-6) | Automatización E2E | Aprender Playwright, automatizar 20 test cases del proyecto actual | Framework de tests funcionando en CI |
| Q3 (Meses 7-9) | API Testing + CI/CD | Automatizar tests de API, configurar pipelines | Suite de API tests + pipeline completo |
| Q4 (Meses 10-12) | Especialización | Performance testing (k6), mentoring a QA junior | Estrategia de testing documentada |

### Recursos recomendados por fase

**Q1 - Programación:**
- TypeScript Handbook (oficial)
- Exercism.io - track TypeScript
- Codewars - katas diarias

**Q2 - Playwright:**
- Documentación oficial de Playwright
- Sauce Demo como app de práctica
- Este repositorio (cap-04-playwright)

**Q3 - APIs + CI/CD:**
- Reqres.in como API de práctica
- GitHub Actions documentation
- Este repositorio (cap-05, cap-06)

**Q4 - Especialización:**
- k6 documentation + Grafana Cloud
- ISTQB Foundation Level (si no lo tienes)
- Conferencias: TestingConf, Selenium Conf

---

## Ejercicio 2: Preparar Entrevista de QA

**Enunciado:** Lista las 10 preguntas técnicas más comunes en entrevistas de QA Automation y prepara respuestas concisas.

### Solución de referencia

| # | Pregunta | Respuesta clave |
|---|----------|----------------|
| 1 | Diferencia entre verificación y validación | Verificación: construir el producto correctamente (proceso). Validación: construir el producto correcto (resultado). |
| 2 | Qué es el Page Object Model | Patrón de diseño que separa selectores/acciones de los tests. Mejora mantenibilidad y reutilización. |
| 3 | Cómo manejas flaky tests | Identificar root cause (timing, datos, dependencias). Usar waits explícitos, datos aislados, reintentos solo como último recurso. |
| 4 | Qué es shift-left testing | Mover el testing lo más temprano posible: revisar requisitos, escribir tests antes del código, feedback rápido en CI. |
| 5 | Cómo priorizas qué automatizar | Risk-based: primero flujos críticos de negocio, luego regresión repetitiva, después edge cases. Nunca automatizar todo. |
| 6 | Diferencia entre smoke y regression | Smoke: verificación rápida de funcionalidad básica post-deploy. Regression: verificación completa de que cambios no rompieron lo existente. |
| 7 | Cómo testeas una API REST | Validar status codes, schema de respuesta, headers, casos de error (400, 401, 404), performance, y contratos. |
| 8 | Qué métricas de QA rastrearías | Pass rate, defect leakage, MTTR, cobertura de automatización. Elegir 3-5 relevantes, no medir todo. |
| 9 | Cómo integras tests en CI/CD | Tests unitarios en cada commit, E2E en PRs, regresión completa nightly, smoke en cada deploy. Quality gates bloquean el avance. |
| 10 | Cuéntame sobre un bug difícil | Estructura STAR: Situación, Tarea, Acción tomada (investigación, reproducción, diagnóstico), Resultado (fix + prevención). |
