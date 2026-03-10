# Bug Report Profesional

> Reporte de bug que un desarrollador pueda reproducir sin preguntas adicionales.

---

## Template

| Campo | Valor |
|-------|-------|
| **ID** | BUG-[número] |
| **Título** | [Qué falla] + [Dónde] + [Cuándo] |
| **Severidad** | Crítica / Alta / Media / Baja |
| **Prioridad** | P1 / P2 / P3 / P4 |
| **Estado** | Nuevo / En Progreso / Resuelto / Cerrado |
| **Reportado por** | [COMPLETAR] |
| **Asignado a** | [COMPLETAR] |
| **Fecha** | [COMPLETAR] |
| **Versión/Build** | [COMPLETAR] |
| **Sprint** | [COMPLETAR] |

### Ambiente

| Componente | Detalle |
|------------|---------|
| **Browser** | [COMPLETAR] (ej: Chrome 122, Firefox 124) |
| **OS** | [COMPLETAR] (ej: macOS 15.3, Windows 11) |
| **Dispositivo** | [COMPLETAR] (ej: Desktop, iPhone 15 Pro) |
| **Ambiente** | [COMPLETAR] (ej: QA, Staging, Producción) |
| **URL** | [COMPLETAR] |

### Descripción
[COMPLETAR: Descripción breve y clara del problema]

### Pasos de Reproducción

1. [COMPLETAR]
2. [COMPLETAR]
3. [COMPLETAR]

**Frecuencia de reproducción**: [Siempre / Intermitente (~X%) / Una vez]

### Resultado Actual
[COMPLETAR: Qué ocurre actualmente]

### Resultado Esperado
[COMPLETAR: Qué debería ocurrir según los requisitos]

### Impacto en el Usuario
[COMPLETAR: Cómo afecta esto al usuario final]

### Evidencia
- [ ] Screenshot adjunto
- [ ] Video adjunto
- [ ] Logs del navegador (Console)
- [ ] Logs del servidor
- [ ] Request/Response de red (Network tab)

### Notas Adicionales
[COMPLETAR: Workarounds conocidos, observaciones, posible causa raíz]

---

## Ejemplo Completado

<details>
<summary>Ver ejemplo: Error en cálculo de descuento</summary>

| Campo | Valor |
|-------|-------|
| **ID** | BUG-2847 |
| **Título** | Descuento se aplica dos veces al cambiar cantidad en el carrito |
| **Severidad** | Crítica |
| **Prioridad** | P1 |
| **Reportado por** | Elio Navarrete |
| **Asignado a** | Carlos Mendoza |
| **Versión/Build** | v3.2.0-rc1 (build #1847) |

### Ambiente
| Componente | Detalle |
|------------|---------|
| **Browser** | Chrome 122.0.6261 |
| **OS** | macOS 15.3 |
| **Ambiente** | Staging |
| **URL** | `https://staging.eshop.com/cart` |

### Descripción
Al modificar la cantidad de un producto con cupón de descuento aplicado, el descuento se duplica en el total. El precio final muestra un descuento del 20% en lugar del 10% configurado.

### Pasos de Reproducción
1. Iniciar sesión con usuario `qa-test@eshop.com`
2. Agregar producto "Laptop Pro X" ($999.99) al carrito
3. Aplicar cupón `SAVE10` (10% de descuento) — Total: $899.99
4. Cambiar cantidad de 1 a 2
5. **Observar el total**: muestra $1,599.98 en lugar de $1,799.98

**Frecuencia**: Siempre (100% reproducible)

### Resultado Actual
Total = $1,599.98 (descuento aplicado: 20% → $400.00)

### Resultado Esperado
Total = $1,799.98 (descuento aplicado: 10% → $200.00)

### Impacto en el Usuario
Los usuarios están pagando menos de lo que deberían. Pérdida directa de revenue. Afecta a todos los usuarios con cupones activos.

### Notas
Posible causa raíz: el evento `onQuantityChange` re-ejecuta `applyDiscount()` sin validar si ya fue aplicado. El workaround temporal es remover y re-aplicar el cupón manualmente.

</details>

---

> **Tip**: El título debe permitir entender el bug sin abrirlo. Incluye contexto de negocio en el impacto, no solo el error técnico.
