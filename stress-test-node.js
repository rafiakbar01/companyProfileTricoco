const http = require('http');

const URL = process.env.TEST_URL || 'http://127.0.0.1:8000/api/public/categories';
const CONCURRENCY = 100; // Total pengguna bersamaan (simultaneous VUs)
const DURATION_SECONDS = 30; // Durasi penyerbuan dalam detik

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

console.log(`=== EXTREME STRESS TEST (DDoS Simulation) ===`);
console.log(`Target: ${URL}`);
console.log(`Concurrent Workers: ${CONCURRENCY}`);
console.log(`Duration: ${DURATION_SECONDS} Seconds...\n`);

for (let i = 0; i < CONCURRENCY; i++) {
  makeRequest();
}

setTimeout(() => {
  isRunning = false;
  const duration = (Date.now() - start) / 1000;
  
  responseTimes.sort((a, b) => a - b);
  const avgTime = responseTimes.length ? (responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length).toFixed(2) : 0;
  const p95 = responseTimes.length ? responseTimes[Math.floor(responseTimes.length * 0.95)] : 0;

  console.log(`--- Heavy Traffic Test Results ---`);
  console.log(`Test Duration: ${duration.toFixed(2)}s`);
  console.log(`Total Hits Sent: ${completed}`);
  console.log(`Successful Hits (2xx/3xx): ${success}`);
  console.log(`Failed/Dropped Hits: ${failed}`);
  console.log(`Throughput: ${(completed / duration).toFixed(2)} requests/sec`);
  console.log(`Average Latency: ${avgTime} ms`);
  console.log(`95th Percentile Latency (P95): ${p95} ms`);
}, DURATION_SECONDS * 1000);
