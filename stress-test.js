import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  scenarios: {
    stress_test: {
      executor: 'ramping-arrival-rate',
      startRate: 10,
      timeUnit: '1s',
      preAllocatedVUs: 50,
      maxVUs: 300,
      stages: [
        { duration: '30s', target: 50 },
        { duration: '1m', target: 200 },
        { duration: '30s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.02'],
  },
};

const TARGET_URL = 'http://localhost:3000';

export default function () {
  const res = http.get(TARGET_URL);
  check(res, {
    'status 200': (r) => r.status === 200,
    'latency OK': (r) => r.timings.duration < 800,
  });
  sleep(0.5);
}
