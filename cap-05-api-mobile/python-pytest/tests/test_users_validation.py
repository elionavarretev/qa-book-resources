"""
Tests de validacion y casos negativos para el endpoint /users.

Cubre:
- Requests a recursos inexistentes (404)
- Requests con body vacio o invalido
- Validacion de JSON Schema en las respuestas
- Validacion de tipos de datos en la respuesta
"""

import json
import os

import pytest
from jsonschema import validate, ValidationError


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def load_schema(schema_name: str) -> dict:
    """Cargar un JSON Schema desde la carpeta schemas/."""
    schema_dir = os.path.join(
        os.path.dirname(os.path.dirname(__file__)),
        "schemas",
    )
    schema_path = os.path.join(schema_dir, schema_name)
    with open(schema_path, "r") as f:
        return json.load(f)


# ---------------------------------------------------------------------------
# Tests de recursos inexistentes
# ---------------------------------------------------------------------------

class TestUserNotFound:
    """Tests para usuarios que no existen."""

    def test_get_user_not_found(self, session, base_url):
        """GET /users/999 debe retornar 404 con body vacio."""
        response = session.get(f"{base_url}/users/999")

        assert response.status_code == 404

        body = response.json()
        assert body == {}

    @pytest.mark.parametrize("user_id", [0, 999, 9999, 100000])
    def test_get_nonexistent_user_ids(self, session, base_url, user_id):
        """Verificar que varios IDs inexistentes retornan 404."""
        response = session.get(f"{base_url}/users/{user_id}")

        assert response.status_code == 404
        assert response.json() == {}

    def test_get_user_not_found_empty_body(self, session, base_url):
        """Verificar que la respuesta 404 tiene un objeto JSON vacio."""
        response = session.get(f"{base_url}/users/999")
        body = response.json()

        assert isinstance(body, dict)
        assert len(body) == 0


# ---------------------------------------------------------------------------
# Tests de body vacio/invalido
# ---------------------------------------------------------------------------

class TestEmptyAndInvalidBody:
    """Tests para requests con body vacio o datos faltantes."""

    def test_create_user_empty_body(self, session, base_url):
        """POST /users con body vacio aun retorna 201 en Reqres."""
        response = session.post(f"{base_url}/users", json={})

        # Reqres acepta bodies vacios y retorna 201 con id + createdAt
        assert response.status_code == 201

        body = response.json()
        assert "id" in body
        assert "createdAt" in body

    def test_create_user_only_name(self, session, base_url):
        """POST /users solo con name, sin job."""
        payload = {"name": "Solo Nombre"}

        response = session.post(f"{base_url}/users", json=payload)

        assert response.status_code == 201

        body = response.json()
        assert body["name"] == "Solo Nombre"
        assert "id" in body

    def test_create_user_only_job(self, session, base_url):
        """POST /users solo con job, sin name."""
        payload = {"job": "Solo Trabajo"}

        response = session.post(f"{base_url}/users", json=payload)

        assert response.status_code == 201

        body = response.json()
        assert body["job"] == "Solo Trabajo"
        assert "id" in body

    def test_create_user_extra_fields_ignored(self, session, base_url):
        """POST /users con campos extra son aceptados por la API."""
        payload = {
            "name": "Test User",
            "job": "Tester",
            "extra_field": "should be accepted",
            "another": 12345,
        }

        response = session.post(f"{base_url}/users", json=payload)

        assert response.status_code == 201


# ---------------------------------------------------------------------------
# Tests de validacion de JSON Schema
# ---------------------------------------------------------------------------

class TestJsonSchemaValidation:
    """Validar que las respuestas cumplen con el JSON Schema definido."""

    @pytest.fixture
    def user_schema(self):
        """Cargar el schema de usuario una vez por clase de test."""
        return load_schema("user_schema.json")

    def test_single_user_matches_schema(self, session, base_url, user_schema):
        """Verificar que GET /users/2 cumple con el JSON Schema."""
        response = session.get(f"{base_url}/users/2")

        assert response.status_code == 200

        user = response.json()["data"]
        validate(instance=user, schema=user_schema)

    @pytest.mark.parametrize("user_id", [1, 3, 6, 10, 12])
    def test_multiple_users_match_schema(self, session, base_url, user_schema, user_id):
        """Verificar que varios usuarios cumplen con el JSON Schema."""
        response = session.get(f"{base_url}/users/{user_id}")

        assert response.status_code == 200

        user = response.json()["data"]
        validate(instance=user, schema=user_schema)

    def test_all_users_in_list_match_schema(self, session, base_url, user_schema):
        """Verificar que todos los usuarios de la lista cumplen el schema."""
        response = session.get(f"{base_url}/users", params={"per_page": 12})

        assert response.status_code == 200

        for user in response.json()["data"]:
            validate(instance=user, schema=user_schema)

    def test_schema_rejects_invalid_user(self, user_schema):
        """Verificar que el schema rechaza un objeto de usuario incompleto."""
        invalid_user = {
            "id": 1,
            "email": "test@test.com",
            # Faltan first_name, last_name, avatar
        }

        with pytest.raises(ValidationError):
            validate(instance=invalid_user, schema=user_schema)

    def test_schema_rejects_wrong_types(self, user_schema):
        """Verificar que el schema rechaza tipos de datos incorrectos."""
        wrong_types = {
            "id": "not-a-number",  # deberia ser int
            "email": "test@test.com",
            "first_name": "Test",
            "last_name": "User",
            "avatar": "https://example.com/avatar.jpg",
        }

        with pytest.raises(ValidationError):
            validate(instance=wrong_types, schema=user_schema)


# ---------------------------------------------------------------------------
# Tests de validacion de tipos de datos en respuesta
# ---------------------------------------------------------------------------

class TestResponseDataTypes:
    """Verificar que los tipos de datos en las respuestas son correctos."""

    def test_user_list_pagination_types(self, session, base_url):
        """Verificar los tipos de datos de los campos de paginacion."""
        response = session.get(f"{base_url}/users")
        body = response.json()

        assert isinstance(body["page"], int)
        assert isinstance(body["per_page"], int)
        assert isinstance(body["total"], int)
        assert isinstance(body["total_pages"], int)
        assert isinstance(body["data"], list)

    def test_user_id_is_integer(self, session, base_url):
        """Verificar que el ID del usuario es un entero."""
        response = session.get(f"{base_url}/users/2")
        user = response.json()["data"]

        assert isinstance(user["id"], int)

    def test_user_email_format(self, session, base_url):
        """Verificar que el email tiene formato valido basico."""
        response = session.get(f"{base_url}/users/2")
        user = response.json()["data"]

        assert "@" in user["email"]
        assert "." in user["email"]

    def test_user_avatar_is_url(self, session, base_url):
        """Verificar que el avatar es una URL valida."""
        response = session.get(f"{base_url}/users/2")
        user = response.json()["data"]

        assert user["avatar"].startswith("https://")

    def test_response_content_type_is_json(self, session, base_url):
        """Verificar que la API retorna Content-Type JSON."""
        response = session.get(f"{base_url}/users")

        assert "application/json" in response.headers.get("Content-Type", "")
