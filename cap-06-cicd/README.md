# Capítulo 7: CI/CD para QA — Pipelines y Calidad Continua

Workflows de GitHub Actions con quality gates configurados, listos para integrar en tu proyecto.

## Contenido

- `.github/workflows/pr-quality.yml` — Pipeline que se ejecuta en cada Pull Request
- `.github/workflows/nightly-regression.yml` — Suite completa de regresión nocturna
- `.github/workflows/deploy-with-gates.yml` — Deploy con quality gates obligatorios
- `quality-gates.md` — Documentación de los quality gates configurados

## Uso

Copia la carpeta `.github/workflows/` a la raíz de tu proyecto. Ajusta los paths y comandos según tu stack.

## Requisitos

- Repositorio en GitHub
- Tests de Playwright configurados (ver cap-04)
- Node.js 20+
