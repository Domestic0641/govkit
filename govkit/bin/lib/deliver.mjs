// The mechanical delivery check (`govkit deliver-check <plan>`): what a program can measure of a delivery, so that the review judges the rest.
// It runs each task's Proof command in the change's worktree, compares the changed files with the files the tasks name, lists the evidence
// that differs from the task or holds a finding, gives the size, runs the project's declared check, and ends with one `flags:` line.
// The proofs and the project's check run once for the code as it stands: the check records an id of the code (`codeId`: the tree without
// the plan's own folder), and a later check on the same code reuses what was recorded. `needsFresh` decides from the check, the evidence
// and the size whether the delivery review is made by a fresh reviewer (rules/independent-review.md).
import {spawnSync} from 'node:child_process';
import {mkdtempSync, openSync, closeSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename, join} from 'node:path';
import {git, readAt, codeId} from './git-store.mjs';
import {planFile, planLedger} from './paths.mjs';
import {parsePlan, pathsIn, PATH} from './plan.mjs';
import {parseLedger} from './records.mjs';
import {findingsOf, idOf} from './finding.mjs';
import {readConfig} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, collapse, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {defaultOrHead} from './inputs.mjs';
import {reviewedPlan, checkReviewedPlan} from './action.mjs';

export const FRESH_OVER_LINES = 400;

const tail = (s, n = 15) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');
const indent = s => String(s).split('\n').map(l => `    ${l}`).join('\n');
const seconds = ms => Math.round(ms / 100) / 10;

// Runs a command in `cwd` with a time limit (a Node timer); its output goes to a file, so a child left behind holds no pipe.
function run(cmd, args, cwd, limit) {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-run-')), out = join(dir, 'out'), fd = openSync(out, 'w'), t0 = Date.now();
  try {
    const r = spawnSync(cmd, args, {cwd, timeout: limit * 1000, killSignal: 'SIGKILL', stdio: ['ignore', fd, fd]});
    closeSync(fd);
    const timedOut = r.error?.code === 'ETIMEDOUT', text = readFileSync(out, 'utf8') + (r.error && !timedOut ? `\n${r.error.message}` : '');
    return {code: r.status, signal: r.signal, timedOut, seconds: seconds(Date.now() - t0), tail: tail(text)};
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
const how = (r, limit) => r.timedOut ? `timed out after ${limit} s` : r.signal ? `killed by ${r.signal}` : r.code === null ? 'did not run' : `exit ${r.code}`;

// The commands on a Proof line: each backticked piece with a space in it, unless it only names files.
export const commandsOf = proof => [...String(proof ?? '').matchAll(/`([^`]+)`/g)].map(m => m[1].trim())
  .filter(c => /\s/.test(c) && !/^new:/i.test(c) && !c.split(/\s+/).every(w => PATH.test(w.replace(/:\d+(-\d+)?$/, ''))));
const pathsOf = (s, slash) => String(s ?? '').split('\n').flatMap(l => pathsIn(l, slash));
const section = (e, title) => new RegExp(`^## ${title}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(e.body)?.[1].trim() ?? '';
const list = a => a.length ? a.join(', ') : 'none';

// What a check records of the code it ran on (`- Checked on: …`), so that a later check or the completion can read it: an id of the code, the default
// branch's commit it stood on, and what the project's check did.
const CHECKED = /^- Checked on: code ([0-9a-f]{40,64}) · default branch (\S+) · project check (.+)$/m;
const PROJECT_LINE = /^- Project check: .*(?:\n {4}.*)*/m;
const flagsOf = mech => /^flags: (.*)$/m.exec(mech)?.[1].split('; ').filter(f => f && f !== 'none') ?? [];
const defaultTip = repo => git(repo, ['rev-parse', '--verify', '-q', `${defaultOrHead(repo)}^{commit}`], {soft: true})?.trim() || 'none';
// The check a delivery review's ledger entry records, or null when it holds none.
export function recordedCheck(e) {
  const mech = section(e, 'Mechanical check'), m = CHECKED.exec(mech);
  if (!m) return null;
  return {head: hv(e, 'base'), code: m[1], onto: m[2], state: m[3], tasks: null, proofs: section(e, 'Proofs run'), project: PROJECT_LINE.exec(mech)?.[0] ?? '', flags: flagsOf(mech)};
}
// The project's check passed on this code, as a delivery review's entry records it (newest first), or null: {code, onto, at}.
export function passOfEntries(es) {
  for (const e of [...es].reverse()) if (hv(e, 'kind') === 'delivery-review') { const r = recordedCheck(e); if (r) return r.state === 'passed' ? {code: r.code, onto: r.onto, at: 'the delivery review'} : null; }
  return null;
}
// How many changed lines (added and removed) the change has since the plan review, leaving out the plan's own folder.
export function changedLines(repo, name, base, head = 'HEAD') {
  const stat = git(repo, ['diff', '--numstat', '--no-renames', base, head, '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t'));
  return {add: stat.reduce((n, x) => n + (Number(x[0]) || 0), 0), del: stat.reduce((n, x) => n + (Number(x[1]) || 0), 0), files: stat.length};
}

// The check. `base`: the commit at which the plan review passed. `tasks`: task numbers, or null for all. `prior`: checks made earlier (the start's, the
// ledger's); one made on this very code supplies the proofs and the project's check, which are then not run again. `explicit`: the caller named `tasks`.
// `say(line)` is told what is about to run and the longest it may take. Returns the facts, the flags and the texts.
export function deliverCheck(repo, {name, base, tasks = null, limit = 120, project = true, prior = [], explicit = false, say = null}) {
  const plan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), all = plan.tasks.filter(t => t.n !== null), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const head = git(repo, ['rev-parse', 'HEAD']).trim(), code = codeId(repo, name, 'HEAD'), onto = defaultTip(repo), flags = [];
  let c = null, bad = null;
  if (project) try { c = readConfig(repo, 'HEAD').check; } catch (e) { bad = firstLine(e); }
  // A check on this very code that ran the project's check (when it is wanted) and every task asked for.
  const old = prior.find(p => p && p.code === code && (!project || bad || p.state !== 'not run') && (!explicit || !tasks || !p.tasks || tasks.every(n => p.tasks.includes(n)))) ?? null;
  const proofs = [], toRun = old ? 0 : chosen.reduce((n, t) => n + commandsOf(t.proof).length, 0);
  if (say && (toRun || (!old && c))) say(`running ${[toRun && `${toRun} proof${toRun === 1 ? '' : 's'}`, !old && c && "the project's check"].filter(Boolean).join(' and ')}: up to ${toRun * limit + (!old && c ? c.timeout : 0)} s`);
  if (old) flags.push(...old.flags.filter(f => /^proof /.test(f)));
  else for (const t of chosen) {
    const cmds = commandsOf(t.proof);
    if (!cmds.length) { proofs.push(`- task ${t.n} · observation: not run by the command · Proof: ${collapse(t.proof)}`); flags.push(`proof is an observation only, task ${t.n}`); }
    for (const cmd of cmds) {
      const r = run('sh', ['-c', cmd], repo, limit);
      proofs.push(`- task ${t.n} · \`${cmd}\` · ${how(r, limit)} · ${r.seconds} s\n${indent(r.tail || '(no output)')}`);
      if (r.timedOut || r.code !== 0) flags.push(`proof ${r.timedOut ? 'timed out' : 'failed'}, task ${t.n}`);
    }
  }
  // Files: changed since the plan review passed (leaving out the plan's own folder) against the files the tasks' steps, Read and `new:` names give.
  const changed = git(repo, ['diff', '--name-only', '--no-renames', base, head]).split('\n').filter(f => f && !f.startsWith(`plans/${name}/`));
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
  let proj = 'not run (--no-project-check)', state = 'not run';
  if (bad) { proj = `not run: ${bad}`; flags.push('project check not run: govkit.yaml is malformed'); }
  else if (project && old) { proj = old.project.replace(/^- Project check: /, ''); state = old.state; flags.push(...old.flags.filter(f => /^project check/.test(f))); }
  else if (project && !c) { proj = 'none declared'; state = 'none declared'; }
  else if (project) {
    const r = run(c.command[0], c.command.slice(1), repo, c.timeout), ok = !r.timedOut && r.code === 0;
    proj = `\`${c.command.join(' ')}\` ${ok ? 'passed' : `failed (${how(r, c.timeout)})`} · ${r.seconds} s${ok ? '' : `\n${indent(r.tail)}`}`;
    state = ok ? 'passed' : r.timedOut ? 'timed out' : 'failed';
    if (!ok) flags.push(`project check ${r.timedOut ? 'timed out' : 'failed'}`);
  }
  const proofsText = old ? old.proofs : proofs.length ? proofs.join('\n') : 'no task checked';
  const reuse = old ? `Reused: the code is unchanged since the check at ${String(old.ranAt ?? old.head).slice(0, 9)}; its proofs${project ? " and the project's check" : ''} were not run again (--fresh runs them again).` : null;
  const mech = [...(reuse ? [`- ${reuse}`] : []),
    `- Size: ${changed.length} file${changed.length === 1 ? '' : 's'} changed, +${size.add} -${size.del} lines`,
    `- Changed, and no step or Read line names it: ${list(unplanned)}`, `- Named by a step, and not changed: ${list(untouched)}`,
    `- Evidence that differs from the task: ${list(differs)}`, `- Open or note findings in the evidence: ${list(found)}`, `- Project check: ${proj}`,
    `- Checked on: code ${code} · default branch ${onto} · project check ${state}`,
    `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
  const text = [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all'}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', ...(reuse ? [reuse, ''] : []), '## Proofs run', '', proofsText, '', '## Mechanical check', '', mech, ''].join('\n');
  return {head, base, tasks, code, onto, state, reused: !!old, ranAt: old ? old.ranAt ?? old.head : head, flags: [...new Set(flags)], proofs: proofsText, project: `- Project check: ${proj}`, mech, text};
}

// The check for the commit at HEAD: the start's own when it was made at this commit (unless `again`); else made now, reusing what an earlier check on the same code
// recorded (the start's, or the newest delivery review's in the ledger) unless `fresh`. `es`: the ledger's entries.
export function checkFor(repo, t, {held = null, fresh = false, es = null, tasks, explicit = false, limit, project, say = null, again = false} = {}) {
  if (!again && !fresh && held?.head === git(repo, ['rev-parse', 'HEAD']).trim()) return held;
  if (!es) { es = []; try { es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ } }
  const ledgered = [...es].reverse().filter(e => hv(e, 'kind') === 'delivery-review').map(recordedCheck).find(Boolean) ?? null;
  return deliverCheck(repo, {name: t.name, base: reviewedPlan(repo, t).commit, tasks: tasks === undefined ? correctedTasks(es) : tasks, explicit, limit, project, say, prior: fresh ? [] : [held, ledgered]});
}

// A draft delivery-review entry with the check written into its Proofs run and Mechanical check sections.
export const fillDelivery = (raw, dc) => !dc ? raw : raw
  .replace(/(^## Proofs run\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.proofs}\n`)
  .replace(/(^## Mechanical check\n)[\s\S]*?(?=\n## |(?![\s\S]))/m, (all, head) => `${head}${dc.mech}\n`);

// The tasks whose evidence was written after the newest delivery review (a correction), or null when there is none: all tasks.
export function correctedTasks(es) {
  const at = es.findLastIndex(e => hv(e, 'kind') === 'delivery-review');
  if (at < 0) return null;
  const n = [...new Set(es.slice(at + 1).filter(e => hv(e, 'kind') === 'evidence').map(e => Number(hv(e, 'task'))).filter(Number.isInteger))].sort((a, b) => a - b);
  return n.length ? n : null;
}

// Whether the delivery review needs a fresh session: {missing} when no check was made for this commit, else {fresh, why}. The planning session reviews
// in its own context unless it carried out the tasks itself (the newest evidence of a task says "this session"), the mechanical check flagged a
// doubt, or the change is over `review.fresh_delivery_over_lines` changed lines (govkit.yaml, default 400).
export function needsFresh(repo, {name, es, dc, base}) {
  const head = git(repo, ['rev-parse', 'HEAD']).trim();
  if (!dc || dc.head !== head) return {missing: true};
  let over = FRESH_OVER_LINES; try { over = readConfig(repo, 'HEAD').review.fresh_delivery_over_lines; } catch { /* the check flagged it */ }
  const evidence = es.filter(e => hv(e, 'kind') === 'evidence'), own = [...new Set(evidence.map(e => Number(hv(e, 'task'))))].filter(n => /^this session\b/i.test(hv(evidence.findLast(e => Number(hv(e, 'task')) === n), 'worker')));
  const {add, del} = changedLines(repo, name, base), lines = add + del;
  const asks = [own.length ? `the planning session carried out ${own.length === 1 ? 'task' : 'tasks'} ${own.join(', ')} itself (the evidence says "this session")` : null,
    dc.flags.length ? `the mechanical check flagged: ${dc.flags.join('; ')}` : null, lines > over ? `the change is large: ${lines} changed lines, over the ${over} that review.fresh_delivery_over_lines allows` : null].filter(Boolean);
  return asks.length ? {fresh: true, why: asks.join('; and ')} : {fresh: false};
}
// The one line the start of a delivery review gives: who reviews, and what to do.
export function whoReviews(repo, name, need) {
  if (need.missing) return `Who reviews: not known until the mechanical check is made for this commit: govkit deliver-check ${name}.`;
  return need.fresh ? `Who reviews: a fresh session, because ${need.why}. Run: govkit hand ${name} --unit delivery-review --wait`
    : 'Who reviews: you, the planning session, in your own context: no task of yours was done here, no flag, and the change is not large.';
}

// `govkit deliver-check <plan> [--tasks n,…] [--timeout <s>] [--no-project-check] [--fresh]`. Prints the check; when this plan's delivery review is started, stores it with the start.
// A check on code that an earlier check covered reuses its proofs and project check and says so; `fresh` runs them again.
export function deliverCheckCommand(ctx, {name, tasks, limit, project = true, fresh = false}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN);
  if (stageOf(repo, t) !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and there is no branch for ${t.label}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const dir = draftDir(repo, t, 'open'), st = readStart(dir), stored = st?.action === 'delivery-review' && st.target === t.label;
  const dc = checkFor(repo, t, {held: stored ? st.deliverCheck : null, fresh, tasks, explicit: !!tasks, limit, project, again: true, say: ctx.say});
  if (stored) updateStart(dir, cur => ({...cur, deliverCheck: dc}));
  return {output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n'), dc};
}
