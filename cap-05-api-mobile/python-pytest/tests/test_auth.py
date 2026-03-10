"""
Tests de autenticacion para Reqres API.

Cubre:
- POST /login  (credenciales validas e invalidas)
- POST /register (registro exitoso y fallido)

Nota: Reqres solo acepta usuarios predefinidos para login/register.
El usuario valido es eve.holt@reqres.in con password "cityslicka".
"""

import pytest


# ---------------------------------------------------------------------------
# Login - Casos exitosos
# ---------------------------------------------------------------------------

class TestLoginSuccess:
    """Tests para POST /login con credenciales validas."""

    def test_login_successful(self, session, base_url):
        """Login exitoso retorna un token."""
        payload = {
            "email": "eve.holt@reqres.in",
            "password": "cityslicka",
        }

        response = session.post(f"{base_url}/login", json=payload)

        assert response.status_code == 200

        body = response.json()
        assert "token" in body
        assert isinstance(body["token"], str)
        assert len(body["token"]) > 0

    def test_login_token_is_not_empty(self, session, base_url):
        """Verificar que el token retornado no esta vacio."""
        payload = {
            "email": "eve.holt@reqres.in",
            "password": "cityslicka",
        }

        response = session.post(f"{base_url}/login", json=payload)
        body = response.json()

        assert body["token"].strip() != ""


# ---------------------------------------------------------------------------
# Login - Casos de error
# ---------------------------------------------------------------------------

class TestLoginFailure:
    """Tests para POST /login con credenciales invalidas o incompletas."""

    def test_login_missing_password(self, session, base_url):
        """Login sin password retorna 400 con mensaje de error."""
        payload = {
            "email": "eve.holt@reqres.in",
        }

        response = session.post(f"{base_url}/login", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert body["error"] == "Missing password"

    def test_login_missing_email(self, session, base_url):
        """Login sin email retorna 400 con mensaje de error."""
        payload = {
            "password": "cityslicka",
        }

        response = session.post(f"{base_url}/login", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert body["error"] == "Missing email or username"

    def test_login_empty_body(self, session, base_url):
        """Login con body vacio retorna 400."""
        response = session.post(f"{base_url}/login", json={})

        assert response.status_code == 400

        body = response.json()
        assert "error" in body

    @pytest.mark.parametrize("email,password,expected_error", [
        ("eve.holt@reqres.in", None, "Missing password"),
        (None, "cityslicka", "Missing email or username"),
    ])
    def test_login_missing_fields_parametrized(
        self, session, base_url, email, password, expected_error
    ):
        """Verificar mensajes de error para cada campo faltante."""
        payload = {}
        if email is not None:
            payload["email"] = email
        if password is not None:
            payload["password"] = password

        response = session.post(f"{base_url}/login", json=payload)

        assert response.status_code == 400
        assert response.json()["error"] == expected_error

    def test_login_user_not_defined(self, session, base_url):
        """Login con un usuario no definido en Reqres retorna 400."""
        payload = {
            "email": "unknown@example.com",
            "password": "secret123",
        }

        response = session.post(f"{base_url}/login", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert body["error"] == "user not found"


# ---------------------------------------------------------------------------
# Register - Casos exitosos
# ---------------------------------------------------------------------------

class TestRegisterSuccess:
    """Tests para POST /register con datos validos."""

    def test_register_successful(self, session, base_url):
        """Registro exitoso retorna id y token."""
        payload = {
            "email": "eve.holt@reqres.in",
            "password": "pistol",
        }

        response = session.post(f"{base_url}/register", json=payload)

        assert response.status_code == 200

        body = response.json()
        assert "id" in body
        assert "token" in body
        assert isinstance(body["id"], int)
        assert isinstance(body["token"], str)

    def test_register_returns_valid_id(self, session, base_url):
        """Verificar que el registro retorna un ID positivo."""
        payload = {
            "email": "eve.holt@reqres.in",
            "password": "pistol",
        }

        response = session.post(f"{base_url}/register", json=payload)
        body = response.json()

        assert body["id"] > 0


# ---------------------------------------------------------------------------
# Register - Casos de error
# ---------------------------------------------------------------------------

class TestRegisterFailure:
    """Tests para POST /register con datos invalidos o incompletos."""

    def test_register_missing_password(self, session, base_url):
        """Registro sin password retorna 400 con mensaje de error."""
        payload = {
            "email": "eve.holt@reqres.in",
        }

        response = session.post(f"{base_url}/register", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert body["error"] == "Missing password"

    def test_register_missing_email(self, session, base_url):
        """Registro sin email retorna 400 con mensaje de error."""
        payload = {
            "password": "pistol",
        }

        response = session.post(f"{base_url}/register", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert body["error"] == "Missing email or username"

    def test_register_empty_body(self, session, base_url):
        """Registro con body vacio retorna 400."""
        response = session.post(f"{base_url}/register", json={})

        assert response.status_code == 400

        body = response.json()
        assert "error" in body

    def test_register_user_not_defined(self, session, base_url):
        """Registro con un usuario no definido en Reqres retorna 400."""
        payload = {
            "email": "newuser@example.com",
            "password": "secret123",
        }

        response = session.post(f"{base_url}/register", json=payload)

        assert response.status_code == 400

        body = response.json()
        assert "error" in body
        assert "defined" in body["error"].lower() or "not found" in body["error"].lower()

    @pytest.mark.parametrize("email,password,expected_error", [
        ("eve.holt@reqres.in", None, "Missing password"),
        (None, "pistol", "Missing email or username"),
    ])
    def test_register_missing_fields_parametrized(
        self, session, base_url, email, password, expected_error
    ):
        """Verificar mensajes de error para cada campo faltante en registro."""
        payload = {}
        if email is not None:
            payload["email"] = email
        if password is not None:
            payload["password"] = password

        response = session.post(f"{base_url}/register", json=payload)

        assert response.status_code == 400
        assert response.json()["error"] == expected_error
