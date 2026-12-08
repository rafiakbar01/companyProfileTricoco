const http = require('http');

const BASE_URL = 'http://127.0.0.1:8000/api/public/categories?search=';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}[]|\\<>?,./~`\'"';

function getRandomString(length) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += CHARACTERS.charAt(Math.floor(Math.random() * CHARACTERS.length));
  }
  return result;
}

const TOTAL_FUZZ_TESTS = 100;
let completed = 0;
let crashes = 0;

console.log(`=== FUZZ TESTING (Random Malformed Inputs) ===\n`);

for (let i = 0; i < TOTAL_FUZZ_TESTS; i++) {
  const randomPayload = encodeURIComponent(getRandomString(Math.floor(Math.random() * 50) + 1));
  const url = `${BASE_URL}${randomPayload}`;

  http.get(url, (res) => {
    completed++;
    if (res.statusCode === 500) {
      crashes++;
      console.log(`[CRASH 500] Payload: ${randomPayload}`);
    }
    res.resume();

    if (completed === TOTAL_FUZZ_TESTS) {
      console.log(`\n--- Fuzz Test Results ---`);
      console.log(`Total Fuzz Requests: ${TOTAL_FUZZ_TESTS}`);
      console.log(`Unhandled Server Crashes (500): ${crashes}`);
      console.log(`System Stability: ${crashes === 0 ? 'ROBUST (No crashes)' : 'VULNERABLE'}`);
    }
  }).on('error', () => {
    completed++;
    if (completed === TOTAL_FUZZ_TESTS) {
      console.log(`\nFuzz test completed with connection errors.`);
    }
  });
}
