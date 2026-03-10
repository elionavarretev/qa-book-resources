# Ejercicios Capítulo 3: Tipos de Testing

## Ejercicio 1: Clasificar Tests por Tipo

**Enunciado:** Para cada escenario, identifica qué tipo de testing aplica y justifica.

### Solución de referencia

| Escenario | Tipo | Justificación |
|-----------|------|---------------|
| Verificar que el botón de login funciona | Funcional | Valida comportamiento especificado |
| La página carga en menos de 2 segundos | Rendimiento | Mide tiempo de respuesta |
| Verificar que no hay SQL injection en el login | Seguridad | Evalúa vulnerabilidades |
| La app funciona en Chrome, Firefox y Safari | Compatibilidad | Valida en múltiples navegadores |
| Un usuario ciego puede navegar con screen reader | Accesibilidad | Evalúa WCAG compliance |
| 1000 usuarios simultáneos pueden hacer checkout | Carga | Mide rendimiento bajo volumen |
| El sistema se recupera después de un crash del DB | Recuperación | Valida resiliencia |
| El flujo de compra es intuitivo para nuevos usuarios | Usabilidad | Evalúa experiencia de usuario |

---

## Ejercicio 2: Diseñar Suite de Smoke Tests

**Enunciado:** Para un e-commerce, define los 10 smoke tests más críticos que ejecutarías en cada deploy.

### Solución de referencia

| # | Smoke Test | Justificación |
|---|-----------|---------------|
| 1 | Homepage carga correctamente | Punto de entrada principal |
| 2 | Login con credenciales válidas | Acceso al sistema |
| 3 | Búsqueda de productos retorna resultados | Core del negocio |
| 4 | Página de producto muestra precio y foto | Información esencial |
| 5 | Agregar producto al carrito | Inicio del funnel de compra |
| 6 | Ver carrito con productos | Paso intermedio crítico |
| 7 | Proceso de checkout completo | Generación de revenue |
| 8 | Pago procesado correctamente | Transacción financiera |
| 9 | Email de confirmación enviado | Comunicación post-compra |
| 10 | Página de "Mi cuenta" accesible | Self-service del usuario |

**Criterio de selección:** Cada test cubre un paso del flujo de compra (funnel) o una funcionalidad sin la cual el negocio no opera.

---

## Ejercicio 3: Plan de Testing de API

**Enunciado:** Define los escenarios de testing para un endpoint POST /api/orders que crea una orden de compra.

### Solución de referencia

**Happy path:**
- Crear orden con datos válidos -> 201 Created
- Verificar que la respuesta incluye orderId, total, status

**Validaciones:**
- Body vacío -> 400 Bad Request
- Sin campo obligatorio (productId) -> 400 con mensaje descriptivo
- Cantidad negativa -> 400
- Producto inexistente -> 404

**Autenticación:**
- Sin token -> 401 Unauthorized
- Token expirado -> 401
- Token de otro usuario -> 403 Forbidden

**Negocio:**
- Producto sin stock -> 409 Conflict con mensaje "Out of stock"
- Cantidad mayor al stock -> 409
- Descuento aplicado correctamente al total
- Impuestos calculados según la dirección

**Headers:**
- Content-Type: application/json requerido
- Respuesta incluye Content-Type y request-id
