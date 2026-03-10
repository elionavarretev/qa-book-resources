# API Testing con Python + pytest

Suite de testing automatizado para APIs REST usando **pytest**, **requests** y **jsonschema**.
Targeting [Reqres API](https://reqres.in/) como API de ejemplo.

## Requisitos

- Python 3.11+
- pip

## Instalacion

```bash
# Crear entorno virtual (recomendado)
python -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows

# Instalar dependencias
pip install -r requirements.txt
```

## Ejecutar Tests

```bash
# Ejecutar todos los tests
pytest

# Ejecutar con output detallado
pytest -v

# Ejecutar un archivo especifico
pytest tests/test_users_crud.py

# Ejecutar un test especifico
pytest tests/test_users_crud.py::test_get_single_user

# Ejecutar por marca (marker)
pytest -m crud
pytest -m auth

# Generar reporte HTML
pytest --html=report.html --self-contained-html
```

## Estructura

```
python-pytest/
├── conftest.py                 # Fixtures globales (base_url, session)
├── requirements.txt            # Dependencias
├── schemas/
│   └── user_schema.json        # JSON Schema para validacion de respuestas
└── tests/
    ├── test_users_crud.py      # Tests CRUD de usuarios
    ├── test_users_validation.py # Tests negativos y validacion de schema
    └── test_auth.py            # Tests de autenticacion (login/register)
```

## Dependencias

| Paquete      | Uso                                      |
|-------------|------------------------------------------|
| requests    | Cliente HTTP para llamadas a la API      |
| pytest      | Framework de testing                     |
| pytest-html | Generacion de reportes HTML              |
| jsonschema  | Validacion de JSON Schema en respuestas  |
| faker       | Generacion de datos de prueba aleatorios |
