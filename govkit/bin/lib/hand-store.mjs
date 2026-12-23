// The hand store: hand records, locks, listing, timers and the loop's records and file store, shared by handing, take-in and the workers out.
import {existsSync, mkdirSync, readFileSync, writeFileSync, renameSync, readdirSync, openSync, closeSync, readSync, fstatSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {worktreesOf, commonDir, planAt} from './git-store.mjs';
import {HAND} from './paths.mjs';
import {primaryTop} from './inputs.mjs';
import {stopSession, confirmWorkerStopped} from './launch.mjs';
import {loopPath} from './loop-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {ID} from './hand-core.mjs';
import {pendingTaskList, draftEvidence} from './deliver.mjs';
import {takeLockFile} from './check-lock.mjs';
import {firstLine} from './target-core.mjs';
export const MINUTE = 60_000, stamp = () => new Date().toISOString().replace(/\D/g, '').slice(0, 14);
export const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
export const writeJson = (p, o) => { const tmp = `${p}.${process.pid}.tmp`; writeFileSync(tmp, JSON.stringify(o, null, 2) + '\n'); renameSync(tmp, p); }, readText = p => { try { return readFileSync(p, 'utf8'); } catch { return null; } };
export const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, Math.max(0, ms));
export const handDirs = top => { const d = join(top, HAND); try { return readdirSync(d).map(x => join(d, x)).filter(x => existsSync(join(x, 'hand.json'))); } catch { return []; } };
export function* hands(tops) { for (const top of tops) for (const d of handDirs(top)) yield {top, d, h: readJson(join(d, 'hand.json'))}; }
export const worktrees = repo => worktreesOf(repo).map(w => w.path), checkouts = repo => [...new Set([repo, primaryTop(repo), ...worktrees(repo)])];
export const isOut = h => !!h && h.unit !== 'planning' && h.state === 'running';
export const noLauncher = what => refuse('no-launcher', 'stop', `this call has no launcher, so ${what}.`, NOTHING_WRITTEN);
export function takeLock(lock, what) {
  const until = Date.now() + 30_000; return takeLockFile(lock, {waiting: pid => { if (Date.now() > until) throw refuse('hand-busy', 'retry-safe', `another command holds ${what} (pid ${pid}); try again in a moment.`, NOTHING_WRITTEN); }});
}
export const withHandLock = (folder, fn) => { const r = takeLock(join(folder, 'hand.lock'), `the hand-over ${folder.split('/').at(-1)}`); try { return fn(); } finally { r(); } };
export function locateHand(ctx, id) {
  if (typeof id !== 'string' || !ID.test(id)) throw refuse('no-such-hand', 'retry-safe', `"${id}" is not a hand id (like tasks-20261204120000).`, NOTHING_WRITTEN);
  const repo = checkouts(ctx.repo).find(d => existsSync(join(d, HAND, id, 'hand.json'))) ?? ctx.repo;
  const folder = join(repo, HAND, id), file = join(folder, 'hand.json'), h = readJson(file);
  if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
  return {repo, folder, file, h};
}
const HELD_STORES = new Set();
export function fileStore(repo, plan) {
  const path = loopPath(repo, plan), lock = `${path}.lock`;
  return {
    path,
    load() { return readJson(path); },
    save(state) { mkdirSync(dirname(path), {recursive: true}); writeJson(path, state); },
    exclusive(fn) {
      if (HELD_STORES.has(path)) return fn();
      HELD_STORES.add(path);
      try { const rel = takeLock(lock, path); try { return fn(); } finally { rel(); } } finally { HELD_STORES.delete(path); }
    },
  };
}
// The newest `left` value of each path over a plan's task hands: the file as its last worker left it.
export function leftOf(repo, plan) {
  const mine = [...hands(checkouts(repo))].map(x => x.h).filter(h => h?.plan === plan && h.unit === 'tasks' && h.left);
  return Object.assign({}, ...mine.sort((a, b) => String(a.started).localeCompare(String(b.started))).map(h => h.left));
}
// The loop runs as one detached process: running while its pid answers, gone once it does not.
export function loopHostState({host = null, state = null} = {}) {
  const h = host ?? state?.host ?? {}; if (h.kind !== 'detached' || !h.pid) return {state: 'unknown', detail: h.why ?? 'the loop was not started'};
  try { process.kill(Number(h.pid), 0); return {state: 'running', detail: `pid ${h.pid}`}; }
  catch (e) { return {state: e.code === 'EPERM' ? 'running' : 'gone', detail: `pid ${h.pid}`}; }
}
// Stops the loop's process and closes each of its workers; a worker whose stop cannot be confirmed is reported unresolved.
export function stopLoopHost({launcher = null, host = null, workers = []} = {}) {
  const h = host ?? {}; let hostResult = {ok: false, why: 'no loop host is recorded'};
  if (h.kind === 'detached' && h.pid) { try { process.kill(Number(h.pid), 'SIGTERM'); hostResult = {ok: true, did: true}; } catch (e) { hostResult = e.code === 'ESRCH' ? {ok: true, did: false} : {ok: false, why: firstLine(e)}; } }
  const unresolved = [];
  for (const w of workers ?? []) {
    if (!w) continue;
    if (!w.ref) { unresolved.push({id: w.id ?? 'unknown', ref: null, state: w.state ?? 'unknown', detail: 'no worker reference recorded'}); continue; }
    if (launcher && !String(w.ref).startsWith('pid:')) { try { stopSession(launcher, w.ref); } catch { /* confirmed below */ } }
    const confirmed = confirmWorkerStopped(launcher, w.ref);
    const idleBehindDeadHost = hostResult.ok === true && hostResult.did === false && confirmed.state === 'idle';
    if (!confirmed.stopped && !idleBehindDeadHost) unresolved.push({id: w.id ?? 'unknown', ref: w.ref, state: confirmed.state, detail: confirmed.detail});
  }
  if (unresolved.length) return {ok: false, hostStopped: hostResult.ok === true, unresolved, why: `unresolved worker(s): ${unresolved.map(u => `${u.id} (${u.ref ?? 'no ref'})`).join(', ')}`};
  return hostResult;
}
export const loopLogPath = (repo, plan, run) => join(repo, '.govkit', 'hand', 'loop-logs', `${String(plan).replace(/[^A-Za-z0-9._-]/g, '-')}-${String(run).replace(/[^A-Za-z0-9._-]/g, '-')}.log`);
export function changeLockPath(repo, name) {
  const common = commonDir(repo); if (common) return join(common, `govkit-hand-${name}.lock`);
  const dir = join(primaryTop(repo), HAND); mkdirSync(dir, {recursive: true}); return join(dir, `.change-${name}.lock`);
}
export const timerName = h => `check · ${h.unit}${h.unit === 'research' && h.numbers?.length ? ` ${h.numbers.join(',')}` : ''} · ${h.plan ?? 'standalone'}`;
export const timerRecord = r => ({ids: r.ids, first: r.times[0].toISOString(), times: r.times.map(x => x.toISOString()), timeZone: r.timeZone, expires: r.expires.toISOString()});
export const wakePrompt = (id, plan) => plan == null ? `The standalone research worker ${id} has not come back by twice its expected time. Run govkit next --timed and do what it says.` : `The worker ${id} for ${plan} has not come back by twice its expected time. Run govkit next ${plan} --timed and do what it says.`;
export const wakeTimesOf = h => (h?.wakeups?.times ?? []).map(x => Date.parse(x));
export const firstCheckOf = h => h.firstCheck ?? h.wakeups?.first ?? new Date(Date.parse(h.started) + 2 * (h.expected?.minutes ?? 20) * MINUTE).toISOString();
export const clockOf = (date, timeZone) => new Intl.DateTimeFormat('en-GB', {timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).format(date);
export const loopActive = state => !!state && ['launching', 'running', 'waiting', 'unknown'].includes(state.state);
const LOOP_FINDINGS_MAX = 2000;
const loopFiles = top => { const d = join(top, HAND); try { return readdirSync(d).filter(x => /^loop-.+\.json$/.test(x)).map(x => join(d, x)); } catch { return []; } };
export function loopRecords(repo) {
  const out = [];
  for (const at of checkouts(repo)) for (const file of loopFiles(at)) { const state = readJson(file); if (state?.plan) out.push({repo: at, file, state}); }
  return out;
}
export function activeLoopFor(repo, {target, action} = {}) {
  if (action && action !== 'execute') return null;
  const plan = (typeof target === 'string' ? /^plan (.+)$/.exec(target)?.[1] : null) ?? target;
  return loopRecords(repo).find(x => x.state.plan === plan && ['launching', 'running', 'unknown'].includes(x.state.state)) ?? null;
}
function progressLines(repo, s) {
  let fd;
  try {
    fd = openSync(loopLogPath(repo, s.plan, s.run), 'r');
    const size = fstatSync(fd).size, len = Math.min(size, 16384), buf = Buffer.alloc(len);
    const lines = buf.subarray(0, readSync(fd, buf, 0, len, size - len)).toString('utf8').split('\n');
    if (size > len) lines.shift();
    return lines.filter(Boolean).slice(-10).map(line => `  progress: ${line.slice(0, 500)}`);
  } catch { return []; } finally { if (fd !== undefined) closeSync(fd); }
}
// An ended or stopped loop whose plan has no pending task left in its own worktree has nothing to settle.
const spent = (repo, s) => { try { return ['blocked', 'finished', 'unknown'].includes(s.state) && planAt(repo, 'HEAD', s.plan) !== null && !pendingTaskList(repo, s.plan, null, {extra: draftEvidence(repo, s.plan)}).length; } catch { return false; } };
export function loopLines(ctx, {name = null} = {}) {
  const out = [];
  for (const {repo, state: s} of loopRecords(ctx.repo)) {
    if ((name !== null && s.plan !== name) || spent(repo, s)) continue;
    const tasks = s.tasks ?? [], passed = tasks.filter(t => t.state === 'passed').length;
    const cur = s.current ? `task ${s.current.task} · attempt ${s.current.attempt} on the ${s.current.profile} profile` : s.blocker?.task !== undefined ? `task ${s.blocker.task}` : 'nothing in hand';
    const tail = s.state === 'blocked' ? ` · stopped: ${s.blocker?.why ?? 'a blocker stands'} · settle it: govkit next ${s.plan}` : ['finished', 'unknown'].includes(s.state) ? ` · settle it: govkit next ${s.plan}` : '';
    out.push(`- ${s.plan}: ${s.state} (run ${s.run}) · ${passed} of ${tasks.length} tasks passed · ${cur} · host ${loopHostState({state: s}).state}${tail}`);
    if (s.pause) out.push(`  paused: task ${s.pause.task} · attempt ${s.pause.attempt} · ${s.pause.why}`);
    const ft = String(s?.blocker?.findings ?? '').replace(/\s+$/, '');
    const cut = ft.length > LOOP_FINDINGS_MAX ? `${ft.slice(0, LOOP_FINDINGS_MAX)} … (cut after ${LOOP_FINDINGS_MAX} characters)` : ft;
    out.push(...progressLines(repo, s), ...(cut.trim() ? cut.split('\n').map((l, i) => (i === 0 ? `  findings: ${l}` : `  ${l}`)) : []));
  }
  return out;
}
