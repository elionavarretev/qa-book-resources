/**
 * Ejemplo: Generador de test cases usando API de IA
 *
 * Este script demuestra cómo integrar un modelo de IA
 * para generar test cases a partir de requisitos.
 *
 * Requisitos:
 * - npm install @anthropic-ai/sdk
 * - Variable de entorno: ANTHROPIC_API_KEY
 *
 * Uso:
 * npx tsx ai-test-generator.ts
 */

// import Anthropic from '@anthropic-ai/sdk';
// import * as fs from 'fs';

// --- Configuración ---

const SYSTEM_PROMPT = `Eres un QA Engineer senior con certificación ISTQB.
Tu trabajo es generar test cases completos y profesionales.

Para cada test case incluye:
- ID con formato TC-[módulo]-[número]
- Título descriptivo
- Precondiciones
- Pasos numerados
- Datos de prueba específicos
- Resultado esperado
- Prioridad (Alta/Media/Baja)

Aplica técnicas de diseño de test:
- Partición de equivalencias
- Análisis de valores límite
- Tabla de decisión cuando hay múltiples condiciones

Responde en formato Markdown.`;

// --- Ejemplo de uso ---

const exampleRequirement = `
El sistema de e-commerce debe permitir a los usuarios
filtrar productos por:
- Categoría (Electrónica, Ropa, Hogar, Deportes)
- Rango de precio (mínimo y máximo)
- Calificación mínima (1-5 estrellas)
- Disponibilidad (en stock / todos)

Los filtros se pueden combinar. Al aplicar filtros,
la lista se actualiza en tiempo real. Si no hay resultados,
mostrar mensaje "No se encontraron productos con los filtros seleccionados".
`;

// --- Función principal ---

async function generateTestCases(requirement: string): Promise<string> {
  // Descomentar para usar con la API real:
  //
  // const client = new Anthropic();
  //
  // const response = await client.messages.create({
  //   model: 'claude-sonnet-4-20250514',
  //   max_tokens: 4096,
  //   system: SYSTEM_PROMPT,
  //   messages: [
  //     {
  //       role: 'user',
  //       content: `Genera test cases para el siguiente requisito:\n\n${requirement}`,
  //     },
  //   ],
  // });
  //
  // return response.content[0].type === 'text'
  //   ? response.content[0].text
  //   : 'No se generó texto';

  // Ejemplo de salida (para demostración sin API key):
  return `
# Test Cases Generados - Filtro de Productos

## TC-FILT-001: Filtrar por categoría individual
- **Prioridad:** Alta
- **Precondiciones:** Catálogo con productos en múltiples categorías
- **Pasos:**
  1. Navegar a la página de productos
  2. Seleccionar categoría "Electrónica"
  3. Observar la lista de productos
- **Resultado esperado:** Solo se muestran productos de categoría Electrónica
- **Datos:** Verificar con al menos 3 productos conocidos de Electrónica

## TC-FILT-002: Combinación de filtros (categoría + precio)
- **Prioridad:** Alta
- **Precondiciones:** Productos de Electrónica con precios variados
- **Pasos:**
  1. Seleccionar categoría "Electrónica"
  2. Establecer rango de precio: $100 - $500
  3. Observar la lista filtrada
- **Resultado esperado:** Solo productos de Electrónica entre $100 y $500

## TC-FILT-003: Sin resultados con filtros combinados
- **Prioridad:** Media
- **Precondiciones:** Ningún producto cumple la combinación
- **Pasos:**
  1. Seleccionar categoría "Deportes"
  2. Establecer calificación mínima: 5 estrellas
  3. Establecer precio máximo: $1
- **Resultado esperado:** Mensaje "No se encontraron productos..."
  `;
}

// --- Ejecución ---

async function main() {
  console.log('Generando test cases...\n');
  console.log('Requisito:', exampleRequirement.trim());
  console.log('\n---\n');

  const testCases = await generateTestCases(exampleRequirement);
  console.log(testCases);

  // Guardar en archivo:
  // fs.writeFileSync('generated-test-cases.md', testCases);
  // console.log('\nTest cases guardados en generated-test-cases.md');
}

main().catch(console.error);
