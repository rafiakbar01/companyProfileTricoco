const http = require('http');

const URL = process.env.TEST_URL || 'http://127.0.0.1:8000/api/public/categories';
const CONCURRENCY = 150;
const DURATION_SECONDS = 60; // 1 menit soak test

let completed = 0;
let success = 0;
let failed = 0;
const responseTimes = [];
const start = Date.now();
let isRunning = true;

function makeRequest() {
  if (!isRunning) return;

  const reqStart = Date.now();
  const req = http.get(URL, (res) => {
    const elapsed = Date.now() - reqStart;
    responseTimes.push(elapsed);
    completed++;

    if (res.statusCode >= 200 && res.statusCode < 400) {
      success++;
    } else {
      failed++;
    }
    res.resume();
    if (isRunning) makeRequest();
  });

  req.on('error', () => {
    completed++;
    failed++;
    if (isRunning) makeRequest();
  });
}

console.log(`=== SOAK / ENDURANCE TEST (Long Running Stability) ===`);
console.log(`Target: ${URL}`);
console.log(`Workers: ${CONCURRENCY}, Duration: ${DURATION_SECONDS}s...\n`);

for (let i = 0; i < CONCURRENCY; i++) {
  makeRequest();
}

setTimeout(() => {
  isRunning = false;
  const duration = (Date.now() - start) / 1000;
  console.log(`\n--- Soak Test Results ---`);
  console.log(`Total Requests: ${completed}`);
  console.log(`Success: ${success}, Failed: ${failed}`);
  console.log(`Throughput: ${(completed / duration).toFixed(2)} req/sec`);
}, DURATION_SECONDS * 1000);
