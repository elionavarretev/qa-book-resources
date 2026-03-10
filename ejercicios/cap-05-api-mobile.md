# Ejercicios Capítulo 5: Testing de APIs

## Ejercicio 1: Validar Schema de Respuesta

**Enunciado:** Escribe un test que valide el schema completo de la respuesta de GET /api/users/2 de Reqres.in.

### Solución de referencia (Python)

```python
import requests
import pytest
from jsonschema import validate

USER_SCHEMA = {
    "type": "object",
    "required": ["data", "support"],
    "properties": {
        "data": {
            "type": "object",
            "required": ["id", "email", "first_name", "last_name", "avatar"],
            "properties": {
                "id": {"type": "integer", "minimum": 1},
                "email": {"type": "string", "format": "email"},
                "first_name": {"type": "string", "minLength": 1},
                "last_name": {"type": "string", "minLength": 1},
                "avatar": {"type": "string", "format": "uri"}
            }
        },
        "support": {
            "type": "object",
            "required": ["url", "text"],
            "properties": {
                "url": {"type": "string"},
                "text": {"type": "string"}
            }
        }
    }
}

def test_user_response_matches_schema():
    response = requests.get("https://reqres.in/api/users/2")
    assert response.status_code == 200
    validate(instance=response.json(), schema=USER_SCHEMA)
```

**Por qué es importante:** La validación de schema detecta cambios inesperados en la API (campos removidos, tipos cambiados) antes de que impacten al frontend.

---

## Ejercicio 2: Tests CRUD Completos

**Enunciado:** Implementa el ciclo CRUD completo (Create, Read, Update, Delete) para el recurso /users de Reqres.in.

### Solución de referencia (TypeScript con Vitest)

```typescript
import { describe, it, expect } from 'vitest';
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://reqres.in/api',
  validateStatus: () => true,
});

describe('CRUD completo de usuarios', () => {
  let createdId: number;

  it('CREATE: crea un usuario nuevo', async () => {
    const { status, data } = await api.post('/users', {
      name: 'QA Engineer',
      job: 'Test Automation',
    });

    expect(status).toBe(201);
    expect(data).toHaveProperty('id');
    expect(data.name).toBe('QA Engineer');
    createdId = Number(data.id);
  });

  it('READ: obtiene un usuario existente', async () => {
    const { status, data } = await api.get('/users/2');

    expect(status).toBe(200);
    expect(data.data).toHaveProperty('id', 2);
    expect(data.data).toHaveProperty('email');
    expect(data.data).toHaveProperty('first_name');
  });

  it('UPDATE: actualiza un usuario con PUT', async () => {
    const { status, data } = await api.put('/users/2', {
      name: 'Updated Name',
      job: 'Senior QA',
    });

    expect(status).toBe(200);
    expect(data.name).toBe('Updated Name');
    expect(data).toHaveProperty('updatedAt');
  });

  it('DELETE: elimina un usuario', async () => {
    const { status } = await api.delete('/users/2');
    expect(status).toBe(204);
  });

  it('READ NOT FOUND: usuario inexistente retorna 404', async () => {
    const { status } = await api.get('/users/999');
    expect(status).toBe(404);
  });
});
```

**Nota:** Reqres.in simula las respuestas; los datos no persisten realmente. Es ideal para practicar la estructura de tests.

---

## Ejercicio 3: Testing de Autenticación

**Enunciado:** Escribe tests para el flujo de login/registro de Reqres.in cubriendo casos exitosos y de error.

### Solución de referencia (Python)

```python
import requests
import pytest

BASE_URL = "https://reqres.in/api"

class TestLogin:
    def test_login_exitoso(self):
        response = requests.post(f"{BASE_URL}/login", json={
            "email": "eve.holt@reqres.in",
            "password": "cityslicka"
        })
        assert response.status_code == 200
        assert "token" in response.json()

    def test_login_sin_password(self):
        response = requests.post(f"{BASE_URL}/login", json={
            "email": "eve.holt@reqres.in"
        })
        assert response.status_code == 400
        assert response.json()["error"] == "Missing password"

    def test_login_sin_email(self):
        response = requests.post(f"{BASE_URL}/login", json={
            "password": "cityslicka"
        })
        assert response.status_code == 400
        assert response.json()["error"] == "Missing email or username"

class TestRegister:
    def test_registro_exitoso(self):
        response = requests.post(f"{BASE_URL}/register", json={
            "email": "eve.holt@reqres.in",
            "password": "pistol"
        })
        assert response.status_code == 200
        data = response.json()
        assert "id" in data
        assert "token" in data

    def test_registro_sin_password(self):
        response = requests.post(f"{BASE_URL}/register", json={
            "email": "eve.holt@reqres.in"
        })
        assert response.status_code == 400
```
