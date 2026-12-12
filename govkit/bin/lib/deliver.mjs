// The mechanical delivery check (`govkit deliver-check <plan>`): what a program can measure of a delivery, so that the review judges the rest.
// It runs each task's Proof command in the change's worktree, compares the changed files with the files the tasks name, lists the evidence
// that differs from the task or holds a finding, gives the size, runs the project's declared check, and ends with one `flags:` line.
// The proofs and the project's check run once for the code as it stands: the check records an id of the code (`codeId`: the tree without
// the plan's own folder), and a later check on the same code reuses what was recorded: the project's check as a whole, and each task's proofs
// while that task's Proof line is the same text (a changed Proof line runs its own proofs again, alone). `needsFresh` decides from the check, the evidence
// and the size whether the delivery review is made by a fresh reviewer (govkit/rules/ratings.md).
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdtempSync, openSync, closeSync, readFileSync, readSync, rmSync, mkdirSync, chmodSync, writeFileSync, statSync, readdirSync} from 'node:fs';
import {tmpdir, homedir} from 'node:os';
import {basename, join} from 'node:path';
import {git, inCommand, readsChanged, readAt, codeId, codeTree, commitOf} from './git-store.mjs';
import {planFile, planLedger} from './paths.mjs';
import {parsePlan, pathsIn, follows} from './plan.mjs';
import {commandsOf, commandsFor, inventoryFailures} from './proof-results.mjs';
import {parseLedger} from './records.mjs';
import {findingsOf, idOf} from './finding.mjs';
import {readConfig, parseConfig, CONFIG_FILE} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, collapse, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {defaultOrHead} from './inputs.mjs';
import {reviewedPlan, checkReviewedPlan} from './action.mjs';
// The commit the delivery check and the count of changed lines both start from: the passed plan review, or on the simple path the `plan written` commit.
export const reviewBase = (repo, t) => reviewedPlan(repo, t).commit;
import {withCheckLock} from './check-lock.mjs';
import {followUpsOf, commitFollowUp, checkTarget} from './follow-up.mjs';
import {readTimes, timesPath, sumTests, figureOf, perFileApplies, filesOver, checkLines, unsettled, slowLine, recommendMove, moveLine, moveSummary, moveOffered, fileOffered, oldSummary, levelOf} from './test-times.mjs';

export const FRESH_OVER_LINES = 400;

const tail = (s, n = 15) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');
// What a failing run keeps: every `not ok` line with the first lines of its failure (within a size cap), then the last lines; a run stopped says its output is cut.
const FAILS = {lines: 40, chars: 4000};
function kept(text, stopped) {
  const L = String(text ?? '').replace(/\s+$/, '').split('\n'), last = tail(text), from = L.length - last.split('\n').length, out = []; let size = 0;
  L.forEach((l, i) => {
    if (i >= from || !/^\s*(not ok|✖)\b/.test(l)) return;
    for (const x of [l, ...L.slice(i + 1, i + 4).filter(y => /^\s+\S/.test(y) && !/^\s*(not ok|✖)\b/.test(y))]) {
      if (out.length >= FAILS.lines || size + x.length > FAILS.chars) return;
      out.push(x); size += x.length + 1;
    }
  });
  return [...(out.length ? [...out, '…'] : []), ...(last ? [last] : []), ...(stopped ? ['(output cut where the run was stopped)'] : [])].join('\n');
}
const indent = s => String(s).split('\n').map(l => `    ${l}`).join('\n');
const ceilingOf = expected => expected * 4;
const seconds = ms => Math.round(ms / 100) / 10;

// Runs a command in `cwd`, stopped at `ceiling` seconds (a Node timer); its output goes to a file, so a child left behind holds no pipe. `long`: it passed, after more than `expected` seconds.
// `clock` gives the time in ms (a test passes a fake one).
const ARTIFACT_MAX = 1 << 20;   // the most of a run's output kept for retrieval (the display stays bounded on its own)
// The first `max` bytes of a file, and whether there were more: a big run's output is kept whole for retrieval only up
// to that bound, and lost detail is marked, never assumed.
function readAtMost(file, max) {
  const size = statSync(file).size;
  if (size <= max) return {text: readFileSync(file, 'utf8'), truncated: false, size};
  const fd = openSync(file, 'r'), buf = Buffer.alloc(max);
  try { readSync(fd, buf, 0, max, 0); } finally { closeSync(fd); }
  return {text: buf.toString('utf8'), truncated: true, size};
}
// The end of a file: what a bounded display shows when the kept text was cut.
function readEnd(file, max = 65536) {
  const size = statSync(file).size, from = Math.max(0, size - max), fd = openSync(file, 'r'), buf = Buffer.alloc(size - from);
  try { readSync(fd, buf, 0, buf.length, from); } finally { closeSync(fd); }
  return buf.toString('utf8');
}
function run(cmd, args, cwd, expected, ceiling, env = null, clock = Date.now) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-run-')), out = join(dir, 'out'), fd = openSync(out, 'w'), t0 = clock();
  try {
    readsChanged();
    const r = spawnSync(cmd, args, {cwd, timeout: ceiling * 1000, killSignal: 'SIGKILL', stdio: ['ignore', fd, fd], ...(env ? {env: {...process.env, ...env}} : {})});
    readsChanged();
    closeSync(fd);
    const timedOut = r.error?.code === 'ETIMEDOUT', kept0 = readAtMost(out, ARTIFACT_MAX);
    const text = kept0.text + (r.error && !timedOut ? `\n${r.error.message}` : '');
    const shown = kept0.truncated ? readEnd(out) : text, took = seconds(clock() - t0);
    return {code: r.status, signal: r.signal, timedOut, seconds: took, long: !timedOut && r.status === 0 && took > expected,
      text, truncated: kept0.truncated, bytes: kept0.size, tail: r.status === 0 && !timedOut ? tail(shown) : kept(shown, timedOut)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
const how = (r, ceiling) => r.timedOut ? `hang: stopped at ${ceiling} s` : r.signal ? `killed by ${r.signal}` : r.code === null ? 'did not run' : `exit ${r.code}`;

// What a Proof line runs (`commandsFor`) and what it merely quotes (`commandsOf`): govkit/bin/lib/proof-results.mjs.
export {commandsOf};
const pathsOf = (s, slash) => String(s ?? '').split('\n').flatMap(l => pathsIn(l, slash));
const section = (e, title) => new RegExp(`^## ${title}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body)?.[1].trim() ?? '';
const list = a => a.length ? a.join(', ') : 'none';

// What a check records of the code it ran on (`- Checked on: …`), so that a later check or the completion can read it: an id of the code, the default
// branch's commit it stood on, and what the project's check did.
const CHECKED = /^- Checked on: code ([0-9a-f]{40,64}) · default branch (\S+) · project check (.+)$/m;
const PROJECT_LINE = /^- Project check: .*(?:\n {4}.*)*/m;
// The lines the test times add under the project check line (they are made again from the times, never carried).
const TIME_LINE = /^ {4}(Time: |Test files over )/;
// A task's Proof line is told from a changed one by a short hash of its text; the check lists them (`- Proof lines: task 1 <hash>; …`).
const proofKey = proof => createHash('sha1').update(String(proof ?? '').trim()).digest('hex').slice(0, 12);
const keysOf = mech => new Map([...(/^- Proof lines: (.*)$/m.exec(mech ?? '')?.[1] ?? '').matchAll(/task (\d+) ([0-9a-f]{12})/g)].map(m => [Number(m[1]), m[2]]));
// A recorded "Proofs run" text, by task: {key, text, flags, results}, where each result is typed from what the line
// states (`exit <n>`, `passed`, `hang: stopped at …`, or `observation:`) — never from the shape of its last lines. A
// line that states no exit is `unknown` and gives a flag, so legacy or damaged text cannot pass for a verified result.
function proofsByTask(text, keys) {
  const by = new Map();
  for (const chunk of String(text ?? '').split(/\n(?=- task \d+ · )/)) {
    const m = /^- task (\d+) · (.*)/.exec(chunk);
    if (!m) continue;
    const n = Number(m[1]), line = chunk.split('\n')[0], x = by.get(n) ?? {key: keys.get(n), text: '', flags: [], results: []};
    x.text += `${x.text ? '\n' : ''}${chunk}`;
    if (m[2].startsWith('observation:')) {
      x.flags.push(`proof is an observation only, task ${n}`);
      x.results.push({kind: 'observation', command: null, exit: null, expected: null, verdict: 'observation'});
    } else {
      const command = /^`([^`]+)`/.exec(m[2])?.[1] ?? null, expected = / · expected `([^`]+)`$/.exec(line)?.[1] ?? null;
      const stopped = / · (hang: stopped at|timed out after) /.test(line), killed = / · (killed by|did not run) /.test(line);
      const stated = / · exit (\d+) · /.exec(line), passedWord = / · passed · /.test(line);
      const exit = stated ? Number(stated[1]) : passedWord ? 0 : null;
      const verdict = stopped ? 'timed out' : killed ? 'failed' : exit === null ? 'unknown' : exit === 0 ? 'passed' : 'failed';
      if (stopped) x.flags.push(`proof timed out, task ${n}`);
      else if (verdict === 'failed') x.flags.push(`proof failed, task ${n}`);
      else if (verdict === 'unknown') x.flags.push(`proof result unknown, task ${n}`);
      x.results.push({kind: 'command', command, exit, expected, verdict});
    }
    by.set(n, x);
  }
  return by;
}
const flagsOf = mech => /^flags: (.*)$/m.exec(mech)?.[1].split('; ').filter(f => f && f !== 'none') ?? [];
const defaultTip = repo => commitOf(repo, defaultOrHead(repo)) ?? 'none';
// The check a delivery review's ledger entry records, or null when it holds none.
export function recordedCheck(e) {
  const mech = section(e, 'Mechanical check'), m = CHECKED.exec(mech);
  if (!m) return null;
  return {head: hv(e, 'base'), code: m[1], onto: m[2], state: m[3], tasks: null, mech, proofs: section(e, 'Proofs run'), project: PROJECT_LINE.exec(mech)?.[0] ?? '', flags: flagsOf(mech)};
}
// The project's check passed on this code, as a delivery review's entry records it (newest first), or null: {code, onto, at}.
export function passOfEntries(es) {
  for (const e of [...es].reverse()) if (hv(e, 'kind') === 'delivery-review') { const r = recordedCheck(e); if (r) return r.state === 'passed' ? {code: r.code, onto: r.onto, at: 'the delivery review'} : null; }
  return null;
}
// The tasks already delivered, as Map(task number → evidence entry number): the task has an evidence entry in the committed ledger, and neither the task's text in
// the plan nor the code (the tree without the plan's own folder) differs from what the commit that added that entry held.
// `now`: {plan, tree} to read the plan text and the code from (a tree id, e.g. of the worktree) instead of HEAD, for a correction not yet committed.
export function deliveredTasks(repo, name, now = {}) {
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { return new Map(); }
  const latest = new Map(es.map(e => [Number(hv(e, 'task')), e]).filter(([n]) => Number.isInteger(n))), out = new Map();
  if (!latest.size) return out;
  const text = x => [x.title, x.realizes, x.stepsText, x.proof, x.read, x.where].join('\n'), tasksAt = ref => parsePlan(readAt(repo, ref, planFile(name)) ?? '').tasks, cur0 = now.plan !== undefined ? parsePlan(now.plan).tasks : tasksAt('HEAD'), code = codeId(repo, name, now.tree ?? 'HEAD');
  const commits = (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', planLedger(name)], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const [n, e] of latest) {
    const at = commits.find(h => { try { return parseLedger(readAt(repo, h, planLedger(name)) ?? '').entries.some(x => x.number === e.number); } catch { return false; } });
    if (!at) continue;
    const then = tasksAt(at).find(x => x.n === n), cur = cur0.find(x => x.n === n);
    if (then && cur && text(then) === text(cur) && (codeId(repo, name, at) === code || (now.tree === undefined && sameOwnCode(repo, at)))) out.set(n, e.number);
  }
  return out;
}
// The tree of the worktree as a commit would hold it (`git add -A` into a throwaway index), to compare the code before it is committed.
export function worktreeTree(repo) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-index-')), env = {GIT_INDEX_FILE: join(dir, 'index')};
  try { git(repo, ['add', '-A'], {env}); return git(repo, ['write-tree'], {env}).trim(); } finally { rmSync(dir, {recursive: true, force: true}); }
}
// The files the change itself edited: those that differ between its merge base with the default branch and `head`, so that what a merge of the default
// branch brought in is not counted. Null when there is no such base (or the change has no commit of its own).
function ownFiles(repo, head = 'HEAD') {
  const mb = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim();
  if (!mb || mb === git(repo, ['rev-parse', head], {soft: true})?.trim()) return null;
  return new Set(git(repo, ['diff', '--name-only', '--no-renames', codeTree(repo, mb), codeTree(repo, head)], {soft: true})?.split('\n').filter(Boolean));
}
// The change's own files are as they were at `at`: the same content in every file it edited then or now, whatever a merge of the default branch brought in since.
function sameOwnCode(repo, at) {
  const then = ownFiles(repo, at), now = ownFiles(repo);
  if (!then || !now) return false;
  const files = [...new Set([...then, ...now])], at2 = ref => files.length ? git(repo, ['ls-tree', '-r', ref, '--', ...files], {soft: true}) : '';
  return at2(at) === at2('HEAD');
}
// How many changed lines (added and removed) the change has since the plan review, leaving out the plan's own folder and what a merge of the default branch brought in.
export function changedLines(repo, name, base, head = 'HEAD') {
  const own = ownFiles(repo, head), stat = git(repo, ['diff', '--numstat', '--no-renames', codeTree(repo, base), codeTree(repo, head), '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t')).filter(x => !own || own.has(x[2]));
  return {add: stat.reduce((n, x) => n + (Number(x[0]) || 0), 0), del: stat.reduce((n, x) => n + (Number(x[1]) || 0), 0), files: stat.length};
}

// The files the change added, changed and removed (the plan's own folder is in them; the callers ask for test files): between its merge base with the default branch and `head`, or between `base` and `head` when the change has no commit of its own.
export function changeKinds(repo, base, head) {
  const mb = git(repo, ['merge-base', defaultOrHead(repo), head], {soft: true})?.trim(), tip = git(repo, ['rev-parse', head], {soft: true})?.trim(), out = {added: [], changed: [], removed: []};
  const rows = git(repo, ['diff', '--name-status', '--no-renames', codeTree(repo, mb && mb !== tip ? mb : base), codeTree(repo, head)], {soft: true}) ?? '';
  for (const l of rows.split('\n').filter(Boolean)) { const [st, ...f] = l.split('\t'); (st === 'A' ? out.added : st === 'D' ? out.removed : out.changed).push(f.join('\t')); }
  return out;
}
// The `plans/*/test-times.json` files on the default branch, one for each plan, newest first by the time of the file's last commit: [{name, at, times}] (`times`: {total, files}).
// One `git log` finds them; `exclude` leaves out one plan (the change's own).
export function timesHistory(repo, exclude = null) {
  const ref = defaultOrHead(repo), log = git(repo, ['log', '--format=%x00%ct', '--name-only', ref, '--', ':(glob)plans/*/test-times.json'], {soft: true}) ?? '', seen = new Set(), out = [];
  for (const chunk of log.split('\0').filter(Boolean)) {
    const [ct, ...files] = chunk.split('\n').filter(Boolean);
    for (const f of files) {
      const name = /^plans\/([^/]+)\/test-times\.json$/.exec(f)?.[1];
      if (!name || seen.has(name)) continue;
      seen.add(name);
      const times = name === exclude ? null : readTimes(readAt(repo, ref, f), '/');
      if (times) out.push({name, at: Number(ct), times});
    }
  }
  return out;
}

// A run's output compared with the output its Proof line expects, ignoring trailing whitespace: a command passes only
// when what it printed is what the line says it prints.
const expectedMatches = (output, expected) => {
  const got = String(output ?? '').trim(), want = String(expected ?? '').trim();
  return got === want || got.split('\n').pop().trim() === want;
};
const DIAGNOSTICS_KEEP = 200;   // the newest runs whose private output is kept
// Keeps a run's output in a private file, so that the full diagnostics can be retrieved after the display is bounded:
// {format, complete, items, why, path, truncated}. The file is readable by its owner only and the kept set is bounded;
// anything cut is said in the inventory and in the file, never silently lost.
function saveDiagnostics(r, repo) {
  const inv = inventoryFailures(r.text, {exit: r.code, root: repo, truncated: r.truncated});
  let path = null;
  if (r.text.trim() || r.truncated) {
    const root = join(homedir(), '.cache', 'govkit', 'diagnostics');
    try {
      mkdirSync(root, {recursive: true, mode: 0o700});
      const dir = mkdtempSync(join(root, 'run-'));
      path = join(dir, 'output.log');
      const cut = r.truncated ? `\n(output cut: ${r.bytes} bytes were reported and only the first ${ARTIFACT_MAX} are kept)` : '';
      writeFileSync(path, r.text + cut, {mode: 0o600});
      try { chmodSync(path, 0o600); } catch { /* the mode already protects it */ }
      pruneDiagnostics(root);
    } catch { path = null; }   // a result is still reported; only retrieval is missing
  }
  return {...inv, path, truncated: r.truncated};
}
function pruneDiagnostics(root) {
  try {
    const dirs = readdirSync(root, {withFileTypes: true}).filter(d => d.isDirectory()).map(d => join(root, d.name));
    if (dirs.length <= DIAGNOSTICS_KEEP) return;
    dirs.sort((a, b) => (statSync(a).mtimeMs || 0) - (statSync(b).mtimeMs || 0));
    for (const d of dirs.slice(0, dirs.length - DIAGNOSTICS_KEEP)) rmSync(d, {recursive: true, force: true});
  } catch { /* a kept set that cannot be pruned is still bounded by size */ }
}

// The check. `base`: the commit at which the plan review passed. `tasks`: task numbers, or null for all. `prior`: checks made earlier (the start's, the
// ledger's); one made on this very code supplies the project's check and each task's proofs (while the Proof line is unchanged), which are then not run again.
// `say(line)` is told what is about to run and the longest it may take. Returns the facts, the flags and the texts.
export function deliverCheck(repo, {name, base, tasks = null, limit = 120, project = true, prior = [], say = null, clock = Date.now}) {
  const ran = [];
  const plan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), all = plan.tasks.filter(t => t.n !== null), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim(), code = codeId(repo, name, 'HEAD'), onto = defaultTip(repo), flags = [];
  let c = null, cfg = null, bad = null;
  if (project) try { cfg = readConfig(repo, 'HEAD'); c = cfg.check; } catch (e) { bad = firstLine(e); }
  // What an earlier check on this very code gives back: each task's proof result while the task's Proof line is the same, and the project's check.
  const cands = prior.filter(p => p && p.code === code), oldP = project && !bad ? cands.find(p => p.state !== 'not run' && p.state !== 'timed out') ?? null : null;   // a run stopped at its limit is run again, never reused
  const kept = cands.map(p => ({p, by: proofsByTask(p.proofs, keysOf(p.mech))}));
  const reuseOf = t => commandsFor(t.proof).length ? kept.find(k => k.by.get(t.n)?.key === proofKey(t.proof)) : null;
  const toRun = chosen.reduce((n, t) => n + (reuseOf(t) ? 0 : commandsFor(t.proof).length), 0);
  const runCheck = !oldP && project && c;
  if (say && (toRun || runCheck)) say(`running ${[toRun && `${toRun} proof${toRun === 1 ? '' : 's'}`, runCheck && "the project's check"].filter(Boolean).join(' and ')}: ${toRun * limit + (runCheck ? c.timeout : 0)} s expected, stopped at ${toRun * ceilingOf(limit) + (runCheck ? c.ceiling : 0)} s at most`);
  // Each Proof line gives typed results: a clear command runs and passes only on its stated exit and output; anything
  // else is an observation, never run, and never a verified result. A reused result keeps its type and its flags.
  const proofs = [], keys = [], reusedTasks = [], proofResults = []; let from = null;
  for (const t of chosen) {
    const cmds = commandsFor(t.proof), k = reuseOf(t);
    keys.push(`task ${t.n} ${proofKey(t.proof)}`);
    if (k) { const x = k.by.get(t.n); proofs.push(x.text); flags.push(...x.flags); proofResults.push(...x.results.map(r => ({...r, task: t.n}))); reusedTasks.push(t.n); from ??= k.p; continue; }
    if (!cmds.length) {
      proofs.push(`- task ${t.n} · observation: not run by the command · Proof: ${collapse(t.proof)}`);
      flags.push(`proof is an observation only, task ${t.n}`);
      proofResults.push({task: t.n, kind: 'observation', command: null, exit: null, expected: null, verdict: 'observation'});
      continue;
    }
    for (const spec of cmds) {
      const r = run('sh', ['-c', spec.command], repo, limit, ceilingOf(limit), null, clock);
      const matches = spec.expected === null || expectedMatches(r.text, spec.expected);
      const verdict = r.timedOut ? 'timed out' : r.code !== 0 || !matches ? 'failed' : 'passed';
      const note = spec.expected !== null ? ` · expected \`${spec.expected}\`` : '';
      proofs.push(`- task ${t.n} · \`${spec.command}\` · ${r.long ? `passed · ${r.seconds} s (expected ${limit} s)` : `${how(r, ceilingOf(limit))} · ${r.seconds} s`}${note}\n${indent(r.tail || '(no output)')}`);
      proofResults.push({task: t.n, kind: 'command', command: spec.command, exit: r.code, expected: spec.expected, verdict, seconds: r.seconds});
      if (r.long) ran.push({what: `proof \`${spec.command}\` of task ${t.n}`, seconds: r.seconds, expected: limit});
      if (verdict === 'timed out') flags.push(`proof timed out, task ${t.n}`);
      else if (verdict === 'failed') flags.push(`proof failed, task ${t.n}`);
    }
  }
  if (oldP) from ??= oldP;
  // Files: changed since the plan review passed (leaving out the plan's own folder) against the files the tasks' steps, Read and `new:` names give.
  const own = ownFiles(repo, head), changed = git(repo, ['diff', '--name-only', '--no-renames', codeTree(repo, base), codeTree(repo, head)]).split('\n').filter(f => f && !f.startsWith(`plans/${name}/`) && (!own || own.has(f)));
  const named = all.flatMap(t => [...t.steps.map(s => s.file).filter(Boolean), ...pathsOf(t.read, false).map(p => p.path), ...pathsOf(t.proof, true).filter(p => p.isNew).map(p => p.path)]);
  const full = new Set(named), bare = new Set(named.filter(p => !p.includes('/')));
  const unplanned = changed.filter(f => !full.has(f) && !bare.has(basename(f)));
  const untouched = [...new Set(chosen.flatMap(t => t.steps.map(s => s.file).filter(f => f && !changed.includes(f))))];
  if (unplanned.length) flags.push(`unplanned file (${unplanned.length})`);
  // Evidence: the newest entry of each task checked.
  let es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries.filter(e => hv(e, 'kind') === 'evidence'); } catch { /* none */ }
  const latest = chosen.map(t => es.findLast(e => Number(hv(e, 'task')) === t.n)).filter(Boolean);
  const differs = latest.filter(e => !/^no\.?$/i.test(section(e, 'Differs from the task'))).map(e => `task ${hv(e, 'task')} (entry ${e.number}): ${collapse(section(e, 'Differs from the task')) || 'not said'}`);
  for (const e of latest) if (differs.some(d => d.startsWith(`task ${hv(e, 'task')} `))) flags.push(`differs from the task, task ${hv(e, 'task')}`);
  const found = latest.flatMap(e => findingsOf(e.raw, e.number)).filter(f => f.status === 'open' || f.status === 'note').map(f => `${idOf(f)} ${f.line.replace(/^- /, '')}`);
  const size = changedLines(repo, name, base, head);
  // The project's declared check.
  let proj = 'not run (--no-project-check)', state = 'not run', times = null, diagnostics = null;
  if (bad) { proj = `not run: ${bad}`; flags.push('project check not run: govkit.yaml is malformed'); }
  else if (oldP) { proj = oldP.project.replace(/^- Project check: /, '').split('\n').filter(l => !TIME_LINE.test(l)).join('\n'); state = oldP.state; times = oldP.times ?? null; diagnostics = oldP.diagnostics ?? null; flags.push(...oldP.flags.filter(f => /^project check/.test(f))); }
  else if (project && !c) { proj = 'none declared'; state = 'none declared'; }
  else if (project) {
    // The reporter (govkit/examples/test-times.mjs) writes each test file's time to a file outside the repository, named by GOVKIT_TEST_TIMES.
    const tdir = mkdtempSync(join(tmpdir(), 'govkit-times-')), tfile = join(tdir, 'times.json');
    let r, ok, got = null;
    try {
      r = withCheckLock(repo, c.exclusive, say, () => run(c.command[0], c.command.slice(1), repo, c.timeout, c.ceiling, {GOVKIT_TEST_TIMES: tfile}, clock));
      try { got = readTimes(readFileSync(tfile, 'utf8'), repo); } catch { /* no times file */ }
    } finally { rmSync(tdir, {recursive: true, force: true}); }
    ok = !r.timedOut && r.code === 0;
    diagnostics = saveDiagnostics(r, repo);
    times = {total: r.seconds, files: got?.files ?? {}};
    proj = `\`${c.command.join(' ')}\` ${ok ? 'passed' : `failed (${how(r, c.ceiling)})`} · ${r.seconds} s${r.long ? ` (expected ${c.timeout} s)` : ''}${ok ? '' : `\n${indent(r.tail)}`}`;
    if (r.long) ran.push({what: "the project's check", seconds: r.seconds, expected: c.timeout});
    state = ok ? 'passed' : r.timedOut ? 'timed out' : 'failed';
    if (!ok) flags.push(`project check ${r.timedOut ? 'timed out' : 'failed'}`);
  }
  // The test times (govkit/bin/lib/test-times.mjs): from the level up, each file over the limit; the lines sit under the project check line, so that a reused check carries them.
  const tcfg = cfg?.times, level = levelOf(tcfg?.level), fileLimit = tcfg?.fileLimit ?? null, figure = c && tcfg ? figureOf(level, {target: c.timeout, startLimit: tcfg.startLimit}) : null;
  let over = [], openLines = [];
  if (state === 'passed' && times && fileLimit !== null && Object.keys(times.files).length) {
    const kinds = changeKinds(repo, base, head);
    over = perFileApplies(level) ? filesOver(times.files, fileLimit, kinds) : [];
    const lines = checkLines({total: times.total, figure, level, tests: sumTests(times.files), over, limit: fileLimit, perFile: perFileApplies(level)});
    proj += lines.map(l => `\n    ${l}`).join('');
    let ledger = ''; try { ledger = readAt(repo, 'HEAD', planLedger(name)) ?? ''; } catch { /* none */ }
    openLines = unsettled(over, findingsOf(ledger)).map(o => slowLine(o, fileLimit));
  }
  const proofsText = proofs.length ? proofs.join('\n') : 'no task checked';
  const did = [reusedTasks.length && `the proofs of ${reusedTasks.length === 1 ? 'task' : 'tasks'} ${reusedTasks.join(', ')}`, oldP && "the project's check"].filter(Boolean).join(' and ');
  const reuse = from ? `Reused: the code is unchanged since the check at ${String(from.ranAt ?? from.head).slice(0, 9)}; not run again: ${did} (--fresh runs everything again).` : null;
  const mech = [...(reuse ? [`- ${reuse}`] : []),
    `- Size: ${changed.length} file${changed.length === 1 ? '' : 's'} changed, +${size.add} -${size.del} lines`,
    `- Changed, and no step or Read line names it: ${list(unplanned)}`, `- Named by a step, and not changed: ${list(untouched)}`,
    `- Evidence that differs from the task: ${list(differs)}`, `- Open or note findings in the evidence: ${list(found)}`, `- Project check: ${proj}`,
    ...(ran.length ? [`- Ran long: ${ran.map(x => `${x.what} took ${x.seconds} s (expected ${x.expected} s)`).join('; ')}; it passed, and a follow-up is offered`] : []),
    ...(keys.length ? [`- Proof lines: ${keys.join('; ')}`] : []),
    `- Checked on: code ${code} · default branch ${onto} · project check ${state}`,
    `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
  const text = [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all'}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', ...(reuse ? [reuse, ''] : []), '## Proofs run', '', proofsText, '', '## Mechanical check', '', mech, ''].join('\n');
  return {head, base, tasks, code, onto, state, ran, times, over, openLines, fileLimit, level, figure, reused: !!from, ranAt: from ? from.ranAt ?? from.head : head, flags: [...new Set(flags)], proofs: proofsText, proofResults, diagnostics, project: `- Project check: ${proj}`, mech, text};
}

// The check for the commit at HEAD: the start's own when it was made at this commit (unless `again`); else made now, reusing what an earlier check on the same code
// recorded (the start's, or the newest delivery review's in the ledger) unless `fresh`. `es`: the ledger's entries.
export function checkFor(repo, t, {held = null, fresh = false, es = null, tasks, limit, project, ctx = null, say = ctx?.say ?? null, clock = ctx?.clock ?? Date.now, again = false} = {}) {
  if (!again && !fresh && held?.head === (commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim())) return held;
  if (!es) { es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ } }
  const ledgered = [...es].reverse().filter(e => hv(e, 'kind') === 'delivery-review').map(recordedCheck).find(Boolean) ?? null;
  // What the ledgered check ran on is the code of the newest delivery review, whose route committed that run's times beside the ledger.
  if (ledgered) ledgered.times = readTimes(readAt(repo, 'HEAD', timesPath(t.name)) ?? '', '/');
  const dc = deliverCheck(repo, {name: t.name, base: reviewBase(repo, t), tasks: tasks === undefined ? correctedTasks(es) : tasks, limit, project, say, clock, prior: fresh ? [] : [held, ledgered]});
  if (ctx && dc.ran.length) offerRanLong(ctx, t.name, dc.ran);
  if (ctx) offerSlow(ctx, t.name, dc);
  return dc;
}
// One offered follow-up (capability review) for each thing that ran long in this plan's delivery check, unless one was filed already. A failure is said in a line.
function offerRanLong(ctx, plan, ran) {
  const have = followUpsOf(ctx.repo);
  for (const x of ran) {
    const head = `${x.what} ran long in plan ${plan}:`;
    if (have.some(f => f.seenIn === plan && f.summary.startsWith(head))) continue;
    try {
      commitFollowUp(ctx, {target: (() => { try { return checkTarget(ctx.repo, 'review'); } catch { return checkTarget(ctx.repo, 'new'); } })(), summary: collapse(`${head} ${x.seconds} s, expected ${x.expected} s`), seenIn: plan, owner: '',
        bodies: {why: 'a run that takes longer than expected slows every check and, past the ceiling, is stopped as a hang', seen: `the delivery check of plan ${plan}: ${x.what} passed in ${x.seconds} s, expected ${x.expected} s`, approach: 'none', notChecked: 'none'}});
    } catch (e) { ctx.say?.(`could not file the follow-up for ${x.what}: ${firstLine(e)}`); }
  }
}

// One offered follow-up for each old test file over its limit, and one for a recommended move up a level, unless an offered or open one already names it
// (nor one this plan raised). A failure is said in a line.
function offerSlow(ctx, plan, dc) {
  if (dc.state !== 'passed' || !dc.times) return;
  const todo = [];
  const have = followUpsOf(ctx.repo);
  for (const o of dc.over.filter(x => x.mark === 'old')) if (!fileOffered(have, o.file) && !have.some(f => f.seenIn === plan && f.summary.includes(o.file)))
    todo.push({summary: oldSummary(o, dc.fileLimit), why: 'a test file over its time limit slows every check; it is offered once, and the change that found it was not held for it', seen: `the delivery check of plan ${plan}: ${o.file} took ${o.seconds} s in the run, over its ${dc.fileLimit} s limit, and the change did not touch it`});
  const earlier = timesHistory(ctx.repo, plan).map(h => h.times.total).filter(x => typeof x === 'number');
  if (dc.figure !== null && recommendMove({level: dc.level, total: dc.times.total, earlier, figure: dc.figure}) && !moveOffered(have, dc.level))
    todo.push({summary: `${moveSummary(dc.level)}: ${dc.times.total} s against ${dc.figure} s, after ${earlier[0]} s and ${earlier[1]} s`, why: moveLine({level: dc.level, total: dc.times.total, earlier, figure: dc.figure}), seen: `the delivery check of plan ${plan}, and the two recorded changes before it`});
  for (const x of todo) {
    try {
      commitFollowUp(ctx, {target: (() => { try { return checkTarget(ctx.repo, 'review'); } catch { return checkTarget(ctx.repo, 'new'); } })(), summary: collapse(x.summary), seenIn: plan, owner: '', bodies: {why: x.why, seen: x.seen, approach: 'none', notChecked: 'none'}});
    } catch (e) { ctx.say?.(`could not file the follow-up "${x.summary.slice(0, 60)}": ${firstLine(e)}`); }
  }
}

// A draft delivery-review entry with the check written into its Proofs run and Mechanical check sections.
// The Findings section gets one open line for each new or changed test file over its limit that no `accepted` line names.
export const fillDelivery = (raw, dc) => !dc ? raw : raw
  .replace(/(^## Proofs run\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.proofs}\n`)
  .replace(/(^## Mechanical check\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.mech}\n`)
  .replace(/(^## Findings\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (all, head, body) => dc.openLines?.length ? `${head}${body.replace(/\n+$/, '')}\n${dc.openLines.join('\n')}\n` : all);

// The tasks whose evidence was written after the newest delivery review (a correction), or null when there is none: all tasks.
export function correctedTasks(es) {
  const at = es.findLastIndex(e => hv(e, 'kind') === 'delivery-review');
  if (at < 0) return null;
  const n = [...new Set(es.slice(at + 1).filter(e => hv(e, 'kind') === 'evidence').map(e => Number(hv(e, 'task'))).filter(Number.isInteger))].sort((a, b) => a - b);
  return n.length ? n : null;
}

// Whether the delivery review needs a fresh session: {missing} when no check was made for this commit, else {fresh, why}. The planning session reviews
// in its own context unless it carried out the tasks itself (the newest evidence of a task says "this session"), the mechanical check flagged a
// doubt, the plan rates the work's risk high, or the change is over `review.fresh_delivery_over_lines` changed lines (govkit.yaml, default 400). Once a fresh session has reviewed this delivery
// (the newest such entry), the planning session reviews what changed since, whatever else holds ({fresh: false, recheck: {since, entry}}), unless that is more
// than half of the delivered lines: then it is a first review again.
// Work done in place has no delivery review (`{none: true}`): its plan's Path line marks it and no task was carried out under it. A task the planning session
// carried out is never exempt: a plan that holds any evidence entry is judged below, as any other.
export function needsFresh(repo, {name, es, dc, base}) {
  const head = commitOf(repo, 'HEAD') ?? git(repo, ['rev-parse', 'HEAD']).trim();
  const thePlan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? '');
  if (thePlan.ratings?.present && follows(thePlan).way === 'in-place' && !es.some(e => hv(e, 'kind') === 'evidence')) return {fresh: false, none: true, why: 'the work was done in place: no delivery review is made of it'};
  if (!dc || dc.head !== head) return {missing: true};
  const {add, del} = changedLines(repo, name, base), lines = add + del, was = es.findLast(e => hv(e, 'kind') === 'delivery-review' && /^independent/.test(hv(e, 'reviewer'))), since = was && git(repo, ['rev-parse', '--verify', '-q', `${hv(was, 'base')}^{commit}`], {soft: true})?.trim();
  if (since) {
    const now = changedLines(repo, name, since), moved = now.add + now.del, how = `${moved} lines changed since the fresh review (entry ${was.number}, at ${since.slice(0, 9)}), against ${lines} since the plan review`;
    return moved * 2 > lines ? {fresh: true, why: `${how}: more than half, so it is reviewed as for the first time`} : {fresh: false, recheck: {since, entry: was.number}, why: `a fresh session reviewed this delivery (entry ${was.number}); ${how}`};
  }
  let over = FRESH_OVER_LINES; try { over = readConfig(repo, 'HEAD').review.fresh_delivery_over_lines; } catch { /* the check flagged it */ }
  const evidence = es.filter(e => hv(e, 'kind') === 'evidence'), own = [...new Set(evidence.map(e => Number(hv(e, 'task'))))].filter(n => /^this session\b/i.test(hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker')));
  const rated = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), high = rated.ratings?.present && follows(rated).freshDelivery ? rated.ratings.risk : null;
  const asks = [high ? `the work's risk is rated high${high.reason ? ` (${high.reason})` : ''}` : null, own.length ? `the planning session carried out ${own.length === 1 ? 'task' : 'tasks'} ${own.join(', ')} itself (the evidence says "this session")` : null,
    dc.flags.length ? `the mechanical check flagged: ${dc.flags.join('; ')}` : null, lines > over ? `the change is large: ${lines} changed lines, over the ${over} that review.fresh_delivery_over_lines allows` : null].filter(Boolean);
  return asks.length ? {fresh: true, why: asks.join('; and ')} : {fresh: false};
}
// The files changed since a commit (the plan's own folder left out), one line each with its changed lines.
export function filesSince(repo, name, since) {
  const own = ownFiles(repo), rows = git(repo, ['diff', '--numstat', '--no-renames', codeTree(repo, since), codeTree(repo, 'HEAD'), '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t')).filter(x => !own || own.has(x[2]));
  return rows.map(([a, d, f]) => `- ${f}: +${a} -${d}`);
}
// The one line the start of a delivery review gives: who reviews, and what to do.
export function whoReviews(repo, name, need) {
  if (need.none) return `Who reviews: nobody: ${need.why}; it is closed by the route done in place.`;
  if (need.missing) return `Who reviews: not known until the mechanical check is made for this commit: govkit deliver-check ${name}.`;
  if (need.recheck) return `Who reviews: you, the planning session, in a short re-check of what changed since the fresh review: ${need.why}.`;
  return need.fresh ? `Who reviews: a fresh session, because ${need.why}. Run: govkit hand ${name} --unit delivery-review`
    : 'Who reviews: you, the planning session, in your own context: no task of yours was done here, no flag, and the change is not large.';
}

// `govkit deliver-check <plan> [--tasks n,…] [--timeout <s>] [--no-project-check] [--fresh]`. Prints the check; when this plan's delivery review is started, stores it with the start.
// A check on code that an earlier check covered reuses its proofs and project check and says so; `fresh` runs them again.
export const deliverCheckCommand = (...a) => inCommand(() => deliverCheckCommandRun(...a));
function deliverCheckCommandRun(ctx, {name, tasks, limit, project = true, fresh = false}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN);
  { const stage = stageOf(repo, t); if (stage !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet` : `there is no branch for ${t.label}`}.`, NOTHING_WRITTEN); }
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const dir = draftDir(repo, t, 'open'), st = readStart(dir), stored = st?.action === 'delivery-review' && st.target === t.label;
  const dc = checkFor(repo, t, {held: stored ? st.deliverCheck : null, fresh, tasks, limit, project, again: true, ctx});
  if (stored) updateStart(dir, cur => ({...cur, deliverCheck: dc}));
  return {output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n'), dc};
}

// ---- the files of work done in place
// One file pattern: `**` any run of folders (none too), `*` any run within one name, `?` one character.
const globRe = p => new RegExp('^' + String(p).split(/(\*\*\/|\*\*|\*|\?)/).map(x => x === '**/' ? '(?:.*/)?' : x === '**' ? '.*' : x === '*' ? '[^/]*' : x === '?' ? '[^/]' : x.replace(/[.+^${}()|[\]\\]/g, '\\$&')).join('') + '$');
export const matchesList = (file, patterns) => patterns.some(p => globRe(p).test(file));
export const IN_PLACE_MAX = 2;
// The files a change done in place touched, in its folder `wt` against `base` (the default branch's commit it was cut from): committed, staged, changed or new,
// the kit's own folders (.govkit/, the plan's folder) left out. Each is compared with the test of work done in place: none under the requirements folder, each
// matching the project's list as `base` held it, at most two, and in the settings file no change to that list, to the project's check or to its publishing setting.
// Returns {files, fails: [{file, why}], list: {patterns, from}}.
export function inPlaceFiles(repo, {wt, base, name}) {
  const own = f => /^\.govkit\//.test(f) || f.startsWith(`plans/${name}/`);
  const changed = (git(wt, ['diff', '--name-only', '--no-renames', base], {soft: true}) ?? '').split('\n');
  const added = (git(wt, ['ls-files', '--others', '--exclude-standard'], {soft: true}) ?? '').split('\n');
  const files = [...new Set([...changed, ...added].map(f => f.trim()).filter(Boolean))].filter(f => !own(f)).sort();
  let was; try { was = readConfig(repo, base); } catch (e) { return {files, fails: [{file: CONFIG_FILE, why: `the project's settings as the default branch held them cannot be read (${firstLine(e)})`}], list: null}; }
  const list = was.inPlace, fails = [];
  for (const f of files) {
    if (/^capabilities\//.test(f)) fails.push({file: f, why: 'it is under the requirements folder: a requirement changes only through an item, by a planner'});
    else if (!matchesList(f, list.patterns)) fails.push({file: f, why: `it is not in the project's list of files safe to edit in place (${list.patterns.join(', ') || 'none'}; ${list.from === 'default' ? "the kit's default" : `${CONFIG_FILE} on the default branch`})`});
  }
  if (files.length > IN_PLACE_MAX) fails.push({file: files.slice(IN_PLACE_MAX).join(', '), why: `the edit touches ${files.length} files, and work done in place touches at most ${IN_PLACE_MAX}`});
  if (files.includes(CONFIG_FILE)) {
    let now = null; try { now = parseConfig(readFileSync(join(wt, CONFIG_FILE), 'utf8')); } catch (e) { fails.push({file: CONFIG_FILE, why: `it no longer reads (${firstLine(e)})`}); }
    if (now) {
      const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
      if (!same(now.inPlace.patterns, list.patterns)) fails.push({file: CONFIG_FILE, why: 'it changes the list of files safe to edit in place'});
      if (!same([now.check, now.noCheck], [was.check, was.noCheck])) fails.push({file: CONFIG_FILE, why: "it changes the project's check"});
      if (now.publication !== was.publication) fails.push({file: CONFIG_FILE, why: 'it changes the publishing setting'});
    }
  }
  return {files, fails, list};
}
