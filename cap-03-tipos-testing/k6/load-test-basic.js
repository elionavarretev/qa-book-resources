import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// --------------------------------------------------------------------------
// Metricas personalizadas
// --------------------------------------------------------------------------
const errorRate = new Rate('errors');
const usersResponseTime = new Trend('users_response_time', true);
const postsResponseTime = new Trend('posts_response_time', true);

// --------------------------------------------------------------------------
// Configuracion del test
// --------------------------------------------------------------------------
export const options = {
  vus: 100,
  duration: '5m',

  thresholds: {
    // El 95% de las requests deben completarse en menos de 500ms
    http_req_duration: ['p(95)<500'],

    // La tasa de errores debe ser menor al 1%
    errors: ['rate<0.01'],

    // Thresholds por endpoint
    users_response_time: ['p(95)<600'],
    posts_response_time: ['p(95)<600'],

    // Al menos el 95% de las requests deben ser exitosas
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// --------------------------------------------------------------------------
// Headers comunes
// --------------------------------------------------------------------------
const params = {
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
};

// --------------------------------------------------------------------------
// Escenario principal
// --------------------------------------------------------------------------
export default function () {
  // ---- GET /users --------------------------------------------------------
  group('GET /users', function () {
    const res = http.get(`${BASE_URL}/users`, params);

    usersResponseTime.add(res.timings.duration);

    const success = check(res, {
      'GET /users - status is 200': (r) => r.status === 200,
      'GET /users - response is array': (r) => {
        const body = JSON.parse(r.body);
        return Array.isArray(body);
      },
      'GET /users - has 10 users': (r) => {
        const body = JSON.parse(r.body);
        return body.length === 10;
      },
      'GET /users - response time < 500ms': (r) => r.timings.duration < 500,
    });

    errorRate.add(!success);
  });

  sleep(1);

  // ---- GET /users/:id ----------------------------------------------------
  group('GET /users/:id', function () {
    const userId = Math.floor(Math.random() * 10) + 1;
    const res = http.get(`${BASE_URL}/users/${userId}`, params);

    usersResponseTime.add(res.timings.duration);

    const success = check(res, {
      'GET /users/:id - status is 200': (r) => r.status === 200,
      'GET /users/:id - has correct id': (r) => {
        const body = JSON.parse(r.body);
        return body.id === userId;
      },
      'GET /users/:id - has name': (r) => {
        const body = JSON.parse(r.body);
        return body.name !== undefined && body.name.length > 0;
      },
    });

    errorRate.add(!success);
  });

  sleep(1);

  // ---- GET /posts --------------------------------------------------------
  group('GET /posts', function () {
    const res = http.get(`${BASE_URL}/posts`, params);

    postsResponseTime.add(res.timings.duration);

    const success = check(res, {
      'GET /posts - status is 200': (r) => r.status === 200,
      'GET /posts - response is array': (r) => {
        const body = JSON.parse(r.body);
        return Array.isArray(body);
      },
      'GET /posts - has 100 posts': (r) => {
        const body = JSON.parse(r.body);
        return body.length === 100;
      },
      'GET /posts - response time < 500ms': (r) => r.timings.duration < 500,
    });

    errorRate.add(!success);
  });

  sleep(1);

  // ---- POST /posts -------------------------------------------------------
  group('POST /posts', function () {
    const payload = JSON.stringify({
      title: `Load Test Post - VU ${__VU} Iter ${__ITER}`,
      body: 'This post was created during a k6 load test.',
      userId: Math.floor(Math.random() * 10) + 1,
    });

    const res = http.post(`${BASE_URL}/posts`, payload, params);

    postsResponseTime.add(res.timings.duration);

    const success = check(res, {
      'POST /posts - status is 201': (r) => r.status === 201,
      'POST /posts - has id in response': (r) => {
        const body = JSON.parse(r.body);
        return body.id !== undefined;
      },
      'POST /posts - response time < 500ms': (r) => r.timings.duration < 500,
    });

    errorRate.add(!success);
  });

  sleep(1);
}

// --------------------------------------------------------------------------
// Resumen al finalizar
// --------------------------------------------------------------------------
export function handleSummary(data) {
  const summary = {
    'Total requests': data.metrics.http_reqs.values.count,
    'Failed requests': data.metrics.http_req_failed.values.passes,
    'Avg response time': `${data.metrics.http_req_duration.values.avg.toFixed(2)}ms`,
    'p95 response time': `${data.metrics.http_req_duration.values['p(95)'].toFixed(2)}ms`,
    'p99 response time': `${data.metrics.http_req_duration.values['p(99)'].toFixed(2)}ms`,
    'Error rate': `${(data.metrics.errors.values.rate * 100).toFixed(2)}%`,
  };

  console.log('\n========== RESUMEN DEL TEST ==========');
  for (const [key, value] of Object.entries(summary)) {
    console.log(`  ${key}: ${value}`);
  }
  console.log('======================================\n');

  return {
    stdout: JSON.stringify(summary, null, 2),
  };
}
