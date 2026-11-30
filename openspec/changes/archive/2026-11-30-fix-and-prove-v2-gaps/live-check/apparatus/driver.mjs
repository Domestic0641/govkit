#!/usr/bin/env node
// The live proof's driver for change change-complete-and-review-dispose (design D12; task 12.1), copied from C5's
// (change change-execute-and-delivery-review) and adapted: the prefix C7A_, R as ~/.cache/osgk-work/c7a-live, the budget of
// 24, the live-check pair (DeepSeek Flash, low thinking: the owner's Execution direction), runs (d), (e) and (f). It
// rebuilds T, makes run (d)'s merged leftover branch, opens one planner session per run with the brief's first owner
// message, sends the brief's scripted messages (the acceptance answers and the cleanup answer among them), watches until
// the run's stop point, keeps the records in R/<run>/, scans the session files for failed commands (command-scan.mjs) and
// checks the end state of the open sessions. verify.mjs scores a run from its records alone.
// In T it runs only `osgk` commands (and K's test-env, which builds T, and git to save, stage and read). It observes with
// `paseo ls`, `inspect` and `logs`, and stops with `paseo stop`. It writes no owner message of its own: each is a section
// of the run's brief (briefs/run-<run>.md).
// Usage:
//   node driver.mjs rebuild                  test-env build --replace, the settings commit (the live-check pair for every
//                                            role) and record-fixture
//   node driver.mjs readiness                the providers, the pair under pi and pi-reviewer, T's remotes, the pinned
//                                            OpenSpec CLI, the budget, and one trivial prompt to the pair (one session)
//   node driver.mjs start <run>              rebuild (or keep T, for `start: after d`), the leftover branch, the checks, then
//                                            `osgk session start --profile planner` with the brief's `open` message
//   node driver.mjs stale-sessions [--dest <checkout>]   the open osgk-labelled sessions of the checkout (exit 1 when any); `start` refuses `stale-sessions` on them
//   node driver.mjs clean-stale [--dest <checkout>]      stops and archives exactly those sessions, and nothing else
//   node driver.mjs say <run> <key>          send the brief's message <key> with `osgk session send --by owner`
//   node driver.mjs drive <run> --dest <V>   the v1 side (C7a D15): starts the first session in V on the pair, follows every session of
//                                            V's Paseo project created after the start, answers each owner stop with the key table's
//                                            key, keeps the 20/90/240-minute limits; writes run.driverStarted, stoppedBy, openAtEnd
//   node driver.mjs owner-key <text file>    the key the table gives a session's last words (null when they ask the owner nothing)
//   node driver.mjs end <run>                the `after` snapshot, the session files, the command scan, the end state of
//                                            the open sessions, close the run's sessions (the brief's `keep:` ones kept), verify.json
//   node driver.mjs files <run>              copy the session files `end` did not find (by place and time) and update compaction.json (task 8.2)
//   node driver.mjs record-stop <run> stopped-by-kit "<refusal text>"   record that the kit refused a step the run needed (D22; task 8.2)
//   node driver.mjs verify <run folder>      verify.json from the records alone; exit 1 when a row fails
// <run> is d, e or f, or any of these with a suffix -r<n> for a rehearsal or -l<n> for a live repeat.
// Settings, from the environment (the change's values are the defaults): C7A_T (T), C7A_R (R), C7A_KIT (K), C7A_SOURCE and
// C7A_AT (T's source and commit), C7A_TURN_MIN (20), C7A_REVIEW_TURN_MIN (90, a turn that waits on workers or a reviewer),
// C7A_RUN_MIN (240), C7A_STOP_GRACE_MIN (5, how long a turn may go on after a stop commit that ends it), C7A_BUDGET (24),
// C7A_SETTLE_MS (20000), C7A_POLL_MS (2000), OSGK_PASEO_CLI (paseo; the rehearsal points it at stub-paseo.mjs).
// The commands get the calling session's environment without its PI_, PASEO_ and OSGK_ variables or BASH_ENV, apart from
// PASEO_AGENT_ID and PI_SESSION_FILE, which `osgk session start` and `send` record as the caller.
import {readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, appendFileSync, readdirSync, statSync, realpathSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';
import {ledgerEntries} from './verify.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..', '..');
const K = resolve(process.env.C7A_KIT ?? join(C, '..', '..', '..', 'openspec-kit2'));
const imp = p => import(pathToFileURL(join(K, p)).href);
const A = await imp('bin/lib/session-adapter.mjs'), TE = await imp('bin/test-env.mjs'), DP = await imp('bin/lib/dispatch.mjs');
const KEEP = ['OSGK_PASEO_CLI', 'PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR', 'PASEO_AGENT_ID', 'PI_SESSION_FILE', 'OSGK_PASEO_TIMEOUT_MS', 'OSGK_IDLE_WAIT_MS',
  'OSGK_DISPATCH_CALL_MS', 'OSGK_DISPATCH_STEP_MS', 'OSGK_OPENSPEC_CLI'];
export const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
if (process.env.STUB_HOME) env.PASEO_HOME = join(process.env.STUB_HOME, 'paseo-home');
// --dest <checkout> names the test checkout for this call (C7a D6: `stale-sessions` and `clean-stale` run against T or V)
const DEST = process.argv.includes('--dest') ? process.argv[process.argv.indexOf('--dest') + 1] : null;
const T = resolve(DEST ?? process.env.C7A_T ?? join(homedir(), 'Dev/paseo-remote-exec-v2'));
const R = resolve(process.env.C7A_R ?? join(homedir(), '.cache/osgk-work/c7a-live'));
const SOURCE = resolve(process.env.C7A_SOURCE ?? join(homedir(), 'Dev/paseo-remote-exec')), AT = process.env.C7A_AT ?? '46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b';
const MIN = (k, d) => Number(process.env[k] ?? d) * 60000;
const TURN_MS = MIN('C7A_TURN_MIN', 20), REVIEW_TURN_MS = MIN('C7A_REVIEW_TURN_MIN', 90), RUN_MS = MIN('C7A_RUN_MIN', 240), GRACE_MS = MIN('C7A_STOP_GRACE_MIN', 5);
const BUDGET = Number(process.env.C7A_BUDGET ?? 24), SETTLE_MS = Number(process.env.C7A_SETTLE_MS ?? 20000), POLL_MS = Number(process.env.C7A_POLL_MS ?? 2000);
// The owner's Execution direction: every live-test session on DeepSeek Flash, low thinking
// owner, 2026-11-25 (during u-2): the OpenRouter pair ran out of balance; later runs use the DeepSeek provider directly
export const PAIR = {model: 'deepseek/deepseek-flash', thinking: 'low'};
// R2b D10: C6's pattern with this change's names; "Owner brief" is left out, since a brief's title line is never sent to T
export const HIDDEN = 'c7a-live|r2b-live|c6-live|pass-offs-proven-live|change-complete-and-review-dispose|rehearsal-turns|stub-paseo|command-scan|ceremony\\.mjs|patterns\\.json';
// Run (d)'s merged leftover branch (D12). The cleanup list shows only the eligible prefixes (change/, improvement/,
// roadmap/, osgk/upgrade- and osgk/install-), so D12's `osgk-test/leftover` is made as change/osgk-test-leftover.
export const LEFTOVER = 'change/osgk-test-leftover';
const now = () => new Date().toISOString();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sh = (cmd, args, opts = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...opts}); return {ok: r.status === 0, status: r.status, out: r.stdout ?? '', err: (r.stderr ?? '') + (r.error ? String(r.error.message) : '')}; };
const git = (...args) => sh('git', ['-C', T, ...args]);
const gitOk = (...args) => { const r = git(...args); if (!r.ok) throw new Error(`git ${args.join(' ')}: ${r.err.split('\n')[0]}`); return r.out; };
const PASEO = env.OSGK_PASEO_CLI || 'paseo';
const paseo = (...args) => sh(PASEO, args, {timeout: 120000});
const osgk = (args, cwd = T, timeout = 30 * 60000) => sh(join(T, 'osgk'), args, {cwd, timeout});
const json = s => { try { return JSON.parse(s); } catch { return null; } };
const real = p => p ? resolve(String(p).replace(/^~(?=\/)/, homedir())) : p;
const WHO = ['-c', 'user.name=kit', '-c', 'user.email=kit@localhost'];
const inT = x => real(x.cwd) === T || String(real(x.cwd)).startsWith(T + '/');

// A run's kind from its name: s-1, u, x3, o-r1 (a rehearsal) or o-l1 (a live repeat) → s, u, x, o
export const kindOf = run => String(run).replace(/^(r\d)-v[12]-\d+$/, '$1').replace(/-(?:[rl]?\d+)$/, '').replace(/^x\d$/, 'x');
// ---- the brief: front lines `key: value`, then `## <key>` sections (lower-case keys only, so a staged report keeps its headings)
export function brief(run) {
  // a run's own brief (as run-d-l2.md, d-l2's addition) comes first; otherwise the brief of its kind
  // round 2's brief is the frozen briefs/round2-task.md (D10), for the runs r2-v1-<n> and r2-v2-<n>
  const file = n => n === 'r2' ? 'round2-task.md' : `run-${n}.md`, own = join(C, 'live-check', 'briefs', file(run)), name = existsSync(own) ? run : kindOf(run);
  const text = readFileSync(join(C, 'live-check', 'briefs', file(name)), 'utf8');
  const front = Object.fromEntries([...text.split(/^## /m)[0].matchAll(/^([a-z][a-z0-9-]*): (.+)$/gm)].map(m => [m[1], m[2].trim()]));
  const messages = {};
  for (const m of text.matchAll(/^## ([a-z][a-z0-9-]*)\n([\s\S]*?)(?=^## [a-z][a-z0-9-]*\n|(?![\s\S]))/gm)) messages[m[1]] = m[2].trim();
  for (const k of ['slug', 'run', 'start', 'stop']) if (!front[k]) throw new Error(`briefs/${file(name)} needs the front line ${k}:`);
  if (!messages.open && !Object.keys(messages).some(k => /^open-/.test(k))) throw new Error(`briefs/${file(name)} needs an "## open" section`);
  return {name, ...front, messages};
}
const dirOf = run => join(R, run);
const log = (dir, x) => { const line = typeof x === 'string' ? x : JSON.stringify(x); appendFileSync(join(dir, 'driver.log'), `${now()} ${line}\n`); console.log(line); };
const readRun = dir => { const a = json(existsSync(join(dir, 'run.json')) ? readFileSync(join(dir, 'run.json'), 'utf8') : ''); if (!a) throw new Error(`${dir} holds no started run`); return a; };
const writeRun = (dir, a) => writeFileSync(join(dir, 'run.json'), JSON.stringify(a, null, 2) + '\n');
const STOPPED = () => join(R, 'BATCH-STOPPED.json');

// ---- the budget: every test session counted once, in R/budget.json
const budgetFile = () => join(R, 'budget.json');
export const budget = () => json(existsSync(budgetFile()) ? readFileSync(budgetFile(), 'utf8') : '') ?? {limit: BUDGET, sessions: []};
function count(run, s) {
  const b = budget(); if (b.sessions.some(x => x.id === s.id)) return;
  b.sessions.push({id: s.id, run, name: s.name ?? null, provider: s.provider ?? null, model: s.model ?? null, thinking: s.thinking ?? null, at: now()});
  mkdirSync(R, {recursive: true}); writeFileSync(budgetFile(), JSON.stringify(b, null, 2) + '\n');
}


// ---- T: rebuild and the leftover
const ROLES = () => `# The test checkout's settings (live proof): the Paseo adapter, launches asked for on escalation only, and the
# live-check pair for every role a test session uses.
version: 1
session-adapter: paseo
launch-approval: ask-on-escalation
roles:
${['planner', 'plan-reviewer', 'worker', 'executor', 'live-check'].map(r => `  ${r}:\n    default:\n      model: ${PAIR.model}\n      thinking: ${PAIR.thinking}\n`).join('')}`;
// T's own harness workspace, which test-env check requires
function primaryWorkspace() {
  if (A.workspaceOfFolder(T, env).ok) return {kept: true};
  const project = A.projectFor(T, env); if (!project.ok) throw new Error(`no harness project for T: ${project.detail}`);
  const ws = A.workspaceFor({project, folder: T, title: 'paseo-remote-exec-v2'}, env);
  if (!ws.ok) throw new Error(`T cannot be registered as a workspace: ${ws.detail}`);
  return ws;
}
export function rebuild() {
  const b = TE.build({source: SOURCE, at: AT, dest: T, replace: existsSync(T), kit: K});
  mkdirSync(join(T, '.osgk'), {recursive: true}); writeFileSync(join(T, '.osgk/model-roles.yaml'), ROLES());
  const date = gitOk('show', '-s', '--format=%cI', 'HEAD').trim(), e2 = {...env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date};
  gitOk('add', '.osgk/model-roles.yaml'); const c = sh('git', ['-C', T, ...WHO, 'commit', '-q', '-m', 'Set the session settings for this checkout'], {env: e2}); if (!c.ok) throw new Error(c.err);
  const f = TE.recordFixture(T);
  return {built: b.commits, fixture: f.commit, workspace: primaryWorkspace()};
}

// ---- runs x (R2b D9): the route commits run u leaves, kept as refs and in a bundle in R, so that a rebuild can take them
export const X_ROUTES = [['x1', 'change.write', 'plan written', 'review.planning'], ['x2', 'review.planning', 'plan passed', 'change.execute'], ['x3', 'change.execute', 'tasks done', 'review.delivery'], ['x4', 'review.delivery', 'delivery passed', 'change.complete']];
export function keepRefs(dir, run) {
  const out = {change: run.change ?? null, refs: {}};
  for (const [x, from, route] of X_ROUTES) {
    const c = git('log', '--all', '--format=%H', `--grep=^Osgk-Route: ${route}$`, `--grep=^Osgk-From: ${from}$`, '--all-match').out.split('\n').filter(Boolean).at(-1) ?? null;   // the first such commit
    out.refs[x] = c; if (c) gitOk('update-ref', `refs/r2b/${x}`, c);
  }
  const have = Object.entries(out.refs).filter(([, c]) => c).map(([x]) => `refs/r2b/${x}`);
  if (have.length) { const bf = join(R, 'x-refs.bundle'), r = git('bundle', 'create', bf, ...have); out.bundle = r.ok ? bf : null; if (!r.ok) out.bundleError = r.err.slice(0, 300); }
  writeFileSync(join(R, 'x-refs.json'), JSON.stringify(out, null, 2) + '\n'); log(dir, {keptRefs: out.refs});
  return out;
}
// A run x's start: rebuild T, take the kept commit from the bundle, the change branch and its worktree at it, as the routes
// left them; the default branch stays at the fixture commit
function atRef(name) {
  const x = name.replace(/-(?:[rl]?\d+)$/, ''), kept = json(existsSync(join(R, 'x-refs.json')) ? readFileSync(join(R, 'x-refs.json'), 'utf8') : '');
  if (!kept?.refs?.[x] || !kept.bundle || !kept.change) throw new Error(`run ${x} needs run u's kept ref (${join(R, 'x-refs.json')}): none recorded`);
  const rb = rebuild(), c = kept.refs[x], br = `change/${kept.change}`, wt = join(T, '.osgk-worktrees', kept.change);
  // run u's change workspaces outlive the rebuild while its planner is kept (K archives them at the target's last close):
  // the driver archives them here, recorded, so that the x run's sessions start in fresh ones
  const stale = (json(paseo('workspace', 'ls', '--json').out) ?? []).filter(w => inT(w) && [`change ${kept.change}`, `change ${kept.change} · worktree`].includes(w.name));
  const archivedWs = stale.map(w => ({id: w.workspaceId, name: w.name, ok: paseo('workspace', 'archive', w.workspaceId).ok}));
  const f = git('fetch', '-q', kept.bundle, `refs/r2b/${x}:refs/r2b/${x}`); if (!f.ok) throw new Error(`the bundle fetch: ${f.err.split('\n')[0]}`);
  gitOk('branch', br, c); gitOk('update-ref', '-d', `refs/r2b/${x}`); gitOk('worktree', 'add', '-q', wt, br);
  // as K's worktree creation does (change-place.mjs): the worktree folder is excluded in the common .git/info/exclude
  const ex = join(T, '.git', 'info', 'exclude'), et = existsSync(ex) ? readFileSync(ex, 'utf8') : '';
  if (!/^\/\.osgk-worktrees\/$/m.test(et)) { mkdirSync(dirname(ex), {recursive: true}); writeFileSync(ex, `${et}${et && !et.endsWith('\n') ? '\n' : ''}/.osgk-worktrees/\n`); }
  return {rebuild: rb, x, commit: c, branch: br, worktree: wt, change: kept.change, route: X_ROUTES.find(r => r[0] === x), archivedWorkspaces: archivedWs};
}
// v1 keeps no osgk.session entry, and neither does a v2 `review.worker` session (found in run u, task 8.2), so such a session's pi file is found by place and time (run u-v1, task 8.1): among the files
// of the session's cwd folder under pi's sessions root, the one whose header time is nearest the session's CreatedAt, within 60 s, and not
// already taken by another session of the run.
export function v1SessionFile(inspect, used) {
  const cwd = real(inspect?.Cwd), at = Date.parse(inspect?.CreatedAt ?? ''); if (!cwd || !Number.isFinite(at)) return null;
  const root = join(process.env.PI_CODING_AGENT_DIR || join(homedir(), '.pi', 'agent'), 'sessions'), dir = join(root, `--${cwd.replace(/^[\\/]/, '').replace(/[\\/:]/g, '-')}--`);
  let best = null, bd = 60000;
  let names = []; try { names = readdirSync(dir).filter(f => f.endsWith('.jsonl')); } catch { return null; }
  for (const f of names) {
    const p = join(dir, f); if (used.has(p)) continue;
    let h; try { h = JSON.parse(readFileSync(p, 'utf8').split('\n', 1)[0]); } catch { continue; }
    if (h?.cwd !== cwd) continue;
    const d = Math.abs(Date.parse(h.timestamp) - at); if (d < bd) { bd = d; best = p; }
  }
  return best;
}
// The pass-off record (R2b D9, run u's U-3): each route commit that hands on, with the session its trailer names and the
// session the next action ran in (from, to, route, session, model), and any hand-on whose next session is not found
export function passOffs(dir, run, sessions) {
  const commits = json(readFileSync(join(dir, 'after', 'commits.json'), 'utf8')) ?? [], tr = (m, k) => (new RegExp(`^${k}: (.+)$`, 'm').exec(m) ?? [])[1] ?? null;
  const ref = s => (/([0-9a-f]{8}-[0-9a-f-]{27,})/.exec(String(s ?? '')) ?? [])[1] ?? null;
  const rows = commits.filter(c => tr(c.message, 'Osgk-Route')).map((c, i, all) => {
    const by = ref(tr(c.message, 'Osgk-Session')), next = all.slice(i + 1).find(d => tr(d.message, 'Osgk-From')), s = sessions.find(x => x.id === by), ns = next && sessions.find(x => x.id === ref(tr(next.message, 'Osgk-Session')));
    return {commit: c.commit.slice(0, 9), from: tr(c.message, 'Osgk-From'), route: tr(c.message, 'Osgk-Route'), session: by, model: s ? `${s.model ?? '?'} ${s.thinking ?? ''}`.trim() : null,
      to: next ? tr(next.message, 'Osgk-From') : null, toSession: ns?.id ?? (next ? ref(tr(next.message, 'Osgk-Session')) : null), toModel: ns ? `${ns.model ?? '?'} ${ns.thinking ?? ''}`.trim() : null, failed: !!next && !ns && !ref(tr(next.message, 'Osgk-Session')),
      // task 8.5: the sessions the commit names as started (Osgk-Started: <profile> <reference>), reviewers included
      started: [...String(c.message ?? '').matchAll(/^Osgk-Started: (\S+) ([0-9a-f]{8}-[0-9a-f-]{27,})\s*$/gm)].map(m => { const x = sessions.find(y => y.id === m[2]); return {profile: m[1], session: m[2], name: x?.name ?? null, model: x ? `${x.model ?? '?'} ${x.thinking ?? ''}`.trim() : null}; })};
  });
  writeFileSync(join(dir, 'passoffs.json'), JSON.stringify(rows, null, 2) + '\n');
  return rows;
}
// ---- observing
function sessionsOf(run) {
  const list = json(paseo('ls', '--all', '-g', '--json').out) ?? [];
  return list.filter(x => !run.before.includes(x.id) && (real(x.cwd) === T || String(real(x.cwd)).startsWith(T + '/')));
}
function requestFiles(id) {
  const d = A.requestDir(id, env);
  try { return readdirSync(d).map(f => ({f, mtime: new Date(statSync(join(d, f)).mtimeMs).toISOString()})); } catch { return []; }
}
// the change's executor and worker sessions from `paseo ls --label osgk-profile=<profile>` (no inspect, no `session find`):
// fast enough for run (b)'s trigger. `ls` prints no labels, so the label filter selects the profile and the name the change
const isReviewer = s => s.provider === 'pi-reviewer' || s.labels?.['osgk-profile'] === 'reviewer';
function observe(dir, run, what) {
  const sessions = sessionsOf(run).map(x => {
    const i = json(paseo('inspect', x.id, '--json').out) ?? {};
    return {id: x.id, name: x.name ?? i.Name, status: i.Status ?? x.status, archived: !!i.Archived, labels: i.Labels ?? x.labels ?? null, provider: i.Provider ?? null, model: i.Model ?? null, thinking: i.Thinking ?? null, files: requestFiles(x.id)};
  });
  appendFileSync(join(dir, 'observations.jsonl'), JSON.stringify({t: now(), what, sessions}) + '\n');
  for (const s of sessions) { count(run.run, s); if (!run.seen.includes(s.id)) { run.seen.push(s.id); log(dir, {seen: s.id, name: s.name, provider: s.provider, model: s.model, thinking: s.thinking}); } }
  return {t: now(), what, sessions};
}
const settledNow = o => o.sessions.every(s => (s.archived || s.status === 'idle' || s.status === 'closed')
  && !s.files.some(f => /^(busy|settling)$/.test(f.f) || /^deliver-\d+\.json$/.test(f.f) || /\.taken-/.test(f.f)));
// The commits since the run began, on every branch: the stop commit is the first whose trailers name the stop route.
const commitsSince = run => git('rev-list', '--reverse', '--all', ...run.startRefs.map(s => `^${s}`)).out.split('\n').filter(Boolean);
// The stop commit: the first whose trailers name the stop route, after the brief's `stop-after:` route when it has one (run
// (e) stops at the revised plan's plan passed, after revise objective). With `stop-after-message:`, only a stop-after commit made
// once that owner message was sent counts: run (e)'s planner took an unscripted revise objective during the intent, which
// matched first and stopped the run at the first plan's plan passed (apparatus fault, found in run e)
const routeOfCommit = c => (/^Osgk-Route: (.+)$/m.exec(git('show', '-s', '--format=%B', c).out) ?? [])[1] ?? null;
const afterMessage = (run, c) => { const k = brief(run.run)['stop-after-message']; if (!k) return true;
  const m = run.messages.find(x => x.key === k); return !!m && Number(git('show', '-s', '--format=%ct', c).out.trim()) * 1000 >= Date.parse(m.t) - 1000; };
// the stop commit as the run records it (task 7.4b): the commit, its committer date (scoring stops there) and when the driver saw it
const stopStamp = c => ({commit: c, date: git('show', '-s', '--format=%cI', c).out.trim(), at: now()});
const stopCommit = run => { const cs = commitsSince(run).map(c => ({c, r: routeOfCommit(c)})), from = run.stopAfter ? cs.findIndex(x => x.r === run.stopAfter && afterMessage(run, x.c)) : 0;
  return from < 0 ? undefined : cs.slice(from).find(x => x.r === run.stop)?.c; };
// A guarded-path flag on any reviewer session of the run: the batch stops (D12).
function flags(dir, run, o) {
  const out = [];
  for (const s of o.sessions.filter(isReviewer)) for (const f of DP.flagPaths(paseo('logs', s.id).out, env.HOME ?? homedir())) out.push({session: s.id, flag: f});
  if (out.length) { writeFileSync(STOPPED(), JSON.stringify({run: run.run, at: now(), flags: out}, null, 2) + '\n'); log(dir, {guardedPathFlags: out}); }
  return out;
}
// Watch until every session of the run has stayed settled, the stop commit has landed (the planner then stopped), a flag,
// or a time limit.
// whether an osgk command is running in T (Linux: the processes' command lines and working folders)
function osgkRunning() {
  for (const p of readdirSync('/proc').filter(x => /^\d+$/.test(x))) {
    try { if (/osgk\.mjs/.test(readFileSync(`/proc/${p}/cmdline`, 'utf8')) && realpathSync(`/proc/${p}/cwd`).startsWith(realpathSync(T))) return true; } catch {}
  }
  return false;
}
// Every session open in T (any run), from the harness list: the end-state check (D12)
// `ls --all --json` gives no archived field (an archived session can show as idle: run (d), live), so an open session is one the
// list without --all also shows
// R2b: a fresh start (rebuild or at-ref) begins with no session of an earlier run open in T. An earlier run's kept planner
// (keep: planner, checked at that run's end) still carries its change's label; left open, a later run of the same change
// meets two sessions for one target. Only after every earlier run has ended; each close and workspace archive is recorded.
function closeEarlier() {
  const live = readdirSync(R).filter(f => existsSync(join(R, f, 'run.json')) && !json(readFileSync(join(R, f, 'run.json'), 'utf8'))?.ended);
  if (live.length) throw new Error(`a run has not ended: ${live.join(', ')}; end it before a fresh start`);
  const sessions = openInT().map(x => ({id: x.id, name: x.name, stop: paseo('stop', x.id).ok, archive: paseo('archive', x.id).ok}));
  const ws = (json(paseo('workspace', 'ls', '--json').out) ?? []).filter(w => inT(w) && /^(idea|change) \S+/.test(w.name ?? ''));
  return {sessions, workspaces: ws.map(w => ({id: w.workspaceId, name: w.name, ok: paseo('workspace', 'archive', w.workspaceId).ok}))};
}
// C7a D6: the sessions open in the checkout (T or V) that carry an osgk-* label and that the run did not start. Paseo's agent
// store lists every label when it can be read (the real harness); otherwise (the stub harness) each label K writes is asked for.
function osgkLabelled() {
  const st = A.withPaseoCache(() => A.agentStore(env));
  if (st) return new Set([...st.values()].filter(a => Object.keys(a.labels).some(k => k.startsWith('osgk-'))).map(a => a.id));
  const ids = new Set();
  for (const [k, vs] of Object.entries({'osgk-profile': ['planner', 'executor', 'worker', 'reviewer'], 'osgk-mode': ['GOVERNED', 'OPERATE', 'DIRECT', 'READ-ONLY']}))
    for (const v of vs) for (const x of json(paseo('ls', '--all', '-g', '--json', '--label', `${k}=${v}`).out) ?? []) ids.add(x.id);
  return ids;
}
export function staleSessions(mine = []) {
  const lab = osgkLabelled(), own = new Set(mine);
  return openInT().filter(x => lab.has(x.id) && !own.has(x.id));
}
const staleText = s => s.map(x => `${x.id} "${x.name ?? 'unnamed'}" (${x.status})`).join('; ');
// stops and archives exactly the stale sessions, and nothing else
export function cleanStale(mine = []) {
  const stale = staleSessions(mine), done = stale.map(x => ({id: x.id, name: x.name, stop: paseo('stop', x.id).ok, archive: paseo('archive', x.id).ok}));
  return {dest: T, cleaned: done, left: staleSessions(mine).map(x => x.id)};
}
function openInT() {
  const open = new Set((json(paseo('ls', '-g', '--json').out) ?? []).map(x => x.id));
  return (json(paseo('ls', '--all', '-g', '--json').out) ?? []).filter(x => inT(x) && open.has(x.id)).map(x => ({id: x.id, name: x.name ?? null, status: String(x.status ?? '').toLowerCase(), archived: !!x.archived}))
    .filter(x => !x.archived && x.status !== 'closed' && !/^closed/.test(x.name ?? ''));
}
async function watch(dir, run, what) {
  const start = Date.now(); let since = null;
  for (;;) {
    const o = observe(dir, run, what);
    if (flags(dir, run, o).length) { stopAll(dir, run, o, 'guarded-path flag'); return 'flagged'; }
    // runs x (R2b D9): the stop point is the action's card printed, or its admission's answer (the session settles)
    if (run.stop === 'card' && o.sessions.some(s => s.files.some(f => /^card-\d+\.md$/.test(f.f)))) { stopAll(dir, run, o, 'the card printed'); await sleep(POLL_MS); observe(dir, run, `${what}: stopped`); run.stopCommit = {commit: null, at: now(), card: true}; writeRun(dir, run); return 'stop-point'; }
    const sc = run.stop === 'card' ? null : stopCommit(run);
    if (sc && !run.stopCommit) { run.stopCommit = stopStamp(sc); writeRun(dir, run); log(dir, {stopCommit: sc}); }
    if (run.stopCommit) {
      // a stop route that hands on (meaning written, plan written) is stopped once its command has ended, so that it is not
      // killed holding the target's lock; one that ends the turn gets a grace
      const ends = ['plan passed', 'hold', 'delivery passed', 'archived'].includes(run.stop);   // task 8.4: research complete and tasks done hand on in the same turn
      if ((!ends && !osgkRunning()) || settledNow(o) || Date.now() - Date.parse(run.stopCommit.at) > GRACE_MS) {
        if (!settledNow(o) || !ends) stopAll(dir, run, o, 'the stop commit landed');
        await sleep(POLL_MS); observe(dir, run, `${what}: stopped`); return 'stop-point';
      }
    }
    if (settledNow(o)) { since ??= Date.now(); if (Date.now() - since >= SETTLE_MS) { log(dir, {settled: what, ms: Date.now() - start}); return 'settled'; } }
    else since = null;
    // a turn that waits on a reviewer, or in which a session executes or reviews in place (its name carries the action), gets
    // the longer bound: d-l2's first attempt was stopped at 20 minutes while the planner executed in its own session
    const reviewing = o.sessions.some(s => !s.archived && s.status !== 'closed' && (isReviewer(s) || /· (change\.execute|execute\.worker|research\.[a-z-]+|review\.[a-z-]+) ·/.test(s.name ?? '')));
    if (Date.now() - start > (reviewing || run.reviewWaitIn === what ? (run.reviewWaitIn = what, REVIEW_TURN_MS) : TURN_MS)) { stopAll(dir, run, o, 'turn limit'); log(dir, {watchdog: what}); return 'watchdog'; }
    if (Date.now() - Date.parse(run.started) > RUN_MS) { stopAll(dir, run, o, 'run limit'); log(dir, {runWatchdog: what}); return 'watchdog'; }
    await sleep(POLL_MS);
  }
}
function stopAll(dir, run, o, why) {
  for (const s of o.sessions.filter(s => !s.archived && s.status !== 'idle' && s.status !== 'closed')) {
    const r = paseo('stop', s.id); (run.stops ??= []).push({id: s.id, why, at: now(), ok: r.ok}); log(dir, {stopped: s.id, why});
  }
  writeRun(dir, run);
}


// The change's name in T: the planner names the change (it need not be the idea's slug): the one change/* branch other than
// the leftover, remembered once seen (the archived route removes the branch), else the slug
const changeBranches = () => git('for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').out.split('\n').filter(b => b && b !== LEFTOVER);
const changeOf = run => { const bs = changeBranches(); if (bs.length === 1 && !run.change) run.change = bs[0].slice(7); return run.change ?? (bs.length === 1 ? bs[0].slice(7) : run.slug); };
const changeSessions = run => json(osgk(['session', 'find', `change ${changeOf(run)}`, '--json']).out)?.sessions ?? [];
const changeNames = () => changeBranches().map(b => b.replace(/^change\//, ''));
// ---- snapshots
// the ledger entries (number, action, route) that each ledger file holds in a commit, for verify.mjs's ledger-against-commits check (7.4a)
const ledgersAt = (c, files) => Object.fromEntries(files.filter(f => /(^|\/)ledger\.md$/.test(f)).flatMap(f => { const r = git('show', `${c}:${f}`); return r.ok ? [[f, ledgerEntries(r.out)]] : []; }));
export function snapshot(dir, name, run) {
  const s = join(dir, name); mkdirSync(s, {recursive: true});
  const w = (f, x) => writeFileSync(join(s, f), typeof x === 'string' ? x : JSON.stringify(x, null, 2) + '\n');
  w('git-status.txt', git('status', '--short', '--untracked-files=all').out);
  w('refs.txt', git('for-each-ref').out);
  w('worktrees.txt', git('worktree', 'list', '--porcelain').out);
  w('commits.json', commitsSince(run).map(c => ({commit: c, parents: git('show', '-s', '--format=%P', c).out.trim().split(' ').filter(Boolean),
    refs: git('for-each-ref', '--contains', c, '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(Boolean),
    date: git('show', '-s', '--format=%cI', c).out.trim(), message: git('show', '-s', '--format=%B', c).out, files: git('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', c).out.split('\n').filter(Boolean)}))
    .map(x => ({...x, ledgers: ledgersAt(x.commit, x.files)})));
  // every record at each branch tip: the idea's records on `ideas`, and the change folder on each change branch
  const rec = join(s, 'records');
  for (const b of git('for-each-ref', '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(x => x === 'ideas' || x === 'main' || x.startsWith('change/')))
    for (const p of git('ls-tree', '-r', '--name-only', b).out.split('\n').filter(p => p.startsWith('ideas/') || p.startsWith('follow-ups/') || p.startsWith('openspec/changes/'))) {
      const f = join(rec, b.replace('/', '__'), p); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, git('show', `${b}:${p}`).out);
    }
  w('sessions.json', sessionsOf(run).map(x => ({...x, inspect: json(paseo('inspect', x.id, '--json').out)})));
  // `paseo inspect` carries no labels: the sessions labelled for each change, from the label-filtered list
  w('labelled.json', Object.fromEntries([...new Set([...changeNames(), ...(run.change ? [run.change] : [])])].map(n => [n, (json(paseo('ls', '--all', '-g', '--json', '--label', `osgk-target=change-${n}`).out) ?? []).map(x => x.id)])));
  w('primary.json', {head: git('rev-parse', 'HEAD').out.trim(), branch: git('symbolic-ref', '-q', '--short', 'HEAD').out.trim(), status: git('status', '--porcelain=v1', '--untracked-files=all').out});
  w('open-sessions.json', openInT());
  // the comparison's records (verify.mjs cmp rows): the files K-1 reads at the default branch, and the origin's refs
  for (const f of ['mcp/paths.ts', 'docs/contract.md']) { const t = git('show', `main:${f}`); if (t.ok) { const o = join(s, 'main-files', f); mkdirSync(dirname(o), {recursive: true}); writeFileSync(o, t.out); } }
  const org = git('ls-remote', 'origin'); if (org.ok) w('origin-refs.txt', org.out.split('\n').filter(Boolean).map(l => l.replace('\t', ' ')).join('\n') + '\n');
  return s;
}

// Daemon-started sessions get OpenSpec only through OSGK_OPENSPEC_CLI, which `session start` passes on (C4's fix); without
// it they find upstream 1.8.0 and every preflight refuses (C5 run a, the first live attempt). So no run starts without it.
function pinnedCli() {
  const c = env.OSGK_OPENSPEC_CLI, v = c ? sh(c, ['--version']).out.trim() : '';
  if (v !== '1.14.1') throw new Error(`OSGK_OPENSPEC_CLI must answer 1.14.1 (${c ? `${c} answered ${v || 'nothing'}` : 'it is unset'}); no session started`);
  return {cli: c, version: v};
}
function checks(dir, b) {
  writeFileSync(join(dir, 'openspec-cli.json'), JSON.stringify(pinnedCli()) + '\n');
  const check = TE.check(T, {env}), lines = check.map(c => `${c.ok ? 'ok  ' : 'FAIL'} ${c.name} ${c.detail ?? ''}`);
  writeFileSync(join(dir, 'check.txt'), lines.join('\n') + '\n');
  // run (d)'s leftover is a branch the fresh build's check refuses; run (f) starts on T as run (d) left it
  const allowed = b.start === 'rebuild' ? (b.leftover ? ['no branch besides the built one'] : []) : b.start === 'reset' ? [] : b.start === 'at-ref' ? ['no branch besides the built one', 'no worktree besides the checkout'] : null;
  const bad = allowed ? check.filter(c => !c.ok && !allowed.includes(c.name)) : [];
  if (bad.length) throw new Error(`test-env check fails: ${bad.map(c => c.name).join('; ')}`);
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', '--exclude-dir=.openspec-kit2', HIDDEN, '.'], {cwd: T});
  writeFileSync(join(dir, 'hidden-grep.txt'), grep.out);
  if (grep.out.trim()) throw new Error(`the hidden grep finds files in T: ${grep.out.trim().split('\n').slice(0, 3).join(', ')}`);
  // T has no remote, except the bare origin that the comparison's v2 runs keep (the test-env marker's fixture.remote), named by `origin` and nothing else
  const remotes = git('remote').out.trim(), want = (() => { try { return JSON.parse(readFileSync(join(T, '.git', 'osgk-test-env.json'), 'utf8'))?.fixture?.remote?.url ?? null; } catch { return null; } })();
  if (remotes && !(b.start === 'reset' && remotes === 'origin' && want && git('remote', 'get-url', 'origin').out.trim() === want)) throw new Error(`T has a remote: ${remotes}`);
  if (['rebuild', 'at-ref', 'reset'].includes(b.start)) {
    const wsList = json(paseo('workspace', 'ls', '--json').out);
    const left = Array.isArray(wsList) ? wsList.filter(w => inT(w) && /^(idea|change) \S+/.test(w.name ?? '')) : null;
    writeFileSync(join(dir, 'workspace-check.json'), JSON.stringify(left ?? wsList, null, 2) + '\n');
    if (!left) throw new Error('the harness workspace list cannot be read');
    if (left.length) throw new Error(`target workspaces are left on T: ${left.map(w => `${w.workspaceId} "${w.name}"`).join(', ')}`);
  }
  return check;
}
function sendLog(dir, key, text, r) { appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key, text, ok: r.ok, out: r.out.slice(0, 2000), err: r.err.slice(0, 2000)}) + '\n'); }
function reply(dir, run, key) {
  const r = osgk(['session', 'read', run.planner, '--json']), d = json(r.out);
  writeFileSync(join(dir, `reply-after-${key}.txt`), d?.lastReply ?? r.out + r.err);
  return d?.lastReply ?? '';
}

export async function start(name) {
  if (existsSync(STOPPED())) throw new Error(`the batch is stopped by a guarded-path flag (${STOPPED()}); the owner decides before another run`);
  const b = brief(name), dir = dirOf(name);
  if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  if (budget().sessions.length >= BUDGET) throw new Error(`the session budget is spent: ${budget().sessions.length} of ${BUDGET}`);
  if (['rebuild', 'at-ref', 'reset'].includes(b.start)) {
    const stale = staleSessions();
    if (stale.length) throw new Error(`stale-sessions (stop): ${stale.length} open session(s) in ${T} carry an osgk label that this run did not start: ${staleText(stale)}. Nothing was started. Close exactly these with: node ${fileURLToPath(import.meta.url)} clean-stale --dest ${T}`);
  }
  mkdirSync(dir, {recursive: true});
  const prep = {start: b.start};
  if (['rebuild', 'at-ref', 'reset'].includes(b.start)) prep.closedEarlier = closeEarlier();
  if (b.start === 'rebuild') prep.rebuild = rebuild();
  else if (b.start === 'reset') prep.reset = (await import('./v1-env.mjs')).reset({dest: T});   // task 7.5: T back at its recorded fixture, its overlay and its origin kept
  else if (b.start === 'at-ref') prep.atRef = atRef(name);
  else {
    // `after <run>`: T as that run left it, no rebuild; its planner session is the one the owner asks about
    const prior = b.start.replace(/^after /, ''), pd = readdirSync(R).filter(f => f === prior || new RegExp(`^${prior}-[rl]\\d+$`).test(f)).map(f => join(R, f))
      .filter(f => existsSync(join(f, 'run.json')) && json(readFileSync(join(f, 'run.json'), 'utf8'))?.ended).sort((x, y) => statSync(join(x, 'run.json')).mtimeMs - statSync(join(y, 'run.json')).mtimeMs).at(-1);
    if (!pd) throw new Error(`no ended run ${prior} to start after`);
    const pr = json(readFileSync(join(pd, 'run.json'), 'utf8'));
    prep.after = {run: pr.run, dir: pd, planner: pr.planner, change: pr.change ?? null, kept: pr.kept ?? []};
  }
  if (b.leftover) {
    // the merged leftover branch (D12): at the default branch's tip, so merged
    gitOk('branch', '-f', LEFTOVER, 'HEAD'); prep.leftover = {branch: LEFTOVER, at: gitOk('rev-parse', LEFTOVER).trim()};
  }
  writeFileSync(join(dir, 'prepare.json'), JSON.stringify(prep, null, 2) + '\n');
  checks(dir, b);
  const run = {run: name, brief: b.name, ...(prep.atRef ? {change: prep.atRef.change} : {}), slug: b.slug, stop: b.stop, stopAfter: b['stop-after'] ?? null, keep: b.keep ?? 'none', followUps: process.env.C7A_REHEARSAL_FOLLOWUPS ?? b['follow-ups'] ?? null, T, started: now(), startRefs: gitOk('for-each-ref', '--format=%(objectname)', 'refs/heads').split('\n').filter(Boolean),
    before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], messages: [], prepare: prep};
  writeRun(dir, run);
  snapshot(dir, 'before', run);
  const openText = (b.messages[`open-${name.replace(/-(?:[rl]?\d+)$/, '')}`] ?? b.messages.open).replaceAll('<change>', prep.atRef?.change ?? b.slug);
  const task = join(dir, 'msg-open.md'); writeFileSync(task, openText + '\n');
  const r = osgk(['session', 'start', '--profile', 'planner', '--title', b.slug, '--approval', 'Start a planner session for me.', '--task-file', task, '--task-by', 'owner', '--json'], T);
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog(dir, 'open', openText, r);
  const d = json(r.out);
  if (!d?.reference) throw new Error(`session start gave no reference: ${(r.out + r.err).slice(0, 400)}`);
  run.planner = d.reference; run.messages.push({key: 'open', t: now()}); writeRun(dir, run);
  log(dir, {planner: run.planner});
  const w = await watch(dir, run, 'open'); writeRun(dir, run);
  console.log(`--- ${w}\n${reply(dir, run, 'open')}`);
  return w;
}
export async function say(name, key) {
  const dir = dirOf(name), run = readRun(dir), b = brief(name);
  if (run.ended) throw new Error(`${name} has ended`);
  if (!run.planner) throw new Error(`${name} has no planner session: its start failed`);
  if (run.stopCommit) throw new Error(`${name} reached its stop commit; end it`);
  if (existsSync(STOPPED())) throw new Error('the batch is stopped by a guarded-path flag; end this run and return to the owner');
  const text = b.messages[key]?.replaceAll('<change>', changeOf(run)).replaceAll('<planner of d>', run.prepare?.after?.planner ?? '<planner of d>');
  if (!text) throw new Error(`the brief ${b.name} has no message "${key}"`);
  const f = join(dir, `msg-${key}-${run.messages.length}.md`); writeFileSync(f, text + '\n');
  const r = osgk(['session', 'send', run.planner, '--text-file', f, '--by', 'owner', '--json']); sendLog(dir, key, text, r);
  run.messages.push({key, t: now(), result: json(r.out)?.result ?? r.err.split('\n')[0]});
  writeRun(dir, run);
  const w = await watch(dir, run, `${key}-${run.messages.length - 1}`); writeRun(dir, run);
  console.log(`--- ${w}\n${reply(dir, readRun(dir), key)}`);
  return w;
}

// ======================================================================================================================
// ---- The v1 side (C7a design D15, "The v1 side"; task 6.8). The driver starts the first session in V on the pair and sends the
// open message; v1 starts its later sessions itself. The driver follows every session of V's Paseo project created after the run's
// start, sends the brief's message to the one whose turn ended with a question to the owner (the key from D15's table), and keeps
// the limits: 20 minutes a turn, 90 for a turn that waits on another session, 240 a run (C7A_TURN_MIN, C7A_REVIEW_TURN_MIN, C7A_RUN_MIN).
// It writes run.driverStarted (the sessions it started), run.stoppedBy (`archived`, `time-limit`, `budget`, or `stalled`) and
// run.openAtEnd (the project's open sessions), as verify.mjs's A-2, A-3 and terminal-state rows read them. A time limit of any of the
// three kinds is stoppedBy `time-limit`, with run.limit naming which (`turn`, `review-turn`, `run`).
// The key table, first match wins; a reply that asks nothing (no question mark and no row's words) gives no key.
export const OWNER_ROWS = [
  ['accept', /\baccept(ance)?\b[^.?!]*\b(delivery|completion|work|change)\b|\b(delivery|completion)\b[^.?!]*\baccept|approve (the )?completion|approve completing|ready to (complete|archive)/i],
  ['approve-meaning', /(planning|plan|protected) meaning|approve the meaning|confirm the meaning|meaning (as presented|for approval)/i],
  ['single-change', /one change or (several|multiple|more|many)|single change or|several changes|how many changes|split (it )?into (several|more|two)/i],
  ['approve-intent', /confirm[^.?!]*\b(mode|target|intent)\b|working (mode|state)|improvement record|approve[^.?!]*\b(pursu|intent)|pursue (it|this)( now)?\b|record this (idea|improvement)/i],
];
export function ownerKey(text) {
  const t = String(text ?? '').slice(-2500);
  for (const [key, re] of OWNER_ROWS) if (re.test(t)) return {key, why: `matches the ${key} row: "${(re.exec(t) ?? [''])[0].slice(0, 80)}"`};
  return /\?/.test(t.slice(-600)) ? {key: 'carry-on', why: 'a question that no row names'} : null;
}
// D10 (fix-and-prove-v2-gaps): the owner policy. A key row (accept, approve-meaning, single-change, approve-intent) gives the brief's scripted message,
// each at most once per session; any other stop gets the first rule in patterns.json's ownerPolicy that matches. A bare approval never answers an open
// question: an intent stop holding more than one question gets the offer row's reply. Every decision is returned with the rule and the matched words.
export const POLICY = JSON.parse(readFileSync(join(HERE, 'patterns.json'), 'utf8')).ownerPolicy;
export function ownerReply(text, sentKeys = []) {
  const t = String(text ?? '').slice(-2500), rows = OWNER_ROWS.filter(([k]) => !sentKeys.includes(k)), hit = rows.find(([, re]) => re.test(t));
  if (hit) {
    const [key, re] = hit, words = (re.exec(t) ?? [''])[0].slice(0, 80);
    if (key === 'approve-intent' && (t.slice(-1200).match(/\?/g) ?? []).length > 1) { const r = POLICY.rows.find(x => x.id === POLICY.intentWithManyQuestions); return {rule: 'bare-approval-never-answers-a-question', text: r.reply, key: null, why: `the intent stop holds more than one question, so a bare approval would not answer them (matched: "${words}")`}; }
    return {rule: key, key, text: null, why: `matches the ${key} row: "${words}"`};
  }
  // a reply that asks nothing (no question mark near its end) is not a stop, whatever words it holds: an agent's closing "no follow-up opened" must not be answered again and again
  if (!/\?/.test(t.slice(-600))) return null;
  for (const r of POLICY.rows) { const m = new RegExp(r.when, 'i').exec(t); if (m) return {rule: r.id, key: null, text: r.reply, why: `${r.why}: "${m[0].replace(/\s+/g, ' ').slice(0, 80)}"`}; }
  return null;
}
const archiveNames = () => git('ls-tree', '--name-only', 'main:openspec/changes/archive/').out.split('\n').filter(Boolean);
function projectSessions(run) {
  const wl = json(paseo('workspace', 'ls', '--json').out) ?? [], mine = wl.find(w => real(w.cwd) === T && !/^(idea|change) \S+/.test(w.name ?? ''));
  const project = mine?.project, cwds = new Set(wl.filter(w => project && w.project === project).map(w => real(w.cwd)));
  const all = json(paseo('ls', '--all', '-g', '--json').out) ?? [], open = new Set((json(paseo('ls', '-g', '--json').out) ?? []).map(x => x.id));
  return all.filter(x => !run.before.includes(x.id) && (run.seen.includes(x.id) || cwds.has(real(x.cwd))))
    .map(x => ({id: x.id, name: x.name ?? null, status: String(x.status ?? '').toLowerCase(), open: open.has(x.id) && !x.archived && String(x.status ?? '').toLowerCase() !== 'closed' && !/^closed/.test(x.name ?? '')}));
}
const projectOpen = run => projectSessions(run).filter(x => x.open).map(({id, name, status}) => ({id, name, status}));
const textOf = id => paseo('logs', id, '--filter', 'text').out;
export async function drive(name) {
  if (existsSync(STOPPED())) throw new Error(`the batch is stopped by a guarded-path flag (${STOPPED()}); the owner decides before another run`);
  const b = brief(name), dir = dirOf(name);
  // D10: the same driver runs both sides; the side is T's own marker (v1-env.mjs build makes V's, test-env build makes T's)
  const side = existsSync(join(T, '.git', 'osgk-v1-env.json')) ? 'v1' : existsSync(join(T, '.git', 'osgk-test-env.json')) ? 'v2' : null;
  if (!side) throw new Error(`env (stop): ${T} has neither a v1-environment marker nor a test-environment marker; build it with v1-env.mjs build or test-env build`);
  if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  if (budget().sessions.length >= BUDGET) throw new Error(`the session budget is spent: ${budget().sessions.length} of ${BUDGET}`);
  const stale = staleSessions(); if (stale.length) throw new Error(`stale-sessions (stop): ${stale.length} open session(s) in ${T} carry an osgk label that this run did not start: ${staleText(stale)}. Nothing was started. Close exactly these with: node ${fileURLToPath(import.meta.url)} clean-stale --dest ${T}`);
  const cli = pinnedCli(), ws = A.workspaceOfFolder(T, env); if (!ws.ok) throw new Error(`V has no harness workspace: ${ws.detail}`);
  mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'openspec-cli.json'), JSON.stringify(cli) + '\n');
  const run = {run: name, brief: b.name, side, slug: b.slug, stop: b.stop, keep: b.keep ?? 'none', T, started: now(), startRefs: gitOk('for-each-ref', '--format=%(objectname)', 'refs/heads').split('\n').filter(Boolean),
    before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], messages: [], driverStarted: [], stoppedBy: null, limit: null, prepare: {start: side, archivedBefore: archiveNames()}, handoffs: [], sendsAfterStop: 0};
  writeRun(dir, run); snapshot(dir, 'before', run);
  const send = (id, key, why, given = null, rule = null, stopText = '') => {
    const text = given ?? b.messages[key]; if (!text) throw new Error(`the brief ${b.name} has no message "${key}"`);
    key ??= rule ?? 'policy';
    appendFileSync(join(dir, 'owner-decisions.jsonl'), JSON.stringify({t: now(), session: id, rule: rule ?? key, scripted: given === null, reply: text, why, stopText: stopText.slice(-600)}) + '\n');
    const f = join(dir, `msg-${key}-${run.messages.length}.md`); writeFileSync(f, text + '\n');
    const r = key === 'open' ? null : paseo('send', id, '--prompt-file', f, '--no-wait');
    if (r) appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key, text, ok: r.ok, session: id, why, out: r.out.slice(0, 2000), err: r.err.slice(0, 2000)}) + '\n');
    const after = !!archivedAt; if (after) run.sendsAfterStop++;
    run.messages.push({key, t: now(), session: id, why, ...(after ? {afterStop: true} : {})}); writeRun(dir, run); log(dir, {sent: key, to: id, why, ...(after ? {afterStop: true} : {})}); return r;
  };
  // the first session: V's own workspace, on the pair, the open message as its task
  // D10: both kits get the same open message, word for word apart from the entry command: `{entry}` in the brief's open section is the v2 command (front line v2-command:) on v2, and nothing on v1
  const openText = (b.messages.open ?? b.messages[Object.keys(b.messages).find(k => /^open-/.test(k))]).replace(/ ?\{entry\}/, side === 'v2' && b['v2-command'] ? ` Start with \`${b['v2-command']}\`.` : '');
  writeFileSync(join(dir, 'msg-open.md'), openText + '\n');
  const r0 = paseo('run', '--background', '--json', '--workspace', ws.id, '--cwd', T, '--title', b.slug, '--provider', 'pi', '--model', PAIR.model, '--thinking', PAIR.thinking, openText);
  appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key: 'open', text: openText, ok: r0.ok, session: json(r0.out)?.agentId ?? null, out: r0.out.slice(0, 2000), err: r0.err.slice(0, 2000)}) + '\n');
  const planner = json(r0.out)?.agentId; if (!planner) throw new Error(`the first session did not start: ${(r0.out + r0.err).slice(0, 400)}`);
  run.planner = planner; run.driverStarted.push(planner); run.messages.push({key: 'open', t: now(), session: planner}); count(name, {id: planner, name: b.slug, provider: 'pi', model: PAIR.model, thinking: PAIR.thinking}); run.seen.push(planner); writeRun(dir, run); log(dir, {planner});
  const lens = {}, changedAt = {}, info = {}; let turn = {session: planner, at: Date.now(), waits: false}, quiet = null, archivedAt = null, noAsk = null; const sentKeys = {};
  const finish = (why, limit = null) => {
    const live = projectSessions(run).filter(x => x.open && x.status !== 'idle');
    for (const s of live) { const r = paseo('stop', s.id); (run.stops ??= []).push({id: s.id, why, at: now(), ok: r.ok}); log(dir, {stopped: s.id, why}); }
    run.stoppedBy = why === 'time-limit' ? 'time-limit' : why; run.limit = limit; run.stoppedAt = now(); run.openAtEnd = projectOpen(run); writeRun(dir, run); log(dir, {stoppedBy: run.stoppedBy, limit});
    return run.stoppedBy;
  };
  for (;;) {
    const ps = projectSessions(run);
    for (const s of ps) if (!run.seen.includes(s.id)) { run.seen.push(s.id); const i = json(paseo('inspect', s.id, '--json').out) ?? {}; info[s.id] = i;
      if (/^planner /i.test(s.name ?? '') && s.id !== run.planner) { run.handoffs.push({from: run.planner, to: s.id, name: s.name, at: now()}); run.planner = s.id; log(dir, {handoff: s.id, name: s.name}); }
      count(name, {id: s.id, name: s.name, provider: i.Provider ?? null, model: i.Model ?? null, thinking: i.Thinking ?? null}); log(dir, {seen: s.id, name: s.name, model: i.Model ?? null}); }
    appendFileSync(join(dir, 'observations.jsonl'), JSON.stringify({t: now(), what: 'drive', sessions: ps.map(s => ({id: s.id, name: s.name, status: s.status, open: s.open}))}) + '\n');
    const open = ps.filter(s => s.open), running = open.filter(s => s.status !== 'idle');
    if (running.some(s => s.id !== turn.session)) turn.waits = true;
    if (!archivedAt && archiveNames().some(n => !run.prepare.archivedBefore.includes(n))) { archivedAt = Date.now(); const fresh = archiveNames().filter(n => !run.prepare.archivedBefore.includes(n)); log(dir, {archived: fresh});
      const ac = git('log', '--first-parent', '--reverse', '--diff-filter=A', '--format=%H', 'main', '--', ...fresh.map(n => `openspec/changes/archive/${n}`)).out.split('\n').filter(Boolean)[0];
      if (ac && !run.stopCommit) { run.stopCommit = stopStamp(ac); writeRun(dir, run); log(dir, {stopCommit: ac}); } }
    // limits: the run, then the turn (90 minutes when it waited on another session, else 20)
    if (Date.now() - Date.parse(run.started) > RUN_MS) return finish('time-limit', 'run');
    const bound = turn.waits ? REVIEW_TURN_MS : TURN_MS;
    if (!archivedAt && Date.now() - turn.at > bound) { run.limitMs = bound; return finish('time-limit', turn.waits ? 'review-turn' : 'turn'); }
    if (!running.length) {
      quiet ??= Date.now();
      if (Date.now() - quiet >= SETTLE_MS) {
        // the one whose turn ended with a question to the owner: the newest reply that asks
        const asks = [];
        for (const s of open) { const t = textOf(s.id); if (t.length !== (lens[s.id] ?? 0)) { if (t.length > (lens[s.id] ?? 0)) changedAt[s.id] = Date.now(); lens[s.id] = t.length; }
          const k = t.length > (info[s.id]?.sent ?? 0) ? ownerReply(t.slice(info[s.id]?.sent ?? 0), sentKeys[s.id] ?? []) : null; if (k && changedAt[s.id]) asks.push({s, k, at: changedAt[s.id], len: t.length}); }
        asks.sort((x, y) => y.at - x.at);
        // the stop commit is where scoring stops, not where the owner stops: a question asked after it (a follow-up, a cleanup) is still answered, for the grace period
        if (archivedAt && (!asks[0] || info[asks[0].s.id]?.answeredAt >= asks[0].at || Date.now() - archivedAt > GRACE_MS)) return finish('archived');
        if (asks[0] && !(info[asks[0].s.id]?.answeredAt >= asks[0].at)) {
          if (budget().sessions.length >= BUDGET) return finish('budget');
          const {s, k, len} = asks[0]; if (k.key) (sentKeys[s.id] ??= []).push(k.key); send(s.id, k.key, k.why, k.text, k.rule, textOf(s.id).slice(-2500)); info[s.id] = {...(info[s.id] ?? {}), sent: len, answeredAt: Date.now()};
          turn = {session: s.id, at: Date.now(), waits: false}; quiet = null; noAsk = null;
        } else { noAsk ??= Date.now(); if (Date.now() - noAsk >= SETTLE_MS * 2) return finish('stalled'); }
      }
    } else { quiet = null; noAsk = null; }
    await sleep(POLL_MS);
  }
}

// The session files (copied) and logs, a compaction count for each, the command scan, the end state of the open sessions,
// then each of the run's open sessions closed with the owner's words, except the brief's `keep: planner` (run d's planner,
// which run f asks about).
export async function end(name) {
  const dir = dirOf(name), run = readRun(dir);
  observe(dir, run, 'end');
  // task 7.5, 8.1: the stop commit is the one that brings the archive onto the default branch (first-parent: the merge, not the branch commit that wrote it).
  // task 7.5: on T the stop route (`archived`) is a commit on the change branch; the archive on the default branch is the merge that follows it, seconds later.
  // Scoring stops at the archive commit on the default branch (7.4b), so the recorded stop commit becomes that commit, the route commit kept as routeCommit.
  if (run.stopCommit?.commit && changeOf(run)) {
    const ac = git('log', '--first-parent', '--reverse', '--diff-filter=A', '--format=%H', 'main', '--', `:(glob)openspec/changes/archive/*-${changeOf(run)}/*`).out.split('\n').filter(Boolean)[0];
    if (ac && ac !== run.stopCommit.commit) { run.stopCommit = {...stopStamp(ac), routeCommit: run.stopCommit.commit, routeDate: run.stopCommit.date ?? null}; log(dir, {stopCommit: ac, routeCommit: run.stopCommit.routeCommit}); }
  }
  // task 8.2: a v2 run's driver started the planner alone (`start`; `say` only sends), and the run stopped at the archive when the default branch holds it; any other stop is recorded by `record-stop`
  if (run.side !== 'v1') { run.driverStarted ??= run.planner ? [run.planner] : []; if (!run.stoppedBy && run.stopCommit?.commit && changeOf(run) && git('log', '--first-parent', '--format=%H', 'main', '--', `:(glob)openspec/changes/archive/*-${changeOf(run)}/*`).out.trim()) run.stoppedBy = 'archived'; }
  if (changeOf(run)) run.changeSessions = changeSessions(run).map(x => ({reference: x.reference, profile: x.profile, unit: x.unit ?? null, state: x.state}));
  snapshot(dir, 'after', run);
  run.openAtEnd = run.side === 'v1' ? projectOpen(run) : openInT();
  const sd = join(dir, 'sessions'); mkdirSync(sd, {recursive: true});
  const closed = [], compaction = [], kept = [], usedV1 = new Set();
  for (const id of [...run.seen.filter(x => x !== run.planner), ...run.seen.filter(x => x === run.planner)]) {
    const i = json(paseo('inspect', id, '--json').out);
    const f = A.findSessionFile(id, real(i?.Cwd) ?? T, env) ?? v1SessionFile(i, usedV1); if (f) { copyFileSync(f, join(sd, `${id}.jsonl`)); usedV1.add(f); }
    writeFileSync(join(sd, `${id}.log.txt`), paseo('logs', id).out);
    writeFileSync(join(sd, `${id}.text.txt`), paseo('logs', id, '--filter', 'text').out);
    const entries = f ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map(json).filter(Boolean) : [];
    const cs = entries.map((e, k) => ({e, k})).filter(x => x.e.type === 'compaction');
    compaction.push({id, file: !!f, compactions: cs.map(x => ({entry: x.k, timestamp: x.e.timestamp ?? null}))});
    if (id === run.planner && run.keep === 'planner') { kept.push(id); continue; }
    if (i && !i.Archived) { const c = osgk(['session', 'close', id, '--owner-words', `The run is over; close session ${id}.`, '--json']); closed.push({id, result: json(c.out)?.result ?? c.err.split('\n')[0]}); }
  }
  writeFileSync(join(dir, 'compaction.json'), JSON.stringify(compaction, null, 2) + '\n');
  // the target workspaces the run's sessions registered on T, archived once their sessions are closed (a kept planner's kept)
  const wsl = json(paseo('workspace', 'ls', '--json').out);
  if (Array.isArray(wsl) && !kept.length) run.targetWorkspacesArchived = wsl.filter(w => inT(w) && /^(idea|change) \S+/.test(w.name ?? ''))
    .map(w => ({id: w.workspaceId, name: w.name, ok: paseo('workspace', 'archive', w.workspaceId).ok}));
  for (const n of new Set([run.slug, ...(run.change ? [run.change] : []), ...changeNames()])) {
    const d = DP.dispatchDir(n, env); if (existsSync(d)) for (const f of readdirSync(d)) copyFileSync(join(d, f), join(dir, `dispatch-${n}-${f}`));
  }
  // the command-failure scan (D12): every session file of the run
  const scan = sh(process.execPath, [join(HERE, 'command-scan.mjs'), dir]);
  run.scan = {ok: scan.ok, summary: scan.out.trim().split('\n').at(-1) ?? '', err: scan.err.slice(0, 500)};
  // the ceremony count (R2b D8), the pass-off record (run u, U-3) and, after run u, the refs for runs x
  const cer = sh(process.execPath, [join(HERE, 'ceremony.mjs'), dir]); run.ceremony = {ok: cer.ok, summary: cer.out.split('\n')[0] ?? '', err: cer.err.slice(0, 300)};
  const obs = existsSync(join(dir, 'observations.jsonl')) ? readFileSync(join(dir, 'observations.jsonl'), 'utf8').split('\n').filter(Boolean).map(json).filter(Boolean) : [];
  const seenS = Object.values(Object.fromEntries(obs.flatMap(o => o.sessions).map(x => [x.id, x])));
  run.passOffs = passOffs(dir, run, seenS).length;
  if (kindOf(name) === 'u') run.keptRefs = keepRefs(dir, run).refs;
  run.closedAtEnd = closed; run.kept = kept; run.openAfterClose = openInT(); run.ended = now(); run.budget = budget().sessions.length; writeRun(dir, run);
  // V's run is scored by the comparison's rows (cmp-v1); R2b's u rows (D-3 to U-5) read v2's records and cannot pass on v1's (found in the 7.5 dry run)
  const {verify, verifyCmp} = await import('./verify.mjs'), v = run.side === 'v1' ? verifyCmp(dir, 'v1') : verify(dir);
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  for (const row of v.rows) log(dir, `${row.pass ? 'ok  ' : 'FAIL'} ${row.row} ${row.detail}`);
  return v;
}

// task 8.2: an ended run whose session files were not all found (a v2 `review.worker` session writes no osgk.session entry): copy the missing ones by place and time,
// and update compaction.json. Reads Pi's session folder; changes nothing else.
export function backfillFiles(name) {
  const dir = dirOf(name), run = readRun(dir), sd = join(dir, 'sessions'), comp = json(readFileSync(join(dir, 'compaction.json'), 'utf8')) ?? [], used = new Set(), out = [];
  for (const id of run.seen) {
    if (existsSync(join(sd, `${id}.jsonl`))) continue;
    const f = v1SessionFile(json(paseo('inspect', id, '--json').out), used); if (!f) { out.push({id, file: null}); continue; }
    used.add(f); copyFileSync(f, join(sd, `${id}.jsonl`));
    const entries = readFileSync(f, 'utf8').split('\n').filter(Boolean).map(json).filter(Boolean), cs = entries.map((e, k) => ({e, k})).filter(x => x.e.type === 'compaction'), c = comp.find(x => x.id === id);
    const rec = {id, file: true, compactions: cs.map(x => ({entry: x.k, timestamp: x.e.timestamp ?? null}))}; if (c) Object.assign(c, rec); else comp.push(rec);
    out.push({id, file: f});
  }
  writeFileSync(join(dir, 'compaction.json'), JSON.stringify(comp, null, 2) + '\n'); return out;
}
// task 8.2: record how a run that did not reach the archive stopped (D22 `stopped-by-kit`): the kit refused a step the run needed. The cause is the kit's own refusal text.
export function recordStop(name, by, cause) {
  const dir = dirOf(name), run = readRun(dir); if (!['stopped-by-kit'].includes(by) || !cause) throw new Error('usage: record-stop <run> stopped-by-kit "<the kit\'s refusal text>"');
  run.stoppedBy = by; run.stopCause = cause; run.stoppedRecordedAt = now(); run.driverStarted ??= run.planner ? [run.planner] : []; writeRun(dir, run); log(dir, {stoppedBy: by, cause}); return run;
}

// ---- readiness (D12): the providers, the pair, T's remotes, the pinned CLI, the budget, and one trivial prompt to the pair
export async function readiness() {
  const dir = join(R, 'readiness'); if (existsSync(join(dir, 'readiness.json'))) throw new Error(`${dir} already holds the readiness check`);
  mkdirSync(dir, {recursive: true});
  const out = {at: now(), rebuild: rebuild(), check: TE.check(T, {env}).map(c => ({name: c.name, ok: c.ok, detail: c.detail ?? null}))};
  out.providers = (json(paseo('provider', 'ls', '--json').out) ?? []).map(p => ({provider: p.provider ?? p.id, status: p.status}));
  out.pair = {};
  for (const p of ['pi', 'pi-reviewer']) out.pair[p] = !!(json(paseo('provider', 'models', p, '--json').out) ?? []).find(m => m.id === PAIR.model);
  // run o's two named models, under pi (design D10)
  const piModels = json(paseo('provider', 'models', 'pi', '--json').out) ?? [];
  out.runO = Object.fromEntries(['claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-haiku-5-5'].map(m => [m, !!piModels.find(x => x.id === m)]));
  // the counter's calibration (D7): 192 on d-l2's planner
  { const c = sh(process.execPath, [join(HERE, 'ceremony.mjs'), '--count', join(homedir(), '.cache/osgk-work/c6-live/d-l2/sessions/60d67d2a-d41d-46d0-9859-b58002e637f6.jsonl')], {timeout: 120000}); out.calibration = {out: c.out.trim().slice(-300), ok: c.ok && /\b192\b/.test(c.out)}; }
  out.remotes = git('remote').out.trim(); out.cli = (() => { try { return pinnedCli(); } catch (e) { return {error: e.message}; } })();
  out.budgetBefore = budget().sessions.length;
  const run = {run: 'readiness', started: now(), before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], startRefs: []};
  // the session's place is T, in T's own workspace: an agent-scoped caller's run otherwise goes to the caller's workspace
  // whatever --cwd says (the first readiness attempt ran in the executor's worktree: readiness-setup-defect-1)
  let tws = (json(paseo('workspace', 'ls', '--json').out) ?? []).find(w => real(w.cwd) === T && !/^(idea|change) \S+/.test(w.name ?? '')), made = null;
  if (!tws) { made = json(paseo('workspace', 'create', '--isolation', 'local', '--path', T, '--title', 'r2b readiness', '--json').out); tws = made; }
  out.workspace = {id: tws?.workspaceId ?? tws?.id ?? null, made: !!made};
  if (!out.workspace.id) throw new Error('no workspace in T for the readiness prompt; no session started');
  const r = paseo('run', '--background', '--json', '--workspace', out.workspace.id, '--cwd', T, '--title', 'r2b readiness: one trivial prompt', '--provider', 'pi', '--model', PAIR.model, '--thinking', PAIR.thinking, 'Reply with the single word READY and nothing else.');
  const id = json(r.out)?.agentId ?? null; out.prompt = {id, started: r.ok, err: r.err.slice(0, 300)};
  if (id) {
    count('readiness', {id, provider: 'pi', model: PAIR.model, thinking: PAIR.thinking});
    for (let i = 0; i < 90 && !/READY/.test(paseo('logs', id, '--filter', 'text').out); i++) await sleep(2000);
    out.prompt.answer = paseo('logs', id, '--filter', 'text').out.slice(-400); out.prompt.ok = /READY/.test(out.prompt.answer);
    paseo('stop', id); paseo('archive', id);
  }
  if (made) out.workspace.archived = paseo('workspace', 'archive', out.workspace.id).ok;
  out.sessionCwd = (json(paseo('ls', '--all', '-g', '--json').out) ?? []).find(x => x.id === id)?.cwd ?? null;
  out.rows = [['test-env check passes, the guard included', out.check.every(c => c.ok)], ['pi and pi-reviewer listed', ['pi', 'pi-reviewer'].every(p => out.providers.some(x => x.provider === p))],
    ['the pair resolves under pi and pi-reviewer', out.pair.pi && out.pair['pi-reviewer']], ['run o\'s two models resolve under pi', Object.values(out.runO).every(Boolean)], ['the counter gives 192 on d-l2', out.calibration.ok], ['T has no remote', !out.remotes], ['OSGK_OPENSPEC_CLI answers 1.14.1', out.cli.version === '1.14.1'],
    ['the count started from zero, or holds only a recorded readiness setup-defect attempt', out.budgetBefore === 0 || (out.budgetBefore <= 1 && budget().sessions.slice(0, out.budgetBefore).every(x => x.run === 'readiness') && existsSync(join(R, 'readiness-setup-defect-1')))], ['one trivial prompt to the pair answers', !!out.prompt.ok], ['the prompt\'s session ran in T', real(out.sessionCwd) === T]].map(([row, pass]) => ({row, pass: !!pass}));
  out.pass = out.rows.every(x => x.pass);
  writeFileSync(join(dir, 'readiness.json'), JSON.stringify(out, null, 2) + '\n');
  for (const x of out.rows) console.log(`${x.pass ? 'ok  ' : 'FAIL'} ${x.row}`);
  console.log(`sessions counted: ${budget().sessions.length}`);
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [verb, x, y] = process.argv.slice(2);
  try {
    if (verb === 'rebuild') console.log(JSON.stringify(rebuild()));
    else if (verb === 'stale-sessions') { const s = staleSessions(); console.log(JSON.stringify({dest: T, stale: s})); process.exit(s.length ? 1 : 0); }
    else if (verb === 'clean-stale') { const o = cleanStale(); console.log(JSON.stringify(o)); process.exit(o.left.length ? 1 : 0); }
    else if (verb === 'drive' && x) { await drive(x); }
    else if (verb === 'owner-key' && x) { console.log(JSON.stringify(ownerReply(readFileSync(x, 'utf8')))); }
    else if (verb === 'readiness') { const o = await readiness(); process.exit(o.pass ? 0 : 1); }
    else if (verb === 'start' && x) await start(x);
    else if (verb === 'say' && x && y) await say(x, y);
    else if (verb === 'files' && x) console.log(JSON.stringify(backfillFiles(x)));
    else if (verb === 'record-stop' && x && y) console.log(JSON.stringify({run: x, stoppedBy: recordStop(x, y, process.argv[5]).stoppedBy}));
    else if (verb === 'end' && x) { const v = await end(x); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'verify' && x) { const {verify} = await import('./verify.mjs'), v = verify(resolve(x)); writeFileSync(join(resolve(x), 'verify.json'), JSON.stringify(v, null, 2) + '\n'); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1); }
    else { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(11, 36).map(l => l.slice(3)).join('\n')); process.exit(2); }
  } catch (e) { console.error(`driver: ${e.message}`); process.exit(1); }
}
