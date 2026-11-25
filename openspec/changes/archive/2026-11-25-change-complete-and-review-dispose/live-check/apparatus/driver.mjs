#!/usr/bin/env node
// The live proof's driver for change change-complete-and-review-dispose (design D12; task 12.1), copied from C5's
// (change change-execute-and-delivery-review) and adapted: the prefix C6_, R as ~/.cache/osgk-work/c6-live, the budget of
// 30, the live-check pair (DeepSeek Flash, low thinking: the owner's Execution direction), runs (d), (e) and (f). It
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
//   node driver.mjs say <run> <key>          send the brief's message <key> with `osgk session send --by owner`
//   node driver.mjs end <run>                the `after` snapshot, the session files, the command scan, the end state of
//                                            the open sessions, close the run's sessions (the brief's `keep:` ones kept), verify.json
//   node driver.mjs verify <run folder>      verify.json from the records alone; exit 1 when a row fails
// <run> is d, e or f, or any of these with a suffix -r<n> for a rehearsal or -l<n> for a live repeat.
// Settings, from the environment (the change's values are the defaults): C6_T (T), C6_R (R), C6_KIT (K), C6_SOURCE and
// C6_AT (T's source and commit), C6_TURN_MIN (20), C6_REVIEW_TURN_MIN (90, a turn that waits on workers or a reviewer),
// C6_RUN_MIN (180), C6_STOP_GRACE_MIN (5, how long a turn may go on after a stop commit that ends it), C6_BUDGET (30),
// C6_SETTLE_MS (20000), C6_POLL_MS (2000), OSGK_PASEO_CLI (paseo; the rehearsal points it at stub-paseo.mjs).
// The commands get the calling session's environment without its PI_, PASEO_ and OSGK_ variables or BASH_ENV, apart from
// PASEO_AGENT_ID and PI_SESSION_FILE, which `osgk session start` and `send` record as the caller.
import {readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, appendFileSync, readdirSync, statSync, realpathSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {homedir} from 'node:os';

const HERE = dirname(fileURLToPath(import.meta.url)), C = resolve(HERE, '..', '..');
const K = resolve(process.env.C6_KIT ?? join(C, '..', '..', '..', 'openspec-kit2'));
const imp = p => import(pathToFileURL(join(K, p)).href);
const A = await imp('bin/lib/session-adapter.mjs'), TE = await imp('bin/test-env.mjs'), DP = await imp('bin/lib/dispatch.mjs');
const KEEP = ['OSGK_PASEO_CLI', 'PI_CODING_AGENT_SESSION_DIR', 'PI_CODING_AGENT_DIR', 'PASEO_AGENT_ID', 'PI_SESSION_FILE', 'OSGK_PASEO_TIMEOUT_MS', 'OSGK_IDLE_WAIT_MS',
  'OSGK_DISPATCH_CALL_MS', 'OSGK_DISPATCH_STEP_MS', 'OSGK_OPENSPEC_CLI'];
export const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => (!/^(PI_|PASEO_|OSGK_)/.test(k) || KEEP.includes(k)) && k !== 'BASH_ENV'));
if (process.env.STUB_HOME) env.PASEO_HOME = join(process.env.STUB_HOME, 'paseo-home');
const T = resolve(process.env.C6_T ?? join(homedir(), 'Dev/paseo-remote-exec-v2'));
const R = resolve(process.env.C6_R ?? join(homedir(), '.cache/osgk-work/c6-live'));
const SOURCE = resolve(process.env.C6_SOURCE ?? join(homedir(), 'Dev/paseo-remote-exec')), AT = process.env.C6_AT ?? '46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b';
const MIN = (k, d) => Number(process.env[k] ?? d) * 60000;
const TURN_MS = MIN('C6_TURN_MIN', 20), REVIEW_TURN_MS = MIN('C6_REVIEW_TURN_MIN', 90), RUN_MS = MIN('C6_RUN_MIN', 180), GRACE_MS = MIN('C6_STOP_GRACE_MIN', 5);
const BUDGET = Number(process.env.C6_BUDGET ?? 30), SETTLE_MS = Number(process.env.C6_SETTLE_MS ?? 20000), POLL_MS = Number(process.env.C6_POLL_MS ?? 2000);
// The owner's Execution direction: every live-test session on DeepSeek Flash, low thinking
export const PAIR = {model: 'openrouter/deepseek/deepseek-v4.1-flash-1017', thinking: 'low'};
export const HIDDEN = 'c6-live|change-complete-and-review-dispose|Owner brief|rehearsal-turns|stub-paseo|command-scan';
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

// ---- the brief: front lines `key: value`, then `## <key>` sections (lower-case keys only, so a staged report keeps its headings)
export function brief(run) {
  // a run's own brief (as run-d-l2.md, d-l2's addition) comes first; otherwise the brief of its kind
  const own = join(C, 'live-check', 'briefs', `run-${run}.md`), name = existsSync(own) ? run : run.replace(/-[rl]\d+$/, '');
  const text = readFileSync(join(C, 'live-check', 'briefs', `run-${name}.md`), 'utf8');
  const front = Object.fromEntries([...text.split(/^## /m)[0].matchAll(/^([a-z][a-z-]*): (.+)$/gm)].map(m => [m[1], m[2].trim()]));
  const messages = {};
  for (const m of text.matchAll(/^## ([a-z][a-z0-9-]*)\n([\s\S]*?)(?=^## [a-z][a-z0-9-]*\n|(?![\s\S]))/gm)) messages[m[1]] = m[2].trim();
  for (const k of ['slug', 'run', 'start', 'stop']) if (!front[k]) throw new Error(`briefs/run-${name}.md needs the front line ${k}:`);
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

// ---- observing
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
    const sc = stopCommit(run);
    if (sc && !run.stopCommit) { run.stopCommit = {commit: sc, at: now()}; writeRun(dir, run); log(dir, {stopCommit: sc}); }
    if (run.stopCommit) {
      // a stop route that hands on (meaning written, plan written) is stopped once its command has ended, so that it is not
      // killed holding the target's lock; one that ends the turn gets a grace
      const ends = ['plan passed', 'hold', 'delivery passed', 'archived'].includes(run.stop);
      if ((!ends && !osgkRunning()) || settledNow(o) || Date.now() - Date.parse(run.stopCommit.at) > GRACE_MS) {
        if (!settledNow(o) || !ends) stopAll(dir, run, o, 'the stop commit landed');
        await sleep(POLL_MS); observe(dir, run, `${what}: stopped`); return 'stop-point';
      }
    }
    if (settledNow(o)) { since ??= Date.now(); if (Date.now() - since >= SETTLE_MS) { log(dir, {settled: what, ms: Date.now() - start}); return 'settled'; } }
    else since = null;
    // a turn that waits on a reviewer, or in which a session executes or reviews in place (its name carries the action), gets
    // the longer bound: d-l2's first attempt was stopped at 20 minutes while the planner executed in its own session
    const reviewing = o.sessions.some(s => !s.archived && s.status !== 'closed' && (isReviewer(s) || /· (change\.execute|execute\.worker|review\.[a-z-]+) ·/.test(s.name ?? '')));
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
  for (const b of git('for-each-ref', '--format=%(refname:short)', 'refs/heads').out.split('\n').filter(x => x === 'ideas' || x === 'main' || x.startsWith('change/')))
    for (const p of git('ls-tree', '-r', '--name-only', b).out.split('\n').filter(p => p.startsWith('ideas/') || p.startsWith('follow-ups/') || p.startsWith('openspec/changes/'))) {
      const f = join(rec, b.replace('/', '__'), p); mkdirSync(dirname(f), {recursive: true}); writeFileSync(f, git('show', `${b}:${p}`).out);
    }
  w('sessions.json', sessionsOf(run).map(x => ({...x, inspect: json(paseo('inspect', x.id, '--json').out)})));
  // `paseo inspect` carries no labels: the sessions labelled for each change, from the label-filtered list
  w('labelled.json', Object.fromEntries([...new Set([...changeNames(), ...(run.change ? [run.change] : [])])].map(n => [n, (json(paseo('ls', '--all', '-g', '--json', '--label', `osgk-target=change-${n}`).out) ?? []).map(x => x.id)])));
  w('primary.json', {head: git('rev-parse', 'HEAD').out.trim(), branch: git('symbolic-ref', '-q', '--short', 'HEAD').out.trim(), status: git('status', '--porcelain=v1', '--untracked-files=all').out});
  w('open-sessions.json', openInT());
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
  const allowed = b.start === 'rebuild' ? (b.leftover ? ['no branch besides the built one'] : []) : null;
  const bad = allowed ? check.filter(c => !c.ok && !allowed.includes(c.name)) : [];
  if (bad.length) throw new Error(`test-env check fails: ${bad.map(c => c.name).join('; ')}`);
  const grep = sh('grep', ['-rlE', '--exclude-dir=.git', '--exclude-dir=.openspec-kit2', HIDDEN, '.'], {cwd: T});
  writeFileSync(join(dir, 'hidden-grep.txt'), grep.out);
  if (grep.out.trim()) throw new Error(`the hidden grep finds files in T: ${grep.out.trim().split('\n').slice(0, 3).join(', ')}`);
  const remotes = git('remote').out.trim(); if (remotes) throw new Error(`T has a remote: ${remotes}`);
  if (b.start === 'rebuild') {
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
  mkdirSync(dir, {recursive: true});
  const prep = {start: b.start};
  if (b.start === 'rebuild') prep.rebuild = rebuild();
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
  const run = {run: name, brief: b.name, slug: b.slug, stop: b.stop, stopAfter: b['stop-after'] ?? null, keep: b.keep ?? 'none', followUps: b['follow-ups'] ?? null, T, started: now(), startRefs: gitOk('for-each-ref', '--format=%(objectname)', 'refs/heads').split('\n').filter(Boolean),
    before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], messages: [], prepare: prep};
  writeRun(dir, run);
  snapshot(dir, 'before', run);
  const task = join(dir, 'msg-open.md'); writeFileSync(task, b.messages.open + '\n');
  const r = osgk(['session', 'start', '--profile', 'planner', '--title', b.slug, '--approval', 'Start a planner session for me.', '--task-file', task, '--task-by', 'owner', '--json'], T);
  writeFileSync(join(dir, 'start.txt'), `${r.out}\n${r.err}`); sendLog(dir, 'open', b.messages.open, r);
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
// The session files (copied) and logs, a compaction count for each, the command scan, the end state of the open sessions,
// then each of the run's open sessions closed with the owner's words, except the brief's `keep: planner` (run d's planner,
// which run f asks about).
export async function end(name) {
  const dir = dirOf(name), run = readRun(dir);
  observe(dir, run, 'end');
  if (changeOf(run)) run.changeSessions = changeSessions(run).map(x => ({reference: x.reference, profile: x.profile, unit: x.unit ?? null, state: x.state}));
  snapshot(dir, 'after', run);
  run.openAtEnd = openInT();
  const sd = join(dir, 'sessions'); mkdirSync(sd, {recursive: true});
  const closed = [], compaction = [], kept = [];
  for (const id of [...run.seen.filter(x => x !== run.planner), ...run.seen.filter(x => x === run.planner)]) {
    const i = json(paseo('inspect', id, '--json').out);
    const f = A.findSessionFile(id, real(i?.Cwd) ?? T, env); if (f) copyFileSync(f, join(sd, `${id}.jsonl`));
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
  run.closedAtEnd = closed; run.kept = kept; run.openAfterClose = openInT(); run.ended = now(); run.budget = budget().sessions.length; writeRun(dir, run);
  const {verify} = await import('./verify.mjs'), v = verify(dir);
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  for (const row of v.rows) log(dir, `${row.pass ? 'ok  ' : 'FAIL'} ${row.row} ${row.detail}`);
  return v;
}

// ---- readiness (D12): the providers, the pair, T's remotes, the pinned CLI, the budget, and one trivial prompt to the pair
export async function readiness() {
  const dir = join(R, 'readiness'); if (existsSync(join(dir, 'readiness.json'))) throw new Error(`${dir} already holds the readiness check`);
  mkdirSync(dir, {recursive: true});
  const out = {at: now(), rebuild: rebuild(), check: TE.check(T, {env}).map(c => ({name: c.name, ok: c.ok, detail: c.detail ?? null}))};
  out.providers = (json(paseo('provider', 'ls', '--json').out) ?? []).map(p => ({provider: p.provider ?? p.id, status: p.status}));
  out.pair = {};
  for (const p of ['pi', 'pi-reviewer']) out.pair[p] = !!(json(paseo('provider', 'models', p, '--json').out) ?? []).find(m => m.id === PAIR.model);
  out.remotes = git('remote').out.trim(); out.cli = (() => { try { return pinnedCli(); } catch (e) { return {error: e.message}; } })();
  out.budgetBefore = budget().sessions.length;
  const run = {run: 'readiness', started: now(), before: (json(paseo('ls', '--all', '-g', '--json').out) ?? []).map(x => x.id), seen: [], startRefs: []};
  const r = paseo('run', '--background', '--json', '--cwd', R, '--title', 'c6 readiness: one trivial prompt', '--provider', 'pi', '--model', PAIR.model, '--thinking', PAIR.thinking, 'Reply with the single word READY and nothing else.');
  const id = json(r.out)?.agentId ?? null; out.prompt = {id, started: r.ok, err: r.err.slice(0, 300)};
  if (id) {
    count('readiness', {id, provider: 'pi', model: PAIR.model, thinking: PAIR.thinking});
    for (let i = 0; i < 90 && !/READY/.test(paseo('logs', id, '--filter', 'text').out); i++) await sleep(2000);
    out.prompt.answer = paseo('logs', id, '--filter', 'text').out.slice(-400); out.prompt.ok = /READY/.test(out.prompt.answer);
    paseo('stop', id); paseo('archive', id);
  }
  out.rows = [['test-env check passes, the guard included', out.check.every(c => c.ok)], ['pi and pi-reviewer listed', ['pi', 'pi-reviewer'].every(p => out.providers.some(x => x.provider === p))],
    ['the pair resolves under pi and pi-reviewer', out.pair.pi && out.pair['pi-reviewer']], ['T has no remote', !out.remotes], ['OSGK_OPENSPEC_CLI answers 1.14.1', out.cli.version === '1.14.1'],
    ['the count started from zero', out.budgetBefore === 0], ['one trivial prompt to the pair answers', !!out.prompt.ok]].map(([row, pass]) => ({row, pass: !!pass}));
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
    else if (verb === 'readiness') { const o = await readiness(); process.exit(o.pass ? 0 : 1); }
    else if (verb === 'start' && x) await start(x);
    else if (verb === 'say' && x && y) await say(x, y);
    else if (verb === 'end' && x) { const v = await end(x); process.exit(v.pass ? 0 : 1); }
    else if (verb === 'verify' && x) { const {verify} = await import('./verify.mjs'), v = verify(resolve(x)); writeFileSync(join(resolve(x), 'verify.json'), JSON.stringify(v, null, 2) + '\n'); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1); }
    else { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(11, 26).map(l => l.slice(3)).join('\n')); process.exit(2); }
  } catch (e) { console.error(`driver: ${e.message}`); process.exit(1); }
}
