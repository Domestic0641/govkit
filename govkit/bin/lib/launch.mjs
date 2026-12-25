// How a session is started. Two forms with the same operations: Paseo, used when its
// command is present, and the plain command line (`pi -p`, detached, output to a file). Every external call runs through
// spawnSync with an argument array and a 60 second limit; nothing here prints. The model of a role comes from models.mjs.
import {homedir, tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {readFileSync, openSync, closeSync, existsSync, realpathSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {resolveModels} from './models.mjs';
import {paseoFor, onPath, run, runJson, recordedModel, LIMIT_MS} from './session.mjs';
export {paseoFor} from './session.mjs';
import {git, readsChanged} from './git-store.mjs';
import {sessionEnv as sessionEnvOf, roleFor, OPERATIONS, CANNOT, ownSession as ownSessionOf, workerStateOf, sessionOpenOf, cronAt, wakeTimes as wakeTimesOf, cronOfHour, timerTimes, lineZone, paseoModeFor, pushOffText, pushOffEnv, pidOfRef, refParts, has, cannot, firstLine} from './launch-core.mjs';
export {OPERATIONS, operationsOf, cronAt, cronOfHour, pidOfRef} from './launch-core.mjs';

// Host environment and clock defaults stay in this shell; the core helpers are plain functions of their inputs.
export const ownSession = (l, env = process.env) => ownSessionOf(l, env);
export const wakeTimes = (opts = {}) => wakeTimesOf({...opts, now: opts.now ?? new Date()});

// The role covering a workflow, with its model and effort and the level each was chosen at (models.mjs). The provider defaults to 'pi': the
// model string names the backend. `opts` is optional: {repo, env, plan, ratings, taskProfile: {name, reason}, unit}; without it the kit's defaults apply.
// The role's profile and what picked it come back too (null for a role with none).
export function resolveRole(kitRoot, workflow, {repo = null, env = {}, plan = null, ratings = null, taskProfile = null, unit = null} = {}) {
  const roles = resolveModels({kitRoot, repo, env, plan, ratings, taskProfile, unit});
  return roleFor(roles, workflow);
}

export function launcherFor(env = process.env) {
  if (env.GOVKIT_LAUNCHER === 'none') return null;
  const cliForm = {kind: 'cli', cli: env.GOVKIT_PI_CLI || 'pi'};
  if (env.GOVKIT_LAUNCHER === 'cli') return cliForm;
  const paseo = env.GOVKIT_PASEO_CLI || onPath('paseo', env);
  return paseo ? {kind: 'paseo', cli: paseo} : cliForm;
}

const homeOf = env => env.HOME || homedir();
const expand = (p, env) => (p === '~' ? homeOf(env) : String(p).startsWith('~/') ? join(homeOf(env), String(p).slice(2)) : String(p));
// The folders a Paseo listing names, `~` expanded: {ok: true, folders} or {ok: false, why}.
function paseoFolders(env, args, pick) {
  const l = paseoFor(env);
  if (!l) return {ok: false, why: 'there is no paseo command (GOVKIT_PASEO_CLI, or paseo on PATH)'};
  const r = runJson(l, args);
  if (!r.ok) return {ok: false, why: r.why};
  if (!Array.isArray(r.json)) return {ok: false, why: `paseo ${args.join(' ')} gave no list`};
  return {ok: true, folders: pick(r.json).filter(c => typeof c === 'string' && c).map(c => expand(c, env))};
}
// The folders of the agents Paseo shows as running, and the folders of Paseo's projects.
export const runningFolders = (env = process.env) => paseoFolders(env, ['ls', '--global', '--json'], list => list.filter(a => String(a?.status ?? a?.Status ?? '').toLowerCase() === 'running').map(a => a?.cwd ?? a?.Cwd));
export const paseoProjectFolders = (env = process.env) => paseoFolders(env, ['project', 'ls', '--json'], list => list.map(p => p?.path).filter(c => c !== '/'));

const idOf = (o, keys) => { for (const k of keys) if (o && o[k] != null && o[k] !== '') return String(o[k]); return null; };
// One read of a Paseo session ({ok, json, why}); the reason Paseo gives for a session that is not there; a Paseo listing as {ok, list, why}.
const inspect = (l, ref) => runJson(l, ['inspect', String(ref), '--json']);
const GONE = /not found|unknown|no such|does not exist/i;
const listing = (l, what) => { const r = runJson(l, [what, 'ls', '--json']); return r.ok ? {ok: true, list: Array.isArray(r.json) ? r.json : []} : r; };

export function ensureWorkspace(l, {repo, path, title}) {
  if (l.kind !== 'paseo') return {id: null, why: 'no workspace without Paseo'};
  try {
    const projects = listing(l, 'project');
    if (!projects.ok) return {id: null, why: projects.why};
    let project = projects.list.find(p => p?.path === repo);
    if (!project) {
      const made = runJson(l, ['project', 'create', repo, '--json']);
      if (!made.ok) return {id: null, why: made.why};
      project = made.json;
    }
    const projectId = idOf(project, ['projectId', 'id']);
    if (!projectId) return {id: null, why: `no project id for ${repo}`};
    // Several workspaces may share a folder; the title tells them apart.
    const spaces = listing(l, 'workspace');
    if (!spaces.ok) return {id: null, why: spaces.why};
    const found = spaces.list.find(w => w?.cwd === path && w?.name === title);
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
// A reported folder is the one asked for when both name the same real path; a relative one is not.
export const sameFolder = (reported, expected) => typeof reported === 'string' && reported.startsWith('/') && typeof expected === 'string' && !!expected
  && canonicalFolder(reported) === canonicalFolder(expected);

function primaryWorkspace(l, cwd) {
  const find = (id = null) => {
    for (const w of listing(l, 'workspace').list ?? []) {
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
  const now = inspect(l, ref).json ?? {};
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

// The settings file that switches pushing off for the session of the hand in `folder`, from the project's remotes; returns its path.
export function writePushOff(repo, folder) {
  const remotes = git(repo, ['config', '-z', '--list']).split('\0').flatMap(entry => {
    const m = /^remote\..*\.(url|pushurl)\n([\s\S]+)$/.exec(entry);
    return m ? [{[m[1]]: [m[2]]}] : [];
  });
  const named = tmpdir(), forms = [named, canonicalFolder(named)].map(f => (/[\\/]$/.test(f) ? f : `${f}/`));
  const temp = process.platform === 'win32' ? forms.flatMap(f => [f.replace(/\\/g, '/'), f.replace(/\//g, '\\')]) : forms;
  const file = resolve(folder, 'push-off.gitconfig');
  writeFileSync(file, pushOffText({remotes, temp: [...new Set(temp)]}));
  return file;
}

// A worker started from inside a session (`child`) is detached afterwards so it stands on its own.
export function startWorker(l, {workspace, cwd, primaryResearch = false, title, provider, model, thinking, labels = {}, prompt, logFile, child = false, job = null, pushOff = null, env = process.env}) {
  if (l.kind === 'paseo') {
    // A run that timed out, or exited 0 without a readable id, may have started the agent: the error says so.
    const uncertain = why => Object.assign(new Error(why), {uncertain: true});
    if (primaryResearch) workspace = primaryWorkspace(l, cwd);
    // Every start is held to the folder it was asked for: a reported cwd is compared as a folder, on both paths. Only Phase 1 also needs
    // positive evidence when no cwd is reported, since its worker can never inherit the caller's workspace.
    const checkWhere = (ref, where) => {
      let actual = where;
      if (primaryResearch && !actual) {
        const inspected = inspect(l, ref);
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
    const args = ['run', '--no-wait', '--json'];
    // Called from inside a session, Paseo runs in the CALLER's workspace and ignores --cwd unless told otherwise
    // (seen 2026-12-04: a worker started in another repository). So: a named workspace, or none, which is the caller's own.
    if (workspace) args.push('--workspace', workspace);
    args.push('--cwd', cwd, '--title', String(title).slice(0, 200).replace(/[\uD800-\uDBFF]$/, ''), '--provider', provider, '--model', model, '--thinking', thinking);
    const mode = paseoModeFor(provider, job);
    if (mode) args.push('--mode', mode);
    // The session's environment is set by --env alone; the environment of the `paseo run` command does not reach it.
    if (pushOff) for (const [k, v] of Object.entries(pushOffEnv(pushOff))) args.push('--env', `${k}=${v}`);
    for (const [k, v] of Object.entries(labels ?? {})) args.push('--label', `${k}=${v}`);
    args.push(prompt);
    const r = runJson(l, args, sessionEnvOf(env));
    if (!r.ok) throw r.timedOut || r.exitedZero ? uncertain(r.why) : new Error(r.why);
    const ref = idOf(r.json, ['id', 'agentId', 'Id']);
    if (!ref) throw uncertain('paseo run gave no agent id');
    checkWhere(ref, r.json?.cwd ?? r.json?.Cwd);
    // Started from inside a session it is that session's subagent, hidden in the GUI: detach it so it stands on its own.
    const det = child ? run(l, ['agent', 'detach', ref]) : {ok: true};
    return {ref, kind: 'paseo', ...(primaryResearch ? {workspace} : {}), ...(det.ok ? {} : {detachFailed: det.why})};
  }
  // Command line: a session of its own, so it outlives this process; its output goes to the log for lastWords.
  const fd = openSync(logFile, 'a');
  try {
    const own = sessionEnvOf(env), childEnv = pushOff ? {...own, ...pushOffEnv(pushOff, own)} : own;
    const child = spawn(l.cli, ['-p', '--no-session', '--model', `${model}:${thinking}`, prompt], {cwd, detached: true, stdio: ['ignore', fd, fd], env: childEnv});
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

// ---- The process reference a check host hands out and reads back. One form and one validation, so a launch, a status read, a
// recovery and a timeout all name the same process: `pid:<number>`. Reading the number back says only what the host was asked to
// start; it is never proof that the run is still owned, still alive, or safe to stop. So the reference also carries the moment the
// host recorded that process starting (`pid:<number>@<start>`), which is what tells the process it launched from another one that
// later reuses the pid. A host that keeps no such record hands out the bare number, and a bare reference proves no ownership.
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
// What a reference says about ownership: 'owned' when the pid is alive and its recorded start is the one the reference carries, 'gone'
// when that pid is no longer there, and 'unknown' when the reference carries no proof, the pid now names another process, or the probe
// failed. Only 'owned' may authorize a signal; 'gone' says nothing may be signalled because nothing is left.
export function refOwner(ref) {
  const parts = refParts(ref);
  if (!parts) return 'unknown';
  const {pid, started} = parts;
  if (!alive(pid)) return 'gone';
  const now = processStart(pid);
  return started && now && started === now ? 'owned' : 'unknown';
}

export function workerState(l, ref) {
  if (String(ref).startsWith('pid:')) {
    const pid = pidOfRef(ref);
    return pid !== null && alive(pid) ? {state: 'running', cost: null, detail: `process ${pid}`} : {state: 'idle', cost: null, detail: `process ${pid ?? '?'} ended`};
  }
  const r = inspect(l, ref);
  if (!r.ok) {
    if (GONE.test(r.why ?? '')) return {state: 'gone', cost: null, detail: r.why};
    // Any other failure says nothing about the agent: its state is unknown, with the reason.
    return {state: 'unknown', cost: null, detail: r.why};
  }
  return workerStateOf(r.json ?? {}, ref);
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
export function usageOf(l, ref, {env = process.env} = {}) {
  try {
    if (!l || l.kind !== 'paseo' || !ref || String(ref).startsWith('pid:')) return null;
    const r = inspect(l, ref);
    if (!r.ok || !r.json || typeof r.json !== 'object') return null;
    const u = r.json.LastUsage ?? {}, num = x => { const v = Number(x); return Number.isFinite(v) && v >= 0 ? Math.floor(v) : null; };
    const input = num(u.InputTokens), output = num(u.OutputTokens), cached = num(u.CachedTokens) ?? 0, model = recordedModel(ref, env) ?? r.json.Model;
    if (input === null || output === null || typeof model !== 'string' || !model) return null;
    return {model, input, output, cached};
  } catch { return null; }
}

// When a Paseo session was created and when the host last had it change (the end of its last turn once it is idle): {created, updated} as Dates, or null.
export function workerTimes(l, ref) {
  try {
    if (!l || l.kind !== 'paseo' || !ref || String(ref).startsWith('pid:')) return null;
    const r = inspect(l, ref), c = Date.parse(r.json?.CreatedAt), u = Date.parse(r.json?.UpdatedAt);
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
    const projects = listing(l, 'project');
    if (!projects.ok) { out.kept.push({id: null, why: projects.why}); return out; }
    if (!projects.list.some(p => p?.path === repo)) return out;
    const spaces = listing(l, 'workspace');
    if (!spaces.ok) { out.kept.push({id: null, why: spaces.why}); return out; }
    for (const w of spaces.list) {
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

// ---- The host's operations.

// Whether a named session is open, closed or gone: {state: 'open' | 'closed' | 'gone' | 'unknown', detail}. Never throws.
export function sessionOpen(l, ref) {
  try {
    if (!has(l, 'close') || !ref || String(ref).startsWith('pid:')) return {state: 'unknown', detail: CANNOT.close};
    const r = inspect(l, ref);
    if (!r.ok) return GONE.test(r.why ?? '') ? {state: 'gone', detail: r.why} : {state: 'unknown', detail: r.why};
    return sessionOpenOf(r.json ?? {});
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
    return GONE.test(r.why ?? '') || /already (archived|closed)/i.test(r.why ?? '') ? {ok: true, did: false, state: 'gone'} : {ok: false, why: r.why};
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

const TERMINAL_WORKER_STATES = new Set(['gone', 'closed', 'archived', 'failed']);

// Confirms whether a worker process or Paseo session has reached a terminal stopped state. Never throws.
// For `pid:` refs, only `refOwner(ref) === 'gone'` counts as confirmed. For Paseo refs, only terminal
// `workerState` or `sessionOpen` (`gone`/`closed`/`archived`/`failed`) counts; interrupt receipts, `unknown`,
// and `idle` do not confirm stop.
export function confirmWorkerStopped(l, ref) {
  try {
    if (!ref) return {stopped: false, state: 'unknown', detail: 'no worker reference'};
    const sref = String(ref);
    if (sref.startsWith('pid:')) {
      const owner = refOwner(sref);
      return owner === 'gone'
        ? {stopped: true, state: 'gone', detail: 'process ended'}
        : {stopped: false, state: owner, detail: owner === 'owned' ? 'process still running' : 'process ownership unknown'};
    }
    if (!l) return {stopped: false, state: 'unknown', detail: 'no launcher'};
    const ws = workerState(l, sref);
    if (TERMINAL_WORKER_STATES.has(ws.state)) return {stopped: true, state: ws.state, detail: ws.detail ?? ''};
    const so = sessionOpen(l, sref);
    if (TERMINAL_WORKER_STATES.has(so.state)) return {stopped: true, state: so.state, detail: so.detail ?? ''};
    return {stopped: false, state: ws.state !== 'unknown' ? ws.state : (so.state ?? 'unknown'), detail: ws.detail || so.detail || ''};
  } catch (e) {
    return {stopped: false, state: 'unknown', detail: firstLine(e?.message)};
  }
}

// ---- The timed wake-up of a session: ONE Paseo heartbeat. A heartbeat is made for the session in PASEO_AGENT_ID of the process that makes it, takes a
// five-field cron line (a list of minutes is the finest it takes; it has no start time) and is dropped when it falls in a running turn. So one timer carries the
// first check and the later ten-minute times of its hour and ends by its own expiry; a later check removes it and sets one new timer.
const zoneOf = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; } };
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
// Removes wake-ups by id, from any session's command. One already gone counts as removed. {ok, removed: [id], failed: [{id, why}]}.
export function removeWakeup(l, ids) {
  if (!has(l, 'wakeup')) return cannot('wakeup');
  const out = {ok: true, removed: [], failed: []};
  for (const id of ids ?? []) {
    let r; try { r = run(l, ['schedule', 'delete', String(id), '--json']); } catch (e) { r = {ok: false, why: firstLine(e?.message)}; }
    if (r.ok || GONE.test(r.why ?? '')) out.removed.push(id);
    else { out.ok = false; out.failed.push({id, why: r.why}); }
  }
  return out;
}
