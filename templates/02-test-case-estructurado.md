# Test Case con Datos Estructurados

> Test case detallado con separación clara de datos. Incluye ID único, título descriptivo, precondiciones, pasos numerados y datos de prueba en tabla separada.

---

## Template

| Campo | Valor |
|-------|-------|
| **ID** | TC-[módulo]-[número] |
| **Título** | [Acción] + [Objeto] + [Condición] |
| **Módulo** | [COMPLETAR] |
| **Prioridad** | Alta / Media / Baja |
| **Tipo** | Funcional / Regresión / Smoke / E2E |
| **Automatizado** | Sí / No |
| **Autor** | [COMPLETAR] |
| **Fecha** | [COMPLETAR] |

### Precondiciones
1. [COMPLETAR: Estado inicial requerido]
2. [COMPLETAR: Datos necesarios]
3. [COMPLETAR: Permisos o roles requeridos]

### Pasos

| # | Acción | Datos | Resultado Esperado |
|---|--------|-------|-------------------|
| 1 | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| 2 | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |
| 3 | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

### Datos de Prueba

| Variable | Valor Válido | Valor Inválido | Boundary |
|----------|-------------|----------------|----------|
| [COMPLETAR] | [COMPLETAR] | [COMPLETAR] | [COMPLETAR] |

### Postcondiciones
- [COMPLETAR: Estado esperado del sistema después de la ejecución]

### Tags
`[prioridad]` `[módulo]` `[tipo]` `[sprint]`

---

## Ejemplo Completado

<details>
<summary>Ver ejemplo: Login con credenciales válidas</summary>

| Campo | Valor |
|-------|-------|
| **ID** | TC-AUTH-001 |
| **Título** | Verificar login exitoso con email y contraseña válidos |
| **Módulo** | Autenticación |
| **Prioridad** | Alta |
| **Tipo** | Funcional / Smoke |
| **Automatizado** | Sí — `tests/auth/login.spec.ts` |
| **Autor** | Elio Navarrete |
| **Fecha** | 2026-03-01 |

### Precondiciones
1. Usuario registrado con email `user@test.com` y contraseña `Test1234!`
2. Cuenta activa (no bloqueada ni suspendida)
3. Navegador limpio (sin sesión activa)

### Pasos

| # | Acción | Datos | Resultado Esperado |
|---|--------|-------|-------------------|
| 1 | Navegar a la página de login | URL: `/login` | Formulario de login visible con campos email y contraseña |
| 2 | Ingresar email | `user@test.com` | Campo muestra el email ingresado |
| 3 | Ingresar contraseña | `Test1234!` | Campo muestra dots/bullets |
| 4 | Hacer clic en "Iniciar Sesión" | — | Redirección a `/dashboard` en < 3 segundos |
| 5 | Verificar sesión activa | — | Nombre del usuario visible en header. Cookie de sesión creada |

### Datos de Prueba

| Variable | Valor Válido | Valor Inválido | Boundary |
|----------|-------------|----------------|----------|
| Email | `user@test.com` | `usertest.com` (sin @) | `a@b.co` (mínimo válido) |
| Contraseña | `Test1234!` | `test` (sin mayúscula ni número) | `Ab1!xxxx` (8 chars exactos) |

### Tags
`alta` `autenticación` `smoke` `sprint-14`

</details>

---

> **Tip**: El título debe responder "¿qué estoy probando?" sin leer los pasos. Usa el patrón: **Acción + Objeto + Condición**.
