// change.execute (C5 design D2, D3): its admission after admitChange, the re-entry reading, the run block's execution part and
// the tick. Reads only, except `tick`, which ticks one checkbox in the worktree's tasks.md and commits nothing. Node built-ins only.
import {existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';
import {readTasks, chainRead, renderChain} from './chain.mjs';
import {routeCommits, gitChanges, renderChanges} from './git-changes.mjs';
import {listFollowUps} from './follow-ups.mjs';
import {planProgress} from './change-start.mjs';
import * as O from './openspec.mjs';

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
export const rel = (name, f) => `openspec/changes/${name}/${f}`;
const reviewedOf = e => (/^reviewed commit:\s*([0-9a-f]{7,40})\b/mi.exec(sectionLines(body(e), 'Coverage and rigor').join('\n')) ?? [])[1] ?? null;
const same = (repo, a, b) => { if (!a || !b) return false; const r = x => git(repo, ['rev-parse', '--verify', '--quiet', `${x}^{commit}`], {soft: true})?.trim(); return r(a) === r(b); };

// The current plan commit (the newest `plan written`) and the review.planning entry with route `plan passed` that reviewed it.
export function planPassed(repo, name, tip) {
  const rc = routeCommits(repo, name), plan = rc.filter(c => c.from === 'change.write' && c.route === 'plan written').at(-1)?.commit ?? null;
  const entries = parseRecord(readAt(repo, tip, rel(name, 'ledger.md')) ?? '').entries;
  const entry = plan ? entries.filter(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.planning' && String(get(e, 'route') ?? '').trim() === 'plan passed' && same(repo, reviewedOf(e), plan)).at(-1) ?? null : null;
  const passedAll = rc.filter(c => c.from === 'review.planning' && c.route === 'plan passed').map(c => c.commit);
  const plans = rc.filter(c => c.from === 'change.write' && c.route === 'plan written').map(c => c.commit);
  return {plan, entry, passedAll, plans};
}
const unticked = t => String(t ?? '').replace(/^(\s*- \[)[xX](\] )/gm, '$1 $2');
// The plan's files that changed after the plan commit, at the tip and in the worktree: tasks.md's checkboxes excepted.
export function planMovedPaths(repo, wt, name, plan, tip) {
  const dir = rel(name, ''), ledgerish = p => p === rel(name, 'ledger.md') || p.startsWith(rel(name, 'units/')) || p.startsWith(rel(name, 'evidence/'));
  const planFile = p => p.startsWith(dir) && !ledgerish(p);
  const committed = (git(repo, ['diff', '--name-only', '-z', plan, tip, '--', dir]) ?? '').split('\0').filter(Boolean);
  const local = (git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--', dir]) ?? '').split('\0').filter(Boolean).map(l => l.slice(3));
  const moved = [];
  for (const p of [...new Set([...committed, ...local])].filter(planFile)) {
    if (p === rel(name, 'tasks.md')) {
      const at = readAt(repo, plan, p), now = existsSync(join(wt, p)) ? readFileSync(join(wt, p), 'utf8') : null;
      if (unticked(at) === unticked(now) && unticked(readAt(repo, tip, p)) === unticked(at)) continue;
    }
    moved.push(p);
  }
  return moved;
}
// D2's admission after admitChange's no-change and no-approval: no-plan-passed, plan-moved. The rest is admitChange's.
export function admitExecute({repo, wt, name, tip}) {
  const pp = planPassed(repo, name, tip);
  if (!pp.plan || !pp.entry) return refuse('no-plan-passed', 'stop', `${pp.plan ? `no review.planning entry with route "plan passed" reviewed the current plan commit ${short(pp.plan)}` : `change/${name} has no plan commit`}. change.execute carries out a plan review.planning passed: run review.planning first. Nothing was written.`);
  const moved = planMovedPaths(repo, wt, name, pp.plan, tip);
  if (moved.length) return refuse('plan-moved', 'stop', `${moved.join(', ')} changed after the plan commit ${short(pp.plan)} that review.planning passed (only tasks.md's checkboxes and the change's records may change). A plan change goes through change.write and review.planning again. Nothing was written.`);
  return {ok: true, ...pp};
}

// ---- the drafted entries: the change ledger and the unit files in the worktree, committed or not (D4)
export function draftedEntries(wt, name) {
  const out = [], read = (file, where) => { let es = []; try { es = parseRecord(readFileSync(file, 'utf8')).entries; } catch { /* none */ } for (const e of es) out.push({e, where}); };
  read(join(wt, rel(name, 'ledger.md')), 'ledger.md');
  const ud = join(wt, rel(name, 'units'));
  if (existsSync(ud)) for (const f of readdirSync(ud).filter(f => f.endsWith('.md')).sort()) read(join(ud, f), `units/${f}`);
  return out.filter(x => get(x.e, 'kind') === 'evidence').map(({e, where}) => ({task: String(get(e, 'task') ?? '').trim(), outcome: String(get(e, 'outcome') ?? '').trim(), number: numberOf(e), where,
    verification: sectionLines(body(e), 'Verification').join('\n').trim(), superseded: /superseded by the plan revision/i.test(sectionLines(body(e), 'Result').join('\n')), session: String(get(e, 'session') ?? '').trim()}));
}
export const verified = d => /^pass\b/i.test(d?.verification ?? '');

// The re-entry reading (D2): one state per task of tasks.md in the worktree.
export function reentryReading({repo, wt, name, plan = null, plans = []}) {
  const text = existsSync(join(wt, rel(name, 'tasks.md'))) ? readFileSync(join(wt, rel(name, 'tasks.md')), 'utf8') : '';
  const tasks = readTasks(text), drafted = draftedEntries(wt, name), revised = plans.length > 1;
  const frozenIds = new Set(revised ? tasks.filter(t => t.done && git(repo, ['merge-base', '--is-ancestor', lastTick(repo, name, t.id) ?? plan, plan], {soft: true}) !== null).map(t => t.id) : []);
  const redo = new Set(revised ? groupsOf(text).filter(g => /\b(unwind|re-?prove)\b/i.test(g.title)).flatMap(g => g.ids) : []);
  return tasks.map(t => {
    const ds = drafted.filter(d => d.task === t.id), d = ds.at(-1) ?? null;
    let state, why;
    if (d?.superseded && !t.done) { state = 'superseded'; why = `entry ${d.number} (${d.where}) was superseded by the plan revision`; }
    else if (t.done && frozenIds.has(t.id) && revised) { state = 'frozen'; why = 'ticked before the plan revision; it stands'; }
    else if (t.done) { state = ds.some(verified) ? 'done' : 'discrepancy'; why = ds.some(verified) ? `entry ${ds.find(verified).number} (${ds.find(verified).where}) records a pass` : d ? `entry ${d.number} records no passing Verification: finish and prove it under ${t.id}, record the discrepancy; never untick` : `ticked with no evidence entry: finish and prove it under ${t.id}, record the discrepancy; never untick`; }
    else if (redo.has(t.id)) { state = 'revert'; why = 'added by the revision under an unwind or re-prove heading: redo it'; }
    else if (!d) { state = 'open'; why = 'no drafted entry'; }
    else if (/^(blocked|partly done)$/.test(d.outcome)) { state = 'blocked'; why = `entry ${d.number} (${d.where}) is ${d.outcome}: its cause goes to plan-executable, not to verify-units`; }
    else if (verified(d)) { state = 'tick-ready'; why = `entry ${d.number} (${d.where}) records a pass: tick it with --tick ${t.id}; do not verify or redo it`; }
    else { state = 'verify'; why = `entry ${d.number} (${d.where}) is drafted with outcome ${d.outcome || 'none'} and no passing Verification: verify it at verify-units; do not redo it`; }
    return {id: t.id, done: t.done, state, why, text: t.text, fields: taskFields(t.text)};
  });
}
function groupsOf(text) {
  const gs = [];
  for (const l of String(text).split('\n')) { const h = /^## (?:\d+\.\s*)?(.*)$/.exec(l); if (h) { gs.push({title: h[1], ids: []}); continue; } const m = /^\s*- \[[ xX]\] (\d+(?:\.\d+)*)/.exec(l); if (m && gs.length) gs.at(-1).ids.push(m[1]); }
  return gs;
}
// The commit that ticked a task: the oldest commit whose tasks.md shows it ticked.
function lastTick(repo, name, id) {
  const out = git(repo, ['log', '--reverse', '--format=%H', `refs/heads/change/${name}`, '--', rel(name, 'tasks.md')], {soft: true}) ?? '';
  for (const c of out.split('\n').filter(Boolean)) if (readTasks(readAt(repo, c, rel(name, 'tasks.md')) ?? '').some(t => t.id === id && t.done)) return c;
  return null;
}
const field = (t, k) => { const m = new RegExp(`\\b${k}:\\s*([^.;]*(?:\\.[0-9][^.;]*)*)`).exec(t); return m ? m[1].trim() : null; };
export const taskFields = t => ({depends: field(t, 'Depends on'), independent: field(t, 'Independent'), isolated: field(t, 'Isolated'), proof: field(t, 'Proof')});
export const renderReading = rs => [`re-entry reading (${rs.length} task${rs.length === 1 ? '' : 's'}; ${['open', 'verify', 'tick-ready', 'blocked', 'done', 'discrepancy', 'frozen', 'revert', 'superseded'].map(s => [s, rs.filter(r => r.state === s).length]).filter(([, n]) => n).map(([s, n]) => `${s} ${n}`).join(', ') || 'none'}):`,
  ...rs.map(r => `- ${r.id} ${r.state}: ${r.why}`)].join('\n');
export const renderTaskFields = rs => ['the tasks\' notes (units are formed from them; the plan names no level):', ...rs.map(r => `- ${r.id} · Depends on: ${r.fields.depends ?? 'not given'} · Independent: ${r.fields.independent ?? 'not given'} · Isolated: ${r.fields.isolated ?? 'not given'}`)].join('\n');

// The tick (D2): refusals worker-cannot-tick, no-evidence, not-verified, already-ticked; on success one checkbox ticked, the
// counts refreshed, the completion line's frame printed. Commits nothing.
export function tick({wt, name, task, profile, env = process.env}) {
  if (profile === 'worker') return refuse('worker-cannot-tick', 'stop', `a worker session never ticks a task: it drafts the evidence entry and returns, and change.execute's session verifies and ticks. Nothing was written.`);
  const p = join(wt, rel(name, 'tasks.md')), text = existsSync(p) ? readFileSync(p, 'utf8') : '';
  const t = readTasks(text).find(x => x.id === task);
  if (!t) return refuse('no-such-task', 'retry-safe', `tasks.md of change ${name} has no task ${task}. Nothing was written.`);
  if (t.done) return refuse('already-ticked', 'stop', `task ${task} is already ticked; a tick is never removed or repeated. Nothing was written.`);
  const ds = draftedEntries(wt, name).filter(d => d.task === task);
  if (!ds.length) return refuse('no-evidence', 'retry-safe', `no drafted evidence entry has task: ${task} (in ledger.md or units/). Draft it, verify it at verify-units, then tick. Nothing was written.`);
  const v = ds.filter(verified).at(-1);
  if (!v) return refuse('not-verified', 'retry-safe', `the evidence entry ${ds.at(-1).number} for task ${task} has no Verification section beginning with "pass". verify-units writes it before the tick. Nothing was written.`);
  const esc = task.replace(/\./g, '\\.');
  writeFileSync(p, text.replace(new RegExp(`^(\\s*- \\[) (\\] ${esc}\\.?\\s)`, 'm'), '$1x$2'));
  const ts = readTasks(readFileSync(p, 'utf8')), ai = O.applyInstructions(name, {cwd: wt, env}), g = ai.ok ? ai.data.progress ?? null : null;
  const n = ts.filter(x => x.done).length, m = ts.length, blocked = draftedEntries(wt, name).filter(d => /^(blocked|partly done)$/.test(d.outcome) && !ts.find(x => x.id === d.task)?.done).map(d => d.task);
  return {ok: true, task, entry: v.number, counts: {done: n, total: m}, cli: g,
    line: `✓ ${task} (${n}/${m}): ${blocked.length ? ` · blocked: ${[...new Set(blocked)].join(', ')}` : ''}`,
    output: [`ticked ${task} in ${p} (evidence entry ${v.number}, ${v.where}); nothing committed`, `plan.progress: ${n} of ${m} ticked${g ? `; total ${g.total}, complete ${g.complete}, remaining ${g.remaining} (openspec instructions apply)` : `; the CLI's counts could not be read: ${ai.failure}`}`,
      `completion line (post it, the result in a few words after the colon): ✓ ${task} (${n}/${m}): ${blocked.length ? ` · blocked: ${[...new Set(blocked)].join(', ')} (<condition>)` : ''}`].join('\n')};
}

// The run block's execution part (D2; the marks are-the-tasks-done 1–11 and next-tasks 1–5 moved here): the chain at the tip
// (the ledger), plan.progress, git-changes, the follow-ups for the change (new or named), the re-entry reading, the tasks'
// notes, and the change's executor and worker sessions with the record check due before a unit's tasks are read.
export function executionBlock({repo, wt, name, tip, plan, plans = [], env = process.env, sessions = () => [], defaultRef = null}) {
  const out = [`execution (change.execute, D2): plan commit ${short(plan)}${plans.length > 1 ? ` · revised: ${plans.length} plan commits, the revision at ${short(plans.at(-1))}` : ''}`];
  let chain; try { chain = renderChain(chainRead(repo, `change ${name}`, defaultRef ? {defaultRef} : {})); } catch (e) { chain = `chain could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`the chain at the tip ${short(tip)} (the ledger's evidence, review and disposition entries):`, chain);
  out.push(planProgress(wt, name, env));
  let ch; try { ch = renderChanges(gitChanges(wt)); } catch (e) { ch = `git-changes could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`git-changes: ${ch}`);
  const ledgerText = readAt(repo, tip, rel(name, 'ledger.md')) ?? '', named = id => parseRecord(ledgerText).entries.some(e => get(e, 'kind') === 'review disposition' && (body(e).includes(id) || String(get(e, 'of') ?? '').includes(id)));
  let fus = []; try { fus = listFollowUps({repo, filters: {for: `change ${name}`}}); } catch (e) { out.push(`follow-ups could not be read: ${e.message.split('\n')[0]}`); }
  out.push(`follow-ups for change ${name} (osgk follow-up list --for "change ${name}"): ${fus.length ? '' : 'none open'}`, ...fus.map(f => `- ${f.id} · ${named(f.id) ? 'named by a review disposition entry' : 'new: start no further unit, finish the units in hand, take the blocked route'} · ${f.summary}`));
  const rs = reentryReading({repo, wt, name, plan, plans});
  out.push(renderReading(rs), renderTaskFields(rs));
  let ss = []; try { ss = sessions().filter(s => ['executor', 'worker'].includes(s.profile)); } catch (e) { out.push(`sessions could not be read: ${e.message.split('\n')[0]}`); }
  out.push(`executor and worker sessions of change ${name} (osgk session find "change ${name}"): ${ss.length ? '' : 'none'}`,
    ...ss.map(s => `- ${s.reference} · ${s.profile}${s.unit ? ` · unit ${s.unit}` : ''} · ${s.state}${s.profile !== 'worker' ? '' : s.state === 'running' ? ' · wait for it (osgk session wait), then the record check, before its unit is read; do not hand its unit out again' : s.state === 'closed' || s.state === 'missing' ? ' · closed: read its unit from its unit file only' : ' · collect it: the record check, then read its unit; do not hand its unit out again'}`));
  return out.join('\n');
}
