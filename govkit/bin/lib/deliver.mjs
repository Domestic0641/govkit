// Mechanical delivery check, worktree proofs, delivered-task freshness, and the check's run record.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtempSync, readFileSync, rmSync, mkdirSync, chmodSync, writeFileSync, existsSync, copyFileSync} from 'node:fs';
import {tmpdir, cpus, loadavg} from 'node:os';
import {join, isAbsolute, resolve} from 'node:path';
import {git, asCommand, inCommand, readsChanged, readAt, codeId, codeTree, commitOf, commonDir, planAt, worktreeTree} from './git-store.mjs';
import {projectInputs, proofInputs, trustRef, fingerprint} from './verification-inputs.mjs';
import {loadGatesConfig, DEFAULT_KIT_ROOT} from './gates-config.mjs';
import {begin as beginRun, finish as finishRun, recover as recoverRun, readRun, keyOf as inputKey, resultDigest} from './verification-run.mjs';
import {withCheckLock, runSets} from './check-lock.mjs';
import {planLedger, changeFile, CHANGE_PREFIX} from './paths.mjs';
import {parsePlan, pathsIn, assignmentOf, pathIn} from './plan.mjs';
import {commandsFor, formatFailureInventory} from './proof-results.mjs';
import {parseLedger, appendEntry} from './records.mjs';
import {fixesToProve, parseFixProofs} from './finding-core.mjs';
import {readConfig} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {defaultOrHead} from './inputs.mjs';
import {reviewedPlan, checkReviewedPlan, writtenPlan, trailersWhere, priorSetTimes} from './plan-state.mjs';
import {readTimes} from './test-times.mjs';
import {termsOf, draftEvidenceEntries, draftOutcomes, sizeLine, sameInputs, correctedTasks, standingReviews, fixLinesOf, VERSION, scopeOf, currentResult as currentResultCore, pendingSelection, sameReviewBaseArtifact, isManualTask, staleTaskChoice, staleRefreshTasks, recheckEntry, BLOCKING, CHECKED, PROJECT_LINE, recordedCheck} from './deliver-core.mjs';
import {decideRuns, deferredAction, ceilingOf} from './delivery-choice-core.mjs';
import {verdictOf, passesRun, selectedProjectRun, fixOutcome, reuseAttribution, runProofNode, coveredProofNode, reusedProofNode, observationProofNode, projectResult, diffFromPlan, assembleReport} from './delivery-report-core.mjs';
import {codeSizeOf} from './change-report-core.mjs';
import {readChangeFacts, readTestFiles, readLengthsLine, treeLengthAt} from './change-report.mjs';
import {evaluateDelivery} from './reasons-core.mjs';
import {parseTestsThatGo, testTimeLine} from './refactor-tests-core.mjs';
import {isKitSource} from './install.mjs';
import {ARTIFACT_MAX, run, snapshotAt, dropSnapshot, proveFixes} from './proof-run.mjs';
export {recordedCheck, passOfEntries, usableSnapshot, changedPaths, fillDelivery, projectCoverage, rewordedRefusal} from './deliver-core.mjs';
const WORKTREE_PROOF_MAX = 4000;
export const QUICK_CHECK_LIMIT = 10;
const QUICK_CHECK_STOPPED = 'quick check stopped at 10 s; the full check runs at delivery';
const quickFailure = (cmd, r, repo) => {
  const status = r.code !== null ? `exit ${r.code}` : r.signal ? `killed by ${r.signal}` : 'could not start';
  const text = [`\`${cmd}\` ${status}`, formatFailureInventory(r.text, {exit: r.code, root: repo, truncated: r.truncated})].filter(Boolean).join('\n');
  return text.length > WORKTREE_PROOF_MAX ? `${text.slice(0, WORKTREE_PROOF_MAX)}\n… (cut after ${WORKTREE_PROOF_MAX} characters)` : text;
};
const quickResult = (command, r, repo) => r.timedOut ? {verdict: 'stopped', command, output: '', note: QUICK_CHECK_STOPPED}
  : r.code === 0 && !r.signal ? {verdict: 'passed', command, output: ''}
  : {verdict: 'failed', command, output: quickFailure(command, r, repo)};
// Runs check.quick from the default branch in the change's worktree without a check lock: passed, stopped or failed, or null when unset.
export function quickCheck(repo, opts = {}) {
  const cmd = readCheckConfig(repo, true).c?.quick;
  if (!cmd?.length) return null;
  const limit = opts.limit ?? QUICK_CHECK_LIMIT, command = cmd.join(' ');
  return quickResult(command, run(cmd[0], cmd.slice(1), opts.cwd ?? repo, limit, limit, null, opts.clock ?? Date.now, opts.spawn ?? spawnSync), repo);
}
const gatesPolicy = (repo, kitRoot = DEFAULT_KIT_ROOT) => loadGatesConfig(repo, {kitRoot});
const proofKey = proof => createHash('sha256').update(String(proof ?? '').trim()).digest('hex').slice(0, 12);
const defaultTip = repo => commitOf(repo, defaultOrHead(repo)) ?? 'none';
const headOf = repo => commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
// The plan's numbered tasks at HEAD (those in `tasks` when it is given); the ledger's entries (its evidence only, with `evidence`), [] when unreadable.
const tasksFromPlan = (plan, tasks = null) => plan.tasks.filter(t => t.n !== null && (!tasks || tasks.includes(t.n)));
const planTasks = (repo, name, tasks = null) => tasksFromPlan(parsePlan(planAt(repo, 'HEAD', name) ?? ''), tasks);
const ledgerEntries = (text, evidence = true) => { try { return parseLedger(text ?? '').entries.filter(e => !evidence || hv(e, 'kind') === 'evidence'); } catch { return []; } };
// The ledger's commits, oldest first, and the first of them that holds entry `number`.
const ledgerCommits = (repo, name) => (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', planLedger(name)], {soft: true}) ?? '').split('\n').filter(Boolean);
const commitOfEntry = (repo, name, commits, number) => commits.find(h => ledgerEntries(readAt(repo, h, planLedger(name)), false).some(x => x.number === number));
export const reviewBase = (repo, t) => {
  const written = writtenPlan(repo, t), reviewed = reviewedPlan(repo, t), commit = (reviewed ?? written)?.commit, fork = commit && git(repo, ['merge-base', defaultOrHead(repo), commit], {soft: true})?.trim();
  if (fork && codeId(repo, t.name, fork) !== codeId(repo, t.name, commit)) return fork; // code built before the review is read too
  if (!commit || !written || written.commit !== commit) return commit ?? null;
  const atCommit = planAt(repo, commit, t.name);
  if (atCommit === null) return commit;
  const first = trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label && sameReviewBaseArtifact(planAt(repo, c.commit, t.name), atCommit), true);
  return first?.commit ?? commit;
};
export function worktreeProof(repo, {name = null, proof, verify = null, assignment = null, cwd = repo, limit = 120, clock = Date.now, spawn = spawnSync} = {}) {
  const mode = verify ?? assignment?.verify ?? null;
  const line = typeof proof === 'string' && proof.trim() ? proof : assignment ? `\`${String(assignment.proof?.command ?? '').trim()}\`` : `\`${String(proof?.command ?? '').trim()}\``;
  const inputs = proofInputs(repo, {name, proof: line}), max = WORKTREE_PROOF_MAX;
  if (mode === 'observation') return {ok: true, verdict: 'observation', boundedOutput: '', command: null, inputs};
  const specs = commandsFor(line).filter(s => s.command);
  if (!specs.length && mode === 'structural') return {ok: true, verdict: 'structural', boundedOutput: '', command: null, inputs};
  if (!specs.length) return {ok: false, verdict: 'failed', boundedOutput: 'the task pins no proof command, so its work cannot be verified', command: null, inputs};
  const bound = s => { const t = String(s ?? '').replace(/\s+$/, ''); return t.length > max ? `${t.slice(0, max)}\n… (cut after ${max} characters)` : t; };
  let ok = true, verdict = 'passed', command = null; const out = [];
  for (const spec of specs) {
    const r = run('sh', ['-c', spec.command], cwd, limit, ceilingOf(limit), null, clock, spawn, spec.exit ?? null), v = verdictOf(r, spec);
    command ??= spec.command;
    if (v !== 'passed') { ok = false; verdict = v; }
    const failure = formatFailureInventory(r.text, {exit: r.code, root: repo, truncated: r.truncated || r.timedOut});
    out.push(v === 'passed' ? r.tail : [`\`${spec.command}\` ${r.timedOut ? `hang: stopped at ${ceilingOf(limit)} s` : `exit ${r.code}`}`, failure].filter(Boolean).join('\n'));
  }
  return {ok, verdict, boundedOutput: bound(out.join('\n\n')), command, inputs};
}
// ---- pending queue and snapshots
export function draftEvidence(repo, name) {
  try { return draftEvidenceEntries(readFileSync(join(draftDir(repo, targetOf(name)), 'plan-ledger.evidence.md'), 'utf8')); } catch { return []; }
}
export function pendingTaskList(repo, name, text = null, {extra = [], plan = null, tree = 'HEAD'} = {}) {
  const done = deliveredTasks(repo, name, {plan: plan ?? undefined, tree}), ledgerText = text ?? readAt(repo, 'HEAD', planLedger(name)) ?? '';
  return pendingSelection({tasks: parsePlan(plan ?? planAt(repo, 'HEAD', name) ?? '').tasks, delivered: done, entries: ledgerEntries(ledgerText), extra});
}
// Each task whose last evidence is `done`: its entry, whether its terms still read as then, and whether the code it was done on stands.
function doneTasks(repo, name, now = {}) {
  const es = ledgerEntries(readAt(repo, 'HEAD', planLedger(name)));
  const latest = new Map(es.map(e => [Number(hv(e, 'task')), e]).filter(([n]) => Number.isInteger(n))), out = [];
  if (!latest.size) return out;
  const tasksAt = ref => parsePlan(planAt(repo, ref, name) ?? '').tasks, cur0 = now.plan !== undefined ? parsePlan(now.plan).tasks : tasksAt('HEAD'), code = codeId(repo, name, now.tree ?? 'HEAD');
  const commits = ledgerCommits(repo, name);
  for (const [n, e] of latest) {
    if (hv(e, 'outcome') !== 'done') continue;
    const at = commitOfEntry(repo, name, commits, e.number);
    if (!at) continue;
    const then = tasksAt(at).find(x => x.n === n), cur = cur0.find(x => x.n === n), was = codeId(repo, name, at);
    if (!then || !cur) continue;
    const stands = () => was === code || (now.tree === undefined && sameOwnCode(repo, name, at)) || laterTaskFiles(repo, was, code, then, cur0) || laterTaskFiles(repo, was, code, then, cur0, {own: true});
    out.push({n, e, cur, at, was, same: termsOf(then) === termsOf(cur), stands});
  }
  return out;
}
export const deliveredTasks = (repo, name, now = {}) => new Map(doneTasks(repo, name, now).filter(x => x.same && x.stands()).map(x => [x.n, x.e.number]));
// The delivered tasks since reworded, or manual tasks whose code moved: keep is false only when both words and code changed.
export const rewordedTasks = (repo, name) => { const drafted = draftOutcomes(draftEvidence(repo, name)).latest; return new Map(doneTasks(repo, name).filter(x => !drafted.has(x.n) && (!x.same || (!x.stands() && isManualTask(x.cur)))).map(x => [x.n, {entry: x.e, keep: x.same || x.stands()}])); };
// Re-runs committed command proofs for unchanged finished tasks whose code moved, inside a clean snapshot of HEAD.
const proveStaleTasksInCommand = asCommand(proveStaleTasks); export {proveStaleTasksInCommand as proveStaleTasks};
function proveStaleTasks(repo, name, {dryRun = false, stamp = {}, limit = 120, clock = Date.now, runProof = worktreeProof} = {}) {
  const drafted = draftOutcomes(draftEvidence(repo, name)).latest;
  const rows = doneTasks(repo, name).filter(x => x.same && !drafted.has(x.n)).map(x => ({...x, stands: x.stands()}));
  const {prove, ask} = staleTaskChoice(rows), askIds = ask.map(x => x.n);
  if (!prove.length || dryRun) return {ran: [], passed: [], failed: [], ...(dryRun ? {wouldRun: prove.map(x => x.n)} : {}), ask: askIds};
  const snap = snapshotAt(repo, 'HEAD'), lpath = join(repo, planLedger(name)), passed = [], failed = [];
  let text = existsSync(lpath) ? readFileSync(lpath, 'utf8') : `# Plan ledger: ${name}\n`;
  try {
    for (const r0 of prove) {
      const a = assignmentOf(r0.cur, {actions: r0.cur.actions}), r = runProof(repo, {name, proof: r0.cur.proof, assignment: a, verify: a.verify ?? 'command', cwd: snap, limit, clock});
      text = appendEntry(text, recheckEntry({entry: r0.e, task: r0.cur, result: r, stamp}));
      (r?.ok === true ? passed : failed).push(r0.n);
    }
  } finally { dropSnapshot(repo, snap); }
  mkdirSync(join(lpath, '..'), {recursive: true}); writeFileSync(lpath, text);
  git(repo, ['add', '--', planLedger(name)]); git(repo, ['commit', '-q', '-m', `execute: re-checked task(s) ${prove.map(x => x.n).join(', ')} (plan ${name})`, '--', planLedger(name)]); readsChanged();
  return {ran: prove.map(x => x.n), passed, failed, ask: askIds};
}
function entriesOf(repo, env) {
  const map = {};
  for (const row of String(git(repo, ['ls-files', '-s', '-z'], env ? {env} : {}) ?? '').split('\0').filter(Boolean)) {
    const m = /^(\d{6}) ([0-9a-f]{40,64}) (\d)\t([\s\S]+)$/.exec(row);
    if (!m) throw new Error(`an index entry cannot be read: ${row.slice(0, 80)}`);
    if (m[3] !== '0' || map[m[4]] !== undefined) throw new Error(`the index holds ${m[4]} more than once (an unmerged or repeated entry)`);
    map[m[4]] = `${m[1]} ${m[2]}`;
  }
  return map;
}
function indexFileOf(repo) {
  const p = git(repo, ['rev-parse', '--path-format=absolute', '--git-path', 'index'], {soft: true})?.trim() ?? git(repo, ['rev-parse', '--git-path', 'index']).trim();
  if (!p) throw new Error('the index path cannot be read');
  return isAbsolute(p) ? p : resolve(repo, p);
}
export function snapshotOf(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-snapshot-'));
  try {
    const index = entriesOf(repo, null), copy = join(dir, 'index'), real = indexFileOf(repo);
    if (existsSync(real)) copyFileSync(real, copy);
    const env = {GIT_INDEX_FILE: copy};
    try { if (!existsSync(copy)) git(repo, ['read-tree', 'HEAD'], {env}); git(repo, ['add', '-A'], {env}); }
    catch (e) { throw new Error(`the worktree cannot be read: ${firstLine(e)}`); }
    return {index, worktree: entriesOf(repo, env)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
function ownFiles(repo, head = 'HEAD') {
  const mb = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim();
  if (!mb || mb === git(repo, ['rev-parse', head], {soft: true})?.trim()) return null;
  return new Set(git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, mb), codeTree(repo, head)], {soft: true})?.split('\0').filter(Boolean));
}
// Whether the change's own files read the same at `tip` as at `at`; its records folder never counts.
function sameOwnCode(repo, name, at, tip = 'HEAD') {
  const then = ownFiles(repo, at), now = ownFiles(repo, tip);
  if (!then || !now) return false;
  const files = [...new Set([...then, ...now])].filter(p => !p.startsWith(`plans/${name}/`)), at2 = ref => files.length ? git(repo, ['ls-tree', '-r', ref, '--', ...files], {soft: true}) : '';
  return at2(at) === at2(tip);
}
// Whether a review filed at `commit` still covers the code at the change branch's tip.
export function reviewCovers(repo, name, commit) {
  const tip = `refs/heads/${CHANGE_PREFIX}${name}`;
  return codeId(repo, name, commit) === codeId(repo, name, tip) || sameOwnCode(repo, name, commit, tip);
}
const ownPaths = t => { const a = assignmentOf(t, {actions: t.actions}); return [...a.write, ...(a.verify === 'observation' ? [] : pathsIn(t.proof ?? '').map(x => x.path))]; };
// Whether the code moved from `then` to `now` only in files other tasks write. With `own`, only the change's own files
// count, and none of them may be this task's own.
function laterTaskFiles(repo, then, now, task, tasks, {own = false} = {}) {
  const ours = own ? ownFiles(repo) : null;
  if (!task || (own && !ours)) return false;
  const mine = own ? ownPaths(task) : [], others = tasks.filter(t => t.n !== task.n).flatMap(t => assignmentOf(t, {actions: t.actions}).write);
  const changed = (git(repo, ['diff', '--name-only', '-z', '--no-renames', then, now], {soft: true}) ?? '').split('\0').filter(p => p && (!ours || ours.has(p) || pathIn(p, mine)));
  return (own || changed.length > 0) && changed.every(p => !pathIn(p, mine) && pathIn(p, others));
}
// The proofs of the completed tasks whose code moved since their evidence was recorded, run again before the loop finishes.
// {ok: true}, or {ok: false, failedTask, verdict, finding, output} at the first that fails.
const refreshFailure = (n, r) => {
  const verdict = r?.verdict ?? 'unknown';
  return {ok: false, failedTask: n, verdict, finding: `stale proof refresh failed for task ${n}: ${verdict}`, output: r?.boundedOutput ?? ''};
};
const safePlanTasks = (repo, name, plan, tree) => { try { return tasksFromPlan(parsePlan(plan ?? planAt(repo, tree, name) ?? '')); } catch { return []; } };
const REFRESH_DEFAULTS = {plan: null, tree: 'HEAD', extra: [], limit: 120, clock: Date.now, runProof: worktreeProof};
export function refreshStaleProofs(repo, name, rawOpts) {
  const o = {...REFRESH_DEFAULTS, ...Object.fromEntries(Object.entries(rawOpts ?? {}).filter(([, v]) => v !== undefined))};
  const delivered = new Map(doneTasks(repo, name, {plan: o.plan ?? undefined, tree: o.tree}).filter(x => x.same && x.stands()).map(x => [x.n, {at: x.at, was: x.was}]));
  for (const {task, assignment, verify, proof} of staleRefreshTasks({tasks: safePlanTasks(repo, name, o.plan, o.tree), delivered, draftedDone: draftOutcomes(o.extra).done, code: codeId(repo, name, o.tree)})) {
    const r = o.runProof(repo, {name, proof, assignment, verify, limit: o.limit, clock: o.clock});
    if (r?.ok !== true) return refreshFailure(task.n, r);
  }
  return {ok: true};
}
const runStorageDir = (repo, runId) => join(commonDir(repo), 'govkit', 'runs', String(runId));
function saveDiagnostics(r, repo, runId) {
  if (!r.text.trim() && !r.truncated) return {path: null, available: false, why: 'the run printed nothing to keep', truncated: r.truncated};
  let path = null, why = null;
  try {
    const root = runStorageDir(repo, runId); mkdirSync(root, {recursive: true, mode: 0o700});
    path = join(root, 'output.log');
    writeFileSync(path, r.text + (r.truncated ? `\n(output cut: ${r.bytes} bytes were reported and only the first ${ARTIFACT_MAX} are kept)` : ''), {mode: 0o600});
    try { chmodSync(path, 0o600); } catch { /* ok */ }
  } catch (e) { path = null; why = `the run's output could not be kept: ${firstLine(e)}`; }
  return {path, available: !!path, why, truncated: r.truncated};
}
// The size line: govkit/bin/'s lines at the merge base and at head, shown in the kit's own repository when the change touches it.
function codeSizeLine(repo, name, {from, head, changed, summary}) {
  if (!isKitSource(repo) || !changed.some(f => f.startsWith('govkit/bin/'))) return '';
  return sizeLine({base: treeLengthAt(repo, from, 'govkit/bin') ?? 0, head: treeLengthAt(repo, head, 'govkit/bin') ?? 0, summary});
}
const startOf = (repo, commit, base) => git(repo, ['merge-base', defaultOrHead(repo), commit], {soft: true})?.trim() || base;
const fixSpecOf = (plan, fixIds, code) => {
  const proofs = fixIds.length ? parseFixProofs(plan.delivery?.fixProofs ?? '').filter(p => fixIds.includes(p.id)) : [];
  return {ids: fixIds, proofs, id: fixIds.length ? fingerprint({code, ids: fixIds, proofs}) : null};
};
const fixSpecAt = (repo, name, ref, code) => {
  const ids = fixesToProve(standingReviews(ledgerEntries(readAt(repo, ref, planLedger(name)) ?? '', false)).at(-1));
  return fixSpecOf(parsePlan(readAt(repo, ref, changeFile(name)) ?? planAt(repo, ref, name) ?? ''), ids, code);
};
const changedSinceLastReview = (repo, name, lastReview, fixIds, head) => {
  if (!fixIds.length) return null;
  const revBase = lastReview ? hv(lastReview, 'base') : '';
  if (!revBase || !commitOf(repo, revBase)) return [];
  return (git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, revBase), codeTree(repo, head)], {soft: true}) ?? '').split('\0').filter(f => f && !f.startsWith(`plans/${name}/`) && !f.startsWith('plans/'));
};
function readDeliveryFacts(repo, {name, base, commit, head, worktree = false}) {
  const planText = readAt(repo, head, changeFile(name)) ?? planAt(repo, commit, name);
  const plan = parsePlan(planText ?? ''), allEntries = ledgerEntries(readAt(repo, head, planLedger(name)) ?? '', false);
  const evidence = [...allEntries.filter(e => hv(e, 'kind') === 'evidence'), ...(worktree ? draftEvidence(repo, name) : [])];
  const lastReview = standingReviews(allEntries).at(-1), fixIds = fixesToProve(lastReview);
  return {head, start: startOf(repo, commit, base), planText, plan, allEntries, evidence, fixIds, changedSinceReview: changedSinceLastReview(repo, name, lastReview, fixIds, head)};
}
function deliverySnapshot(repo, {name, base, tasks, kitRoot = DEFAULT_KIT_ROOT}) {
  const head = headOf(repo), code = codeId(repo, name, head);
  const facts = readDeliveryFacts(repo, {name, base, commit: head, head});
  const effTasks = tasks === undefined ? correctedTasks(facts.allEntries) : tasks;
  const snap = {...facts, code, fixSpec: fixSpecOf(facts.plan, facts.fixIds, code), tasks: effTasks, chosen: tasksFromPlan(facts.plan, effTasks)};
  return {...snap, inputs: checkInputs(repo, {name, base, tasks: effTasks, kitRoot, snapshot: snap})};
}
// What refuses delivery before a run begins (the commit) or at the end of execute (`worktree`: the files as they stand).
export function deliveryCheckData(repo, {name, base, command = [], kitRoot = DEFAULT_KIT_ROOT, clock = Date.now, worktree = false, snapshot = null}) {
  const src = worktree ? readDeliveryFacts(repo, {name, base, commit: headOf(repo), head: worktreeTree(repo), worktree: true}) : (snapshot ?? deliverySnapshot(repo, {name, base, tasks: null, kitRoot}));
  if (!src.planText) return {reasons: [], facts: null, reviewLine: '', missingLoosened: []};
  const facts = readChangeFacts(repo, {from: src.start, head: src.head, name, command, plan: codeSizeOf(src.plan.meaning['Executive summary'])});
  const testFiles = readTestFiles(repo, src.head, parseTestsThatGo(src.plan).items.flatMap(x => [x.file, x.replacedBy?.file]));
  const today = new Date(clock()).toISOString().slice(0, 10);
  const {reasons, reviewLine, missingLoosened} = evaluateDelivery({
    plan: src.plan, planText: src.planText, facts, testFiles, today, changeName: name,
    gatesConfig: gatesPolicy(repo, kitRoot).config, kitSource: isKitSource(repo),
    evidence: src.evidence, fixIds: src.fixIds, changedSinceReview: src.changedSinceReview, ledger: src.allEntries,
  });
  return {reasons, facts, reviewLine, missingLoosened};
}
// ---- deliverCheck
const checkOpts = raw => ({tasks: null, limit: 120, project: true, prior: [], say: null, clock: Date.now, spawn: spawnSync, ...Object.fromEntries(Object.entries(raw ?? {}).filter(([, v]) => v !== undefined))});
const readCheckConfig = (repo, project) => { if (!project) return {c: null, bad: null}; try { return {c: readConfig(repo, trustRef(repo)).check, bad: null}; } catch (e) { return {c: null, bad: firstLine(e)}; } };
const changedSinceBase = (repo, name, base, head, own) => git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, base), codeTree(repo, head)]).split('\0').filter(f => f && !f.startsWith(`plans/${name}/`) && (!own || own.has(f)));
const filterOwn = (own, name) => own ? [...own].filter(f => !f.startsWith(`plans/${name}/`)) : null;
const makeSnap = (repo, head, plan) => plan.toRun || plan.runCheck ? snapshotAt(repo, head) : null;
const sayIf = (say, msg) => { if (say && msg) say(msg); };
const closeRun = (repo, {name, id, state, output, inputs, snap}) => { if (snap) dropSnapshot(repo, snap); try { finishRun(repo, {name, id, state, output: output ?? `${state}: ${name}`, inputs}); } catch { /* ok */ } };
const runFixes = (repo, {head, fixSpec, fixPrior, testedFixes, opts}) => !fixPrior && fixSpec.proofs.length && testedFixes.length ? proveFixes(repo, {ref: head, proofs: testedFixes, limit: opts.limit, clock: opts.clock, spawn: opts.spawn}) : [];
const runProofCmd = (snap, task, spec, opts) => runProofNode(task, spec, run('sh', ['-c', spec.command], snap, opts.limit, ceilingOf(opts.limit), null, opts.clock, opts.spawn, spec.exit ?? null), opts.limit, snap);
function collectProofs(chosen, choices, snap, opts) {
  const keys = [], proofNodes = [];
  for (const t of chosen) {
    const choice = choices.get(t.n); keys.push(`task ${t.n} ${proofKey(t.proof)}`);
    if (choice.kind === 'reuse') { proofNodes.push(reusedProofNode(t, choice.prior)); continue; }
    if (choice.kind === 'observation') { proofNodes.push(observationProofNode(t)); continue; }
    for (const {spec, action, set} of choice.commands) {
      if (action === 'run') proofNodes.push(runProofCmd(snap, t, spec, opts));
      else if (action === 'covered') proofNodes.push(coveredProofNode(t, spec));
      else proofNodes.push({task: t, spec, set: set ?? null, deferred: true});
    }
  }
  return {keys, proofNodes};
}
function runDeferredProofs(proofNodes, state, sets, snap, opts) {
  for (const node of proofNodes) if (node.deferred) {
    Object.assign(node, deferredAction(state, node.set, sets) === 'covered' ? coveredProofNode(node.task, node.spec, node.set) : runProofCmd(snap, node.task, node.spec, opts), {afterProject: true});
    delete node.deferred; delete node.set;
  }
}
const machineLoad = () => `${(Math.round(loadavg()[0] * 10) / 10).toFixed(1)} / ${cpus().length} CPUs`;
function executeProjectCheck(repo, snap, c, picked, runId, opts) {
  const tdir = mkdtempSync(join(tmpdir(), 'govkit-times-'));
  let seq = 0, r, got = null, sets = [];
  const nextFile = () => join(tdir, `times-${++seq}.json`);
  const readGot = file => { try { return readTimes(readFileSync(file, 'utf8'), snap ?? repo); } catch { return null; } };
  const runWithRetry = (cmd, args, timeout, ceiling) => {
    const f1 = nextFile(), r1 = run(cmd, args, snap, timeout, ceiling, {GOVKIT_TEST_TIMES: f1}, opts.clock, opts.spawn);
    const g1 = readGot(f1);
    if (!passesRun(r1) || r1.seconds <= timeout) return {r: r1, got: g1};
    const f2 = nextFile(), r2 = run(cmd, args, snap, timeout, ceiling, {GOVKIT_TEST_TIMES: f2}, opts.clock, opts.spawn);
    const g2 = readGot(f2);
    if (!passesRun(r2)) return {r: r2, got: g2};
    return r2.seconds < r1.seconds ? {r: r2, got: g2} : {r: r1, got: g1};
  };
  const load = opts.load ?? machineLoad(), prior = opts.priorTimes ?? priorSetTimes(repo, defaultOrHead(repo));
  try {
    r = withCheckLock(repo, c.exclusive, opts.say, () => {
      const main = runWithRetry(c.command[0], c.command.slice(1), c.timeout, c.ceiling);
      got = main.got;
      if (passesRun(main.r) && picked) {
        const done = runSets(c.feature, picked.run, ([cmd, ...args]) => {
          const res = runWithRetry(cmd, args, c.feature.timeout, c.feature.ceiling);
          return {...res.r, ok: passesRun(res.r), got: res.got};
        });
        sets = done.map((x, i) => ({...x, set: picked.run[i], got: x.r.got}));
      }
      return main.r;
    });
  } finally { rmSync(tdir, {recursive: true, force: true}); }
  return {r, got, sets, picked, load, prior, diagnostics: saveDiagnostics(selectedProjectRun(r, sets), repo, runId), root: snap};
}
function reportHeader(repo, {name, changed, command, checked0, proj = '', snapshot}) {
  const {start, head, plan} = snapshot, summary = plan.meaning['Executive summary'];
  const facts = checked0.facts ?? readChangeFacts(repo, {from: start, head, name, command, plan: codeSizeOf(summary)});
  const timeLine = testTimeLine(plan.intent?.tests, proj);
  return {report: [...facts.lines, ...(checked0.reviewLine ? [checked0.reviewLine] : []), ...readLengthsLine(repo, head, plan), ...(timeLine ? [timeLine] : [])], codeSize: codeSizeLine(repo, name, {from: start, head, changed, summary})};
}
const deliverCheckInCommand = asCommand(deliverCheck); export {deliverCheckInCommand as deliverCheck};
function deliverCheck(repo, rawOpts) {
  const opts = checkOpts(rawOpts), {name, base} = opts;
  const ds = opts.snapshot ?? deliverySnapshot(repo, {name, base, tasks: opts.tasks});
  const all = tasksFromPlan(ds.plan), chosen = tasksFromPlan(ds.plan, opts.tasks);
  const {head, code, fixSpec, inputs} = ds, onto = defaultTip(repo), {c, bad} = readCheckConfig(repo, opts.project);
  const checked0 = deliveryCheckData(repo, {name, base, command: c?.command, snapshot: ds});
  if (checked0.reasons.length) throw refuse('delivery-reasons', 'retry-safe', checked0.reasons.join('\n'), NOTHING_WRITTEN);
  const own = ownFiles(repo, head), changed = changedSinceBase(repo, name, base, head, own);
  const plan = decideRuns({chosen, inputs, prior: opts.prior, fixSpec, project: opts.project, check: c, bad, code, onto, limit: opts.limit, changed, ownFiles: filterOwn(own, name)});
  sayIf(opts.say, plan.message);
  const runRec = beginRun(repo, {name, inputs, request: scopeOf(opts.project, opts.tasks, chosen, opts.limit), ceiling: plan.ceiling});
  if (!runRec.started) throw refuse('check-running', 'stop', `the delivery check of ${name} is ${runRec.state} (run ${runRec.id}); it was not replaced.`);
  let snap = null, runState = 'failed', fullText = null;
  try {
    const fixOut = fixOutcome({name, fixSpec, fixPrior: plan.fixPrior, tried: runFixes(repo, {head, fixSpec, fixPrior: plan.fixPrior, testedFixes: plan.testedFixes, opts})});
    if (fixOut.error) { fullText = fixOut.fullText; throw fixOut.error; }
    snap = makeSnap(repo, head, plan);
    const {keys, proofNodes} = collectProofs(chosen, plan.choices, snap, opts), reuse = reuseAttribution({chosen, choices: plan.choices, projectPrior: plan.projectPrior, head});
    const diff = diffFromPlan({all, chosen, changed, entries: ds.evidence});
    const runData = plan.runCheck ? executeProjectCheck(repo, snap, c, plan.picked, runRec.id, opts) : null;
    const projRes = projectResult({project: opts.project, check: c, bad, projectPrior: plan.projectPrior, runData});
    runDeferredProofs(proofNodes, projRes.state, runData?.sets ?? [], snap, opts);
    const built = assembleReport({name, tasks: opts.tasks, chosen, base, head, code, onto, project: opts.project, inputs, keys, fixLines: fixOut.fixLines, ...reportHeader(repo, {name, changed, command: c?.command, checked0, proj: projRes.proj, snapshot: ds}), proofNodes, diff, projRes, reuse, projectPrior: plan.projectPrior});
    fullText = built.text; runState = built.state;
    return {head, base, tasks: opts.tasks, code, onto, state: projRes.state, ran: built.ran, times: projRes.times, reused: reuse.reused, ranAt: reuse.ranAt, runId: reuse.runId, flags: built.flags, proofs: built.proofs, proofResults: built.proofResults, fixLines: fixOut.fixLines, inputs, verdicts: built.verdicts, diagnostics: projRes.diagnostics, project: `- Project check: ${projRes.proj}`, mech: built.mech, text: built.text};
  } finally { closeRun(repo, {name, id: runRec.id, state: runState, output: fullText, inputs, snap}); }
}

// ---- readiness, freshness, and background orchestration
export function checkCurrent(repo, {name, base, dc, kitRoot = DEFAULT_KIT_ROOT}) {
  if (!dc || dc.pending || BLOCKING.has(dc.state)) return false;
  if (dc.inputs) return sameInputs(dc.inputs, checkInputs(repo, {name, base, tasks: dc.tasks ?? null, kitRoot}));
  return dc.head === headOf(repo);
}
const reviewReadinessInCommand = asCommand(reviewReadiness); export {reviewReadinessInCommand as reviewReadiness};
function reviewReadiness(repo, t, {base = null, held = null, limit = 120, project = true, kitRoot = DEFAULT_KIT_ROOT} = {}) {
  const name = t.name, at = base ?? reviewBase(repo, t);
  if (held && checkCurrent(repo, {name, base: at, dc: held, kitRoot})) return {ready: true, state: held.state, dc: held};
  const rec = readRun(repo, name);
  if (!rec) return {ready: false, state: 'none', why: `no mechanical check has been made for this code (govkit deliver-check ${name})`};
  if (BLOCKING.has(rec.state)) return {ready: false, state: rec.state, runId: rec.id, why: `the delivery check of ${name} is ${rec.state} (run ${rec.id})`};
  const head = headOf(repo), tasks = correctedTasks(ledgerEntries(readAt(repo, 'HEAD', planLedger(name)), false)), chosen = planTasks(repo, name, tasks);
  const inputs = checkInputs(repo, {name, base: at, tasks, kitRoot}), current = currentResult(rec, {inputs, request: scopeOf(project, tasks, chosen, limit)});
  if (!current) return {ready: false, state: rec.state, runId: rec.id, why: `the last delivery check of ${name} (run ${rec.id}) is not the completed result for this code (govkit deliver-check ${name})`};
  return {ready: true, state: rec.state, runId: rec.id, dc: adoptedCheck(rec, current, {head, inputs, tasks})};
}
const buildInputs = (repo, {name, base, chosen, code, fixes, kitRoot}) => ({
  version: VERSION, project: projectInputs(repo, {name, base, snapshot: code}).id,
  policyDigest: gatesPolicy(repo, kitRoot).digest, ...(fixes ? {fixes} : {}),
  proofs: Object.fromEntries(chosen.map(t => [t.n, proofInputs(repo, {name, proof: t.proof, snapshot: code}).id])),
});
function checkInputs(repo, {name, base, tasks = null, kitRoot = DEFAULT_KIT_ROOT, snapshot = null}) {
  if (snapshot) return buildInputs(repo, {name, base, chosen: tasksFromPlan(snapshot.plan, tasks), code: snapshot.code, fixes: snapshot.fixSpec.id, kitRoot});
  const code = codeId(repo, name, 'HEAD');
  return buildInputs(repo, {name, base, chosen: planTasks(repo, name, tasks), code, fixes: fixSpecAt(repo, name, 'HEAD', code).id, kitRoot});
}
const currentResult = (rec, opts = {}) => currentResultCore(rec, opts, {keyOf: inputKey, digest: resultDigest});
// A run's published result taken as the check: its timing lines stay in its project line.
function adoptedCheck(rec, current, {head, inputs, tasks = null}) {
  const {text, mech, proofs} = current, said = (/^flags: (.*)$/m.exec(mech)?.[1] ?? '').trim(), flags = !said || said === 'none' ? [] : said.split('; ').map(x => x.trim()).filter(Boolean), checked = CHECKED.exec(mech);
  return {head, base: null, tasks, code: checked?.[1] ?? null, onto: checked?.[2] ?? null, state: current.state, ran: [], times: null, reused: true, ranAt: rec.endedAt ?? head, runId: rec.id, flags, proofs, proofResults: [], fixLines: fixLinesOf(mech), inputs, verdicts: current.verdicts, diagnostics: rec.outputPath ?? null, project: PROJECT_LINE.exec(mech)?.[0] ?? '- Project check: not run', mech, text};
}
function pendingCheck(repo, name, rec, state = rec?.state) {
  const head = headOf(repo), id = rec?.id ?? null;
  const line = `the check is ${state} (run ${id}): no result may be recorded until it ends`;
  return {head, state, runId: id, pending: true, ran: [], times: null, reused: false, ranAt: head, flags: [], proofs: line, proofResults: [], inputs: null, verdicts: {project: state, tasks: {}}, diagnostics: null, project: `- Project check: ${state}`, mech: line, text: `# Mechanical delivery check: plan ${name}\n\n## Proofs run\n\n${line}\n\n## Mechanical check\n\n${line}\n`};
}

// The check of a change's delivery, run here and now. A run that another process holds is reported, never replaced; a
// published result for these very inputs is reused rather than run again.
const initiateCheckInCommand = asCommand(initiateCheck); export {initiateCheckInCommand as initiateCheck};
function initiateCheck(repo, t, {ctx = null, tasks, limit, project = true, fresh = false, held = null, stored = false} = {}) {
  const name = t.name, dir = (() => { try { return draftDir(repo, t, 'open'); } catch { return null; } })();
  const base = reviewBase(repo, t), snap = deliverySnapshot(repo, {name, base, tasks});
  const scope = scopeOf(project, snap.tasks, snap.chosen, limit);
  const cur = recoverRun(repo, {name}), rec = readRun(repo, name);
  if (BLOCKING.has(cur.state)) return {dc: pendingCheck(repo, name, rec ?? {id: cur.id, state: cur.state}, cur.state), running: true, state: cur.state, id: cur.id, output: `the delivery check of ${name} is ${cur.state} (run ${cur.id}); nothing was started or replaced. Run: govkit next ${name} --timed.\n`};
  const current = fresh || !rec ? null : currentResult(rec, {inputs: snap.inputs, request: scope});
  const heldOk = !!(held?.text && current && held.state === current.state && resultDigest(held.text) === rec.digest && sameInputs(held.inputs, snap.inputs));
  const ledgered = [...snap.allEntries].reverse().filter(e => hv(e, 'kind') === 'delivery-review').map(recordedCheck).find(Boolean) ?? null;
  const prior = [current && (heldOk ? held : adoptedCheck(rec, current, {head: snap.head, inputs: snap.inputs})), ledgered].filter(Boolean);
  const dc = deliverCheck(repo, {name, base, tasks: snap.tasks, limit, project, say: ctx?.say ?? null, clock: ctx?.clock ?? Date.now, prior: fresh ? [] : prior, snapshot: snap});
  if (stored && dir) updateStart(dir, c => ({...c, deliverCheck: dc}));
  return {dc, running: false, state: dc.state, output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n')};
}

export function uncommittedFixProofs(repo, name) {
  const fixIds = fixesToProve(standingReviews(ledgerEntries(readAt(repo, worktreeTree(repo), planLedger(name)) ?? '', false)).at(-1));
  return Boolean(fixIds.length && git(repo, ['status', '--porcelain', '--', changeFile(name), planLedger(name)], {soft: true})?.trim());
}
function refuseUncommittedProofs(repo, name) {
  if (uncommittedFixProofs(repo, name)) throw refuse('uncommitted-records', 'retry-safe', `change.md or ledger.md of ${name} has edits that are not committed, and the proofs of its fixes are read from the commit; run: govkit advance ${name}`, NOTHING_WRITTEN);
}
export const deliverCheckCommand = (...a) => inCommand(() => deliverCheckCommandRun(...a));
function deliverCheckCommandRun(ctx, {name, tasks, limit, project = true, fresh = false}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN), stage = stageOf(repo, t);
  if (stage !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  refuseUncommittedProofs(repo, name);
  const st = readStart(draftDir(repo, t, 'open')), stored = st?.action === 'delivery-review' && st.target === t.label;
  const {output, dc, running, state, id} = initiateCheck(repo, t, {ctx, tasks, limit, project, fresh, held: stored ? st.deliverCheck : null, stored});
  return running ? {output, running, state, id} : {output, dc};
}
