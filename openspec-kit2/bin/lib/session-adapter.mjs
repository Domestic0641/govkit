// The session adapter (design D5, D7): the one module that names Pi or Paseo. It finds the calling session's reference and
// session file, reads the state stored in a Pi session, leaves requests for the Pi extension (`pi/session-store.js`) to store,
// and makes the Paseo calls. The commands that use it (`session-label`, `session`, `follow-up`, `given`) name no harness.
// Under Paseo the reference is `PASEO_AGENT_ID`; with no Paseo it is Pi's session id. `paseo` is found on PATH, or at
// OSGK_PASEO_CLI. Node built-ins only.
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync, chmodSync} from 'node:fs';
import {homedir, tmpdir, userInfo} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';

export const ENTRY_TYPE = 'osgk.session';
export const SCHEMA = 'osgk-session/v1';
export const LABEL_KEYS = ['osgk-mode', 'osgk-target', 'osgk-action', 'osgk-profile'];

// Which adapter, and the calling session's reference. Paseo is detected by PASEO_AGENT_ID (design D7: detection is the interim).
export function caller(env = process.env) {
  const file = env.PI_SESSION_FILE || null;
  if (env.PASEO_AGENT_ID) return {adapter: 'paseo', reference: env.PASEO_AGENT_ID, file};
  if (env.PI_SESSION_ID) return {adapter: 'pi', reference: env.PI_SESSION_ID, file};
  return {adapter: null, reference: null, file};
}

// The request folder of one session: <tmp>/osgk-session-<uid>/<reference>, readable only by the user.
export function requestRoot(env = process.env) {
  let uid; try { uid = userInfo().uid; } catch { uid = 'user'; }
  return join(env.TMPDIR || tmpdir(), `osgk-session-${uid}`);
}
export const requestDir = (reference, env = process.env) => join(requestRoot(env), String(reference).replace(/[^A-Za-z0-9._-]/g, '_'));
function ensureDir(dir) {
  const root = join(dir, '..');
  for (const d of [root, dir]) { mkdirSync(d, {recursive: true, mode: 0o700}); try { chmodSync(d, 0o700); } catch {} }
}
export const isReady = (reference, env = process.env) => existsSync(join(requestDir(reference, env), 'ready'));

// Pending requests, oldest first. A request is {state, name?}; its file name orders it.
export function pendingRequests(reference, env = process.env) {
  const dir = requestDir(reference, env);
  let names = [];
  try { names = readdirSync(dir).filter(f => /^\d+\.json$/.test(f)).sort(); } catch { return []; }
  const out = [];
  for (const f of names) { try { out.push({file: join(dir, f), ...JSON.parse(readFileSync(join(dir, f), 'utf8'))}); } catch {} }
  return out;
}
let seq = 0;
// Leaves one request; the extension applies it at the session's next event. Written whole, then renamed into place.
export function leaveRequest(reference, request, env = process.env) {
  const dir = requestDir(reference, env);
  ensureDir(dir);
  const n = `${Date.now()}`.padStart(15, '0') + String(process.pid % 100000).padStart(5, '0') + String(seq++).padStart(4, '0');
  const tmp = join(dir, `.${n}.tmp`);
  writeFileSync(tmp, JSON.stringify(request), {mode: 0o600});
  renameSync(tmp, join(dir, `${n}.json`));
  return join(dir, `${n}.json`);
}

// The entries of a Pi session file, and the current branch: from the last entry back through parentId.
export function readEntries(file) {
  const out = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) { if (!line.trim()) continue; try { out.push(JSON.parse(line)); } catch {} }
  return out;
}
export function currentBranch(entries) {
  const byId = new Map(entries.filter(e => e.id && e.type !== 'session').map(e => [e.id, e]));
  const tree = entries.filter(e => e.id && e.type !== 'session');
  const branch = [];
  for (let e = tree[tree.length - 1]; e; e = e.parentId ? byId.get(e.parentId) : undefined) branch.push(e);
  return branch.reverse();
}
export const header = entries => entries.find(e => e.type === 'session') ?? null;
export function storedState(file) {
  if (!file || !existsSync(file)) return null;
  const s = currentBranch(readEntries(file)).filter(e => e.type === 'custom' && e.customType === ENTRY_TYPE).pop();
  return s ? s.data : null;
}
// The state a command reads: the newest request not yet applied, or else the stored state.
export function currentState({reference, file}, env = process.env) {
  const pending = pendingRequests(reference, env);
  if (pending.length) return {state: pending[pending.length - 1].state, pending: true};
  return {state: storedState(file), pending: false};
}

// Pi's session files: PI_CODING_AGENT_SESSION_DIR, or <PI_CODING_AGENT_DIR or ~/.pi/agent>/sessions.
export function sessionsRoot(env = process.env) {
  if (env.PI_CODING_AGENT_SESSION_DIR) return env.PI_CODING_AGENT_SESSION_DIR;
  return join(env.PI_CODING_AGENT_DIR || join(homedir(), '.pi', 'agent'), 'sessions');
}
// The session file of another session: among the files whose header `cwd` is the session's place, the one whose
// osgk.session entry carries the reference. null when none has (the session has stored no state).
export function findSessionFile(reference, place, env = process.env) {
  const root = sessionsRoot(env);
  let dirs = []; try { dirs = readdirSync(root); } catch { return null; }
  let found = null;
  for (const d of dirs) {
    let files = []; try { files = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')); } catch { continue; }
    for (const f of files) {
      const path = join(root, d, f);
      let text; try { text = readFileSync(path, 'utf8'); } catch { continue; }
      const first = text.slice(0, text.indexOf('\n') < 0 ? text.length : text.indexOf('\n'));
      try { if (place && JSON.parse(first).cwd !== place) break; } catch { continue; }   // one folder holds one place's files
      if (!text.includes(ENTRY_TYPE) || !text.includes(JSON.stringify(reference))) continue;
      if (readEntries(path).some(e => e.type === 'custom' && e.customType === ENTRY_TYPE && e.data?.reference === reference)) found = path;
    }
  }
  return found;
}

// Paseo. Each call returns {ok, out, err}.
export function paseo(args, env = process.env) {
  const r = spawnSync(env.OSGK_PASEO_CLI || 'paseo', args, {encoding: 'utf8', env, timeout: 60000});
  return {ok: r.status === 0, out: r.stdout ?? '', err: (r.stderr || r.error?.message || '').trim()};
}
const labelPairs = state => {
  const l = state?.label ?? {};
  return [['osgk-mode', l.mode], ['osgk-target', l.target], ['osgk-action', l.action], ['osgk-profile', state?.profile]]
    .map(([k, v]) => `${k}=${labelValue(v)}`);
};
// A Paseo label value: no spaces or commas (`idea one` is written `idea-one`); find asks in the same form.
export const labelValue = v => String(v ?? '').trim().replace(/[\s,]+/g, '-');
// Copies the name and the label keys to Paseo. Returns null, or one line saying the copy failed (the copy is never the record).
export function hostCopy(id, state, name, env = process.env) {
  const args = ['agent', 'update', id];
  if (name) args.push('--name', name);
  for (const p of labelPairs(state)) args.push('--label', p);
  const r = paseo(args, env);
  return r.ok ? null : `the harness's copy of the label was not written: ${r.err.split('\n')[0] || 'paseo failed'}`;
}
const json = r => { try { return JSON.parse(r.out); } catch { return null; } };
// One session as Paseo reports it: state, place, pair and parent. state is missing when Paseo does not know it.
export function hostSession(id, env = process.env) {
  const r = paseo(['inspect', id, '--json'], env), d = r.ok ? json(r) : null;
  if (!d) return {state: 'missing'};
  return {state: d.Archived ? 'closed' : d.Status === 'running' ? 'running' : d.Status === 'idle' ? 'idle' : String(d.Status ?? 'missing'),
    place: d.Cwd ?? null, pair: d.Model ? `${d.Provider}/${d.Model} ${d.Thinking ?? ''}`.trim() : null, parent: d.ParentAgentId ?? null};
}
export function hostName(id, env = process.env) {
  const list = json(paseo(['ls', '--all', '--json'], env)) ?? [];
  return list.find(x => x.id === id)?.name ?? null;
}
export function hostByTarget(target, env = process.env) {
  return (json(paseo(['ls', '--all', '--json', '--label', `osgk-target=${labelValue(target)}`], env)) ?? []).map(x => x.id);
}
// The last reply: the text of the last assistant message after the last owner message, read from the session's record
// (Paseo's logs mix in the agent's thinking, SETUP-OK attempt 1). Paseo's text log only when the record cannot be read.
export const replyFrom = entries => {
  const at = entries.findLastIndex(e => e.type === 'message' && e.message?.role === 'user');
  const texts = entries.slice(at + 1).filter(e => e.type === 'message' && e.message?.role === 'assistant')
    .map(e => (Array.isArray(e.message.content) ? e.message.content : []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim()).filter(Boolean);
  return texts.length ? texts.at(-1) : null;
};
export function hostLastReply(id, file = null, env = process.env) {
  if (file) { const reply = replyFrom(currentBranch(readEntries(file))); if (reply !== null) return reply; }
  const r = paseo(['logs', id, '--filter', 'text'], env);
  return r.ok ? r.out.trim().split('\n').slice(-40).join('\n') : null;
}

// Stores a state. For the caller (`self: true`) the session must be ready; for another session the request waits for its
// next event. Both copy the name and the label keys to Paseo under the Paseo adapter. Returns {request, warning}.
export function store({reference, adapter}, state, {name, env = process.env} = {}) {
  const request = leaveRequest(reference, {state: {schema: SCHEMA, ...state, reference}, ...(name ? {name} : {})}, env);
  const warning = adapter === 'paseo' ? hostCopy(reference, state, name, env) : null;
  return {request, warning};
}
// Stores the first or a later state of another session, by its reference (S's `start`; the live check's starting label).
export const storeFor = (reference, state, opts = {}) => store({reference, adapter: (opts.env ?? process.env).OSGK_ADAPTER ?? 'paseo'}, state, opts);

// The adapter's name as the caller's environment shows it (design D2: used when no settings layer sets one).
export const detectedAdapter = (env = process.env) => caller(env).adapter;
// The adapters that are built (design D2). Under any other, the operations of item Sa refuse with adapter-not-built.
export const BUILT_ADAPTERS = ['paseo'];
// The values the `session-adapter` setting may take.
export const ADAPTERS = ['paseo', 'pi'];

// The live inventory (v1's validatePair): is the pair's model listed, with that thinking option, by the provider the
// sessions run under? Exact ids only; never an alias or a substitute. {ok, reason?, detail?}.
export const PROVIDER = 'pi';
export function inventoryHas({model, thinking}, env = process.env) {
  const ls = paseo(['provider', 'ls', '--json'], env), providers = json(ls);
  if (!Array.isArray(providers)) return {ok: false, reason: 'inventory-unreadable', detail: ls.err.split('\n')[0] || 'no provider list'};
  if (!providers.some(p => p.provider === PROVIDER && p.status === 'available')) return {ok: false, reason: 'provider-unavailable'};
  const ms = paseo(['provider', 'models', PROVIDER, '--json'], env), models = json(ms);
  if (!Array.isArray(models)) return {ok: false, reason: 'inventory-unreadable', detail: ms.err.split('\n')[0] || 'no model list'};
  const found = models.find(m => m.id === model);
  if (!found) return {ok: false, reason: 'model-unavailable'};
  if (!Array.isArray(found.thinkingOptionIds) || !found.thinkingOptionIds.includes(thinking)) {
    return {ok: false, reason: 'thinking-unsupported', detail: `options: ${(found.thinkingOptionIds ?? []).join(', ') || 'none'}`};
  }
  return {ok: true};
}
