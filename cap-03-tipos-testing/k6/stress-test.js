import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend, Counter } from 'k6/metrics';

// --------------------------------------------------------------------------
// Metricas personalizadas
// --------------------------------------------------------------------------
const errorRate = new Rate('errors');
const requestsPerStage = new Counter('requests_per_stage');
const responseTime = new Trend('custom_response_time', true);

// --------------------------------------------------------------------------
// Configuracion del stress test
//
// Etapas del ramping:
//   1. Warm-up:    0 -> 50 VUs  en 2 minutos
//   2. Carga base: 50 VUs       durante 3 minutos
//   3. Estres:     50 -> 100 VUs en 2 minutos
//   4. Pico:       100 -> 200 VUs en 2 minutos
//   5. Pico sostenido: 200 VUs  durante 3 minutos
//   6. Cool-down:  200 -> 0 VUs en 3 minutos
// --------------------------------------------------------------------------
export const options = {
  stages: [
    // Fase 1: Warm-up gradual
    { duration: '2m', target: 50 },

    // Fase 2: Carga base estable
    { duration: '3m', target: 50 },

    // Fase 3: Escalamiento a estres
    { duration: '2m', target: 100 },

    // Fase 4: Escalamiento a pico
    { duration: '2m', target: 200 },

    // Fase 5: Sostener el pico
    { duration: '3m', target: 200 },

    // Fase 6: Cool-down gradual
    { duration: '3m', target: 0 },
  ],

  thresholds: {
    // Mas permisivo que el load test por ser stress test
    http_req_duration: ['p(95)<1000', 'p(99)<2000'],
    errors: ['rate<0.05'],
    http_req_failed: ['rate<0.05'],
  },
};

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const params = {
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
};

// --------------------------------------------------------------------------
// Funciones auxiliares
// --------------------------------------------------------------------------

// Determinar en que etapa estamos segun el tiempo transcurrido
function getCurrentStage(elapsedSeconds) {
  if (elapsedSeconds < 120) return 'warm-up';
  if (elapsedSeconds < 420) return 'base-load';
  if (elapsedSeconds < 540) return 'stress-ramp';
  if (elapsedSeconds < 660) return 'peak-ramp';
  if (elapsedSeconds < 840) return 'sustained-peak';
  return 'cool-down';
}

// Seleccionar un endpoint aleatorio para simular trafico real
function getRandomEndpoint() {
  const endpoints = [
    { method: 'GET', url: `${BASE_URL}/users` },
    { method: 'GET', url: `${BASE_URL}/users/${Math.floor(Math.random() * 10) + 1}` },
    { method: 'GET', url: `${BASE_URL}/posts` },
    { method: 'GET', url: `${BASE_URL}/posts/${Math.floor(Math.random() * 100) + 1}` },
    { method: 'GET', url: `${BASE_URL}/posts?userId=${Math.floor(Math.random() * 10) + 1}` },
    { method: 'GET', url: `${BASE_URL}/comments?postId=${Math.floor(Math.random() * 100) + 1}` },
  ];

  return endpoints[Math.floor(Math.random() * endpoints.length)];
}

// --------------------------------------------------------------------------
// Escenario principal
// --------------------------------------------------------------------------
export default function () {
  // ---- Requests de lectura (GET) - Mayor proporcion -----------------------
  group('Read Operations', function () {
    const endpoint = getRandomEndpoint();
    const res = http.get(endpoint.url, params);

    responseTime.add(res.timings.duration);
    requestsPerStage.add(1);

    const success = check(res, {
      'Status is 200': (r) => r.status === 200,
      'Response time < 1000ms': (r) => r.timings.duration < 1000,
      'Response body is not empty': (r) => r.body && r.body.length > 0,
    });

    errorRate.add(!success);
  });

  sleep(0.5);

  // ---- Request de escritura (POST) - Menor proporcion --------------------
  // Solo el 20% de las iteraciones hacen POST para simular patron real
  if (Math.random() < 0.2) {
    group('Write Operations', function () {
      const payload = JSON.stringify({
        title: `Stress Test - VU ${__VU} Iter ${__ITER}`,
        body: 'Generated during k6 stress test to evaluate API behavior under heavy load.',
        userId: Math.floor(Math.random() * 10) + 1,
      });

      const res = http.post(`${BASE_URL}/posts`, payload, params);

      responseTime.add(res.timings.duration);
      requestsPerStage.add(1);

      const success = check(res, {
        'POST - Status is 201': (r) => r.status === 201,
        'POST - Has id in response': (r) => {
          try {
            const body = JSON.parse(r.body);
            return body.id !== undefined;
          } catch (e) {
            return false;
          }
        },
        'POST - Response time < 1500ms': (r) => r.timings.duration < 1500,
      });

      errorRate.add(!success);
    });
  }

  // Pausa variable para simular comportamiento de usuario real
  sleep(Math.random() * 2 + 0.5);
}

// --------------------------------------------------------------------------
// Resumen al finalizar
// --------------------------------------------------------------------------
export function handleSummary(data) {
  const totalRequests = data.metrics.http_reqs.values.count;
  const failedRequests = data.metrics.http_req_failed.values.passes;
  const avgDuration = data.metrics.http_req_duration.values.avg;
  const p95Duration = data.metrics.http_req_duration.values['p(95)'];
  const p99Duration = data.metrics.http_req_duration.values['p(99)'];
  const maxDuration = data.metrics.http_req_duration.values.max;

  console.log('\n========== RESUMEN STRESS TEST ==========');
  console.log(`  Total requests:      ${totalRequests}`);
  console.log(`  Failed requests:     ${failedRequests}`);
  console.log(`  Failure rate:        ${((failedRequests / totalRequests) * 100).toFixed(2)}%`);
  console.log(`  Avg response time:   ${avgDuration.toFixed(2)}ms`);
  console.log(`  p95 response time:   ${p95Duration.toFixed(2)}ms`);
  console.log(`  p99 response time:   ${p99Duration.toFixed(2)}ms`);
  console.log(`  Max response time:   ${maxDuration.toFixed(2)}ms`);
  console.log('');
  console.log('  Etapas del test:');
  console.log('    0-2m:   Warm-up (0 -> 50 VUs)');
  console.log('    2-5m:   Carga base (50 VUs)');
  console.log('    5-7m:   Ramp to stress (50 -> 100 VUs)');
  console.log('    7-9m:   Ramp to peak (100 -> 200 VUs)');
  console.log('    9-12m:  Sustained peak (200 VUs)');
  console.log('    12-15m: Cool-down (200 -> 0 VUs)');
  console.log('==========================================\n');

  return {
    stdout: JSON.stringify({
      total_requests: totalRequests,
      failed_requests: failedRequests,
      avg_response_time_ms: avgDuration.toFixed(2),
      p95_response_time_ms: p95Duration.toFixed(2),
      p99_response_time_ms: p99Duration.toFixed(2),
      max_response_time_ms: maxDuration.toFixed(2),
    }, null, 2),
  };
}
