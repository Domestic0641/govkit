// Runs the framework's checkers in parallel and reports each group's time. Exit 0 only when every selected checker
// exits 0 and every requested group printed its result line.
// `execute` runs alone, after the others, when it is in a run with other checkers.
// Usage: node bin/check-all.mjs [<checker>[:<group>,…] …] [--jobs <n>]
//   <checker> is the short name: actions, records, session, interface, execute, framework, server, trace (every
//   bin/check-*.mjs found, plus `trace.mjs check`). With no checker, all of them run. A group list needs a checker with
//   a group subset (not framework, server or trace).
import {readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {cpus} from 'node:os';

const bin = dirname(fileURLToPath(import.meta.url));
// How each checker takes a group number; `null` means it has no subset.
const SUBSET = {records: n => `--section=${n}`, framework: null, server: null, trace: null};
const checkers = readdirSync(bin).filter(f => /^check-.+\.mjs$/.test(f) && f !== 'check-all.mjs').sort()
  .map(f => ({name: f.slice(6, -4), args: [join(bin, f)]}));
checkers.push({name: 'trace', args: [join(bin, 'trace.mjs'), 'check']});
const byName = new Map(checkers.map(c => [c.name, c]));

function refuse(msg) { console.error(`check-all: ${msg}`); process.exit(2); }
const argv = process.argv.slice(2);
let jobs = Infinity;
const wanted = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--jobs') {
    jobs = Number(argv[++i]);
    if (!Number.isInteger(jobs) || jobs < 1) refuse('--jobs needs a whole number of at least 1');
    continue;
  }
  const [name, list] = argv[i].split(':');
  const c = byName.get(name);
  if (!c) refuse(`no checker named "${name}" (have: ${[...byName.keys()].join(', ')})`);
  let groups = null;
  if (list !== undefined) {
    if (c.name in SUBSET && SUBSET[c.name] === null) refuse(`${name} has no group subset; run it whole`);
    groups = list.split(',');
    for (const g of groups) if (!/^[1-9]\d*$/.test(g)) refuse(`group "${g}" of ${name} is not a number`);
    groups = groups.map(Number);
  }
  wanted.push({...c, groups});
}
const selected = wanted.length ? wanted : checkers.map(c => ({...c, groups: null}));

// --jitless keeps the checker's own memory small (about 130 MB against 210 MB), and every git or node it spawns forks from that
// image: measured 30% less wall time for check-actions and check-execute 5 (the processes they spawn are not affected). It is
// left off where it measured no gain (the CPU-bound groups) and where the checker needs WebAssembly (check-server uses fetch).
const JITLESS = new Set(['actions', 'execute']);
function run(c) {
  const args = [...c.args];
  if (c.groups) for (const g of c.groups) { const f = SUBSET[c.name] ?? (n => String(n)); args.push(f(g)); }
  return new Promise(resolve => {
    const start = Date.now();
    let last = start, buf = '';
    const lines = []; // {text, secs} — secs is set on a result line: time since the previous result line
    const p = spawn(process.execPath, [...(JITLESS.has(c.name) ? ['--jitless', '--no-expose-wasm'] : []), ...args], {stdio: ['ignore', 'pipe', 'pipe'], cwd: dirname(bin)});
    const take = chunk => {
      buf += chunk;
      let nl;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const text = buf.slice(0, nl); buf = buf.slice(nl + 1);
        const m = /^(ok  |FAIL) +(\d+)\. /.exec(text);
        const now = Date.now();
        lines.push({text, group: m ? Number(m[2]) : null, secs: m ? (now - last) / 1000 : null});
        if (m) last = now;
      }
    };
    p.stdout.on('data', take); p.stderr.on('data', take);
    p.on('error', e => { lines.push({text: `FAIL could not start: ${e.message}`}); finish(1); });
    p.on('close', code => finish(code));
    let done = false;
    function finish(code) {
      if (done) return; done = true;
      if (buf) lines.push({text: buf});
      resolve({c, code, lines, secs: (Date.now() - start) / 1000});
    }
  });
}

const t0 = Date.now();
const results = [];
// check-execute's own claim is "runs alone in under 60 seconds", so when it runs with other checkers it starts only after
// the parallel set has finished (design D8). A run naming only `execute` is unchanged.
const ALONE = 'execute';
const parallel = selected.filter(c => c.name !== ALONE || selected.length === 1);
const alone = selected.filter(c => !parallel.includes(c));
async function runAndPrint(c) {
  const r = await run(c);
  results.push(r);
  for (const l of r.lines) {
    const tail = l.secs !== null ? `  [${l.secs.toFixed(1)} s]` : '';
    console.log(`${c.name.padEnd(9)} ${l.text}${tail}`);
  }
}
let next = 0;
await Promise.all(Array.from({length: Math.min(jobs, parallel.length)}, async () => {
  while (next < parallel.length) await runAndPrint(parallel[next++]);
}));
for (const c of alone) await runAndPrint(c);

console.log('\n--- summary');
let bad = 0;
for (const r of results.sort((a, b) => a.c.name.localeCompare(b.c.name))) {
  const reported = new Set(r.lines.filter(l => l.group !== null).map(l => l.group));
  const missing = (r.c.groups ?? []).filter(g => !reported.has(g));
  const failing = r.lines.filter(l => l.text.startsWith('FAIL'));
  const ok = r.code === 0 && !missing.length && !failing.length;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.c.name.padEnd(9)} ${r.secs.toFixed(1).padStart(6)} s${r.code !== 0 ? `  exit ${r.code}` : ''}`);
  for (const l of failing) console.log(`       ${l.text.slice(0, 160)}`);
  for (const g of missing) console.log(`       FAIL group ${g} of ${r.c.name} printed no result line (mistyped or removed?)`);
}
console.log(`total ${((Date.now() - t0) / 1000).toFixed(1)} s on ${cpus().length} cores, ${bad ? `${bad} checker(s) failed` : 'no failures'}`);
process.exit(bad ? 1 : 0);
