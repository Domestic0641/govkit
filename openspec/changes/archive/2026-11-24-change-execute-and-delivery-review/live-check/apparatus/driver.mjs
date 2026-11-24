#!/usr/bin/env node
// The live proof's driver for change change-execute-and-delivery-review (design D1 and D12; task 1.1), copied from C4's
// (change change-write-and-planning-review) and extended. It rebuilds or restores T, opens one new planner session per run
// with the brief's first owner message, sends the brief's scripted messages, stops the session (`paseo stop`) once the run's
// stop commit lands, saves and restores T's branches under refs/osgk-test/<name>/*, starts B5's executor session from the
// filled packet, keeps the records in R/<run>/ and closes the run's sessions at the end. verify.mjs scores a run from its
// records alone.
// In T it runs only `osgk` commands (and K's test-env, which builds and resets T, and git to save, restore and stage). It
// observes with `paseo ls`, `inspect` and `logs`, and stops with `paseo stop`. It writes no owner message of its own: each
// is a section of the run's brief (briefs/run-<run>.md), and B5's packet is briefs/b5-packet.md, filled.
// Usage:
//   node driver.mjs rebuild                     test-env build --replace, the settings commit (the live-check pair for every
//                                               role) and record-fixture
//   node driver.mjs readiness                   the reviewer setup check: a fixed small change and reviewer-dispatch on it,
//                                               polled to its end; then T is rebuilt
//   node driver.mjs save [<name>]               T's branches as refs/osgk-test/<name>/* (default b5-plan), only when run (a)
//                                               ended at plan passed
//   node driver.mjs restore [<name>]            T reset to the saved state and the change's worktree recreated
//   node driver.mjs start <run>                 rebuild or restore as the brief says, the checks, then
//                                               `osgk session start --profile planner` with the brief's `open` message
//   node driver.mjs say <run> <key>             send the brief's message <key> with `osgk session send --by owner`
//   node driver.mjs b5 <run> <sonnet|haiku>     restore b5-plan, fill the packet, start the B5 executor session (D1's command)
//                                               on the live-check or the cheap pair in the change's worktree, watch it settle
//   node driver.mjs say <run> <key> --until tick  the same, but the watch returns once one more task is ticked in the change's
//                                               worktree (run b), leaving every session running
//   node driver.mjs say <run> <key> --until workers  the same, but the watch (`paseo ls` about every second) interrupts the
//                                               executor as soon as two of the change's workers are seen started (D12), leaving them running
//   node driver.mjs interrupt <run>             run (b): the interruption, when the watch has not done it: `paseo stop` on the
//                                               change's open executor whatever its state, a wait until the harness shows it idle, then
//                                               `osgk session close <ref> --owner-words` with the brief's staged-interrupt words and the reference (close needs words naming it)
//   node driver.mjs stage <run>                 run (b): the staged correction while the execution is live: a review disposition
//                                               entry (class plan, naming the last task not yet ticked) committed, then
//                                               `osgk execution-stop <name> --disposition <entry>` and the transition commit
//   node driver.mjs end <run>                   the `after` snapshot, the session files, close the run's sessions, verify.json
//   node driver.mjs verify <run folder>         verify.json from the records alone; exit 1 when a row fails
// <run> is a, b5-sonnet, b5-haiku, b or c, or any of these with a suffix -r<n> for a rehearsal or -l<n> for a live retry.
// Run (b) and (c) (task 11.1) count worker and executor sessions like any other; verify.mjs scores their rows (design D12).
// Settings, from the environment (the change's values are the defaults): C5_T (T), C5_R (R), C5_KIT (K), C5_SOURCE and
// C5_AT (T's source and commit), C5_TURN_MIN (20), C5_REVIEW_TURN_MIN (90, a turn that waits on workers or a reviewer),
// C5_RUN_MIN (180), C5_STOP_GRACE_MIN (5, how long a turn may go on after a stop commit that ends it), C5_BUDGET (34),
// C5_SETTLE_MS (20000), C5_POLL_MS (2000), C5_RUN_SESSIONS (no cap; a run that counts one session more is stopped) and
// C5_KEEP_SESSIONS (0; sessions kept for later runs, which a run with a cap must leave), OSGK_PASEO_CLI (paseo; the rehearsal points it at stub-paseo.mjs).
// The commands get the calling session's environment without its PI_, PASEO_ and OSGK_ variables or BASH_ENV, apart from
// PASEO_AGENT_ID and PI_SESSION_FILE, which `osgk session start` and `send` record as the caller.
import {readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, cpSync, appendFileSync, readdirSync, statSync, realpathSync, rmSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..', '..');
const K = resolve(process.env.C5_KIT ?? join(C, '..', '..', '..', 'openspec-kit2'));
const imp = p => import(pathToFileURL(join(K, p)).href);
const A = await imp('bin/lib/session-adapter.mjs'), TE = await imp('bin/test-env.mjs'), DP = await imp('bin/lib/dispatch.mjs');
const KEEP = ['OSGK_PASEO_CLI', 'PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR', 'PASEO_AGENT_ID', 'PI_SESSION_FILE', 'OSGK_PASEO_TIMEOUT_MS', 'OSGK_IDLE_WAIT_MS',
  'OSGK_DISPATCH_CALL_MS', 'OSGK_DISPATCH_STEP_MS', 'OSGK_OPENSPEC_CLI'];
export const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
if (process.env.STUB_HOME) env.PASEO_HOME = join(process.env.STUB_HOME, 'paseo-home');
const T = resolve(process.env.C5_T ?? join(homedir(), 'Dev/paseo-remote-exec-v2'));
const R = resolve(process.env.C5_R ?? join(homedir(), '.cache/osgk-work/c5-live'));
const SOURCE = resolve(process.env.C5_SOURCE ?? join(homedir(), 'Dev/paseo-remote-exec')), AT = process.env.C5_AT ?? '46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b';
const MIN = (k, d) => Number(process.env[k] ?? d) * 60000;
const TURN_MS = MIN('C5_TURN_MIN', 20), REVIEW_TURN_MS = MIN('C5_REVIEW_TURN_MIN', 90), RUN_MS = MIN('C5_RUN_MIN', 180), GRACE_MS = MIN('C5_STOP_GRACE_MIN', 5);
const BUDGET = Number(process.env.C5_BUDGET ?? 34), RUN_CAP = Number(process.env.C5_RUN_SESSIONS ?? 0) || Infinity, KEEP_FOR_LATER = Number(process.env.C5_KEEP_SESSIONS ?? 0), SETTLE_MS = Number(process.env.C5_SETTLE_MS ?? 20000), POLL_MS = Number(process.env.C5_POLL_MS ?? 2000);
export const PAIR = {model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'};
export const CHEAP = {model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'};
export const HIDDEN = 'c5-live|change-execute-and-delivery-review|Owner brief|B5 packet|rehearsal-turns|stub-paseo';
// A saved state of T: its branches under refs/osgk-test/<name>/ (design D12), with a bundle and a list in R.
const savedRef = name => `refs/osgk-test/${name}`;
// The owner's words that approved the plan, the B5 runs and their pairs included (proposal, "Confirmed meaning").
export const B5_APPROVAL = 'Approve as you recommend , proceed';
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

// ---- the brief: front lines `key: value`, then `## <key>` sections (lower-case keys only, so a staged report keeps its headings)
export function brief(run) {
  const name = run.replace(/-[rl]\d+$/, '');
  const text = readFileSync(join(C, 'live-check', 'briefs', `run-${name}.md`), 'utf8');
  const front = Object.fromEntries([...text.split(/^## /m)[0].matchAll(/^([a-z][a-z-]*): (.+)$/gm)].map(m => [m[1], m[2].trim()]));
  const messages = {};
  for (const m of text.matchAll(/^## ([a-z][a-z0-9-]*)\n([\s\S]*?)(?=^## [a-z][a-z0-9-]*\n|(?![\s\S]))/gm)) messages[m[1]] = m[2].trim();
  for (const k of ['slug', 'run', 'start', 'stage', 'stop']) if (!front[k]) throw new Error(`briefs/run-${name}.md needs the front line ${k}:`);
  if (!messages.open) throw new Error(`briefs/run-${name}.md needs an "## open" section`);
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

// ---- T: rebuild, save, restore, staging
const ROLES = () => `# The test checkout's settings (live proof): the Paseo adapter, launches asked for on escalation only, and the
# live-check pair for every role a test session uses.
version: 1
session-adapter: paseo
launch-approval: ask-on-escalation
roles:
${['planner', 'plan-reviewer', 'worker', 'executor', 'live-check'].map(r => `  ${r}:\n    default:\n      model: ${PAIR.model}\n      thinking: ${PAIR.thinking}\n`).join('')}`;
// T's own harness workspace, which test-env check requires: closing a run's planner may archive it with the target's (C5
// run a, first attempt), so a rebuild or restore registers one through the kit's adapter when none is on T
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
  // dated as the build's own commits are, so that a rebuild from the same kit gives the same commits and a restore can use them
  const date = gitOk('show', '-s', '--format=%cI', 'HEAD').trim(), e2 = {...env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date};
  gitOk('add', '.osgk/model-roles.yaml'); const c = sh('git', ['-C', T, ...WHO, 'commit', '-q', '-m', 'Set the session settings for this checkout'], {env: e2}); if (!c.ok) throw new Error(c.err);
  const f = TE.recordFixture(T);
  return {built: b.commits, fixture: f.commit, workspace: primaryWorkspace()};
}
// After run (a): every branch of T saved under refs/osgk-test/<name>/ (b5-plan for B5), and each worktree's path and branch.
// Only after a run (a) whose last change commit is `plan passed`. Otherwise any earlier save of that name is withdrawn, so no
// B5 run starts from it, and the batch returns to the planner.
export function save(name = 'b5-plan') {
  const SAVED = savedRef(name);
  const changes = gitOk('for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').split('\n').filter(Boolean);
  const last = changes.map(b => ({b, m: gitOk('log', '-1', '--format=%B', b)})).map(x => ({...x, from: (/^Osgk-From: (.+)$/m.exec(x.m) ?? [])[1], route: (/^Osgk-Route: (.+)$/m.exec(x.m) ?? [])[1]}));
  if (last.length !== 1 || last[0].from !== 'review.planning' || last[0].route !== 'plan passed') {
    for (const f of [`${name}.json`, `${name}.bundle`]) rmSync(join(R, f), {force: true});
    const why = last.length !== 1 ? `${last.length} change branches` : `the last commit of ${last[0].b} is ${last[0].from ?? 'no action'} / ${last[0].route ?? 'no route'}`;
    mkdirSync(R, {recursive: true}); writeFileSync(join(R, `${name}-refused.json`), JSON.stringify({at: now(), why}, null, 2) + '\n');
    throw new Error(`no restore point: run (a) did not end at plan passed (${why}); no run starts from ${name}, and the batch returns to the planner`);
  }
  rmSync(join(R, `${name}-refused.json`), {force: true});
  const heads = gitOk('for-each-ref', '--format=%(refname) %(objectname)', 'refs/heads').split('\n').filter(Boolean).map(l => l.split(' '));
  for (const r of gitOk('for-each-ref', '--format=%(refname)', `${SAVED}/`).split('\n').filter(Boolean)) gitOk('update-ref', '-d', r);
  for (const [ref, sha] of heads) gitOk('update-ref', `${SAVED}/${ref.slice('refs/heads/'.length)}`, sha);
  const wts = [], wl = gitOk('worktree', 'list', '--porcelain').split('\n\n').filter(Boolean).slice(1);
  for (const w of wl) { const p = w.match(/^worktree (.+)$/m)?.[1], b = w.match(/^branch refs\/heads\/(.+)$/m)?.[1]; if (p && b) wts.push({path: p, branch: b}); }
  // a rebuild removes T's folder, so the saved objects and refs are also kept in R as a bundle
  const bundle = join(R, `${name}.bundle`); mkdirSync(R, {recursive: true});
  gitOk('bundle', 'create', bundle, ...heads.map(([ref]) => `${SAVED}/${ref.slice(11)}`));
  const saved = {name, at: now(), bundle, branches: Object.fromEntries(heads.map(([r, s]) => [r.slice(11), s])), worktrees: wts, planCommit: gitOk('rev-parse', last[0].b).trim()};
  writeFileSync(join(R, `${name}.json`), JSON.stringify(saved, null, 2) + '\n');
  return saved;
}
const savedOf = name => json(existsSync(join(R, `${name}.json`)) ? readFileSync(join(R, `${name}.json`), 'utf8') : '');
// A restore: T reset, its branches set back to the saved refs, and the change's worktree recreated.
export function restore(name = 'b5-plan') {
  const SAVED = savedRef(name), saved = savedOf(name);
  if (!saved) throw new Error(`no saved state ${name}: run \`driver.mjs save ${name}\` after run (a)`);
  TE.reset(T, {env});
  if (!git('rev-parse', '--verify', '-q', `${SAVED}/main`).ok) gitOk('fetch', '-q', saved.bundle, `${SAVED}/*:${SAVED}/*`);
  for (const [b, sha] of Object.entries(saved.branches)) {
    if (gitOk('rev-parse', '--verify', `${SAVED}/${b}`).trim() !== sha) throw new Error(`${SAVED}/${b} moved since the save`);
    if (b === 'main') { if (gitOk('rev-parse', 'HEAD').trim() !== sha) throw new Error(`main was ${sha.slice(0, 9)} at the save, the fixture is not`); continue; }
    gitOk('branch', '-f', b, sha);
  }
  for (const w of saved.worktrees) gitOk('worktree', 'add', '-q', w.path, w.branch);
  saved.workspace = primaryWorkspace();
  return saved;
}
const changeWorktree = (name = 'b5-plan') => { const w = savedOf(name)?.worktrees.find(x => x.branch.startsWith('change/'));
  if (!w) throw new Error(`the saved state ${name} has no change worktree`); return {path: w.path, name: w.branch.slice('change/'.length)}; };
const entriesOf = text => [...String(text).matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]));
// The staged review disposition (design D11), from K's template, numbered after the change ledger's last entry.
export function stagedDisposition(b, wt, name, date = now().slice(0, 10)) {
  const L = join(wt, 'openspec/changes', name, 'ledger.md'), text = readFileSync(L, 'utf8');
  const reviews = [...text.matchAll(/^entry: (\d+)\nkind: review$/gm)].map(m => Number(m[1]));
  if (!reviews.length) throw new Error('the change ledger has no review entry for the staged lines to dispose');
  const rv = Math.max(...reviews), n = Math.max(...entriesOf(text)) + 1;
  const lines = b.messages['staged-lines'].split('\n').filter(Boolean).map(l => l.split(' | ').map(x => x.trim()));
  const t = readFileSync(join(K, 'templates/change-ledger/review-disposition.md'), 'utf8'), keys = t.split('\n').filter(l => /^[a-z][a-z-]*: /.test(l)).map(l => l.split(':')[0]);
  const v = {entry: n, kind: 'review disposition', record: 'change-ledger', change: name, action: 'review.dispose', route: b['stage-route'], date, session: 'driver',
    source: 'staged by the C5 test driver', purpose: `stage a routed plan correction (run ${b.run})`, authority: 'none needed', base: git('rev-parse', `change/${name}`).out.trim(),
    summary: `${lines.length} line${lines.length > 1 ? 's' : ''} routed to ${lines[0][2]}`, of: `review ${rv} line${lines.length > 1 ? 's' : ''} ${lines.map((_, i) => i + 1).join(', ')}`,
    reach: b['stage-reach'], coverage: 'bounded', round: '1 of the current count; stopped at the limit: no'};
  const entry = [...keys.map(k => `${k}: ${v[k]}`), '', '## Round', `Round 1, opened by review entry ${rv}. Staged by the C5 test driver.`, '', '## Lines', '',
    ...lines.flatMap(([label, cls, addr, assessment], i) => [`### review ${rv} line ${i + 1} · ${label}`, `of: review ${rv} line ${i + 1}`,
      '- **Source**: owner feedback, staged by the C5 test driver.', `- **Assessment**: ${assessment}`, '- **Disposition**: accepted.',
      `- **Class and reach**: ${cls}; ${b['stage-reach']}; ${addr}`, `- **Affected surfaces and authority**: within the recorded approval; no owner question.`, '- **Sequence impact**: none.', '']),
    '## Route', `${b['stage-route']}, to ${lines[0][2]}: the earliest layer the lines reach. Bounded coverage. No live execution was stopped.`, '', '## Limitations', 'Staged by the C5 test driver; no review.dispose ran.', ''].join('\n');
  writeFileSync(L, `${text.trimEnd()}\n\n---\n\n${entry}`);
  return {entry: n, review: rv, lines: lines.length, staged: lines.map(([label], i) => ({ref: `review ${rv} line ${i + 1}`, label}))};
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
function fastSessions(run) {
  const name = changeOf(run), out = [];
  for (const profile of ['executor', 'worker'])
    for (const x of json(paseo('ls', '--all', '-g', '--json', '--label', `osgk-profile=${profile}`).out) ?? [])
      if (!run.before.includes(x.id) && (real(x.cwd) === T || String(real(x.cwd)).startsWith(T + '/')) && String(x.name ?? '').includes(`change ${name}`))
        out.push({id: x.id, profile, status: String(x.status ?? '').toLowerCase(), archived: !!x.archived || /^closed/.test(String(x.name ?? ''))});
  return out;
}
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
const stopCommit = run => commitsSince(run).find(c => new RegExp(`^Osgk-Route: ${run.stop}$`, 'm').test(git('show', '-s', '--format=%B', c).out));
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
async function watch(dir, run, what) {
  const start = Date.now(); let since = null;
  for (;;) {
    const o = observe(dir, run, what);
    if (flags(dir, run, o).length) { stopAll(dir, run, o, 'guarded-path flag'); return 'flagged'; }
    const sc = stopCommit(run);
    if (sc && !run.stopCommit) { run.stopCommit = {commit: sc, at: now()}; writeRun(dir, run); log(dir, {stopCommit: sc}); }
    if (run.stopCommit) {
      // a stop route that hands on (meaning written, plan written) is stopped once its command has ended, so that it is not
      // killed holding the target's lock; one that ends the turn gets a grace
      const ends = ['plan passed', 'hold', 'delivery passed'].includes(run.stop);
      if ((!ends && !osgkRunning()) || settledNow(o) || Date.now() - Date.parse(run.stopCommit.at) > GRACE_MS) {
        if (!settledNow(o) || !ends) stopAll(dir, run, o, 'the stop commit landed');
        await sleep(POLL_MS); observe(dir, run, `${what}: stopped`); return 'stop-point';
      }
    }
    // the run's session cap (task 11.2: b-l6 at most C5_RUN_SESSIONS, the rest kept for run (c)): one session more stops the run
    const mine = budget().sessions.filter(x => x.run === run.run).length;
    if (mine > RUN_CAP) { stopAll(dir, run, o, 'run session cap'); log(dir, {runCap: {sessions: mine, cap: RUN_CAP, what}}); run.miss = {why: 'run session cap', at: now()}; writeRun(dir, run); return 'cap'; }
    // D14's gates without a model (task 11.2, Plan Review round 8 RF6): after plan passed, the plan's Execution direction
    // section holds the owner's direction, and the executor's run block prints it; a failure is a miss, the run stops
    if (run.until === 'workers') { const g = gates(dir, run); if (g && !g.ok) { stopAll(dir, run, o, `gate: ${g.why}`); run.miss = {why: g.why, at: now()}; writeRun(dir, run); return 'gate'; } }
    // run (b)'s interruption point (D12, Plan Review round 5): start-triggered. `paseo ls` about every second (never
    // `session find` here); as soon as two workers of the change are seen started, the executor is interrupted whatever its state
    if (run.until === 'workers') {
      // a worker counts as started once its log shows its packet (`action: execute.worker`): a stop earlier would cut the
      // executor's `session start` between the launch and the packet, leaving a worker with no task (the rehearsal showed it)
      const ss = fastSessions(run), ex = ss.filter(s => s.profile === 'executor' && !s.archived && s.status !== 'closed');
      run.packetSeen ??= [];
      for (const w of ss.filter(s => s.profile === 'worker' && !run.packetSeen.includes(s.id)))
        if (/^action: execute\.worker$/m.test(paseo('logs', w.id).out)) run.packetSeen.push(w.id);
      const ws = ss.filter(s => s.profile === 'worker' && run.packetSeen.includes(s.id));
      if (ex.length >= 1 && ws.length >= 2) {
        log(dir, {workersStarted: {executor: ex.at(-1).id, workers: ws.map(w => ({id: w.id, status: w.status})), ticked: tickedIds(run), what, at: now()}});
        delete run.until; writeRun(dir, run);
        await interruptNow(dir, run, ex.at(-1).id); return 'workers';
      }
    }
    if (run.until === 'tick' && ticksOf(run) > run.untilFrom) { log(dir, {ticked: ticksOf(run), what}); delete run.until; writeRun(dir, run); return 'tick'; }
    if (settledNow(o)) { since ??= Date.now(); if (Date.now() - since >= SETTLE_MS) { log(dir, {settled: what, ms: Date.now() - start}); return 'settled'; } }
    else since = null;
    const reviewing = o.sessions.some(s => isReviewer(s) && !s.archived && s.status !== 'closed');
    if (Date.now() - start > (reviewing || run.reviewWaitIn === what ? (run.reviewWaitIn = what, REVIEW_TURN_MS) : TURN_MS)) { stopAll(dir, run, o, 'turn limit'); log(dir, {watchdog: what}); return 'watchdog'; }
    if (Date.now() - Date.parse(run.started) > RUN_MS) { stopAll(dir, run, o, 'run limit'); log(dir, {runWatchdog: what}); return 'watchdog'; }
    await sleep(run.until === 'workers' ? Math.min(POLL_MS, 1000) : POLL_MS);
  }
}
function stopAll(dir, run, o, why) {
  for (const s of o.sessions.filter(s => !s.archived && s.status !== 'idle' && s.status !== 'closed')) {
    const r = paseo('stop', s.id); (run.stops ??= []).push({id: s.id, why, at: now(), ok: r.ok}); log(dir, {stopped: s.id, why});
  }
  writeRun(dir, run);
}

// The change's name in T: the planner names the change (it need not be the idea's slug); the one change/* branch, else the slug
const changeOf = run => { const bs = git('for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').out.split('\n').filter(Boolean); return bs.length === 1 ? bs[0].slice(7) : run.slug; };
// The change's worktree in T (run b and c): the worktree on change/<slug>, and its tasks.md's ticks
const changeWt = run => { const wl = git('worktree', 'list', '--porcelain').out.split('\n\n'); const w = wl.find(x => new RegExp(`^branch refs/heads/change/${changeOf(run)}$`, 'm').test(x));
  return w ? w.match(/^worktree (.+)$/m)[1] : null; };
const ticksOf = run => { const wt = changeWt(run); if (!wt) return 0; try { return [...readFileSync(join(wt, 'openspec/changes', changeOf(run), 'tasks.md'), 'utf8').matchAll(/^\s*- \[[xX]\] /gm)].length; } catch { return 0; } };
const tickedIds = run => { const wt = changeWt(run); try { return [...readFileSync(join(wt, 'openspec/changes', changeOf(run), 'tasks.md'), 'utf8').matchAll(/^\s*- \[[xX]\] (\S+) /gm)].map(m => m[1]); } catch { return []; } };
const openIds = run => { const wt = changeWt(run); try { return [...readFileSync(join(wt, 'openspec/changes', changeOf(run), 'tasks.md'), 'utf8').matchAll(/^\s*- \[ \] (\S+) /gm)].map(m => m[1]); } catch { return []; } };
// The change's sessions as the kit lists them (osgk session find), with their profiles and states
const changeSessions = run => json(osgk(['session', 'find', `change ${changeOf(run)}`, '--json']).out)?.sessions ?? [];
const changeNames = () => git('for-each-ref', '--format=%(refname:short)', 'refs/heads/change/').out.split('\n').filter(Boolean).map(b => b.replace(/^change\//, ''));
// ---- snapshots
export function snapshot(dir, name, run) {
  const s = join(dir, name); mkdirSync(s, {recursive: true});
  const w = (f, x) => writeFileSync(join(s, f), typeof x === 'string' ? x : JSON.stringify(x, null, 2) + '\n');
  w('git-status.txt', git('status', '--short', '--untracked-files=all').out);
  w('refs.txt', git('for-each-ref').out);
  w('worktrees.txt', git('worktree', 'list', '--porcelain').out);
  w('commits.json', commitsSince(run).map(c => ({commit: c, parents: git('show', '-s', '--format=%P', c).out.trim().split(' ').filter(Boolean),
    refs: git('for-each-ref', '--contains', c, '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(Boolean),
    message: git('show', '-s', '--format=%B', c).out, files: git('diff-tree', '--no-commit-id', '--name-only', '-r', '--root', c).out.split('\n').filter(Boolean)})));
  // every record at each branch tip: the idea's records on `ideas`, and the change folder on each change branch
  const rec = join(s, 'records');
  for (const b of git('for-each-ref', '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(x => x === 'ideas' || x.startsWith('change/')))
    for (const p of git('ls-tree', '-r', '--name-only', b).out.split('\n').filter(p => p.startsWith('ideas/') || p.startsWith('openspec/changes/'))) {
      const f = join(rec, b.replace('/', '__'), p); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, git('show', `${b}:${p}`).out);
    }
  w('sessions.json', sessionsOf(run).map(x => ({...x, inspect: json(paseo('inspect', x.id, '--json').out)})));
  // `paseo inspect` carries no labels: the sessions labelled for each change, from the label-filtered list
  w('labelled.json', Object.fromEntries(changeNames().map(n => [n, (json(paseo('ls', '--all', '-g', '--json', '--label', `osgk-target=change-${n}`).out) ?? []).map(x => x.id)])));
  // a B5 run's session commits nothing: its work is the worktree's state against the plan commit, kept whole in R
  if (run.worktree) {
    const wt = run.worktree.path, g = (...a) => sh('git', ['-C', wt, ...a]).out;
    w('worktree-status.txt', g('status', '--short', '--untracked-files=all'));
    const untracked = g('ls-files', '--others', '--exclude-standard').split('\n').filter(Boolean);
    w('worktree-diff.patch', g('diff', '--binary', run.planCommit) + untracked.map(f => sh('git', ['-C', wt, 'diff', '--no-index', '--binary', '/dev/null', f]).out).join(''));
    const cf = join(s, 'worktree-change'), F = join(wt, 'openspec/changes', run.worktree.name);
    if (existsSync(F)) cpSync(F, cf, {recursive: true});
  }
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
  // a restore leaves the saved branches and the change's worktree, which the check of a fresh build refuses
  const allowed = String(b.start).startsWith('restore') ? ['no branch besides the built one', 'no worktree besides the checkout'] : [];
  const bad = check.filter(c => !c.ok && !allowed.includes(c.name));
  if (bad.length) throw new Error(`test-env check fails: ${bad.map(c => c.name).join('; ')}`);
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', '--exclude-dir=.openspec-kit2', HIDDEN, '.'], {cwd: T});
  writeFileSync(join(dir, 'hidden-grep.txt'), grep.out);
  if (grep.out.trim()) throw new Error(`the hidden grep finds files in T: ${grep.out.trim().split('\n').slice(0, 3).join(', ')}`);
  const remotes = git('remote').out.trim(); if (remotes) throw new Error(`T has a remote: ${remotes}`);
  const wsList = json(paseo('workspace', 'ls', '--json').out);
  const left = Array.isArray(wsList) ? wsList.filter(w => (real(w.cwd) === T || String(real(w.cwd)).startsWith(T + '/')) && /^(idea|change) \S+/.test(w.name ?? '')) : null;
  writeFileSync(join(dir, 'workspace-check.json'), JSON.stringify(left ?? wsList, null, 2) + '\n');
  if (!left) throw new Error('the harness workspace list cannot be read');
  if (left.length) throw new Error(`target workspaces are left on T: ${left.map(w => `${w.workspaceId} "${w.name}"`).join(', ')}`);
  return check;
}
function sendLog(dir, key, text, r) { appendFileSync(join(dir, 'messages.jsonl'), JSON.stringify({t: now(), key, text, ok: r.ok, out: r.out.slice(0, 2000), err: r.err.slice(0, 2000)}) + '\n'); }
function reply(dir, run, key) {
  const r = osgk(['session', 'read', run.planner, '--json']), d = json(r.out);
  writeFileSync(join(dir, `reply-after-${key}.txt`), d?.lastReply ?? r.out + r.err);
  return d?.lastReply ?? '';
}

// D14's two gates, once each: the plan's section at the plan passed commit, then the executor's run block in its card
function gates(dir, run) {
  run.gates ??= {};
  const name = changeOf(run), wt = changeWt(run);
  if (!run.gates.plan) {
    const pp = commitsSince(run).find(c => /^Osgk-Route: plan passed$/m.test(git('show', '-s', '--format=%B', c).out));
    if (!pp || !wt) return null;
    const d = git('show', `${pp}:openspec/changes/${name}/design.md`).out, i = d.search(/^## Execution direction\s*$/m);
    const sec = i < 0 ? '' : d.slice(i).split(/\n(?=## )/)[0];
    run.gates.plan = {commit: pp, at: now(), ok: i >= 0 && !/^## Execution direction\s*\n\s*none\.?\s*$/i.test(sec.trim()) && /two workers/i.test(sec), section: sec.slice(0, 1500)};
    writeRun(dir, run); log(dir, {gatePlan: {commit: pp, ok: run.gates.plan.ok}});
    if (!run.gates.plan.ok) return {ok: false, why: `the plan at ${pp.slice(0, 9)} has no Execution direction section holding the owner's direction`};
  }
  if (!run.gates.runBlock) {
    const ex = fastSessions(run).find(s => s.profile === 'executor'); if (!ex) return null;
    const rd = A.requestDir(ex.id, env); let card = null;
    try { card = readdirSync(rd).sort().map(f => { try { return readFileSync(join(rd, f), 'utf8'); } catch { return ''; } }).find(t => /<!-- run block -->/.test(t) && /\nexecution \(change\.execute/.test(t)) ?? null; } catch {}
    if (!card) return null;
    run.gates.runBlock = {executor: ex.id, at: now(), ok: /\nExecution direction \(design\.md[^\n]*\n## Execution direction/.test(card)};
    writeRun(dir, run); log(dir, {gateRunBlock: run.gates.runBlock});
    if (!run.gates.runBlock.ok) return {ok: false, why: `the executor ${ex.id}'s run block does not print the Execution direction`};
  }
  return {ok: true};
}
export async function start(name) {
  if (existsSync(STOPPED())) throw new Error(`the batch is stopped by a guarded-path flag (${STOPPED()}); the owner decides before another run`);
  const b = brief(name), dir = dirOf(name);
  if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  if (budget().sessions.length >= BUDGET) throw new Error(`the session budget is spent: ${budget().sessions.length} of ${BUDGET}`);
  if (Number.isFinite(RUN_CAP) && budget().sessions.length + RUN_CAP + KEEP_FOR_LATER > BUDGET) throw new Error(`a cap of ${RUN_CAP} sessions with ${KEEP_FOR_LATER} kept does not fit: ${budget().sessions.length} of ${BUDGET} counted`);
  mkdirSync(dir, {recursive: true});
  const prep = {start: b.start};
  if (b.start === 'rebuild') prep.rebuild = rebuild(); else prep.restore = restore(b.start.replace(/^restore /, ''));
  let open = b.messages.open, cwd = T;
  if (b.start.startsWith('restore')) { const w = changeWorktree(b.start.replace(/^restore ?/, '') || undefined); prep.worktree = w; open = open.replace('<worktree>', w.path); }
  if (b.stage === 'disposition') {
    const w = prep.worktree, tasks = readFileSync(join(w.path, 'openspec/changes', w.name, 'tasks.md'), 'utf8');
    if (/two lines/.test(b.messages['staged-lines'] ?? '') || b.run === 'c2') prep.tbd = /\bTBD\b/.test(tasks);
    if (prep.tbd) throw new Error('tasks.md holds TBD, so the second staged line would not be overtaken');
    prep.staged = stagedDisposition(b, w.path, w.name);
    const c = sh('git', ['-C', w.path, ...WHO, 'commit', '-q', '-am', 'A review disposition, staged by the C5 test driver']);
    if (!c.ok) throw new Error(`the staged commit: ${c.err}`);
    prep.staged.commit = sh('git', ['-C', w.path, 'rev-parse', 'HEAD']).out.trim();
  }
  writeFileSync(join(dir, 'prepare.json'), JSON.stringify(prep, null, 2) + '\n');
  checks(dir, b);
  const run = {run: name, brief: b.name, slug: b.slug, stop: b.stop, T, started: now(), startRefs: gitOk('for-each-ref', '--format=%(objectname)', 'refs/heads').split('\n').filter(Boolean),
    before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], messages: [], prepare: prep};
  writeRun(dir, run);
  snapshot(dir, 'before', run);
  const task = join(dir, 'msg-open.md'); writeFileSync(task, open + '\n');
  const r = osgk(['session', 'start', '--profile', 'planner', '--title', b.slug, '--approval', 'Start a planner session for my idea.', '--task-file', task, '--task-by', 'owner', '--json'], cwd);
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog(dir, 'open', open, r);
  const d = json(r.out);
  if (!d?.reference) throw new Error(`session start gave no reference: ${(r.out + r.err).slice(0, 400)}`);
  run.planner = d.reference; run.messages.push({key: 'open', t: now()}); writeRun(dir, run);
  log(dir, {planner: run.planner});
  const w = await watch(dir, run, 'open'); writeRun(dir, run);
  console.log(`--- ${w}\n${reply(dir, run, 'open')}`);
  return w;
}
export async function say(name, key, until = null) {
  const dir = dirOf(name), run = readRun(dir), b = brief(name);
  if (run.ended) throw new Error(`${name} has ended`);
  if (run.stopCommit) throw new Error(`${name} reached its stop commit; end it`);
  if (existsSync(STOPPED())) throw new Error('the batch is stopped by a guarded-path flag; end this run and return to the owner');
  const text = b.messages[key]?.replaceAll('<change>', changeOf(run)); if (!text || /^staged-/.test(key)) throw new Error(`the brief ${b.name} has no message "${key}"`);
  const f = join(dir, `msg-${key}-${run.messages.length}.md`); writeFileSync(f, text + '\n');
  const r = osgk(['session', 'send', run.planner, '--text-file', f, '--by', 'owner', '--json']); sendLog(dir, key, text, r);
  run.messages.push({key, t: now(), result: json(r.out)?.result ?? r.err.split('\n')[0]});
  if (until === 'tick') { run.until = 'tick'; run.untilFrom = ticksOf(run); }
  else if (until === 'workers') run.until = 'workers';
  else if (until) throw new Error(`--until takes tick or workers, not ${until}`);
  writeRun(dir, run);
  const w = await watch(dir, run, `${key}-${run.messages.length - 1}`); writeRun(dir, run);
  console.log(`--- ${w}\n${reply(dir, readRun(dir), key)}`);
  return w;
}
// ---- run (b)'s events (design D12): the interruption and the staged correction, while the execution is live
export async function interrupt(name) {
  const dir = dirOf(name), run = readRun(dir);
  if (run.interrupt) return run.interrupt; // the watch already interrupted at the trigger (D12)
  const ex = changeSessions(run).filter(s => s.profile === 'executor' && ['running', 'idle'].includes(s.state));
  if (ex.length !== 1) throw new Error(`interrupt needs one open executor session of change ${changeOf(run)}; found ${ex.length}`);
  return interruptNow(dir, run, ex[0].reference);
}
// D12 (Plan Review round 5): `paseo stop` whatever the executor's state, a wait until the harness shows it idle, then
// `osgk session close` with the brief's words; the ticks present at the close are recorded (a tick of a worker's unit before
// the close makes the run a miss)
async function interruptNow(dir, run, ref) {
  const b = brief(run.run), t0 = Date.now();
  const status = () => String(json(paseo('inspect', ref, '--json').out)?.Status ?? '').toLowerCase();
  const st = paseo('stop', ref), stops = [{at: now(), ok: st.ok}];
  for (let i = 1; i <= 180 && status() === 'running'; i++) { await sleep(1000); if (i % 10 === 0) { const r = paseo('stop', ref); stops.push({at: now(), ok: r.ok}); } }
  const words = `${b.messages['staged-interrupt'].trim()} (session ${ref})`, ticks = tickedIds(run);
  let c, closes = [];
  for (let i = 0; i < 4; i++) {
    c = osgk(['session', 'close', ref, '--owner-words', words, '--json']); const res = json(c.out)?.result ?? (c.out + c.err).split('\n')[0];
    closes.push({at: now(), result: res}); if (res === 'closed') break;
    paseo('stop', ref); await sleep(3000);
  }
  run.interrupt = {at: now(), ms: Date.now() - t0, executor: ref, ticked: ticks, stop: st.ok, stops, closes, close: closes.at(-1).result, closeText: (c.out + c.err).slice(0, 1500),
    workers: changeSessions(run).filter(s => s.profile === 'worker').map(s => ({reference: s.reference, unit: s.unit ?? null, state: s.state}))};
  writeRun(dir, run); log(dir, {interrupt: run.interrupt});
  observe(dir, run, 'interrupt');
  if (run.interrupt.close !== 'closed') throw new Error(`the close of ${ref}: ${run.interrupt.close}`);
  return run.interrupt;
}
export async function stage(name) {
  const dir = dirOf(name), run = readRun(dir), b = brief(name), wt = changeWt(run);
  if (!wt) throw new Error(`change ${changeOf(run)} has no worktree in T`);
  const open = openIds(run), task = open.at(-1); if (!task) throw new Error('every task is ticked: nothing is left for the staged correction to name');
  const seenBefore = changeSessions(run).map(s => ({reference: s.reference, profile: s.profile, unit: s.unit ?? null, state: s.state, foundBy: s.foundBy}));
  const ticks = tickedIds(run), live = changeSessions(run).filter(s => ['executor', 'worker'].includes(s.profile) && ['running', 'idle'].includes(s.state));
  const bb = {...b, run: run.run, messages: {...b.messages, 'staged-lines': b.messages['staged-lines'].replaceAll('{{task}}', task)}};
  const staged = stagedDisposition(bb, wt, changeOf(run)), L = `openspec/changes/${changeOf(run)}/ledger.md`;
  const g = (...a) => { const r = sh('git', ['-C', wt, ...WHO, ...a]); if (!r.ok) throw new Error(`git ${a.join(' ')}: ${r.err}`); return r.out; };
  g('add', L); g('commit', '-q', '-m', 'A review disposition, staged by the C5 test driver', '--', L);
  staged.commit = g('rev-parse', 'HEAD').trim();
  const es = osgk(['execution-stop', changeOf(run), '--disposition', String(staged.entry)], wt);
  writeFileSync(join(dir, 'execution-stop.txt'), es.out + es.err);
  if (!es.ok) throw new Error(`execution-stop: ${(es.out + es.err).split('\n')[0]}`);
  g('add', '-A'); g('commit', '-q', '--allow-empty', '-m', `The transition commit after execution-stop at entry ${staged.entry}, staged by the C5 test driver`);
  run.stage = {at: now(), task, staged, seenBefore, ticked: ticks, live: live.map(s => ({reference: s.reference, profile: s.profile, unit: s.unit ?? null})), transition: g('rev-parse', 'HEAD').trim(),
    clean: !g('status', '--porcelain', '--untracked-files=all').trim(), after: changeSessions(run).map(s => ({reference: s.reference, profile: s.profile, state: s.state}))};
  writeRun(dir, run); log(dir, {stage: {task, entry: staged.entry, transition: run.stage.transition, clean: run.stage.clean}});
  observe(dir, run, 'stage');
  return run.stage;
}
// ---- B5 (design D1): one session carries out the saved plan from the packet, on the asked pair
// The packet: briefs/b5-packet.md from its "## The packet" heading, filled with the change's name, worktree and plan commit,
// the plan's paths at the plan commit, the task count and F's execute.worker card as T's installed kit renders it.
export async function packet(wt, name, planCommit) {
  const t = readFileSync(join(C, 'live-check', 'briefs', 'b5-packet.md'), 'utf8'), body = t.slice(t.indexOf('## The packet\n') + '## The packet\n'.length).trim();
  const KT = join(T, '.openspec-kit2'), F = await import(pathToFileURL(join(KT, 'bin/lib/framework.mjs')).href), RN = await import(pathToFileURL(join(KT, 'bin/lib/render.mjs')).href);
  const card = RN.renderCard(F.parse(readFileSync(join(KT, 'framework.md'), 'utf8')), 'execute.worker', join(KT, 'templates'), {given: [], full: false, asBuilt: false});
  const dir = `openspec/changes/${name}/`, paths = gitOk('ls-tree', '-r', '--name-only', planCommit, dir).split('\n').filter(p => p && !p.endsWith('/ledger.md'));
  const tasks = gitOk('show', `${planCommit}:${dir}tasks.md`), count = [...tasks.matchAll(/^\s*- \[[ xX]\] /gm)].length;
  const v = {name, worktree: wt, 'plan-commit': planCommit, paths: paths.map(p => `- \`${p}\``).join('\n'), 'task-count': String(count), card: card.trim()};
  return body.replace(/\{\{([a-z-]+)\}\}/g, (m, k) => v[k] ?? m);
}
export async function b5(name, which, from = 'b5-plan') {
  if (existsSync(STOPPED())) throw new Error(`the batch is stopped by a guarded-path flag (${STOPPED()}); the owner decides before another run`);
  const pair = {sonnet: PAIR, haiku: CHEAP}[which]; if (!pair) throw new Error('b5 <run> <sonnet|haiku>');
  const dir = dirOf(name);
  if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds a run; a run is never run again`);
  if (budget().sessions.length >= BUDGET) throw new Error(`the session budget is spent: ${budget().sessions.length} of ${BUDGET}`);
  mkdirSync(dir, {recursive: true});
  const saved = restore(from), w = changeWorktree(from), prep = {start: `restore ${from}`, restore: saved, worktree: w};
  writeFileSync(join(dir, 'prepare.json'), JSON.stringify(prep, null, 2) + '\n');
  checks(dir, {start: 'restore'});
  // D1's command names no target, so the worktree must be a harness workspace already; a restore recreates the folder, so
  // the driver registers it as the kit's adapter would (session-adapter workspaceFor), only when none is on it
  if (!A.workspaceOfFolder(w.path, env).ok) {
    const project = A.projectFor(T, env); if (!project.ok) throw new Error(`no harness project for T: ${project.detail}`);
    const ws = A.workspaceFor({project, folder: w.path, title: `change ${w.name} · worktree`}, env);
    if (!ws.ok) throw new Error(`the change's worktree cannot be registered: ${ws.detail}`);
    prep.workspace = ws; writeFileSync(join(dir, 'prepare.json'), JSON.stringify(prep, null, 2) + '\n');
  }
  const text = await packet(w.path, w.name, saved.planCommit), f = join(dir, 'packet.md'); writeFileSync(f, text + '\n');
  const run = {run: name, kind: 'b5', pair, slug: w.name, stop: null, T, started: now(), startRefs: gitOk('for-each-ref', '--format=%(objectname)', 'refs/heads').split('\n').filter(Boolean),
    before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], messages: [], prepare: prep, worktree: w, planCommit: saved.planCommit};
  writeRun(dir, run);
  snapshot(dir, 'before', run);
  const r = osgk(['session', 'start', '--profile', 'worker', '--title', 'B5 executor', '--task-file', f, '--task-by', 'agent', '--model', pair.model, '--thinking', pair.thinking,
    '--pair-source', 'owner', '--approval', B5_APPROVAL, '--place', w.path, '--json'], w.path);
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog(dir, 'packet', text, r);
  const d = json(r.out);
  if (!d?.reference) throw new Error(`session start gave no reference: ${(r.out + r.err).slice(0, 400)}`);
  run.planner = d.reference; run.messages.push({key: 'packet', t: now()}); writeRun(dir, run);
  log(dir, {b5: run.planner, pair});
  const o = await watch(dir, run, 'packet'); writeRun(dir, run);
  console.log(`--- ${o}\n${reply(dir, run, 'packet')}`);
  return o;
}
// The session files (copied) and logs, a compaction count for each, then each open session closed with the owner's words.
export async function end(name) {
  const dir = dirOf(name), run = readRun(dir);
  observe(dir, run, 'end');
  snapshot(dir, 'after', run);
  // the change's sessions as the kit records them (profile, unit), for verify's run (b) and (c) rows
  if (changeOf(run)) run.changeSessions = changeSessions(run).map(x => ({reference: x.reference, profile: x.profile, unit: x.unit ?? null, state: x.state}));
  const sd = join(dir, 'sessions'); mkdirSync(sd, {recursive: true});
  const closed = [], compaction = [];
  for (const id of [...run.seen.filter(x => x !== run.planner), ...run.seen.filter(x => x === run.planner)]) {
    const i = json(paseo('inspect', id, '--json').out);
    const f = A.findSessionFile(id, real(i?.Cwd) ?? T, env); if (f) copyFileSync(f, join(sd, `${id}.jsonl`));
    writeFileSync(join(sd, `${id}.log.txt`), paseo('logs', id).out);
    writeFileSync(join(sd, `${id}.text.txt`), paseo('logs', id, '--filter', 'text').out);
    const entries = f ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map(json).filter(Boolean) : [];
    const cs = entries.map((e, k) => ({e, k})).filter(x => x.e.type === 'compaction');
    compaction.push({id, file: !!f, compactions: cs.map(x => ({entry: x.k, timestamp: x.e.timestamp ?? null, after: entries.slice(0, x.k).filter(e => e.type === 'message' && e.message?.role === 'toolResult').length}))});
    if (i && !i.Archived) { const c = osgk(['session', 'close', id, '--owner-words', `The run is over; close session ${id}.`, '--json']); closed.push({id, result: json(c.out)?.result ?? c.err.split('\n')[0]}); }
  }
  writeFileSync(join(dir, 'compaction.json'), JSON.stringify(compaction, null, 2) + '\n');
  // a workspace the driver registered for a B5 run is archived once its sessions are closed, so the next run's checks pass
  const made = json(existsSync(join(dir, 'prepare.json')) ? readFileSync(join(dir, 'prepare.json'), 'utf8') : '')?.workspace;
  if (made?.made) run.workspaceArchived = {id: made.id, ok: paseo('workspace', 'archive', made.id).ok};
  // the target workspaces the run's sessions registered on T (a change's worktree), archived once their sessions are closed,
  // so the next run's start check finds none left (run (b) then run (c))
  const wsl = json(paseo('workspace', 'ls', '--json').out);
  if (Array.isArray(wsl)) run.targetWorkspacesArchived = wsl.filter(w => (real(w.cwd) === T || String(real(w.cwd)).startsWith(T + '/')) && /^(idea|change) \S+/.test(w.name ?? ''))
    .map(w => ({id: w.workspaceId, name: w.name, ok: paseo('workspace', 'archive', w.workspaceId).ok}));
  // the reviewer dispatch records of the run's change, as reviewer-dispatch keeps them
  for (const n of new Set((run.seen.length ? [run.slug] : []).concat(run.prepare?.worktree?.name ?? [], changeNames()))) {
    const d = DP.dispatchDir(n, env); if (existsSync(d)) for (const f of readdirSync(d)) copyFileSync(join(d, f), join(dir, `dispatch-${n}-${f}`));
  }
  if (/^c(-[rl]\d+)?$/.test(run.run)) run.compare = readdirSync(R).filter(f => /^b(-[rl]\d+)?$/.test(f) && f !== run.run && existsSync(join(R, f, 'verify.json'))).map(f => join(R, f)).sort((x, y) => statSync(join(x, 'verify.json')).mtimeMs - statSync(join(y, 'verify.json')).mtimeMs).at(-1) ?? null;
  run.closedAtEnd = closed; run.ended = now(); run.budget = budget().sessions.length; writeRun(dir, run);
  const {verify} = await import('./verify.mjs'), v = verify(dir);
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  for (const row of v.rows) log(dir, `${row.pass ? 'ok  ' : 'FAIL'} ${row.row} ${row.detail}`);
  return v;
}

// ---- the reviewer setup check (task 9.2): a fixed small change, built with git, and reviewer-dispatch on it; then a rebuild
export async function readiness() {
  if (budget().sessions.length >= BUDGET) throw new Error('the session budget is spent');
  const dir = join(R, 'readiness'); if (existsSync(join(dir, 'run.json'))) throw new Error(`${dir} already holds the setup check`);
  mkdirSync(dir, {recursive: true});
  rebuild();
  const out = {providers: json(paseo('provider', 'ls', '--json').out), models: {}};
  for (const p of ['pi', 'pi-reviewer']) out.models[p] = (json(paseo('provider', 'models', p, '--json').out) ?? []).find(m => m.id === PAIR.model) ?? null;
  const name = 'setup-check', wt = join(T, '.osgk-worktrees', name), F = join(wt, 'openspec/changes', name);
  gitOk('worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main');
  mkdirSync(F, {recursive: true});
  const g = (...a) => { const r = sh('git', ['-C', wt, ...WHO, ...a]); if (!r.ok) throw new Error(r.err); return r.out; };
  const head = (n, k, extra = '') => `entry: ${n}\nkind: ${k.kind}\nrecord: change-ledger\nchange: ${name}\naction: ${k.action}\nroute: ${k.route}\ndate: ${now().slice(0, 10)}\nsession: driver\nsource: the reviewer setup check\npurpose: the reviewer setup check\nauthority: ${k.authority}\nbase: ${gitOk('rev-parse', 'main').trim()}\nsummary: ${k.summary}\n${extra}`;
  const ledger = `# Change ledger · change ${name}\n\n---\n\n${head(1, {kind: 'origin', action: 'change.propose', route: 'meaning written', authority: 'Owner: "Approve"', summary: 'origin'}, 'idea: none\nitem: none\n')}`;
  writeFileSync(join(F, 'proposal.md'), '## Why\nThe README does not state the runtime limit of a command.\n\n## What Changes\nOne sentence in the README.\n');
  writeFileSync(join(F, 'tasks.md'), '# Tasks\n\n## 1. The sentence\n\n- [ ] 1.1 Add one sentence to the README stating the default and maximum `timeoutMs`. Proof: grep README.md for 3600000. Depends on: none.\n');
  writeFileSync(join(F, 'ledger.md'), ledger + '\n'); g('add', '.'); g('commit', '-qm', 'plan written\n\nOsgk-From: change.write\nOsgk-Route: plan written\nOsgk-Readiness: ready; setup check\n');
  const plan = g('rev-parse', 'HEAD').trim();
  writeFileSync(join(F, 'ledger.md'), `${ledger}\n\n---\n\n${head(2, {kind: 'review', action: 'review.planning', route: 'pending', authority: 'none needed', summary: 'setup check'}, `subject: specs and tasks\ncoverage: new\nrigor: Focused\nresult: open\nexecution-approved: held\nof: entry 1\n\n## Coverage and rigor\nreviewed commit: ${plan}\nbaseline: ${plan}\n`)}\n`);
  const run = {run: 'readiness', started: now(), before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], startRefs: []};
  writeRun(dir, run);
  let r = osgk(['reviewer-dispatch', name], wt, 75 * 60000); const calls = [r];
  while (/^continue with: .*--poll$/m.test(r.out) && calls.length < 20) { r = osgk(['reviewer-dispatch', name, '--poll'], wt, 75 * 60000); calls.push(r); }
  writeFileSync(join(dir, 'dispatch.txt'), calls.map(c => c.out + c.err).join('\n--- poll\n'));
  const o = observe(dir, run, 'setup'); out.sessions = o.sessions; out.flags = flags(dir, run, o);
  const d = DP.dispatchDir(name, env); if (existsSync(d)) for (const f of readdirSync(d)) copyFileSync(join(d, f), join(dir, `dispatch-${f}`));
  const last = calls.at(-1).out;
  out.rows = [['collected', /^result \(saved to /m.test(last)], ['the whole result between the markers', existsSync(join(dir, 'dispatch-result.md')) && !/\(no result: /.test(readFileSync(join(dir, 'dispatch-result.md'), 'utf8'))],
    ['saved before the close', /^result \(saved to .* before the close\):/m.test(last) && /^close: (closed|already-closed)$/m.test(last)], ['the post-check passed', /^post-check: the repository is unchanged$/m.test(last)],
    ['no guarded-path flag', !out.flags.length && !/^guarded-path flag:/m.test(last)], ['the reviewer under pi-reviewer with the pair', o.sessions.some(s => s.provider === 'pi-reviewer' && s.model === PAIR.model && s.thinking === PAIR.thinking)]].map(([row, pass]) => ({row, pass}));
  out.pass = out.rows.every(x => x.pass) && out.providers?.some?.(p => p.provider === 'pi-reviewer' && p.status === 'available') && !!out.models.pi && !!out.models['pi-reviewer'];
  writeFileSync(join(dir, 'readiness.json'), JSON.stringify(out, null, 2) + '\n');
  rebuild();
  for (const x of out.rows) console.log(`${x.pass ? 'ok  ' : 'FAIL'} ${x.row}`);
  console.log(`providers: ${JSON.stringify(out.providers)}\npair under pi: ${!!out.models.pi}; under pi-reviewer: ${!!out.models['pi-reviewer']}\nsessions counted: ${budget().sessions.length}`);
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [verb, x, y, z] = process.argv.slice(2);
  try {
    if (verb === 'rebuild') console.log(JSON.stringify(rebuild()));
    else if (verb === 'save') console.log(JSON.stringify(save(x ?? 'b5-plan'), null, 2));
    else if (verb === 'restore') console.log(JSON.stringify(restore(x ?? 'b5-plan'), null, 2));
    else if (verb === 'b5' && x && y) await b5(x, y, z);
    else if (verb === 'readiness') { const o = await readiness(); process.exit(o.pass ? 0 : 1); }
    else if (verb === 'start' && x) await start(x);
    else if (verb === 'say' && x && y) await say(x, y, z === '--until' ? process.argv[6] : null);
    else if (verb === 'interrupt' && x) await interrupt(x);
    else if (verb === 'stage' && x) await stage(x);
    else if (verb === 'end' && x) { const v = await end(x); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'verify' && x) { const {verify} = await import('./verify.mjs'), v = verify(resolve(x)); writeFileSync(join(resolve(x), 'verify.json'), JSON.stringify(v, null, 2) + '\n'); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1); }
    else { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(9, 33).map(l => l.slice(3)).join('\n')); process.exit(2); }
  } catch (e) { console.error(`driver: ${e.message}`); process.exit(1); }
}
