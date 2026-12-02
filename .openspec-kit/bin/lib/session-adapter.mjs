// The session adapter (design D5, D7): the one module that names Pi or Paseo. It finds the calling session's reference and
// session file, reads the state stored in a Pi session, leaves requests for the Pi extension (`pi/session-store.js`) to store,
// and makes the Paseo calls. The commands that use it (`session-label`, `session`, `follow-up`, `given`) name no harness.
// Under Paseo the reference is `PASEO_AGENT_ID`; with no Paseo it is Pi's session id. `paseo` is found on PATH, or at
// OSGK_PASEO_CLI. Node built-ins only.
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync, chmodSync, unlinkSync, statSync, openSync, readSync, closeSync} from 'node:fs';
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
// Only the first line of one file per folder is read to find the place's folder (R2b: reading each folder's first file
// whole read about 450 MB per lookup). Inside withPaseoCache the place's files are indexed once, so a lookup of several
// sessions reads each file at most once.
const headerLine = path => {
  let fd; try { fd = openSync(path, 'r'); } catch { return null; }
  try {
    const buf = Buffer.alloc(65536); let text = '', pos = 0;
    for (;;) { const n = readSync(fd, buf, 0, buf.length, pos); if (n <= 0) return text; const i = buf.subarray(0, n).indexOf(10); text += buf.subarray(0, i < 0 ? n : i).toString('utf8'); if (i >= 0) return text; pos += n; }
  } catch { return null; } finally { closeSync(fd); }
};
// The files of one folder that carry a session entry: one `grep -l -F` over the folder's files, so a file without the entry is
// never read. Exit status 1 means none matches; any other failure (the search cannot start, exits 2, too long an argument list)
// answers null and the caller reads every file as before.
function withEntry(paths, env) {
  if (!paths.length) return new Set();
  const r = spawnSync('grep', ['-l', '-F', '-e', ENTRY_TYPE, '--', ...paths], {encoding: 'utf8', env, maxBuffer: 64 * 1024 * 1024});
  if (r.error || r.signal || (r.status !== 0 && r.status !== 1)) return null;
  return new Set(r.stdout.split('\n').filter(Boolean));
}
function placeIndex(root, place, env = process.env) {
  const key = `files:${root}\u0000${place}`;
  if (cache?.has(key)) return cache.get(key);
  const index = new Map();   // reference -> the last file, in folder order, whose osgk.session entry carries it
  let dirs = []; try { dirs = readdirSync(root); } catch { return null; }
  for (const d of dirs) {
    let files = []; try { files = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')); } catch { continue; }
    let from = -1;
    for (let i = 0; i < files.length; i++) {
      const first = headerLine(join(root, d, files[i])); if (first === null) continue;
      try { if (place && JSON.parse(first).cwd !== place) break; } catch { continue; }
      from = i; break;   // one folder holds one place's files
    }
    if (from < 0) continue;
    const paths = files.slice(from).map(f => join(root, d, f)), hits = withEntry(paths, env);
    for (const path of paths) {
      if (hits && !hits.has(path)) continue;
      let text; try { text = readFileSync(path, 'utf8'); } catch { continue; }
      if (!text.includes(ENTRY_TYPE)) continue;
      for (const line of text.split('\n')) {
        if (!line.includes(ENTRY_TYPE)) continue;
        try { const e = JSON.parse(line); if (e.type === 'custom' && e.customType === ENTRY_TYPE && e.data?.reference) index.set(e.data.reference, path); } catch {}
      }
    }
  }
  if (cache) cache.set(key, index);
  return index;
}
export function findSessionFile(reference, place, env = process.env) {
  const index = placeIndex(sessionsRoot(env), place, env);
  return index?.get(reference) ?? null;
}

// The record file that holds the calling session's own owner turns (task 13.7). Under Paseo `PI_SESSION_FILE` can name an older
// session's record, so the file is the one that carries `me.reference`, looked up where the adapter looks up any session's record;
// null when none is found. Elsewhere it is `me.file`.
export function ownRecordFile(me, place, env = process.env) {
  if (me?.adapter !== 'paseo') return me?.file ?? null;
  if (!me.reference) return null;
  return findSessionFile(me.reference, place !== undefined ? place : hostSession(me.reference, env).place ?? null, env);
}
// What the owner-turn count takes as `self`: the file above; under Paseo with none found, a path that does not exist, so the count
// reports the record unreadable and never reads another session's.
export function selfRecord(me, place, env = process.env) {
  const f = ownRecordFile(me, place, env);
  return f ?? (me?.adapter === 'paseo' && me.reference ? join(requestDir(me.reference, env), 'no-session-record') : null);
}

// Paseo. Each call returns {ok, out, err}.
// Inside withPaseoCache(fn), a read-only call (a list, inspect or logs) with the same arguments reuses the first answer:
// one session lookup asked `paseo ls` up to 19 times at about 1.3 s each (R2b u-2). Outside it nothing is cached. Any
// other call (run, send, label, archive, stop…) may change what a list shows, so it clears the cache, as does sleepMs.
const READ_ONLY = a => a[0] === 'ls' || a[0] === 'inspect' || a[0] === 'logs' || (['workspace', 'project', 'provider'].includes(a[0]) && ['ls', 'models'].includes(a[1]));
let cache = null;
export const withHostCache = fn => withPaseoCache(fn);
export function withPaseoCache(fn) { if (cache) return fn(); cache = new Map(); try { return fn(); } finally { cache = null; } }
export function paseo(args, env = process.env) {
  const cli = env.OSGK_PASEO_CLI || 'paseo', ro = READ_ONLY(args), key = cache && ro ? JSON.stringify([cli, args]) : null;
  if (key && cache.has(key)) return cache.get(key);
  if (cache && !ro) cache.clear();
  const timeout = Number(env.OSGK_PASEO_TIMEOUT_MS) || 60000;
  const r = spawnSync(cli, args, {encoding: 'utf8', env, timeout, killSignal: 'SIGKILL'});
  const unknown = r.error?.code === 'ETIMEDOUT' || r.signal !== null && r.signal !== undefined;
  const out = {ok: r.status === 0, out: r.stdout ?? '', err: (r.stderr || r.error?.message || '').trim(), unknown};
  if (key && out.ok && !unknown) cache.set(key, out);
  return out;
}
export const labelPairs = state => {
  const l = state?.label ?? {};
  return [['osgk-mode', l.mode], ['osgk-target', l.target], ['osgk-action', l.action], ['osgk-profile', state?.profile],
    ...(state?.profile === 'reviewer' && state.startedBy ? [['osgk-started-by', state.startedBy]] : [])]   // a reviewer keeps no record (C4 D6)
    .map(([k, v]) => `${k}=${labelValue(v)}`);
};
// Is this session one of Paseo's sessions with the label? (Paseo's lists filter by a label and do not print labels;
// `-g` lists every project's sessions, C4 D16 item 6.)
export const hasLabel = (id, key, value, env = process.env) => { const st = agentStore(env); if (st) return st.get(id)?.labels?.[key] === labelValue(value); return hasLabelNow(id, key, value, env); };
const hasLabelNow = (id, key, value, env) => (json(paseo(['ls', '--all', '-g', '--json', '--label', `${key}=${labelValue(value)}`], env)) ?? []).some(x => x.id === id);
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
// Paseo's agent store (R2b, the slow routes): one JSON file per session under <home>/agents/<folder>/<id>.json, holding the
// labels, status, archive time, folder, model and title that `paseo ls` and `inspect` print. Each Paseo call costs at least
// 0.7 s; reading the store costs about 0.2 s for 5,000 sessions. Read only inside withPaseoCache, only when OSGK_PASEO_CLI is
// not set (a stub CLI means a test) or OSGK_PASEO_STORE names the folder, and only files of the known form; null when it
// cannot be read, and every caller then asks Paseo as before. Commands that change something always go through Paseo.
export function agentStore(env = process.env) {
  if (!cache) return null;
  const dir = env.OSGK_PASEO_STORE || (env.OSGK_PASEO_CLI ? null : join(homedir(), '.paseo', 'agents'));
  if (!dir) return null;
  const key = `store:${dir}`;
  if (cache.has(key)) return cache.get(key);
  let st = new Map();
  try {
    for (const d of readdirSync(dir)) {
      let files = []; try { files = readdirSync(join(dir, d)).filter(f => f.endsWith('.json')); } catch { continue; }
      for (const f of files) {
        let a; try { a = JSON.parse(readFileSync(join(dir, d, f), 'utf8')); } catch { continue; }
        if (typeof a?.id !== 'string' || typeof a.cwd !== 'string' || typeof a.lastStatus !== 'string' || !a.labels || typeof a.labels !== 'object') continue;
        st.set(a.id, {id: a.id, title: a.title ?? null, status: a.lastStatus, archived: a.archivedAt != null, cwd: a.cwd, labels: a.labels,
          provider: a.provider ?? null, model: a.runtimeInfo?.model ?? a.config?.model ?? '-', thinking: a.runtimeInfo?.thinkingOptionId ?? a.config?.thinkingOptionId ?? 'auto'});   // as `inspect` prints them
      }
    }
  } catch { st = null; }
  if (st && !st.size) st = null;
  cache.set(key, st);
  return st;
}
// {listed: true}, inside withPaseoCache: read from Paseo's agent store when it can be read (agentStore), with the parent from
// its label; otherwise Paseo is asked for this one session, as outside the cache.
export function hostSession(id, env = process.env, {listed = false} = {}) {
  const st = listed ? agentStore(env) : null, x = st?.get(id);
  if (x) return {state: x.archived ? 'closed' : ['running', 'idle', 'closed'].includes(x.status) ? x.status : String(x.status ?? 'missing'),
    place: x.cwd, pair: `${x.provider}/${x.model} ${x.thinking}`.trim(), parent: x.labels['paseo.parent-agent-id'] ?? null};
  const r = paseo(['inspect', id, '--json'], env), d = r.ok ? json(r) : null;
  // answered: false when the call failed or timed out (Paseo said nothing about this session); a refusal naming AGENT_NOT_FOUND is an answer
  if (!d) { const nf = (() => { try { return JSON.parse(r.out)?.error?.code === 'AGENT_NOT_FOUND'; } catch { return false; } })(); return {state: 'missing', answered: nf}; }
  return {state: d.Archived ? 'closed' : d.Status === 'running' ? 'running' : d.Status === 'idle' ? 'idle' : String(d.Status ?? 'missing'),
    place: d.Cwd ?? null, pair: d.Model ? `${d.Provider}/${d.Model} ${d.Thinking ?? ''}`.trim() : null, parent: d.ParentAgentId ?? null};
}
export function hostName(id, env = process.env) {
  const st = agentStore(env); if (st?.has(id)) return st.get(id).title;
  const list = json(paseo(['ls', '--all', '-g', '--json'], env)) ?? [];
  return list.find(x => x.id === id)?.name ?? null;
}
// The references of every session the host has open (not closed), read once.
export function hostOpen(env = process.env) {
  return (json(paseo(['ls', '-g', '--json'], env)) ?? []).map(x => ({reference: x.id, place: x.cwd ?? null}));
}
// The Git common directory of a folder (the same for a repository's primary checkout and its linked worktrees), or null when
// the folder is gone or is not in a repository.
function commonDirOf(folder) {
  if (!folder) return null;
  const r = spawnSync('git', ['-C', String(folder).replace(/^~(?=\/)/, homedir()), 'rev-parse', '--path-format=absolute', '--git-common-dir'], {encoding: 'utf8'});
  return r.status === 0 ? r.stdout.trim() || null : null;
}
// Sessions carrying the target label that work in THIS repository (the folder's Git common directory is `repo`'s): two projects
// may share a target name, and Paseo's list spans every project (-g). `repo` defaults to the current folder.
export function hostByTarget(target, env = process.env, repo = process.cwd()) {
  const mine = commonDirOf(repo), here = new Map(), same = cwd => { if (!here.has(cwd)) here.set(cwd, mine !== null && commonDirOf(cwd) === mine); return here.get(cwd); };
  const st = agentStore(env); if (st) return [...st.values()].filter(a => a.labels['osgk-target'] === labelValue(target) && same(a.cwd)).map(a => a.id);
  return (json(paseo(['ls', '--all', '-g', '--json', '--label', `osgk-target=${labelValue(target)}`], env)) ?? []).filter(x => same(x.cwd)).map(x => x.id);
}
// The last reply: the text of the last assistant message after the last owner message, read from the session's record
// (Paseo's logs mix in the agent's thinking, SETUP-OK attempt 1). Paseo's text log only when the record cannot be read.
export const replyFrom = entries => {
  const at = entries.findLastIndex(e => e.type === 'message' && e.message?.role === 'user');
  const texts = entries.slice(at + 1).filter(e => e.type === 'message' && e.message?.role === 'assistant')
    .map(e => (Array.isArray(e.message.content) ? e.message.content : []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim()).filter(Boolean);
  return texts.length ? texts.at(-1) : null;
};
// An owner message is a user message the kit did not send: not the launch hold message (HOLD) and not one that begins PACKET_START
// (a packet, a notice, or the reply a notice carries; the same text as pi/session-store.js, which check-session compares).
const PACKET_START_TEXT = '[osgk session ';
const userText = c => (Array.isArray(c) ? c.map(b => (b?.type === 'text' ? b.text : '')).join('') : String(c ?? ''));
// ---- Usage records (command measure; design D2, D3): what each session's own record says it spent, read-only.
// The session files whose header `cwd` is one of `places`, read once. A record is one session (its stored reference, profile and
// "started by"), cut into segments at each change of its label (target and action); entries before the first label form a segment
// with target `none`. Only counts, times and references are returned: no message text and no path.
// A refused kit command starts its output with `<code> (<recovery class>)`.
const REFUSAL = /^[a-z][a-z0-9-]* \((?:retry-safe|owner-action|blocked|bootstrap)\)/;
const PACKET_FROM = /^\[osgk session start\] from (\S+)/;
const PACKET_TARGET = /^target: (.+)$/m;
// An isolated reviewer stores no label and is sent the raw review packet (reviewer-dispatch, `--task-file`): its first message
// starts with the review contract, and its review part names the change (`review kind: delivery|plan`, `change: <name>`).
const REVIEW_PACKET_START = '# 1. The review contract';
const reviewPacket = text => {
  if (!text.startsWith(REVIEW_PACKET_START)) return null;
  const part = text.slice(text.indexOf('\n# 2. The review\n') + 1), kind = /^review kind: (delivery|plan)$/m.exec(part)?.[1], name = /^change: (\S+)$/m.exec(part)?.[1];
  return kind && name && part.startsWith('# 2.') ? {target: `change ${name}`, action: kind === 'delivery' ? 'review.delivery' : 'review.planning'} : null;
};
const isOwnerText = t => !!t.trim() && t.trim() !== HOLD && !t.startsWith(PACKET_START_TEXT) && !t.startsWith(REVIEW_PACKET_START);
const emptySegment = (target, action) => ({target, action, from: null, to: null, requests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0,
  recordedCost: 0, largestRequest: 0, compactions: 0, modelMs: 0, toolMs: 0, ownerMessages: 0, ownerTimes: [], byModel: {}, calls: []});
function summarise(path) {
  let entries; try { entries = readEntries(path).filter(e => e.type !== 'session'); } catch { return null; }
  const head = (() => { try { return JSON.parse(headerLine(path)); } catch { return null; } })();
  const rec = {reference: head?.id ?? null, profile: null, startedBy: null, packetFrom: null, packetTarget: null, model: null, thinking: null, segments: []};
  let seg = emptySegment('none', null);
  const models = {};
  const touch = e => { if (e.timestamp) { const t = e.timestamp; if (!seg.from || Date.parse(t) < Date.parse(seg.from)) seg.from = t; if (!seg.to || Date.parse(t) > Date.parse(seg.to)) seg.to = t; } };
  const close = () => { if (seg.requests || seg.ownerMessages || seg.compactions) rec.segments.push(seg); };
  let firstUser = true;
  const pending = new Map();
  for (const e of entries) {
    if (e.type === 'custom' && e.customType === ENTRY_TYPE && e.data) {
      const d = e.data;
      if (d.reference) rec.reference = d.reference;
      if (d.profile) rec.profile = d.profile;
      if (d.startedBy) rec.startedBy = d.startedBy;
      const target = d.label?.target ?? 'none', action = d.label?.action ?? null;
      if (target !== seg.target || action !== seg.action) { close(); seg = emptySegment(target, action); }
      touch(e); continue;
    }
    if (e.type === 'thinking_level_change') { rec.thinking = e.thinkingLevel ?? rec.thinking; continue; }
    if (e.type === 'compaction') { seg.compactions++; touch(e); continue; }
    if (e.type !== 'message' || !e.message) continue;
    const m = e.message;
    touch(e);
    if (m.role === 'user') {
      const text = userText(m.content);
      if (firstUser) {
        firstUser = false;
        const f = PACKET_FROM.exec(text); if (f) { rec.packetFrom = f[1]; rec.packetTarget = PACKET_TARGET.exec(text)?.[1]?.trim() ?? null; }
        const rv = reviewPacket(text); if (rv) { rec.profile ??= 'reviewer'; seg.target = rv.target; seg.action = rv.action; }
      }
      if (isOwnerText(text)) { seg.ownerMessages++; if (e.timestamp) seg.ownerTimes.push(e.timestamp); }
    } else if (m.role === 'assistant') {
      seg.modelMs += Number(m.durationMs) || 0;
      // change fewer-mechanical-steps, decision 6: each tool call keeps its tool name, the first 200 characters of its command or path and
      // whether its result starts with a refusal code. The start is read only to class the call (lib/measure.mjs); it is never printed.
      for (const b of Array.isArray(m.content) ? m.content : []) if (b?.type === 'toolCall') {
        const a = typeof b.arguments === 'string' ? {command: b.arguments} : (b.arguments ?? {});
        const call = {tool: String(b.name ?? ''), start: String(a.command ?? a.path ?? a.file_path ?? '').slice(0, 200), refused: false};
        seg.calls.push(call); if (b.id) pending.set(b.id, call);
      }
      const u = m.usage; if (!u) continue;
      const input = Number(u.input) || 0, output = Number(u.output) || 0, cacheRead = Number(u.cacheRead) || 0, cacheWrite = Number(u.cacheWrite) || 0;
      seg.requests++; seg.input += input; seg.output += output; seg.cacheRead += cacheRead; seg.cacheWrite += cacheWrite;
      seg.recordedCost += Number(u.cost?.total) || 0;
      seg.largestRequest = Math.max(seg.largestRequest, input + cacheRead + cacheWrite);
      const name = m.model ?? 'unknown', b = seg.byModel[name] ??= {requests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0};
      b.requests++; b.input += input; b.output += output; b.cacheRead += cacheRead; b.cacheWrite += cacheWrite;
      models[name] = (models[name] ?? 0) + 1;
    } else if (m.role === 'toolResult') {
      seg.toolMs += Number(m.durationMs) || 0;
      const call = pending.get(m.toolCallId);
      if (call) call.refused = REFUSAL.test(userText(m.content).trimStart());
    }
  }
  close();
  rec.model = Object.entries(models).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  return rec;
}
// Every kit session record (one whose file holds a stored osgk.session entry, a start packet or a review packet) of the places, summarised once.
function placeRecords(root, place) {
  const key = `records:${root}\u0000${place}`;
  if (cache?.has(key)) return cache.get(key);
  const out = []; let dirs = []; try { dirs = readdirSync(root); } catch { return null; }
  for (const d of dirs) {
    let files = []; try { files = readdirSync(join(root, d)).filter(f => f.endsWith('.jsonl')).sort(); } catch { continue; }
    let here = false;
    for (const f of files) {
      const path = join(root, d, f);
      if (!here) { const first = headerLine(path); if (first === null) continue; try { if (JSON.parse(first).cwd !== place) break; } catch { continue; } here = true; }
      let text; try { text = readFileSync(path, 'utf8'); } catch { continue; }
      if (!text.includes(ENTRY_TYPE) && !text.includes(PACKET_START_TEXT) && !text.includes(REVIEW_PACKET_START)) continue;
      const rec = summarise(path); if (rec) out.push(rec);
    }
  }
  if (cache) cache.set(key, out);
  return out;
}
const totalOf = segments => segments.reduce((t, s) => { for (const k of ['requests', 'input', 'output', 'cacheRead', 'cacheWrite', 'compactions', 'modelMs', 'toolMs', 'ownerMessages']) t[k] += s[k]; t.largestRequest = Math.max(t.largestRequest, s.largestRequest); return t; },
  {requests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, compactions: 0, modelMs: 0, toolMs: 0, ownerMessages: 0, largestRequest: 0});
// {places, names, seeds}: the sessions of a target (and its lineage) from the session records of its places: a record is kept when its
// reference is one of `seeds`, a segment's label names one of `names`, or its start packet names one of `names`; then, repeatedly,
// every record that a kept record started (its stored `startedBy`, or its packet's `from`). Returns {records, handOffs, readable}:
// `readable` is false when the sessions folder cannot be read. Writes nothing, starts no process, calls no Paseo command.
function keptRecords({places, names = [], seeds = []}, env = process.env) {
  const root = sessionsRoot(env), all = new Map(); let readable = true;
  for (const place of places) {
    const found = placeRecords(root, place);
    if (found === null) { readable = false; continue; }
    for (const r of found) {
      const k = r.reference ?? `file-${all.size}`, have = all.get(k);
      if (have) { have.segments.push(...r.segments); have.profile ??= r.profile; have.startedBy ??= r.startedBy; } else all.set(k, structuredClone(r));
    }
  }
  const kept = new Map(), isSeed = new Set(seeds), isName = new Set(names);
  for (const [ref, r] of all) if (isSeed.has(ref) || r.segments.some(s => isName.has(s.target)) || isName.has(r.packetTarget)) kept.set(ref, r);
  for (let grew = true; grew;) {
    grew = false;
    for (const [ref, r] of all) if (!kept.has(ref) && (kept.has(r.startedBy) || kept.has(r.packetFrom))) { kept.set(ref, r); grew = true; }
  }
  return {readable, all, kept, root};
}
export function usageRecords(selection, env = process.env) {
  const {readable, all, kept} = keptRecords(selection, env);
  const shape = r => ({reference: r.reference, profile: r.profile, startedBy: r.startedBy ?? r.packetFrom, model: r.model, thinking: r.thinking, segments: r.segments, total: totalOf(r.segments)});
  const handOffs = [];
  for (const r of kept.values()) {
    const by = r.startedBy ?? r.packetFrom;
    if (r.profile === 'planner' && by && !kept.has(by) && !handOffs.some(h => h.reference === by)) handOffs.push(all.has(by) ? shape(all.get(by)) : {reference: by, missing: true});
  }
  return {readable, records: [...kept.values()].map(shape), handOffs};
}
// The owner turns after a time (the round count of review.dispose; design decision 1): the owner messages later than `since` in the
// kept records' segments whose target is one of `names` or `none`, and in every segment of the calling session's own record `self`
// (wherever it lives; it is not counted twice). Only the time of a message is read, never its words. `readable` is false when `self`
// is given and cannot be read, or when none is given and no record under `places` can be read; `looked` names what was looked for.
export function ownerTurnsSince({places, names = [], seeds = [], self = null, since}, env = process.env) {
  const {all, kept, root} = keptRecords({places, names, seeds}, env), from = Date.parse(since), isName = new Set(names);
  const later = segs => segs.reduce((n, s) => n + (s.ownerTimes ?? []).filter(t => Date.parse(t) > from).length, 0);
  let own = null;
  if (self) { try { own = existsSync(self) ? summarise(self) : null; } catch { own = null; } }
  if (self && !own) return {readable: false, turns: 0, looked: self};
  if (!self && !all.size) return {readable: false, turns: 0, looked: root};
  let turns = 0;
  for (const r of kept.values()) if (!own || !own.reference || r.reference !== own.reference) turns += later(r.segments.filter(s => s.target === 'none' || isName.has(s.target)));
  if (own) turns += later(own.segments);
  return {readable: true, turns, looked: self ?? root};
}

// An owner stop is a turn (owner-stops-by-turn, decision 1). `askedOwner` records that the kit asked for a stop: the time goes under `key`
// in the session's `owner-asked` mark, and an ask already outstanding keeps its time, so printing a list again never moves an ask
// past the owner's answer. `ownerTurnAfterAsk` passes when the owner has taken a turn since the ask; with no ask outstanding the
// owner's latest turn counts (a direction given first). An unreadable record with no ask does not pass; with an ask outstanding it
// passes, so the owner is asked once more and no more. Only message times are read, never words. A pass clears the ask.
export function askedOwner(reference, key, env = process.env) {
  if (!reference) return null;
  const marks = readMark(reference, 'owner-asked', env) ?? {};
  if (marks[key]) return marks[key];
  marks[key] = new Date().toISOString();
  mark(reference, 'owner-asked', marks, env);
  return marks[key];
}
export function ownerTurnAfterAsk({me, key, env = process.env}) {
  const marks = me?.reference ? readMark(me.reference, 'owner-asked', env) ?? {} : {}, asked = marks[key] ?? null;
  const r = ownerTurnsSince({places: [], self: selfRecord(me, undefined, env), since: asked ?? '1970-01-01T00:00:00.000Z'}, env);
  const pass = r.readable ? r.turns > 0 : asked !== null;
  if (pass && asked !== null) { delete marks[key]; mark(me.reference, 'owner-asked', marks, env); }
  return {pass, readable: r.readable, asked, looked: r.looked};
}

// Whether Paseo's agent record of a session (`<paseo home>/agents/*/<reference>.json`) says it is archived. Reads files only:
// `paseo logs` and `paseo send` start an archived agent's process again (Paseo 0.11.2), so the kit never calls them for one.
export function isClosed(reference, env = process.env) {
  const root = join(env.PASEO_HOME || join(env.HOME || homedir(), '.paseo'), 'agents');
  try {
    for (const folder of readdirSync(root, {withFileTypes: true})) {
      if (!folder.isDirectory()) continue;
      try { const a = JSON.parse(readFileSync(join(root, folder.name, `${reference}.json`), 'utf8')); if (a.id === reference) return a.archivedAt != null; } catch {}
    }
  } catch {}
  return false;
}
// The processes under procRoot whose environment names an archived agent of Paseo's agent records (<paseo home>/agents/*/<id>.json).
// A process that cannot be read is skipped. Reads files only.
export function archivedRunning(procRoot = '/proc', env = process.env) {
  const root = join(env.PASEO_HOME || join(env.HOME || homedir(), '.paseo'), 'agents'), archived = new Map(), items = [];
  try {
    for (const d of readdirSync(root, {withFileTypes: true})) {
      if (!d.isDirectory()) continue;
      let files = []; try { files = readdirSync(join(root, d.name)).filter(f => f.endsWith('.json')); } catch { continue; }
      for (const f of files) { try { const a = JSON.parse(readFileSync(join(root, d.name, f), 'utf8')); if (typeof a?.id === 'string' && a.archivedAt != null) archived.set(a.id, a.title ?? null); } catch {} }
    }
  } catch { return items; }
  if (!archived.size) return items;
  let pids = []; try { pids = readdirSync(procRoot).filter(x => /^\d+$/.test(x)); } catch { return items; }
  for (const pid of pids) {
    let id;
    try { id = readFileSync(join(procRoot, pid, 'environ'), 'latin1').split('\0').find(v => v.startsWith('PASEO_AGENT_ID='))?.slice(15); } catch { continue; }
    if (!id || !archived.has(id)) continue;
    let mb = '?'; try { const kb = /VmRSS:\s+(\d+)/.exec(readFileSync(join(procRoot, pid, 'status'), 'utf8'))?.[1]; if (kb) mb = Math.round(kb / 1024); } catch {}
    const title = archived.get(id);
    items.push({kind: 'archived agent', what: `${id}${title ? ` (${title})` : ''}, pid ${pid}, ${mb} MB`, why: 'archived, but its process still runs', recommendation: 'end it when its work is not needed', command: null});
  }
  return items;
}
export function hostLastReply(id, file = null, env = process.env) {
  if (file) { const reply = replyFrom(currentBranch(readEntries(file))); if (reply !== null) return reply; }
  if (isClosed(id, env)) return null;
  const r = paseo(['logs', id, '--filter', 'text'], env);
  return r.ok ? r.out.trim().split('\n').slice(-40).join('\n') : null;
}

// Stores a state. For the caller (`self: true`) the session must be ready; for another session the request waits for its
// next event. Both copy the name and the label keys to Paseo under the Paseo adapter. Returns {request, warning}.
export function store({reference, adapter}, state, {name, env = process.env, ...rest} = {}) {
  const request = leaveRequest(reference, {state: {schema: SCHEMA, ...state, reference}, ...(name ? {name} : {})}, env);
  let warning = adapter === 'paseo' ? hostCopy(reference, state, name, env) : null;
  // routing-adapter D5, D10: `prev` (the label before this write) is given only by a planner's idea-to-change move, which renames its workspace
  if (adapter === 'paseo' && 'prev' in rest) { const note = workspaceRename(reference, state, rest.prev, env); if (note) warning = [warning, note].filter(Boolean).join('\n'); }
  return {request, warning};
}
const home = f => real(String(f ?? '').replace(/^~(?=\/)/, homedir()));
// The primary checkout: a folder whose `.git` is a directory (a linked worktree's `.git` is a file). Its workspaces that are not
// titled for a target are the folder's own, which the kit never renames or archives (task 3.6a item 5).
export const isPrimaryCheckout = folder => { try { return statSync(join(folder, '.git')).isDirectory(); } catch { return false; } };
// The workspace id Paseo's agent record of a session names (open records only), or null.
function agentWorkspaceId(reference, env = process.env) {
  const root = join(env.PASEO_HOME || join(env.HOME || homedir(), '.paseo'), 'agents');
  try {
    for (const folder of readdirSync(root, {withFileTypes: true})) {
      if (!folder.isDirectory()) continue;
      try { const a = JSON.parse(readFileSync(join(root, folder.name, `${reference}.json`), 'utf8')); if (a.id === reference && !a.archivedAt) return a.workspaceId ?? null; } catch {}
    }
  } catch {}
  return null;
}
// `paseo workspace rename <id> <title>` (routing-adapter D5, task 3.6a, D10). Called by `store` when a planner's target moves
// from `idea <slug>` to `change <name>`: renames the workspace that holds the planner and is titled for its idea (by the agent
// record, else the one such workspace on its folder), whatever other workspaces or sessions share the folder, unless another
// workspace of the project has the title. The kit renames only a workspace it made: D10 removed the first-label rename, since an
// unlabelled session under Paseo hands a planner action to a session in its target's own workspace (`ownWorkspace`).
// Returns null (nothing to do, or done: "workspace renamed: …") or a printed note; a skip or a failure never fails the call.
export function workspaceRename(reference, state, prev, env = process.env) {
  const label = state?.label, target = label?.target;
  if (label?.mode !== 'GOVERNED' || !/^change \S+$/.test(target ?? '')) return null;
  if (!prev?.target?.startsWith('idea ') || state.profile !== 'planner') return null;
  const me = json(paseo(['inspect', reference, '--json'], env));
  if (!me?.Cwd) return 'rename-skipped: the session\'s folder cannot be read';
  const folder = home(me.Cwd);
  const list = json(paseo(['workspace', 'ls', '--json'], env));
  if (!Array.isArray(list)) return 'rename-skipped: the workspace list cannot be read';
  const here = list.filter(w => home(w.cwd) === folder);
  const held = agentWorkspaceId(reference, env), idea = here.filter(w => w.name === prev.target);
  const ws = held ? list.find(w => w.workspaceId === held && w.name === prev.target) : idea.length === 1 ? idea[0] : null;
  if (!ws) return list.some(w => w.name === target && (held ? w.workspaceId === held : here.includes(w))) ? null : `rename-skipped: no workspace titled "${prev.target}" holds the session`;
  if (list.some(w => w.workspaceId !== ws.workspaceId && w.project === ws.project && w.name === target)) return `rename-skipped: another workspace is already titled "${target}"`;
  const r = paseo(['workspace', 'rename', ws.workspaceId, target], env);
  return r.ok ? `workspace renamed: ${ws.name} → ${target}` : `rename-failed: ${r.err.split('\n')[0] || 'paseo failed'}`;
}
// D10: whether the caller's workspace is its target's own, so that an unlabelled session's planner action runs in place. Own when
// its agent record names a workspace whose project is `project`, whose cwd is one of `folders` (the checkout, or the change's
// worktree), and whose title is one of `titles` (the lineage's `idea <slug>`, `change <name>`, `change <name> · worktree`).
// {own: true|false, workspace} or {unknown: reason} when the record or the list cannot be read.
// D10: whether this adapter's sessions hand an unlabelled planner action on (true for Paseo only).
export const handsOff = me => me?.adapter === 'paseo';
export function ownWorkspace(reference, {titles, folders, project}, env = process.env) {
  const id = agentWorkspaceId(reference, env);
  if (!id) return {unknown: `no open Paseo agent record of ${reference} names a workspace`};
  const list = json(paseo(['workspace', 'ls', '--json'], env));
  if (!Array.isArray(list)) return {unknown: 'the workspace list cannot be read'};
  const w = list.find(x => x.workspaceId === id);
  if (!w) return {unknown: `the workspace ${id} of ${reference} is not in the workspace list`};
  const own = w.project === project && folders.some(f => home(f) === home(w.cwd)) && titles.includes(w.name);
  return {own, workspace: {id, name: w.name ?? null}};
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
// The provider each profile runs under (C4 D6): one table. A reviewer runs under Paseo's `pi-reviewer`, where no K extension
// loads, so it writes none of K's files; every other profile keeps `pi`.
export const PROFILE_PROVIDERS = {reviewer: 'pi-reviewer'};
export const providerFor = profile => PROFILE_PROVIDERS[profile] ?? PROVIDER;
export const providerMissing = provider => `the harness lists no available provider ${provider}; a reviewer runs only under it, and no configuration is changed`;
// The paths the test guard refuses (C4 D6 step 4), relative to the home folder.
export const GUARDED_PATHS = ['.config/', '.cache/paseo-windows/'];
// A session's log: its text (the assistant's words) or the full log with its tool calls. '' when it cannot be read.
export const hostLog = (id, {full = false} = {}, env = process.env) => isClosed(id, env) ? '' : paseo(['logs', id, ...(full ? [] : ['--filter', 'text'])], env).out;
export function inventoryHas({model, thinking}, env = process.env, provider = PROVIDER) {
  const ls = paseo(['provider', 'ls', '--json'], env), providers = json(ls);
  if (!Array.isArray(providers)) return {ok: false, reason: 'inventory-unreadable', detail: ls.err.split('\n')[0] || 'no provider list'};
  if (!providers.some(p => p.provider === provider && p.status === 'available')) return {ok: false, reason: 'provider-unavailable', provider};
  const ms = paseo(['provider', 'models', provider, '--json'], env), models = json(ms);
  if (!Array.isArray(models)) return {ok: false, reason: 'inventory-unreadable', detail: ms.err.split('\n')[0] || 'no model list'};
  const found = models.find(m => m.id === model);
  if (!found) return {ok: false, reason: 'model-unavailable'};
  if (!Array.isArray(found.thinkingOptionIds) || !found.thinkingOptionIds.includes(thinking)) {
    return {ok: false, reason: 'thinking-unsupported', detail: `options: ${(found.thinkingOptionIds ?? []).join(', ') || 'none'}`};
  }
  return {ok: true};
}

// ---- start under Paseo (design D4, D6; carried from v1's launch.mjs and paseo.mjs) ----
import {realpathSync, mkdtempSync, rmSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
const real = p => { try { return realpathSync(p); } catch { return p; } };
export const HOLD = 'OSGK session launch. Take no action and reply only ready; your task arrives in the next message.';
export const newMarker = () => randomBytes(4).toString('hex');

// The project of a checkout, found by its path and made once when missing. {ok, id, name} or {ok: false, detail}.
export function projectFor(primary, env = process.env, {make = true} = {}) {
  const find = () => (json(paseo(['project', 'ls', '--json'], env)) ?? []).find(p => real(p.path) === real(primary));
  let p = find();
  if (!p && make) { const r = paseo(['project', 'create', primary, '--json'], env); if (!r.ok) return {ok: false, detail: r.err.split('\n')[0] || 'project create failed'}; p = find(); }
  return p ? {ok: true, id: p.projectId, name: p.name} : {ok: false, detail: `no project for ${primary}`};
}
// A target's workspace, found by its title among the project's workspaces on that folder; made when there is none.
// {ok, id, made} or {ok: false, code, detail}.
export function workspaceFor({project, folder, title}, env = process.env, {make = true} = {}) {
  const list = json(paseo(['workspace', 'ls', '--json'], env));
  if (!Array.isArray(list)) return {ok: false, code: 'workspace-unreadable', detail: 'the workspace list cannot be read'};
  const m = list.filter(w => w.project === project.name && real(w.cwd) === real(folder) && w.name === title);
  if (m.length > 1) return {ok: false, code: 'workspace-ambiguous', detail: `${m.length} workspaces are titled "${title}": ${m.map(w => w.workspaceId).join(', ')}`};
  if (m.length === 1) return {ok: true, id: m[0].workspaceId, made: false};
  if (!make) return {ok: false, code: 'workspace-missing', detail: `no workspace is titled "${title}"`};
  const r = paseo(['workspace', 'create', '--isolation', 'local', '--path', folder, '--project', project.id, '--title', title, '--json'], env), w = r.ok ? json(r) : null;
  return w?.workspaceId ? {ok: true, id: w.workspaceId, made: true} : {ok: false, code: 'workspace-create-failed', detail: r.err.split('\n')[0] || 'workspace create failed'};
}
// The open workspace that holds a session, from Paseo's agent record (task 3.6: the completion worker joins its planner's
// workspace, whatever its title). With `folder` and `project` (task 3.6a item 2) the workspace is accepted only when its cwd is
// that folder and its project is that one. {ok, id} or {ok: false, detail}; found, never made.
export function workspaceOfAgent(reference, env = process.env, {folder = null, project = null} = {}) {
  const id = agentWorkspaceId(reference, env);
  if (!id) return {ok: false, detail: `no open agent record of ${reference} names a workspace`};
  const list = json(paseo(['workspace', 'ls', '--json'], env));
  if (!Array.isArray(list)) return {ok: false, detail: 'the workspace list cannot be read'};
  const w = list.find(x => x.workspaceId === id);
  if (!w) return {ok: false, detail: `the workspace ${id} of ${reference} is not open`};
  if ((folder && home(w.cwd) !== home(folder)) || (project && w.project !== project)) return {ok: false, detail: `the workspace ${id} of ${reference} is not on ${folder ?? 'the place'} in project ${project ?? '?'}`};
  return {ok: true, id};
}
// The existing workspace of a folder, for a title-only start (no target): found, never made. Paseo puts a session
// started with no --workspace in the caller's workspace, so a title-only start names the folder's own. A workspace titled for a
// target is never taken as the folder's own (D10 removed the fallback for a lone renamed one); the caller's own workspace is
// joined first, through `workspaceOfAgent`. {ok, id} or {ok: false, code, detail}.
export function workspaceOfFolder(folder, env = process.env) {
  const list = json(paseo(['workspace', 'ls', '--json'], env));
  if (!Array.isArray(list)) return {ok: false, code: 'workspace-unreadable', detail: 'the workspace list cannot be read'};
  // a target's own workspaces (titled `idea <slug>`, `change <name>`, or `… · worktree`) are on the same folder; they are not the folder's
  const m = list.filter(w => real(w.cwd) === real(folder) && !/^(idea|change) \S+/.test(w.name ?? ''));
  if (m.length > 1) return {ok: false, code: 'workspace-ambiguous', detail: `${m.length} workspaces are on ${folder}: ${m.map(w => w.workspaceId).join(', ')}`};
  if (!m.length) return {ok: false, code: 'workspace-missing', detail: `no harness workspace is on ${folder}; register the folder with the harness first`};
  return {ok: true, id: m[0].workspaceId};
}
// Sessions whose title carries the marker, in the folder. null when the list cannot be read.
function byMarker(marker, folder, env) {
  const list = json(paseo(['ls', '--all', '-g', '--json'], env));
  if (!Array.isArray(list)) return null;
  return list.filter(x => typeof x.name === 'string' && x.name.includes(`[${marker}]`) && (!x.cwd || real(x.cwd.replace(/^~(?=\/)/, homedir())) === real(folder)));
}
// The one variable a started session gets from its starter (C4 D3): Paseo's daemon starts sessions with its own environment,
// whose `openspec` is not the pinned CLI. Nothing else is forwarded, so a test session's clean environment is kept.
export function forwardEnv(env) {
  return env.OSGK_OPENSPEC_CLI ? ['--env', `OSGK_OPENSPEC_CLI=${env.OSGK_OPENSPEC_CLI}`] : [];
}
// Launches on the holding prompt, at most twice. {status: 'launched', reference, adopted?} | {status: 'failed', detail} |
// {status: 'uncertain', marker, reference?, detail}.
// `prompt` replaces the holding prompt: a reviewer's first prompt is its packet (C4 D6), and nothing is delivered after.
export function launch({workspace, place, title, pair, labels = [], marker = newMarker(), provider = PROVIDER, prompt = HOLD}, env = process.env) {
  const args = ['run', '--background', '--json', ...(workspace ? ['--workspace', workspace] : []), '--cwd', place,
    '--title', `${title} [${marker}]`, '--provider', provider, '--model', pair.model, '--thinking', pair.thinking,
    ...labels.flatMap(l => ['--label', l]), ...forwardEnv(env), prompt];
  let last = '';
  for (let n = 1; n <= 2; n++) {
    const r = paseo(args, env), started = r.ok ? json(r) : null;
    if (started?.agentId) return {status: 'launched', reference: started.agentId, attempts: n, marker};
    last = r.unknown ? 'the launcher did not answer in time and was stopped' : (r.err.split('\n')[0] || 'no agent id in the reply');
    const found = byMarker(marker, place, env);
    if (found === null) return {status: 'uncertain', marker, detail: `${last}; the session list cannot be read`, attempts: n};
    if (found.length === 1) return {status: 'launched', reference: found[0].id, adopted: true, attempts: n, marker};
    if (found.length > 1) return {status: 'uncertain', marker, detail: `${found.length} sessions carry the marker: ${found.map(x => x.id).join(', ')}`, attempts: n};
  }
  return {status: 'uncertain', marker, detail: `two attempts failed (${last}) and no session carries the marker`, attempts: 2};
}
// The check after the launch: the session exists in the intended place, with the provider and the pair. {ok, detail}.
// `profile` decides the provider accepted: `pi-reviewer` for the reviewer only (providerFor).
export function verify(reference, {place, pair, profile = null}, env = process.env) {
  const r = paseo(['inspect', reference, '--json'], env), d = r.ok ? json(r) : null;
  if (!d) return {ok: false, detail: 'the session cannot be inspected'};
  const bad = [];
  if (real(d.Cwd ?? '') !== real(place)) bad.push(`folder ${d.Cwd} is not ${place}`);
  if (d.Provider !== providerFor(profile)) bad.push(`provider ${d.Provider}`);
  if (d.Model !== pair.model || d.Thinking !== pair.thinking) bad.push(`pair ${d.Model} ${d.Thinking} is not ${pair.model} ${pair.thinking}`);
  if (d.Archived) bad.push('archived');
  return {ok: !bad.length, detail: bad.join('; ')};
}
// Makes the session independent of the one that started it (P2: archiving a parent archives its children).
export function detach(reference, env = process.env) {
  const r = paseo(['agent', 'detach', reference], env);
  return r.ok ? null : `the session was not detached: ${r.err.split('\n')[0] || 'paseo failed'}`;
}
// Delivers one packet through a private temporary file that never outlives the call.
export function deliver(reference, packet, env = process.env, {reopen = false} = {}) {
  if (!reopen && isClosed(reference, env)) return {ok: false, detail: 'the session is closed'};
  const dir = mkdtempSync(join(tmpdir(), 'osgk-packet-'));
  try {
    const file = join(dir, 'packet.txt'); writeFileSync(file, packet, {mode: 0o600});
    const r = paseo(['send', reference, '--prompt-file', file, '--no-wait'], env);
    return r.ok ? {ok: true} : {ok: false, unknown: r.unknown, detail: r.err.split('\n')[0] || 'send failed'};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
// Stops a session and archives it; its files are kept. {ok, detail}.
export function stopAndArchive(reference, env = process.env) {
  const s = paseo(['stop', reference], env), a = paseo(['archive', reference], env);
  return a.ok ? {ok: true} : {ok: false, detail: (a.err || s.err).split('\n')[0] || 'archive failed'};
}

// ---- The files of design D7 in a session's request folder ----
// busy: the session is in a turn (the extension writes it on before_agent_start and removes it first on agent_settled).
// deliver-<n>.json: one packet queued for the end of the session's turn ({packet, from, kind}).
// returned / closing: the session made a return, or is being closed, during this turn.
// waiting-<caller>: the caller is waiting for this session now. wait-<caller>.json: the record size, kept between waits.
const inDir = (reference, name, env) => join(requestDir(reference, env), name);
export const isBusy = (reference, env = process.env) => existsSync(inDir(reference, 'busy', env));
export function mark(reference, name, value = '', env = process.env) {
  ensureDir(requestDir(reference, env));
  writeFileSync(inDir(reference, name, env), typeof value === 'string' ? value : JSON.stringify(value), {mode: 0o600});
}
export const unmark = (reference, name, env = process.env) => { try { unlinkSync(inDir(reference, name, env)); return true; } catch { return false; } };
export const marked = (reference, name, env = process.env) => existsSync(inDir(reference, name, env));
export function readMark(reference, name, env = process.env) { try { return JSON.parse(readFileSync(inDir(reference, name, env), 'utf8')); } catch { return null; } }
// Writes one delivery file, whole, then renamed into place. Returns its path.
export function queueDelivery(reference, delivery, env = process.env) {
  const dir = requestDir(reference, env); ensureDir(dir);
  const n = `${Date.now()}`.padStart(15, '0') + String(process.pid % 100000).padStart(5, '0') + String(seq++).padStart(4, '0');
  const tmp = join(dir, `.deliver-${n}.tmp`), path = join(dir, `deliver-${n}.json`);
  writeFileSync(tmp, JSON.stringify(delivery), {mode: 0o600}); renameSync(tmp, path);
  return path;
}
export function deliveries(reference, env = process.env) {
  const dir = requestDir(reference, env);
  try { return readdirSync(dir).filter(f => /^deliver-\d+\.json$/.test(f)).sort().map(f => join(dir, f)); } catch { return []; }
}
// Takes a delivery file by renaming it: whoever renames it first delivers it. null when another took it.
export function take(path) {
  const taken = path.replace(/\.json$/, `.taken-${process.pid}-${seq++}`);
  try { renameSync(path, taken); return taken; } catch { return null; }
}
export const putBack = (taken, path) => { try { renameSync(taken, path); return true; } catch { return false; } };
export function readTaken(taken) { try { return JSON.parse(readFileSync(taken, 'utf8')); } catch { return null; } }
export const dropTaken = taken => { try { unlinkSync(taken); } catch {} };
// The size of a session's record, for `wait`'s stall check: Pi's session file when it is known, else Paseo's log.
export function recordSize(reference, file, env = process.env) {
  if (file) { try { return statSync(file).size; } catch {} }
  if (isClosed(reference, env)) return null;
  const r = paseo(['logs', reference], env);
  return r.ok ? Buffer.byteLength(r.out) : null;
}
// Whether the record's last reply ended in an error (Pi's stopReason on the last assistant message).
export function endedInError(file) {
  if (!file || !existsSync(file)) return false;
  const last = currentBranch(readEntries(file)).filter(e => e.type === 'message' && e.message?.role === 'assistant').pop();
  return last?.message?.stopReason === 'error' || last?.message?.stopReason === 'aborted';
}
export const stop = (reference, env = process.env) => paseo(['stop', reference], env).ok;
export const rename = (reference, name, env = process.env) => paseo(['agent', 'update', reference, '--name', name], env).ok;
export const sleepMs = ms => { cache?.clear(); return Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); };
// The repository a folder belongs to (its common Git directory), to keep a return in one repository.
export function commonDir(dir) {
  const r = spawnSync('git', ['-C', dir, 'rev-parse', '--path-format=absolute', '--git-common-dir'], {encoding: 'utf8'});
  return r.status === 0 ? realOr(r.stdout.trim()) : null;
}
const realOr = p => { try { return realpathSync(p); } catch { return p; } };
// The open agents in the given workspaces, labelled or not, from Paseo's agent files
// (`<paseo home>/agents/<folder>/<id>.json`, `workspaceId`, `archivedAt`): `paseo ls` gives no workspace (L7, design D6).
// {ok: true, ids} or {ok: false, detail} when the files cannot be read.
export function openAgentsIn(workspaceIds, env = process.env) {
  const root = join(env.PASEO_HOME || join(env.HOME || homedir(), '.paseo'), 'agents');
  const ids = [];
  try {
    for (const folder of readdirSync(root, {withFileTypes: true})) {
      if (!folder.isDirectory()) continue;
      for (const f of readdirSync(join(root, folder.name)).filter(n => n.endsWith('.json'))) {
        const a = JSON.parse(readFileSync(join(root, folder.name, f), 'utf8'));
        if (workspaceIds.includes(a.workspaceId) && !a.archivedAt) ids.push(a.id);
      }
    }
  } catch (e) { return {ok: false, detail: `Paseo's agent files cannot be read (${e.code || e.message})`}; }
  return {ok: true, ids};
}
// A target's workspaces (its own and its worktree's), for the archive at close (L7, task 1.4). Only when no open session
// carries the target's label, and only a workspace with no open agent in it, labelled or not; one is kept, with the
// reason, when that cannot be told. {archived: [ids], left?: reason}.
export function archiveTargetWorkspaces(target, primary, env = process.env) {
  const open = (json(paseo(['ls', '--json', '--label', `osgk-target=${labelValue(target)}`], env)) ?? []).filter(x => x.status !== 'closed');
  if (open.length) return {archived: [], left: `${open.length} open session${open.length > 1 ? 's' : ''} still carr${open.length > 1 ? 'y' : 'ies'} the target`};
  const project = projectFor(primary, env, {make: false});
  if (!project.ok) return {archived: [], left: project.detail};
  const list = json(paseo(['workspace', 'ls', '--json'], env)) ?? [];
  const mine = list.filter(w => w.project === project.name && (w.name === target || w.name === `${target} · worktree`));
  const archived = [], left = [];
  for (const w of mine) {
    // task 3.6a item 5: the only workspace on the primary checkout is the folder's own (an earlier kit renamed it), so it stays
    if (isPrimaryCheckout(home(w.cwd)) && list.filter(x => home(x.cwd) === home(w.cwd)).length === 1) { left.push(`${w.workspaceId}: the folder's own workspace (the only one on ${w.cwd}) is never archived`); continue; }
    const here = openAgentsIn([w.workspaceId], env);
    if (!here.ok) { left.push(`${w.workspaceId}: ${here.detail}`); continue; }
    if (here.ids.length) { left.push(`${w.workspaceId}: open agent${here.ids.length > 1 ? 's' : ''} ${here.ids.join(', ')} still in it`); continue; }
    if (paseo(['workspace', 'archive', w.workspaceId], env).ok) archived.push(w.workspaceId);
  }
  return left.length ? {archived, left: left.join('; ')} : {archived};
}
