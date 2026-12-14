// How a session is started (hand-over.md, "The launcher"). Two forms with the same operations: Paseo, used when its
// command is present, and the plain command line (`pi -p`, detached, output to a file). Every external call runs through
// spawnSync with an argument array and a 60 second limit; nothing here prints. The model of a role comes from models.mjs.
import {resolve} from 'node:path';
import {homedir} from 'node:os';
import {spawnSync, spawn} from 'node:child_process';
import {readFileSync, openSync, closeSync, existsSync, statSync, realpathSync} from 'node:fs';
import {join, delimiter} from 'node:path';
import {resolveModels} from './models.mjs';
import {readsChanged} from './git-store.mjs';

const LIMIT_MS = 60_000;
const firstLine = s => String(s ?? '').trim().split('\n')[0];

// The environment a session the kit starts is given: the caller's own, without the workspace and session it runs in and without its pi
// settings, so a start never inherits where it runs or what it uses. Every start path passes this, never the caller's environment as it is.
const INHERITED = new Set(['PASEO_AGENT_ID', 'PASEO_WORKSPACE_ID']);
export function sessionEnv(env = process.env) {
  const out = {};
  for (const [k, v] of Object.entries(env ?? {})) if (!INHERITED.has(k) && !k.startsWith('PI_')) out[k] = v;
  return out;
}

// The role covering a workflow, with its model and effort and the level each was chosen at (models.mjs). The provider defaults to 'pi': the
// model string names the backend. `opts` is optional: {repo, env, plan, choice: {model, thinking}, ratings, taskProfile: {name, reason}}; without it the kit's defaults apply.
// The role's profile and what picked it come back too (null for a role with none).
export function resolveRole(kitRoot, workflow, {repo = null, env = {}, plan = null, choice = null, ratings = null, taskProfile = null} = {}) {
  const roles = resolveModels({kitRoot, repo, env, plan, handOver: choice ? {workflow, ...choice} : null, ratings, taskProfile});
  for (const r of Object.values(roles)) {
    if (!r.workflows.includes(workflow)) continue;
    return {role: r.role, provider: r.provider, providerLevel: r.providerLevel, model: r.model, thinking: r.thinking, modelLevel: r.modelLevel, thinkingLevel: r.thinkingLevel, profile: r.profile, profileWhy: r.profileWhy};
  }
  throw new Error(`no model role covers the workflow '${workflow}'`);
}

// A command found on PATH, as its full path, or null.
function onPath(name, env) {
  for (const dir of String(env.PATH ?? '').split(delimiter).filter(Boolean)) {
    const p = join(dir, name);
    try { if (statSync(p).isFile()) return p; } catch { /* not here */ }
  }
  return null;
}

export function launcherFor(env = process.env) {
  if (env.GOVKIT_LAUNCHER === 'none') return null;
  const cliForm = {kind: 'cli', cli: env.GOVKIT_PI_CLI || 'pi'};
  if (env.GOVKIT_LAUNCHER === 'cli') return cliForm;
  const paseo = env.GOVKIT_PASEO_CLI || onPath('paseo', env);
  return paseo ? {kind: 'paseo', cli: paseo} : cliForm;
}

// Paseo's command for reading what is running: `GOVKIT_PASEO_CLI`, else `paseo` on PATH, whatever GOVKIT_LAUNCHER says; null when there is none.
export function paseoFor(env = process.env) {
  const cli = env.GOVKIT_PASEO_CLI || onPath('paseo', env);
  return cli ? {kind: 'paseo', cli} : null;
}
const homeOf = env => env.HOME || homedir();
const expand = (p, env) => (p === '~' ? homeOf(env) : String(p).startsWith('~/') ? join(homeOf(env), String(p).slice(2)) : String(p));
// The folders of the agents Paseo shows as running (`ls --global --json`), `~` expanded: {ok: true, folders} or {ok: false, why}.
export function runningFolders(env = process.env) {
  const l = paseoFor(env);
  if (!l) return {ok: false, why: 'there is no paseo command (GOVKIT_PASEO_CLI, or paseo on PATH)'};
  const r = runJson(l, ['ls', '--global', '--json']);
  if (!r.ok) return {ok: false, why: r.why};
  if (!Array.isArray(r.json)) return {ok: false, why: 'paseo ls --global --json gave no list'};
  return {ok: true, folders: r.json.filter(a => String(a?.status ?? a?.Status ?? '').toLowerCase() === 'running').map(a => a?.cwd ?? a?.Cwd).filter(c => typeof c === 'string' && c).map(c => expand(c, env))};
}
// The folders of Paseo's projects (`project ls --json`), `~` expanded: {ok: true, folders} or {ok: false, why}.
export function paseoProjectFolders(env = process.env) {
  const l = paseoFor(env);
  if (!l) return {ok: false, why: 'there is no paseo command (GOVKIT_PASEO_CLI, or paseo on PATH)'};
  const r = runJson(l, ['project', 'ls', '--json']);
  if (!r.ok) return {ok: false, why: r.why};
  if (!Array.isArray(r.json)) return {ok: false, why: 'paseo project ls --json gave no list'};
  return {ok: true, folders: r.json.map(p => p?.path).filter(c => typeof c === 'string' && c && c !== '/').map(c => expand(c, env))};
}

// A reason without the 'Error: ' the host puts on it, so the message the caller throws does not carry two of them.
const withoutErrorPrefix = x => String(x).replace(/^Error:\s*/, '');
// The reason in a JSON message of several lines: its last line starting 'Error:', else its first line that is not a 'Warning:'; a
// one-line message is given as it is. The prefix the host adds is stripped, since the caller adds its own.
function messageReason(msg) {
  const lines = msg.split('\n').map(x => x.trim()).filter(Boolean);
  if (lines.length <= 1) return withoutErrorPrefix(firstLine(msg));
  const picked = [...lines].reverse().find(x => x.startsWith('Error:')) ?? lines.find(x => !x.startsWith('Warning:')) ?? lines[0];
  return withoutErrorPrefix(picked) || picked;
}

// Paseo's own reason for a refused command: the JSON error.message in its stdout or stderr (the JSON may follow its warnings), else the
// first stderr line that is not a warning or a workspace note. '' when it gave none.
function paseoReason(r) {
  for (const text of [r.stdout, r.stderr]) {
    const s = String(text ?? '').trim(), from = s.indexOf('{'), to = s.lastIndexOf('}');
    if (from < 0 || to < from) continue;
    try {
      const msg = JSON.parse(s.slice(from, to + 1))?.error?.message;
      if (typeof msg === 'string' && msg.trim()) return messageReason(msg);
    } catch { /* not JSON: try the next */ }
  }
  return String(r.stderr ?? '').split('\n').map(x => x.trim()).find(x => x && !/^(Warning:|Using workspace)/.test(x)) ?? '';
}

// Runs the launcher's command. {ok, out, why}: never throws, so each caller decides whether a failure is fatal.
function run(l, args, env) {
  const r = spawnSync(l.cli, args, {encoding: 'utf8', timeout: LIMIT_MS, ...(env ? {env} : {}), stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26});
  readsChanged();
  if (r.error) return {ok: false, timedOut: r.error.code === 'ETIMEDOUT', why: firstLine(r.error.code === 'ETIMEDOUT' ? `${l.cli} ${args[0]} timed out` : r.error.message)};
  if (r.status !== 0) return {ok: false, out: r.stdout, why: paseoReason(r) || firstLine(r.stderr) || firstLine(r.stdout) || `${l.cli} ${args[0]} exited ${r.status}`};
  return {ok: true, out: r.stdout};
}
// Runs a command whose answer is JSON. {ok, json, why}.
function runJson(l, args, env) {
  const r = run(l, args, env);
  if (!r.ok) return r;
  try { return {ok: true, json: JSON.parse(r.out)}; } catch { return {ok: false, exitedZero: true, why: `${l.cli} ${args[0]} gave no JSON: ${firstLine(r.out)}`}; }
}
const idOf = (o, keys) => { for (const k of keys) if (o && o[k] != null && o[k] !== '') return String(o[k]); return null; };

export function ensureWorkspace(l, {repo, path, title}) {
  if (l.kind !== 'paseo') return {id: null, why: 'no workspace without Paseo'};
  try {
    const projects = runJson(l, ['project', 'ls', '--json']);
    if (!projects.ok) return {id: null, why: projects.why};
    let project = (Array.isArray(projects.json) ? projects.json : []).find(p => p?.path === repo);
    if (!project) {
      const made = runJson(l, ['project', 'create', repo, '--json']);
      if (!made.ok) return {id: null, why: made.why};
      project = made.json;
    }
    const projectId = idOf(project, ['projectId', 'id']);
    if (!projectId) return {id: null, why: `no project id for ${repo}`};
    // Several workspaces may share a folder; the title tells them apart.
    const spaces = runJson(l, ['workspace', 'ls', '--json']);
    if (!spaces.ok) return {id: null, why: spaces.why};
    const found = (Array.isArray(spaces.json) ? spaces.json : []).find(w => w?.cwd === path && w?.name === title);
    if (found) return {id: idOf(found, ['workspaceId', 'id']), made: false};
    const made = runJson(l, ['workspace', 'create', '--isolation', 'local', '--path', path, '--project', projectId, '--title', title, '--json']);
    if (!made.ok) return {id: null, why: made.why};
    const id = idOf(made.json, ['workspaceId', 'id']);
    return id ? {id, made: true} : {id: null, why: 'paseo workspace create gave no id'};
  } catch (e) {
    return {id: null, why: firstLine(e.message)};
  }
}

const PRIMARY_WORKSPACE = 'govkit · primary';
const canonicalFolder = path => {
  try { return realpathSync(path); } catch { return resolve(path); }
};
// A Windows path names its folder by drive letter and separators, case-insensitively; a POSIX one by its path under `/`. A reported
// path of the other kind than the expected one is not the folder asked for, nor is a relative one.
const isWindowsPath = p => typeof p === 'string' && (/^[A-Za-z]:[\\/]/.test(p) || p.startsWith('\\\\'));
const windowsFolder = p => String(p).replace(/\//g, '\\').replace(/\\{2,}/g, '\\').replace(/\\+$/, '').toLowerCase();
export const sameFolder = (reported, expected) => {
  if (typeof reported !== 'string' || typeof expected !== 'string' || !reported || !expected) return false;
  const winReported = isWindowsPath(reported), winExpected = isWindowsPath(expected);
  if (winReported || winExpected) return winReported && winExpected && windowsFolder(reported) === windowsFolder(expected);
  if (!reported.startsWith('/')) return false;
  return canonicalFolder(reported) === canonicalFolder(expected);
};

function primaryWorkspace(l, cwd) {
  const find = (id = null) => {
    const r = runJson(l, ['workspace', 'ls', '--json']);
    if (!r.ok || !Array.isArray(r.json)) return null;
    for (const w of r.json) {
      const ref = idOf(w, ['workspaceId', 'id']);
      if (ref && (id ? ref === id : w.name === PRIMARY_WORKSPACE) && sameFolder(w.cwd, cwd)) return ref;
    }
    return null;
  };
  const found = find();
  if (found) return found;
  const made = ensureWorkspace(l, {repo: cwd, path: cwd, title: PRIMARY_WORKSPACE});
  const verified = made.id && find(made.id);
  if (!verified) throw new Error(`no verified primary workspace for ${cwd}${made.why ? ` (${made.why})` : ''}`);
  return verified;
}

// Names a running session `name`, once: {ok, why}. Never throws. A session already so named is left alone.
export const WORKER_ROLES = ['research', 'plan review', 'execution', 'delivery review'];
export function renameSession(l, ref, name, {retiredChange = null} = {}) {
  if (!l || l.kind !== 'paseo' || !ref) return {ok: false, why: l ? 'only Paseo names sessions' : 'no launcher'};
  const now = runJson(l, ['inspect', String(ref), '--json']).json ?? {};
  const has = [now.Name, now.Title, now.name, now.title].filter(x => typeof x === 'string');
  // Role titles are protected, including research titles with question numbers.
  const worker = x => WORKER_ROLES.some(r => x.startsWith(`${r} · `)) || /^research [\d,]+ · /.test(x);
  if (has.includes(name) || has.some(worker)) return {ok: true, same: true};
  if (name.startsWith('main · ') && has.some(x => x.startsWith('planning · ') || (x.startsWith('done · ') && (!retiredChange || x !== `done · ${retiredChange}`)))) return {ok: true, same: true, kept: true};
  const r = run(l, ['agent', 'update', String(ref), '--name', name]);
  return r.ok ? {ok: true} : {ok: false, why: r.why};
}

// Whether the host offers a model: null when it cannot say, so the caller does not refuse on a guess.
export function hasModel(l, {provider, model}) {
  if (l.kind !== 'paseo') return null;
  const r = runJson(l, ['provider', 'models', provider, '--json']);
  if (!r.ok || !Array.isArray(r.json)) return null;
  return r.json.some(m => (typeof m === 'string' ? m : m?.id ?? m?.model) === model);
}

// `notify` is the id of the session to tell when the worker ends (hand-over.md, "The launcher"). On Paseo the worker is then created through the
// local service, as a child of that session and not detached, because a detached worker gives no notice; the answer says `notice: true`. When the
// service refuses or cannot be reached, the plain start is used and the answer says `notice: false` and why. Without `notify` nothing changes:
// a worker started from inside a session (`child`) is detached as before.
export function startWorker(l, {workspace, cwd, primaryResearch = false, title, provider, model, thinking, labels = {}, prompt, logFile, child = false, notify = null, env = process.env}) {
  if (l.kind === 'paseo') {
    // A run that timed out, or exited 0 without a readable id, may have started the agent: the error says so.
    const uncertain = why => Object.assign(new Error(why), {uncertain: true});
    if (primaryResearch) workspace = primaryWorkspace(l, cwd);
    // Every start is held to the folder it was asked for: a reported cwd is compared as a folder, on both paths. Only Phase 1 also needs
    // positive evidence when no cwd is reported, since its worker can never inherit the caller's workspace.
    const checkWhere = (ref, where) => {
      let actual = where;
      if (primaryResearch && !actual) {
        const inspected = runJson(l, ['inspect', ref, '--json']);
        actual = inspected.json?.cwd ?? inspected.json?.Cwd;
        if (!actual) {
          const id = idOf(inspected.json, ['workspaceId', 'WorkspaceId']);
          if (id === workspace) return;
          if (!id) throw uncertain(`placement of session ${ref} could not be verified in ${cwd}`);
          const archived = runJson(l, ['archive', ref, '--force', '--json']);
          const why = `paseo started session ${ref} in another workspace, not in ${cwd}`;
          if (!archived.ok) throw uncertain(`${why}; it could not be confirmed archived`);
          throw new Error(`${why}; it was stopped and archived`);
        }
      }
      if (actual && !sameFolder(actual, cwd)) {
        const archived = runJson(l, ['archive', ref, '--force', '--json']);
        const why = `paseo started the session in ${actual}, not in ${cwd}`;
        if (primaryResearch && !archived.ok) throw uncertain(`${why}; it could not be confirmed archived`);
        throw new Error(`${why}; it was stopped and archived`);
      }
    };
    let noticeWhy = null;
    if (notify) {
      const made = createWithNotice(l, {env, caller: notify, workspace, title, provider, model, thinking, labels, prompt});
      if (made.uncertain) throw uncertain(made.why);
      if (made.ref) { checkWhere(made.ref, made.cwd); return {ref: made.ref, kind: 'paseo', notice: true, ...(primaryResearch ? {workspace} : {})}; }
      noticeWhy = made.why;
    }
    const args = ['run', '--no-wait', '--json'];
    // Called from inside a session, Paseo runs in the CALLER's workspace and ignores --cwd unless told otherwise
    // (seen 2026-12-04: a worker started in another repository). So: a named workspace, or none, which is the caller's own.
    if (workspace) args.push('--workspace', workspace);
    args.push('--cwd', cwd, '--title', title, '--provider', provider, '--model', model, '--thinking', thinking);
    for (const [k, v] of Object.entries(labels ?? {})) args.push('--label', `${k}=${v}`);
    args.push(prompt);
    const r = runJson(l, args, sessionEnv(env));
    if (!r.ok) throw r.timedOut || r.exitedZero ? uncertain(r.why) : new Error(r.why);
    const ref = idOf(r.json, ['id', 'agentId', 'Id']);
    if (!ref) throw uncertain('paseo run gave no agent id');
    checkWhere(ref, r.json?.cwd ?? r.json?.Cwd);
    // Started from inside a session it is that session's subagent, hidden in the GUI: detach it so it stands on its own.
    const det = child || notify ? run(l, ['agent', 'detach', ref]) : {ok: true};
    return {ref, kind: 'paseo', ...(primaryResearch ? {workspace} : {}), ...(notify ? {notice: false, noticeWhy} : {}), ...(det.ok ? {} : {detachFailed: det.why})};
  }
  // Command line: a session of its own, so it outlives this process; its output goes to the log for lastWords.
  const fd = openSync(logFile, 'a');
  try {
    const child = spawn(l.cli, ['-p', '--no-session', '--model', `${model}:${thinking}`, prompt], {cwd, detached: true, stdio: ['ignore', fd, fd], env: sessionEnv(env)});
    child.on('error', () => {}); // a missing command shows as no pid below, not as a crash later
    if (!child.pid) throw new Error(`could not start ${l.cli}`);
    child.unref(); readsChanged();
    return {ref: `pid:${child.pid}`, kind: 'cli', ...(notify ? {notice: false, noticeWhy: NO_NOTICE} : {})};
  } finally {
    closeSync(fd);
  }
}

// Whether a process exists. EPERM means it exists but is not ours.
function alive(pid) {
  try { process.kill(pid, 0); } catch (e) { return e.code === 'EPERM'; }
  // A finished child of this process stays a zombie until reaped; read its state where /proc exists.
  try { return !/^\S+ \(.*\) Z/.test(readFileSync(`/proc/${pid}/stat`, 'utf8')); } catch { return true; }
}

// ---- The process reference a check host hands out and reads back. One form and one validation, so a launch, a status read, a
// recovery and a timeout all name the same process: `pid:<number>`. Reading the number back says only what the host was asked to
// start; it is never proof that the run is still owned, still alive, or safe to stop. So the reference also carries the moment the
// host recorded that process starting (`pid:<number>@<start>`), which is what tells the process it launched from another one that
// later reuses the pid. A host that keeps no such record hands out the bare number, and a bare reference proves no ownership.
const REF = /^pid:([1-9]\d*)(?:@(\d+))?$/;
// The start of a process as its host records it: field 22 of /proc/<pid>/stat. null where the host keeps no such record.
function processStart(pid) {
  try {
    const stat = readFileSync(`/proc/${pid}/stat`, 'utf8');
    const fields = stat.slice(stat.lastIndexOf(')') + 2).trim().split(/\s+/);
    return /^\d+$/.test(fields[19] ?? '') ? fields[19] : null;
  } catch { return null; }
}
export const processRef = pid => {
  const n = Number(pid);
  if (!Number.isInteger(n) || n <= 0) return null;
  const started = processStart(n);
  return started ? `pid:${n}@${started}` : `pid:${n}`;
};
export const pidOfRef = ref => { const m = REF.exec(String(ref ?? '')); return m ? Number(m[1]) : null; };
// What a reference says about ownership: 'owned' when the pid is alive and its recorded start is the one the reference carries, 'gone'
// when that pid is no longer there, and 'unknown' when the reference carries no proof, the pid now names another process, or the probe
// failed. Only 'owned' may authorize a signal; 'gone' says nothing may be signalled because nothing is left.
export function refOwner(ref) {
  const m = REF.exec(String(ref ?? ''));
  if (!m) return 'unknown';
  const pid = Number(m[1]), started = m[2] ?? null;
  if (!alive(pid)) return 'gone';
  const now = processStart(pid);
  return started && now && started === now ? 'owned' : 'unknown';
}

export function workerState(l, ref) {
  if (String(ref).startsWith('pid:')) {
    const pid = pidOfRef(ref);
    return pid !== null && alive(pid) ? {state: 'running', cost: null, detail: `process ${pid}`} : {state: 'idle', cost: null, detail: `process ${pid ?? '?'} ended`};
  }
  const r = runJson(l, ['inspect', ref, '--json']);
  if (!r.ok) {
    if (/not found|unknown|no such|does not exist/i.test(r.why ?? '')) return {state: 'gone', cost: null, detail: r.why};
    // Any other failure says nothing about the agent: its state is unknown, with the reason.
    return {state: 'unknown', cost: null, detail: r.why};
  }
  const o = r.json ?? {};
  if (o.Status == null || o.Status === '') return {state: 'unknown', cost: null, detail: `paseo inspect ${ref} gave no Status`};
  const status = String(o.Status).toLowerCase();
  const costRaw = o.LastUsage?.CostUsd, cost = typeof costRaw === 'number' ? costRaw : (costRaw != null && !isNaN(Number(costRaw)) ? Number(costRaw) : null);
  let state;
  if (o.Archived === true || status === 'closed' || status === 'archived') state = 'gone';
  else if (status === 'error') state = 'failed';
  else if (status === 'idle') state = 'idle';
  else state = 'running';
  return {state, cost, detail: o.Status ?? ''};
}

// The provider, model and effort of the session the command runs in, as {provider, model, thinking} (thinking may be null), or null when model cannot be read. Read each time, so a
// change of model made inside the session shows: from the launcher's record of the session (Paseo: its Provider defaulting to 'pi', Model and Thinking), else from pi's environment
// (PI_PROVIDER and PI_MODEL, which holds the model without its provider, and PI_REASONING_LEVEL, with provider 'pi'), else not at all. Never throws.
export function sessionNow(l, env = process.env) {
  const paseo = l?.kind === 'paseo' ? l : paseoFor(env), id = env.PASEO_AGENT_ID;
  if (paseo && id) {
    try {
      const r = runJson(paseo, ['inspect', id, '--json']), o = r.ok ? r.json ?? {} : {};
      if (o.Model) return {provider: o.Provider ? String(o.Provider) : 'pi', model: String(o.Model), thinking: o.Thinking ? String(o.Thinking) : null};
    } catch { /* fall through to the environment */ }
  }
  if (env.PI_MODEL) return {provider: 'pi', model: env.PI_PROVIDER && !String(env.PI_MODEL).includes('/') ? `${env.PI_PROVIDER}/${env.PI_MODEL}` : String(env.PI_MODEL), thinking: env.PI_REASONING_LEVEL || null};
  return null;
}

export function lastWords(l, ref, {logFile, lines = 20} = {}) {
  try {
    if (l.kind === 'paseo' && !String(ref).startsWith('pid:')) {
      const r = run(l, ['logs', ref, '--filter', 'text', '--tail', String(lines)]);
      return r.ok ? r.out : '';
    }
    if (!logFile || !existsSync(logFile)) return '';
    const all = readFileSync(logFile, 'utf8').split('\n');
    if (all.at(-1) === '') all.pop();
    return all.slice(-lines).join('\n');
  } catch {
    return '';
  }
}

// What a Paseo agent has used so far: {model, input, output, cached}, or null (the command-line form, or any failure).
export function usageOf(l, ref) {
  try {
    if (!l || l.kind !== 'paseo' || !ref || String(ref).startsWith('pid:')) return null;
    const r = runJson(l, ['inspect', String(ref), '--json']);
    if (!r.ok || !r.json || typeof r.json !== 'object') return null;
    const u = r.json.LastUsage ?? {}, num = x => { const v = Number(x); return Number.isFinite(v) && v >= 0 ? Math.floor(v) : null; };
    const input = num(u.InputTokens), output = num(u.OutputTokens), cached = num(u.CachedTokens) ?? 0, model = r.json.Model;
    if (input === null || output === null || typeof model !== 'string' || !model) return null;
    return {model, input, output, cached};
  } catch { return null; }
}

// When a Paseo session was created and when the host last had it change (the end of its last turn once it is idle): {created, updated} as Dates, or null.
export function workerTimes(l, ref) {
  try {
    if (!l || l.kind !== 'paseo' || !ref || String(ref).startsWith('pid:')) return null;
    const r = runJson(l, ['inspect', String(ref), '--json']), c = Date.parse(r.json?.CreatedAt), u = Date.parse(r.json?.UpdatedAt);
    return r.ok && Number.isFinite(c) && Number.isFinite(u) && u >= c ? {created: new Date(c), updated: new Date(u)} : null;
  } catch { return null; }
}

// Archives every workspace titled `title` whose folder is one of `paths` (a plan's workspaces: the primary checkout and the
// change's worktree). A workspace on a folder of `leave` (the change's folder) is left out: the planner still answers there after the change ends.
// {archived: [id], kept: [{id, why}]}; never throws. Nothing to archive is neither.
export function archiveWorkspaces(l, {repo, paths, title, leave = []}) {
  const out = {archived: [], kept: []};
  try {
    if (!l || l.kind !== 'paseo') return out;
    const projects = runJson(l, ['project', 'ls', '--json']);
    if (!projects.ok) { out.kept.push({id: null, why: projects.why}); return out; }
    if (!(Array.isArray(projects.json) ? projects.json : []).some(p => p?.path === repo)) return out;
    const spaces = runJson(l, ['workspace', 'ls', '--json']);
    if (!spaces.ok) { out.kept.push({id: null, why: spaces.why}); return out; }
    for (const w of Array.isArray(spaces.json) ? spaces.json : []) {
      const id = w?.name === title && paths.includes(w?.cwd) && !leave.includes(w?.cwd) ? idOf(w, ['workspaceId', 'id']) : null;
      if (!id) continue;
      const r = run(l, ['workspace', 'archive', id]);
      if (r.ok) out.archived.push(id); else out.kept.push({id, why: r.why});
    }
  } catch (e) { out.kept.push({id: null, why: firstLine(e?.message)}); }
  return out;
}
// The lines of an archive: `removed` entries and `kept` entries, as the completion and the withdrawn route print them.
export const archiveNotes = (r, title) => ({removed: r.archived.map(id => `workspace ${title} (${id}, archived)`), kept: r.kept.map(k => `workspace ${k.id ?? title} (${k.why})`)});

// ---- The host's operations (hand-over.md, "The launcher"). Every adapter answers the same set; an operation a host lacks answers
// {ok: false, cannot: true, why: 'this host cannot …'} and never throws, so the caller goes on as it did before the operation existed.
export const OPERATIONS = ['start', 'startNotify', 'state', 'lastWords', 'usage', 'name', 'workspace', 'close', 'stop', 'wakeup', 'notify', 'ownSession', 'terminal', 'wait'];
const NO_NOTICE = 'this host cannot tell a session when a worker ends';
const NO_NOTIFY = 'this host cannot send a session a message when a job ends';
const CANNOT = {
  startNotify: NO_NOTICE, usage: 'this host cannot read what a session used', name: 'this host cannot name a session', workspace: 'this host cannot make workspaces',
  close: 'this host cannot close a session', stop: 'this host cannot interrupt a session', wakeup: 'this host cannot wake a session at a set time', notify: NO_NOTIFY,
  ownSession: 'this host cannot name the session a command runs in', terminal: 'this host cannot open a terminal', wait: 'this host cannot wait for a session to go idle',
};
// {<operation>: true | {cannot: <why>}} for the adapter `l` (null: the host has no launcher).
export function operationsOf(l) {
  const out = {};
  for (const op of OPERATIONS) {
    const has = l?.kind === 'paseo' || (l?.kind === 'cli' && ['start', 'state', 'lastWords'].includes(op));
    out[op] = has ? true : {cannot: CANNOT[op] ?? `this host cannot ${op}`};
  }
  return out;
}
const cannot = op => ({ok: false, cannot: true, why: CANNOT[op]});
const has = (l, op) => operationsOf(l)[op] === true;

// The session a command runs in, or null: the only place that reads the host's own environment for it. {id} on Paseo inside a session.
export function ownSession(l, env = process.env) {
  if (!has(l, 'ownSession')) return null;
  const id = String(env?.PASEO_AGENT_ID ?? '').trim();
  return id ? {id} : null;
}

// Whether a named session is open, closed or gone: {state: 'open' | 'closed' | 'gone' | 'unknown', detail}. Never throws.
export function sessionOpen(l, ref) {
  try {
    if (!has(l, 'close') || !ref || String(ref).startsWith('pid:')) return {state: 'unknown', detail: CANNOT.close};
    const r = runJson(l, ['inspect', String(ref), '--json']);
    if (!r.ok) return /not found|unknown|no such|does not exist/i.test(r.why ?? '') ? {state: 'gone', detail: r.why} : {state: 'unknown', detail: r.why};
    const o = r.json ?? {}, status = String(o.Status ?? '').toLowerCase();
    if (o.Archived === true || o.ArchivedAt || status === 'closed' || status === 'archived') return {state: 'closed', detail: o.Status ?? 'archived'};
    return {state: 'open', detail: o.Status ?? ''};
  } catch (e) { return {state: 'unknown', detail: firstLine(e?.message)}; }
}

// Whether a session is there to be talked to: running or idle through the host. Closed, gone, failed, a host that cannot say, and a read that
// fails all count as not there. Never throws.
export function sessionThere(l, ref) {
  try {
    if (!l || !ref || !(l.kind === 'paseo' || String(ref).startsWith('pid:'))) return false;
    const {state} = workerState(l, String(ref));
    return state === 'running' || state === 'idle';
  } catch { return false; }
}

// Closes (archives) one session. {ok: true, did} where did is false for a session already closed or gone; {ok: false, why} when it did not close; the
// "cannot" answer on a host without it. A running session is interrupted first (archive --force).
export function closeSession(l, ref) {
  if (!has(l, 'close')) return cannot('close');
  try {
    const was = sessionOpen(l, ref);
    if (was.state === 'closed' || was.state === 'gone') return {ok: true, did: false, state: was.state};
    const r = run(l, ['archive', String(ref), '--force', '--json']);
    if (r.ok) return {ok: true, did: true};
    return /not found|unknown|no such|does not exist|already (archived|closed)/i.test(r.why ?? '') ? {ok: true, did: false, state: 'gone'} : {ok: false, why: r.why};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}
// Interrupts a running session and leaves it open. {ok: true} (also for an idle one), {ok: false, why}, or the "cannot" answer.
export function stopSession(l, ref) {
  if (!has(l, 'stop')) return cannot('stop');
  try {
    const r = run(l, ['stop', String(ref), '--json']);
    return r.ok ? {ok: true} : {ok: false, why: r.why};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}

// ---- The timed wake-up of a session: ONE Paseo heartbeat. A heartbeat is made for the session in PASEO_AGENT_ID of the process that makes it, takes a
// five-field cron line (a list of minutes is the finest it takes; it has no start time) and is dropped when it falls in a running turn. So one timer carries the
// first check and the later ten-minute times of its hour, ends by its own expiry, and is moved in place (`heartbeat update`) to the next times at each check.
const zoneOf = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
// {minute, hour, day, month} of a moment in a time zone.
function clockIn(date, timeZone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'}).formatToParts(date).map(x => [x.type, Number(x.value)]));
  return {minute: p.minute, hour: p.hour, day: p.day, month: p.month};
}
// The one-shot cron line for a moment: the date and minute, in the zone.
export const cronAt = (date, timeZone) => { const c = clockIn(date, timeZone); return `${c.minute} ${c.hour} ${c.day} ${c.month} *`; };
// The moments of a series: `first`, then every `every` minutes while no later than `within` minutes after the first. Each moves up to the next whole minute.
export function wakeTimes({first, every = 10, within = 60, now = new Date()}) {
  const minute = 60_000, up = d => new Date(Math.ceil(d.getTime() / minute) * minute), floor = up(new Date(now.getTime() + 1));
  let t = up(first); if (t < floor) t = floor;
  const out = [];
  for (let at = t.getTime(); at <= t.getTime() + within * minute; at += every * minute) out.push(new Date(at));
  return out;
}
// The cron line of moments that fall in one hour of one day: their minutes as a list, then that hour, day and month. Paseo takes a list of minutes but no start time,
// so the hour, day and month fields are what keep the line from firing before the first moment.
export function cronOfHour(times, timeZone) { const c = clockIn(times[0], timeZone); return `${times.map(t => clockIn(t, timeZone).minute).join(',')} ${c.hour} ${c.day} ${c.month} *`; }
const hourOf = (d, timeZone) => { const c = clockIn(d, timeZone); return `${c.month}-${c.day}-${c.hour}`; };
// The moments of one timer: `first`, then every `every` minutes while within `within` minutes of it, kept to the hour of the first. `until` (a Date) drops later ones.
function timerTimes({first, every, within, now, timeZone, until = null}) {
  const all = wakeTimes({first, every, within, now}), h = hourOf(all[0], timeZone);
  return all.filter(t => hourOf(t, timeZone) === h && (!until || t <= until));
}
// A cron line keeps one clock hour, so a first check in the second half of an hour would leave fewer than three times on it. In a zone whose clock is half an
// hour off, the first check falls in the first half of that zone's hour, and the times after it stay in the same hour.
function lineZone(first, timeZone) {
  if (clockIn(first, timeZone).minute <= 30) return timeZone;
  return ['Asia/Kolkata', 'UTC', 'Asia/Kathmandu'].find(z => clockIn(first, z).minute <= 30) ?? timeZone;
}
// Sets the timed wake-up of `session`: ONE heartbeat under `name` that fires at the first time and at the later ten-minute times of the same hour, with no limit on
// its runs and an expiry ten minutes after its last time. {ok: true, ids: [id], times: [Date], timeZone, expires: Date} or {ok: false, why}, or the "cannot" answer.
export function setWakeup(l, {session, first, every = 10, within = 60, prompt, name, timeZone = zoneOf(), now = new Date(), env = process.env}) {
  if (!has(l, 'wakeup')) return cannot('wakeup');
  if (!session) return {ok: false, why: 'no session to wake'};
  timeZone = lineZone(wakeTimes({first, every, within, now})[0], timeZone);
  const times = timerTimes({first, every, within, now, timeZone}), expires = new Date(times.at(-1).getTime() + 10 * 60_000);
  const ttl = Math.max(1, Math.ceil((expires.getTime() - now.getTime()) / 60_000));
  try {
    const r = runJson(l, ['heartbeat', 'create', prompt, '--cron', cronOfHour(times, timeZone), '--timezone', timeZone, '--name', name, '--expires-in', `${ttl}m`, '--json'], {...env, PASEO_AGENT_ID: String(session)});
    const id = r.ok ? idOf(r.json, ['id', 'scheduleId', 'Id']) : null;
    return id ? {ok: true, ids: [id], times, timeZone, expires} : {ok: false, why: r.ok ? 'paseo heartbeat create gave no id' : r.why};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}
// Moves the timer `id` of `session` to `at` and every ten minutes after it (its own hour, none past its expiry), in place: same heartbeat, same name, same expiry.
// Where it cannot be moved (it has ended, or `at` lies at or past its expiry) it is removed and one new timer is set. Never two: a timer that cannot be removed
// is kept and the answer is {ok: false, why, kept: true}. Same answer as setWakeup, with `moved: true` for a move in place.
export function moveWakeup(l, {session, id, expires, at, every = 10, within = 60, prompt, name, timeZone = zoneOf(), now = new Date(), env = process.env}) {
  if (!has(l, 'wakeup')) return cannot('wakeup');
  if (!session) return {ok: false, why: 'no session to wake'};
  const end = expires ? new Date(expires) : null;
  const lineIn = lineZone(wakeTimes({first: at, every, within, now})[0], timeZone);
  if (id && end && Number.isFinite(end.getTime()) && at.getTime() < end.getTime()) {
    const times = timerTimes({first: at, every, within, now, timeZone: lineIn, until: end});
    if (times.length) {
      try {
        const r = run(l, ['heartbeat', 'update', String(id), '--cron', cronOfHour(times, lineIn), '--timezone', lineIn, '--json'], {...env, PASEO_AGENT_ID: String(session)});
        if (r.ok) return {ok: true, ids: [String(id)], times, timeZone: lineIn, expires: end, moved: true};
      } catch { /* not moved: removed and set again below */ }
    }
  }
  if (id) { const g = removeWakeup(l, [id]); if (!g.ok) return {ok: false, why: `the timer ${id} could not be moved or removed: ${g.failed[0]?.why}`, kept: true}; }
  return setWakeup(l, {session, first: at, every, within, prompt, name, timeZone, now, env});
}
// Sends one session a message, through the host's own message command: {ok} or {ok: false, why}, or the "cannot" answer. A notice that
// fails is a fact the caller states; it never stands in for the result, which the run's own record keeps.
export function notifySession(l, session, text, env = process.env) {
  if (!has(l, 'notify')) return cannot('notify');
  if (!session) return {ok: false, why: 'no session to tell'};
  // `--behavior queue --no-wait`: a notice arriving in a running turn waits for that turn to end instead of ending or steering it, and the
  // sender does not hold a process open for it (hand-over.md, "The launcher").
  try { const r = run(l, ['send', String(session), '--behavior', 'queue', '--no-wait', String(text)], env); return r.ok ? {ok: true} : {ok: false, why: r.why}; }
  catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}

// ---- A terminal: a long-lived command the owner can see and kill, hosted by Paseo in a workspace (hand-over.md, "The launcher"). It is created
// and then started in two calls, and the command reaches it as keys, so it has no exit code: what the command writes is the only proof it ran.
// The line is one short, shell-quoted invocation, typed literally, so a path with a space, a quote or a `$` needs no second escaping.
export function shellQuote(word) { return `'${String(word).replace(/'/g, `'\\''`)}'`; }
export const shellInvocation = words => Array.from(words ?? [], shellQuote).join(' ');

// Makes a terminal in `workspace`/`cwd` named `name` and types `command` into it followed by Enter. {ok: true, id, cwd}, {ok: false, why}, or
// {ok: false, uncertain: true, why} when the create may have made one, so nothing is started a second time; {ok: false, created: true, id, why}
// when the terminal exists but the command may not be running. Never throws.
export function startTerminal(l, {workspace = null, cwd, name, command, env = process.env} = {}) {
  if (!has(l, 'terminal')) return cannot('terminal');
  if (!name) return {ok: false, why: 'a terminal needs a name'};
  if (!command) return {ok: false, why: 'a terminal needs a command to start'};
  try {
    const childEnv = sessionEnv(env), args = ['terminal', 'create'];
    if (workspace) args.push('--workspace', String(workspace));
    args.push('--cwd', String(cwd ?? process.cwd()), '--name', String(name), '--json');
    const made = runJson(l, args, childEnv);
    // A create that timed out, or answered 0 without a readable id, may have made the terminal: that is uncertain, not a failure to retry.
    if (!made.ok) return made.timedOut || made.exitedZero ? {ok: false, uncertain: true, why: made.why} : {ok: false, why: made.why};
    const id = idOf(made.json, ['id', 'terminalId']);
    if (!id) return {ok: false, uncertain: true, why: 'paseo terminal create gave no terminal id'};
    // Literal keys carry the line as it is; a key token in the command is never read as one. Enter goes on its own, unliteral.
    const typed = run(l, ['terminal', 'send-keys', id, '--literal', String(command)], childEnv);
    if (!typed.ok) return {ok: false, id, created: true, why: `the terminal was made, but the command was not typed into it (${typed.why})`};
    const entered = run(l, ['terminal', 'send-keys', id, 'Enter'], childEnv);
    if (!entered.ok) return {ok: false, id, created: true, why: `the terminal was made and the command typed, but Enter was not sent (${entered.why})`};
    return {ok: true, id, ...(cwd ? {cwd: String(cwd)} : {})};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}

// Whether a terminal is still there: {state: 'running' | 'gone' | 'unknown', detail, id}. A terminal is listed while its command line is alive,
// and a killed one is no longer listed, so the listing is the test. Never throws.
export function terminalState(l, ref, env = process.env) {
  if (!has(l, 'terminal')) return {state: 'unknown', detail: CANNOT.terminal};
  if (!ref) return {state: 'unknown', detail: 'no terminal to look for'};
  try {
    const r = runJson(l, ['terminal', 'ls', '--all', '--json'], env);
    if (!r.ok) return {state: 'unknown', detail: r.why};
    const list = Array.isArray(r.json) ? r.json : [], key = String(ref), lower = key.toLowerCase();
    const found = list.find(t => String(t?.id ?? '') === key) ?? list.find(t => String(t?.id ?? '').toLowerCase().startsWith(lower)) ?? list.find(t => String(t?.name ?? '').toLowerCase() === lower);
    return found ? {state: 'running', id: idOf(found, ['id', 'terminalId']), detail: String(found.name ?? '')} : {state: 'gone', detail: 'not listed'};
  } catch (e) { return {state: 'unknown', detail: firstLine(e?.message)}; }
}

// Kills a terminal and so the command it runs. {ok: true, did} where did is false for one already gone; {ok: false, why} when it did not stop; the
// "cannot" answer on a host without it. Never throws.
export function stopTerminal(l, ref, env = process.env) {
  if (!has(l, 'terminal')) return cannot('terminal');
  if (!ref) return {ok: false, why: 'no terminal to stop'};
  try {
    const r = run(l, ['terminal', 'kill', String(ref), '--json'], env);
    if (r.ok) return {ok: true, did: true};
    return /not found|no terminal found|unknown|no such|does not exist/i.test(r.why ?? '') ? {ok: true, did: false, state: 'gone'} : {ok: false, why: r.why};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}

// One `paseo wait` call is held to a slice strictly under the 60 second process limit, so a longer wait budget is spent in several bounded calls
// rather than one call the limit would kill. `slice` and `clock` are options so a test can use a short slice and a clock of its own.
const WAIT_SLICE_MS = 55_000;
// Holds one process until a session goes idle, repeating bounded wait calls across the whole budget (hand-over.md, "The launcher"). Each command
// exits 0 for `idle` and for `timeout` alike, so the state is read from the JSON status: {ok: true, state: 'idle' | 'timeout' | 'permission' |
// 'error' | 'unknown', detail}; `timeout` only when the full budget is spent, and `ok` says the command answered, never that the worker finished.
// {ok: false, why} otherwise. Never throws.
export function waitWorker(l, ref, {timeout = 540, env = process.env, slice = WAIT_SLICE_MS, clock = () => Date.now()} = {}) {
  if (!has(l, 'wait')) return cannot('wait');
  if (!ref) return {ok: false, why: 'no session to wait for'};
  if (String(ref).startsWith('pid:')) return {ok: false, why: 'a wait takes a session, not a process'};
  const sliceMs = Math.min(Number(slice) > 0 ? Number(slice) : WAIT_SLICE_MS, LIMIT_MS - 1_000);
  const budgetMs = Math.max(0, Math.floor(Number(timeout)) || 0) * 1000, started = clock();
  let remaining = budgetMs, detail = 'the wait budget was already spent';
  try {
    while (remaining > 0) {
      const callMs = Math.max(1_000, Math.min(sliceMs, remaining));
      const r = runJson(l, ['wait', String(ref), '--timeout', String(Math.ceil(callMs / 1000)), '--json'], env);
      if (!r.ok) return {ok: false, why: r.why};
      const status = typeof r.json?.status === 'string' ? r.json.status.toLowerCase() : '';
      if (!status) return {ok: false, why: 'paseo wait gave no status'};
      detail = String(r.json.message ?? '');
      // `idle`, `permission`, `error` and anything unrecognised are the worker's answer; only a per-call timeout spends the budget and repeats.
      if (status !== 'timeout') return {ok: true, state: ['idle', 'permission', 'error'].includes(status) ? status : 'unknown', detail};
      remaining = Math.min(remaining - callMs, budgetMs - (clock() - started));
    }
    return {ok: true, state: 'timeout', detail};
  } catch (e) { return {ok: false, why: firstLine(e?.message)}; }
}
// Whether this host can both tell a session its check ended and wake it to collect the result: the check may then run in the background.
export function canRecoverChecks(l) { return operationsOf(l).notify === true && operationsOf(l).wakeup === true; }

// Removes wake-ups by id, from any session's command. One already gone counts as removed. {ok, removed: [id], failed: [{id, why}]}.
export function removeWakeup(l, ids) {
  if (!has(l, 'wakeup')) return cannot('wakeup');
  const out = {ok: true, removed: [], failed: []};
  for (const id of ids ?? []) {
    let r; try { r = run(l, ['schedule', 'delete', String(id), '--json']); } catch (e) { r = {ok: false, why: firstLine(e?.message)}; }
    if (r.ok || /not found|unknown|no such|does not exist/i.test(r.why ?? '')) out.removed.push(id);
    else { out.ok = false; out.failed.push({id, why: r.why}); }
  }
  return out;
}

// ---- The local service, for a start with the finish notice. Paseo's command line cannot ask for the notice (0.20.2 has no option for it), so a worker that
// is to give one is created through the daemon's agent endpoint, with the handing session as the caller (research entry 40, section 1). The
// address is read from where Paseo keeps it (`daemon.listen` in <home>/config.json), never written into the kit.
// Paseo's folder is named by the environment given (PASEO_HOME, else HOME); an environment that names neither has no service to call, so a test
// or a process with a bare environment never reaches the real daemon.
const homeOfPaseo = env => env?.PASEO_HOME || (env?.HOME ? join(env.HOME, '.paseo') : null);
export function serviceAddress(env = process.env) {
  if (!homeOfPaseo(env)) return {ok: false, why: "Paseo's folder is not named in the environment (PASEO_HOME or HOME)"};
  let cfg; try { cfg = JSON.parse(readFileSync(join(homeOfPaseo(env), 'config.json'), 'utf8')); } catch (e) { return {ok: false, why: `Paseo's settings cannot be read (${firstLine(e.code ?? e.message)})`}; }
  const listen = String(cfg?.daemon?.listen ?? ''), m = /^(\[[^\]]+\]|[^:]+):(\d+)$/.exec(listen);
  return m ? {ok: true, url: `http://${m[1]}:${m[2]}/mcp/agents`} : {ok: false, why: `Paseo listens on "${listen}", which is not an address the kit can call`};
}
// The one call, made by a child process so that the launcher stays synchronous. Prints {status, text} or {error, code}.
const CALL = `const [url, body] = process.argv.slice(1);
fetch(url, {method: 'POST', headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'}, body, signal: AbortSignal.timeout(45000)})
  .then(async r => process.stdout.write(JSON.stringify({status: r.status, text: await r.text()})))
  .catch(e => process.stdout.write(JSON.stringify({error: String(e?.message ?? e), code: e?.cause?.code ?? e?.code ?? null, cause: String(e?.cause?.message ?? '')})));`;
// The error codes that mean a fetch never sent the request: a connection that was refused or could not be found or reached, and a URL that
// never parsed. Only these authorize the plain start when the failure carries a code.
const NOT_SENT = ['ECONNREFUSED', 'ENOTFOUND', 'EHOSTUNREACH', 'ENETUNREACH', 'EADDRNOTAVAIL', 'ERR_INVALID_URL'];
// A fetch that refuses before it sends anything because of the URL or the port it was given sometimes carries no error code at all (`bad
// port`): its text is read only for such an uncoded failure. A failure that carries a code is never read by its text, since a coded
// response-parser error says the service received the POST, and a plain start after it would be a second worker for one task.
const PRE_SEND = /bad port|invalid url|failed to parse url|unknown scheme|unsupported (protocol|scheme)/i;
const notSent = got => (got.code ? NOT_SENT.includes(got.code) : PRE_SEND.test(`${got.cause ?? ''} ${got.error ?? ''}`));
// The request body the service takes (pinned by tests/govkit/launch-contract.test.mjs): MCP `tools/call` of `create_agent`.
export function createAgentRequest({workspace, title, provider, model, thinking, labels, prompt, notify = true}) {
  return {jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'create_agent', arguments: {
    title: String(title).slice(0, 60), provider: `${provider}/${model}`, initialPrompt: prompt, labels: labels ?? {},
    settings: {thinkingOptionId: thinking}, notifyOnFinish: notify, ...(workspace ? {workspaceId: workspace} : {})}}};
}
// {ref, cwd} when the session was made with the notice; {why} when nothing was made (the caller falls back to the plain start); {uncertain: true, why}
// when a session may have been made, so nothing is started twice.
function createWithNotice(l, {env, caller, workspace, title, provider, model, thinking, labels, prompt}) {
  const at = serviceAddress(env);
  if (!at.ok) return {why: at.why};
  const body = JSON.stringify(createAgentRequest({workspace, title, provider, model, thinking, labels, prompt}));
  const r = (l.callService ?? spawnSync)(process.execPath, ['-e', CALL, `${at.url}?callerAgentId=${encodeURIComponent(caller)}`, body], {encoding: 'utf8', timeout: LIMIT_MS, stdio: ['ignore', 'pipe', 'pipe'], env: sessionEnv(env)});
  readsChanged();
  if (r.error) return r.error.code === 'ETIMEDOUT' ? {uncertain: true, why: 'the service did not answer in time'} : {why: `the service call could not be made (${firstLine(r.error.message)})`};
  let got; try { got = JSON.parse(r.stdout); } catch { return {why: `the service call gave no answer (${firstLine(r.stderr) || 'exit ' + r.status})`}; }
  if (got.error) return notSent(got) ? {why: `the service cannot be reached (${NOT_SENT.includes(got.code) ? got.code : firstLine(got.cause || got.error)})`} : {uncertain: true, why: `the service call broke off (${firstLine(got.cause || got.error)})`};
  if (got.status >= 500) return {uncertain: true, why: `the service failed (HTTP ${got.status})`};
  if (got.status < 200 || got.status >= 300) return {why: `the service refused the call (HTTP ${got.status}: ${firstLine(got.text)})`};
  let msg = null;
  try { msg = JSON.parse(got.text); } catch { const d = String(got.text).split('\n').filter(x => x.startsWith('data:')).at(-1); try { msg = JSON.parse(String(d ?? '').slice(5)); } catch { /* unreadable */ } }
  if (!msg) return {uncertain: true, why: 'the service answered, but the answer cannot be read'};
  const text = msg.result?.content?.map?.(c => c?.text).filter(Boolean).join(' ') ?? '';
  if (msg.error || msg.result?.isError) return {why: `the service refused the call (${firstLine(msg.error?.message ?? text) || 'no reason given'})`};
  const sc = msg.result?.structuredContent ?? {}, ref = idOf(sc, ['agentId', 'id']);
  return ref ? {ref, cwd: sc.cwd} : {uncertain: true, why: 'the service answered without a session id'};
}
