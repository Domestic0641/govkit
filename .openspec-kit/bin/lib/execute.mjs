// change.execute (C5 design D2, D3): its admission after admitChange, the re-entry reading, the run block's execution part and
// the tick. Reads only, except `tick`, which ticks one checkbox in the worktree's tasks.md and commits nothing. Node built-ins only.
import {existsSync, readFileSync, readdirSync, writeFileSync, rmSync, mkdirSync, statSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {git, readAt} from './git-store.mjs';
import {parseRecord, serializeRecord, get, numberOf, body, sectionLines, sectionOrNone, catalogue, reviewedCommit} from './records.mjs';
import {readTasks, chainRead, renderChain} from './chain.mjs';
import {routeCommits, gitChanges, renderChanges} from './git-changes.mjs';
import {listFollowUps} from './follow-ups.mjs';
import {planProgress} from './change-start.mjs';
import * as O from './openspec.mjs';
import {stripTrailing} from './whitespace.mjs';
import {designPaths} from './change-place.mjs';

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
export const rel = (name, f) => `openspec/changes/${name}/${f}`;
const same = (repo, a, b) => { if (!a || !b) return false; const r = x => git(repo, ['rev-parse', '--verify', '--quiet', `${x}^{commit}`], {soft: true})?.trim(); return r(a) === r(b); };

// The current plan commit (the newest `plan written`) and the review.planning entry with route `plan passed` that reviewed it.
export function planPassed(repo, name, tip) {
  const rc = routeCommits(repo, name), plan = rc.filter(c => c.from === 'change.write' && c.route === 'plan written').at(-1)?.commit ?? null;
  const entries = parseRecord(readAt(repo, tip, rel(name, 'ledger.md')) ?? '').entries;
  const entry = plan ? entries.filter(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.planning' && String(get(e, 'route') ?? '').trim() === 'plan passed' && same(repo, reviewedCommit(e), plan)).at(-1) ?? null : null;
  const passedAll = rc.filter(c => c.from === 'review.planning' && c.route === 'plan passed').map(c => c.commit);
  const plans = rc.filter(c => c.from === 'change.write' && c.route === 'plan written').map(c => c.commit);
  return {plan, entry, passedAll, plans};
}
// review.planning's `plan passed` route (C5 task 11.2, run b-l2): the drafted entry's "reviewed commit:" line
// must name the current plan commit in the form planPassed reads, or change.execute later refuses no-plan-passed after the
// route has committed and started the executor. null when it does, or when there is no drafted entry or plan commit to read.
export function reviewedPlanRefusal({repo, name, drafted}) {
  if (!drafted) return null;
  const plan = routeCommits(repo, name).filter(c => c.from === 'change.write' && c.route === 'plan written').at(-1)?.commit ?? null;
  if (!plan) return null;
  const r = reviewedCommit(drafted);
  if (same(repo, r, plan)) return null;
  return {refusal: `reviewed-commit (retry-safe): the drafted review entry's section "Coverage and rigor" ${r ? `names the reviewed commit ${short(r)}, not the plan commit ${short(plan)}` : 'has no line "reviewed commit: <sha>"'}; change.execute admits only a plan passed entry whose line reads "reviewed commit: ${plan}". Write that line and run the route again. Nothing was committed.`};
}
// review.delivery's `delivery passed` route: the drafted entry's "reviewed commit:" line must name the delivery commit (the
// newest `tasks done`), the form change.complete admits. null when it does, or when there is no drafted entry or delivery commit.
export function reviewedDeliveryRefusal({repo, name, drafted}) {
  if (!drafted) return null;
  const delivery = routeCommits(repo, name).filter(c => c.from === 'change.execute' && c.route === 'tasks done').at(-1)?.commit ?? null;
  if (!delivery) return null;
  const r = reviewedCommit(drafted);
  if (same(repo, r, delivery)) return null;
  return {refusal: `reviewed-commit (retry-safe): the drafted review entry's section "Coverage and rigor" ${r ? `names the reviewed commit ${short(r)}, not the delivery commit ${short(delivery)}` : 'has no line "reviewed commit: <sha>"'}; change.complete admits only a delivery passed entry whose line reads "reviewed commit: ${delivery}". Write that line and run the route again. Nothing was committed.`};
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
    paths: sectionOrNone(e, catalogue().def('change-ledger', 'evidence'), 'Path or commit').join('\n'), verification: sectionLines(body(e), 'Verification').join('\n').trim(), superseded: /superseded by the plan revision/i.test(sectionLines(body(e), 'Result').join('\n')), session: String(get(e, 'session') ?? '').trim()}));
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
  for (const l of String(text).split('\n')) { const h = /^## (?:\d+\.\s*)?(.*)$/.exec(l); if (h) { gs.push({title: h[1], ids: []}); continue; } const m = /^\s*- \[[ xX]\] (\d+(?:\.\d+)*|D\.\d+)/.exec(l); if (m && gs.length) gs.at(-1).ids.push(m[1]); }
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


// ---- the guards on uncommitted work (change guard-uncommitted-work-at-ticks). The entry snapshot saves what was already uncommitted
// outside the change folder when execution started; dirtCheck refuses a tick while any saved file has changed; scopeCheck
// refuses a tick while a changed path is owned by nothing the plan or an evidence entry names. The snapshot lives in Git's own
// directory of the worktree, so it is never committed. A file made dirty after entry is not saved (stated limit).
const inFolder = (name, p) => p.startsWith(rel(name, ''));
const snapshotFile = (wt, name) => git(wt, ['rev-parse', '--path-format=absolute', '--git-path', `osgk/dirty-at-entry/${name}.json`]).trim();
const readSnapshot = (wt, name) => { try { return JSON.parse(readFileSync(snapshotFile(wt, name), 'utf8')); } catch { return null; } };
const dirtyPaths = (wt, name) => (git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--no-renames']) ?? '').split('\0').filter(Boolean).map(l => l.slice(3)).filter(p => !inFolder(name, p));
const blobOf = (wt, p) => { const f = join(wt, p); try { return statSync(f).isFile() ? f : null; } catch { return null; } };
export function entrySnapshot({wt, name, plan}) {
  const file = snapshotFile(wt, name), had = readSnapshot(wt, name);
  if (had && had.plan === plan) return had;
  const files = {};
  for (const p of dirtyPaths(wt, name)) files[p] = blobOf(wt, p) ? git(wt, ['hash-object', '-w', '--', p]).trim() : null;
  const snap = {plan, files};
  mkdirSync(dirname(file), {recursive: true}); writeFileSync(file, JSON.stringify(snap, null, 1));
  return snap;
}
const shq = p => `'${p.replace(/'/g, `'\\''`)}'`;
const restoreCmd = (p, id) => id ? `git cat-file blob ${id} > ${shq(p)}` : `rm ${shq(p)}`;
export function dirtCheck({wt, name, committed = false}) {
  const snap = readSnapshot(wt, name);
  if (!snap) return null;
  const changed = Object.entries(snap.files).filter(([p, id]) => { const f = blobOf(wt, p); return id ? !f || git(wt, ['hash-object', '--', p]).trim() !== id : !!f || existsSync(join(wt, p)); });
  if (!changed.length) return null;
  return `dirt-touched (stop): ${changed.map(([p, id]) => `${p} (restore: ${restoreCmd(p, id)})`).join('; ')} ${changed.length === 1 ? 'was' : 'were'} uncommitted before this execution started and ${changed.length === 1 ? 'has' : 'have'} changed since. Restore them with the commands shown, or take the blocked route if the change was intended. ${committed ? 'Nothing was committed.' : 'Nothing was written.'}`;
}
const planOf = (wt, name) => routeCommits(wt, name).filter(c => c.from === 'change.write' && c.route === 'plan written').at(-1)?.commit ?? null;
const pathTokens = text => [...String(text ?? '').matchAll(/[\w.@+-]+(?:\/[\w.@+-]*)*/g)].map(m => m[0]).filter(t => /[/.]/.test(t));
const covers = (owner, p) => owner === p || (owner.endsWith('/') && p.startsWith(owner));
// The paths owned only through an evidence entry, with the entry's number: [{path, entry}].
function evidenceOwned(wt, name) { return draftedEntries(wt, name).flatMap(d => pathTokens(d.paths).map(t => ({token: t, entry: d.number}))); }
function ownedBy(wt, name) {
  const read = f => existsSync(join(wt, rel(name, f))) ? readFileSync(join(wt, rel(name, f)), 'utf8') : '';
  const planned = [...designPaths(read('design.md')), ...[...read('tasks.md').matchAll(/`([^`\n]+)`/g)].map(m => m[1])];
  return {planned, evidence: evidenceOwned(wt, name)};
}
export function scopeCheck({wt, name, committed = false, plan = planOf(wt, name)}) {
  if (!plan) return null;
  const changed = [...new Set([...(git(wt, ['diff', '--name-only', '-z', '--no-renames', plan]) ?? '').split('\0'), ...(git(wt, ['ls-files', '-z', '--others', '--exclude-standard']) ?? '').split('\0')].filter(Boolean))].filter(p => !inFolder(name, p));
  const {planned, evidence} = ownedBy(wt, name), saved = Object.keys(readSnapshot(wt, name)?.files ?? {});   // saved at entry and unchanged (dirtCheck runs first): not this execution's
  const stray = changed.filter(p => !saved.includes(p) && !planned.some(o => covers(o, p)) && !evidence.some(o => covers(o.token, p)));
  if (!stray.length) return null;
  return `out-of-scope (retry-safe): ${stray.join(', ')} changed but ${stray.length === 1 ? 'is' : 'are'} named neither in design.md's "Files and state it may change" nor in tasks.md nor in an evidence entry's "Path or commit". If the change is intended, name each path with its reason in that task's evidence entry under "Path or commit"; otherwise restore it by its exact path. ${committed ? 'Nothing was committed.' : 'Nothing was written.'}`;
}
// The lines `tasks done` prints for paths owned only through an evidence entry.
export function claimedInEvidence({wt, name, plan = planOf(wt, name)}) {
  if (!plan) return ['claimed in evidence: none'];
  const changed = [...new Set([...(git(wt, ['diff', '--name-only', '-z', '--no-renames', plan]) ?? '').split('\0'), ...(git(wt, ['ls-files', '-z', '--others', '--exclude-standard']) ?? '').split('\0')].filter(Boolean))].filter(p => !inFolder(name, p));
  const {planned, evidence} = ownedBy(wt, name), saved = Object.keys(readSnapshot(wt, name)?.files ?? {}), out = [];
  for (const p of changed.filter(p => !saved.includes(p) && !planned.some(o => covers(o, p)))) { const e = evidence.find(o => covers(o.token, p)); if (e) out.push(`claimed in evidence: ${p} (entry ${e.entry})`); }
  return out.length ? out : ['claimed in evidence: none'];
}

// The paths changed since the plan commit that no evidence entry names yet, for the `## Path or commit` section record-header drafts (task 2.1).
export function unclaimedPaths({wt, name, plan = planOf(wt, name)}) {
  if (!plan) return [];
  const changed = [...new Set([...(git(wt, ['diff', '--name-only', '-z', '--no-renames', plan]) ?? '').split('\0'), ...(git(wt, ['ls-files', '-z', '--others', '--exclude-standard']) ?? '').split('\0')].filter(Boolean))].filter(p => !inFolder(name, p));
  const saved = Object.keys(readSnapshot(wt, name)?.files ?? {}), {evidence} = ownedBy(wt, name);
  return changed.filter(p => !saved.includes(p) && !evidence.some(o => covers(o.token, p)));
}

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
  const dirt = dirtCheck({wt, name}) ?? scopeCheck({wt, name});
  if (dirt) return refuse(dirt.split(' (')[0], dirt.slice(dirt.indexOf('(') + 1, dirt.indexOf(')')), dirt.slice(dirt.indexOf(': ') + 2));
  const esc = task.replace(/\./g, '\\.');
  const sw = stripTrailing(text.replace(new RegExp(`^(\\s*- \\[) (\\] ${esc}\\.?\\s)`, 'm'), '$1x$2'));   // C7a D9: tasks.md leaves with no trailing whitespace
  writeFileSync(p, sw.text);
  const ts = readTasks(readFileSync(p, 'utf8')), ai = O.applyInstructions(name, {cwd: wt, env}), g = ai.ok ? ai.data.progress ?? null : null;
  const n = ts.filter(x => x.done).length, m = ts.length, blocked = draftedEntries(wt, name).filter(d => /^(blocked|partly done)$/.test(d.outcome) && !ts.find(x => x.id === d.task)?.done).map(d => d.task);
  return {ok: true, task, entry: v.number, counts: {done: n, total: m}, cli: g,
    line: `✓ ${task} (${n}/${m}): ${blocked.length ? ` · blocked: ${[...new Set(blocked)].join(', ')}` : ''}`,
    output: [...(sw.lines ? [`trailing whitespace removed: ${rel(name, 'tasks.md')} (${sw.lines} line${sw.lines === 1 ? '' : 's'})`] : []), `ticked ${task} in ${p} (evidence entry ${v.number}, ${v.where}); nothing committed`, `plan.progress: ${n} of ${m} ticked${g ? `; total ${g.total}, complete ${g.complete}, remaining ${g.remaining} (openspec instructions apply)` : `; the CLI's counts could not be read: ${ai.failure}`}`,
      `completion line (post it, the result in a few words after the colon): ✓ ${task} (${n}/${m}): ${blocked.length ? ` · blocked: ${[...new Set(blocked)].join(', ')} (<condition>)` : ''}`].join('\n')};
}

// The run block's execution part (D2; the marks are-the-tasks-done 1–11 and next-tasks 1–5 moved here): the chain at the tip
// (the ledger), plan.progress, git-changes, the follow-ups for the change (new or named), the re-entry reading, the tasks'
// notes, and the change's executor and worker sessions with the record check due before a unit's tasks are read.
const sectionOf = (text, re) => { const ls = String(text ?? '').split('\n'), i = ls.findIndex(l => /^#{2,3} /.test(l) && re.test(l)); if (i < 0) return null;
  const lv = /^(#+)/.exec(ls[i])[1].length, j = ls.findIndex((l, k) => k > i && new RegExp(`^#{1,${lv}} `).test(l)); return ls.slice(i, j < 0 ? undefined : j).join('\n').trim(); };
// The plan's Execution direction (D14): design.md's section in full, or null when it is missing or reads "none".
export const executionDirection = (wt, name) => { const f = join(wt, rel(name, 'design.md')), t = existsSync(f) ? sectionOf(readFileSync(f, 'utf8'), /^#{2,3} execution direction\s*$/i) : null;
  return t && !/^#{2,3} [^\n]*\n\s*none\.?\s*$/i.test(t) ? t : null; };
// The pair the Execution direction names (D14): its one explicit line "Executor pair: <provider/model> <level>"
// (Change Review round 1, RF8), or with the label 'Review pair' the isolated reviewers' line. No other line moves a session, so a model named for workers never does.
export function directionPair(text, label = 'Executor pair') {
  const re = new RegExp(`^\\s*(?:[-*]\\s+)?(?:\\*\\*)?${label}:(?:\\*\\*)?\\s*\`?([\\w.-]+\\/[\\w.-]+)\\s+(minimal|low|medium|high|xhigh|max)\`?\\s*\\.?\\s*$`, 'i');
  for (const l of String(text ?? '').split('\n')) {
    const m = re.exec(l);
    if (m) return {model: m[1], thinking: m[2].toLowerCase()}; }
  return null;
}
// R2b D5: a follow-up is named when a review disposition entry of the change ledger names its id.
const namedBy = (ledgerText, id) => { let es = []; try { es = parseRecord(ledgerText).entries; } catch { /* none */ } return es.some(e => get(e, 'kind') === 'review disposition' && (body(e).includes(id) || String(get(e, 'of') ?? '').includes(id))); };
// R2b D5: the one follow-ups check, before tasks done: the open follow-ups for the change that no review disposition entry of
// the worktree's ledger (drafted or committed) names. Returns the refusal text, or null.
export function followUpCheck({repo, wt, name}) {
  let fus; try { fus = listFollowUps({repo, filters: {for: `change ${name}`}}); } catch (e) { return `follow-ups-unreadable (retry-safe): the follow-ups for change ${name} could not be read (${e.message.split('\n')[0]}). Nothing was committed.`; }
  let led = ''; try { led = readFileSync(join(wt, rel(name, 'ledger.md')), 'utf8'); } catch { /* none */ }
  const fresh = fus.filter(f => !namedBy(led, f.id));
  if (!fresh.length) return null;
  return `follow-up-new (stop): ${fresh.length === 1 ? 'a new open follow-up is' : `${fresh.length} new open follow-ups are`} for change ${name}, named by no review disposition entry: ${fresh.map(f => `${f.id} (${f.summary})`).join('; ')}. Do not take it up or judge what it touches: take the blocked route (./osgk change.execute --route blocked), and review.dispose decides. Nothing was committed.`;
}
export function executionBlock({repo, wt, name, tip, plan, plans = [], env = process.env, sessions = () => [], defaultRef = null, recordOf = () => null}) {
  const out = [`execution (change.execute, D2): plan commit ${short(plan)}${plans.length > 1 ? ` · revised: ${plans.length} plan commits, the revision at ${short(plans.at(-1))}` : ''}`];
  let chain; try { chain = renderChain(chainRead(repo, `change ${name}`, defaultRef ? {defaultRef} : {})); } catch (e) { chain = `chain could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`the chain at the tip ${short(tip)} (the ledger's evidence, review and disposition entries):`, chain);
  const dir = executionDirection(wt, name);
  out.push(dir ? `Execution direction (design.md; the owner's quoted words bind, the planner's realisation follows them: follow it, ./osgk rule sessions.orchestration):\n${dir}` : 'Execution direction: none');
  out.push(planProgress(wt, name, env));
  try { const sn = entrySnapshot({wt, name, plan}), n = Object.keys(sn.files).length; out.push(n ? `dirty at entry: ${n} file(s) saved (restore with git cat-file blob <id> > <path>)` : 'dirty at entry: none'); } catch (e) { out.push(`dirty at entry: could not be saved (${e.message.split('\n')[0]})`); }
  let ch; try { ch = renderChanges(gitChanges(wt)); } catch (e) { ch = `git-changes could not be read: ${e.message.split('\n')[0]}`; }
  out.push(`git-changes: ${ch}`);
  const ledgerText = readAt(repo, tip, rel(name, 'ledger.md')) ?? '', named = id => namedBy(ledgerText, id);
  let fus = []; try { fus = listFollowUps({repo, filters: {for: `change ${name}`}}); } catch (e) { out.push(`follow-ups could not be read: ${e.message.split('\n')[0]}`); }
  out.push(`follow-ups for change ${name} (osgk follow-up list --for "change ${name}"): ${fus.length ? '' : 'none open'}`, ...fus.map(f => `- ${f.id} · ${named(f.id) ? 'named by a review disposition entry' : 'new: the check before tasks done refuses it (follow-up-new); take the blocked route'} · ${f.summary}`));
  const rs = reentryReading({repo, wt, name, plan, plans});
  out.push(renderReading(rs), renderTaskFields(rs));
  let ss = []; try { ss = ownSessions(sessions(), name).filter(s => ['executor', 'worker'].includes(s.profile)); } catch (e) { out.push(`sessions could not be read: ${e.message.split('\n')[0]}`); }
  out.push(`executor and worker sessions of change ${name} (osgk session find "change ${name}"): ${ss.length ? '' : 'none'}`,
    ...ss.map(s => `- ${s.reference} · ${s.profile}${s.unit ? ` · unit ${s.unit}` : ''} · ${s.state}${s.restartReason ? ` · restart: ${s.restartReason}` : ''}${s.profile !== 'worker' ? '' : s.state === 'running' ? ' · wait for it (osgk session wait), then the record check, before its unit is read; do not hand its unit out again' : s.state === 'closed' || s.state === 'missing' ? ' · closed: read its unit from its unit file only' : ' · collect it: the record check, then read its unit; do not hand its unit out again'}`));
  const restarts = ss.filter(s => s.profile === 'executor' && s.restartReason);   // C6 D9 return 1
  out.push(`executor restarts under a plan passed: ${restarts.length ? '' : 'none'}`, ...restarts.map(s => `- ${s.reference} restarted: ${s.restartReason}${s.coveredBy ? ` (${s.coveredBy})` : ''}`));
  for (const s of ss.filter(s => s.profile === 'worker' && s.state !== 'running' && s.unit)) out.push(renderRecordCheck(recordCheck({wt, name, reference: s.reference, unit: s.unit, file: s.file ?? recordOf(s.reference)})));
  return out.join('\n');
}

// ---- execute.worker (D4): the unit, its packet from structured fields only, its unit file, and the return's check.
// A unit is one task or a small group, named by its task numbers: "1.1" or "1.1,1.2".
export const unitIds = u => String(u ?? '').split(',').map(x => x.trim()).filter(Boolean);
export const unitFileOf = (name, u) => rel(name, `units/${unitIds(u).join('+')}.md`);
// The unit's tasks from the worktree's tasks.md: refusals no-unit, no-such-task, already-ticked.
export function unitTasks(wt, name, u) {
  const ids = unitIds(u);
  if (!ids.length) return refuse('no-unit', 'retry-safe', `execute.worker needs --unit <task>[,<task>…], the task numbers of the unit. Nothing was written.`);
  const ts = readTasks(existsSync(join(wt, rel(name, 'tasks.md'))) ? readFileSync(join(wt, rel(name, 'tasks.md')), 'utf8') : '');
  const missing = ids.filter(i => !ts.some(t => t.id === i));
  if (missing.length) return refuse('no-such-task', 'retry-safe', `tasks.md of change ${name} has no task ${missing.join(', ')}. Nothing was written.`);
  const ticked = ids.filter(i => ts.find(t => t.id === i).done);
  if (ticked.length) return refuse('already-ticked', 'stop', `task ${ticked.join(', ')} is ticked already; a unit holds open tasks only. Nothing was written.`);
  return {ok: true, ids, tasks: ids.map(i => ts.find(t => t.id === i))};
}
// The packet (D4): each task's text and proof, the drafts it applies (the change's drafts/ paths its text names), and the
// design's effect envelope and recovery terms. No text outside these fields.
export function unitPacket(wt, name, u) {
  const ut = unitTasks(wt, name, u);
  if (!ut.ok) return ut;
  const design = existsSync(join(wt, rel(name, 'design.md'))) ? readFileSync(join(wt, rel(name, 'design.md')), 'utf8') : '';
  const fields = ut.tasks.map((t, k) => {
    const drafts = [...new Set([...t.text.matchAll(/\bdrafts\/[\w./-]*\w/g)].map(m => m[0]))].map(p => ({path: rel(name, p), text: existsSync(join(wt, rel(name, p))) ? readFileSync(join(wt, rel(name, p)), 'utf8') : null}));
    return {id: t.id, n: k + 1, m: ut.tasks.length, text: t.text, proof: taskFields(t.text).proof, drafts};
  });
  const envelope = sectionOf(design, /effect envelope|envelope/i), recovery = sectionOf(design, /recovery/i);
  return {ok: true, ids: ut.ids, fields, envelope, recovery, direction: executionDirection(wt, name), file: unitFileOf(name, u)};
}
export function renderPacket(pk, {name}) {
  // R2b D4: the packet is for a worker session only; a unit kept in change.execute's session is done under its do-here.
  let heads = []; try { heads = catalogue().def('change-ledger', 'evidence')?.sections ?? []; } catch { /* the headings are a help only */ }
  const one = `\`./osgk record-header --file ${pk.file} --kind evidence --task <number> --outcome <done|partly done|blocked> --body-file -\`${heads.length ? ` (the body's headings, in order: ${heads.join(', ')})` : ''}`;
  const out = [`## The packet: unit ${pk.ids.join(',')}`, '', `Draft one evidence entry for each task, with its outcome (done, partly done, or blocked), in ${pk.file}, in one call each: ${one}. Then: \`./osgk execute.worker --route return\`.`];
  for (const f of pk.fields) {
    out.push('', `### Task ${f.id} (${f.n}/${f.m})`, '', `task: ${f.text}`, `proof: ${f.proof ?? 'not given'}`);
    for (const d of f.drafts) out.push('', `draft ${d.path}:`, d.text === null ? '(missing: the packet is broken; return the task blocked)' : d.text.trimEnd());
  }
  out.push('', 'effect envelope (design.md):', pk.envelope ?? 'none', '', 'recovery terms (design.md):', pk.recovery ?? 'none', '', 'execution direction (design.md):', pk.direction ?? 'none');
  return out.join('\n');
}
// The return's check (D4): each task of the unit has a drafted entry with an outcome in the unit file.
export function unitReturn(wt, name, u) {
  const ids = unitIds(u), where = `units/${ids.join('+')}.md`;
  const ds = draftedEntries(wt, name).filter(d => d.where === where);
  const missing = ids.filter(i => !ds.some(d => d.task === i && /^(done|partly done|blocked)$/.test(d.outcome)));
  if (missing.length) return refuse('reports-missing', 'retry-safe', `task ${missing.join(', ')} of unit ${ids.join(',')} has no drafted evidence entry with an outcome (done, partly done, or blocked) in ${rel(name, where)}. Draft it, then run the route again. Nothing was written.`);
  return {ok: true, entries: ids.map(i => ds.filter(d => d.task === i).at(-1)), where};
}

// ---- the record check (D4): when a worker session stops, the paths its record shows it wrote against the paths its entries
// claim (their "Path or commit" sections, in its unit file). A worker that stopped with a task of its unit lacking an entry
// with an outcome stopped without returning: a blocked return.
export function recordWrites(file) {
  const out = new Set(); let text = ''; try { text = readFileSync(file, 'utf8'); } catch { return null; }
  for (const l of text.split('\n')) { let e; try { e = JSON.parse(l); } catch { continue; }
    for (const c of (Array.isArray(e?.message?.content) ? e.message.content : [])) if (c?.type === 'toolCall' && ['write', 'edit'].includes(c.name) && typeof c.arguments?.path === 'string') out.add(c.arguments.path); }
  return [...out];
}
const relTo = (wt, p) => p.startsWith(wt + '/') ? p.slice(wt.length + 1) : p;
export function recordCheck({wt, name, reference, unit, file}) {
  const where = `units/${unitIds(unit).join('+')}.md`, ds = draftedEntries(wt, name).filter(d => d.where === where);
  const claimed = new Set(), mine = rel(name, where);
  let es = []; try { es = parseRecord(readFileSync(join(wt, mine), 'utf8')).entries; } catch { /* none */ }
  for (const e of es.filter(e => get(e, 'kind') === 'evidence')) for (const l of sectionLines(body(e), 'Path or commit')) for (const m of l.matchAll(/[\w.-]+(?:\/[\w.-]+)+|[\w-]+\.[a-z]{1,5}\b/g)) if (m[0] !== 'none') claimed.add(m[0]);
  const w = file && existsSync(file) ? recordWrites(file) : null, written = w ? w.map(p => relTo(wt, p)).filter(p => p !== mine) : null;
  const missing = unitIds(unit).filter(i => !ds.some(d => d.task === i && /^(done|partly done|blocked)$/.test(d.outcome)));
  return {reference, unit, file: w ? file : null, written, claimed: [...claimed], unclaimed: written ? written.filter(p => !claimed.has(p)) : null,
    unwritten: written ? [...claimed].filter(p => !written.includes(p) && !/^[0-9a-f]{7,40}$/.test(p)) : null, stoppedWithoutReturn: missing};
}
export function renderRecordCheck(r) {
  return [`record check of ${r.reference} (unit ${r.unit}; osgk session read ${r.reference}, then git-changes):`,
    r.written ? `- written by its record (write and edit calls; shell writes are not shown): ${r.written.join(', ') || 'none'}` : '- its record cannot be read: read the unit file and git-changes only',
    `- claimed by its entries (Path or commit): ${r.claimed.join(', ') || 'none'}`,
    ...(r.written ? [`- written, not claimed: ${r.unclaimed.join(', ') || 'none'}`, `- claimed, not written: ${r.unwritten.join(', ') || 'none'}`] : []),
    r.stoppedWithoutReturn.length ? `- stopped without returning: task ${r.stoppedWithoutReturn.join(', ')} has no entry with an outcome; a blocked return. After a temporary cause (a rate limit) hand the unit to one fresh worker; take the blocked route only if that fails` : '- returned: every task of the unit has an entry with an outcome'].join('\n');
}

// ---- C7a D4: a unit file removed by hand. For each unit handed apart to a started worker session, the unit file is in the
// worktree, or the unit's entries are already in the committed change ledger (D4; a hand-drafted, uncommitted entry does not count). `wrote(s)` is for execution-stop, where a worker that has written nothing yet has no file to miss: it
// narrows the check to a unit whose file is committed (and so deleted) or that the worker's record shows it wrote. Returns the
// refusal text, or null.
// The change's own sessions (change execution-guards-own-workers): the session lookup returns the whole lineage (the change and
// its idea); a session whose stored label names another target, such as the idea's research worker, is not the change's. A
// session whose label cannot be read is kept, so the guards stay as strict as before for it.
export function ownSessions(sessions = [], name) {
  return sessions.filter(s => { const t = s?.label?.target; return !(typeof t === 'string' && t && t !== `change ${name}`); });
}
export function unitFileMissing(wt, name, sessions = [], {wrote = null} = {}) {
  sessions = ownSessions(sessions, name);
  let ledger = []; try { ledger = parseRecord(git(wt, ['show', `HEAD:${rel(name, 'ledger.md')}`], {soft: true}) ?? '').entries; } catch { /* none */ }
  const bad = [];
  for (const s of sessions.filter(x => x.profile === 'worker' && x.unit)) {
    const ids = unitIds(s.unit), path = unitFileOf(name, s.unit);
    if (existsSync(join(wt, path))) continue;
    if (ids.every(i => ledger.some(e => String(get(e, 'task') ?? '').trim() === i))) continue;
    const committed = git(wt, ['cat-file', 'blob', `HEAD:${path}`], {soft: true}) !== null;
    if (wrote && !committed && !wrote(s, path)) continue;
    bad.push(`unit ${ids.join(',')} (worker session ${s.reference}) has no unit file ${path} and no entry in the committed change ledger; ${committed ? `restore the committed file with: git checkout -- ${path}` : `its entries are not recorded; read the worker's record (osgk session read ${s.reference}) and draft them again, or take the unit back`}`);
  }
  return bad.length ? `unit-file-missing (stop): ${bad.join('; ')}. Nothing was committed.` : null;
}

// ---- the fold (D4): every unit file into the change ledger, units in task order and entries in file order, numbered on from
// the ledger's last entry. foldUnits computes it (nothing written); applyFold writes the ledger and removes the unit files, for
// the route that commits them (`tasks done`, `execution-stop`).
const taskKey = f => f.replace(/\.md$/, '').split('+')[0].split('.').map(Number);
const byTask = (a, b) => { const x = taskKey(a), y = taskKey(b); for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? -1) !== (y[i] ?? -1)) return (x[i] ?? -1) - (y[i] ?? -1); return 0; };
export function foldUnits(wt, name) {
  const dir = join(wt, rel(name, 'units')), present = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.md')).sort(byTask) : [];
  if (!present.length) return null;
  const path = join(wt, rel(name, 'ledger.md')), rec = parseRecord(existsSync(path) ? readFileSync(path, 'utf8') : '');
  let n = Math.max(0, ...rec.entries.map(e => Number(numberOf(e)) || 0)), added = 0;
  for (const f of present) for (const e of parseRecord(readFileSync(join(dir, f), 'utf8')).entries) {
    const k = e.header.find(h => h.key === 'entry'); k.value = String(++n); delete k.raw; added++;
    rec.pieces.push(e); rec.entries.push(e);
  }
  return {text: serializeRecord(rec), files: present.map(f => rel(name, `units/${f}`)), added};
}
export function applyFold(wt, name) {
  const f = foldUnits(wt, name);
  if (!f) return null;
  writeFileSync(join(wt, rel(name, 'ledger.md')), f.text);
  for (const x of f.files) rmSync(join(wt, x), {force: true});
  return f;
}
