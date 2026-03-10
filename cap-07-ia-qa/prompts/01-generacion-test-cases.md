# Prompts: Generación de Test Cases

## Prompt 1: Generar Test Cases desde Requisitos

### Template

```
Actúa como un QA Engineer senior con experiencia en ISTQB.

Dado el siguiente requisito funcional:
[PEGAR REQUISITO]

Genera test cases usando estas técnicas:
1. Partición de equivalencias
2. Análisis de valores límite
3. Tabla de decisión (si aplica)

Para cada test case incluye:
- ID (formato TC-[módulo]-[número])
- Título descriptivo
- Precondiciones
- Pasos detallados
- Datos de prueba específicos
- Resultado esperado
- Prioridad (Alta/Media/Baja)

Incluye casos positivos y negativos. Prioriza por riesgo al usuario.
```

### Ejemplo Completado

```
Actúa como un QA Engineer senior con experiencia en ISTQB.

Dado el siguiente requisito funcional:
"El sistema debe permitir a los usuarios aplicar códigos de descuento
en el carrito de compras. Los códigos pueden ser porcentuales (5%-50%)
o de monto fijo ($5-$100). Solo se permite un código por orden.
Los códigos tienen fecha de expiración y un límite de usos."

Genera test cases usando estas técnicas:
1. Partición de equivalencias
2. Análisis de valores límite
3. Tabla de decisión (si aplica)

Para cada test case incluye:
- ID (formato TC-DISC-[número])
- Título descriptivo
- Precondiciones
- Pasos detallados
- Datos de prueba específicos
- Resultado esperado
- Prioridad (Alta/Media/Baja)

Incluye casos positivos y negativos. Prioriza por riesgo al usuario.
```

### Tips

- Incluir el contexto del dominio mejora la calidad de los test cases generados
- Especificar el formato de salida deseado evita ambigüedades
- Pedir que priorice por riesgo ayuda a enfocar el esfuerzo de testing

---

## Prompt 2: Generar Scenarios BDD/Gherkin

### Template

```
Actúa como un QA Automation Engineer.

Convierte los siguientes criterios de aceptación a escenarios Gherkin:

Feature: [NOMBRE DEL FEATURE]

Criterios de aceptación:
[PEGAR CRITERIOS]

Genera escenarios que incluyan:
- Scenario para el happy path
- Scenarios para casos de error
- Scenario Outline con Examples para variaciones de datos
- Tags apropiados (@smoke, @regression, @critical)

Usa español para los steps. Sigue las mejores prácticas de BDD:
- Steps reutilizables
- Given/When/Then claros
- Sin lógica de implementación en los steps
```

### Ejemplo Completado

```
Actúa como un QA Automation Engineer.

Convierte los siguientes criterios de aceptación a escenarios Gherkin:

Feature: Búsqueda de productos

Criterios de aceptación:
- El usuario puede buscar productos por nombre
- La búsqueda muestra resultados parciales (escribir "cam" muestra "camiseta")
- Si no hay resultados, muestra mensaje "No se encontraron productos"
- La búsqueda ignora mayúsculas/minúsculas
- Se muestran máximo 20 resultados por página

Genera escenarios que incluyan:
- Scenario para el happy path
- Scenarios para casos de error
- Scenario Outline con Examples para variaciones de datos
- Tags apropiados (@smoke, @regression, @critical)
```

### Tips

- Incluir los criterios de aceptación exactos produce Gherkin más preciso
- Pedir tags ayuda a organizar la suite de regresión
- Solicitar Scenario Outline cubre más combinaciones con menos código
