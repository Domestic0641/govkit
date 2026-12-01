// Runs every group of every checker as its own process, in parallel, and reports each group's time. Exit 0 only when
// every selected group exits 0 and prints its result line.
// `execute` runs in the parallel set when the run has other checkers, with its 60 s limit off: the summary then prints
// its time as a note. A run naming only `execute`, and a direct `check-execute.mjs`, keep the limit.
// Usage: node bin/check-all.mjs [<checker>[:<group>,…] …] [--jobs <n>] [--detach] [--status] [--changed [<base>]] [--list]
//   --changed [<base>] runs only the groups that bin/check-map.json assigns to the files changed since the merge base of
//   <base> (default: the default branch), working-tree changes and new files included. A changed file under .openspec-kit/
//   that the map does not name, and a change to check-all.mjs, check-map.json, check-limits.json or bin/check-lib/, run
//   every checker; a changed check-<name>.mjs runs that checker; no changed file under .openspec-kit/ runs nothing and says so.
//   --list prints the selection (one `<checker>` or `<checker>:<group>,…` a line) and runs nothing.
//   <checker> is the short name: actions, complete, records, session, interface, execute, framework, server, trace
//   (every bin/check-*.mjs found, plus `trace.mjs check`). With no checker, all of them run. A group list needs a
//   checker that runs its groups separately (not framework, server, trace, interface or execute).
//   --jobs is the most units at once, by default the number of cores; units start longest first by the times the
//   previous run saved. --detach starts the run in the background and returns at once, its log and status file in
//   ~/.cache/osgk-check-all/<key>/; --status prints its progress, or its final summary after it ends.
//   One run at a time: the run holds the host test lock. bin/check-limits.json gives every unit (a group, or a whole
//   checker) a budget in seconds and the full run its own. A unit over its budget is reported in the summary; a unit over
//   twice its budget is stopped with the processes it started and fails; a unit with no entry fails the run before it
//   starts; the run is stopped at twice the full-run budget, counted from when it holds the lock (waiting is not counted).
//   OSGK_CHECK_ALL_UNIT_LIMIT and OSGK_CHECK_ALL_RUN_LIMIT (seconds) can only lower those limits.
//   --offload runs the units listed in bin/check-all-portable.txt on the home laptop through remote-test, at the same
//   time as the rest here, and prints `[laptop]`, the counts for each host and when each part ended (design D2, D3).
//   A laptop unit's result line is the laptop's own, matched here by the same rule as a local one. It is opt-in: without it
//   nothing changes, and it never covers the release or integration checks. A laptop that is asleep, busy or broken
//   falls back to this host with a `note:` line; a unit that fails on the laptop is rerun here, and its local result
//   counts. The list is taken from this worktree by task 3.2's parity runs, so a group missing from it runs here.
//   --offload-child, --offload-nonce, --offload-run-limit, --offload-bundle and --offload-branch are the remote half,
//   passed by the parent; they are not for direct use. The bundle gives the laptop's copy a repository: remote-test
//   copies `.git` only when it is a folder, and a worktree's is a file, so the child builds one from the parent's bundle,
//   with this branch checked out and `main` beside it (design D6).
import {readdirSync, readFileSync, writeFileSync, mkdirSync, renameSync, openSync, closeSync, rmSync} from 'node:fs';
import {join, dirname, relative, basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn, execFileSync} from 'node:child_process';
import {cpus, availableParallelism, loadavg, homedir, hostname} from 'node:os';
import {createHash, randomBytes} from 'node:crypto';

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
// The offload's two files, both at the repository root: the measured portable list (committed, from task 3.2) and the
// remote child's result file. `.remote-test/` is ignored, so the result file is never committed (design D2).
const REPO = dirname(KIT);
const PORTABLE = join(bin, 'check-all-portable.txt');
const OFFLOAD_DIR = join(REPO, '.remote-test');
const OFFLOAD_FILE = join(OFFLOAD_DIR, 'check-all.json');
// The git bundle that gives the laptop's copy a repository (design D6). `.offload/` is deliberately not ignored: it has
// to be an untracked file for remote-test to copy it.
const OFFLOAD_BUNDLE_DIR = join(REPO, '.offload');
const OFFLOAD_BUNDLE = join(OFFLOAD_BUNDLE_DIR, 'kit.bundle');
// remote-test's own host, in its default, needed only for the run limit's pkill (design D3).
const LAPTOP = process.env.REMOTE_TEST_HOST || 'runner@jonathon-wsl';
// The name for the laptop: its copy of the checkout sits at another path and has its own node, so the child is named by
// its path from the repository root and started with the laptop's `node` from PATH (design D2).
const SELF_REL = relative(REPO, SELF);
const STATUS = join(STATE, 'status.json');
const LOG = join(STATE, 'run.log');
// The bounds on one run: bin/check-limits.json, a budget for each unit and for the full run, a timeout of twice the budget
// (`OSGK_CHECK_ALL_LIMITS` names another list, for the check of this runner). The two variables only lower the limits, so
// they can be checked without waiting (they stay from design D6 of the first runner).
const LIMITS_FILE = process.env.OSGK_CHECK_ALL_LIMITS || join(bin, 'check-limits.json');
let LIMITS = {run: null, groups: {}};
try { LIMITS = JSON.parse(readFileSync(LIMITS_FILE, 'utf8')); } catch { /* reported below, with the units that have no entry */ }
const lowered = (ms, envName) => process.env[envName] === undefined ? ms : Math.min(ms, Number(process.env[envName]) * 1000);
const unitBudget = key => LIMITS.groups?.[key];
const unitLimitMs = key => lowered(unitBudget(key) * 2 * 1000, 'OSGK_CHECK_ALL_UNIT_LIMIT');
let RUN_LIMIT_MS = lowered((typeof LIMITS.run === 'number' ? LIMITS.run : 0) * 2 * 1000, 'OSGK_CHECK_ALL_RUN_LIMIT');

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
// A unit's result line: `ok  12. …` or `FAIL 12. …`. One pattern decides for a line from either host (design D3).
const RESULT_LINE = /^(ok  |FAIL) +(\d+)\. /;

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
let jobs = null, detach = false, status = false, offload = false;
let changed = false, changedBase = null, listOnly = false;
let offloadChild = null, offloadNonce = null, offloadRunLimit = null, offloadBundle = null, offloadBranch = null;
const wanted = [];
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === '--jobs') {
    jobs = Number(argv[++i]);
    if (!Number.isInteger(jobs) || jobs < 1) refuse('--jobs needs a whole number of at least 1');
    continue;
  }
  if (argv[i] === '--detach') { detach = true; continue; }
  if (argv[i] === '--status') { status = true; continue; }
  if (argv[i] === '--offload') { offload = true; continue; }
  if (argv[i] === '--list') { listOnly = true; continue; }
  if (argv[i] === '--changed') {
    changed = true;
    if (argv[i + 1] && !argv[i + 1].startsWith('-') && !byName.has(argv[i + 1].split(':')[0])) changedBase = argv[++i];
    continue;
  }
  if (argv[i].startsWith('--offload-child=')) { offloadChild = argv[i].slice(16); continue; }
  if (argv[i].startsWith('--offload-nonce=')) { offloadNonce = argv[i].slice(16); continue; }
  if (argv[i].startsWith('--offload-run-limit=')) { offloadRunLimit = Number(argv[i].slice(20)); continue; }
  if (argv[i].startsWith('--offload-bundle=')) { offloadBundle = argv[i].slice(17); continue; }
  if (argv[i].startsWith('--offload-branch=')) { offloadBranch = argv[i].slice(17); continue; }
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
if (listOnly && !changed) refuse('--list needs --changed');
if (changed && wanted.length) refuse('--changed picks the checkers itself; name none');

// --changed: the files changed since the merge base, and the groups the map assigns to them (the spec's "A changed-files run
// selects the covering check groups"). Pure: it takes the file list, the map and the checker names.
function selectChanged(files, map, names) {
  const whole = new Set(), groups = new Map(), reasons = [];
  let every = null;
  for (const f of files) {
    if (!f.startsWith('.openspec-kit/')) continue;
    const rel = f.slice('.openspec-kit/'.length);
    if (['bin/check-all.mjs', 'bin/check-map.json', 'bin/check-limits.json'].includes(rel) || rel.startsWith('bin/check-lib/')) { every ??= `${rel} changed`; continue; }
    const own = /^bin\/check-([\w-]+)\.mjs$/.exec(rel);
    if (own && names.includes(own[1])) { whole.add(own[1]); continue; }
    const hit = map[rel];
    if (!hit) { every ??= `${rel} has no entry in check-map.json`; continue; }
    for (const e of hit) {
      const [c, list] = e.split(':');
      if (!list) { whole.add(c); continue; }
      const g = groups.get(c) ?? new Set(); groups.set(c, g);
      for (const n of list.split(',')) g.add(Number(n));
    }
  }
  if (every) return {every, entries: names.map(n => n)};
  const entries = [];
  for (const n of names) {
    if (whole.has(n)) entries.push(n);
    else if (groups.has(n)) entries.push(`${n}:${[...groups.get(n)].sort((a, b) => a - b).join(',')}`);
  }
  return {every: null, entries};
}
if (changed) {
  const git = args => execFileSync('git', args, {cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  let base = changedBase;
  if (!base) {
    try { base = git(['symbolic-ref', '--short', 'refs/remotes/origin/HEAD']); }
    catch { base = ['main', 'master'].find(b => { try { git(['rev-parse', '--verify', '--quiet', `refs/heads/${b}`]); return true; } catch { return false; } }); }
  }
  if (!base) refuse('--changed: no default branch found; name a base');
  let files;
  try {
    const mb = git(['merge-base', 'HEAD', base]);
    files = [...new Set([...git(['diff', '--name-only', mb]).split('\n'), ...git(['ls-files', '--others', '--exclude-standard']).split('\n')].filter(Boolean))];
  } catch (e) { refuse(`--changed: cannot find the changed files against ${base}: ${String(e.message).split('\n')[0]}`); }
  let map = {};
  try { map = JSON.parse(readFileSync(join(bin, 'check-map.json'), 'utf8')); } catch { refuse('--changed needs bin/check-map.json'); }
  const sel = selectChanged(files, map, checkers.map(c => c.name));
  if (!sel.entries.length) { console.log(`check-all: no group is selected: no changed file under .openspec-kit/ is covered (base ${base})`); process.exit(0); }
  if (sel.every) console.log(`check-all: every checker is selected: ${sel.every}`);
  if (listOnly) { for (const e of sel.entries) console.log(e); process.exit(0); }
  for (const e of sel.entries) {
    const [name, list] = e.split(':'), c = byName.get(name);
    wanted.push({...c, groups: list && !NO_SPLIT.has(name) && !(name in SUBSET && SUBSET[name] === null) ? list.split(',').map(Number) : null});
  }
}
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

// A unit with no entry in the limits list fails the run before anything starts, naming it.
{
  const noEntry = units.filter(u => typeof unitBudget(u.key) !== 'number');
  if (typeof LIMITS.run !== 'number') {
    console.log(`FAIL the full run has no numeric \`run\` budget in check-limits.json (${LIMITS_FILE})`);
    console.log('check-all: the full-run budget is missing; nothing was run');
    process.exit(1);
  }
  if (noEntry.length) {
    for (const u of noEntry) console.log(`FAIL ${u.key} has no entry in check-limits.json (${LIMITS_FILE})`);
    console.log(`check-all: ${noEntry.length} unit(s) have no budget; nothing was run`);
    process.exit(1);
  }
}

// The remote half of --offload (design D2): check-all on the laptop, given the listed units by the parent. It deletes
// its own result file first, so a stale one is never read back, and it stops itself at the parent's remaining run time.
// `--offload-child=<vps>` makes it refuse to run when remote-test has fallen back to this host: a second check-all here
// would wait for the parent's host lock forever.
if (offloadChild) {
  try { rmSync(OFFLOAD_FILE, {force: true}); } catch { /* an unwritable folder only costs the result file */ }
  if (hostname() === offloadChild) { console.log('offload-child: not on the laptop'); process.exit(75); }
  offload = false;
  if (Number.isFinite(offloadRunLimit) && offloadRunLimit > 0) RUN_LIMIT_MS = offloadRunLimit * 1000;
  if (offloadBundle) ensureOffloadRepo(offloadBundle, offloadBranch);
}

// --offload-bundle gives the laptop's copy a repository (design D6): remote-test copies `.git` only when it is a
// folder, and a worktree's is a file, so the copy arrives without one. The repository is built only when it is missing
// or at another commit than the bundle's. It is left in place: the next run finds it at the same commit.
function ensureOffloadRepo(bundleRel, branch) {
  const bundle = join(REPO, bundleRel);
  let heads = [];
  try {
    heads = execFileSync('git', ['bundle', 'list-heads', bundle], {cwd: REPO, encoding: 'utf8'}).split('\n')
      .map(l => l.trim().split(/\s+/)).filter(p => p[1]?.startsWith('refs/heads/'));
  } catch { console.log('offload-child: no readable bundle; the laptop copy keeps whatever repository it has'); return; }
  const own = heads.find(([, ref]) => ref === `refs/heads/${branch}`);
  if (!own) return;
  const local = ref => { try { return execFileSync('git', ['rev-parse', ref], {cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}).trim(); } catch { return null; } };
  const fresh = !local('HEAD');
  // Nothing to do when every head in the bundle is already this copy's, and HEAD is this branch (the next run's common case).
  if (!fresh && local(own[1]) === own[0] && heads.every(([sha, ref]) => local(ref) === sha)) return;
  const git = args => execFileSync('git', args, {cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
  try {
    if (fresh) git(['init', '-q']);
    // Each head is fetched to a side ref and moved with update-ref: a fetch straight into the checked-out branch is refused.
    for (const [sha, ref] of heads) {
      const side = `refs/offload/${ref.slice('refs/heads/'.length)}`;
      git(['fetch', '-q', '--no-tags', bundle, `+${ref}:${side}`]);
      git(['update-ref', ref, sha]);
      git(['update-ref', '-d', side]);
    }
    git(['symbolic-ref', 'HEAD', own[1]]);
    // The index is filled from HEAD, so the synced files show the same changes here as in this checkout.
    git(['read-tree', 'HEAD']);
    console.log(`offload-child: the laptop copy is a repository at ${own[0].slice(0, 12)} (${own[1]}${fresh ? ', built from the bundle' : ', updated'})`);
  } catch (e) {
    console.log(`offload-child: could not build a repository from the bundle: ${String(e.message).split('\n')[0]}`);
  }
}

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
    const limitMs = unitLimitMs(u.key);
    const timer = setTimeout(() => { timedOut = true; killUnit(p); }, limitMs);
    const take = chunk => {
      buf += chunk;
      let nl;
      while ((nl = buf.indexOf('\n')) >= 0) {
        const text = buf.slice(0, nl); buf = buf.slice(nl + 1);
        const m = RESULT_LINE.exec(text);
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
        lines.push({text: `FAIL ${u.key} timed out after ${Math.round(limitMs / 1000)} s (twice its budget of ${unitBudget(u.key)} s)`, group: null, secs: null});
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
// --offload's state: the units for the laptop, the child's process, the nonce its result file must carry, and the notes
// the summary prints afterwards (design D2, D3).
let remoteUnits = [], localUnits = units, nonce = null, remoteChild = null;
// When each part ended, counted from the run's start (design D3): this host's part after its last unit, the laptop's
// when remote-test returned, so its sync and start-up are included. The summary prints them.
let hereEndedAt = null, laptopEndedAt = null;
const notes = [];

// --offload splits the units by the measured list and clears the laptop's result file here first, so the file read back
// can only be this run's (design D2). A listed group no checker declares any more is reported and ignored (design D1).
if (offload) {
  let listed = null;
  try { listed = readFileSync(PORTABLE, 'utf8'); }
  catch { refuse('--offload needs bin/check-all-portable.txt (the parity runs write it)'); }
  const keys = new Set(listed.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')));
  const allKeys = new Set(checkers.flatMap(c => unitsFor({...c, groups: null})).map(u => u.key));
  for (const k of [...keys].sort()) if (!allKeys.has(k)) notes.push(`note: ${k} is listed as portable and has no group (renamed or removed?); ignored`);
  remoteUnits = units.filter(u => keys.has(u.key));
  localUnits = units.filter(u => !keys.has(u.key));
  try { rmSync(OFFLOAD_FILE, {force: true}); } catch { /* nothing to delete */ }
}

// check-execute's own claim is "runs alone in under 60 seconds". In a run with other checkers it joins the parallel set
// with that limit off, and the summary prints its time as a note; a run naming only `execute` keeps the limit, and the
// limits in check-limits.json always apply (design D2).
const withOthers = units.some(u => u.name !== 'execute');
function printResult(r) {
  for (const l of r.lines) {
    const tail = l.secs !== null ? `  [${l.secs.toFixed(1)} s]${r.host === 'laptop' ? ' [laptop]' : ''}` : '';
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
const limitStartedAt = Date.now();
const runTimer = setTimeout(() => {
  runTimedOut = true;
  for (const p of running) killUnit(p);
  // The laptop's child leads its own process group through remote-test's ssh, so killing the local group may not reach
  // it: one pkill by the run's nonce ends it there (design D3). Its own --offload-run-limit would stop it too.
  if (remoteChild) {
    try { process.kill(-remoteChild.pid, 'SIGKILL'); }
    catch { try { remoteChild.kill('SIGKILL'); } catch { /* already gone */ } }
  }
  if (nonce) {
    try { execFileSync('ssh', ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=5', LAPTOP, `pkill -f ${nonce}`], {timeout: 10000, stdio: 'ignore'}); }
    catch { /* an unreachable laptop is not a failure of this run */ }
  }
}, RUN_LIMIT_MS);

// One pool drains whatever is queued: the units here, then any unit the laptop could not do (design D2, D3).
let next = 0;
const queue = [...localUnits];
async function drain() {
  await Promise.all(Array.from({length: Math.max(0, Math.min(workers, queue.length - next))}, async () => {
    while (next < queue.length && !runTimedOut) {
      const r = await runUnit(queue[next++]);
      results.push(r);
      printResult(r);
      progress();
    }
  }));
}

// The laptop's part starts first, so its sync and npm ci overlap this host's units (design D2). REMOTE_TEST_FORCE=1
// keeps remote-test from treating a small suite as a reason to run here instead.
let remoteDone = null;
if (offload && remoteUnits.length) {
  nonce = randomBytes(8).toString('hex');
  // The child's own limit is what is left of this run, so an orphan cannot outlive the parent even if the pkill below
  // never lands (design D3). It is never rounded up.
  const remaining = Math.max(1, Math.round((RUN_LIMIT_MS - (Date.now() - limitStartedAt)) / 1000));
  // A git bundle of this checkout's HEAD, so the laptop's copy has a repository (design D6). A checkout that cannot
  // write one still offloads; the units that need git then fall back through the laptop-only rerun.
  let bundleArgs = [];
  try {
    const branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], {cwd: REPO, encoding: 'utf8'}).trim();
    const head = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: REPO, encoding: 'utf8'}).trim();
    // The bundle is 60 MB and remote-test copies it whole, so it is written and sent only when the laptop's copy is not
    // already at this commit (design D6). One cheap ssh asks; a copy that cannot answer gets the bundle.
    let remoteHead = '';
    try {
      remoteHead = execFileSync('ssh', ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=5', LAPTOP,
        `git -C ~/work/${basename(REPO)} rev-parse HEAD 2>/dev/null`], {timeout: 10000, encoding: 'utf8'}).trim();
    } catch { /* no answer: send the bundle */ }
    if (remoteHead === head) {
      bundleArgs = [`--offload-branch=${branch}`];
    } else {
      // The branch's head, and `main` when this checkout has one: a group may compare a file with main's copy.
      const refs = [`refs/heads/${branch}`];
      try { execFileSync('git', ['rev-parse', '--verify', '--quiet', 'refs/heads/main'], {cwd: REPO, stdio: 'ignore'}); refs.push('refs/heads/main'); } catch { /* no main here */ }
      mkdirSync(OFFLOAD_BUNDLE_DIR, {recursive: true});
      execFileSync('git', ['bundle', 'create', OFFLOAD_BUNDLE, ...refs], {cwd: REPO, stdio: 'ignore'});
      bundleArgs = [`--offload-bundle=${relative(REPO, OFFLOAD_BUNDLE)}`, `--offload-branch=${branch}`];
    }
  } catch (e) {
    notes.push(`note: the git bundle for the laptop's copy could not be written (${String(e.message).split('\n')[0]})`);
    try { rmSync(OFFLOAD_BUNDLE_DIR, {recursive: true, force: true}); } catch { /* nothing to delete */ }
  }
  const kid = spawn('remote-test',
    ['--cmd', 'node', SELF_REL, `--offload-child=${hostname()}`, `--offload-nonce=${nonce}`, `--offload-run-limit=${remaining}`, ...bundleArgs,
      '--jobs', '16', ...remoteUnits.map(u => u.key)],
    {cwd: REPO, env: {...process.env, REMOTE_TEST_FORCE: '1'}, detached: true, stdio: ['ignore', 'pipe', 'pipe']});
  remoteChild = kid;
  // remote-test's own output goes into this run's log, so a fallback's reason is visible there.
  kid.stdout.on('data', c => process.stderr.write(c));
  kid.stderr.on('data', c => process.stderr.write(c));
  remoteDone = new Promise(resolve => {
    const settle = (code, signal) => { laptopEndedAt = Date.now(); resolve({code, signal}); };
    kid.on('close', settle);
    kid.on('error', e => { process.stderr.write(`FAIL could not start remote-test: ${e.message}\n`); settle(null, 'spawn-error'); });
  });
}
await drain();
if (localUnits.length) hereEndedAt = Date.now();

// The laptop's part is read back from its own file, never from its output (design D2): remote-test's exit 0 or 1 and
// the file's nonce are the whole validity rule. Anything else is a fallback, including a stale file left there.
if (offload && remoteUnits.length) {
  const outcome = remoteDone ? await remoteDone : {code: null, signal: null};
  let reason = null, file = null;
  if (outcome.code !== 0 && outcome.code !== 1) {
    reason = outcome.code === 75 ? 'remote-test runs on this host, not the laptop' : `remote-test exited ${outcome.code ?? outcome.signal}`;
  } else {
    try { file = JSON.parse(readFileSync(OFFLOAD_FILE, 'utf8')); }
    catch { reason = `no readable check-all.json (remote-test exited ${outcome.code})`; }
  }
  if (!reason && (!file || file.nonce !== nonce)) reason = 'the result file is stale: its nonce is not this run\'s';
  try { rmSync(OFFLOAD_FILE, {force: true}); } catch { /* nothing to delete */ }
  // The bundle has done its work once the laptop's answer is back (design D6).
  try { rmSync(OFFLOAD_BUNDLE_DIR, {recursive: true, force: true}); } catch { /* nothing to delete */ }
  const rerun = [];
  if (reason) {
    notes.push(`note: offload fell back to this host (${reason})`);
    rerun.push(...remoteUnits);
  } else {
    const byKey = new Map((file.units ?? []).map(u => [u.key, u]));
    const finished = [];
    for (const u of remoteUnits) {
      const e = byKey.get(u.key);
      const lines = (e?.failLines ?? []).map(f => ({text: f.text, group: null, secs: null}));
      // The laptop returns its unit's own result line. It is matched here with the rule every local unit's line gets
      // (design D3): a group unit passes only when a returned line names that group. It prints with the unit's time.
      const m = typeof e?.resultLine === 'string' ? RESULT_LINE.exec(e.resultLine) : null;
      if (m) lines.push({text: e.resultLine, group: Number(m[2]), secs: e.secs ?? null});
      finished.push({unit: u, code: e ? e.code : 1, lines, secs: e ? e.secs : 0, host: 'laptop'});
    }
    for (const r of finished) printResult(r);
    // Only the laptop's passing units join the results: a unit it failed is decided by its rerun here (design D2).
    results.push(...finished.filter(unitOk));
    rerun.push(...finished.filter(r => !unitOk(r)).map(r => r.unit));
  }
  if (rerun.length && !runTimedOut) {
    queue.push(...rerun);
    await drain();
    hereEndedAt = Date.now();
    if (!reason) {
      for (const u of rerun) {
        const here = results.filter(r => r.unit === u);
        notes.push(`note: ${u.key} ${here.some(unitOk) ? 'failed on the laptop and passed here' : 'failed on the laptop and failed here too'}`);
      }
    }
  }
}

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
// The units each host did, then the slowest five, the total wall time, the core count and the load at the start (D3, D5).
if (offload) {
  const onLaptop = results.filter(r => r.host === 'laptop').length;
  out.push(`hosts: ${results.length - onLaptop} unit(s) here, ${onLaptop} on the laptop`);
  // When each part ended, from the run's start; the laptop's includes remote-test's sync and start-up (design D3).
  const ended = t => `${((t - t0) / 1000).toFixed(1)} s`;
  out.push(`parts: ${hereEndedAt ? `here ended at ${ended(hereEndedAt)}` : 'here had no units'}, `
    + `${laptopEndedAt ? `laptop ended at ${ended(laptopEndedAt)}` : 'no remote part ran'}`);
}
// The slowest five units, then the total wall time, the core count and the load average at the start (D5).
const slowest = [...results].sort((a, b) => b.secs - a.secs).slice(0, 5);
if (slowest.length) out.push(`slowest units: ${slowest.map(r => `${r.unit.key} ${r.secs.toFixed(1)} s`).join(', ')}`);
if (runTimedOut) {
  bad = Math.max(bad, 1);
  for (const u of units.filter(x => !results.some(r => r.unit === x))) out.push(`       FAIL ${u.key} did not run (the run timed out after ${Math.round(RUN_LIMIT_MS / 1000)} s)`);
  out.push(`FAIL the full-run timeout was reached: the run timed out after ${Math.round(RUN_LIMIT_MS / 1000)} s; the lock was released`);
}
// A unit over its budget but within its timeout is reported, and does not fail the run.
const over = results.filter(r => r.secs > unitBudget(r.unit.key)).sort((a, b) => b.secs - a.secs);
for (const r of over) out.push(`over budget: ${r.unit.key} took ${r.secs.toFixed(1)} s, budget ${unitBudget(r.unit.key)} s`);
if (!runTimedOut && LIMITS.run && (Date.now() - t0) / 1000 > LIMITS.run && !wanted.length && !changed) out.push(`over budget: the full run took ${((Date.now() - t0) / 1000).toFixed(1)} s, budget ${LIMITS.run} s`);
out.push(`total ${((Date.now() - t0) / 1000).toFixed(1)} s on ${cores} cores at load ${load.toFixed(2)}, ${bad ? `${bad} checker(s) failed` : 'no failures'}`);
// The offload's own lines: a fallback, a unit the laptop could not do, a stale list line (design D2). They never fail a run.
for (const n of notes) out.push(n);
// The limit check-execute gave up here is reported, never enforced: the note cannot fail the run (design D2).
const exUnit = results.find(r => r.unit.name === 'execute');
if (withOthers && exUnit) out.push(`note: execute took ${exUnit.secs.toFixed(1)} s in the parallel set (its 60 s limit is checked by "check-all execute" or a direct run)`);
console.log(out.join('\n'));
// `failed` counts units throughout, as it does while the run goes (design D3); `bad` counts checkers (the summary above).
const failedUnits = results.filter(r => !unitOk(r)).length
  + (runTimedOut ? units.filter(x => !results.some(r => r.unit === x)).length : 0);
// The remote half reports through this file, not its output (design D2): the parent's nonce, then one entry per unit
// with its own result-line verdict, so the parent applies the same rule to a unit from either host.
if (offloadChild) {
  const payload = {
    nonce: offloadNonce ?? null,
    host: hostname(),
    units: results.map(r => ({
      key: r.unit.key,
      group: r.unit.group,
      secs: Math.round(r.secs * 10) / 10,
      code: r.code,
      // The unit's own result line, verbatim: the parent matches it here with the same rule as its own units (D3).
      resultLine: r.lines.find(l => l.group !== null && l.group === r.unit.group)?.text ?? null,
      failLines: r.lines.filter(l => l.text.startsWith('FAIL')).map(l => ({text: l.text})),
    })),
  };
  try { mkdirSync(OFFLOAD_DIR, {recursive: true}); writeFileSync(OFFLOAD_FILE, `${JSON.stringify(payload, null, 2)}\n`); }
  catch { /* a file that cannot be written shows up as a fallback in the parent */ }
}
if (reporting) writeStatus({state: 'ended', endedAt: new Date().toISOString(), exitCode: bad ? 1 : 0, summary: out.join('\n'), finished: results.length, failed: failedUnits});
process.exit(bad ? 1 : 0);
