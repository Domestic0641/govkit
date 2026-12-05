// The mechanical delivery check (`govkit deliver-check <plan>`): what a program can measure of a delivery, so that the review judges the rest.
// It runs each task's Proof command in the change's worktree, compares the changed files with the files the tasks name, lists the evidence
// that differs from the task or holds a finding, gives the size, runs the project's declared check, and ends with one `flags:` line.
// `needsFresh` decides from it, the plan's level and the ledger whether the delivery review is made by a fresh reviewer (rules/independent-review.md).
import {spawnSync} from 'node:child_process';
import {mkdtempSync, openSync, closeSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {basename, join} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {planFile, planLedger} from './paths.mjs';
import {parsePlan, planLevel, pathsIn, PATH} from './plan.mjs';
import {parseLedger} from './records.mjs';
import {findingsOf, idOf} from './finding.mjs';
import {readConfig} from './config.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {hv, firstLine, collapse, targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {reviewedPlan, checkReviewedPlan} from './action.mjs';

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

// The check. `base`: the commit at which the plan review passed. `tasks`: task numbers, or null for all. Returns the facts, the flags and the texts.
export function deliverCheck(repo, {name, base, tasks = null, limit = 120, project = true}) {
  const plan = parsePlan(readAt(repo, 'HEAD', planFile(name)) ?? ''), all = plan.tasks.filter(t => t.n !== null), chosen = tasks ? all.filter(t => tasks.includes(t.n)) : all;
  const head = git(repo, ['rev-parse', 'HEAD']).trim(), flags = [], proofs = [];
  for (const t of chosen) {
    const cmds = commandsOf(t.proof);
    if (!cmds.length) { proofs.push(`- task ${t.n} · observation: not run by the command · Proof: ${collapse(t.proof)}`); flags.push(`proof is an observation only, task ${t.n}`); }
    for (const c of cmds) {
      const r = run('sh', ['-c', c], repo, limit);
      proofs.push(`- task ${t.n} · \`${c}\` · ${how(r, limit)} · ${r.seconds} s\n${indent(r.tail || '(no output)')}`);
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
  // Size.
  const stat = git(repo, ['diff', '--numstat', '--no-renames', base, head, '--', '.', `:(exclude)plans/${name}`]).split('\n').filter(Boolean).map(l => l.split('\t'));
  const add = stat.reduce((n, x) => n + (Number(x[0]) || 0), 0), del = stat.reduce((n, x) => n + (Number(x[1]) || 0), 0);
  // The project's declared check.
  let proj = 'not run (--no-project-check)';
  if (project) {
    let c = null, bad = null;
    try { c = readConfig(repo, 'HEAD').check; } catch (e) { bad = firstLine(e); }
    if (bad) { proj = `not run: ${bad}`; flags.push('project check not run: govkit.yaml is malformed'); }
    else if (!c) proj = 'none declared';
    else {
      const r = run(c.command[0], c.command.slice(1), repo, c.timeout), ok = !r.timedOut && r.code === 0;
      proj = `\`${c.command.join(' ')}\` ${ok ? 'passed' : `failed (${how(r, c.timeout)})`} · ${r.seconds} s${ok ? '' : `\n${indent(r.tail)}`}`;
      if (!ok) flags.push(`project check ${r.timedOut ? 'timed out' : 'failed'}`);
    }
  }
  const proofsText = proofs.length ? proofs.join('\n') : 'no task checked';
  const mech = [`- Size: ${changed.length} file${changed.length === 1 ? '' : 's'} changed, +${add} -${del} lines`,
    `- Changed, and no step or Read line names it: ${list(unplanned)}`, `- Named by a step, and not changed: ${list(untouched)}`,
    `- Evidence that differs from the task: ${list(differs)}`, `- Open or note findings in the evidence: ${list(found)}`, `- Project check: ${proj}`,
    `flags: ${flags.length ? [...new Set(flags)].join('; ') : 'none'}`].join('\n');
  const text = [`# Mechanical delivery check: plan ${name}`, '', `Tasks: ${tasks ? chosen.map(t => t.n).join(', ') || 'none' : 'all'}. Since the plan review passed (${base.slice(0, 9)}), at ${head.slice(0, 9)}.`, '', '## Proofs run', '', proofsText, '', '## Mechanical check', '', mech, ''].join('\n');
  return {head, base, tasks, flags: [...new Set(flags)], proofs: proofsText, mech, text};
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

// The ranges of lines in a zero-context diff: {file: [[start, end), …]} of the new side (`side` 'new') or the old side.
function ranges(repo, name, from, to, side) {
  const out = {};
  let file = null;
  for (const l of (git(repo, ['diff', '-U0', '--no-renames', from, to, '--', '.', `:(exclude)plans/${name}`], {soft: true}) ?? '').split('\n')) {
    const f = /^diff --git a\/.* b\/(.*)$/.exec(l), h = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
    if (f) file = f[1];
    else if (h && file) {
      const [s, n] = side === 'new' ? [Number(h[3]), h[4] === undefined ? 1 : Number(h[4])] : [Number(h[1]), h[2] === undefined ? 1 : Number(h[2])];
      if (n > 0) (out[file] ??= []).push([s, s + n]);
    }
  }
  return out;
}
// How much of what the last delivery review saw was changed again: the lines added between `start` (the plan review's commit) and `seen`
// that the diff from `seen` to `now` removes or changes. {total, again}, or null when `seen` is not a commit.
export function changedAgain(repo, name, start, seen, now) {
  if (!seen || git(repo, ['rev-parse', '--verify', '-q', `${seen}^{commit}`], {soft: true}) === null) return null;
  const was = ranges(repo, name, start, seen, 'new'), then = ranges(repo, name, seen, now, 'old');
  let total = 0, again = 0;
  for (const [f, rs] of Object.entries(was)) for (const [a, b] of rs) {
    total += b - a;
    for (const [c, d] of then[f] ?? []) again += Math.max(0, Math.min(b, d) - Math.max(a, c));
  }
  return {total, again};
}

// Whether the delivery review needs a fresh reviewer: {missing} when no check was made for this commit, else {fresh, why}.
// A fresh reviewer when the check has a flag or the plan's level is review or challenge, and this is the first delivery review or the delivery is substantially new.
export function needsFresh(repo, {name, es, dc, base}) {
  const head = git(repo, ['rev-parse', 'HEAD']).trim();
  if (!dc || dc.head !== head) return {missing: true};
  const level = planLevel(readAt(repo, 'HEAD', planFile(name)) ?? ''), asks = [dc.flags.length ? `the mechanical check flagged: ${dc.flags.join('; ')}` : null, level !== 'check' ? `the plan's level is ${level}` : null].filter(Boolean);
  if (!asks.length) return {fresh: false};
  const prior = es.findLast(e => hv(e, 'kind') === 'delivery-review');
  let news = 'this is the first delivery review of the change';
  if (prior) {
    const m = changedAgain(repo, name, base, hv(prior, 'base'), head);
    news = m === null ? `the commit of the last delivery review (${hv(prior, 'base')}) is not known, so the delivery counts as new`
      : m.again * 2 > m.total ? `the delivery is substantially new: ${m.again} of the ${m.total} lines the last delivery review saw were changed again` : null;
  }
  return news ? {fresh: true, why: `${asks.join(' and ')}, and ${news}`} : {fresh: false};
}

// `govkit deliver-check <plan> [--tasks n,…] [--timeout <s>] [--no-project-check]`. Prints the check; when this plan's delivery review is started, stores it with the start.
export function deliverCheckCommand(ctx, {name, tasks, limit, project = true}) {
  const {repo} = ctx, t = targetOf(name, NOTHING_WRITTEN);
  if (stageOf(repo, t) !== 'open') throw refuse('not-open', 'stop', `the check is of an open change's delivery, and there is no branch for ${t.label}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  const dc = deliverCheck(repo, {name: t.name, base: reviewedPlan(repo, t).commit, tasks, limit, project}), dir = draftDir(repo, t, 'open'), st = readStart(dir);
  const stored = st?.action === 'delivery-review' && st.target === t.label;
  if (stored) updateStart(dir, cur => ({...cur, deliverCheck: dc}));
  return {output: dc.text + (stored ? '' : '\n(Not stored: no delivery review is started for this plan.)\n'), dc};
}
