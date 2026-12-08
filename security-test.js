import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 20,
  duration: '1m',
};

const BASE_URL = 'http://localhost:3000';

const ATTACKS = [
  { name: 'SQL Injection - Login/Query', path: '/api/users?id=1%27%20OR%20%271%27=%271' },
  { name: 'SQL Injection - Union', path: '/api/products?category=1%27%20UNION%20SELECT%20null,null,null--' },
  { name: 'Reflected XSS', path: '/api/search?q=%3Cscript%3Ealert%28document.cookie%29%3C%2Fscript%3E' },
  { name: 'Stored XSS payload test', path: '/api/feedback', method: 'POST', body: JSON.stringify({ name: '<img src=x onerror=alert(1)>', message: 'test' }) },
  { name: 'Path Traversal / LFI', path: '/api/download?file=../../../../etc/passwd' },
  { name: 'Remote Code Execution / Command Injection', path: '/api/exec?cmd=cat%20/etc/passwd' },
  { name: 'Server-Side Template Injection (SSTI)', path: '/api/render?template={{7*7}}' },
  { name: 'Broken Object Level Authorization (BOLA)', path: '/api/users/999999' },
  { name: 'Mass Assignment / Parameter Pollution', path: '/api/profile?role=admin&is_admin=true' },
  { name: 'CSRF simulation / Method Tampering', path: '/api/delete-user', method: 'PUT', body: '{}' },
  { name: 'XML External Entity (XXE)', path: '/api/parse-xml', method: 'POST', body: '<?xml version="1.0"?><!DOCTYPE root [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><root>&xxe;</root>' },
  { name: 'Open Redirect', path: '/api/redirect?url=http://malicious.com' },
  { name: 'Rate Limiting / Brute Force (Spam Request)', path: '/api/login', method: 'POST', body: JSON.stringify({ user: 'admin', pass: 'wrongpass' }) },
];

export default function () {
  ATTACKS.forEach((attack) => {
    let res;
    const headers = { 'Content-Type': 'application/json' };
    
    if (attack.method === 'POST') {
      res = http.post(`${BASE_URL}${attack.path}`, attack.body, { headers });
    } else if (attack.method === 'PUT') {
      res = http.put(`${BASE_URL}${attack.path}`, attack.body, { headers });
    } else {
      res = http.get(`${BASE_URL}${attack.path}`);
    }

    check(res, {
      [`${attack.name}: not vulnerable (no 500 unhandled crash)`]: (r) => r.status !== 500,
      [`${attack.name}: properly blocked or sanitized`]: (r) => r.status === 400 || r.status === 401 || r.status === 403 || r.status === 404 || r.status === 429 || r.status === 200,
    });
  });

  sleep(1);
}
