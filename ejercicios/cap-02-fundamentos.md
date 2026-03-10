# Ejercicios Capítulo 2: Fundamentos de Testing

## Ejercicio 1: Diseñar Test Cases para un Formulario de Contacto

**Enunciado:** Dado un formulario de contacto con campos: Nombre (requerido, 2-100 chars), Email (requerido, formato válido), Mensaje (requerido, 10-1000 chars), diseña test cases usando partición de equivalencias y valores límite.

### Solución de referencia

#### Partición de Equivalencias

| Campo | Clase válida | Clase inválida |
|-------|-------------|----------------|
| Nombre | "Juan García" (dentro del rango) | "" (vacío), "A" (muy corto), "A"×101 (muy largo) |
| Email | "user@domain.com" | "userdomain.com" (sin @), "user@" (sin dominio), "" (vacío) |
| Mensaje | "Hola, necesito ayuda con mi pedido" (10-1000) | "Hola" (muy corto), "" (vacío), "A"×1001 (muy largo) |

#### Valores Límite — Campo Nombre

| Valor | Longitud | Esperado |
|-------|----------|----------|
| "A" | 1 | Rechazado |
| "Ab" | 2 | Aceptado |
| "Abc" | 3 | Aceptado |
| "A"×99 | 99 | Aceptado |
| "A"×100 | 100 | Aceptado |
| "A"×101 | 101 | Rechazado |

#### Valores Límite — Campo Mensaje

| Valor | Longitud | Esperado |
|-------|----------|----------|
| "A"×9 | 9 | Rechazado |
| "A"×10 | 10 | Aceptado |
| "A"×11 | 11 | Aceptado |
| "A"×999 | 999 | Aceptado |
| "A"×1000 | 1000 | Aceptado |
| "A"×1001 | 1001 | Rechazado |

---

## Ejercicio 2: Tabla de Decisión

**Enunciado:** Un sistema de descuentos aplica: 10% si el cliente es premium, 5% adicional si la compra supera $100, y envío gratis si ambas condiciones se cumplen. Diseña la tabla de decisión.

### Solución de referencia

| Condición | R1 | R2 | R3 | R4 |
|-----------|----|----|----|----|
| Cliente premium | Sí | Sí | No | No |
| Compra > $100 | Sí | No | Sí | No |
| **Descuento 10%** | Sí | Sí | No | No |
| **Descuento 5% adicional** | Sí | No | Sí | No |
| **Envío gratis** | Sí | No | No | No |
| **Descuento total** | 15% | 10% | 5% | 0% |

**Test cases derivados:**
- R1: Cliente premium compra $150 -> 15% descuento + envío gratis -> Total: $127.50 + $0 envío
- R2: Cliente premium compra $80 -> 10% descuento -> Total: $72 + envío normal
- R3: Cliente regular compra $120 -> 5% descuento -> Total: $114 + envío normal
- R4: Cliente regular compra $50 -> sin descuento -> Total: $50 + envío normal
