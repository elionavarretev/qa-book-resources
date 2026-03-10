# Capitulo 3: Testing de APIs — REST, GraphQL y Contract Testing

Recursos practicos para el capitulo de testing de APIs del libro.

## Contenido

### Bruno API Collection (`bruno-collection/`)

Coleccion de requests para [Bruno](https://www.usebruno.com/) contra la API publica [JSONPlaceholder](https://jsonplaceholder.typicode.com).

**Endpoints cubiertos:**

| Recurso | Metodo | Endpoint | Descripcion |
|---------|--------|----------|-------------|
| Users | GET | /users | Obtener todos los usuarios |
| Users | GET | /users/1 | Obtener usuario por ID |
| Users | POST | /users | Crear usuario |
| Users | PUT | /users/1 | Actualizar usuario |
| Users | DELETE | /users/1 | Eliminar usuario |
| Posts | GET | /posts | Obtener todos los posts |
| Posts | GET | /posts?userId=1 | Filtrar posts por usuario |
| Posts | POST | /posts | Crear post |

**Como usar:**

1. Instalar [Bruno](https://www.usebruno.com/downloads)
2. Abrir Bruno y seleccionar "Open Collection"
3. Navegar a la carpeta `bruno-collection/`
4. Seleccionar el environment "Local" desde el dropdown
5. Ejecutar las requests individuales o toda la coleccion

Cada request incluye assertions automaticas que validan status codes, estructura de respuesta y tipos de datos.

### k6 Load Testing (`k6/`)

Scripts de pruebas de carga usando [k6](https://k6.io/) de Grafana Labs.

- **`load-test-basic.js`** — Test de carga basico: 100 VUs durante 5 minutos con thresholds de rendimiento
- **`stress-test.js`** — Test de estres con etapas de ramping: escala de 0 a 200 VUs y vuelta a 0

Ver `k6/README.md` para instrucciones de instalacion y ejecucion.

### Security Testing (`security/`)

- **`owasp-checklist.md`** — Checklist de QA basado en OWASP Top 10 con casos de prueba para cada vulnerabilidad

## API de Referencia

Todos los ejemplos usan [JSONPlaceholder](https://jsonplaceholder.typicode.com), una API REST gratuita para pruebas y prototipos. No requiere autenticacion y soporta todos los metodos HTTP.

**Nota:** JSONPlaceholder simula las operaciones de escritura (POST, PUT, DELETE). Los datos no se persisten realmente en el servidor, pero las respuestas simulan el comportamiento correcto de una API REST.

## Requisitos

- [Bruno](https://www.usebruno.com/downloads) (v1.0+) para las colecciones de API
- [k6](https://k6.io/docs/get-started/installation/) (v0.50+) para pruebas de carga
- Conexion a internet para acceder a JSONPlaceholder
