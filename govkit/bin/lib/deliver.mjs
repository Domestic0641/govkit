// Mechanical delivery check, worktree proofs, delivered-task freshness, and the check's run record.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtempSync, openSync, closeSync, readFileSync, readSync, rmSync, mkdirSync, chmodSync, writeFileSync, statSync, existsSync, copyFileSync, symlinkSync, readdirSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname, isAbsolute, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {git, inCommand, readsChanged, readAt, codeId, codeTree, commitOf, commonDir, listAt, planAt, worktreeTree} from './git-store.mjs';
import {projectInputs, proofInputs, trustRef} from './verification-inputs.mjs';
import {loadGatesConfig} from './gates-config.mjs';
import {begin as beginRun, finish as finishRun, recover as recoverRun, readRun, keyOf as inputKey, resultDigest} from './verification-run.mjs';
import {withCheckLock, runSets} from './check-lock.mjs';
import {planLedger, changeFile, CHANGE_PREFIX} from './paths.mjs';
import {parsePlan, pathsIn, assignmentOf, pathIn} from './plan.mjs';
import {commandsFor, formatFailureInventory} from './proof-results.mjs';
import {parseLedger, appendEntry} from './records.mjs';
import {findingsOf, idOf} from './finding.mjs';
import {readConfig} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, collapse, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {defaultOrHead} from './inputs.mjs';
import {reviewedPlan, checkReviewedPlan, writtenPlan, trailersWhere} from './plan-state.mjs';
import {readTimes, budgetLines, featureSets} from './test-times.mjs';
import {tail, kept, indent, seconds, how, section, expectedMatches, KNOWN_VERDICTS, CHECKED, PROJECT_LINE, keysOf, proofsByTask, recordedCheck, termsOf, draftEvidenceEntries, draftOutcomes, reuseSentence, mechanicalCheck, mechanicalCheckDocument, sizeLine, flagFor, sameInputs, projectCoverage, correctedTasks, VERSION, scopeOf, currentResult as currentResultCore, pendingSelection, chooseProof, sameReviewBaseArtifact, stateOfVerdicts, taskVerdicts, isManualTask, staleTaskChoice, recheckEntry, BLOCKING} from './deliver-core.mjs';
import {codeSizeOf, reviewLines} from './change-report-core.mjs';
import {readChangeFacts, readTestFiles, readLengthsLine} from './change-report.mjs';
import {deliveryReasons, replacedOrGoneLine} from './reasons-core.mjs';
import {isKitSource} from './install.mjs';
import {removeWorktree} from './integrate.mjs';
export {recordedCheck, passOfEntries, usableSnapshot, changedPaths, fillDelivery, projectCoverage, rewordedRefusal} from './deliver-core.mjs';
const DEFAULT_KIT_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const TIMES_REPORTER = fileURLToPath(new URL('../../examples/test-times.mjs', import.meta.url));
const ARTIFACT_MAX = 1 << 20;
const WORKTREE_PROOF_MAX = 4000;
const gatesPolicy = (repo, kitRoot = DEFAULT_KIT_ROOT) => loadGatesConfig(repo, {kitRoot});
const ceilingOf = expected => expected * 4;
const countLines = s => String(s ?? '').split('\n').length;
const proofKey = proof => createHash('sha256').update(String(proof ?? '').trim()).digest('hex').slice(0, 12);
const defaultTip = repo => commitOf(repo, defaultOrHead(repo)) ?? 'none';
const headOf = repo => commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
const quote = x => `'${String(x).replace(/'/g, `'\\''`)}'`;
// The plan's numbered tasks at HEAD (those in `tasks` when it is given); the ledger's entries (its evidence only, with `evidence`), [] when unreadable.
const planTasks = (repo, name, tasks = null) => parsePlan(planAt(repo, 'HEAD', name) ?? '').tasks.filter(t => t.n !== null && (!tasks || tasks.includes(t.n)));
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
function readAtMost(file, max) {
  const size = statSync(file).size;
  if (size <= max) return {text: readFileSync(file, 'utf8'), truncated: false, size};
  const fd = openSync(file, 'r'), buf = Buffer.alloc(max);
  try { readSync(fd, buf, 0, max, 0); } finally { closeSync(fd); }
  return {text: buf.toString('utf8'), truncated: true, size};
}
function readEnd(file, max = 65536) {
  const size = statSync(file).size, from = Math.max(0, size - max), fd = openSync(file, 'r'), buf = Buffer.alloc(size - from);
  try { readSync(fd, buf, 0, buf.length, from); } finally { closeSync(fd); }
  return buf.toString('utf8');
}
function run(cmd, args, cwd, expected, ceiling, env = null, clock = Date.now, spawn = spawnSync, expectedExit = null) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-run-')), out = join(dir, 'out'), fd = openSync(out, 'w'), t0 = clock();
  try {
    readsChanged();
    const r = spawn(cmd, args, {cwd, timeout: ceiling * 1000, killSignal: 'SIGKILL', stdio: ['ignore', fd, fd], ...(env ? {env: {...process.env, ...env}} : {})});
    readsChanged(); closeSync(fd);
    const timedOut = r.error?.code === 'ETIMEDOUT', kept0 = readAtMost(out, ARTIFACT_MAX);
    const text = kept0.text + (r.error && !timedOut ? `\n${r.error.message}` : ''), shown = kept0.truncated ? readEnd(out) : text, took = seconds(clock() - t0);
    const goodExit = expectedExit === null ? r.status === 0 : r.status === expectedExit;
    return {code: r.status, signal: r.signal, timedOut, seconds: took, long: !timedOut && took > expected, text, truncated: kept0.truncated, bytes: kept0.size, tail: goodExit && !timedOut ? tail(shown) : kept(shown, timedOut)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
// A proof command's verdict: it passes only on its expected exit (0 unless the Proof line states one) and stated output.
const verdictOf = (r, spec) => r.timedOut ? 'timed out' : (spec.exit == null ? r.code === 0 : r.code === spec.exit) && (spec.expected === null || expectedMatches(r.text, spec.expected)) ? 'passed' : 'failed';
function withTimesReporter(command) {
  const c = String(command ?? '');
  if (!/^node --test(?:\s|$)/.test(c) || /--test-reporter|&&|\|\||[;|`<>]|\$\(|[\r\n]/.test(c)) return c;
  return c.replace(/^node --test/, `node --test --test-reporter=tap --test-reporter-destination=stdout --test-reporter=${quote(TIMES_REPORTER)} --test-reporter-destination=stdout`);
}
export function worktreeProof(repo, {name = null, proof, verify = null, assignment = null, cwd = repo, limit = 120, clock = Date.now, spawn = spawnSync} = {}) {
  const mode = verify ?? assignment?.verify ?? null;
  const line = typeof proof === 'string' && proof.trim() ? proof : assignment ? `\`${String(assignment.proof?.command ?? '').trim()}\`` : `\`${String(proof?.command ?? '').trim()}\``;
  const inputs = proofInputs(repo, {name, proof: line}), max = WORKTREE_PROOF_MAX;
  if (mode === 'observation') return {ok: true, verdict: 'observation', boundedOutput: '', command: null, inputs};
  const specs = commandsFor(line).filter(s => s.command);
  if (!specs.length && mode === 'structural') return {ok: true, verdict: 'structural', boundedOutput: '', command: null, inputs};
  if (!specs.length) return {ok: false, verdict: 'failed', boundedOutput: 'the task pins no proof command, so its work cannot be verified', command: null, inputs};
  const bound = s => { const t = String(s ?? '').replace(/\s+$/, ''); return t.length > max ? `${t.slice(0, max)}\n… (cut after ${max} characters)` : t; };
  let ok = true, verdict = 'passed', command = null, times = null; const out = [];
  const tdir = mkdtempSync(join(tmpdir(), 'govkit-proof-times-')), files = {};
  try {
    for (const [i, spec] of specs.entries()) {
      const tfile = join(tdir, `times-${i}.json`);
      const r = run('sh', ['-c', withTimesReporter(spec.command)], cwd, limit, ceilingOf(limit), {GOVKIT_TEST_TIMES: tfile}, clock, spawn, spec.exit ?? null), v = verdictOf(r, spec);
      try { Object.assign(files, readTimes(readFileSync(tfile, 'utf8'), cwd)?.files ?? {}); } catch { /* none */ }
      command ??= spec.command;
      if (v !== 'passed') { ok = false; verdict = v; }
      const failure = formatFailureInventory(r.text, {exit: r.code, root: repo, truncated: r.truncated || r.timedOut});
      out.push(v === 'passed' ? r.tail : [`\`${spec.command}\` ${r.timedOut ? `hang: stopped at ${ceilingOf(limit)} s` : `exit ${r.code}`}`, failure].filter(Boolean).join('\n'));
    }
    if (Object.keys(files).length) times = {total: null, files};
  } finally { rmSync(tdir, {recursive: true, force: true}); }
  return {ok, verdict, boundedOutput: bound(out.join('\n\n')), command, inputs, times};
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
    out.push({n, e, cur, same: termsOf(then) === termsOf(cur), stands});
  }
  return out;
}
export const deliveredTasks = (repo, name, now = {}) => new Map(doneTasks(repo, name, now).filter(x => x.same && x.stands()).map(x => [x.n, x.e.number]));
// The delivered tasks since reworded, or manual tasks whose code moved: keep is false only when both words and code changed.
export const rewordedTasks = (repo, name) => { const drafted = draftOutcomes(draftEvidence(repo, name)).latest; return new Map(doneTasks(repo, name).filter(x => !drafted.has(x.n) && (!x.same || (!x.stands() && isManualTask(x.cur)))).map(x => [x.n, {entry: x.e, keep: x.same || x.stands()}])); };
// Re-runs committed command proofs for unchanged finished tasks whose code moved, inside a clean snapshot of HEAD.
export function proveStaleTasks(repo, name, {dryRun = false, stamp = {}, limit = 120, clock = Date.now, runProof = worktreeProof} = {}) {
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
export function refreshStaleProofs(repo, name, {plan = null, tree = 'HEAD', extra = [], limit = 120, clock = Date.now, runProof = worktreeProof} = {}) {
  let tasks = []; try { tasks = parsePlan(plan ?? planAt(repo, tree, name) ?? '').tasks.filter(t => t.n !== null); } catch { /* none */ }
  const done = deliveredTasks(repo, name, {plan: plan ?? undefined, tree}), drafted = draftOutcomes(extra), code = codeId(repo, name, tree);
  const commits = ledgerCommits(repo, name);
  for (const task of tasks) {
    const isCommitted = done.has(task.n);
    if (!isCommitted && !drafted.done.has(task.n)) continue;
    const a = assignmentOf(task, {actions: task.actions}), verify = a.verify ?? 'command';
    if (verify === 'observation' || verify === 'structural') continue;
    if (isCommitted) {
      const at = commitOfEntry(repo, name, commits, done.get(task.n));
      if (at && codeId(repo, name, at) === code) continue;
    }
    const proofLine = String(task.proof ?? '').trim() || (a.proof?.command ? `\`${String(a.proof.command).trim()}\`` : '');
    const r = runProof(repo, {name, proof: proofLine, assignment: a, verify, limit, clock});
    if (r?.ok === true) continue;
    const verdict = r?.verdict ?? 'unknown';
    return {ok: false, failedTask: task.n, verdict, finding: `stale proof refresh failed for task ${task.n}: ${verdict}`, output: r?.boundedOutput ?? ''};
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
// A temporary worktree of `ref` on no branch, made without the project's checkout hooks; `dropSnapshot` removes it. Installed packages
// are linked one by one in a real folder, since a link named node_modules is not ignored by the rule `node_modules/`.
function snapshotAt(repo, ref = 'HEAD') {
  const dir = join(realpathSync(mkdtempSync(join(tmpdir(), 'govkit-snapshot-'))), 'tree'), into = join(dir, 'node_modules');
  try {
    git(repo, ['-c', 'core.hooksPath=/dev/null', 'worktree', 'add', '--detach', dir, ref]);
    const nm = [resolve(repo, 'node_modules'), ...(commonDir(repo) ? [resolve(commonDir(repo), '..', 'node_modules')] : [])].find(p => existsSync(p));
    if (nm && !existsSync(into)) try { mkdirSync(into); for (const x of readdirSync(nm)) symlinkSync(join(nm, x), join(into, x)); } catch { /* ok */ }
    return dir;
  } catch (e) { dropSnapshot(repo, dir); throw e; }
}
const dropSnapshot = (repo, dir) => removeWorktree(repo, dir, dirname(dir));

// The size budget's line: govkit/bin/'s .mjs lines at the merge base and at head, counted only when the change touches it.
function codeSizeLine(repo, name, {from, head, changed, summary}) {
  if (!changed.some(f => f.startsWith('govkit/bin/'))) return '';
  const lines = ref => listAt(repo, ref, 'govkit/bin').filter(f => f.endsWith('.mjs')).reduce((n, f) => n + countLines(readAt(repo, ref, f)), 0);
  return sizeLine({base: lines(from), head: lines(head), max: gatesPolicy(repo).config.max_bin_lines, summary});
}
const evidenceAt = (repo, name, ref, worktree) => [...ledgerEntries(readAt(repo, ref, planLedger(name)) ?? ''), ...(worktree ? draftEvidence(repo, name) : [])];
const startOf = (repo, commit, base) => git(repo, ['merge-base', defaultOrHead(repo), commit], {soft: true})?.trim() || base;
// What refuses delivery before a run begins (the commit) or at the end of execute (`worktree`: the files as they stand).
function deliveryCheckData(repo, {name, base, command = [], kitRoot = DEFAULT_KIT_ROOT, clock = Date.now, worktree = false}) {
  const commit = headOf(repo), head = worktree ? worktreeTree(repo) : commit, text = readAt(repo, head, changeFile(name)) ?? planAt(repo, commit, name);
  if (!text) return {reasons: [], facts: null, reviewLine: ''};
  const plan = parsePlan(text), facts = readChangeFacts(repo, {from: startOf(repo, commit, base), head, name, command, plan: codeSizeOf(plan.meaning['Executive summary'])});
  const testFiles = readTestFiles(repo, head), today = new Date(clock()).toISOString().slice(0, 10), evidence = evidenceAt(repo, name, head, worktree);
  const reasons = deliveryReasons({plan, planText: text, facts, testFiles, today, changeName: name, gatesConfig: gatesPolicy(repo, kitRoot).config, kitSource: isKitSource(repo), evidence});
  return {reasons, facts, reviewLine: replacedOrGoneLine({plan, facts, testFiles, evidence})};
}
export const deliveryProblemsFor = (repo, opts) => deliveryCheckData(repo, opts).reasons;
// ---- deliverCheck
export function deliverCheck(repo, {name, base, tasks = null, limit = 120, project = true, prior = [], say = null, clock = Date.now, spawn = spawnSync}) {
  const ran = [], all = planTasks(repo, name), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const head = headOf(repo), code = codeId(repo, name, head), onto = defaultTip(repo), flags = [];
  let c = null, bad = null;
  if (project) try { c = readConfig(repo, trustRef(repo)).check; } catch (e) { bad = firstLine(e); }
  const checked0 = deliveryCheckData(repo, {name, base, command: c?.command});
  if (checked0.reasons.length) throw refuse('delivery-reasons', 'retry-safe', checked0.reasons.join('\n'), NOTHING_WRITTEN);
  const inputs = checkInputs(repo, {name, base, tasks, snapshot: code}), scope = scopeOf(project, tasks, chosen, limit);
  const structured = prior.filter(p => p?.inputs && p?.verdicts);
  const projectPrior = project && !bad ? structured.find(p => p.inputs.project === inputs.project && (p.inputs.policyDigest ?? null) === (inputs.policyDigest ?? null) && ['passed', 'failed'].includes(p.verdicts.project)) ?? null : null;
  const taskCommands = t => t.verify === 'observation' ? [] : commandsFor(t.proof);
  const proofPrior = t => taskCommands(t).length ? structured.find(p => p.inputs.proofs?.[t.n] === inputs.proofs[t.n] && (p.inputs.policyDigest ?? null) === (inputs.policyDigest ?? null) && KNOWN_VERDICTS.has(p.verdicts.tasks?.[t.n])) ?? null : null;
  const projectState = !project || bad ? 'unavailable' : !c ? 'none' : projectPrior ? (projectCoverage(projectPrior, {version: VERSION, id: inputs.project, code, onto, policyDigest: inputs.policyDigest}) ? 'passed' : 'failed') : 'pending';
  const choices = new Map(chosen.map(t => [t.n, chooseProof({commands: taskCommands(t), prior: proofPrior(t), checkCommand: c?.command ?? null, projectState})]));
  const toRun = chosen.reduce((n, t) => n + (choices.get(t.n).kind === 'commands' ? choices.get(t.n).commands.filter(x => x.action !== 'covered').length : 0), 0);
  const runCheck = !projectPrior && project && c;
  const own = ownFiles(repo, head), changed = git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, base), codeTree(repo, head)]).split('\0').filter(f => f && !f.startsWith(`plans/${name}/`) && (!own || own.has(f)));
  // Feature sets follow all of the change's own files, also those written before a later plan review.
  const picked = runCheck && c.feature ? featureSets(own ? [...own].filter(f => !f.startsWith(`plans/${name}/`)) : changed, c.feature.sets) : null, nSets = picked?.run.length ?? 0;
  const expected = toRun * limit + (runCheck ? c.timeout : 0) + nSets * (c?.feature?.timeout ?? 0), ceiling = toRun * ceilingOf(limit) + (runCheck ? c.ceiling : 0) + nSets * (c?.feature?.ceiling ?? 0);
  if (say && (toRun || runCheck)) say(`running ${[toRun && `${toRun} proof${toRun === 1 ? '' : 's'}`, runCheck && "the project's check", nSets && `${nSets} feature set${nSets === 1 ? '' : 's'}`].filter(Boolean).join(' and ')}: ${expected} s expected, stopped at ${ceiling} s at most`);
  const runRec = beginRun(repo, {name, inputs, request: scope, ceiling});
  if (!runRec.started) throw refuse('check-running', 'stop', `the delivery check of ${name} is ${runRec.state} (run ${runRec.id}); it was not replaced.`);
  let snap = toRun || runCheck ? snapshotAt(repo, head) : null, runState = 'failed', fullText = null;
  try {
    const keys = [], reusedTasks = [], proofNodes = []; let from = null;
    const addReused = n => { if (!reusedTasks.includes(n)) reusedTasks.push(n); };
    const runProofSpec = (t, spec) => {
      const r = run('sh', ['-c', spec.command], snap, limit, ceilingOf(limit), null, clock, spawn, spec.exit ?? null), verdict = verdictOf(r, spec), long = verdict === 'passed' && r.seconds > limit;
      const note = [spec.exit != null ? ` · expected exit ${spec.exit}` : '', spec.expected !== null ? ` · expected \`${spec.expected}\`` : ''].join('');
      if (long) ran.push({what: `proof \`${spec.command}\` of task ${t.n}`, seconds: r.seconds, expected: limit});
      if (verdict !== 'passed') flags.push(`proof ${verdict === 'timed out' ? 'timed out' : 'failed'}, task ${t.n}`);
      const output = verdict === 'passed' ? r.tail : formatFailureInventory(r.text, {exit: r.code, root: snap, truncated: r.truncated || r.timedOut});
      return {text: `- task ${t.n} · \`${spec.command}\` · ${long ? `passed · ${r.seconds} s (expected ${limit} s)` : `${how(r, ceilingOf(limit))} · ${r.seconds} s`}${note}\n${indent(output || '(no output)')}`, results: [{task: t.n, kind: 'command', command: spec.command, exit: r.code, expected: spec.expected, expectedExit: spec.exit ?? null, verdict, seconds: r.seconds}]};
    };
    const coveredProof = (t, spec) => ({text: `- task ${t.n} · \`${spec.command}\` · passed · covered by the project's check`, results: [{task: t.n, kind: 'command', command: spec.command, exit: 0, expected: spec.expected, expectedExit: spec.exit ?? null, verdict: 'passed'}]});
    for (const t of chosen) {
      const choice = choices.get(t.n), p = choice.kind === 'reuse' ? choice.prior : null;
      keys.push(`task ${t.n} ${proofKey(t.proof)}`);
      if (p) {
        const v = p.verdicts.tasks[t.n], typed = (p.proofResults ?? []).filter(x => Number(x.task) === t.n);
        flagFor(t.n, v, flags);
        proofNodes.push({text: proofsByTask(p.proofs, keysOf(p.mech)).get(t.n)?.text ?? `- task ${t.n} · ${v}`, results: typed.length ? typed.map(x => ({...x, task: t.n})) : [{task: t.n, kind: 'command', command: null, exit: null, expected: null, expectedExit: null, verdict: v}]});
        addReused(t.n); from ??= p; continue;
      }
      if (choice.kind === 'observation') { flags.push(`proof is an observation only, task ${t.n}`); proofNodes.push({text: `- task ${t.n} · observation: not run by the command · Proof: ${collapse(t.proof)}`, results: [{task: t.n, kind: 'observation', command: null, exit: null, expected: null, expectedExit: null, verdict: 'observation'}]}); continue; }
      for (const {spec, action} of choice.commands) {
        if (action === 'run') proofNodes.push(runProofSpec(t, spec));
        else if (action === 'covered') { addReused(t.n); proofNodes.push(coveredProof(t, spec)); }
        else proofNodes.push({task: t, spec, deferred: true});
      }
    }
    if (projectPrior) from ??= projectPrior;
    const named = all.flatMap(t => t.fresh ? assignmentOf(t, {actions: t.actions}).write : t.steps.map(s => s.file).filter(Boolean));
    const unplanned = changed.filter(f => !pathIn(f, named)), untouched = [...new Set(chosen.flatMap(t => t.steps.map(s => s.file).filter(f => f && !changed.includes(f))))];
    if (unplanned.length) flags.push(`unplanned file (${unplanned.length})`);
    const es = ledgerEntries(readAt(repo, 'HEAD', planLedger(name)));
    const latest = chosen.map(t => es.findLast(e => Number(hv(e, 'task')) === t.n)).filter(Boolean);
    const differs = latest.filter(e => !/^no\.?$/i.test(section(e, 'Differs from the task'))).map(e => `task ${hv(e, 'task')} (entry ${e.number}): ${collapse(section(e, 'Differs from the task')) || 'not said'}`);
    for (const e of latest) if (differs.some(d => d.startsWith(`task ${hv(e, 'task')} `))) flags.push(`differs from the task, task ${hv(e, 'task')}`);
    const found = latest.flatMap(e => findingsOf(e.raw, e.number)).filter(f => f.status === 'open' || f.status === 'note').map(f => `${idOf(f)} ${f.line.replace(/^- /, '')}`);
    let proj = 'not run (--no-project-check)', state = 'not run', times = null, diagnostics = null, projectRan = false;
    if (bad) { proj = `not run: ${bad}`; flags.push('project check not run: govkit.yaml is malformed'); }
    else if (projectPrior) { times = projectPrior.times ?? null; proj = String(projectPrior.project ?? '').replace(/^- Project check: /, ''); state = projectPrior.verdicts.project; diagnostics = projectPrior.diagnostics ?? null; flagFor('project', state, flags); }
    else if (project && !c) { proj = 'none declared'; state = 'none declared'; }
    else if (project) {
      const tdir = mkdtempSync(join(tmpdir(), 'govkit-times-')), tfile = join(tdir, 'times.json');
      let r, got = null, sets = [];
      const passes = x => !x.timedOut && x.code === 0;
      try {
        r = withCheckLock(repo, c.exclusive, say, () => {
          const main = run(c.command[0], c.command.slice(1), snap, c.timeout, c.ceiling, {GOVKIT_TEST_TIMES: tfile}, clock, spawn);
          if (passes(main) && picked) sets = runSets(c.feature, picked.run, ([cmd, ...args]) => { const x = run(cmd, args, snap, c.feature.timeout, c.feature.ceiling, null, clock, spawn); return {...x, ok: passes(x)}; });
          return main;
        });
        try { got = readTimes(readFileSync(tfile, 'utf8'), snap ?? repo); } catch { /* none */ }
      } finally { rmSync(tdir, {recursive: true, force: true}); }
      const failedSet = sets.find(x => !x.r.ok)?.r ?? null, ran1 = failedSet ?? r, ok = passes(ran1);
      const failure = x => `\n${indent(formatFailureInventory(x.text, {exit: x.code, root: snap, truncated: x.truncated || x.timedOut}))}`;
      diagnostics = saveDiagnostics(ran1, repo, runRec.id);
      times = {total: r.seconds, files: got?.files ?? {}, ...(got?.slowest ? {slowest: got.slowest} : {})}; projectRan = true;
      proj = `\`${c.command.join(' ')}\` ${passes(r) ? 'passed' : `failed (${how(r, c.ceiling)})`} · ${r.seconds} s${r.long ? ` (expected ${c.timeout} s)` : ''}${passes(r) ? '' : failure(r)}`;
      const under = passes(r) ? [...(picked ? [`Feature sets: ${picked.why}`] : []), ...sets.map(x => `Feature set \`${x.command}\` ${x.r.ok ? 'passed' : `failed (${how(x.r, c.feature.ceiling)})`} · ${x.r.seconds} s${x.r.ok ? '' : failure(x.r)}`), ...budgetLines({total: times.total, budget: c.timeout, times})] : [];
      under.push(...reviewLines([r.text, ...sets.map(x => x.r.text)], {logPath: diagnostics?.path}));
      proj += under.map(l => `\n    ${l}`).join('');
      state = ok ? 'passed' : ran1.timedOut ? 'timed out' : 'failed';
      if (!ok) flags.push(`project check ${ran1.timedOut ? 'timed out' : 'failed'}`);
    }
    for (const node of proofNodes) if (node.deferred) { const made = state === 'passed' ? coveredProof(node.task, node.spec) : runProofSpec(node.task, node.spec); node.text = made.text; node.results = made.results; delete node.deferred; }
    const proofs = proofNodes.map(n => n.text), proofResults = proofNodes.flatMap(n => n.results);
    const verdicts = {project: state, tasks: taskVerdicts(proofResults)}, proofsText = proofs.length ? proofs.join('\n') : 'no task checked';
    const did = [reusedTasks.length && `the proofs of ${reusedTasks.length === 1 ? 'task' : 'tasks'} ${reusedTasks.join(', ')}`, projectPrior && "the project's check"].filter(Boolean).join(' and ');
    const reuse = from ? reuseSentence({since: from.ranAt ?? from.head, notRun: did}) : null;
    const start = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim() || base, plan = parsePlan(planAt(repo, head, name) ?? ''), summary = plan.meaning['Executive summary'];
    const facts = checked0.facts ?? readChangeFacts(repo, {from: start, head, name, command: c?.command, plan: codeSizeOf(summary)});
    const report = [...facts.lines, ...(checked0.reviewLine ? [checked0.reviewLine] : []), ...readLengthsLine(repo, head, plan)];
    const mech = mechanicalCheck({report, codeSize: codeSizeLine(repo, name, {from: start, head, changed, summary}), reuse, unplanned, untouched, differs, found, project: proj, ran, keys, inputs, chosen, verdicts, state, code, onto, flags});
    const text = fullText = mechanicalCheckDocument({name, tasks, chosen, base, head, reuse, proofs: proofsText, mech});
    runState = stateOfVerdicts(verdicts, project);
    return {head, base, tasks, code, onto, state, ran, times, reused: !!from, ranAt: from ? from.ranAt ?? from.head : head, runId: from?.runId ?? null, flags: [...new Set(flags)], proofs: proofsText, proofResults, inputs, verdicts, diagnostics, project: `- Project check: ${proj}`, mech, text};
  } finally {
    if (snap) dropSnapshot(repo, snap);
    try { finishRun(repo, {name, id: runRec.id, state: runState, output: fullText ?? `${runState}: ${name}`, inputs}); } catch { /* ok */ }
  }
}

// ---- readiness, freshness, and background orchestration
export function checkCurrent(repo, {name, base, dc, kitRoot = DEFAULT_KIT_ROOT}) {
  if (!dc || dc.pending || BLOCKING.has(dc.state)) return false;
  if (dc.inputs) return sameInputs(dc.inputs, checkInputs(repo, {name, base, tasks: dc.tasks ?? null, kitRoot}));
  return dc.head === headOf(repo);
}
export function reviewReadiness(repo, t, {base = null, held = null, limit = 120, project = true, kitRoot = DEFAULT_KIT_ROOT} = {}) {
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
function checkInputs(repo, {name, base, tasks = null, kitRoot = DEFAULT_KIT_ROOT, snapshot = null}) {
  const chosen = planTasks(repo, name, tasks), code = snapshot ?? codeId(repo, name, 'HEAD');
  return {version: VERSION, project: projectInputs(repo, {name, base, snapshot: code}).id, policyDigest: gatesPolicy(repo, kitRoot).digest, proofs: Object.fromEntries(chosen.map(t => [t.n, proofInputs(repo, {name, proof: t.proof, snapshot: code}).id]))};
}
export const currentResult = (rec, opts = {}) => currentResultCore(rec, opts, {keyOf: inputKey, digest: resultDigest});
// A run's published result taken as the check: its timing lines stay in its project line.
function adoptedCheck(rec, current, {head, inputs, tasks = null}) {
  const {text, mech, proofs} = current, said = (/^flags: (.*)$/m.exec(mech)?.[1] ?? '').trim(), flags = !said || said === 'none' ? [] : said.split('; ').map(x => x.trim()).filter(Boolean), checked = CHECKED.exec(mech);
  return {head, base: null, tasks, code: checked?.[1] ?? null, onto: checked?.[2] ?? null, state: current.state, ran: [], times: null, reused: true, ranAt: rec.endedAt ?? head, runId: rec.id, flags, proofs, proofResults: [], inputs, verdicts: current.verdicts, diagnostics: rec.outputPath ?? null, project: PROJECT_LINE.exec(mech)?.[0] ?? '- Project check: not run', mech, text};
}
function pendingCheck(repo, name, rec, state = rec?.state) {
  const head = headOf(repo), id = rec?.id ?? null;
  const line = `the check is ${state} (run ${id}): no result may be recorded until it ends`;
  return {head, state, runId: id, pending: true, ran: [], times: null, reused: false, ranAt: head, flags: [], proofs: line, proofResults: [], inputs: null, verdicts: {project: state, tasks: {}}, diagnostics: null, project: `- Project check: ${state}`, mech: line, text: `# Mechanical delivery check: plan ${name}\n\n## Proofs run\n\n${line}\n\n## Mechanical check\n\n${line}\n`};
}

// The check of a change's delivery, run here and now. A run that another process holds is reported, never replaced; a
// published result for these very inputs is reused rather than run again.
export function initiateCheck(repo, t, {ctx = null, tasks, limit, project = true, fresh = false, held = null, stored = false} = {}) {
  const name = t.name, dir = (() => { try { return draftDir(repo, t, 'open'); } catch { return null; } })();
  const chosen = planTasks(repo, name, tasks);
  const base = reviewBase(repo, t), inputs = checkInputs(repo, {name, base, tasks}), scope = scopeOf(project, tasks, chosen, limit);
  const cur = recoverRun(repo, {name}), rec = readRun(repo, name);
  if (BLOCKING.has(cur.state)) return {dc: pendingCheck(repo, name, rec ?? {id: cur.id, state: cur.state}, cur.state), running: true, state: cur.state, id: cur.id, output: `the delivery check of ${name} is ${cur.state} (run ${cur.id}); nothing was started or replaced. Run: govkit next ${name} --timed.\n`};
  const current = fresh || !rec ? null : currentResult(rec, {inputs, request: scope}), head = headOf(repo);
  const heldOk = !!(held?.text && current && held.state === current.state && resultDigest(held.text) === rec.digest && sameInputs(held.inputs, inputs));
  const es = ledgerEntries(readAt(repo, 'HEAD', planLedger(name)), false);
  const ledgered = [...es].reverse().filter(e => hv(e, 'kind') === 'delivery-review').map(recordedCheck).find(Boolean) ?? null;
  const prior = [current && (heldOk ? held : adoptedCheck(rec, current, {head, inputs})), ledgered].filter(Boolean);
  const dc = deliverCheck(repo, {name, base, tasks: tasks === undefined ? correctedTasks(es) : tasks, limit, project, say: ctx?.say ?? null, clock: ctx?.clock ?? Date.now, prior: fresh ? [] : prior});
  if (stored && dir) updateStart(dir, c => ({...c, deliverCheck: dc}));
  return {dc, running: false, state: dc.state, output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n')};
}

export const deliverCheckCommand = (...a) => inCommand(() => deliverCheckCommandRun(...a));
function deliverCheckCommandRun(ctx, {name, tasks, limit, project = true, fresh = false}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN), stage = stageOf(repo, t);
  if (stage !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const st = readStart(draftDir(repo, t, 'open')), stored = st?.action === 'delivery-review' && st.target === t.label;
  const {output, dc, running, state, id} = initiateCheck(repo, t, {ctx, tasks, limit, project, fresh, held: stored ? st.deliverCheck : null, stored});
  return running ? {output, running, state, id} : {output, dc};
}
