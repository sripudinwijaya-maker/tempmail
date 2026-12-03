// Deploy TempMail worker via Cloudflare API (FormData upload).
// Usage: node deploy.js
const fs = require('fs');
const { execFileSync } = require('child_process');
const code = fs.readFileSync(__dirname + '/worker-combined.js', 'utf8');
const metadata = {
  main_module: 'worker-combined.js',
  compatibility_date: '2026-12-01',
  bindings: [{ type: 'kv_namespace', name: 'TEMPMAIL_KV', namespace_id: '88be18373ad94c88930b54d084f1324b' }],
};
const snippet =
  'async () => {\n' +
  '  const code = ' + JSON.stringify(code) + ';\n' +
  '  const metadata = ' + JSON.stringify(metadata) + ';\n' +
  '  const form = new FormData();\n' +
  '  form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));\n' +
  '  form.append("worker-combined.js", new Blob([code], { type: "application/javascript+module" }), "worker-combined.js");\n' +
  '  return cloudflare.request({ method: "PUT", path: "/accounts/af1a345e395746eea96a8c825e9ae9fb/workers/scripts/tempmail-createmu", body: form });\n' +
  '}';
fs.writeFileSync('/tmp/tempmail-deploy-args.json', JSON.stringify({ code: snippet }));
console.log('args written, snippet bytes:', snippet.length);
try {
  const out = execFileSync('/opt/hatch/bin/cloudflare', ['execute', '--arguments-json', fs.readFileSync('/tmp/tempmail-deploy-args.json', 'utf8')], { maxBuffer: 10 * 1024 * 1024 }).toString();
  console.log(out.slice(0, 2000));
} catch (e) {
  console.log('DEPLOY FAILED');
  console.log((e.stdout || '').toString().slice(0, 2000));
  console.log((e.stderr || '').toString().slice(0, 2000));
  process.exit(1);
}
