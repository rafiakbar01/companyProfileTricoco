const http = require('http');

const BASE_URL = 'http://127.0.0.1:8000/api';

const ATTACKS = [
  { name: 'SQL Injection on Categories', path: '/public/categories?search=1%27%20OR%20%271%27=%271' },
  { name: 'XSS on Products API', path: '/public/products?search=%3Cscript%3Ealert%281%29%3C%2Fscript%3E' },
  { name: 'Path Traversal on Products', path: '/public/products/../../../../etc/passwd' },
  { name: 'BOLA / Admin Settings without auth', path: '/admin/settings' },
  { name: 'Invalid Endpoint 404 test', path: '/nonexistent-route' },
];

function runTest() {
  console.log(`--- Running Security Test Vectors against ${BASE_URL} ---`);
  let pending = ATTACKS.length;

  ATTACKS.forEach((attack) => {
    const req = http.get(`${BASE_URL}${attack.path}`, (res) => {
      const safe = res.statusCode !== 500;
      console.log(`[${safe ? 'PASS' : 'FAIL'}] ${attack.name} -> Status: ${res.statusCode}`);
      pending--;
      if (pending === 0) console.log('\nSecurity test complete.');
    });

    req.on('error', (err) => {
      console.log(`[ERR] ${attack.name} -> Target unreachable (${err.message})`);
      pending--;
      if (pending === 0) console.log('\nSecurity test complete.');
    });
  });
}

runTest();
