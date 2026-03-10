# Prompts: Automatización de Tests

## Prompt 1: Generar Test E2E con Playwright

### Template

```
Actúa como un QA Automation Engineer experto en Playwright con TypeScript.

Genera un test E2E para el siguiente flujo:
[DESCRIBIR EL FLUJO]

Aplicación bajo prueba: [URL O DESCRIPCIÓN]

Requisitos del código:
- Usar Page Object Model
- Selectores resilientes (data-testid, roles ARIA, texto visible)
- Assertions explícitas con expect
- Manejo de waits implícitos (no hardcoded sleeps)
- Comentarios en español explicando cada paso

Incluye:
1. El Page Object con sus métodos
2. El archivo de test (.spec.ts)
3. Cualquier fixture necesaria
```

### Ejemplo Completado

```
Actúa como un QA Automation Engineer experto en Playwright con TypeScript.

Genera un test E2E para el siguiente flujo:
"Login -> Agregar 2 productos al carrito -> Ir al checkout ->
Completar datos de envío -> Verificar resumen -> Confirmar compra"

Aplicación bajo prueba: https://www.saucedemo.com
Credenciales: standard_user / secret_sauce

Requisitos del código:
- Usar Page Object Model
- Selectores resilientes (data-testid, roles ARIA, texto visible)
- Assertions explícitas con expect
- Manejo de waits implícitos (no hardcoded sleeps)
- Comentarios en español explicando cada paso

Incluye:
1. El Page Object con sus métodos
2. El archivo de test (.spec.ts)
3. Cualquier fixture necesaria
```

### Tips

- Especificar la URL real permite generar selectores más precisos
- Pedir POM desde el inicio produce código más mantenible
- Mencionar "no hardcoded sleeps" previene flaky tests

---

## Prompt 2: Generar Tests de API

### Template

```
Actúa como un QA Automation Engineer.

Genera tests automatizados de API para el siguiente endpoint:

**Método:** [GET/POST/PUT/DELETE]
**URL:** [ENDPOINT]
**Headers:** [HEADERS REQUERIDOS]
**Body (si aplica):** [EJEMPLO DE BODY]
**Respuesta esperada:** [EJEMPLO DE RESPUESTA]

Framework: [pytest + requests / Vitest + axios]

Incluye tests para:
1. Happy path (respuesta exitosa)
2. Validación de schema de respuesta
3. Códigos de error (400, 401, 404, 500)
4. Validación de headers de respuesta
5. Tests con datos parametrizados

Usa fixtures/helpers para setup común. Incluye assertions detalladas.
```

### Tips

- Proporcionar ejemplos reales de request/response mejora la precisión
- Especificar el framework evita ambigüedades en la sintaxis
- Pedir parametrización cubre más escenarios con menos código
