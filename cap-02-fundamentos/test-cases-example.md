# Ejemplos de Test Cases con Técnicas de Diseño

## Escenario: Formulario de Registro de Usuario

**Campos:**
- Nombre: 2-50 caracteres
- Email: formato válido
- Contraseña: mínimo 8 caracteres, 1 mayúscula, 1 número, 1 especial
- Fecha de nacimiento: mayor de 18 años

---

## 1. Partición de Equivalencias

### Campo: Nombre

| Clase | Tipo | Valores de ejemplo | Resultado esperado |
|-------|------|-------------------|-------------------|
| Válida | Dentro del rango | "Juan", "María García López" | Aceptado |
| Inválida — muy corto | < 2 caracteres | "J" | Error: mínimo 2 caracteres |
| Inválida — muy largo | > 50 caracteres | "A" × 51 | Error: máximo 50 caracteres |
| Inválida — vacío | 0 caracteres | "" | Error: campo requerido |
| Inválida — solo espacios | Espacios en blanco | "   " | Error: nombre inválido |

### Campo: Email

| Clase | Tipo | Valores de ejemplo | Resultado esperado |
|-------|------|-------------------|-------------------|
| Válida | Formato correcto | "user@domain.com" | Aceptado |
| Inválida — sin @ | Formato incorrecto | "userdomain.com" | Error: email inválido |
| Inválida — sin dominio | Formato incorrecto | "user@" | Error: email inválido |
| Inválida — duplicado | Ya existe | "existing@test.com" | Error: email ya registrado |

---

## 2. Análisis de Valores Límite

### Campo: Nombre (2-50 caracteres)

| Valor | Longitud | Tipo | Resultado esperado |
|-------|----------|------|-------------------|
| "A" | 1 | Límite inferior -1 | Rechazado |
| "Ab" | 2 | Límite inferior exacto | Aceptado |
| "Abc" | 3 | Límite inferior +1 | Aceptado |
| "A" × 49 | 49 | Límite superior -1 | Aceptado |
| "A" × 50 | 50 | Límite superior exacto | Aceptado |
| "A" × 51 | 51 | Límite superior +1 | Rechazado |

### Campo: Contraseña (mínimo 8 caracteres)

| Valor | Longitud | Resultado esperado |
|-------|----------|--------------------|
| "Ab1!xxx" | 7 | Rechazado — muy corta |
| "Ab1!xxxx" | 8 | Aceptado — mínimo exacto |
| "Ab1!xxxxx" | 9 | Aceptado |

---

## 3. Tabla de Decisión

### Reglas de validación de contraseña

| Condición | R1 | R2 | R3 | R4 | R5 |
|-----------|----|----|----|----|-----|
| ≥ 8 caracteres | Sí | No | Sí | Sí | Sí |
| ≥ 1 mayúscula | Sí | Sí | No | Sí | Sí |
| ≥ 1 número | Sí | Sí | Sí | No | Sí |
| ≥ 1 especial | Sí | Sí | Sí | Sí | No |
| **Resultado** | **Válida** | **Inválida** | **Inválida** | **Inválida** | **Inválida** |

**Valores de prueba:**
- R1: `Test1234!` → Registro exitoso
- R2: `Te1!` → Error: mínimo 8 caracteres
- R3: `test1234!` → Error: requiere mayúscula
- R4: `Testtest!` → Error: requiere número
- R5: `Test12345` → Error: requiere carácter especial

---

## 4. BDD / Gherkin

```gherkin
Feature: Registro de usuario

  Scenario: Registro exitoso con datos válidos
    Given estoy en la página de registro
    When ingreso nombre "Juan Pérez"
    And ingreso email "juan@test.com"
    And ingreso contraseña "Test1234!"
    And ingreso fecha de nacimiento "1990-05-15"
    And hago clic en "Registrarse"
    Then veo el mensaje "Registro exitoso"
    And recibo un email de confirmación

  Scenario: Registro fallido con contraseña débil
    Given estoy en la página de registro
    When ingreso nombre "Juan Pérez"
    And ingreso email "juan@test.com"
    And ingreso contraseña "test"
    And hago clic en "Registrarse"
    Then veo el error "La contraseña debe tener mínimo 8 caracteres, una mayúscula, un número y un carácter especial"

  Scenario Outline: Validación de email
    Given estoy en la página de registro
    When ingreso email "<email>"
    And hago clic en "Registrarse"
    Then veo el mensaje "<mensaje>"

    Examples:
      | email              | mensaje                |
      | user@domain.com    | Registro exitoso       |
      | userdomain.com     | Email inválido         |
      | user@              | Email inválido         |
      | @domain.com        | Email inválido         |
```
