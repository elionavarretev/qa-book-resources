# QA Book Resources

Repositorio complementario del libro **"Quality Assurance: De Fundamentos a Automatización con IA"** por Elio Navarrete.

Todo el código fuente, ejercicios descargables y recursos complementarios del libro están organizados por capítulo.

## Estructura del Repositorio

```
qa-book-resources/
├── cap-02-fundamentos/     — Templates de test plan y test cases del STLC
├── cap-03-tipos-testing/   — Ejemplos de tests de API, performance con k6, y seguridad
├── cap-04-playwright/      — Framework completo de Playwright con Page Objects y fixtures
├── cap-05-api-mobile/      — Suite de API testing con pytest y Vitest
├── cap-06-cicd/            — Workflows de GitHub Actions con quality gates
├── cap-07-ia-qa/           — Colección de prompts para testing y scripts de integración con IA
├── cap-08-estrategia/      — Templates de estrategia QA, métricas y dashboards
├── templates/              — Todos los templates del Apéndice B listos para usar
├── ejercicios/             — Soluciones de referencia para los ejercicios prácticos
```

## Requisitos

- **Node.js** 20+
- **Python** 3.11+ (para cap-05 pytest)
- **npm** o **pnpm**

## Inicio Rápido

```bash
# Clonar el repositorio
git clone https://github.com/elionavarretev/qa-book-resources.git
cd qa-book-resources

# Instalar dependencias
npm install

# Ejecutar tests de Playwright (cap-04)
cd cap-04-playwright
npx playwright install
npx playwright test

# Ejecutar tests de API con pytest (cap-05)
cd cap-05-api-mobile/python-pytest
pip install -r requirements.txt
pytest

# Ejecutar tests de API con Vitest (cap-05)
cd cap-05-api-mobile/typescript-vitest
npm install
npm test
```

## Capítulos del Libro

| Capítulo | Tema | Carpeta |
|----------|------|---------|
| 1 | Introducción al QA | `ejercicios/cap01/` |
| 2 | Fundamentos del Testing | `cap-02-fundamentos/` |
| 3 | Testing de APIs | `cap-03-tipos-testing/` |
| 4 | Testing de Seguridad y Performance | `ejercicios/cap04/` |
| 5 | Automatización Web con Playwright | `cap-04-playwright/` |
| 6 | Automatización de APIs y Testing Móvil | `cap-05-api-mobile/` |
| 7 | CI/CD para QA | `cap-06-cicd/` |
| 8 | Vibe Coding y Vibe Testing con IA | `cap-07-ia-qa/` |
| 9 | Estrategia QA | `cap-08-estrategia/` |
| 10 | Liderazgo QA | `ejercicios/cap09/` |

## Templates Disponibles

En la carpeta `/templates` encontrarás:

1. **Test Plan Ejecutivo** — Documento de una página para stakeholders
2. **Test Case con Datos Estructurados** — Formato detallado con separación de datos
3. **Bug Report Profesional** — Reporte que un desarrollador puede reproducir sin preguntas
4. **Reporte de Ejecución de Tests** — Resumen ejecutivo post-ejecución
5. **Definition of Done con Calidad Integrada** — Checklist por feature

## Licencia

- **Código**: [MIT License](LICENSE) — Libre para uso comercial y personal
- **Contenido educativo**: Creative Commons BY-SA 4.0

## Autor

**Elio Navarrete Vilca**
QA Lead | Docente Universitario | Autor
Lima, Perú — 2026

- [LinkedIn](https://www.linkedin.com/in/elionavarretev/)
- [Amazon - Comprar el libro](https://www.amazon.com/dp/B0GRKF9CZD)
