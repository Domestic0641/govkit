// Smoke test for bin/framework-server.mjs: starts it on 127.0.0.1 on a free port, requests every route once, checks that the
// retired /drafts and /api/drafts no longer answer 200 and that a PUT to /api/data returns 405 (the server is read-only), then
// stops it. Writes nothing. Run it after any change that moves or edits what the server reads (framework.md, templates/,
// bin/lib/, the kit location).
// Usage: node bin/check-server.mjs [--kit <kit>]
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {existsSync} from 'node:fs';
import {kitRoot} from './lib/kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kit = kitRoot(root);
const port = await new Promise(res => { const s = createServer().listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const server = spawn(process.execPath, [join(root, 'bin', 'framework-server.mjs'), '--host', '127.0.0.1', '--port', String(port), '--kit', kit], {stdio: ['ignore', 'pipe', 'pipe']});
let log = '';
server.stdout.on('data', d => log += d); server.stderr.on('data', d => log += d);
const up = await new Promise(res => { const t = setTimeout(() => res(false), 5000); server.stdout.on('data', () => { if (log.includes('framework tool on')) { clearTimeout(t); res(true); } }); server.on('exit', () => { clearTimeout(t); res(false); }); });

const problems = [];
if (!up) problems.push(`server did not start:\n${log}`);
else {
  const base = `http://127.0.0.1:${port}`;
  const routes = [['/', 'html'], ['/api/data', 'json']];
  if (existsSync(join(kit, 'AGENTS.md'))) routes.push(['/kit?path=AGENTS.md', 'html']);
  else problems.push(`no kit at ${kit} (AGENTS.md missing): /kit not checked`);
  for (const [path, kind] of routes) {
    try {
      const r = await fetch(base + path), text = await r.text();
      if (r.status !== 200) { problems.push(`${path}: HTTP ${r.status} ${text.slice(0, 200)}`); continue; }
      if (kind === 'json') { const d = JSON.parse(text); console.log(`${path}: 200, ${d.doc.actions.length} actions, ${d.problems.length} problems reported`); }
      else console.log(`${path}: 200, ${text.length} bytes`);
    } catch (e) { problems.push(`${path}: ${e.message}`); }
  }
  for (const path of ['/drafts', '/api/drafts']) {   // retired with the conversion drafts: a 200 is a problem
    try {
      const r = await fetch(base + path); await r.text();
      if (r.status === 200) problems.push(`${path}: HTTP 200, but the route is retired`); else console.log(`${path}: ${r.status} (retired)`);
    } catch (e) { problems.push(`${path}: ${e.message}`); }
  }
}
if (up) {   // read-only: a write to the API must be refused and must not change framework.md
  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/data`, {method: 'PUT', headers: {'content-type': 'application/json'}, body: '{}'});
    if (r.status === 405) console.log('PUT /api/data: 405 (read-only)'); else problems.push(`PUT /api/data: expected 405, got HTTP ${r.status}`);
  } catch (e) { problems.push(`PUT /api/data: ${e.message}`); }
}
server.kill();
console.log(problems.length ? `${problems.length} problems:\n - ${problems.join('\n - ')}` : '0 problems');
process.exit(problems.length ? 1 : 0);
