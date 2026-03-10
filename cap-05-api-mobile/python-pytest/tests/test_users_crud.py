"""
Tests CRUD para el endpoint /users de Reqres API.

Cubre las operaciones fundamentales:
- GET    /users      (listar con paginacion)
- GET    /users/:id  (obtener usuario individual)
- POST   /users      (crear usuario)
- PUT    /users/:id  (actualizacion completa)
- PATCH  /users/:id  (actualizacion parcial)
- DELETE /users/:id  (eliminar usuario)
"""

import pytest
from faker import Faker

fake = Faker()


# ---------------------------------------------------------------------------
# GET - Listar usuarios
# ---------------------------------------------------------------------------

class TestListUsers:
    """Tests para GET /users con paginacion."""

    def test_get_users_default_page(self, session, base_url):
        """Verificar que la pagina por defecto retorna usuarios."""
        response = session.get(f"{base_url}/users")

        assert response.status_code == 200

        body = response.json()
        assert body["page"] == 1
        assert body["per_page"] == 6
        assert len(body["data"]) == 6
        assert body["total"] > 0
        assert body["total_pages"] > 0

    @pytest.mark.parametrize("page,expected_page", [
        (1, 1),
        (2, 2),
    ])
    def test_get_users_pagination(self, session, base_url, page, expected_page):
        """Verificar que la paginacion funciona correctamente."""
        response = session.get(f"{base_url}/users", params={"page": page})

        assert response.status_code == 200

        body = response.json()
        assert body["page"] == expected_page
        assert len(body["data"]) > 0

    def test_get_users_per_page(self, session, base_url):
        """Verificar que se puede controlar la cantidad de resultados por pagina."""
        response = session.get(f"{base_url}/users", params={"per_page": 3})

        assert response.status_code == 200

        body = response.json()
        assert body["per_page"] == 3
        assert len(body["data"]) == 3

    def test_get_users_response_structure(self, session, base_url):
        """Verificar que la respuesta tiene la estructura esperada de paginacion."""
        response = session.get(f"{base_url}/users")
        body = response.json()

        # Verificar campos de paginacion
        assert "page" in body
        assert "per_page" in body
        assert "total" in body
        assert "total_pages" in body
        assert "data" in body
        assert "support" in body

    def test_get_users_data_fields(self, session, base_url):
        """Verificar que cada usuario en la lista tiene los campos esperados."""
        response = session.get(f"{base_url}/users")
        body = response.json()

        for user in body["data"]:
            assert "id" in user
            assert "email" in user
            assert "first_name" in user
            assert "last_name" in user
            assert "avatar" in user
            assert isinstance(user["id"], int)
            assert "@" in user["email"]


# ---------------------------------------------------------------------------
# GET - Usuario individual
# ---------------------------------------------------------------------------

class TestGetSingleUser:
    """Tests para GET /users/:id."""

    def test_get_single_user(self, session, base_url):
        """Verificar que se puede obtener un usuario especifico por ID."""
        response = session.get(f"{base_url}/users/2")

        assert response.status_code == 200

        user = response.json()["data"]
        assert user["id"] == 2
        assert user["email"] == "janet.weaver@reqres.in"
        assert user["first_name"] == "Janet"
        assert user["last_name"] == "Weaver"
        assert user["avatar"].startswith("https://")

    @pytest.mark.parametrize("user_id", [1, 5, 7, 12])
    def test_get_various_users(self, session, base_url, user_id):
        """Verificar que multiples IDs de usuario retornan respuestas validas."""
        response = session.get(f"{base_url}/users/{user_id}")

        assert response.status_code == 200

        user = response.json()["data"]
        assert user["id"] == user_id
        assert user["email"] is not None
        assert user["first_name"] is not None
        assert user["last_name"] is not None

    def test_get_single_user_includes_support(self, session, base_url):
        """Verificar que la respuesta incluye la seccion de soporte."""
        response = session.get(f"{base_url}/users/2")
        body = response.json()

        assert "support" in body
        assert "url" in body["support"]
        assert "text" in body["support"]


# ---------------------------------------------------------------------------
# POST - Crear usuario
# ---------------------------------------------------------------------------

class TestCreateUser:
    """Tests para POST /users."""

    def test_create_user(self, session, base_url):
        """Verificar que se puede crear un usuario con datos validos."""
        payload = {
            "name": fake.name(),
            "job": fake.job(),
        }

        response = session.post(f"{base_url}/users", json=payload)

        assert response.status_code == 201

        body = response.json()
        assert body["name"] == payload["name"]
        assert body["job"] == payload["job"]
        assert "id" in body
        assert "createdAt" in body

    def test_create_user_returns_id(self, session, base_url):
        """Verificar que el usuario creado recibe un ID asignado."""
        payload = {"name": "QA Tester", "job": "Quality Assurance"}

        response = session.post(f"{base_url}/users", json=payload)
        body = response.json()

        assert body["id"] is not None
        assert isinstance(body["id"], str)  # Reqres retorna el ID como string

    def test_create_user_returns_timestamp(self, session, base_url):
        """Verificar que la respuesta incluye un timestamp de creacion."""
        payload = {"name": fake.name(), "job": fake.job()}

        response = session.post(f"{base_url}/users", json=payload)
        body = response.json()

        assert "createdAt" in body
        # El timestamp debe tener formato ISO 8601
        assert "T" in body["createdAt"]


# ---------------------------------------------------------------------------
# PUT - Actualizacion completa
# ---------------------------------------------------------------------------

class TestUpdateUser:
    """Tests para PUT /users/:id."""

    def test_update_user_full(self, session, base_url):
        """Verificar actualizacion completa de un usuario."""
        payload = {
            "name": fake.name(),
            "job": fake.job(),
        }

        response = session.put(f"{base_url}/users/2", json=payload)

        assert response.status_code == 200

        body = response.json()
        assert body["name"] == payload["name"]
        assert body["job"] == payload["job"]
        assert "updatedAt" in body

    def test_update_user_returns_timestamp(self, session, base_url):
        """Verificar que la actualizacion retorna un timestamp."""
        payload = {"name": "Updated Name", "job": "Updated Job"}

        response = session.put(f"{base_url}/users/2", json=payload)
        body = response.json()

        assert "updatedAt" in body
        assert "T" in body["updatedAt"]


# ---------------------------------------------------------------------------
# PATCH - Actualizacion parcial
# ---------------------------------------------------------------------------

class TestPatchUser:
    """Tests para PATCH /users/:id."""

    def test_patch_user_name_only(self, session, base_url):
        """Verificar actualizacion parcial solo del nombre."""
        payload = {"name": fake.name()}

        response = session.patch(f"{base_url}/users/2", json=payload)

        assert response.status_code == 200

        body = response.json()
        assert body["name"] == payload["name"]
        assert "updatedAt" in body

    def test_patch_user_job_only(self, session, base_url):
        """Verificar actualizacion parcial solo del trabajo."""
        payload = {"job": fake.job()}

        response = session.patch(f"{base_url}/users/2", json=payload)

        assert response.status_code == 200

        body = response.json()
        assert body["job"] == payload["job"]
        assert "updatedAt" in body


# ---------------------------------------------------------------------------
# DELETE - Eliminar usuario
# ---------------------------------------------------------------------------

class TestDeleteUser:
    """Tests para DELETE /users/:id."""

    def test_delete_user(self, session, base_url):
        """Verificar que se puede eliminar un usuario."""
        response = session.delete(f"{base_url}/users/2")

        assert response.status_code == 204
        assert response.text == ""

    def test_delete_user_no_content(self, session, base_url):
        """Verificar que DELETE retorna body vacio."""
        response = session.delete(f"{base_url}/users/5")

        assert response.status_code == 204
        assert len(response.content) == 0
