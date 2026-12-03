// Deploy TempMail frontend to Vercel (static file, API via Cloudflare Worker).
// Usage: node deploy-vercel.js
const fs = require('fs');
const { execFileSync } = require('child_process');
const index = fs.readFileSync('/home/hatch/workspace/tempmail-vercel/index.html', 'utf8');
const args = {
  teamId: 'team_jjPmeQa7i3BpAPrCSjHMdUQi',
  forceNew: '1',
  skipAutoDetectionConfirmation: '1',
  requestBody: {
    name: 'tempmail-createmu',
    project: 'prj_5voL1VWAnnml7UhqA5MCLB6YAWNT',
    target: 'production',
    files: [
      { file: 'index.html', data: index, encoding: 'utf-8' },
    ],
  },
};
try {
  const out = execFileSync('/opt/hatch/bin/vercel', ['call-tool', '--name', 'create_deployment', '--arguments-json', JSON.stringify(args)], { maxBuffer: 10 * 1024 * 1024 }).toString();
  console.log(out.slice(0, 3000));
} catch (e) {
  console.log('DEPLOY FAILED');
  console.log((e.stdout || '').toString().slice(0, 3000));
  console.log((e.stderr || '').toString().slice(0, 1500));
  process.exit(1);
}
