"""
Configuracion global de fixtures para la suite de API testing.

Provee:
- base_url: URL base de la API (Reqres)
- session: requests.Session reutilizable con headers comunes
"""

import pytest
import requests


BASE_URL = "https://reqres.in/api"


@pytest.fixture(scope="session")
def base_url():
    """URL base de la API bajo test."""
    return BASE_URL


@pytest.fixture(scope="session")
def session():
    """
    Session HTTP reutilizable con headers por defecto.

    Usar una session permite reutilizar conexiones TCP
    y mantener headers consistentes entre requests.
    """
    s = requests.Session()
    s.headers.update({
        "Content-Type": "application/json",
        "Accept": "application/json",
    })
    yield s
    s.close()
