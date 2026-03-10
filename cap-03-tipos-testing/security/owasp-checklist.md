# OWASP Top 10 - Checklist de QA para APIs

Checklist de pruebas de seguridad basado en el [OWASP Top 10](https://owasp.org/www-project-top-ten/) adaptado para testing de APIs. Cada seccion incluye una descripcion de la vulnerabilidad, casos de prueba concretos y ejemplos de payloads.

---

## 1. A01:2021 - Broken Access Control

**Descripcion:** Los usuarios pueden actuar fuera de sus permisos previstos.

### Casos de prueba

- [ ] **Acceso horizontal:** Intentar acceder a recursos de otros usuarios cambiando IDs en la URL
  ```
  GET /api/users/123/orders    (mi usuario)
  GET /api/users/456/orders    (otro usuario - debe retornar 403)
  ```

- [ ] **Acceso vertical:** Intentar operaciones administrativas con usuario regular
  ```
  DELETE /api/admin/users/456  (con token de usuario regular - debe retornar 403)
  PUT /api/users/456/role      (cambiar rol propio - debe retornar 403)
  ```

- [ ] **IDOR (Insecure Direct Object Reference):** Manipular IDs en requests
  ```
  GET /api/invoices/1001  -> cambiar a /api/invoices/1002
  GET /api/documents/abc  -> cambiar a /api/documents/def
  ```

- [ ] **Forzar navegacion:** Acceder a endpoints sin autenticacion
  ```
  GET /api/admin/dashboard   (sin token - debe retornar 401)
  GET /api/internal/metrics  (sin token - debe retornar 401)
  ```

- [ ] **Manipulacion de metodos HTTP:** Cambiar el metodo para evadir controles
  ```
  Si GET /api/resource funciona, probar:
  PUT /api/resource
  DELETE /api/resource
  PATCH /api/resource
  ```

---

## 2. A02:2021 - Cryptographic Failures

**Descripcion:** Fallas relacionadas con criptografia que exponen datos sensibles.

### Casos de prueba

- [ ] **Datos sensibles en respuestas:** Verificar que no se expongan passwords, tokens, o datos PII innecesarios
  ```
  GET /api/users/me
  Verificar que la respuesta NO contenga: password, password_hash, ssn, credit_card
  ```

- [ ] **HTTPS obligatorio:** Verificar que HTTP redirige a HTTPS
  ```
  curl -I http://api.example.com/users
  Esperar: 301/302 redirect a https://
  ```

- [ ] **Headers de seguridad presentes:**
  ```
  Verificar presencia de:
  - Strict-Transport-Security
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: DENY
  ```

- [ ] **Tokens en URLs:** Verificar que tokens/API keys no viajan en query params
  ```
  MAL:  GET /api/data?token=abc123
  BIEN: GET /api/data (con header Authorization: Bearer abc123)
  ```

- [ ] **Datos sensibles en logs:** Verificar que los logs no contengan passwords o tokens

---

## 3. A03:2021 - Injection

**Descripcion:** Datos no confiables se envian a un interprete como parte de un comando o consulta.

### Casos de prueba - SQL Injection

- [ ] **Payloads basicos en parametros:**
  ```
  GET /api/users?name=' OR '1'='1
  GET /api/users?id=1; DROP TABLE users;--
  GET /api/search?q=' UNION SELECT username,password FROM users--
  ```

- [ ] **Payloads en body JSON:**
  ```json
  {
    "username": "admin'--",
    "password": "anything"
  }
  ```

- [ ] **Payloads en headers:**
  ```
  X-Forwarded-For: 127.0.0.1' OR '1'='1
  User-Agent: ' OR 1=1--
  ```

### Casos de prueba - NoSQL Injection

- [ ] **Operadores MongoDB en JSON:**
  ```json
  {
    "username": {"$gt": ""},
    "password": {"$gt": ""}
  }
  ```

- [ ] **Regex injection:**
  ```json
  {
    "username": {"$regex": ".*"},
    "password": {"$regex": ".*"}
  }
  ```

### Casos de prueba - Command Injection

- [ ] **Payloads en campos que procesan archivos o comandos:**
  ```
  filename=test.pdf; cat /etc/passwd
  filename=test.pdf | ls -la
  filename=test.pdf && whoami
  ```

---

## 4. A04:2021 - Insecure Design

**Descripcion:** Fallas de diseno que no pueden arreglarse con una implementacion perfecta.

### Casos de prueba

- [ ] **Rate limiting:** Verificar que existan limites de requests
  ```
  Enviar 1000 requests en 1 minuto al endpoint de login
  Esperar: HTTP 429 Too Many Requests despues del limite
  ```

- [ ] **Fuerza bruta en login:** Intentar multiples passwords
  ```
  POST /api/auth/login con 100 passwords diferentes
  Esperar: bloqueo temporal de la cuenta o CAPTCHA
  ```

- [ ] **Enumeracion de usuarios:** Verificar que los mensajes de error no revelen si un usuario existe
  ```
  POST /api/auth/login {"email": "existe@test.com", "password": "wrong"}
  POST /api/auth/login {"email": "noexiste@test.com", "password": "wrong"}
  Ambos deben retornar el mismo mensaje de error generico
  ```

- [ ] **Limites de negocio:** Verificar limites logicos
  ```
  POST /api/transfer {"amount": -100}     (monto negativo)
  POST /api/transfer {"amount": 999999999} (monto excesivo)
  POST /api/cart/add  {"quantity": 0}      (cantidad cero)
  ```

---

## 5. A05:2021 - Security Misconfiguration

**Descripcion:** Configuraciones de seguridad inseguras o ausentes.

### Casos de prueba

- [ ] **Stack traces en errores:** Provocar errores y verificar que no expongan informacion interna
  ```
  GET /api/users/not-a-number
  GET /api/users/-1
  La respuesta NO debe contener stack traces, nombres de archivos internos, o versiones de software
  ```

- [ ] **Endpoints de debug/documentacion expuestos:**
  ```
  GET /api/docs
  GET /api/swagger
  GET /api/graphql (playground)
  GET /debug/vars
  GET /actuator
  GET /health (verificar que no exponga info sensible)
  ```

- [ ] **Metodos HTTP innecesarios:**
  ```
  OPTIONS /api/users -> verificar que solo esten los metodos necesarios
  TRACE /api/users   -> debe retornar 405
  ```

- [ ] **CORS mal configurado:**
  ```
  Enviar request con Origin: https://malicious-site.com
  Verificar que Access-Control-Allow-Origin NO sea * en produccion
  Verificar que no refleje cualquier Origin enviado
  ```

- [ ] **Headers informativos:** Verificar que no expongan tecnologia interna
  ```
  Verificar ausencia de:
  - X-Powered-By: Express
  - Server: Apache/2.4.41
  ```

---

## 6. A06:2021 - Vulnerable and Outdated Components

**Descripcion:** Uso de componentes con vulnerabilidades conocidas.

### Casos de prueba

- [ ] **Verificar versiones de dependencias:**
  ```bash
  npm audit              (Node.js)
  pip audit              (Python)
  mvn dependency-check   (Java/Maven)
  bundle audit           (Ruby)
  ```

- [ ] **Verificar headers de servidor:** Los headers no deben revelar versiones especificas

- [ ] **Escaneo de vulnerabilidades conocidas:**
  ```bash
  # Usar herramientas como OWASP ZAP o Snyk
  snyk test
  trivy image <nombre-imagen>
  ```

---

## 7. A07:2021 - Identification and Authentication Failures

**Descripcion:** Fallas en la confirmacion de identidad del usuario.

### Casos de prueba

- [ ] **Tokens expirados:** Usar un token expirado
  ```
  Authorization: Bearer <token-expirado>
  Esperar: 401 Unauthorized
  ```

- [ ] **Tokens manipulados:** Modificar el payload de un JWT
  ```
  Decodificar JWT, cambiar el userId o role, re-encodear
  Esperar: 401 Unauthorized
  ```

- [ ] **Sesiones despues de logout:** Usar token despues de hacer logout
  ```
  POST /api/auth/logout
  GET /api/users/me (con el mismo token)
  Esperar: 401 Unauthorized
  ```

- [ ] **Password debiles:** Verificar politica de passwords
  ```json
  {"password": "123"}        // muy corto
  {"password": "password"}   // comun
  {"password": "aaaaaaaaaa"} // sin complejidad
  Esperar: 400 con mensaje sobre requisitos de password
  ```

- [ ] **Autenticacion en todos los endpoints protegidos:**
  ```
  Para cada endpoint protegido, enviar request sin token
  Esperar: 401 Unauthorized (no 200 o 500)
  ```

---

## 8. A08:2021 - Software and Data Integrity Failures

**Descripcion:** Fallas relacionadas con integridad de software y datos.

### Casos de prueba

- [ ] **Manipulacion de datos en transito:** Modificar campos en requests firmados
  ```
  Si la API usa signatures/checksums, modificar el body sin actualizar la firma
  Esperar: 400 o 403 con error de integridad
  ```

- [ ] **Deserealizacion insegura:** Enviar objetos malformados
  ```json
  {"__proto__": {"isAdmin": true}}
  {"constructor": {"prototype": {"isAdmin": true}}}
  ```

- [ ] **Mass assignment:** Enviar campos adicionales no esperados
  ```json
  POST /api/users/register
  {
    "name": "Test",
    "email": "test@test.com",
    "role": "admin",
    "isVerified": true,
    "subscription": "premium"
  }
  Verificar que campos como role, isVerified no se apliquen
  ```

---

## 9. A09:2021 - Security Logging and Monitoring Failures

**Descripcion:** Falta de logging y monitoreo para detectar ataques.

### Casos de prueba

- [ ] **Eventos de login fallido se registran:** Verificar que multiples intentos fallidos generan alertas

- [ ] **Accesos no autorizados se registran:** Verificar logs despues de intentar acceder sin permiso

- [ ] **Logs no contienen datos sensibles:**
  ```
  Revisar que los logs NO contengan:
  - Passwords en texto plano
  - Tokens de sesion completos
  - Numeros de tarjeta de credito
  - Datos PII sin enmascarar
  ```

- [ ] **Formato de logs consistente:** Verificar que incluyan timestamp, IP, userId, accion, resultado

---

## 10. A10:2021 - Server-Side Request Forgery (SSRF)

**Descripcion:** La aplicacion obtiene un recurso remoto sin validar la URL proporcionada por el usuario.

### Casos de prueba

- [ ] **URLs internas en parametros:**
  ```
  POST /api/fetch-url {"url": "http://localhost:8080/admin"}
  POST /api/fetch-url {"url": "http://127.0.0.1:3000/internal"}
  POST /api/fetch-url {"url": "http://169.254.169.254/latest/meta-data/"}
  Esperar: 400 o 403 (no debe acceder a recursos internos)
  ```

- [ ] **Protocolos no HTTP:**
  ```
  POST /api/fetch-url {"url": "file:///etc/passwd"}
  POST /api/fetch-url {"url": "gopher://internal-host"}
  Esperar: 400 (solo debe permitir http/https)
  ```

- [ ] **Redirecciones a URLs internas:**
  ```
  POST /api/fetch-url {"url": "https://attacker.com/redirect-to-internal"}
  Donde el redirect apunta a http://localhost
  Esperar: la aplicacion no debe seguir redirects a URLs internas
  ```

- [ ] **Bypass con formatos de IP alternativos:**
  ```
  http://0x7f000001/      (127.0.0.1 en hex)
  http://2130706433/      (127.0.0.1 en decimal)
  http://[::1]/           (IPv6 localhost)
  ```

---

## Herramientas recomendadas

| Herramienta | Uso | Tipo |
|-------------|-----|------|
| [OWASP ZAP](https://www.zaproxy.org/) | Scanner de seguridad web | Open source |
| [Burp Suite](https://portswigger.net/burp) | Proxy de interceptacion y testing | Freemium |
| [sqlmap](https://sqlmap.org/) | Deteccion automatica de SQL injection | Open source |
| [Nikto](https://cirt.net/Nikto2) | Scanner de servidores web | Open source |
| [nuclei](https://nuclei.projectdiscovery.io/) | Scanner de vulnerabilidades basado en templates | Open source |
| [Snyk](https://snyk.io/) | Analisis de dependencias | Freemium |
| [Trivy](https://trivy.dev/) | Scanner de vulnerabilidades en contenedores | Open source |

---

## Notas para el equipo de QA

1. **No ejecutar estos tests en produccion** sin autorizacion explicita del equipo de seguridad.
2. **Documentar hallazgos** con evidencia: request, response, impacto potencial.
3. **Priorizar** segun impacto y probabilidad de explotacion.
4. **Automatizar** las pruebas de regresion de seguridad en el pipeline de CI/CD.
5. **Coordinar** con el equipo de desarrollo para remediar vulnerabilidades encontradas.
