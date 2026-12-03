// Smoke test for bin/framework-server.mjs: starts it on 127.0.0.1 on a free port, requests every route once, checks that the
// retired /drafts and /api/drafts no longer answer 200, then stops it. Also checks that (1) PUT, POST and DELETE are refused with 405
// on the API and the page and framework.md is unchanged, (2) no served page names an outside URL, each /vendor/ file it names answers
// 200 and both pages carry the self-only Content-Security-Policy, (3) the three workers have an arrow in the flowchart source, and
// (4) the release payload and the install manifest leave the server and vendor/ out. Writes nothing. Run it after any change that moves or edits what the server reads (framework.md, templates/,
// bin/lib/, the kit location).
// Usage: node bin/check-server.mjs [--kit <kit>]
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {existsSync, readFileSync} from 'node:fs';
import {kitRoot} from './lib/kit.mjs';
import {workerEdgeLines} from './server/worker-edges.mjs';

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
if (up) {
  const base = `http://127.0.0.1:${port}`, fw = join(root, 'framework.md'), before = readFileSync(fw);
  // 1. Refused writes: PUT, POST and DELETE on the API and on the page are 405, HEAD on the page is 200, framework.md is unchanged.
  for (const method of ['PUT', 'POST', 'DELETE']) for (const path of ['/api/data', '/api/action/x', '/']) {
    try { const r = await fetch(base + path, {method, headers: {'content-type': 'application/json'}, body: '{}'}); await r.text();
      if (r.status !== 405) problems.push(`${method} ${path}: expected 405, got HTTP ${r.status}`); } catch (e) { problems.push(`${method} ${path}: ${e.message}`); }
  }
  try { const r = await fetch(base + '/', {method: 'HEAD'}); if (r.status !== 200) problems.push(`HEAD /: expected 200, got HTTP ${r.status}`); } catch (e) { problems.push(`HEAD /: ${e.message}`); }
  if (!readFileSync(fw).equals(before)) problems.push('framework.md changed during the refused writes');
  console.log('PUT, POST, DELETE on /api/data, /api/action/x and /: 405 checked; HEAD /: 200 checked; framework.md bytes unchanged');

  // 2. No outside URL: no src, href or import in a served page starts with http:, https: or //; each /vendor/ file a page names answers 200;
  //    both pages carry the Content-Security-Policy that makes the browser block an outside request.
  const outside = /(?:\bsrc|\bhref|\bfrom|\bimport)\s*=?\s*(?:\(\s*)?["'`]\s*(?:https?:|\/\/)/i, vendor = new Set();
  for (const path of ['/', '/kit?path=AGENTS.md']) {
    if (path !== '/' && !existsSync(join(kit, 'AGENTS.md'))) continue;
    try { const r = await fetch(base + path), text = await r.text();
      if (outside.test(text)) problems.push(`${path}: names an outside URL in a src, href or import`);
      for (const m of text.matchAll(/(?:src|href)="(\/vendor\/[^"]+)"/g)) vendor.add(m[1]);
      const csp = r.headers.get('content-security-policy') ?? '';
      if (!/default-src 'self'/.test(csp) || !/connect-src 'self'/.test(csp)) problems.push(`${path}: Content-Security-Policy missing or not self-only: "${csp}"`);
    } catch (e) { problems.push(`${path}: ${e.message}`); }
  }
  if (!vendor.size) problems.push('no page names a /vendor/ file');
  for (const v of vendor) { try { const r = await fetch(base + v); await r.arrayBuffer(); if (r.status !== 200) problems.push(`${v}: HTTP ${r.status}`); } catch (e) { problems.push(`${v}: ${e.message}`); } }
  console.log(`outside URLs and Content-Security-Policy checked on / and /kit; ${vendor.size} /vendor/ file(s) named: ${[...vendor].join(', ')}`);

  // 3. Three workers: /api/data names an edge into each, and the edge lines for a chart of framework.md's actions end at each worker node.
  try {
    const d = await (await fetch(base + '/api/data')).json(), drawn = new Map(d.doc.actions.map(a => [a.id, ['n_' + a.id]])), lines = workerEdgeLines(d.workers ?? [], drawn);
    for (const w of ['research.execute', 'execute.worker', 'review.worker']) {
      if (!(d.workers ?? []).some(e => e.to === w)) problems.push(`workers: no edge into ${w}`);
      else if (!lines.some(l => l.endsWith(' n_' + w))) problems.push(`workers: no flowchart edge line ends at ${w}`);
    }
    console.log(`workers: ${(d.workers ?? []).length} edges, ${lines.length} flowchart lines`);
  } catch (e) { problems.push(`workers: ${e.message}`); }
}

// 4. Distribution: the server, its helper and the vendored libraries are not in the release payload or the install manifest.
{
  const lines = f => readFileSync(f, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')), distribution = join(kit, '.openspec-kit', 'distribution.txt'), manifest = join(root, 'install-manifest.txt');
  const covers = (line, path) => line === path || (line.endsWith('/') && path.startsWith(line));
  // v1's list exists only before the cutover; the install manifest below is the payload list of this kit
  if (existsSync(distribution)) for (const l of lines(distribution)) if (/openspec-kit2|framework-server/.test(l)) problems.push(`distribution.txt names ${l}`);
  for (const l of lines(manifest)) for (const path of ['bin/framework-server.mjs', 'bin/server/worker-edges.mjs', 'vendor/marked.min.js', 'vendor/mermaid.min.js']) if (covers(l, path)) problems.push(`install-manifest.txt line "${l}" covers ${path}`);
  console.log('distribution.txt and install-manifest.txt leave out the server, bin/server/ and vendor/ (checked)');
}
server.kill();
console.log(problems.length ? `${problems.length} problems:\n - ${problems.join('\n - ')}` : '0 problems');
process.exit(problems.length ? 1 : 0);
