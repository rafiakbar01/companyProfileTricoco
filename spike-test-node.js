const http = require('http');

const URL = 'http://127.0.0.1:8000/api/public/categories';

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function sendBatch(concurrency) {
  return new Promise((resolve) => {
    let done = 0;
    let ok = 0;
    for (let i = 0; i < concurrency; i++) {
      http.get(URL, (res) => {
        if (res.statusCode === 200) ok++;
        res.resume();
        done++;
        if (done === concurrency) resolve(ok);
      }).on('error', () => {
        done++;
        if (done === concurrency) resolve(ok);
      });
    }
  });
}

async function runSpike() {
  console.log(`=== SPIKE TEST (Sudden Traffic Burst) ===\n`);
  
  console.log(`Phase 1: Normal Traffic (10 users)...`);
  console.log(`Success: ${await sendBatch(10)}/10`);
  
  console.log(`\nPhase 2: SUDDEN SPIKE! (300 concurrent users)...`);
  const spikeStart = Date.now();
  const successSpike = await sendBatch(300);
  const duration = (Date.now() - spikeStart) / 1000;
  console.log(`Spike Success: ${successSpike}/300 in ${duration.toFixed(2)}s`);

  console.log(`\nPhase 3: Recovery Traffic (10 users)...`);
  await sleep(2000);
  console.log(`Success: ${await sendBatch(10)}/10`);
}

runSpike();
