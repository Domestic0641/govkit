// How a session is started (hand-over.md, "The launcher"). Two forms with the same operations: Paseo, used when its
// command is present, and the plain command line (`pi -p`, detached, output to a file). Every external call runs through
// spawnSync with an argument array and a 60 second limit; nothing here prints. The model of a role comes from models.mjs.
import {resolve} from 'node:path';
import {homedir} from 'node:os';
import {spawnSync, spawn} from 'node:child_process';
import {readFileSync, openSync, closeSync, existsSync, statSync} from 'node:fs';
import {join, delimiter} from 'node:path';
import {resolveModels} from './models.mjs';
import {readsChanged} from './git-store.mjs';

const LIMIT_MS = 60_000;
const firstLine = s => String(s ?? '').trim().split('\n')[0];

// The role covering a workflow, with its model and effort and the level each was chosen at (models.mjs). The provider defaults to 'pi': the
// model string names the backend. `opts` is optional: {repo, env, plan, choice: {model, thinking}, ratings, taskProfile: {name, reason}}; without it the kit's defaults apply.
// The role's profile and what picked it come back too (null for a role with none).
export function resolveRole(kitRoot, workflow, {repo = null, env = {}, plan = null, choice = null, ratings = null, taskProfile = null} = {}) {
  const roles = resolveModels({kitRoot, repo, env, plan, handOver: choice ? {workflow, ...choice} : null, ratings, taskProfile});
  for (const r of Object.values(roles)) {
    if (!r.workflows.includes(workflow)) continue;
    return {role: r.role, provider: r.provider, model: r.model, thinking: r.thinking, modelLevel: r.modelLevel, thinkingLevel: r.thinkingLevel, profile: r.profile, profileWhy: r.profileWhy};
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

// Runs the launcher's command. {ok, out, why}: never throws, so each caller decides whether a failure is fatal.
function run(l, args) {
  const r = spawnSync(l.cli, args, {encoding: 'utf8', timeout: LIMIT_MS, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 26});
  readsChanged();
  if (r.error) return {ok: false, timedOut: r.error.code === 'ETIMEDOUT', why: firstLine(r.error.code === 'ETIMEDOUT' ? `${l.cli} ${args[0]} timed out` : r.error.message)};
  if (r.status !== 0) return {ok: false, out: r.stdout, why: firstLine(r.stderr) || firstLine(r.stdout) || `${l.cli} ${args[0]} exited ${r.status}`};
  return {ok: true, out: r.stdout};
}
// Runs a command whose answer is JSON. {ok, json, why}.
function runJson(l, args) {
  const r = run(l, args);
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

// Names a running session `name`, once: {ok, why}. Never throws. A session already so named is left alone.
export const WORKER_ROLES = ['research', 'plan review', 'execution', 'delivery review'];
export function renameSession(l, ref, name) {
  if (!l || l.kind !== 'paseo' || !ref) return {ok: false, why: l ? 'only Paseo names sessions' : 'no launcher'};
  const now = runJson(l, ['inspect', String(ref), '--json']).json ?? {};
  const has = [now.Name, now.Title, now.name, now.title].filter(x => typeof x === 'string');
  // A session the kit started for a role keeps that role's name: only the planning session is renamed.
  if (has.includes(name) || has.some(x => WORKER_ROLES.some(r => x.startsWith(`${r} · `)))) return {ok: true, same: true};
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

export function startWorker(l, {workspace, cwd, title, provider, model, thinking, labels = {}, prompt, logFile, child = false}) {
  if (l.kind === 'paseo') {
    const args = ['run', '--background', '--json'];
    // Called from inside a session, Paseo runs in the CALLER's workspace and ignores --cwd unless told otherwise
    // (seen 2026-12-04: a worker started in another repository). So: a named workspace, or none, which is the caller's own.
    if (workspace) args.push('--workspace', workspace);
    args.push('--cwd', cwd, '--title', title, '--provider', provider, '--model', model, '--thinking', thinking);
    for (const [k, v] of Object.entries(labels ?? {})) args.push('--label', `${k}=${v}`);
    args.push(prompt);
    // A run that timed out, or exited 0 without a readable id, may have started the agent: the error says so.
    const uncertain = why => Object.assign(new Error(why), {uncertain: true});
    const r = runJson(l, args);
    if (!r.ok) throw r.timedOut || r.exitedZero ? uncertain(r.why) : new Error(r.why);
    const ref = idOf(r.json, ['id', 'agentId', 'Id']);
    if (!ref) throw uncertain('paseo run gave no agent id');
    // The session must be in the folder asked for. If Paseo says otherwise, stop it: it would work on the wrong files.
    const where = r.json?.cwd ?? r.json?.Cwd;
    if (where && resolve(where) !== resolve(cwd)) {
      runJson(l, ['archive', ref, '--force', '--json']);
      throw new Error(`paseo started the session in ${where}, not in ${cwd}; it was stopped and archived`);
    }
    // Started from inside a session it is that session's subagent, hidden in the GUI: detach it so it stands on its own.
    const det = child ? run(l, ['agent', 'detach', ref]) : {ok: true};
    return {ref, kind: 'paseo', ...(det.ok ? {} : {detachFailed: det.why})};
  }
  // Command line: a session of its own, so it outlives this process; its output goes to the log for lastWords.
  const fd = openSync(logFile, 'a');
  try {
    const child = spawn(l.cli, ['-p', '--no-session', '--model', `${model}:${thinking}`, prompt], {cwd, detached: true, stdio: ['ignore', fd, fd]});
    child.on('error', () => {}); // a missing command shows as no pid below, not as a crash later
    if (!child.pid) throw new Error(`could not start ${l.cli}`);
    child.unref(); readsChanged();
    return {ref: `pid:${child.pid}`, kind: 'cli'};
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

export function workerState(l, ref) {
  if (String(ref).startsWith('pid:')) {
    const pid = Number(String(ref).slice(4));
    return alive(pid) ? {state: 'running', cost: null, detail: `process ${pid}`} : {state: 'idle', cost: null, detail: `process ${pid} ended`};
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

// The model and effort of the session the command runs in, as {model, thinking} (either may be null), or null when neither can be read. Read each time, so a
// change of model made inside the session shows: from the launcher's record of the session (Paseo: its Model and Thinking), else from pi's environment
// (PI_PROVIDER and PI_MODEL, which holds the model without its provider, and PI_REASONING_LEVEL), else not at all. Never throws.
export function sessionNow(l, env = process.env) {
  const paseo = l?.kind === 'paseo' ? l : paseoFor(env), id = env.PASEO_AGENT_ID;
  if (paseo && id) {
    try {
      const r = runJson(paseo, ['inspect', id, '--json']), o = r.ok ? r.json ?? {} : {};
      if (o.Model) return {model: String(o.Model), thinking: o.Thinking ? String(o.Thinking) : null};
    } catch { /* fall through to the environment */ }
  }
  if (env.PI_MODEL) return {model: env.PI_PROVIDER && !String(env.PI_MODEL).includes('/') ? `${env.PI_PROVIDER}/${env.PI_MODEL}` : String(env.PI_MODEL), thinking: env.PI_REASONING_LEVEL || null};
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

// Archives every workspace titled `title` whose folder is one of `paths` (a plan's workspaces: the primary checkout and the
// change's worktree). {archived: [id], kept: [{id, why}]}; never throws. Nothing to archive is neither.
export function archiveWorkspaces(l, {repo, paths, title}) {
  const out = {archived: [], kept: []};
  try {
    if (!l || l.kind !== 'paseo') return out;
    const projects = runJson(l, ['project', 'ls', '--json']);
    if (!projects.ok) { out.kept.push({id: null, why: projects.why}); return out; }
    if (!(Array.isArray(projects.json) ? projects.json : []).some(p => p?.path === repo)) return out;
    const spaces = runJson(l, ['workspace', 'ls', '--json']);
    if (!spaces.ok) { out.kept.push({id: null, why: spaces.why}); return out; }
    for (const w of Array.isArray(spaces.json) ? spaces.json : []) {
      const id = w?.name === title && paths.includes(w?.cwd) ? idOf(w, ['workspaceId', 'id']) : null;
      if (!id) continue;
      const r = run(l, ['workspace', 'archive', id]);
      if (r.ok) out.archived.push(id); else out.kept.push({id, why: r.why});
    }
  } catch (e) { out.kept.push({id: null, why: firstLine(e?.message)}); }
  return out;
}
// The lines of an archive: `removed` entries and `kept` entries, as the completion and the withdrawn route print them.
export const archiveNotes = (r, title) => ({removed: r.archived.map(id => `workspace ${title} (${id}, archived)`), kept: r.kept.map(k => `workspace ${k.id ?? title} (${k.why})`)});
