#!/usr/bin/env node
// A stand-in for `paseo` for the C5 driver's rehearsal (task 1.1), copied from C4's (task 9.1), which was adapted from Sb's (change routes-that-start-sessions,
// task 8.2): it also lists the provider pi-reviewer, and `logs` gives the whole text log (--filter text) or the full log with
// the tool calls, as reviewer-dispatch reads them. No model and no daemon. Each agent lives in
// $STUB_HOME/agents/<id>/ (meta.json, status, inbox/, log.txt) and has a Pi-shaped session file under
// PI_CODING_AGENT_SESSION_DIR. A turn runs in a detached runner process, as a real session runs on its own: the canned
// turn that the module $STUB_TURNS gives runs real shell commands in the agent's folder, with PASEO_AGENT_ID and
// PI_SESSION_FILE set and this stand-in first on the PATH. The runner does what K's extension (pi/session-store.js) does:
// a state holding only the reference at the session's start, `busy` and the requests at a turn's start, the requests after
// each call, and at the turn's end `busy` removed and `session.mjs settled` started when a delivery waits or a packet
// started the turn. `send` to an archived agent reopens it. Paseo's agent files are kept under $STUB_HOME/paseo-home.
// It answers: project ls, workspace ls/create/archive, provider ls/models, run, send, wait, inspect, ls, logs,
// agent update/detach, stop, archive.
import {readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, readdirSync, rmSync, renameSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawn, spawnSync} from 'node:child_process';

const SELF = fileURLToPath(import.meta.url);
const K = process.env.STUB_KIT ?? join(dirname(SELF), '../../../../../openspec-kit2');
const A = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
const HOME = process.env.STUB_HOME;
if (!HOME) { console.error('stub: STUB_HOME is not set'); process.exit(2); }
const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
const dirOf = id => join(HOME, 'agents', id);
const read = (p, d = null) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return d; } };
const writeJson = (p, x) => { const t = `${p}.${process.pid}.tmp`; writeFileSync(t, JSON.stringify(x, null, 2)); renameSync(t, p); };
const meta = id => read(join(dirOf(id), 'meta.json'));
const setMeta = (id, f) => { const m = meta(id); f(m); writeJson(join(dirOf(id), 'meta.json'), m); paseoFile(m); return m; };
const status = id => { try { return readFileSync(join(dirOf(id), 'status'), 'utf8').trim(); } catch { return 'idle'; } };
const setStatus = (id, s) => writeFileSync(join(dirOf(id), 'status'), s);
const out = x => { console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 2)); process.exit(0); };
const ws = () => read(join(HOME, 'workspaces.json'), []);
mkdirSync(join(HOME, 'agents'), {recursive: true});
appendFileSync(join(HOME, 'calls.jsonl'), JSON.stringify({t: new Date().toISOString(), a}) + '\n');
// Paseo's agent file (<paseo home>/agents/<folder>/<id>.json), which the adapter reads for a workspace's open agents.
function paseoFile(m) {
  const d = join(HOME, 'paseo-home', 'agents', 'stub'); mkdirSync(d, {recursive: true});
  writeJson(join(d, `${m.id}.json`), {id: m.id, workspaceId: m.workspace, archivedAt: m.archived ? m.archivedAt : null});
}

// ---- the session file ----
let eid = 0;
function add(m, e) {
  const id = `${m.id.slice(-4)}${Date.now().toString(36)}${(eid++).toString(36)}${process.pid.toString(36)}`;
  const lastFile = join(dirOf(m.id), 'last');
  const parentId = existsSync(lastFile) ? readFileSync(lastFile, 'utf8') : null;
  appendFileSync(m.file, JSON.stringify({...e, id, parentId, timestamp: new Date().toISOString()}) + '\n');
  writeFileSync(lastFile, id);
}
const msg = (role, content, extra = {}) => ({type: 'message', message: {role, content, ...extra}});
function applyRequests(m) {
  const dir = A.requestDir(m.id);
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir).filter(f => /^\d+\.json$/.test(f)).sort((x, y) => parseInt(x) - parseInt(y))) {
    const r = read(join(dir, f)); if (!r?.state) continue;
    add(m, {type: 'custom', customType: A.ENTRY_TYPE, data: r.state});
    if (r.name) { add(m, {type: 'session_info', name: r.name}); }
    rmSync(join(dir, f));
  }
}

// ---- one turn, in the runner ----
async function turn(id, prompt) {
  const m = meta(id), rd = A.requestDir(id);
  mkdirSync(rd, {recursive: true});
  writeFileSync(join(rd, 'busy', ), ''); try { rmSync(join(rd, 'returned')); } catch {}
  const byPacket = prompt.startsWith('[osgk session ');
  applyRequests(m);
  add(m, msg('user', [{type: 'text', text: prompt}]));
  appendFileSync(join(dirOf(id), 'log.txt'), `> ${prompt.split('\n')[0]}\n`);
  appendFileSync(join(dirOf(id), 'full.txt'), `[User] ${prompt}\n`); // as `paseo logs` shows each message the session receives
  const bin = join(HOME, 'bin'); mkdirSync(bin, {recursive: true});
  writeFileSync(join(bin, 'paseo'), `#!/bin/sh\nexec "${process.execPath}" "${SELF}" "$@"\n`, {mode: 0o755});
  const env = {...process.env, PASEO_AGENT_ID: id, PI_SESSION_FILE: m.file, PATH: `${bin}:${process.env.PATH}`};
  delete env.OSGK_PASEO_CLI; delete env.BASH_ENV;
  // K reads Paseo's real agent store (~/.paseo/agents) whenever OSGK_PASEO_CLI is unset (session-adapter.mjs agentStore, R2b); point it at
  // a folder that does not exist, so K asks the stub `paseo` on the PATH instead (C7a 6.7)
  env.OSGK_PASEO_STORE = join(HOME, 'no-agent-store');
  const turns = (await import(pathToFileURL(process.env.STUB_TURNS).href)).default;
  const n = (m.turns ?? -1) + 1; setMeta(id, x => { x.turns = n; });
  const it = turns({n, prompt, id, cwd: m.cwd, meta: meta(id)});
  let last = null, k = 0, aborted = false;
  for (let s = it.next(); !s.done; s = it.next(last)) {
    if (existsSync(join(dirOf(id), 'stop'))) { aborted = true; break; }
    const step = s.value;
    if (step.text) { add(m, msg('assistant', [{type: 'text', text: step.text}], {stopReason: 'stop'})); appendFileSync(join(dirOf(id), 'log.txt'), `< ${step.text.split('\n')[0]}\n`);
      appendFileSync(join(dirOf(id), 'text.txt'), `${step.text}\n`); appendFileSync(join(dirOf(id), 'full.txt'), `${step.text}\n`); continue; }
    if (step.sleep) { await new Promise(r => setTimeout(r, step.sleep)); last = ''; continue; }
    const cid = `call-${n}-${++k}`;
    add(m, msg('assistant', [{type: 'toolCall', id: cid, name: 'bash', arguments: {command: step.cmd}}]));
    // as a harness stop does, a stop interrupts the call in progress (a planner waiting in its turn, for one)
    const r = await new Promise(res => {
      const ch = spawn('bash', ['-c', step.cmd], {cwd: m.cwd, env, detached: true}); let o = '', e = '';
      ch.stdout.on('data', d => { o += d; }); ch.stderr.on('data', d => { e += d; });
      const t = setInterval(() => { if (existsSync(join(dirOf(id), 'stop'))) { try { process.kill(-ch.pid, 'SIGTERM'); } catch {} } }, 100);
      ch.on('close', code => { clearInterval(t); res({stdout: o, stderr: e, status: code ?? 143}); });
    });
    applyRequests(m);
    appendFileSync(join(dirOf(id), 'full.txt'), `[tool call bash] ${step.cmd}\n${r.stdout ?? ''}${r.stderr ?? ''}\n`);
    last = (r.stdout ?? '') + (r.stderr ?? '') + (r.status ? `\n\nCommand exited with code ${r.status}` : '');
    add(m, msg('toolResult', [{type: 'text', text: last}], {toolCallId: cid, toolName: 'bash', isError: !!r.status}));
  }
  try { rmSync(join(dirOf(id), 'stop')); } catch {}
  // agent_settled: busy first, then the settled process when a delivery waits or a packet started the turn
  try { rmSync(join(rd, 'busy')); } catch {}
  setStatus(id, 'idle');
  const waiting = existsSync(rd) && readdirSync(rd).some(f => /^deliver-\d+\.json$/.test(f));
  if (waiting || byPacket) {
    writeFileSync(join(rd, 'settling'), '');
    const s = spawn(process.execPath, [join(K, 'bin/session.mjs'), 'settled', id, m.file, byPacket ? 'packet' : 'other', aborted ? 'aborted' : 'ended'],
      {detached: true, stdio: 'ignore', env: {...env, PATH: `${bin}:${process.env.PATH}`}});
    s.unref();
  }
}
// The runner: one per agent at a time (a lock folder); takes the inbox in order until it is empty.
async function runner(id) {
  const lock = join(dirOf(id), 'runner.lock');
  try { mkdirSync(lock); } catch { return; }
  try {
    for (;;) {
      const inbox = join(dirOf(id), 'inbox'), files = existsSync(inbox) ? readdirSync(inbox).sort() : [];
      if (!files.length) break;
      if (meta(id).archived) break;
      const p = join(inbox, files[0]), prompt = readFileSync(p, 'utf8'); rmSync(p);
      setStatus(id, 'running');
      await turn(id, prompt);
    }
  } finally { rmSync(lock, {recursive: true, force: true}); }
  const inbox = join(dirOf(id), 'inbox');
  if (existsSync(inbox) && readdirSync(inbox).length && !meta(id).archived) await runner(id);
}
let seq = 0;
function enqueue(id, prompt) {
  const inbox = join(dirOf(id), 'inbox'); mkdirSync(inbox, {recursive: true});
  writeFileSync(join(inbox, `${String(Date.now()).padStart(15, '0')}-${process.pid}-${seq++}.txt`), prompt);
  setStatus(id, 'running');
  const c = spawn(process.execPath, [SELF, '__run', id], {detached: true, stdio: 'ignore', env: process.env}); c.unref();
}
const idle = id => status(id) === 'idle' && !existsSync(join(dirOf(id), 'runner.lock')) && !(existsSync(join(dirOf(id), 'inbox')) && readdirSync(join(dirOf(id), 'inbox')).length);
async function waitIdle(id, ms) { const end = Date.now() + ms; while (Date.now() < end) { if (idle(id)) return true; await new Promise(r => setTimeout(r, 100)); } return false; }

const [c1, c2] = a;
if (c1 === '__run') { await runner(c2); process.exit(0); }
if (c1 === 'project' && c2 === 'ls') out([{projectId: 'prj_stub', name: 'stub-project', path: process.env.STUB_T}]);
if (c1 === 'workspace' && c2 === 'ls') out([...(process.env.STUB_NO_WS ? [] : [{workspaceId: 'wks_stub', project: 'stub-project', name: 'stub-project', cwd: process.env.STUB_T}]), ...ws()]);
if (c1 === 'workspace' && c2 === 'create') { const w = {workspaceId: `wks_${ws().length + 1}`, project: 'stub-project', name: opt('--title'), cwd: opt('--path')}; writeJson(join(HOME, 'workspaces.json'), [...ws(), w]); out(w); }
if (c1 === 'workspace' && c2 === 'archive') { writeJson(join(HOME, 'workspaces.json'), ws().filter(w => w.workspaceId !== a[2])); out('archived'); }
if (c1 === 'provider' && c2 === 'ls') out([{provider: 'pi', status: 'available'}, ...(process.env.STUB_NO_REVIEWER ? [] : [{provider: 'pi-reviewer', status: 'available'}])]);
if (c1 === 'provider' && c2 === 'models') out([{id: 'deepseek/deepseek-flash', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'openrouter/deepseek/deepseek-v4.1-flash-1017', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-sonnet-5-5', thinkingOptionIds: ['low', 'medium', 'high']}, {id: 'claude-bridge/claude-haiku-5-5', thinkingOptionIds: ['low', 'medium', 'high']}]);
if (c1 === 'run') {
  const n = readdirSync(join(HOME, 'agents')).length + 1, id = `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
  // as Paseo: with no --workspace, an agent-scoped caller's session goes to the caller's workspace, whatever --cwd says
  const caller = process.env.PASEO_AGENT_ID && existsSync(join(dirOf(process.env.PASEO_AGENT_ID), 'meta.json')) ? meta(process.env.PASEO_AGENT_ID) : null;
  const cwd = !opt('--workspace') && caller ? caller.cwd : opt('--cwd');
  const sd = join(A.sessionsRoot(), `--stub-${n}--`); mkdirSync(sd, {recursive: true}); mkdirSync(dirOf(id), {recursive: true});
  const labels = {}; for (let i = 0; i < a.length; i++) if (a[i] === '--label') { const [k, ...v] = a[i + 1].split('='); labels[k] = v.join('='); }
  const m = {id, cwd, file: join(sd, `2026-11-21T00-00-${String(n).padStart(2, '0')}-000Z_pi-${n}.jsonl`), name: opt('--title'), labels, provider: opt('--provider'), model: opt('--model'), thinking: opt('--thinking'), workspace: opt('--workspace'), archived: false, created: new Date().toISOString()};
  writeFileSync(m.file, JSON.stringify({type: 'session', version: 3, id: `pi-${n}`, timestamp: m.created, cwd}) + '\n');
  writeJson(join(dirOf(id), 'meta.json'), m); paseoFile(m); setStatus(id, 'idle');
  const rd = A.requestDir(id); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/2\n');
  add(m, {type: 'custom', customType: A.ENTRY_TYPE, data: {schema: 'osgk-session/v1', reference: id, label: null, profile: null, startedBy: null}});
  enqueue(id, a.at(-1)); out({agentId: id, status: 'running'});
}
const id = c1 === 'agent' ? a[2] : c2, m = id && existsSync(join(dirOf(id), 'meta.json')) ? meta(id) : null;
if (c1 === 'wait') { if (!m) process.exit(1); const t = Number(opt('--timeout') ?? 600) * 1000; if (await waitIdle(id, t)) out('idle'); console.error('timeout'); process.exit(1); }
if (c1 === 'send') {
  if (!m) { console.error('not found'); process.exit(1); }
  if (m.archived) setMeta(id, x => { x.archived = false; x.archivedAt = null; x.reopened = (x.reopened ?? 0) + 1; });
  enqueue(id, readFileSync(opt('--prompt-file'), 'utf8').replace(/\n+$/, ''));
  if (a.includes('--no-wait')) out('sent');
  await waitIdle(id, 600000); out('done');
}
if (c1 === 'logs') { if (!m) process.exit(1); const f = join(dirOf(id), a.includes('--filter') ? 'text.txt' : 'full.txt'); process.stdout.write(existsSync(f) ? readFileSync(f, 'utf8') : ''); process.exit(0); }
if (c1 === 'inspect') { if (!m) { console.error('not found'); process.exit(1); } out({Id: m.id, Name: m.name, Status: m.archived ? 'closed' : (idle(id) ? 'idle' : 'running'), Cwd: m.cwd, Provider: m.provider, Model: m.model, Thinking: m.thinking, ParentAgentId: null, Archived: m.archived}); }
if (c1 === 'ls') {
  const l = opt('--label'); let list = readdirSync(join(HOME, 'agents')).map(meta).filter(Boolean).filter(x => !x.archived || a.includes('--all'));
  if (l) { const [k, ...v] = l.split('='); list = list.filter(x => x.labels[k] === v.join('=')); }
  out(list.map(x => ({id: x.id, name: x.name, status: x.archived ? 'closed' : (idle(x.id) ? 'idle' : 'running'), cwd: x.cwd, archived: x.archived})));
}
if (c1 === 'agent' && c2 === 'update') {
  if (!m) process.exit(1);
  setMeta(id, x => { for (let i = 3; i < a.length; i++) { if (a[i] === '--name') x.name = a[++i]; else if (a[i] === '--label') { const [k, ...v] = a[++i].split('='); x.labels[k] = v.join('='); } } });
  out('updated');
}
if (c1 === 'agent' && c2 === 'detach') out('detached');
if (c1 === 'stop') { if (m && !idle(id)) writeFileSync(join(dirOf(id), 'stop'), ''); if (m) await waitIdle(id, 30000); out('stopped'); }
if (c1 === 'archive') { if (!m) process.exit(1); setMeta(id, x => { x.archived = true; x.archivedAt = new Date().toISOString(); }); out('archived'); }
console.error(`stub: unknown call ${a.join(' ')}`); process.exit(2);
