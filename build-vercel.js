// Build the Vercel copy of the TempMail frontend from public/index.html.
// The Vercel site has no /api backend, so API calls must point at the Worker.
// Usage: node build-vercel.js  (writes ../tempmail-vercel/index.html)
const fs = require('fs');
const API_BASE = 'https://tempmail-createmu.fteapan.workers.dev';
let html = fs.readFileSync(__dirname + '/public/index.html', 'utf8');
if (!html.includes('const API_BASE')) {
  html = html.replace('<script>\n', '<script>\nconst API_BASE = "' + API_BASE + '";\n');
}
html = html.replace('fetch("/api/inbox?to="', 'fetch(API_BASE + "/api/inbox?to="');
html = html.replace('fetch("/api/message?id="', 'fetch(API_BASE + "/api/message?id="');
fs.writeFileSync('/home/hatch/workspace/tempmail-vercel/index.html', html);
console.log('vercel copy written, bytes:', html.length, '| API_BASE present:', html.includes('const API_BASE'));
