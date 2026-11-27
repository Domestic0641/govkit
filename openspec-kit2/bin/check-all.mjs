// Runs every group of every checker as its own process, in parallel, and reports each group's time. Exit 0 only when
// every selected group exits 0 and prints its result line.
// `execute` runs in the parallel set when the run has other checkers, with its 60 s limit off: the summary then prints
// its time as a note. A run naming only `execute`, and a direct `check-execute.mjs`, keep the limit.
// Usage: node bin/check-all.mjs [<checker>[:<group>,…] …] [--jobs <n>] [--detach] [--status]
//   <checker> is the short name: actions, complete, records, session, interface, execute, framework, server, trace
//   (every bin/check-*.mjs found, plus `trace.mjs check`). With no checker, all of them run. A group list needs a
//   checker that runs its groups separately (not framework, server, trace, interface or execute).
//   --jobs is the most units at once, by default the number of cores; units start longest first by the times the
//   previous run saved. --detach starts the run in the background and returns at once, its log and status file in
//   ~/.cache/osgk-check-all/<key>/; --status prints its progress, or its final summary after it ends.
//   One run at a time: the run holds the host test lock, a unit is stopped after 600 s and the run after 15 minutes
//   of holding it (waiting for the lock is not counted); a limit stops the unit and the processes it started.
import {readdirSync, readFileSync, writeFileSync, mkdirSync, renameSync, openSync, closeSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {cpus, availableParallelism, loadavg, homedir} from 'node:os';
import {createHash} from 'node:crypto';

const bin = dirname(fileURLToPath(import.meta.url));
const KIT = dirname(bin);
// The seconds each unit took last time, so the longest start first (design D2). It lives outside the repository and is
// never committed; a subset run merges its own units into it and keeps the others.
const CACHE = join(process.env.XDG_CACHE_HOME || join(homedir(), '.cache'), 'osgk-check-all');
const TIMINGS = join(CACHE, 'timings.json');
// The detached run's own folder, one per checkout so two checkouts never share a run (design D3). Outside the
// repository, like the cache.
const SELF = fileURLToPath(import.meta.url);
const STATE = join(CACHE, createHash('sha1').update(KIT).digest('hex').slice(0, 12));
const STATUS = join(STATE, 'status.json');
const LOG = join(STATE, 'run.log');
// The bounds on one run (design D6): 600 s per unit, matching docs/testing.md's check timeout, and 15 minutes for the
// whole run. Either limit ends the run and releases the lock. The two variables exist only so the limits can be
// checked without waiting for them (task 2.4).
const UNIT_LIMIT_MS = Number(process.env.OSGK_CHECK_ALL_UNIT_LIMIT ?? 600) * 1000;
const RUN_LIMIT_MS = Number(process.env.OSGK_CHECK_ALL_RUN_LIMIT ?? 900) * 1000;

function readTimings() {
  try {
    const parsed = JSON.parse(readFileSync(TIMINGS, 'utf8'));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}
const timings = readTimings();
// How each checker takes a group number; `null` means it has no subset.
const SUBSET = {complete: n => `--only=${n}`, records: n => `--section=${n}`, framework: null, server: null, trace: null};
// A checker whose groups share state runs whole (design D1). check-interface's group 9 checks OUTPUTS, which every
// other group fills, and its guard is off under any subset (check-interface.mjs:18, :882): alone it would pass while
// checking nothing. check-execute is the other exception: one whole unit, whose 60 s limit is checked by a run naming
// only `execute` or by a direct run (design D2).
const NO_SPLIT = new Set(['interface', 'execute']);
const checkers = readdirSync(bin).filter(f => /^check-.+\.mjs$/.test(f) && f !== 'check-all.mjs').sort()
  .map(f => ({name: f.slice(6, -4), args: [join(bin, f)]}));
checkers.push({name: 'trace', args: [join(bin, 'trace.mjs'), 'check']});
const byName = new Map(checkers.map(c => [c.name, c]));

function refuse(msg) { console.error(`check-all: ${msg}`); process.exit(2); }

function readStatus() {
  try { return JSON.parse(readFileSync(STATUS, 'utf8')); } catch { return null; }
}
// A finished run is `ended`; it stays in the file so --status can print its summary.
function writeStatus(patch) {
  try {
    const next = {...(readStatus() ?? {}), ...patch, updatedAt: new Date().toISOString()};
    mkdirSync(STATE, {recursive: true});
    const tmp = `${STATUS}.${process.pid}.tmp`;
    writeFileSync(tmp, `${JSON.stringify(next, null, 2)}\n`);
    renameSync(tmp, STATUS);
  } catch { /* a status file that cannot be written only costs --status */ }
}
function alive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; }
}
function statusLine(s) {
  const secs = Math.round((Date.now() - Date.parse(s.startedAt)) / 1000);
  return `${s.state} ${s.finished}/${s.total} units, ${s.failed} failed, ${secs} s`;
}
// --status prints one progress line while the run is going, or the final summary and exit code (D3).
function printStatus() {
  const s = readStatus();
  if (!s) { console.log(`check-all: no run recorded for this checkout; start one with --detach`); process.exit(2); }
  if (s.state === 'ended') {
    console.log(s.summary || `check-all: the run ended without a summary; see ${LOG}`);
    process.exit(s.exitCode ? 1 : 0);
  }
  if (alive(s.pid)) { console.log(statusLine(s)); process.exit(0); }
  console.log(`check-all: the run ended without a summary (pid ${s.pid} is gone); see ${LOG}`);
  process.exit(1);
}

const argv = process.argv.slice(2);
let jobs = null, detach = false, status = false;
const wanted = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--jobs') {
    jobs = Number(argv[++i]);
    if (!Number.isInteger(jobs) || jobs < 1) refuse('--jobs needs a whole number of at least 1');
    continue;
  }
  if (argv[i] === '--detach') { detach = true; continue; }
  if (argv[i] === '--status') { status = true; continue; }
  const [name, list] = argv[i].split(':');
  const c = byName.get(name);
  if (!c) refuse(`no checker named "${name}" (have: ${[...byName.keys()].join(', ')})`);
  let groups = null;
  if (list !== undefined) {
    if (c.name in SUBSET && SUBSET[c.name] === null) refuse(`${name} has no group subset; run it whole`);
    if (NO_SPLIT.has(c.name)) refuse(`${name} runs whole${c.name === 'interface' ? ': its group 9 checks the output of every other group' : ': one unit, and its 60 s limit is checked only by a run of it alone'}`);
    groups = list.split(',');
    for (const g of groups) if (!/^[1-9]\d*$/.test(g)) refuse(`group "${g}" of ${name} is not a number`);
    groups = groups.map(Number);
  }
  wanted.push({...c, groups});
}
if (status) printStatus();
const selected = wanted.length ? wanted : checkers.map(c => ({...c, groups: null}));

// The groups a checker declares in its own source, in order: `await group(N, …)` or `section(N, …)` at the start of a line.
function groupsIn(file) {
  let text = '';
  try { text = readFileSync(file, 'utf8'); } catch { return []; }
  const found = new Set();
  for (const m of text.matchAll(/^[ \t]*(?:await[ \t]+)?(?:group|section)\((\d+)\b/gm)) found.add(Number(m[1]));
  return [...found].sort((a, b) => a - b);
}

// One unit per group; a checker that has no groups, or that is in NO_SPLIT, is one whole unit.
function unitsFor(c) {
  const whole = {name: c.name, checker: c, group: null, key: c.name};
  if (NO_SPLIT.has(c.name) || SUBSET[c.name] === null) return [whole];
  const groups = c.groups ?? groupsIn(c.args[0]);
  if (!groups.length) return [whole];
  return groups.map(g => ({name: c.name, checker: c, group: g, key: `${c.name}:${g}`}));
}
// Longest first, a unit with no recorded time before all of them (D2).
const units = selected.flatMap(unitsFor).sort((a, b) => {
  const ta = timings[a.key], tb = timings[b.key];
  if (ta === undefined && tb === undefined) return 0;
  if (ta === undefined) return -1;
  if (tb === undefined) return 1;
  return tb - ta;
});

// --jitless keeps the checker's own memory small (about 130 MB against 210 MB), and every git or node it spawns forks from that
// image: measured 30% less wall time for check-actions and check-execute 5 (the processes they spawn are not affected). It is
// left off where it measured no gain (the CPU-bound groups) and where the checker needs WebAssembly (check-server uses fetch).
const JITLESS = new Set(['actions', 'execute']);
const running = new Set(); // the units' processes, so the run limit can stop them
// Each unit runs in its own process group (spawn's `detached`), so a limit kills the unit and everything it started,
// not just the direct child (design D6).
function killUnit(p) {
  try { process.kill(-p.pid, 'SIGKILL'); }
  catch { try { p.kill('SIGKILL'); } catch { /* already gone */ } }
}
function runUnit(u) {
  const args = [...u.checker.args];
  if (u.name === 'execute' && withOthers) args.push('--no-time-limit');
  if (u.group !== null) args.push((SUBSET[u.checker.name] ?? (n => String(n)))(u.group));
  return new Promise(resolve => {
    const start = Date.now();
    let last = start, buf = '';
    const lines = []; // {text, group, secs} — secs is set on a result line: time since the previous result line
    const p = spawn(process.execPath, [...(JITLESS.has(u.checker.name) ? ['--jitless', '--no-expose-wasm'] : []), ...args], {stdio: ['ignore', 'pipe', 'pipe'], cwd: KIT, detached: true});
    running.add(p);
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; killUnit(p); }, UNIT_LIMIT_MS);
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
    p.on('error', e => { lines.push({text: `FAIL could not start: ${e.message}`, group: null, secs: null}); finish(1); });
    p.on('close', (code, signal) => finish(code, signal));
    let done = false;
    function finish(code, signal) {
      if (done) return; done = true;
      clearTimeout(timer);
      running.delete(p);
      if (buf) lines.push({text: buf, group: null, secs: null});
      if (timedOut) {
        lines.push({text: `FAIL timed out after ${Math.round(UNIT_LIMIT_MS / 1000)} s`, group: null, secs: null});
        code = 1;
      } else if (signal) {
        lines.push({text: `FAIL killed by ${signal}`, group: null, secs: null});
        code = 1;
      }
      resolve({unit: u, code, lines, secs: (Date.now() - start) / 1000});
    }
  });
}

// --detach starts the same command without --detach in the background, its output to the log, and returns at once
// (design D3). A second --detach while that run is alive reports it and starts nothing.
if (detach) {
  const prev = readStatus();
  if (prev && prev.state !== 'ended' && alive(prev.pid)) {
    console.log(`check-all: a run is already going (pid ${prev.pid}); started nothing`);
    console.log(statusLine(prev));
    process.exit(0);
  }
  const rest = argv.filter(a => a !== '--detach');
  mkdirSync(STATE, {recursive: true});
  const log = openSync(LOG, 'w');
  const child = spawn(process.execPath, [SELF, ...rest], {detached: true, stdio: ['ignore', log, log], cwd: process.cwd(), env: {...process.env, OSGK_CHECK_ALL_STATE: '1'}});
  closeSync(log);
  child.unref();
  writeStatus({state: 'running', pid: child.pid, startedAt: new Date().toISOString(), args: rest, total: units.length, finished: 0, failed: 0, endedAt: null, exitCode: null, summary: ''});
  console.log(`check-all: started in the background (pid ${child.pid})`);
  console.log(`  log:    ${LOG}`);
  console.log(`  follow: node ${SELF} --status`);
  process.exit(0);
}
// The detached child updates the status file after every unit; a foreground run does not.
const reporting = process.env.OSGK_CHECK_ALL_STATE === '1';
if (reporting) writeStatus({state: 'running', pid: process.pid, startedAt: new Date().toISOString(), args: argv, total: units.length, finished: 0, failed: 0});

const t0 = Date.now();
const cores = typeof availableParallelism === 'function' ? availableParallelism() : cpus().length;
const load = loadavg()[0];
const workers = jobs ?? cores;
const results = [];
// check-execute's own claim is "runs alone in under 60 seconds". In a run with other checkers it joins the parallel set
// with that limit off, and the summary prints its time as a note; a run naming only `execute` keeps the limit, and the
// 600 s unit limit always applies (design D2).
const withOthers = units.some(u => u.name !== 'execute');
function printResult(r) {
  for (const l of r.lines) {
    const tail = l.secs !== null ? `  [${l.secs.toFixed(1)} s]` : '';
    console.log(`${r.unit.name.padEnd(9)} ${l.text}${tail}`);
  }
}
// A unit passes when it exited 0, printed no FAIL line, and (for a group unit) printed that group's result line (D5).
const unitOk = r => r.code === 0 && !r.lines.some(l => l.text.startsWith('FAIL'))
  && (r.unit.group === null || r.lines.some(l => l.group === r.unit.group));
function progress() {
  if (reporting) writeStatus({state: 'running', finished: results.length, failed: results.filter(r => !unitOk(r)).length});
}
// One OSGK heavy run at a time on this host (design D6): the lock is taken before the first unit starts and released
// after the summary. The detached child takes it, not the parent.
let acquireHostTestLock = null;
try { ({acquireHostTestLock} = await import(new URL('../../scripts/host-test-lock.mjs', import.meta.url).href)); }
catch { console.error('check-all: warning: the host test lock helper was not found; running without it'); }
let releaseLock = () => {};
let runTimedOut = false;
if (acquireHostTestLock) {
  if (reporting) writeStatus({state: 'waiting for lock'});
  const lock = await acquireHostTestLock({cwd: KIT});
  releaseLock = () => lock.release();
  if (reporting) writeStatus({state: 'running'});
}
// A unit leads its own process group (spawn's `detached`), so stopping the runner also stops its units.
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => {
  for (const p of running) killUnit(p);
  releaseLock();
  process.exit(130);
});
// The run limit starts when the hold does (design D6): waiting for the lock is not part of the 15 minutes.
const runTimer = setTimeout(() => {
  runTimedOut = true;
  for (const p of running) killUnit(p);
}, RUN_LIMIT_MS);

let next = 0;
await Promise.all(Array.from({length: Math.min(workers, units.length)}, async () => {
  while (next < units.length && !runTimedOut) {
    const r = await runUnit(units[next++]);
    results.push(r);
    printResult(r);
    progress();
  }
}));

// Merge this run's unit times into the cache; the units a subset run did not touch keep their times (D2).
const merged = {...timings};
for (const r of results) merged[r.unit.key] = Math.round(r.secs * 10) / 10;
try {
  mkdirSync(CACHE, {recursive: true});
  const tmp = `${TIMINGS}.${process.pid}.tmp`;
  writeFileSync(tmp, `${JSON.stringify(Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b))), null, 2)}\n`);
  renameSync(tmp, TIMINGS);
} catch { /* a cache that cannot be written only costs the longest-first order */ }

clearTimeout(runTimer);
releaseLock();
const out = ['', '--- summary'];
let bad = 0;
const byChecker = new Map();
for (const r of results) {
  const list = byChecker.get(r.unit.name) ?? [];
  list.push(r);
  byChecker.set(r.unit.name, list);
}
for (const [name, list] of [...byChecker].sort((a, b) => a[0].localeCompare(b[0]))) {
  const secs = list.reduce((t, r) => t + r.secs, 0);
  const failing = list.flatMap(r => r.lines.filter(l => l.text.startsWith('FAIL')));
  const missing = list.filter(r => r.unit.group !== null && !r.lines.some(l => l.group === r.unit.group));
  const code = list.find(r => r.code !== 0)?.code;
  const ok = list.every(unitOk);
  if (!ok) bad++;
  out.push(`${ok ? 'ok  ' : 'FAIL'} ${name.padEnd(9)} ${secs.toFixed(1).padStart(6)} s${code !== undefined ? `  exit ${code}` : ''}`);
  for (const l of failing) out.push(`       ${l.text.slice(0, 160)}`);
  for (const r of missing) out.push(`       FAIL group ${r.unit.group} of ${name} printed no result line (mistyped or removed?)`);
}
// The slowest five units, then the total wall time, the core count and the load average at the start (D5).
const slowest = [...results].sort((a, b) => b.secs - a.secs).slice(0, 5);
if (slowest.length) out.push(`slowest units: ${slowest.map(r => `${r.unit.key} ${r.secs.toFixed(1)} s`).join(', ')}`);
if (runTimedOut) {
  bad = Math.max(bad, 1);
  for (const u of units.filter(x => !results.some(r => r.unit === x))) out.push(`       FAIL ${u.key} did not run (the run timed out after ${Math.round(RUN_LIMIT_MS / 1000)} s)`);
  out.push(`FAIL the run timed out after ${Math.round(RUN_LIMIT_MS / 1000)} s; the lock was released`);
}
out.push(`total ${((Date.now() - t0) / 1000).toFixed(1)} s on ${cores} cores at load ${load.toFixed(2)}, ${bad ? `${bad} checker(s) failed` : 'no failures'}`);
// The limit check-execute gave up here is reported, never enforced: the note cannot fail the run (design D2).
const exUnit = results.find(r => r.unit.name === 'execute');
if (withOthers && exUnit) out.push(`note: execute took ${exUnit.secs.toFixed(1)} s in the parallel set (its 60 s limit is checked by "check-all execute" or a direct run)`);
console.log(out.join('\n'));
// `failed` counts units throughout, as it does while the run goes (design D3); `bad` counts checkers (the summary above).
const failedUnits = results.filter(r => !unitOk(r)).length
  + (runTimedOut ? units.filter(x => !results.some(r => r.unit === x)).length : 0);
if (reporting) writeStatus({state: 'ended', endedAt: new Date().toISOString(), exitCode: bad ? 1 : 0, summary: out.join('\n'), finished: results.length, failed: failedUnits});
process.exit(bad ? 1 : 0);
