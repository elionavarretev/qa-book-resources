# k6 - Scripts de Pruebas de Carga

Scripts de pruebas de rendimiento usando [k6](https://k6.io/) contra la API JSONPlaceholder.

## Instalacion de k6

### macOS (Homebrew)

```bash
brew install k6
```

### Windows (Chocolatey)

```bash
choco install k6
```

### Windows (winget)

```bash
winget install k6 --source winget
```

### Linux (Debian/Ubuntu)

```bash
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D68
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6
```

### Docker

```bash
docker pull grafana/k6
```

### Verificar instalacion

```bash
k6 version
```

## Scripts disponibles

### 1. Load Test Basico (`load-test-basic.js`)

Test de carga con configuracion fija:

- **100 VUs** (usuarios virtuales) concurrentes
- **5 minutos** de duracion
- Endpoints: GET /users, GET /users/:id, GET /posts, POST /posts
- **Thresholds:**
  - p95 < 500ms
  - Error rate < 1%

```bash
k6 run load-test-basic.js
```

### 2. Stress Test (`stress-test.js`)

Test de estres con ramping por etapas:

| Etapa | Duracion | VUs | Proposito |
|-------|----------|-----|-----------|
| Warm-up | 2 min | 0 -> 50 | Calentamiento gradual |
| Carga base | 3 min | 50 | Linea base de rendimiento |
| Stress ramp | 2 min | 50 -> 100 | Incremento de carga |
| Peak ramp | 2 min | 100 -> 200 | Escalar al pico |
| Sustained peak | 3 min | 200 | Sostener la carga maxima |
| Cool-down | 3 min | 200 -> 0 | Recuperacion gradual |

```bash
k6 run stress-test.js
```

## Opciones comunes de ejecucion

### Ejecutar con menos VUs (para pruebas rapidas)

```bash
k6 run --vus 10 --duration 30s load-test-basic.js
```

### Exportar resultados a JSON

```bash
k6 run --out json=results.json load-test-basic.js
```

### Exportar resultados a CSV

```bash
k6 run --out csv=results.csv load-test-basic.js
```

### Ejecutar con Docker

```bash
docker run --rm -i grafana/k6 run - < load-test-basic.js
```

## Interpretacion de resultados

### Metricas clave a observar

| Metrica | Descripcion | Umbral sugerido |
|---------|-------------|-----------------|
| `http_req_duration` | Tiempo total de la request | p95 < 500ms |
| `http_req_failed` | Porcentaje de requests fallidas | < 1% |
| `http_reqs` | Requests por segundo (throughput) | Depende del SLA |
| `vus` | Usuarios virtuales activos | Configurado |
| `iterations` | Iteraciones completadas | Mayor es mejor |

### Ejemplo de salida

```
     data_received..................: 45 MB  150 kB/s
     data_sent......................: 1.2 MB 4.0 kB/s
     http_req_duration..............: avg=123ms min=45ms max=890ms p(95)=350ms
     http_req_failed................: 0.12%
     http_reqs......................: 12000  40/s
     iterations.....................: 3000   10/s
     vus............................: 100    min=100 max=100
```

## Notas importantes

- JSONPlaceholder es una API publica gratuita. No ejecutar tests agresivos de forma continuada para no sobrecargar el servicio.
- Para tests de rendimiento reales, apuntar a un ambiente de staging o performance dedicado.
- Los thresholds de estos scripts son ejemplos educativos. En produccion, definirlos segun los SLAs del proyecto.
