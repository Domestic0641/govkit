// A change target's start (change change-write-and-planning-review, design D1): admission, the run block, the open items and
// the plan.progress fact of an action whose target is `change <name>` (change.write). Reads only; the label is written by
// bin/action.mjs. Names no harness. Node built-ins only.
import {existsSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {git, readAt, revParse} from './git-store.mjs';
import {parseRecord, get, numberOf} from './records.mjs';
import {approvalCommit, chainRead, renderChain, readTasks} from './chain.mjs';
import {worktreeVerify, worktreePlace} from './change-place.mjs';
import {preflight} from '../openspec-preflight.mjs';
import * as O from './openspec.mjs';
import {routeLeadsTo} from './session-ops.mjs';

const refuse = (code, kind, message, extra = {}) => ({ok: false, code, kind, message: `${code} (${kind}): ${message}`, ...extra});
const short = c => (c ?? 'none').slice(0, 9);
const rel = (name, f) => `openspec/changes/${name}/${f}`;
export const CHANGE_NAME = /^[a-z0-9][a-z0-9.-]*$/;

// Admission (D1), in order: no-change, no-approval, preflight-failed, status-unreadable, wrong-checkout. place: the caller's
// placement. Returns {ok: true, wt, tip, approval, status} or a refusal. A worktree that does not exist is wrong-checkout at
// once, since the preflight and OpenSpec Status run in it.
export function admitChange({place, action, name, env = process.env}) {
  if (!CHANGE_NAME.test(name ?? '')) return refuse('invalid-name', 'stop', `"${name ?? ''}" is not a change name.`);
  const repo = place.primary, tip = revParse(repo, `refs/heads/change/${name}`);
  const ledger = tip ? readAt(repo, tip, rel(name, 'ledger.md')) : null;
  const origin = ledger ? (() => { try { return parseRecord(ledger).entries.find(e => get(e, 'kind') === 'origin'); } catch { return null; } })() : null;
  if (!tip || !origin) return refuse('no-change', 'stop', `${tip ? `the change ledger at the tip ${short(tip)} of change/${name} has no origin entry` : `there is no branch change/${name}`}. ${action} is admitted for a change change.propose has written (route "meaning written"). Nothing was written.`);
  const ap = approvalCommit(repo, name, tip);
  const missing = ap ? ['proposal.md', 'design.md'].filter(f => readAt(repo, ap, rel(name, f)) === null) : [];
  if (!ap || missing.length) return refuse('no-approval', 'stop', ap ? `the approval commit ${short(ap)} of change/${name} has no ${missing.join(' and ')}. Nothing was written.` : `change/${name} has no approval commit (a commit with the trailers of change.propose's route "meaning written"). Nothing was written.`);
  let wt; try { wt = worktreeVerify(repo, name); } catch (e) {
    return refuse('wrong-checkout', 'stop', `${e.message}. ${action} runs in the change's worktree ${worktreePlace(repo, name)}: make it with ./osgk worktree create ${name}, then run the command from there. Nothing was written.`);
  }
  const pf = preflight({repo: wt.path, change: name, env});
  if (!pf.ok) return refuse('preflight-failed', 'stop', `openspec-preflight (ordinary) in ${wt.path}: ${pf.failure}. Nothing was written.`);
  const st = O.status(name, {cwd: wt.path, env});
  const unresolved = st.ok ? Object.entries(st.data?.artifactPaths ?? {}).filter(([, a]) => !a?.resolvedOutputPath).map(([k]) => k) : [];
  if (!st.ok || !st.data?.artifactPaths || unresolved.length) return refuse('status-unreadable', 'stop', `OpenSpec Status for ${name} in ${wt.path} does not resolve the artifact paths: ${st.failure ?? (unresolved.length ? `no resolved path for ${unresolved.join(', ')}` : 'no artifactPaths in its result')}. Nothing was written.`);
  if (resolve(place.top ?? '') !== resolve(wt.path)) return refuse('wrong-checkout', 'stop', `this command runs in ${place.top ?? 'no checkout'} (branch ${place.branch ?? 'detached'}); ${action} for change ${name} runs in the change's worktree ${wt.path}. Run it from there. Nothing was written.`, {worktree: wt.path});
  return {ok: true, wt: wt.path, tip, approval: ap, status: st.data, origin};
}

// The last commit on change/<name> that changed one of the change's files, or null.
const lastChange = (repo, tip, name, f) => git(repo, ['log', '-1', '--format=%H', tip, '--', rel(name, f)], {soft: true})?.trim() || null;

// The open items (preamble open-items) of a change target: the change ledger's review disposition entries whose route leads to
// the action, the uncommitted files of the change folder in its worktree, and a proposal or design newer than the tasks.
export function openItemsChange(repo, {action, name, wt, tip}) {
  const ledger = readAt(repo, tip, rel(name, 'ledger.md'));
  const entries = ledger ? parseRecord(ledger).entries : [];
  const own = entries.filter(e => get(e, 'action') === action), latest = own.at(-1) ?? null;
  const tasksAt = lastChange(repo, tip, name, 'tasks.md');
  const header = latest ? `re-entry: this action's latest change-ledger entry is ${numberOf(latest)} (${get(latest, 'kind')}), base ${short(get(latest, 'base'))}`
    : tasksAt ? `re-entry: tasks.md is committed on change/${name} at ${short(tasksAt)}` : `first run: no plan of change ${name} is committed`;
  const lines = [];
  for (const e of entries.filter(e => get(e, 'kind') === 'review disposition' && routeLeadsTo('review.dispose', String(get(e, 'route') ?? '').trim()) === action))
    lines.push(`routed: change ledger entry ${numberOf(e)} (review disposition, route ${get(e, 'route')}) · ${get(e, 'summary') ?? ''}`);
  const st = (git(wt, ['status', '--porcelain=v1', '--untracked-files=all', '--', rel(name, '')], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const l of st) lines.push(`uncommitted in the worktree: ${l.slice(3)} (${l.slice(0, 2).trim() || 'changed'})`);
  const diffs = [];
  if (tasksAt) for (const f of ['proposal.md', 'design.md']) {
    const at = lastChange(repo, tip, name, f);
    if (at && at !== tasksAt && git(repo, ['merge-base', '--is-ancestor', tasksAt, at], {soft: true}) !== null)
      diffs.push(`${f} is newer than the tasks: changed at ${short(at)}, tasks.md last at ${short(tasksAt)}`);
  }
  const text = !latest && !tasksAt && !lines.length && !diffs.length ? `first run: no open items (lines 0, diffs 0)`
    : [header, `lines (${lines.length}):`, ...lines.map(l => `- ${l}`), `diffs (${diffs.length}):`, ...diffs.map(l => `- ${l}`)].join('\n');
  return {first: !latest && !tasksAt, header, lines, diffs, text};
}

// plan.progress: each task of tasks.md in the worktree with its tick, when tasks exist.
// The counts are the CLI's (openspec instructions apply); the lines are each task with its tick.
export function planProgress(wt, name, env = process.env) {
  const p = join(wt, rel(name, 'tasks.md'));
  if (!existsSync(p)) return 'plan.progress: no tasks.md yet';
  const ts = readTasks(readFileSync(p, 'utf8')), ai = O.applyInstructions(name, {cwd: wt, env}), g = ai.ok ? ai.data.progress ?? {} : null;
  const counts = g ? `total ${g.total}, complete ${g.complete}, remaining ${g.remaining}${ai.data.state ? `, state ${ai.data.state}` : ''} (openspec instructions apply)` : `the CLI's counts could not be read: ${ai.failure}`;
  return [`plan.progress: ${ts.filter(t => t.done).length} of ${ts.length} ticked; ${counts}; ${rel(name, 'tasks.md')} in ${wt}`, ...ts.map(t => `- [${t.done ? 'x' : ' '}] ${t.id} ${t.text.slice(0, 90)}`)].join('\n');
}

// The run block (D1 "What the card gets").
export function runBlockChange({action, name, label, replaced, reference, date, base, primary, wt, status, routes, deliveryLine, defaultRef = null}) {
  let chain; try { chain = renderChain(chainRead(primary, `change ${name}`, defaultRef ? {defaultRef} : {})); } catch (e) { chain = `chain could not be read: ${e.message.split('\n')[0]}`; }
  const lines = ['<!-- run block -->', `run: ${action} · target change ${name}`,
    `label: mode: ${label.mode} · target: ${label.target} · action: ${label.action}${replaced ? ` (replaced: ${replaced})` : ''}`,
    `header values (record-header writes them): session ${reference} · date ${date} · base ${base}`,
    `worktree: ${wt} · run the next commands from there`, 'the chain at the tip of change/' + name + ':', chain,
    'artifact paths (OpenSpec Status):', ...Object.entries(status.artifactPaths ?? {}).map(([k, a]) => `- ${k}: ${a.outputPath ?? a.resolvedOutputPath}${(a.existingOutputPaths ?? []).length ? ` (${a.existingOutputPaths.length} present)` : ' (none yet)'}`),
    `drafts, in the worktree: openspec/changes/${name}/ (drafted documents under drafts/)`, 'routes:'];
  for (const r of routes) lines.push(`- ${r.name} (${r.kind} → ${r.to}): ./osgk ${action} --route "${r.name}"`);
  lines.push(deliveryLine, 'print a rule again: ./osgk rule <id>');
  return lines.join('\n');
}
