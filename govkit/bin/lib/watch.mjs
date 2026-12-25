// The watcher of one hand-over: a detached process that waits for the worker's session to end, tells the handing session once, and leaves
// `watch.json` beside the hand's own record. The notice is a courtesy; the hand's record and the timed check stay the result.
import {spawn} from 'node:child_process';
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {HAND} from './paths.mjs';
import {launcherFor, processRef, workerState} from './launch.mjs';
import {waitWorker, notifySession} from './turns.mjs';
import {firstLine} from './launch-core.mjs';
import {recordReturn} from './hand-takein.mjs';

const HOUR = 3_600_000, SLICE_S = 540;
const readJson = file => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } };
const sleep = ms => { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); };

// Starts the watcher of hand `id` as a detached child, the way a background check is started. Returns its process reference.
export function startWatcher({repo, id, env = process.env}) {
  const url = new URL('./watch.mjs', import.meta.url).href;
  const script = 'import(process.argv[1]).then(m => m.runWatcher(JSON.parse(process.argv[2]))).catch(e => { console.error(String(e && e.stack || e)); process.exit(1); })';
  const child = spawn(process.execPath, ['--input-type=module', '-e', script, url, JSON.stringify({repo, id})], {cwd: repo, detached: true, stdio: 'ignore', env});
  child.on('error', () => {}); child.unref();
  const ref = processRef(child.pid);
  if (!ref) throw new Error('could not start the watcher');
  return ref;
}

// The last timed check the hand set, as milliseconds, or two hours after it started (or after `now`) when it set none.
export function horizonOf(h, now) {
  const times = (Array.isArray(h?.wakeups?.times) ? h.wakeups.times : []).map(x => Date.parse(x)).filter(Number.isFinite);
  if (times.length) return Math.max(...times);
  const started = Date.parse(h?.started);
  return (Number.isFinite(started) ? started : now) + 2 * HOUR;
}

// What a session that has stopped answering a wait has become: finished, errored, stopped, archived, or null while it still runs.
export function outcomeOf(s) {
  if (s.state === 'gone') return 'archived';
  if (s.state === 'failed') return 'errored';
  if (/stopp|cancel|interrupt|kill/i.test(String(s.detail ?? ''))) return 'stopped';
  if (s.state === 'idle') return 'finished';
  return null;
}

// Whether the reread hand still wants its notice: still running, or returned but not yet taken in, by the same worker it was started with.
export function wantsNotice(h, ref) {
  if (!h) return {yes: false, why: 'the hand record is gone'};
  if (h.ref !== ref) return {yes: false, why: 'the hand names another worker'};
  if (h.state === 'running') return {yes: true};
  if (h.state === 'returned' && h.taken !== true) return {yes: true};
  if (h.state === 'returned') return {yes: false, why: 'the hand was taken in'};
  return {yes: false, why: `the hand is ${h.state ?? 'in no state'}`};
}

export const nextCommand = h => (h?.plan ? `govkit next ${h.plan}` : 'govkit next --timed');
const noticeText = (h, outcome) => `The worker ${h.id} ${h.plan ? `for ${h.plan}` : 'for standalone research'} has ${outcome}. Run ${nextCommand(h)} and do what it says.`;

// Waits for the worker of hand `id` in bounded slices until its session ends or the horizon passes, then notifies once and writes watch.json.
// Returns what it wrote.
// After the worker ends it rereads the hand once and sends one queued notice if the hand still wants it; it stops quietly once taken in.
export function runWatcher({l = null, repo, id, clock = () => Date.now(), env = process.env, pause = sleep}) {
  const launcher = l ?? launcherFor(env), folder = join(repo, HAND, String(id)), file = join(folder, 'hand.json');
  const done = rec => { const out = {...rec, at: new Date(clock()).toISOString()}; writeFileSync(join(folder, 'watch.json'), JSON.stringify(out, null, 2) + '\n'); return out; };
  const prior = readJson(join(folder, 'watch.json'));
  if (prior?.notified === true) return prior;
  const h0 = readJson(file);
  if (!h0?.ref) return done({outcome: 'unknown', notified: false, why: 'the hand names no worker'});
  const ref = h0.ref;
  let outcome = null;
  while (!outcome) {
    const left = horizonOf(readJson(file) ?? h0, clock()) - clock(); // reread: `hand again` moves the stop time
    if (left <= 0) return done({outcome: 'horizon', notified: false, why: 'the last timed check passed before the worker ended'});
    const w = waitWorker(launcher, ref, {timeout: Math.max(1, Math.min(SLICE_S, Math.ceil(left / 1000))), env, clock});
    if (w.ok && w.state === 'timeout') continue;
    if (w.ok && w.state === 'idle') { outcome = 'finished'; break; }
    outcome = outcomeOf(workerState(launcher, ref));
    // A wait that did not answer while the worker still runs is tried again after a pause, so a broken wait does not spin.
    if (!outcome) pause(5_000);
  }
  recordReturn(repo, folder);
  const h = readJson(file), want = wantsNotice(h, ref);
  if (!want.yes) return done({outcome, notified: false, why: want.why});
  const r = notifySession(launcher, h.session, noticeText(h, outcome), env);
  return r.ok ? done({outcome, notified: true, why: `told ${h.session}: ${nextCommand(h)}`})
    : done({outcome, notified: false, why: `the notice failed: ${firstLine(r.why ?? r.cannot ?? 'not said')}`});
}

