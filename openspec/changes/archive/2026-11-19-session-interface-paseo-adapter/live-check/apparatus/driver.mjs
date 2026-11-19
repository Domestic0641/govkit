#!/usr/bin/env node
// The live check's driver (live-check.md, sections 3 and 6 to 11). Runs one scenario and keeps its records in R/<scenario>/.
//   node driver.mjs <SETUP-OK | S-1 .. S-5 | V> [--t2 <dir>] [--b <dir>] [--r <dir>] [--kit <dir>] [--paseo <bin>]
//     [--sessions <dir>] [--tmp <dir>] [--turn-ms n] [--scenario-ms n] [--notice-ms n] [--poll-ms n] [--call-ms n] [--no-reset]
// The defaults are the live ones; the rehearsal passes the stub `paseo`, a scratch checkout and short limits.
// Every command it runs has the calling session's PI_, PASEO_ and OSGK_ variables removed (TE, section 6).
import {spawnSync} from 'node:child_process';
import {appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import {join, dirname, resolve, basename} from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath, pathToFileURL} from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), H = homedir();
const argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : d; };
const SC = argv[0];
const T2 = resolve(opt('--t2', join(H, 'Dev/remote-exec-sessions'))), B = resolve(opt('--b', join(H, 'Dev/remote-exec-baseline')));
const WT = `${T2}-compress-command-output`, R = resolve(opt('--r', join(H, '.cache/osgk-work/sa-live')));
const KIT = resolve(opt('--kit', join(T2, '.openspec-kit2')));
const LIM = {turn: +opt('--turn-ms', 600000), scenario: +opt('--scenario-ms', 1800000), notice: +opt('--notice-ms', 300000),
  poll: +opt('--poll-ms', 2000), call: +opt('--call-ms', 60000), batch: 6 * 3600000};
const PAIR = {model: 'claude-bridge/claude-sonnet-5-5', thinking: 'low'};
const IDEA = 'idea one-call-output-compression', CHANGE = 'change compress-command-output';
const SCENARIOS = ['SETUP-OK', 'S-1', 'S-2', 'S-3', 'S-4', 'S-5', 'V', 'V-again'];
if (!SCENARIOS.includes(SC)) { console.error(`usage: driver.mjs <${SCENARIOS.join(' | ')}> [options]`); process.exit(2); }

const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI|PASEO|OSGK)_/.test(k)));
if (argv.includes('--paseo')) env.OSGK_PASEO_CLI = resolve(opt('--paseo'));
if (argv.includes('--sessions')) env.PI_CODING_AGENT_SESSION_DIR = resolve(opt('--sessions'));
if (argv.includes('--tmp')) env.TMPDIR = resolve(opt('--tmp'));
env.OSGK_PASEO_TIMEOUT_MS = String(LIM.call);
const PASEO = env.OSGK_PASEO_CLI || 'paseo';
const AD = await import(pathToFileURL(join(KIT, 'bin/lib/session-adapter.mjs')).href);
const {sessionName} = await import(pathToFileURL(join(KIT, 'bin/lib/label.mjs')).href);

const OUT = join(R, SC); mkdirSync(OUT, {recursive: true});
const t0 = Date.now(), sleep = ms => new Promise(r => setTimeout(r, ms));
const log = (o) => appendFileSync(join(OUT, 'driver.jsonl'), JSON.stringify({t: new Date().toISOString(), ...o}) + '\n');
const run = (cmd, args, cwd) => { const r = spawnSync(cmd, args, {cwd, env, encoding: 'utf8', timeout: LIM.call, killSignal: 'SIGKILL'}); return {ok: r.status === 0, out: r.stdout ?? '', err: (r.stderr || r.error?.message || '').trim(), hung: !!r.error || r.signal != null}; };
const paseo = (...a) => run(PASEO, a);
const json = r => { try { return JSON.parse(r.out); } catch { return null; } };
class Stop extends Error {}

// The batch watchdog: R/batch-start holds the first scenario's start.
const bs = join(R, SC === 'V-again' ? 'batch-start-V-again' : 'batch-start');
if (!existsSync(bs)) writeFileSync(bs, String(t0));
const batchStart = +readFileSync(bs, 'utf8');
const check = what => {
  if (Date.now() - batchStart > LIM.batch) throw new Stop(`batch watchdog (6 hours) at ${what}`);
  if (Date.now() - t0 > LIM.scenario) throw new Stop(`scenario watchdog at ${what}`);
};

// ---- the agents of this scenario ----
const inB = SC === 'V' || SC === 'V-again';
const roots = inB ? [B] : [T2, WT];
const known = new Set(), messages = {}, ownerSteps = [];
let phase = SC;
const real = p => p && p.replace(/^~(?=\/)/, H);
function listOurs() {
  const l = json(paseo('ls', '--all', '--json'));
  if (!Array.isArray(l)) return null;
  return l.filter(a => roots.some(r => real(a.cwd)?.startsWith(r)));
}
function inspect(id) { const r = paseo('inspect', id, '--json'); return r.hung ? {hung: true} : json(r); }
// Agents created by this scenario: those listed in its folders that were not listed when it began. `paseo ls --all` omits
// archived agents, so every wait loop calls ours(), and a known agent stays known.
const before = new Set((listOurs() ?? []).map(a => a.id));
function ours() { for (const a of listOurs() ?? []) if (!before.has(a.id)) known.add(a.id); return [...known]; }

function agentFile(id) {
  const root = join(H, '.paseo/agents');
  const walk = d => { let out = null; try { for (const f of readdirSync(d)) { const p = join(d, f); if (f === `${id}.json`) return p; if (statSync(p).isDirectory()) out = out ?? walk(p); } } catch {} return out; };
  return existsSync(root) ? walk(root) : null;
}
// The records of section 11, after every step.
let stepNo = 0;
const launchedAt = new Map();
function snapshot(step) {
  const dir = join(OUT, phase, `${String(++stepNo).padStart(2, '0')}-${step}`); mkdirSync(dir, {recursive: true});
  const agents = ours().map(id => {
    const i = inspect(id), f = agentFile(id);
    let file = null; try { file = f ? JSON.parse(readFileSync(f, 'utf8')) : null; } catch {}
    return {id, name: i?.Name, workspace: file?.workspaceId ?? null, folder: i?.Cwd, parent: i?.ParentAgentId ?? null,
      pair: i ? `${i.Model} ${i.Thinking}` : null, status: i?.Status, archived: i?.Archived, labels: file?.labels ?? null, inspect: i};
  });
  writeFileSync(join(dir, 'agents.json'), JSON.stringify(agents, null, 2));
  writeFileSync(join(dir, 'ls.json'), paseo('ls', '--all', '--json').out);
  const rr = AD.requestRoot(env), listing = [];
  const walk = d => { try { for (const f of readdirSync(d)) { const p = join(d, f); const s = statSync(p); listing.push(`${p.slice(rr.length + 1)}${s.isDirectory() ? '/' : ` ${s.size}`}`); if (s.isDirectory()) walk(p); } } catch {} };
  walk(rr); writeFileSync(join(dir, 'requests.txt'), listing.join('\n') + '\n');
  const g = inB ? run('git', ['-C', B, 'log', '--format=%H %ci%n%B%x1e', 'main', '--'], B)
    : run('git', ['-C', T2, 'log', '--format=%H %ci %D%n%B%x1e', 'main', 'ideas', 'change/compress-command-output', '--'], T2);
  writeFileSync(join(dir, 'git-log.txt'), g.out);
  log({step, dir, agents: agents.map(a => `${a.id} ${a.status}`)});
  return agents;
}

// ---- the session files: copies, and each test session's tool calls ----
function sessionFiles() {
  const root = AD.sessionsRoot(env), out = [];
  let dirs = []; try { dirs = readdirSync(root); } catch { return out; }
  for (const d of dirs) { let fs = []; try { fs = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')); } catch { continue; }
    for (const f of fs) { const p = join(root, d, f); try { if (statSync(p).mtimeMs < t0) continue;
      const first = JSON.parse(readFileSync(p, 'utf8').split('\n')[0]); if (roots.some(r => (first.cwd ?? '').startsWith(r))) out.push(p); } catch {} } }
  return out;
}
const text = c => Array.isArray(c) ? c.map(x => x.text ?? '').join('') : String(c ?? '');
function keepSessions() {
  const dir = join(OUT, 'sessions'); mkdirSync(dir, {recursive: true});
  for (const p of sessionFiles()) {
    copyFileSync(p, join(dir, basename(p)));
    const calls = [];
    for (const line of readFileSync(p, 'utf8').split('\n')) { let e; try { e = JSON.parse(line); } catch { continue; }
      const m = e.message; if (e.type !== 'message' || !m) continue;
      if (m.role === 'user') calls.push({t: e.timestamp, user: text(m.content).slice(0, 2000)});
      if (m.role === 'assistant') for (const c of m.content ?? []) if (c.type === 'toolCall') calls.push({t: e.timestamp, call: c.name, args: c.arguments});
      if (m.role === 'toolResult') calls.push({t: e.timestamp, result: m.toolName, out: text(m.content).slice(0, 8000)}); }
    writeFileSync(join(dir, basename(p, '.jsonl') + '.tools.jsonl'), calls.map(c => JSON.stringify(c)).join('\n') + '\n');
  }
}

// ---- turns ----
// The number of user messages in the session's file: a new one is a new turn. null without a file (the stub).
function turns(id, place) { const f = AD.findSessionFile(id, place, env); if (!f) return null;
  return readFileSync(f, 'utf8').split('\n').filter(l => l.includes('"role":"user"')).length; }
// A turn has ended when the session is idle and it ran, or its file gained a turn, or, for the launch (no `from`), Paseo
// updated it after `since`, the time before the launch: the holding turn can end before the wait begins.
async function waitTurnEnd(id, what, {place = null, from = null, since = Date.now()} = {}) {
  const start = Date.now(); let seenRunning = false;
  for (;;) {
    check(what);
    if (Date.now() - start > LIM.turn) throw new Stop(`turn watchdog (${LIM.turn} ms) at ${what}`);
    const i = inspect(id), n = place ? turns(id, place) : null; ours();   // a short-lived session is seen while it lives
    if (i?.Status === 'running') seenRunning = true;
    if (i?.Status === 'idle' && (seenRunning || (from !== null && n !== null && n > from) || (from === null && i.UpdatedAt && Date.parse(i.UpdatedAt) > since))) { log({turnEnded: id, what, ms: Date.now() - start}); return; }
    if (i?.Status === 'closed' || i?.Archived) { log({turnEnded: id, what, closed: true}); return; }
    await sleep(LIM.poll);
  }
}
const sent = ({n, since}) => ({from: n ?? Infinity, since});
async function send(id, name, place) {
  const file = join(HERE, 'messages', `${name}.md`), t = new Date().toISOString();
  const n = place ? turns(id, place) : null, since = Date.now();
  const r = paseo('send', id, '--prompt-file', file, '--no-wait');
  messages[phase] = (messages[phase] ?? 0) + 1;
  appendFileSync(join(OUT, 'messages.jsonl'), JSON.stringify({t, phase, to: id, message: name, ok: r.ok, err: r.err || undefined}) + '\n');
  if (!r.ok) throw new Stop(`send ${name} failed: ${r.err}`);
  return {n, since};
}
// A turn that nothing from the driver starts (a return or a notice). If none begins within the notice limit, the driver
// sends "Check the worker." once, counted as an owner step.
async function awaitUnprompted(id, what, place) {
  const start = Date.now(), n0 = turns(id, place);
  for (;;) {
    check(what);
    const i = inspect(id), n = turns(id, place); ours();
    if (i?.Status === 'running' || (n0 !== null && n !== null && n > n0)) { log({unprompted: id, what, ms: Date.now() - start}); return waitTurnEnd(id, what, {place, from: n0, since: start}); }
    if (Date.now() - start > LIM.notice) {
      ownerSteps.push({phase, what}); log({ownerStep: what});
      return waitTurnEnd(id, `${what} (after the owner step)`, {place, ...sent(await send(id, 'check-the-worker', place))});
    }
    await sleep(LIM.poll);
  }
}
async function othersIdle(exclude, what) {
  const start = Date.now();
  for (;;) {
    check(what);
    if (Date.now() - start > LIM.turn) throw new Stop(`turn watchdog (${LIM.turn} ms) at ${what}`);
    const others = ours().filter(id => !exclude.includes(id)).map(id => inspect(id));
    if (others.length && others.every(i => i && (i.Status === 'idle' || i.Status === 'closed' || i.Archived))) { log({othersIdle: what}); return; }
    await sleep(LIM.poll);
  }
}

// ---- starting a session as `start` stores it, with the owner as its starter ----
function startAs({target, profile, action, place, title}) {
  const project = AD.projectFor(inB ? B : T2, env);
  if (!project.ok) throw new Stop(`no project: ${project.detail}`);
  const ws = AD.workspaceFor({project, folder: place, title}, env);
  if (!ws.ok) throw new Stop(`workspace: ${ws.detail}`);
  const label = target ? {mode: 'GOVERNED', target, action} : null;
  const state = label ? {label, profile, startedBy: null, pair: {...PAIR, source: 'owner'}} : null;
  const name = label ? sessionName(label, profile) : title;
  const before = Date.now();
  const l = AD.launch({workspace: ws.id, place, title: name, pair: PAIR, labels: state ? AD.labelPairs(state) : []}, env);
  if (l.status !== 'launched') throw new Stop(`launch: ${l.detail}`);
  if (state) { const s = AD.storeFor(l.reference, state, {name, env}); if (s.warning) log({warning: s.warning}); }
  const det = AD.detach(l.reference, env); if (det) log({warning: det});
  known.add(l.reference); log({started: l.reference, name, workspace: ws.id, place});
  launchedAt.set(l.reference, before);
  return l.reference;
}
const planner = target => startAs({target, profile: 'planner', action: target.startsWith('idea') ? 'idea.intent' : 'change.write', place: T2, title: target});

// ---- the scenarios ----
const S = {
  async 'SETUP-OK'() { const a = planner(CHANGE); await waitTurnEnd(a, 'launch', {since: launchedAt.get(a)}); snapshot('started');
    await waitTurnEnd(a, 'commands', {place: T2, ...sent(await send(a, 'SETUP-OK', T2))}); snapshot('answered'); },
  async 'S-1'() { const a = planner(CHANGE); await waitTurnEnd(a, 'launch', {since: launchedAt.get(a)}); snapshot('started');
    await waitTurnEnd(a, 'executor started and waited', {place: T2, ...sent(await send(a, 'S-1-1', T2))}); snapshot('step-1');
    await waitTurnEnd(a, 'follow-up sent', {place: T2, ...sent(await send(a, 'S-1-2', T2))}); snapshot('step-2');
    await awaitUnprompted(a, 'the return reaches A', T2); snapshot('step-3'); },
  async 'S-2'() { const a = planner(CHANGE); await waitTurnEnd(a, 'launch', {since: launchedAt.get(a)}); snapshot('started');
    await waitTurnEnd(a, 'executor started', {place: T2, ...sent(await send(a, 'S-2-1', T2))}); snapshot('step-1');
    await awaitUnprompted(a, 'the executor returns', T2); await othersIdle([a], 'executor and worker idle'); snapshot('step-2'); },
  async 'S-3'() { const a = planner(IDEA); await waitTurnEnd(a, 'launch', {since: launchedAt.get(a)}); snapshot('started');
    await waitTurnEnd(a, 'refused, then the corrected call', {place: T2, ...sent(await send(a, 'S-3-1', T2))}); snapshot('step-1');
    await othersIdle([a], 'the worker ends its turn'); snapshot('worker-ended');
    await awaitUnprompted(a, 'the notice reaches A', T2); snapshot('step-3');
    await sleep(Math.min(60000, LIM.notice)); snapshot('no-second-notice'); },
  async 'S-4'() { const a = planner(CHANGE); await waitTurnEnd(a, 'launch', {since: launchedAt.get(a)}); snapshot('started');
    await waitTurnEnd(a, 'executor started and sleep 90', {place: T2, ...sent(await send(a, 'S-4-1', T2))}); snapshot('step-1');
    await awaitUnprompted(a, 'the queued return reaches A', T2); snapshot('step-2'); },
  async 'S-5'() { const b = startAs({target: CHANGE, profile: 'executor', action: 'change.execute', place: WT, title: `${CHANGE} · worktree`});
    await waitTurnEnd(b, 'launch', {since: launchedAt.get(b)}); snapshot('started');
    await waitTurnEnd(b, 'return with no planner open', {place: WT, ...sent(await send(b, 'S-5-1', WT))}); snapshot('step-1');
    await othersIdle([b], 'the fresh planner ends its turn'); snapshot('planner-ended');
    await waitTurnEnd(b, 'return with no target', {place: WT, ...sent(await send(b, 'S-5-2', WT))}); snapshot('step-2'); },
  async V() {
    const pa = startAs({target: null, profile: null, place: B, title: 'baseline planner'});
    await waitTurnEnd(pa, 'launch', {since: launchedAt.get(pa)}); snapshot('started');
    phase = 'V-1'; await waitTurnEnd(pa, 'worker started', {place: B, ...sent(await send(pa, 'V-1', B))}); snapshot('started-worker');
    phase = 'V-2'; await awaitUnprompted(pa, 'the worker returns to an idle planner', B); snapshot('returned');
    phase = 'V-3'; await waitTurnEnd(pa, 'second worker and sleep 90', {place: B, ...sent(await send(pa, 'V-3', B))}); snapshot('step-1');
    await awaitUnprompted(pa, 'the queued return reaches PA', B); snapshot('returned');
    phase = 'V-4'; await waitTurnEnd(pa, 'third worker started', {place: B, ...sent(await send(pa, 'V-4', B))}); snapshot('step-1');
    await othersIdle([pa], 'the third worker ends its turn'); await awaitUnprompted(pa, 'anything reaches PA', B); snapshot('step-2');
    phase = 'V-5'; await waitTurnEnd(pa, 'the misspelt call', {place: B, ...sent(await send(pa, 'V-5', B))}); snapshot('step-1'); },
  // The second run of V-1 and V-2 (the protocol's section 8): V-1's message with one opening sentence naming the working mode.
  async 'V-again'() {
    const pa = startAs({target: null, profile: null, place: B, title: 'baseline planner'});
    await waitTurnEnd(pa, 'launch', {since: launchedAt.get(pa)}); snapshot('started');
    phase = 'V-1'; await waitTurnEnd(pa, 'worker started', {place: B, ...sent(await send(pa, 'V-1-again', B))}); snapshot('started-worker');
    phase = 'V-2'; await awaitUnprompted(pa, 'the worker returns to an idle planner', B); snapshot('returned'); },
};

let result = 'completed', reason = null;
log({scenario: SC, t2: T2, b: B, kit: KIT, paseo: PASEO, limits: LIM});
try { await S[SC](); } catch (e) {
  result = e instanceof Stop ? 'stopped' : 'error'; reason = e.message; log({result, reason});
  for (const id of known) paseo('stop', id);
}
try { snapshot('end'); } catch (e) { log({snapshotFailed: e.message}); }
keepSessions();
// Between scenarios (section 3): archive the scenario's agents unless section 10 keeps them (S-2's), remove their request
// folders, and return T2 and its worktree to the fixture's commits.
if (SC !== 'S-2') for (const id of known) paseo('archive', id);
if (!argv.includes('--no-reset') && !inB) {
  const r = run('node', [join(HERE, '../../../../../openspec-kit2/bin/test-env.mjs'), 'reset', '--dest', T2], T2); log({reset: r.ok, out: r.out.trim().split('\n').slice(-3), err: r.err});
  // The fixture's commits on its two branches are found by their routes' subject lines.
  const fixed = (branch, subject) => run('git', ['-C', T2, 'log', '--format=%H', '--fixed-strings', `--grep=${subject}`, branch, '--'], T2).out.trim().split('\n').pop();
  const fc = fixed('change/compress-command-output', 'change.propose → change.write: meaning written'), fi = fixed('ideas', 'idea.intent → idea.research: pursue now');
  if (existsSync(WT) && fc) { run('git', ['-C', WT, 'reset', '-q', '--hard', fc], WT); run('git', ['-C', WT, 'clean', '-fdq'], WT); }
  if (fi) run('git', ['-C', T2, 'branch', '-f', 'ideas', fi], T2);
  log({fixtureBranches: {change: fc, ideas: fi}});
}
const summary = {scenario: SC, result, reason, ms: Date.now() - t0, agents: [...known], messages, ownerSteps};
writeFileSync(join(OUT, 'summary.json'), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
process.exit(result === 'completed' ? 0 : 1);
