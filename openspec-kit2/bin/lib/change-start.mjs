// A change target's start (change change-write-and-planning-review, design D1): admission, the run block, the open items and
// the plan.progress fact of an action whose target is `change <name>` (change.write). Reads only; the label is written by
// bin/action.mjs. Names no harness. Node built-ins only.
import {existsSync, readFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {git, readAt, revParse} from './git-store.mjs';
import {parseRecord, get, numberOf, serializeEntry, body} from './records.mjs';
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
export function admitChange({place, action, name, env = process.env, after = null}) {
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
  const more = after ? after({repo, wt: wt.path, tip}) : null;   // C5 D2: change.execute's no-plan-passed and plan-moved
  if (more && !more.ok) return more;
  const pf = preflight({repo: wt.path, change: name, env});
  if (!pf.ok) return refuse('preflight-failed', 'stop', `openspec-preflight (ordinary) in ${wt.path}: ${pf.failure}. Nothing was written.`);
  const st = O.status(name, {cwd: wt.path, env});
  const unresolved = st.ok ? Object.entries(st.data?.artifactPaths ?? {}).filter(([, a]) => !a?.resolvedOutputPath).map(([k]) => k) : [];
  if (!st.ok || !st.data?.artifactPaths || unresolved.length) return refuse('status-unreadable', 'stop', `OpenSpec Status for ${name} in ${wt.path} does not resolve the artifact paths: ${st.failure ?? (unresolved.length ? `no resolved path for ${unresolved.join(', ')}` : 'no artifactPaths in its result')}. Nothing was written.`);
  if (resolve(place.top ?? '') !== resolve(wt.path)) return refuse('wrong-checkout', 'stop', `this command runs in ${place.top ?? 'no checkout'} (branch ${place.branch ?? 'detached'}); ${action} for change ${name} runs in the change's worktree ${wt.path}. Run it from there. Nothing was written.`, {worktree: wt.path});
  return {ok: true, wt: wt.path, tip, approval: ap, status: st.data, origin, ...(more ? {more} : {})};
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
  // each line of a review disposition entry whose route leads to the action, as an idea target's open items give them (D1):
  // every accepted or narrowed line, so a line the action finds overtaken is pasted too
  for (const e of entries.filter(e => get(e, 'kind') === 'review disposition' && routeLeadsTo('review.dispose', String(get(e, 'route') ?? '').trim()) === action)) {
    const secs = [];
    for (const l of body(e).split('\n')) { if (/^## /.test(l)) secs.push({h2: l}); else if (/^### /.test(l)) secs.push({h: l.slice(4), t: []}); else secs.at(-1)?.t?.push(l); }
    let inLines = false;
    for (const x of secs) {
      if (x.h2) { inLines = x.h2 === '## Lines'; continue; }
      if (!inLines) continue;
      const t = x.t.join('\n'), disp = (t.match(/^- \*\*Disposition\*\*: ?(.*)$/m) ?? [])[1] ?? '', cr = (t.match(/^- \*\*Class and reach\*\*: ?(.*)$/m) ?? [])[1] ?? '';
      if (/^(accepted|narrowed)\b/i.test(disp.trim())) lines.push(`routed line: ${x.h} (${cr.trim()}) from change ledger entry ${numberOf(e)} (review disposition, route ${get(e, 'route')})`);
    }
  }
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

// C4 D16 item 3: on re-entry, each routed line the start pasted is resolved by its reference in an entry drafted in the change
// ledger in the worktree (not yet committed) with one of the resolutions: applied, rejected with the reason, overtaken with the
// reason. A moot line resolved as applied passes: the command cannot judge mootness. Returns null or the refusal text.
export function linesUnresolved({wt, name, pasted}) {
  const refs = pasted.map(l => (/^routed line: (.+?) · /.exec(l) ?? [])[1]).filter(Boolean);
  if (!refs.length) return null;
  let committed = [], now = [];
  try { committed = parseRecord(git(wt, ['cat-file', 'blob', `HEAD:${rel(name, 'ledger.md')}`], {soft: true}) ?? '').entries; } catch { /* none */ }
  try { now = parseRecord(readFileSync(join(wt, rel(name, 'ledger.md')), 'utf8')).entries; } catch { /* none */ }
  const seen = new Set(committed.map(numberOf)), drafted = now.filter(e => !seen.has(numberOf(e)));
  const secs = drafted.flatMap(e => body(e).split(/\n(?=### )/));
  const esc = r => r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const resolved = r => secs.some(t => new RegExp(`${esc(r)}(?!\\d)`).test(t) && /\bapplied\b|\b(rejected|overtaken)\b\W+\w/i.test(t));
  const open = [...new Set(refs)].filter(r => !resolved(r));
  return open.length ? `lines-unresolved (retry-safe): the start pasted ${refs.length} routed line${refs.length === 1 ? '' : 's'}, and no entry drafted in the change ledger resolves ${open.join(', ')}. Resolve each by its reference, in the line for the incoming item, as applied, rejected with the reason or overtaken with the reason, and run the route again. Nothing was committed.` : null;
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
export function runBlockChange({action, name, label, replaced, reference, date, base, primary, wt, status, routes, deliveryLine, defaultRef = null, review = null, execution = null}) {
  let chain; try { chain = renderChain(chainRead(primary, `change ${name}`, {...(defaultRef ? {defaultRef} : {}), ...(review ? {at: review.plan} : {})})); } catch (e) { chain = `chain could not be read: ${e.message.split('\n')[0]}`; }
  const lines = ['<!-- run block -->', `run: ${action} · target change ${name}`,
    `label: mode: ${label.mode} · target: ${label.target} · action: ${label.action}${replaced ? ` (replaced: ${replaced})` : ''}`,
    `header values (record-header writes them): session ${reference} · date ${date} · base ${base}`,
    `worktree: ${wt} · run the next commands from there`, ...(review ? [`plan commit: ${review.plan}`, `readiness (the plan commit's trailer): Osgk-Readiness: ${review.readiness}`, ...(review.coverage ? [review.coverage] : [])] : []),
    review ? `the chain at the plan commit ${short(review.plan)}:` : 'the chain at the tip of change/' + name + ':', chain,
    'artifact paths (OpenSpec Status):', ...Object.entries(status.artifactPaths ?? {}).map(([k, a]) => `- ${k}: ${a.outputPath ?? a.resolvedOutputPath}${(a.existingOutputPaths ?? []).length ? ` (${a.existingOutputPaths.length} present)` : ' (none yet)'}`),
    `drafts, in the worktree: openspec/changes/${name}/ (drafted documents under drafts/)`, ...(execution ? [execution] : []), 'routes:'];
  for (const r of routes) lines.push(`- ${r.name} (${r.kind} → ${r.to}): ./osgk ${action} --route "${r.name}"`);
  lines.push(deliveryLine, 'print a rule again: ./osgk rule <id>');
  return lines.join('\n');
}

// ---- review.planning (C4 D5)
// The plan commit: the newest commit on change/<name> with the trailers `Osgk-From: change.write` and `Osgk-Route: plan written`.
export function planCommitOf(repo, name) {
  const out = git(repo, ['log', '--format=%H%x00%B%x01', `refs/heads/change/${name}`], {soft: true}) ?? '';
  for (const c of out.split('\x01')) {
    const [h, msg = ''] = c.trim().split('\0');
    if (h && /^Osgk-Route: plan written$/m.test(msg) && /^Osgk-From: change\.write$/m.test(msg)) return {commit: h, readiness: (/^Osgk-Readiness: (.+)$/m.exec(msg) ?? [])[1] ?? null};
  }
  return null;
}
// D5's admission, after admitChange: no-plan, no-readiness, plan-moved, dirty-worktree (this action's drafted review entry allowed).
export function admitReview({repo, wt, name, tip}) {
  const pc = planCommitOf(repo, name), ledgerFile = rel(name, 'ledger.md');
  if (!pc) return refuse('no-plan', 'stop', `change/${name} has no plan commit (a commit with the trailers Osgk-From: change.write and Osgk-Route: plan written). review.planning reviews a written plan: run change.write and its route "plan written". Nothing was written.`);
  if (!pc.readiness) return refuse('no-readiness', 'stop', `the plan commit ${short(pc.commit)} carries no Osgk-Readiness trailer, so plan-readiness did not pass it. Run change.write's route "plan written" again. Nothing was written.`);
  const after = (git(repo, ['diff', '--name-only', pc.commit, tip], {soft: true}) ?? '').split('\n').filter(Boolean).filter(f => f !== ledgerFile);
  if (after.length) return refuse('plan-moved', 'stop', `commits after the plan commit ${short(pc.commit)} change ${after.join(', ')}; only the change ledger may change after it. The plan under review must be the plan commit's: route the change back through change.write. Nothing was written.`);
  const dirty = (git(wt, ['status', '--porcelain=v1', '--untracked-files=all'], {soft: true}) ?? '').split('\n').filter(Boolean);
  const bad = dirty.filter(l => l.slice(3) !== ledgerFile || !draftedReviewOnly(wt, tip, name));
  if (bad.length) return refuse('dirty-worktree', 'stop', `the worktree ${wt} has uncommitted changes (${bad.map(l => l.slice(3)).join(', ')}). The reviewer reads the files on disk, so they must be the plan commit's; the only change allowed is this action's drafted review entry in the change ledger. Commit or remove the rest. Nothing was written.`);
  return {ok: true, plan: pc.commit, readiness: pc.readiness};
}
// True when the ledger on disk is the committed one plus entries that are review.planning review entries only.
function draftedReviewOnly(wt, tip, name) {
  try {
    const was = parseRecord(readAt(wt, tip, rel(name, 'ledger.md')) ?? '').entries, now = parseRecord(readFileSync(join(wt, rel(name, 'ledger.md')), 'utf8')).entries;
    const ser = e => serializeEntry(e).trimEnd(), seen = new Map(was.map(e => [numberOf(e), ser(e)]));
    if (was.some(e => !now.some(x => numberOf(x) === numberOf(e) && ser(x) === seen.get(numberOf(e))))) return false;
    return now.filter(e => !seen.has(numberOf(e))).every(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.planning');
  } catch { return false; }
}
// The fact review.coverage: the earlier review and disposition entries with their numbers, and the coverage the last disposition
// set (`new` with no disposition).
export function reviewCoverage(repo, tip, name) {
  let entries = []; try { entries = parseRecord(readAt(repo, tip, rel(name, 'ledger.md')) ?? '').entries; } catch { /* none */ }
  const rows = entries.filter(e => ['review', 'review disposition'].includes(get(e, 'kind')));
  const last = rows.filter(e => get(e, 'kind') === 'review disposition').at(-1);
  return [`review.coverage: ${last ? `${String(get(last, 'coverage') ?? '').trim() || 'none recorded'} (set by review disposition entry ${numberOf(last)})` : 'new (no review disposition entry)'}`,
    `earlier review and disposition entries (${rows.length}):`, ...rows.map(e => `- ${numberOf(e)} · ${get(e, 'kind')} · ${get(e, 'action') ?? ''} · ${String(get(e, 'summary') ?? '').trim()}`)].join('\n');
}

// ---- review.planning's routes `plan passed` and `hold` (C4 D9)
export const REVIEW_STEPS = ['objective-sound', 'research-settled', 'solution-follows', 'done-items-reached', 'plan-faithful', 'envelope-and-sequence', 'execute-now-or-hold'];
// The drafted review entry's lines: each `### <label> · <what>` section with its result.
export function reviewLines(entry) {
  const ls = body(entry).split('\n'), i = ls.findIndex(l => l === '## Lines'), out = [];
  if (i < 0) return out;
  for (const l of ls.slice(i + 1)) {
    if (/^## /.test(l)) break;
    const h = l.match(/^### (.+?) · (.+)$/); if (h) { out.push({label: h[1].replace(/`/g, '').trim(), text: ''}); continue; }
    if (out.length) out.at(-1).text += l + '\n';
  }
  return out.map(x => ({...x, open: /\*\*Result\*\*:?\s*`?open\b/i.test(x.text)}));
}
// The check before the commit: lines-open, then no-approval; the trailer Osgk-Authority.
export function passOrHold({repo, wt, name, tip, drafted}) {
  if (!drafted) return {refusal: `lines-open (stop): the change ledger in ${wt} has no drafted review.planning review entry, so no line of the seven review steps is written. Write the entry, or take the route "findings". Nothing was committed.`};
  const lines = reviewLines(drafted), missing = REVIEW_STEPS.filter(s => !lines.some(l => l.label === s)), open = lines.filter(l => l.open).map(l => l.label);
  if (missing.length || open.length) return {refusal: `lines-open (stop): ${[missing.length ? `no line for ${missing.join(', ')}` : '', open.length ? `open: ${open.join(', ')}` : ''].filter(Boolean).join('; ')}. A line open or missing leaves by the route "findings". Nothing was committed.`};
  const ap = approvalCommit(repo, name, tip);
  let origin = null; try { origin = ap ? parseRecord(readAt(repo, ap, rel(name, 'ledger.md')) ?? '').entries.find(e => get(e, 'kind') === 'origin') : null; } catch { /* none */ }
  if (!ap || !origin) return {refusal: `no-approval (stop): ${ap ? `the change ledger at the approval commit ${short(ap)} has no origin entry` : `change/${name} has no approval commit`}, so the approval of the meaning this route rests on cannot be read. Nothing was committed.`};
  const authority = String(get(origin, 'authority') ?? '').trim() || 'none', only = ((/^Planning only:\s*(.*)$/m.exec(body(origin)) ?? [])[1] ?? (/^Planning-only exception:\s*(.*)$/m.exec(body(origin)) ?? [])[1] ?? (/^## Planning only\n+([^\n#][^\n]*)/m.exec(body(origin)) ?? [])[1] ?? '').trim() || 'none';   // the template's line (C4 D16 item 2), its old form, or a section of that name
  return {trailer: `Osgk-Authority: meaning approved at ${ap}: "${authority.replace(/"/g, "'")}"; plan only: ${only}`,
    lines: [`approval: meaning approved at ${ap} (origin entry ${numberOf(origin)})`, `authority: ${authority}`, `plan only: ${only}`]};
}
const field = (t, k) => { const m = new RegExp(`\\b${k}:\\s*([^.;]*(?:\\.[0-9][^.;]*)*)`).exec(t); return m ? m[1].trim() : null; };
// The acceptance preview, from tasks.md at the reviewed commit. Records nothing.
export function acceptancePreview(repo, commit, name) {
  const text = readAt(repo, commit, rel(name, 'tasks.md')) ?? '', ts = readTasks(text);
  const out = [`acceptance preview (tasks.md at ${short(commit)}; it records nothing as acceptance):`, 'tasks:'];
  // C5 D6: the proof and the Independent: and Isolated: notes where given; a Level: line, where a plan still has one, as written
  for (const t of ts) out.push(`- ${t.id} ${t.text.split(/\. (?=Proof:|Depends on:|Independent:|Level:|Isolated:|Owner observes:)/)[0].replace(/\.$/, '')} · Proof: ${field(t.text, 'Proof') ?? 'none'}${['Independent', 'Isolated', 'Level'].map(k => field(t.text, k) === null ? '' : ` · ${k}: ${field(t.text, k)}`).join('')}`);
  const owner = ts.filter(t => /Owner observes:/.test(t.text));
  out.push(`owner observes (${owner.length}):`, ...owner.map(t => { const o = field(t.text, 'Owner observes'); return `- ${t.id}: ${o} (done item ${(/\bdone item (\d+)/.exec(o ?? '') ?? [])[1] ?? 'not named'})`; }));
  const groups = [...text.matchAll(/^## (\d+)\. (.*)$/gm)].map(m => ({n: m[1], title: m[2], count: ts.filter(t => t.id.split('.')[0] === m[1]).length}));
  out.push(`groups (${groups.length}):`, ...groups.map(g => `- ${g.n}. ${g.title}: ${g.count} task${g.count === 1 ? '' : 's'}`));
  return out.join('\n');
}
