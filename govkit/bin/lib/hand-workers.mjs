// The workers out: listing, ending, stopping, rescheduling and the check, and the status report.
import {join} from 'node:path';
import {asCommand, readsChanged} from './git-store.mjs';
import {load} from './framework.mjs';
import {CHANGE_PREFIX} from './paths.mjs';
import {openPlans, defaultOrHead, capabilityNames, requirementsAt, queuedItems, itemLines} from './inputs.mjs';
import {workerState, lastWords, ownSession, operationsOf, setWakeup, removeWakeup, stopSession, sessionOpen} from './launch.mjs';
import {planCostLine} from './measure.mjs';
import {checkState} from './verification-run.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {nextOf} from './plan-state.mjs';
import {isLoopHand} from './hand-core.mjs';
import {workerOwnership, decideWorkerAction, RECENT_DAYS, isRecentWorker, formatWorkerLine} from './hand-lifecycle-core.mjs';
import {firstLine} from './target-core.mjs';
import {MINUTE, readJson, writeJson, hands, worktrees, checkouts, isOut, noLauncher, withHandLock, locateHand, fileStore, stopLoopHost, timerName, timerRecord, wakePrompt, wakeTimesOf, firstCheckOf, clockOf, loopActive, loopRecords, activeLoopFor, loopLines} from './hand-store.mjs';
import {stopWatcherOf, failHand, clearWakeups, afterTakeIn, takeIn, closeWorker} from './hand-takein.mjs';
export function outFor(ctx, {target, action}) {
  const out = [];
  for (const {d, h} of hands(checkouts(ctx.repo))) {
    if (isOut(h) && h.target === target && (!action || h.action === action)) out.push({id: h.id, unit: h.unit, action: h.action, state: h.state, folder: d, file: join(d, 'hand.json')});
  }
  const loop = activeLoopFor(ctx.repo, {target, action});
  if (loop) out.push({id: `the loop ${loop.state.run}`, unit: `mechanical loop, task ${loop.state.current?.task ?? '?'} in hand`, action: 'execute', state: loop.state.state, folder: loop.file, file: loop.file, loop: loop.state});
  return out;
}
// Ends every worker and loop of a change (its completion or withdrawal): wake-ups removed, sessions closed, loops stopped (sessions R3).
export function endHands(ctx, {name}) {
  const ended = [], failed = [], l = ctx.launcher;
  try {
    for (const {d, h} of hands(checkouts(ctx.repo))) {
      if (!h || h.plan !== name || h.unit === 'planning') continue;
      const file = join(d, 'hand.json');
      try {
        stopWatcherOf(h);
        const w = clearWakeups(l, h);
        if (w.removed.length) ended.push(`closed: wake-up${w.removed.length > 1 ? 's' : ''} ${w.removed.join(', ')} of ${h.id}`);
        failed.push(...w.problems);
        writeJson(file, {...h, wakeups: w.wakeups, ...(isOut(h) ? {state: 'failed', why: 'the change ended', ended: new Date().toISOString()} : {})});
        if (h.ref && !h.closed) { const c = closeWorker({launcher: l, file}); if (c.line) (c.ok ? ended : failed).push(c.ok ? `closed: session ${h.ref} of ${h.id} (${h.unit})` : c.line); }
      } catch (e) { failed.push(`${h.id} was not ended: ${firstLine(e)}`); }
    }
    for (const {repo: at, state: s} of loopRecords(ctx.repo)) {
      if (s.plan !== name || !loopActive(s)) continue;
      try {
        const stopped = stopLoopHost({launcher: l, host: s.host});
        if (stopped.ok !== true) failed.push(`the loop ${s.run} of ${name} was not stopped: ${stopped.why}`);
        else ended.push(`stopped the loop ${s.run} of ${name}${stopped.did === false ? ' (its host was already gone)' : ''}`);
        const store = fileStore(at, s.plan);
        store.exclusive(() => { const now = store.load() ?? s; store.save({...now, state: 'blocked', notified: true, updatedAt: new Date().toISOString(), blocker: {...(now.blocker ?? {}), kind: now.blocker?.kind ?? 'stopped', why: 'the change ended', at: new Date().toISOString()}}); });
      } catch (e) { failed.push(`the loop ${s.run} of ${name} was not ended: ${firstLine(e)}`); }
    }
  } catch (e) { failed.push(`the workers of ${name} were not ended: ${firstLine(e)}`); }
  return {ended, failed};
}
function notOwner(ctx, h) {
  if (isLoopHand(h)) return null; const own = ownSession(ctx.launcher, ctx.env);
  return own && h.session && own.id !== h.session ? refuse('not-owner', 'retry-safe', `the hand-over ${h.id} belongs to session ${h.session}; this is session ${own.id}. Run it there.`, NOTHING_WRITTEN) : null;
}
const notOut = h => refuse('not-out', 'retry-safe', `the worker ${h.id} is not out: it is ${h.state}${h.why ? ` (${h.why})` : ''}.`, NOTHING_WRITTEN);
// Stops a worker that is out: its session is interrupted and closed, and the hand recorded failed (sessions R3, cancellation).
export function handStop(ctx, {id, why}) {
  const l = ctx.launcher, {folder, file, h: h0} = locateHand(ctx, id); if (!isOut(h0)) throw notOut(h0);
  if (!l) throw noLauncher('the worker cannot be stopped');
  const bad = notOwner(ctx, h0); if (bad) throw bad;
  const reason = String(why ?? '').trim() || 'stopped by the session that handed it';
  return withHandLock(folder, () => {
    const h = readJson(file);
    if (!isOut(h)) return {output: `${id}: ${h?.state ?? 'gone'}${h?.why ? `: ${h.why}` : ''} (nothing stopped: it was no longer out)\n`, state: h?.state};
    const r = stopSession(l, h.ref);
    if (!r.ok) throw refuse(r.cannot ? 'cannot-stop' : 'stop-failed', 'stop', `the worker ${id} was not stopped: ${r.why}. Nothing was changed.`, NOTHING_WRITTEN);
    stopWatcherOf(h);
    const failed = failHand(ctx, {file, h, why: `stopped: ${reason}`, s: workerState(l, h.ref), extra: {stopped: true}});
    return {output: `${id}: stopped and recorded as failed: ${reason}\n${failed.output.split('\n').slice(1).join('\n')}${afterTakeIn(ctx, {file, filed: true})}`, state: 'failed'};
  });
}
// Moves a worker's one timed check to `minutes` from now, then every ten minutes (rules/workers: reschedule).
export function handAgain(ctx, {id, minutes}) {
  const l = ctx.launcher, {folder, file, h: h0} = locateHand(ctx, id);
  if (!(Number(minutes) > 0)) throw refuse('bad-minutes', 'retry-safe', `--minutes takes a number of minutes above zero, not "${minutes}".`, NOTHING_WRITTEN);
  if (!isOut(h0)) throw notOut(h0);
  if (!l) throw noLauncher('no wake-up can be set');
  if (operationsOf(l).wakeup !== true) throw refuse('cannot-wake', 'stop', `${operationsOf(l).wakeup.cannot}; wait for the worker with: govkit hand wait ${id}.`, NOTHING_WRITTEN);
  if (!h0.session) throw refuse('no-session', 'stop', `the hand-over ${id} was made outside any session, so there is no session to wake.`, NOTHING_WRITTEN);
  const bad = notOwner(ctx, h0); if (bad) throw bad;
  return withHandLock(folder, () => {
    const h = readJson(file);
    if (!isOut(h)) return {output: `${id}: ${h?.state ?? 'gone'} (nothing moved: it was no longer out)\n`, state: h?.state};
    const set = rewake(ctx, {file, h, session: h.session, at: new Date(Date.now() + Number(minutes) * MINUTE)});
    if (!set.ok) throw refuse('wakeup-failed', 'stop', `the timer could not be moved: ${set.why}. Run: govkit hand again ${id} --minutes ${minutes}.`, `The timer of ${id} was not moved.`);
    return {output: `${id}: next check at ${clockOf(set.times[0], set.timeZone)} ${set.timeZone} (in ${minutes} minutes), then every 10 minutes; the one timer: ${timerName(h)} (${set.ids[0]})\n`, state: h.state};
  });
}
// Replaces a hand's one timer with one set for `at`: the old one is removed first, so there are never two.
function rewake(ctx, {file, h, session, at}) {
  const l = ctx.launcher, first = firstCheckOf(h), ids = h.wakeups?.ids ?? [];
  if (ids.length) {
    const g = removeWakeup(l, ids);
    if (!g.ok) {
      const why = `the old timer could not be removed: ${g.failed.map(f => `${f.id}: ${f.why}`).join('; ')}`;
      writeJson(file, {...(readJson(file) ?? h), wakeups: {...h.wakeups, ids: g.failed.map(f => f.id)}, firstCheck: first, wakeupWhy: why});
      return {ok: false, why};
    }
  }
  const r = setWakeup(l, {session, first: at, every: 10, within: 60, name: timerName(h), env: ctx.env, prompt: wakePrompt(h.id, h.plan)}), now = readJson(file) ?? h;
  writeJson(file, r.ok ? {...now, wakeups: timerRecord(r), firstCheck: first, wakeupWhy: undefined} : {...now, wakeups: undefined, firstCheck: first, wakeupWhy: r.why});
  return r;
}
// The check of the workers out (`govkit next`, status and the timed check): a worker that ended is taken in; one still running is described and,
// at a timed check, its next check set. Only the session that handed it acts, or any session once that one is closed or gone (sessions R1).
const handCheckInCommand = asCommand(handCheck); export {handCheckInCommand as handCheck};
function handCheck(ctx, {name, timed = false, standaloneOnly = false}) {
  const lines = [];
  try {
    for (const {top: repo, d, h} of hands(checkouts(ctx.repo))) {
      if (isLoopHand(h) || !isOut(h)) continue;
      if (standaloneOnly ? !h.standalone : (name != null && h.plan !== name)) continue;
      try { lines.push(...checkOne(ctx, {repo, folder: d, id: h.id, timed})); }
      catch (e) { lines.push(`${h.id}: not checked: ${e instanceof Refusal ? e.message : firstLine(e)}`); }
    }
  } catch (e) { lines.push(`worker check failed: ${firstLine(e)}`); }
  return {output: lines.length ? lines.join('\n') + '\n' : ''};
}
function checkOne(ctx, {repo, folder, id, timed}) {
  const l = ctx.launcher, file = join(folder, 'hand.json'), now = Date.now(), h = readJson(file);
  if (!isOut(h)) return [];
  if (!l) return [`${id}: out (${h.unit}); this call has no launcher, so the worker cannot be read`];
  const canName = operationsOf(l).ownSession === true, own = canName ? ownSession(l, ctx.env) : null;
  const ownerSessionState = canName && own && own.id !== h.ref && own.id !== h.session && h.session ? sessionOpen(l, h.session).state : null;
  const ownership = workerOwnership({h, canName, own, ownerSessionState});
  const shown = lines => [...lines, ...(ownership.why ? [`(shown only: ${ownership.why}, so nothing is filed or set from here)`] : [])];
  const takeOver = () => { if (ownership.takeover) writeJson(file, {...readJson(file), session: own.id, tookOver: {from: h.session ?? null, at: new Date().toISOString()}}); };
  const tookOverLine = ownership.takeover ? [`${id}: the session that made it (${h.session ?? 'none'}) is closed or gone; this session (${own.id}) takes it over`] : [];
  const s = workerState(l, h.ref), firstCheckAt = firstCheckOf(h);
  const verdict = decideWorkerAction({h, s, ownership, now, firstCheckAt, timed, canWakeup: operationsOf(l).wakeup === true, nextWakeAt: wakeTimesOf(h).some(x => x > now), notified: readJson(join(folder, 'watch.json'))?.notified === true});
  if (verdict.action === 'unknown') return [verdict.line];
  if (verdict.action === 'ended-shown') return shown([verdict.line]);
  if (verdict.action === 'take-in') {
    const r = withHandLock(folder, () => { readsChanged(); takeOver(); return takeIn(ctx, {repo, folder, file, id, s, came: verdict.came}); });
    return [...tookOverLine, r.output.trimEnd(), ...afterTakeIn(ctx, {file, filed: r.filed}).split('\n').filter(Boolean)];
  }
  if (verdict.action === 'overdue') return shown([verdict.line]);
  const tail = lastWords(l, h.ref, {logFile: h.logFile, lines: 3}).split('\n').map(x => x.trim()).filter(Boolean).join(' / ');
  const set = verdict.shouldRewake ? withHandLock(folder, () => { takeOver(); const cur = readJson(file); return isOut(cur) ? rewake(ctx, {file, h: cur, session: cur.session, at: new Date(now + 10 * MINUTE)}) : null; }) : null;
  const next = set?.ok ? `; next check at ${clockOf(set.times[0], 'UTC')} UTC` : set ? `; no wake-up could be set (${set.why})` : '';
  const head = `${id}: ${h.unit} running ${verdict.ran} minutes of ${verdict.expected} expected${tail ? `; last lines: ${tail.length > 300 ? tail.slice(0, 299) + '…' : tail}` : ''}${next}`;
  return shown([...(ownership.mayAct ? tookOverLine : []), head, ...(ownership.mayAct ? [`Reschedule: govkit hand again ${id} --minutes <n>; stop: govkit hand stop ${id} --why "<reason>" (see govkit rule workers).`] : [])]);
}
function statusWorkerLines(ctx, {repo, all, now = Date.now()}) {
  const dirs = worktrees(repo), list = [...hands(dirs.length ? dirs : [repo])].filter(({h}) => h && !isLoopHand(h));
  const recent = all ? list : list.filter(({h}) => isRecentWorker(h, now, RECENT_DAYS));
  const hidden = list.length - recent.length;
  const out = recent.map(({h}) => formatWorkerLine(h, {workerState: h.state === 'running' && ctx.launcher ? workerState(ctx.launcher, h.ref) : null, now}));
  if (!out.length) out.push('none');
  if (hidden) out.push(`(${hidden} older worker${hidden === 1 ? '' : 's'} hidden, filed more than ${RECENT_DAYS} days ago; show all: govkit status --all)`);
  return out;
}
const statusInCommand = asCommand(status); export {statusInCommand as status};
function status(ctx, {all = false} = {}) {
  const {repo, kitRoot} = ctx, doc = load(kitRoot), L = ['## Capabilities', ''], ref = defaultOrHead(repo), caps = capabilityNames(repo);
  for (const c of caps) { const n = requirementsAt(repo, ref, c).filter(r => !r.removed).length; L.push(`- ${c}: ${n} requirement${n === 1 ? '' : 's'}`); }
  if (!caps.length) L.push('none');
  L.push('', '## Wanted items', '');
  let wanted; try { wanted = itemLines(queuedItems(repo, ref)); } catch (e) { wanted = [`unknown (${firstLine(e)})`]; }
  L.push(...(wanted.length ? wanted : ['none']), '', '## Open plans', '');
  const plans = openPlans(repo), open = plans.filter(p => !p.ended), finished = plans.filter(p => p.ended);
  for (const p of open) {
    const pt = {kind: 'plan', name: p.plan, label: `plan ${p.plan}`};
    let n; try { n = nextOf(ctx, doc, pt).action; } catch (e) { n = `unknown (${firstLine(e)})`; }
    L.push(`- ${p.plan}${p.stage === 'meaning' ? ` (meaning, not approved, on ${CHANGE_PREFIX}${p.plan})` : ''}: next ${n ?? 'nothing'}`);
    try { L.push(`  - ${planCostLine(ctx, pt)}`); } catch { /* none */ }
  }
  if (!open.length) L.push('none');
  if (finished.length) L.push('', '## Finished branches', '', ...finished.map(p => `- ${p.plan}: ended with ${p.ended}.`));
  L.push('', '## Workers', '', ...statusWorkerLines(ctx, {repo, all}));
  const loops = loopLines(ctx); if (loops.length) L.push('', '## Loop', '', ...loops);
  const checks = [];
  for (const p of plans) { if (p.ended) continue; const c = checkState(repo, p.plan); if (c) checks.push(`- ${p.plan}: ${c.state} (run ${c.id}${c.state === 'running' ? `, ${c.seconds} s in` : ''})`); }
  if (checks.length) L.push('', '## Checks', '', ...checks);
  return {output: L.join('\n') + '\n'};
}
