# Scripts de Integración con IA

Ejemplos de cómo integrar modelos de IA en el proceso de QA.

## Archivos

- `ai-test-generator.ts` — Generador de test cases usando la API de Claude

## Requisitos

```bash
npm install @anthropic-ai/sdk tsx
```

## Configuración

Exporta tu API key:

```bash
export ANTHROPIC_API_KEY="tu-api-key"
```

## Ejecución

```bash
npx tsx ai-test-generator.ts
```

## Notas

- Los scripts incluyen un modo demo que funciona sin API key
- Descomenta las secciones marcadas para conectar con la API real
- Adapta los prompts del sistema según las necesidades de tu proyecto
