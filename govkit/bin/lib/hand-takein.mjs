// Taking back a worker's result: validated and filed into the drafts, the failure of a hand, wake-ups removed, and closing its session.
import {existsSync, readFileSync, readdirSync, writeFileSync, lstatSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, serializeLedger, newEntry, validateEntry, validateDraft, SEP} from './records.mjs';
import {commitRecords, researchIndex} from './store.mjs';
import {git, asCommand, readsChanged, ConflictError} from './git-store.mjs';
import {HAND, CHANGE_PREFIX, researchFile, draftsDir} from './paths.mjs';
import {checkedReview} from './shape.mjs';
import {today, sessionOf, primaryTop, worktreeOf, shortRef} from './inputs.mjs';
import {workerFromLog} from './measure.mjs';
import {workerState, lastWords, usageOf, operationsOf, removeWakeup, workerTimes, closeSession, refOwner, pidOfRef} from './launch.mjs';
import {fileImprovements} from './follow-up.mjs';
import {snapshotOf} from './deliver.mjs';
import {stripTestsAdded} from './change-report-core.mjs';
import {recordDraftTests} from './change-report.mjs';
import {usableSnapshot} from './deliver-core.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {sha256, targetOf, readStart, updateStart, stageOf, shownPath} from './target.mjs';
import {setHeader, hv, firstLine} from './target-core.mjs';
import {DRAFT, REVIEWS, normalResult, isLoopHand, resultProblem, costLine, changedSince, outsideWrite, withExtraFiles, prepareResearchCommitEntries, findingLinesOf} from './hand-core.mjs';
import {takeInMeta, decideTakeIn, receiptLines, standaloneReturnOutput, loopReturnOutput, draftReturnOutput} from './hand-lifecycle-core.mjs';
import {joinFindings} from './finding-core.mjs';
import {readJson, writeJson, readText, sleep, hands, checkouts, isOut, noLauncher, takeLock, withHandLock, locateHand} from './hand-store.mjs';
export const stopWatcherOf = h => {
  const ref = h?.watcher?.ref;
  if (typeof ref !== 'string' || refOwner(ref) !== 'owned') return false;
  const pid = pidOfRef(ref); if (!pid) return false;
  for (const target of [-pid, pid]) { try { process.kill(target, 'SIGTERM'); return true; } catch { /* try the next */ } }
  return false;
};
// Commits research questions and their reports on the records branch, one file each, numbered after the entries there; tried again when another session commits first.
export function commitResearch(repo, {questions, reports, what, ...options}) {
  for (let attempt = 0; ; attempt++) {
    const first = Math.max(0, ...researchIndex(repo).map(x => x.n)) + 1;
    const r = prepareResearchCommitEntries(first, questions, reports, options), files = [...r.questions, ...r.reports].map(raw => {
      const e = parseLedger(raw).entries[0];
      return {number: e.number, path: researchFile(e.number, hv(e, 'summary')), content: serializeLedger({title: '# Research', entries: [e]}) + '\n'};
    }), numbers = files.map(f => f.number);
    try {
      commitRecords({repo, files: files.map(({path, content}) => ({path, content})), message: `research: ${what} ${numbers.map(n => `#${n}`).join(', ')}`, expect: Object.fromEntries(files.map(f => [f.path, null]))});
      return numbers;
    } catch (e) { if (!(e instanceof ConflictError) || attempt >= 3) throw e; }
  }
}
const saysDone = e => /^done$/i.test(String(hv(e, 'outcome') ?? '').trim());
const retryLine = h => h.plan == null ? 'Next: hand it again with govkit research; if it fails again, stop and ask the owner.' : `Next: hand it again: govkit hand ${h.plan} --unit ${h.unit}${h.unit === 'tasks' && h.numbers?.length ? ` --tasks ${h.numbers.join(',')}` : h.unit === 'research' && h.numbers?.length ? ` --questions ${h.numbers.join(',')}` : ''}; or do the work in this session; if it fails again, stop and ask the owner.`;
const stateLine = h => `${h.id}: ${h.state}${h.taken ? ' (taken into the drafts)' : ''}${h.why ? `: ${h.why}` : ''}\n${h.state === 'failed' ? retryLine(h) + '\n' : ''}`;
function draftsOf(repo, h) {
  const t = targetOf(h.plan, NOTHING_WRITTEN), top = stageOf(repo, t) !== 'intent' ? worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? repo : primaryTop(repo), dir = join(top, draftsDir(t.name)), started = readStart(dir);
  const live = !!started && started.action === h.action && started.target === h.target, noteHand = () => updateStart(dir, cur => { const now = cur ?? started; return (now.hands ?? []).includes(h.id) ? now : {...now, hands: [...(now.hands ?? []), h.id]}; });
  return {t, top, dir, started, live, noteHand};
}
// Records a hand failed with its reason, and gives the lines that say so: the worker's state, its last words and the retry.
export function failHand(ctx, {file, h, why, s, extra = {}}) {
  const l = ctx.launcher, usage = h.ref && l ? usageOf(l, h.ref, {env: ctx.env}) : null, words = h.ref && l ? lastWords(l, h.ref, {logFile: h.logFile}) : '';
  writeJson(file, {...h, state: 'failed', why, workerState: s?.state, cost: s?.cost ?? null, ...(usage ? {usage} : {}), ...extra, ended: new Date().toISOString()});
  if (usage && h.plan) { try { const d = draftsOf(ctx.repo, h); if (d.live) d.noteHand(); } catch { /* ignore */ } }
  return {output: [`${h.id}: failed: ${why}`, `worker: ${s?.state ?? 'unknown'}${s?.detail ? ` (${s.detail})` : ''}`, 'last words:', words.trimEnd() || '(none)', retryLine(h)].join('\n') + '\n', state: 'failed', filed: false};
}
// Removes the wake-ups of a hand: {removed, problems, wakeups}, where `wakeups` is what is left to record (undefined when none is left).
export function clearWakeups(l, h) {
  const ids = h?.wakeups?.ids ?? [], kept = {removed: [], wakeups: h?.wakeups}; if (!ids.length) return {...kept, problems: []};
  if (!l) return {...kept, problems: [`wake-ups of ${h.id} (${ids.join(', ')}) were not removed: this call has no launcher`]};
  const r = removeWakeup(l, ids);
  if (r.cannot) return {...kept, problems: [`wake-ups of ${h.id} were not removed: ${r.why}`]};
  return {removed: r.removed, problems: r.failed.map(f => `wake-up ${f.id} of ${h.id} was not removed: ${f.why}`), wakeups: r.failed.length ? {...h.wakeups, ids: r.failed.map(f => f.id)} : undefined};
}
// After a take-in: the wake-ups go, and a worker whose result was filed is closed (sessions R3).
export function afterTakeIn(ctx, {file, filed}) {
  const h = readJson(file), c = clearWakeups(ctx.launcher, h); if (c.wakeups !== h?.wakeups) writeJson(file, {...h, wakeups: c.wakeups});
  const closed = filed ? closeWorker({launcher: ctx.launcher, file}) : {line: null};
  return [...c.problems, ...(closed.line ? [closed.line] : [])].map(x => x + '\n').join('');
}
// Reads a worker until it is neither running nor unknown, or the timeout passes: {s, ended}.
export function pollWorker(ctx, ref, timeout) {
  const until = Date.now() + Number(timeout) * 1000, pollMs = ctx.pollMs ?? 5000;
  for (;;) {
    const s = workerState(ctx.launcher, ref);
    if (s.state !== 'running' && s.state !== 'unknown') return {s, ended: true};
    if (Date.now() >= until) return {s, ended: false};
    sleep(Math.min(pollMs, until - Date.now()));
  }
}
const handWaitInCommand = asCommand(handWait); export {handWaitInCommand as handWait};
function handWait(ctx, {id, timeout = 540}) {
  const {repo, folder, file, h} = locateHand(ctx, id);
  if (!isOut(h)) return {output: stateLine(h), state: h.state};
  if (!ctx.launcher) throw noLauncher('the worker cannot be read');
  const {s, ended} = pollWorker(ctx, h.ref, timeout);
  readsChanged();
  if (!ended) return s.state === 'unknown' ? {output: `${id}: unknown: ${s.detail}\nThen: govkit hand wait ${id}\n`, state: 'unknown'} : {output: `${id}: still running after ${timeout} s (session ${h.ref}); wait again: govkit hand wait ${id}\n`, state: 'running'};
  recordReturn(repo, folder);
  const r = withHandLock(folder, () => { readsChanged(); return takeIn(ctx, {repo, folder, file, id, s}); });
  r.output += afterTakeIn(ctx, {file, filed: r.filed});
  return r;
}
// A draft seeded before the update has no sha256 in its record: it is untouched only when it is the blank evidence entry of its own header.
const isBlank = (kitRoot, cur, e) => !!e && cur === newEntry(kitRoot, 'plan-ledger', 'evidence', Object.fromEntries(['plan', 'action', 'route', 'date', 'session', 'base'].map(k => [k, hv(e, k)])));
// Appends returned entries to the change's draft under its lock, replacing the template's unfilled entries, and checks the draft's receipt.
function appendEntries(ctx, {h, top, dir, started, draftFile, draftPath, entries, id}) {
  const unlock = takeLock(join(dir, '.start.drafts.lock'), `the drafts of ${h.target}`);
  try {
    const cur = readText(draftPath);
    const taken = h.unit === 'tasks' ? entries.map(e => ({...e, raw: setHeader(stripTestsAdded(e.raw), 'worker', `${id} · ${h.model}`)})) : entries;
    const added = taken.map(e => e.raw.replace(/\n+$/, '')).join(SEP);
    let parsed = null; try { parsed = cur === null ? null : parseLedger(cur); } catch { /* append */ }
    const last = parsed ? parsed.entries.findLastIndex(e => hv(e, 'summary') !== '') : -1;
    const seeded = started.drafts?.[draftFile];
    const untouched = cur === null || (seeded && last < 0 && (seeded.sha256 ? sha256(cur) === seeded.sha256 : isBlank(ctx.kitRoot, cur, parsed?.entries[0])));
    const kept = last >= 0 && last < parsed.entries.length - 1 ? serializeLedger({...parsed, entries: parsed.entries.slice(0, last + 1)}) : cur;
    let have = []; try { have = kept === null ? [] : parseLedger(kept).entries.map(e => stripTestsAdded(e.raw).trim()); } catch { /* none */ }
    const same = !untouched && taken.every(e => have.includes(stripTestsAdded(e.raw).trim()));
    const written = same ? kept : (untouched ? added : kept.replace(/\n+$/, '') + SEP + added) + '\n';
    if (written !== cur) writeFileSync(draftPath, written);
    const receipt = validateDraft(ctx.kitRoot, written);
    writeFileSync(draftPath, receipt.text);
    if (h.unit === 'tasks' && !same) recordDraftTests(top, {name: h.plan, draftPath});
    return receipt;
  } finally { unlock(); }
}
// A task worker's worktree, read once at take-in for the check of files outside Write and for `left`: each path changed since the baseline as the
// worker left it (null when deleted). A path modified after the worker's last turn (5 s grace) is someone else's and is left out.
function readReturn(ctx, {repo, h, times}) {
  if (h.unit !== 'tasks' || !h.assignment?.snapshot) return {};
  try {
    const now = snapshotOf(repo), changed = changedSince(h.assignment.snapshot, now);
    const r = outsideWrite({changed, write: h.assignment.write, gatesConfig: loadGatesConfig(repo, {kitRoot: ctx.kitRoot}).config});
    const later = p => { try { return !!times && lstatSync(join(repo, p)).mtimeMs > times.updated.getTime() + 5000; } catch { return false; } };
    return r.stop ? {r} : {r, left: Object.fromEntries(changed.filter(p => !later(p)).map(p => [p, now.worktree[p] ?? null]))};
  } catch (e) { return {why: `the worktree cannot be read: ${firstLine(e)}`}; }
}
// The reviewer line of a handed review, at take-in and at direct filing.
export const reviewerLine = h => `independent${h.resumedFrom ? ', reopened' : ''} · ${h.model}`;
// Whether an independent plan review of the commit `head` is filed in `ledger`: each filing makes a commit, so no two share one.
const reviewFiledAt = (ledger, head) => !!head && ledger.some(e => { const b = hv(e, 'base'); return hv(e, 'kind') === 'plan-review' && /^independent\b/.test(hv(e, 'reviewer')) && !!b && (head.startsWith(b) || b.startsWith(head)); });
// The newest result not taken in; one for a plan review already filed (a second hand answered first) no longer counts.
export function latestHandResult(repo, prefix, ledger = []) {
  const root = join(repo, HAND);
  if (!existsSync(root)) return null;
  for (const d of readdirSync(root).filter(x => x.startsWith(prefix)).sort().reverse()) {
    const resPath = join(root, d, 'result.md'), hf = join(root, d, 'hand.json');
    const h = readJson(hf); if (h?.taken || (prefix === 'plan-review-' && reviewFiledAt(ledger, h?.head))) continue;
    if (existsSync(resPath)) return {id: d, path: resPath, text: readFileSync(resPath, 'utf8')};
  }
  return null;
}
// The newest returned plan-review hand of `plan` not yet filed in `ledger`, or null.
export function unfiledPlanReview(repo, plan, ledger = []) {
  const h = [...hands(checkouts(repo))].filter(x => x.h?.plan === plan && x.h.unit === 'plan-review' && x.h.state === 'returned' && x.h.taken && existsSync(join(x.d, 'result.md')))
    .sort((a, b) => String(a.h.started).localeCompare(String(b.h.started))).at(-1);
  const head = h?.h.head || '';
  if (!h || reviewFiledAt(ledger, head)) return null;
  const raw = joinFindings(normalResult(readText(join(h.d, 'result.md'))) ?? '');
  const e = parseLedger(raw).entries[0];
  return e ? {id: h.h.id, dir: h.d, h: h.h, raw, base: head || hv(e, 'base'), level: h.h.level || hv(e, 'level') || 'review', reviewer: reviewerLine(h.h), findings: findingLinesOf(e)} : null;
}
// The state of the files when a reviewer's session ended, written once in the hand's folder. Never throws; an unreadable state writes nothing.
export function recordReturn(repo, folder) {
  try {
    const h = readJson(join(folder, 'hand.json')), file = join(folder, 'returned.json');
    if (REVIEWS.includes(h?.unit) && h.snapshot && !existsSync(file)) writeJson(file, snapshotOf(repo));
  } catch { /* the state is read again when the review is judged */ }
}
// Why a review is refused for a changed project, or null. Without a recorded end the state now is used, and a plan review's own plan folder,
// which its planner may correct before filing, is then left out.
function reviewMoved(repo, folder, h) {
  if (!REVIEWS.includes(h?.unit) || !h.snapshot) return null;
  try {
    const recorded = readJson(join(folder, 'returned.json')), ended = usableSnapshot(recorded), now = ended ? recorded : snapshotOf(repo);
    const paths = changedSince(h.snapshot, now).filter(p => ended || h.unit !== 'plan-review' || !p.startsWith(`plans/${h.plan}/`));
    return paths.length ? `the project's files changed while the review was out (${paths.slice(0, 6).join(', ')}${paths.length > 6 ? ', …' : ''}), so the review is refused; see what changed with git diff ${h.head}, put back what is not yours, then hand it again` : null;
  } catch (e) { return `the state of the project's files cannot be read (${firstLine(e)}), so the review is refused; put that right, then hand it again`; }
}
// The review this command has just refused, by the command's context: `govkit advance` checks the workers first, and then stops too.
const refusedNow = new WeakMap();
// Stops `advance` before it commits or hands anything while a review of the change has come back with the project changed.
export function stopOnMovedReview(repo, t, ctx) {
  const stop = why => { throw refuse('review-moved', 'stop', `${why}. Run govkit next ${t.name}.`, NOTHING_WRITTEN); };
  if (refusedNow.get(ctx)?.plan === t.name) stop(refusedNow.get(ctx).why);
  for (const {top, d, h} of hands(checkouts(repo))) {
    if (h?.plan !== t.name || !isOut(h) || !existsSync(join(d, 'result.md'))) continue;
    const why = reviewMoved(top, d, h);
    if (why) stop(why);
  }
}
const standaloneError = (ctx, h, text, resultWhy) => {
  if (resultWhy || !h.standalone) return null;
  const p = validateEntry(ctx.kitRoot, parseLedger(text).entries[0]);
  return p.length ? `the returned report is invalid: ${p.join('; ')}` : null;
};
const deliveryTreeMoved = (repo, h, drafts) => !!drafts?.live && h.unit === 'delivery-review' && git(repo, ['rev-parse', `${h.head}^{tree}`]).trim() !== git(repo, ['rev-parse', 'HEAD^{tree}']).trim();
const readDraftReceipt = (ctx, {repo, h, entries, draftPath, top, dir, started, draftFile, id}) => {
  if (!REVIEWS.includes(h.unit)) return appendEntries(ctx, {h, top, dir, started, draftFile, draftPath, entries, id});
  const own = setHeader(entries[0].raw, 'reviewer', reviewerLine(h)).replace(/\n*$/, '\n');
  return h.unit === 'delivery-review' ? checkedReview(ctx, {repo, name: h.plan, text: setHeader(own, 'base', shortRef(repo, h.head))}) : validateDraft(ctx.kitRoot, own);
};
const draftReturnExtra = (h, committed, entries, extra) => ({state: 'returned', taken: true, ...(h.unit === 'research' ? {committed: committed ?? false} : {}), ...(h.unit === 'tasks' ? {passed: entries.every(saysDone)} : {}), ...(extra.length ? {acceptedExtraFiles: extra} : {})});
const draftCostLine = (ctx, {s, id, repo}) => s.cost ? costLine(s.cost, null) : costLine(null, (() => { try { return workerFromLog(ctx, {id, dir: repo}); } catch { return null; } })());
function readTakeInInputs(ctx, {repo, folder, h, s, came}) {
  const l = ctx.launcher, raw = normalResult(readText(join(folder, 'result.md'))), text = REVIEWS.includes(h.unit) && raw ? joinFindings(raw) : raw;
  const usage = h.ref ? usageOf(l, h.ref, {env: ctx.env}) : null, times = h.ref ? workerTimes(l, h.ref) : null;
  const seen = readReturn(ctx, {repo, h, times}), left = seen.left ? {left: seen.left} : {};
  return {raw, text, seen, left, ...takeInMeta({h, s, usage, times, left, came, ended: new Date().toISOString()})};
}
function readTakeInContext(ctx, {repo, folder, h, text}) {
  const resultWhy = resultProblem(h, text), standaloneInvalid = standaloneError(ctx, h, text, resultWhy);
  if (resultWhy || standaloneInvalid) return {resultWhy, standaloneInvalid, questionRaw: null, drafts: null, deliveryMoved: false};
  if (h.standalone) return {resultWhy, standaloneInvalid, questionRaw: readText(join(folder, 'question.md')), drafts: null, deliveryMoved: false};
  const drafts = draftsOf(repo, h);
  return {resultWhy, standaloneInvalid, questionRaw: null, drafts, deliveryMoved: deliveryTreeMoved(repo, h, drafts)};
}
function fileDraftReturn(ctx, {repo, file, id, s, h, base, after, left, text, seen, drafts}) {
  const {t, top, dir, started, noteHand} = drafts, extra = h.unit === 'tasks' ? seen.r.extra : [];
  const entries = h.unit === 'tasks' ? parseLedger(text).entries.map(e => ({...e, raw: withExtraFiles(e.raw, extra)})) : parseLedger(text).entries;
  const draftFile = DRAFT[h.unit], draftPath = join(dir, draftFile), receipt = readDraftReceipt(ctx, {repo, h, entries, draftPath, top, dir, started, draftFile, id});
  if (REVIEWS.includes(h.unit)) {
    if (receipt.agreed && !receipt.complete) return failHand(ctx, {file, h, why: `the returned review is incomplete: ${receipt.problems.join('; ')}`, s, extra: {...left, taken: true}});
    writeFileSync(draftPath, receipt.text);
  }
  const committed = h.unit === 'research' && receipt.complete ? commitChangeResearch(ctx, {repo, dir, h, entries}) : null;
  noteHand(); writeJson(file, {...base, ...draftReturnExtra(h, committed, entries, extra), ...after});
  const filed = fileImprovements(ctx, {entries, plan: h.plan}), cost = draftCostLine(ctx, {s, id, repo});
  return {output: draftReturnOutput({id, h, shownDraftPath: shownPath(ctx, draftPath), extra, committed, text, filed, cost, receipt, planName: t.name}), state: 'returned', filed: true};
}
// Takes in a worker's result: validated, then filed into the change's drafts (a review replaces its draft, other units append), or for the loop
// kept for the loop to prove and file; standalone research is committed on the records branch. A task's files outside Write follow workflow R3.
export function takeIn(ctx, {repo, folder, file, id, s, came}) {
  const l = ctx.launcher, h = readJson(file);
  if (!h) throw refuse('no-such-hand', 'retry-safe', `there is no hand ${id} in ${join(repo, HAND)}.`, NOTHING_WRITTEN);
  if (!isOut(h)) return {output: stateLine(h), state: h.state, filed: false};
  stopWatcherOf(h);
  const moved = reviewMoved(repo, folder, h);
  if (moved) { refusedNow.set(ctx, {plan: h.plan, why: moved}); return failHand(ctx, {file, h, why: moved, s, extra: {taken: true}}); }
  const inp = readTakeInInputs(ctx, {repo, folder, h, s, came}), tc = readTakeInContext(ctx, {repo, folder, h, text: inp.text});
  const verdict = decideTakeIn({h, raw: inp.raw, resultWhy: tc.resultWhy, standaloneInvalid: tc.standaloneInvalid, hasQuestion: !!tc.questionRaw, live: !!tc.drafts?.live, deliveryMoved: tc.deliveryMoved, seenWhy: inp.seen.why, stopWhy: inp.seen.r?.stop ? inp.seen.r.why : null});
  if (verdict.route === 'fail') return failHand(ctx, {file, h, why: verdict.why, s, extra: {...(verdict.extra.includeLeft ? inp.left : {}), ...(verdict.extra.taken ? {taken: true} : {})}});
  if (verdict.route === 'not-started') throw refuse('not-started', 'stop', `the result of ${id} is valid, but ${h.action} is no longer started for ${h.target}; start it again, then ${l && operationsOf(l).wakeup === true ? `run govkit next ${h.plan}` : `run govkit hand wait ${id}`}.`, NOTHING_WRITTEN);
  if (verdict.route === 'standalone') {
    const [questionNum, reportNum] = commitResearch(primaryTop(repo), {questions: [{pos: 1, raw: tc.questionRaw}], reports: [inp.text], what: 'standalone', date: hv(parseLedger(inp.text).entries[0], 'date') || today(), session: h.session ?? sessionOf(ctx.env), concerns: h.concerns ?? 'research'});
    const committedEntries = {question: questionNum, report: reportNum};
    writeJson(file, {...inp.base, state: 'returned', taken: true, committedEntries, ...inp.after});
    return {output: standaloneReturnOutput({id, questionNum, reportNum, text: inp.text}), state: 'returned', filed: true, committedEntries};
  }
  if (verdict.route === 'loop') {
    const passed = parseLedger(inp.text).entries.every(saysDone);
    writeJson(file, {...inp.base, state: 'returned', taken: true, passed, awaitingFiling: true, ...inp.after}); tc.drafts.noteHand();
    return {output: loopReturnOutput({id, h, passed, text: inp.text}), state: 'returned', filed: false, passed, text: inp.text};
  }
  return fileDraftReturn(ctx, {repo, file, id, s, h, ...inp, drafts: tc.drafts});
}
// The handed questions of the change's research draft and the returned reports, committed on the records branch: their numbers.
function commitChangeResearch(ctx, {repo, dir, h, entries}) {
  let drafted = []; try { drafted = parseLedger(readText(join(dir, 'research.question.md')) ?? '').entries; } catch { /* none */ }
  const questions = (h.numbers ?? []).filter(n => drafted[n - 1]).map(n => ({pos: n, raw: drafted[n - 1].raw}));
  if (!questions.length) return null;
  const first = entries[0], concerns = hv(parseLedger(questions[0].raw).entries[0], 'concerns') || hv(first, 'concerns') || 'research';
  return commitResearch(primaryTop(repo), {questions, reports: entries.map(e => e.raw), what: `${h.plan}`, action: 'planning', route: 'taken in', date: hv(first, 'date') || today(), session: hv(first, 'session') || sessionOf(ctx.env), concerns});
}
// Research hands of this change taken in but not committed (`committed: false`: the report was incomplete): after the hand-correction each hand's own
// report entries (those whose `answers` name its questions) are checked again and, when complete, committed with its questions. Gives the numbers.
export function fileCorrectedResearch(ctx, {repo, plan}) {
  const t = targetOf(plan, NOTHING_WRITTEN), top = stageOf(repo, t) !== 'intent' ? worktreeOf(repo, `${CHANGE_PREFIX}${t.name}`) ?? repo : primaryTop(repo), dir = join(top, draftsDir(t.name));
  const open = [...hands(checkouts(repo))].filter(x => x.h?.plan === plan && x.h.unit === 'research' && x.h.taken && x.h.committed === false);
  let drafted = []; if (open.length) try { drafted = parseLedger(readText(join(dir, DRAFT.research)) ?? '').entries; } catch { /* none */ }
  const answers = e => String(hv(e, 'answers') ?? '').split(/\D+/).filter(Boolean).map(Number), ok = drafted.filter(e => hv(e, 'summary') !== '' && !validateEntry(ctx.kitRoot, e).length), numbers = [];
  for (const {d, h} of open) {
    const mine = ok.filter(e => answers(e).some(n => (h.numbers ?? []).includes(n))), done = mine.length ? commitChangeResearch(ctx, {repo, dir, h, entries: mine}) : null;
    if (done) { writeJson(join(d, 'hand.json'), {...readJson(join(d, 'hand.json')), committed: done}); numbers.push(...done); }
  }
  return numbers;
}
// Files the loop's settled return: its entries marked delivered or pending, with the extra files the loop accepted, then closes its worker.
export function fileLoopEvidence(ctx, {id, acceptedExtraFiles = null} = {}) {
  const {repo, folder, file, h} = locateHand(ctx, id);
  if (!isLoopHand(h)) throw refuse('not-loop-hand', 'retry-safe', `the hand ${id} is not the loop's; its branch files it through its own take-in.`, NOTHING_WRITTEN);
  if (h.filed === true) { const closed = closeWorker({launcher: ctx.launcher, file}); return {output: [`${id}: already filed`, ...(closed.line ? [closed.line] : [])].join('\n') + '\n', filed: true, closed: closed.closed}; }
  if (h.state !== 'returned') return {output: `${id}: ${h.state}; nothing is filed\n`, filed: false};
  const raw = normalResult(readText(join(folder, 'result.md'))), text = REVIEWS.includes(h.unit) && raw ? joinFindings(raw) : raw;
  if (text === null) throw refuse('no-result', 'retry-safe', `the hand ${id} has no result file to file.`, NOTHING_WRITTEN);
  const {t, top, dir, started, live, noteHand} = draftsOf(repo, h);
  if (!live) throw refuse('not-started', 'stop', `the result of ${id} is valid, but ${h.action} is no longer started for ${h.target}.`, NOTHING_WRITTEN);
  const draftFile = DRAFT[h.unit], draftPath = join(dir, draftFile);
  const extras = Array.isArray(acceptedExtraFiles) ? acceptedExtraFiles.filter(x => x?.path && x?.reason) : [];
  const entries = parseLedger(text).entries.map(e => {
    let raw = setHeader(e.raw, 'route', saysDone(e) ? 'delivered' : 'pending');
    if (extras.length && !/^## Extra files\s*$/m.test(raw)) raw = `${raw.trimEnd()}\n\n## Extra files\n${extras.map(x => `- ${x.path}: ${x.reason}`).join('\n')}\n`;
    return {...e, raw};
  });
  const receipt = appendEntries(ctx, {h, top, dir, started, draftFile, draftPath, entries, id});
  noteHand();
  const {awaitingFiling: _f, why: _w, ...base} = h;
  writeJson(file, {...base, filed: true, ...(extras.length ? {acceptedExtraFiles: extras} : {})});
  const closed = closeWorker({launcher: ctx.launcher, file});
  return {output: [`${id}: filed`, `taken into: ${shownPath(ctx, draftPath)}`, ...receiptLines(receipt, t.name).slice(0, 1), ...(closed.line ? [closed.line] : [])].join('\n') + '\n', filed: true, closed: closed.closed};
}
// Closes the worker of a loop hand that has ended without being filed (a failure, or a return the loop did not accept).
export function closeLoopTerminal(ctx, {id} = {}) {
  let found; try { found = locateHand(ctx, id); } catch { return {closed: false}; }
  return withHandLock(found.folder, () => {
    const h = readJson(found.file);
    if (!isLoopHand(h) || h.filed || !['returned', 'failed'].includes(h.state) || !['idle', 'failed'].includes(h.workerState)) return {closed: false};
    return closeWorker({launcher: ctx.launcher, file: found.file});
  });
}
// Closes (archives) the session of a hand once, recording it closed; its log stays readable. {closed, ok, line}.
export function closeWorker({launcher = null, file = null, h = null} = {}) {
  const rec = (file && readJson(file)) ?? h;
  const ref = rec?.ref ? String(rec.ref) : null;
  if (!rec || !ref) return {closed: false, ok: false, line: null};
  if (rec.closed === true) return {closed: true, ok: true, line: null};
  if (ref.startsWith('pid:')) return {closed: false, ok: false, line: `the worker of ${rec.id} is the process ${ref}, not a session: nothing is closed`};
  if (!launcher) return {closed: false, ok: false, line: `session ${ref} of ${rec.id} was not closed: this call has no launcher`};
  const r = closeSession(launcher, ref);
  if (r.ok !== true) return {closed: false, ok: false, line: `session ${ref} of ${rec.id} was not closed: ${r.why ?? 'the host did not say why'}`};
  if (file) { try { writeJson(file, {...readJson(file), closed: true}); } catch { /* gone */ } }
  return {closed: true, ok: true, line: r.did === false ? `session ${ref} was already closed` : `session ${ref} closed; its log can still be opened`};
}
