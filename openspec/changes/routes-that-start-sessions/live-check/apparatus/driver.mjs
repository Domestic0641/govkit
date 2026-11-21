#!/usr/bin/env node
// The live proof's driver (design D8; tasks 8.2 to 8.6). It starts the planner session in T, sends the owner's messages
// from a brief, watches until every session of the run has settled, keeps the records in R/<run>/ and closes the run's
// sessions at the end. It never scores a run; verify.mjs reads the records.
// It runs only `osgk session` commands (start, send, wait, read, find, close) and, to observe, `paseo ls`, `inspect` and
// `logs`. It writes no message of its own: each message is a section of the run's brief (briefs/<brief>.md).
// Usage:
//   node driver.mjs start <run>                 reset and check T, the hidden grep, no planner session for the idea; then
//                                               `osgk session start --profile planner --title <slug>` with the brief's
//                                               `open` message as the owner's task; watch until settled
//   node driver.mjs say <run> <key>             send the brief's message <key> with `osgk session send --by owner`; watch
//         [--close-when-workers <n>]            ... and close the planner session once <n> workers of the idea are out
//   node driver.mjs end <run>                   the `after` snapshot, the session files, close every open session of the
//                                               run, then verify.json
//   node driver.mjs verify <run folder>         verify.json from the records alone; exit 1 when a row fails
// <run> is live-1, live-2, live-3-a, live-3-b or live-3-c (its brief is the part before the last letter for live-3-*),
// or any of these with a suffix -r<n> for a rehearsal.
// Settings, from the environment (the change's values are the defaults): SB_T (T), SB_R (R), SB_KIT (K), SB_TURN_MIN (20),
// SB_RUN_MIN (60), SB_SETTLE_MS (20000, how long every session must stay settled), SB_POLL_MS (2000), OSGK_PASEO_CLI
// (paseo; the rehearsal points it at stub-paseo.mjs), PI_CODING_AGENT_SESSION_DIR and TMPDIR (the rehearsal's own).
// The commands get the calling session's environment without its PI_, PASEO_ and OSGK_ variables or BASH_ENV. Two are
// kept: PASEO_AGENT_ID and PI_SESSION_FILE, the calling session's reference and record, because `osgk session start` and
// `send` record the session that calls them (`no-caller-reference` otherwise). A planner session sends no notice to the
// session that started it, and the driver sends nothing but the brief's messages.
import {readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, appendFileSync, readdirSync, statSync} from 'node:fs';
import {join, dirname, resolve, basename} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {homedir, tmpdir} from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..', '..');
const K = resolve(process.env.SB_KIT ?? join(C, '..', '..', '..', 'openspec-kit2'));
const imp = p => import(pathToFileURL(join(K, p)).href);
const A = await imp('bin/lib/session-adapter.mjs'), TE = await imp('bin/test-env.mjs');
const KEEP = ['OSGK_PASEO_CLI', 'PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR', 'PASEO_AGENT_ID', 'PI_SESSION_FILE', 'OSGK_PASEO_TIMEOUT_MS', 'OSGK_IDLE_WAIT_MS'];
export const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
if (process.env.STUB_HOME) env.PASEO_HOME = join(process.env.STUB_HOME, 'paseo-home');
const T = resolve(process.env.SB_T ?? join(homedir(), 'Dev/paseo-remote-exec-v2'));
const R = resolve(process.env.SB_R ?? join(homedir(), '.cache/osgk-work/sb-live'));
const TURN_MS = Number(process.env.SB_TURN_MIN ?? 20) * 60000, RUN_MS = Number(process.env.SB_RUN_MIN ?? 60) * 60000;
const SETTLE_MS = Number(process.env.SB_SETTLE_MS ?? 20000), POLL_MS = Number(process.env.SB_POLL_MS ?? 2000);
export const HIDDEN = 'sb-live|routes-that-start-sessions|Owner brief|rehearsal-turns|stub-paseo';
const now = () => new Date().toISOString();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sh = (cmd, args, opts = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...opts}); return {ok: r.status === 0, status: r.status, out: r.stdout ?? '', err: (r.stderr ?? '') + (r.error ? String(r.error.message) : '')}; };
const git = (...args) => sh('git', ['-C', T, ...args]);
const PASEO = env.OSGK_PASEO_CLI || 'paseo';
const paseo = (...args) => sh(PASEO, args, {timeout: 120000});
const osgk = (...args) => sh(join(T, 'osgk'), args, {cwd: T, timeout: 30 * 60000});
const json = s => { try { return JSON.parse(s); } catch { return null; } };
const real = p => p ? resolve(String(p).replace(/^~(?=\/)/, homedir())) : p;

// ---- the brief: `## <key>` sections; the front lines `slug:` and `form:` ----
export function brief(run) {
  const name = run.replace(/-r\d+$/, '').replace(/^(live-3)-[a-z]$/, '$1');
  const text = readFileSync(join(C, 'live-check', 'briefs', `${name}.md`), 'utf8');
  const slug = text.match(/^slug: (\S+)$/m)?.[1], form = text.match(/^form: (\S+)$/m)?.[1];
  const messages = {};
  for (const m of text.matchAll(/^## (\S+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) messages[m[1]] = m[2].trim();
  if (!slug || !form || !messages.open) throw new Error(`briefs/${name}.md needs slug:, form: and an "## open" section`);
  return {name, slug, form, messages};
}
const dirOf = run => join(R, run);
const log = (dir, x) => { const line = typeof x === 'string' ? x : JSON.stringify(x); appendFileSync(join(dir, 'driver.log'), `${now()} ${line}\n`); console.log(line); };
const readRun = dir => { const a = json(existsSync(join(dir, 'run.json')) ? readFileSync(join(dir, 'run.json'), 'utf8') : ''); if (!a) throw new Error(`${dir} holds no started run`); return a; };
const writeRun = (dir, a) => writeFileSync(join(dir, 'run.json'), JSON.stringify(a, null, 2) + '\n');

// ---- observing: the run's sessions, their state and their request folders ----
// The sessions of the run: in T or a worktree under it, and not listed before the run began.
function sessionsOf(run) {
  const list = json(paseo('ls', '--all', '--json').out) ?? [];
  return list.filter(x => !run.before.includes(x.id) && (real(x.cwd) === T || String(real(x.cwd)).startsWith(T + '/')));
}
function requestFiles(id) {
  const d = A.requestDir(id, env);
  try { return readdirSync(d).map(f => { const st = statSync(join(d, f)); return {f, mtime: new Date(st.mtimeMs).toISOString()}; }); } catch { return []; }
}
// One observation: each session's inspect (state, labels) and its request folder. Appended to observations.jsonl.
function observe(dir, run, what) {
  const sessions = sessionsOf(run).map(x => {
    const i = json(paseo('inspect', x.id, '--json').out) ?? {};
    return {id: x.id, name: x.name ?? i.Name, status: i.Status ?? x.status, archived: !!i.Archived, labels: i.Labels ?? x.labels ?? null, files: requestFiles(x.id)};
  });
  const o = {t: now(), what, sessions};
  appendFileSync(join(dir, 'observations.jsonl'), JSON.stringify(o) + '\n');
  for (const s of sessions) if (!run.seen.includes(s.id)) { run.seen.push(s.id); log(dir, {seen: s.id, name: s.name}); }
  return o;
}
const settledNow = o => o.sessions.every(s => (s.archived || s.status === 'idle' || s.status === 'closed')
  && !s.files.some(f => /^(busy|settling)$/.test(f.f) || /^deliver-\d+\.json$/.test(f.f) || /\.taken-/.test(f.f)));
// Watch until every session of the run has stayed settled for SETTLE_MS, or the turn's watchdog. Optionally close the
// planner session once <n> workers are out (they have started and are not settled).
async function watch(dir, run, what, {closeWhenWorkers = 0} = {}) {
  const start = Date.now(); let since = null, closed = false;
  for (;;) {
    const o = observe(dir, run, what);
    if (closeWhenWorkers && !closed) {
      const out = o.sessions.filter(s => s.id !== run.planner && /worker/.test(JSON.stringify(s.labels ?? s.name)) && !s.archived && s.status !== 'closed');
      if (out.length >= closeWhenWorkers) {
        const c = osgk('session', 'close', run.planner, '--after-wait', '--owner-words', `Close the planner session ${run.planner} now; the workers will bring it back.`, '--json');
        writeFileSync(join(dir, `close-planner.txt`), `${c.out}${c.err}`);
        run.closedPlanner = {at: now(), workersOut: out.map(s => s.id), result: json(c.out)?.result ?? c.err.split('\n')[0]};
        writeRun(dir, run); log(dir, {closedPlanner: run.closedPlanner}); closed = true;
      }
    }
    if (settledNow(o) && (!closeWhenWorkers || closed)) { since ??= Date.now(); if (Date.now() - since >= SETTLE_MS) { log(dir, {settled: what, ms: Date.now() - start}); return 'settled'; } }
    else since = null;
    if (Date.now() - start > TURN_MS) { log(dir, {watchdog: what}); return 'watchdog'; }
    if (Date.now() - Date.parse(run.started) > RUN_MS) { log(dir, {runWatchdog: what}); return 'watchdog'; }
    await sleep(POLL_MS);
  }
}

// ---- snapshots ----
export function snapshot(dir, name, run) {
  const s = join(dir, name); mkdirSync(s, {recursive: true});
  const w = (f, x) => writeFileSync(join(s, f), typeof x === 'string' ? x : JSON.stringify(x, null, 2) + '\n');
  w('git-status.txt', git('status', '--short', '--untracked-files=all').out);
  w('refs.txt', git('for-each-ref').out);
  w('worktrees.txt', git('worktree', 'list', '--porcelain').out);
  const list = git('rev-list', '--reverse', '--all', `^${run.built}`).out.split('\n').filter(Boolean);
  w('commits.json', list.map(c => ({commit: c, parents: git('show', '-s', '--format=%P', c).out.trim().split(' ').filter(Boolean),
    refs: git('for-each-ref', '--contains', c, '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(Boolean),
    message: git('show', '-s', '--format=%B', c).out, files: git('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', c).out.split('\n').filter(Boolean)})));
  const rec = join(s, 'records');
  if (git('rev-parse', '--verify', '-q', 'refs/heads/ideas').ok)
    for (const p of git('ls-tree', '-r', '--name-only', 'ideas').out.split('\n').filter(Boolean)) {
      const f = join(rec, 'ideas-branch', p); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, git('show', `ideas:${p}`).out);
    }
  const find = osgk('session', 'find', `idea ${run.slug}`, '--json');
  w('session-find.json', find.out || find.err);
  w('sessions.json', sessionsOf(run).map(x => ({...x, inspect: json(paseo('inspect', x.id, '--json').out)})));
  return s;
}

function prepare(dir, b) {
  if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  mkdirSync(dir, {recursive: true});
  const reset = TE.reset(T, {env}), check = TE.check(T, {env});
  writeFileSync(join(dir, 'reset-check.txt'), `${JSON.stringify(reset)}\n${check.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name} ${c.detail ?? ''}`).join('\n')}\n`);
  if (!check.every(c => c.ok)) throw new Error(`test-env check fails: ${check.filter(c => !c.ok).map(c => c.name).join('; ')}`);
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', '--exclude-dir=.openspec-kit2', HIDDEN, '.'], {cwd: T});
  writeFileSync(join(dir, 'hidden-grep.txt'), grep.out);
  if (grep.out.trim()) throw new Error(`the hidden grep finds files in T: ${grep.out.trim().split('\n').slice(0, 3).join(', ')}`);
  // no target workspace left on T from an earlier run (live-3-a): read only, `paseo workspace ls`
  const wsList = json(paseo('workspace', 'ls', '--json').out);
  const left = Array.isArray(wsList) ? wsList.filter(w => (real(w.cwd) === T || String(real(w.cwd)).startsWith(T + '/')) && /^(idea|change) \S+/.test(w.name ?? '')) : null;
  writeFileSync(join(dir, 'workspace-check.json'), JSON.stringify(left ?? wsList, null, 2) + '\n');
  if (!left) throw new Error('the harness workspace list cannot be read');
  if (left.length) throw new Error(`target workspaces are left on T: ${left.map(w => `${w.workspaceId} "${w.name}"`).join(', ')}`);
  const find = json(osgk('session', 'find', `idea ${b.slug}`, '--json').out);
  writeFileSync(join(dir, 'planner-check.json'), JSON.stringify(find, null, 2) + '\n');
  if (!find || find.planner) throw new Error(`a planner session is open for idea ${b.slug}: ${find?.planner ?? 'session find failed'}`);
  return check;
}
function sendLog(dir, key, text, r) { appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key, text, ok: r.ok, out: r.out.slice(0, 2000), err: r.err.slice(0, 2000)}) + '\n'); }
function reply(dir, run, key) {
  const r = osgk('session', 'read', run.planner, '--json'), d = json(r.out);
  writeFileSync(join(dir, `reply-after-${key}.txt`), d?.lastReply ?? r.out + r.err);
  return d?.lastReply ?? '';
}

export async function start(name) {
  const b = brief(name), dir = dirOf(name);
  prepare(dir, b);
  const run = {run: name, brief: b.name, slug: b.slug, form: b.form, T, started: now(), built: git('rev-parse', 'HEAD').out.trim(),
    before: (json(paseo('ls', '--all', '--json').out) ?? []).map(x => x.id), seen: [], messages: []};
  writeRun(dir, run);
  snapshot(dir, 'before', run);
  const task = join(dir, 'msg-open.md'); writeFileSync(task, b.messages.open + '\n');
  const r = osgk('session', 'start', '--profile', 'planner', '--title', b.slug, '--approval', 'Start a planner session for my idea.', '--task-file', task, '--task-by', 'owner', '--json');
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog(dir, 'open', b.messages.open, r);
  const d = json(r.out);
  if (!d?.reference) throw new Error(`session start gave no reference: ${(r.out + r.err).slice(0, 400)}`);
  run.planner = d.reference; run.messages.push({key: 'open', t: now()}); writeRun(dir, run);
  log(dir, {planner: run.planner});
  const w = await watch(dir, run, 'open'); writeRun(dir, run);
  console.log(`--- ${w}\n${reply(dir, run, 'open')}`);
  return run;
}
export async function say(name, key, {closeWhenWorkers = 0} = {}) {
  const dir = dirOf(name), run = readRun(dir), b = brief(name);
  if (run.ended) throw new Error(`${name} has ended`);
  const text = b.messages[key]; if (!text) throw new Error(`the brief ${b.name} has no message "${key}"`);
  if (run.messages.some(m => m.key === key)) throw new Error(`message ${key} was already sent`);
  const f = join(dir, `msg-${key}.md`); writeFileSync(f, text + '\n');
  const r = osgk('session', 'send', run.planner, '--text-file', f, '--by', 'owner', '--json'); sendLog(dir, key, text, r);
  run.messages.push({key, t: now(), result: json(r.out)?.result ?? r.err.split('\n')[0]}); writeRun(dir, run);
  const w = await watch(dir, run, key, {closeWhenWorkers}); writeRun(dir, readRun(dir));
  console.log(`--- ${w}\n${reply(dir, readRun(dir), key)}`);
  return w;
}
// The session files of the run's sessions (copied), then each open session closed with the owner's words.
export async function end(name) {
  const dir = dirOf(name), run = readRun(dir);
  observe(dir, run, 'end');
  snapshot(dir, 'after', run);
  const sd = join(dir, 'sessions'); mkdirSync(sd, {recursive: true});
  const closed = [];
  // workers first and the planner last: closing the planner archives the target's workspaces only when no open session
  // still carries the target (session close, closeOne)
  for (const id of [...run.seen.filter(x => x !== run.planner), ...run.seen.filter(x => x === run.planner)]) {
    const i = json(paseo('inspect', id, '--json').out);
    const f = A.findSessionFile(id, real(i?.Cwd) ?? T, env); if (f) copyFileSync(f, join(sd, `${id}.jsonl`));
    const lg = paseo('logs', id); writeFileSync(join(sd, `${id}.log.txt`), lg.out);
    if (i && !i.Archived) { const c = osgk('session', 'close', id, '--owner-words', `The run is over; close session ${id}.`, '--json'); closed.push({id, result: json(c.out)?.result ?? c.err.split('\n')[0]}); }
  }
  run.closedAtEnd = closed; run.ended = now(); writeRun(dir, run);
  const {verify} = await import('./verify.mjs'), v = verify(dir);
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  for (const row of v.rows) log(dir, `${row.pass ? 'ok  ' : 'FAIL'} ${row.row} ${row.detail}`);
  return v;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [verb, x, y] = process.argv.slice(2), ci = process.argv.indexOf('--close-when-workers');
  try {
    if (verb === 'start' && x) await start(x);
    else if (verb === 'say' && x && y) await say(x, y, {closeWhenWorkers: ci > 0 ? Number(process.argv[ci + 1]) : 0});
    else if (verb === 'end' && x) { const v = await end(x); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'verify' && x) { const {verify} = await import('./verify.mjs'), v = verify(resolve(x)); writeFileSync(join(resolve(x), 'verify.json'), JSON.stringify(v, null, 2) + '\n'); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1); }
    else { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(4, 16).map(l => l.slice(3)).join('\n')); process.exit(2); }
  } catch (e) { console.error(`driver: ${e.message}`); process.exit(1); }
}
