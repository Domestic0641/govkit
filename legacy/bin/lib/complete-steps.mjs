// change.complete's five step modes and its blocked route after the archive (C6 design D1). `osgk change.complete <name>
// --step <id>`. Each step re-derives what it needs from Git, the records and the practice store (D3), never from a progress
// file; each is safe to rerun. Node built-ins only.
import {existsSync, readdirSync, readFileSync, writeFileSync, appendFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, revParse, readAt, isAncestor, draftPaths} from './git-store.mjs';
import {parseRecord, get, numberOf, catalogue, validateRecord, serializeRecord, serializeEntry, setHeader, body, sectionLines, sectionSha, buildEntry} from './records.mjs';
import * as O from './openspec.mjs';
import * as Store from './practice-store.mjs';
import * as L from './link-inventory.mjs';
import {rehearse, renderRehearsal, compareSynced, restoreSpecs} from './rehearsal.mjs';
import {integratePaths, renderPaths} from './integrate-paths.mjs';
import {renderCheck} from './integration-check.mjs';
import {runCheckBackground, checkRunning} from './check-background.mjs';
import {worktreeTree, integratedTree} from './integrated-tree.mjs';
import {reviewBaseline, renderBaseline} from './git-changes.mjs';
import {planProgress} from './change-start.mjs';
import {listFollowUps, renderList, DRAFT_LINE} from './follow-ups.mjs';
import {archive as archiveChange, render as renderArchive} from '../openspec-archive.mjs';
import {inventoryAtHead} from '../link-inventory.mjs';
import {readTasks, chainRead} from './chain.mjs';
import {spawnSync} from 'node:child_process';
import {notGitHub} from './publish.mjs';
import {isCompletionCommit, draftedCompletion} from './complete-route.mjs';
import {completionEntryAt, integrationMode} from './integrate.mjs';
import {isEntryFile, isRegenerated, regenerateEntryFiles} from './entry-files.mjs';

export const STEPS = ['ready-to-archive', 'resolve-before-archive', 'archive-change', 'links-and-integration-check', 'record-completion'];
const short = c => (c ?? 'none').slice(0, 9);
const refusal = (code, kind, text) => ({ok: false, code, message: `${code} (${kind}): ${text}`});
const stepOrder = (step, need, why) => refusal('step-order', 'retry-safe', `--step ${step} needs ${why}. Run ./osgk change.complete <name> --step ${need} first. Nothing was written.`);
const nextLine = (name, step) => { const i = STEPS.indexOf(step); return i < STEPS.length - 1 ? `next: ./osgk change.complete ${name} --step ${STEPS[i + 1]}` : `next: fill the drafted entry's success measures and dispositions, then ./osgk change.complete ${name} --route archived (or the blocked route the output above names)`; };

// Where the change stands in its worktree: active (openspec/changes/<name>/), archived there (one archive folder, the
// active folder gone; committed or not), or neither.
export function archiveState(wt, name) {
  const active = existsSync(join(wt, 'openspec/changes', name)), d = join(wt, 'openspec/changes/archive');
  const folders = existsSync(d) ? readdirSync(d).filter(x => /^\d{4}-\d{2}-\d{2}-/.test(x) && x.slice(11) === name).map(x => `openspec/changes/archive/${x}`) : [];
  return {active, archived: !active && folders.length === 1 ? folders[0] : null, folders};
}
export const ledgerPath = (wt, name) => { const s = archiveState(wt, name); return s.active ? `openspec/changes/${name}/ledger.md` : s.archived ? `${s.archived}/ledger.md` : null; };
// K2 (design D4a): the default the check is made against and recorded. Normally the qualified default's tip. On a remote that is
// not a GitHub repository (D1's notGitHub) nothing publishes, so a granted local merge leaves the local default ahead of
// the remote-tracking one: then the local default is the checked default, when it contains the remote-tracking tip. A diverged
// local default keeps today's record.
export function checkedDefaultOf(repo, defaultRef, remote = 'origin') {
  const tip = revParse(repo, defaultRef), m = new RegExp(`^refs/remotes/${remote}/(.+)$`).exec(defaultRef);
  if (!m || !tip || !notGitHub(repo, remote)) return tip;
  const local = revParse(repo, `refs/heads/${m[1]}`);
  return local && isAncestor(repo, tip, local) ? local : tip;
}
const defaultTipOf = (repo, defaultRef) => checkedDefaultOf(repo, defaultRef);
// The saved practice result that stands for the current tips: the change's HEAD, the worktree's tree when it was checked and the default's tip.
export function currentPractice(wt, name, defaultTip) {
  const p = Store.load(wt, name, 'practice');
  if (!p) return {ok: false, why: 'no saved practice result'};
  const head = revParse(wt, 'HEAD');
  if (p.headCommit !== head) return {ok: false, why: `the saved practice result is for ${short(p.headCommit)}, not HEAD ${short(head)}`, practice: p};
  if (p.defaultCommit !== defaultTip) return {ok: false, why: `the saved practice result is for the default at ${short(p.defaultCommit)}, and the default is now at ${short(defaultTip)}`, practice: p};
  return {ok: true, practice: p};
}
// The capabilities a change's deltas touch, each delta's requirements beside the accepted spec's scenario set.
function deltaTable(wt, folder) {
  const dir = join(wt, folder, 'specs'), out = [];
  if (!existsSync(dir)) return ['deltas: none (the change has no specs/ folder)'];
  for (const cap of readdirSync(dir).sort()) {
    const f = join(dir, cap, 'spec.md'); if (!existsSync(f)) continue;
    const delta = readFileSync(f, 'utf8'), acc = existsSync(join(wt, 'openspec/specs', cap, 'spec.md')) ? readFileSync(join(wt, 'openspec/specs', cap, 'spec.md'), 'utf8') : null;
    const reqs = text => { const m = new Map(); let op = null, cur = null; for (const l of text.split('\n')) { const h = /^## (ADDED|MODIFIED|REMOVED|RENAMED) Requirements/.exec(l); if (h) { op = h[1]; continue; } const r = /^### Requirement: (.+)$/.exec(l); if (r) { cur = r[1].trim(); m.set(cur, {op, scenarios: []}); continue; } const s = /^#### Scenario: (.+)$/.exec(l); if (s && cur) m.get(cur).scenarios.push(s[1].trim()); } return m; };
    const d = reqs(delta), a = acc === null ? new Map() : reqs(acc);
    out.push(`capability ${cap} (accepted spec ${acc === null ? 'new' : `openspec/specs/${cap}/spec.md`}):`);
    for (const [r, x] of d) { const was = a.get(r); out.push(`- ${x.op ?? '?'} "${r}": delta scenarios ${x.scenarios.length ? x.scenarios.join('; ') : 'none'}; accepted scenarios ${was ? (was.scenarios.join('; ') || 'none') : 'none (not in the accepted spec)'}${was && x.op === 'MODIFIED' ? (was.scenarios.filter(s => !x.scenarios.includes(s)).length ? `; LOST: ${was.scenarios.filter(s => !x.scenarios.includes(s)).join('; ')}` : '') : ''}`); }
  }
  return out.length ? out : ['deltas: none'];
}
// A draft (an answer not yet committed) counts over the committed copy (K2 D9 item 3), but only a draft made by one of `sessions`
// (2b.5 Finding 6: this change's planner sessions and the step's own); null sessions keeps any draft (a caller without a session).
const followUpRows = (repo, name, opts, sessions = null) => {
  const ok = x => !x.uncommitted || sessions === null || sessions.includes(draftSession(x));
  const by = new Map(); for (const x of listFollowUps({repo, opts}).filter(ok)) if (!by.has(x.id) || x.uncommitted) by.set(x.id, x);
  const all = [...by.values()];
  return {raised: all.filter(x => x.origin === `change ${name}` && x.status === 'unconfirmed'), open: all.filter(x => x.status === 'open' && x.for === `change ${name}`)};
};
// The session that made a follow-up draft: the draft line of a copied file, else the new entry's session field.
function draftSession(x) {
  let t; try { t = readFileSync(join(x.checkout, 'follow-ups', `${x.id}.md`), 'utf8'); } catch { return null; }
  const m = t.match(DRAFT_LINE); if (m) return m[2];
  return /^session: (\S+)$/m.exec(t)?.[1] ?? null;
}
// A pre-integration check that is not pass, reused or none-declared stops the change: the line names the blocker entry to draft and
// what its "What stopped" section holds (the check's status and its log, when there is one).
const checkBlockerLine = (wt, name, step, status, log) => `to record this stop, draft the blocker entry before the blocked route: ./osgk record-header --file ${ledgerPath(wt, name) ?? `openspec/changes/${name}/ledger.md`} --record change-ledger --kind blocker --step ${step} --body-file - ; for "What stopped": the pre-integration check ended ${status}${log ? `, log ${log}` : ', with no log file (the run was in the foreground; its output tail is above)'}.`;
const CHECK_OK = ['pass', 'reused', 'none-declared', 'waived'];
const row = (guard, verdict, why) => `| ${guard} | ${verdict} | ${why} |`;

// ---- ready-to-archive (observe): the guard table; saves the practice result and the link inventory to the store.
async function readyToArchive({repo, wt, name, ad, defaultRef, env, sessions = null}) {
  const st = archiveState(wt, name), def = defaultTipOf(repo, defaultRef), out = [], rows = [];
  if (!st.active) {
    out.push(`the change is archived in its worktree at ${st.archived ?? '?'} (recovery.archived-change): the archived state is a scope condition here; the practice archive is not rerun. Saved practice result: ${Store.load(wt, name, 'practice') ? Store.storePath(wt, name, 'practice') : 'none'}.`);
    return {ok: true, output: [...out, nextLine(name, 'resolve-before-archive').replace('resolve-before-archive', 'archive-change')].join('\n')};
  }
  let rb = null; try { rb = reviewBaseline(repo, name); } catch (e) { rb = {error: e.message}; }
  rows.push(row('delivery review entry, delivery commit unchanged outside the records', 'pass', `admission: review.delivery entry ${ad.review.number}, delivery commit ${short(ad.delivery)}`));
  const tasks = (() => { try { return readTasks(readFileSync(join(wt, `openspec/changes/${name}/tasks.md`), 'utf8')); } catch { return []; } })(), open = tasks.filter(t => !t.done).map(t => t.id);
  rows.push(row('every tracked task done', open.length ? 'fail' : 'pass', open.length ? `open: ${open.join(', ')}` : `${tasks.length} of ${tasks.length} ticked`));
  rows.push(row('specification-impact, behaviour, metadata and delta inventory agree', 'needs judgment', 'the deltas below beside the accepted scenario sets'));
  const deltas = deltaTable(wt, `openspec/changes/${name}`), lost = deltas.some(l => /; LOST: /.test(l));
  rows.push(row('no strict scenario loss', lost ? 'fail' : 'needs judgment', lost ? 'a MODIFIED requirement drops an accepted scenario (LOST below)' : 'no accepted scenario dropped by name; renames are judged'));
  const inv = L.inventory(wt, name, {}), saveLinks = inv.refused ? null : Store.save(wt, name, 'links', inv);
  const collision = !inv.refused && existsSync(join(wt, inv.archived));
  const amb = inv.refused ? [] : inv.links.filter(l => l.class === 'unsupported or ambiguous'), missing = inv.refused ? [] : inv.links.filter(l => l.class === 'repository-local relative path' && !l.exists);
  rows.push(row('no unresolved or ambiguous link target, archive-path collision or unsupported syntax', inv.refused || collision || amb.length || missing.length ? 'fail' : 'pass', inv.refused ? inv.refused : collision ? `${inv.archived} exists` : amb.length || missing.length ? `${amb.length} ambiguous, ${missing.length} unresolved` : `${inv.links.length} links, rewrites precomputed`));
  rows.push(row('every incoming dependency has a durable replacement', inv.refused ? 'fail' : inv.dependencies.length ? 'needs judgment' : 'pass', inv.refused ? 'no inventory' : `${inv.incoming.length} incoming links (rewrites precomputed), ${inv.dependencies.length} executable dependencies`));
  const r = await rehearse({repo: wt, name, defaultCommit: def, gate: true, save: true, background: true, env});
  if (r.status === 'check-running') return {ok: true, output: [...out, ...rows.map(x => x), '', `pre-integration check running (log ${r.integrationCheck.log}); run this step again to read it`].join('\n'), running: true};
  if (r.saved) Store.save(wt, name, 'practice', {...Store.load(wt, name, 'practice'), checkedWorktree: worktreeTree(wt)});
  const pa = r.status === 'passed' ? 'pass' : r.mechanical || (r.whitespace?.findings ?? []).every(f => f.hint?.kind === 'completion-correctable') && r.status === 'whitespace-failed' ? 'needs judgment' : 'fail';
  rows.push(row('the practice archive passes (never bypassed)', pa, `${r.status}${pa === 'needs judgment' ? ': every cause is classed mechanical; see --step resolve-before-archive' : ''}`));
  rows.push(row('the merged-tree specs equal the default\'s own specs with the delta', r.specCombination?.status === 'passed' ? 'pass' : 'fail', r.specCombination ? r.specCombination.status : 'not computed'));
  const gs = r.integrationCheck?.status;
  const wv = checkWaiver(wt, name);
  rows.push(row('pre-integration gate is not fail or invalid-declaration (or exactly waived)', ['pass', 'none-declared'].includes(gs) ? 'pass' : wv ? 'waived' : 'fail', wv && !['pass', 'none-declared'].includes(gs) ? `${gs ?? 'not run'}; waived by acceptance entry ${numberOf(wv)}` : gs ?? 'not run (the practice archive did not pass)'));
  const since = git(repo, ['merge-base', def, ad.tip], {soft: true})?.trim();
  const ip = integratePaths({repo, tip: ad.tip, base: since ?? ad.tip, since: since ?? undefined, name});
  rows.push(row('no change-owned drift that cannot be requalified', ip.specDrift?.paths?.length ? 'needs judgment' : 'pass', ip.status !== 'ok' ? `integrate-paths: ${ip.reason}` : ip.specDrift?.paths?.length ? `spec paths changed on the default since the branch point: ${ip.specDrift.paths.join(', ')}` : 'no touched spec path changed on the default'));
  const fu = followUpRows(repo, name, {defaultRef}, sessions);
  rows.push(row('no follow-up the change raised is unconfirmed', fu.raised.length ? 'fail' : 'pass', fu.raised.map(x => x.id).join(', ') || 'none'));
  rows.push(row('no open follow-up for the change', fu.open.length ? 'fail' : 'pass', fu.open.map(x => x.id).join(', ') || 'none'));
  out.push('guards (F ready-to-archive, Blocked if):', '| guard | result | from |', '|---|---|---|', ...rows, '',
    rb.error ? `review-baseline: ${rb.error}` : renderBaseline(rb), planProgress(wt, name, env), ...deltas,
    renderRehearsal(r), ...(r.archivePath ? [] : []),
    ...(r.detail?.archive?.warnings?.length ? r.detail.archive.warnings.map(w => `warning: ${JSON.stringify(w)}`) : []),
    inv.refused ? `link-inventory: ${inv.refused}: ${inv.text}` : L.render(inv), ...(saveLinks ? [`link inventory saved: ${saveLinks}`] : []),
    ...(amb.length ? ['ambiguous links:', ...amb.map(l => `- ${l.source}:${l.line} ${l.reason}`)] : []),
    renderPaths(ip));
  const failed = rows.filter(x => x.includes('| fail |')).length;
  out.push(failed ? `${failed} guard${failed === 1 ? '' : 's'} failed: resolve what --step resolve-before-archive may, else take the blocked route.` : 'no guard failed.');
  if (gs && !CHECK_OK.includes(gs) && !wv) out.push(checkBlockerLine(wt, name, 'ready-to-archive', gs, r.integrationCheck?.log ?? r.integrationCheck?.record?.log));
  out.push(nextLine(name, 'ready-to-archive'));
  return {ok: true, output: out.join('\n'), rows, hasDelta: !deltas[0].startsWith('deltas: none')};
}

// ---- resolve-before-archive: the corrections the rehearsal classed mechanical; --apply applies only those.
const DEFAULT_UPDATE = /^Osgk-Step: resolve-before-archive default-update$/m;
export function defaultUpdates(repo, name, since) {
  const log = git(repo, ['log', '--format=%H%x00%B%x01', `${since}..refs/heads/change/${name}`], {soft: true}) ?? '';
  return log.split('\x01').map(x => x.trim()).filter(Boolean).filter(x => DEFAULT_UPDATE.test(x)).map(x => x.split('\0')[0]);
}
async function resolveBeforeArchive({repo, wt, name, ad, defaultRef, env, apply}) {
  const st = archiveState(wt, name), def = defaultTipOf(repo, defaultRef);
  if (!st.active) return {ok: true, output: [`the change is archived in its worktree at ${st.archived}: nothing to resolve before the archive (recovery.archived-change).`, nextLine(name, 'resolve-before-archive')].join('\n')};
  const r = await rehearse({repo: wt, name, defaultCommit: def, gate: false, env});
  const fixes = [];
  for (const f of r.whitespace?.findings ?? []) if (f.hint?.kind === 'completion-correctable' && f.hint.sourcePath) {
    const p = join(wt, f.hint.sourcePath), text = existsSync(p) ? readFileSync(p, 'utf8') : null; if (text === null) continue;
    const fixed = text.replace(/(\r?\n)(?:\r?\n)+$/, '$1');
    if (fixed !== text && !fixes.some(x => x.path === f.hint.sourcePath)) fixes.push({class: 'formatting: blank lines at the end of a change file', path: f.hint.sourcePath, before: text, after: fixed, removed: Buffer.byteLength(text) - Buffer.byteLength(fixed)});
  }
  const conflicts = r.status === 'merge-conflict' ? r.resolution ?? [] : [], judged = (r.whitespace?.findings ?? []).filter(f => f.hint?.kind !== 'completion-correctable');
  const updates = defaultUpdates(repo, name, ad.delivery), update = r.status === 'merge-conflict' && r.mechanical && conflicts.every(c => c.class === 'whitespace');
  const out = [`archive rehearsal (no gate): ${r.status}`];
  if (!fixes.length && !update) out.push(r.status === 'passed' ? 'nothing to resolve.' : `nothing mechanical to resolve: ${r.status}${judged.length ? ` (${judged.map(f => `${f.path}:${f.line} ${f.message}`).join('; ')})` : ''}${conflicts.length ? ` (conflicts: ${conflicts.map(c => `${c.path} ${c.class}`).join('; ')})` : ''}; take the blocked route.`);
  for (const f of fixes) out.push(`correction · ${f.class} · ${f.path}: remove ${f.removed} byte${f.removed === 1 ? '' : 's'} (${JSON.stringify(f.before.slice(-f.removed - 1))} → ${JSON.stringify(f.after.slice(-1))}); verification: the rehearsal's whitespace check no longer names it`);
  if (update) out.push(`correction · the one default update before the archive · merge ${short(def)} into change/${name}, conflicts ${conflicts.map(c => c.path).join(', ')} differing only in whitespace (kept as the change has them)${updates.length ? ` · refused: the default update before the archive was already made (${updates.map(short).join(', ')})` : ''}`);
  if (!apply) { out.push(fixes.length || update ? `apply with: ./osgk change.complete ${name} --step resolve-before-archive --apply` : '', nextLine(name, 'resolve-before-archive')); return {ok: true, output: out.filter(Boolean).join('\n'), stop: fixes.length || update ? 'a correction is listed and needs --apply' : r.status === 'passed' ? null : `nothing mechanical to resolve (${r.status})`}; }
  // the default update applies only when every conflict differs only in whitespace (RF5); otherwise nothing is applied
  if (conflicts.length && !update) return refusal('default-update-refused', 'stop', `the default update before the archive applies only when every conflict differs only in whitespace; ${conflicts.filter(c => c.class !== 'whitespace').map(c => `${c.path} (${c.class})`).join(', ')} ${conflicts.filter(c => c.class !== 'whitespace').length === 1 ? 'does' : 'do'} not. Take the blocked route. Nothing was merged or changed.`);
  for (const f of fixes) writeFileSync(join(wt, f.path), f.after);
  if (update && !updates.length) {
    const dirty = git(wt, ['status', '--porcelain', '--untracked-files=no']).trim();
    if (dirty) return refusal('dirty-worktree', 'retry-safe', `the default update merges into a clean worktree; ${wt} has changes: ${dirty.split('\n').join(', ')}. Nothing was merged.`);
    const m = git(wt, ['merge', '--no-ff', '-X', 'ours', '-m', `change.complete: the default update before the archive\n\nOsgk-From: change.complete\nOsgk-Step: resolve-before-archive default-update\nOsgk-Target: change/${name}`, def], {soft: true});
    if (m === null) { git(wt, ['merge', '--abort'], {soft: true}); return refusal('default-update-failed', 'stop', `merging ${short(def)} into change/${name} failed; it was aborted. Take the blocked route.`); }
    out.push(`applied: the default update ${short(revParse(wt, 'HEAD'))}`);
  } else if (update) return refusal('default-update-spent', 'stop', `at most one default update before the archive; ${updates.map(short).join(', ')} was it. Take the blocked route.`);
  const again = await rehearse({repo: wt, name, defaultCommit: def, gate: false, env});
  out.push(`applied ${fixes.length} formatting correction${fixes.length === 1 ? '' : 's'}${update ? ' and the default update' : ''}; the rehearsal now: ${again.status}`, `rerun --step ready-to-archive to save a practice result for the corrected state, then ${nextLine(name, 'resolve-before-archive').slice(6)}`);
  return {ok: true, output: out.join('\n')};
}

// The entry files as the branch's kit renders them, written right after the archive so that the checked tree, the completion commit and the
// integrated tree all hold them (a change that edits a rule updates the block). Idempotent, so a resumed archive-change repeats it safely.
function regenerated(wt) {
  const e = regenerateEntryFiles(wt);
  return e.skipped ? `entry files: not regenerated (${e.skipped}).` : e.changed.length ? `entry files regenerated from the branch's kit: ${e.changed.join(', ')}.` : 'entry files: already as the branch\'s kit renders them.';
}

// ---- archive-change: once, then the comparison with the saved digests, and restoration on a divergence.
async function archiveStep({repo, wt, name, defaultRef, env}) {
  const st = archiveState(wt, name), def = defaultTipOf(repo, defaultRef), out = [];
  const p = Store.load(wt, name, 'practice');
  if (!st.active && st.archived) {
    if (!p) return stepOrder('archive-change', 'ready-to-archive', `a saved practice result to compare the archived specs with, and the store has none (${Store.storePath(wt, name, 'practice')})`);
    const c = compareSynced(wt, p);
    out.push(`already archived at ${st.archived}: openspec-archive is not called again (recovery.archived-change).`, `comparison with the saved practice result: ${c.status}${c.paths?.length ? ` (${c.paths.join(', ')})` : ''}`);
    if (c.status === 'archive-divergence') { const rs = restoreSpecs(wt, {change: name, sourceRef: 'HEAD', practice: p, env}); out.push(`spec restoration: ${rs.status}${rs.reason ? `: ${rs.reason}` : ''}`); if (rs.status !== 'restored') return {ok: false, exit: 1, output: [...out, 'blocked: take the blocked route.'].join('\n')}; }
    return {ok: true, output: [...out, regenerated(wt), nextLine(name, 'archive-change')].join('\n')};
  }
  const cp = currentPractice(wt, name, def);
  if (!cp.ok) return stepOrder('archive-change', 'ready-to-archive', `a passing practice result for the current tips: ${cp.why}`);
  if (cp.practice.checkedWorktree && cp.practice.checkedWorktree !== worktreeTree(wt)) return stepOrder('archive-change', 'ready-to-archive', 'a passing practice result for the worktree as it is: it changed since the practice archive');
  const a = archiveChange({repo: wt, name, env});
  out.push(renderArchive(a));
  if (a.refused || a.class !== 'success') return {ok: false, exit: 1, output: [...out, `blocked: the archive's result is ${a.refused ?? a.class}; the reported state is kept and no link effect begins. Rerun command: ./osgk openspec-archive ${name}. Take the blocked route.`].join('\n')};
  const c = compareSynced(wt, cp.practice);
  out.push(`operations per capability: ${a.totals ? Object.entries(a.totals).map(([k, v]) => `${k} ${v}`).join(', ') : 'not reported'}`, `comparison with the saved practice result: ${c.status}`);
  if (c.status === 'archive-divergence') {
    out.push(...c.detail.map(d => `- ${d.path}: expected ${d.expected ?? 'absent'}, actual ${d.actual ?? 'absent'}`));
    const rs = restoreSpecs(wt, {change: name, sourceRef: 'HEAD', practice: cp.practice, env});
    out.push(`spec restoration: ${rs.status}${rs.reason ? `: ${rs.reason}` : ''}`, ...(rs.restored ?? []).map(x => `- ${x.action} ${x.path}`));
    if (rs.status !== 'restored') return {ok: false, exit: 1, output: [...out, 'blocked: a failed restoration is never a pass. Take the blocked route.'].join('\n')};
  } else if (c.status !== 'passed') return {ok: false, exit: 1, output: [...out, 'blocked: the comparison could not be set up, which is never a pass. Take the blocked route.'].join('\n')};
  out.push(`the change now exists only at ${archiveState(wt, name).archived}.`, regenerated(wt), nextLine(name, 'archive-change'));
  return {ok: true, output: out.join('\n')};
}

// ---- links-and-integration-check
const sameInventory = (a, b) => JSON.stringify([a.archived, a.links, a.incoming, a.dependencies]) === JSON.stringify([b.archived, b.links, b.incoming, b.dependencies]);
function applyRewrites(wt, inv) {
  const by = new Map(), applied = [], skipped = [];
  for (const l of [...inv.links, ...inv.incoming].filter(l => l.rewrite)) { const file = inv.links.includes(l) ? l.archivedSource : l.source; (by.get(file) ?? by.set(file, []).get(file)).push(l.rewrite); }
  for (const [file, rws] of by) {
    const abs = join(wt, file); if (!existsSync(abs)) return {problem: `${file} does not exist`};
    const buf = readFileSync(abs), fresh = rws.every(r => buf.subarray(r.span[0], r.span[1]).toString() === r.from);
    if (fresh) { writeFileSync(abs, L.splice(buf, rws)); applied.push(`${file} (${rws.length})`); continue; }
    // already applied by an earlier run: each rewrite's new bytes stand where the shifted span puts them
    let shift = 0, done = true;
    for (const r of [...rws].sort((x, y) => x.span[0] - y.span[0])) { if (buf.subarray(r.span[0] + shift, r.span[0] + shift + Buffer.byteLength(r.to)).toString() !== r.to) { done = false; break; } shift += Buffer.byteLength(r.to) - (r.span[1] - r.span[0]); }
    if (done) skipped.push(`${file} (${rws.length}, already applied)`); else return {problem: `${file} matches neither the saved inventory nor its applied rewrites`};
  }
  return {applied, skipped};
}
export function comparisonPassed(wt, name) {
  const st = archiveState(wt, name), p = Store.load(wt, name, 'practice');
  if (!st.archived) return {ok: false, why: 'the change is not archived in its worktree'};
  if (!p) return {ok: false, why: 'no saved practice result to compare with'};
  const c = compareSynced(wt, p);
  return c.status === 'passed' ? {ok: true, practice: p, archived: st.archived} : {ok: false, why: `the specs do not match the saved practice result (${c.status}${c.paths?.length ? `: ${c.paths.join(', ')}` : ''})`};
}
async function linksStep({repo, wt, name, defaultRef, env}) {
  const cp = comparisonPassed(wt, name);
  if (!cp.ok) return stepOrder('links-and-integration-check', 'archive-change', `archive-change's passing comparison: ${cp.why}`);
  const out = [], date = cp.archived.split('/').at(-1).slice(0, 10), headActive = readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) !== null;
  let saved = Store.load(wt, name, 'links');
  const recomputed = headActive ? inventoryAtHead(wt, name, date) : null;
  if (!saved) {
    if (!recomputed || recomputed.refused) return refusal('links-unavailable', 'stop', `no saved link inventory, and HEAD holds no pre-archive openspec/changes/${name}/ to recompute it from. Take the blocked route.`);
    saved = recomputed; out.push('no saved link inventory: it was recomputed from HEAD, the pre-archive state');
  } else if (recomputed && !recomputed.refused && !sameInventory(saved, recomputed)) return refusal('inventory-changed', 'stop', `the inventory recomputed from HEAD differs from the saved one (${Store.storePath(wt, name, 'links')}); the saved rewrites no longer describe the files. Nothing was rewritten. Take the blocked route.`);
  const ap = applyRewrites(wt, saved);
  if (ap.problem) return refusal('inventory-changed', 'stop', `${ap.problem}. Nothing more was rewritten. Take the blocked route.`);
  out.push(`link rewrites: applied ${ap.applied.join(', ') || 'none'}${ap.skipped.length ? `; skipped ${ap.skipped.join(', ')}` : ''}`);
  const v = L.verifyArchived(wt, saved);
  out.push(`link-inventory --archived: ${v.ok ? 'verified' : 'failed'} (${v.checked} repository-local links)`, ...v.problems.map(x => `- ${x}`));
  const val = O.run(['validate', '--specs', '--strict', '--json'], {cwd: wt, env}); let vs = 'unreadable';
  try { const j = JSON.parse(val.stdout); vs = `${j.items?.filter(i => i.valid).length ?? 0} of ${j.items?.length ?? 0} specs valid${val.status === 0 ? '' : ' (failed)'}`; } catch { /* unreadable */ }
  out.push(`strict validation (openspec validate --specs --strict): ${vs}`);
  const tree = worktreeTree(wt), head = revParse(wt, 'HEAD');
  const dc = spawnSync('git', ['-C', wt, 'diff', '--check', head, tree], {encoding: 'utf8'});
  out.push(`git diff --check: ${dc.status === 0 ? 'clean' : `findings\n${(dc.stdout || dc.stderr).trim()}`}`);
  out.push('the whole diff this action made (HEAD → worktree):', git(wt, ['diff', '--stat', '--find-renames', head, tree]).trim() || 'none');
  const def = defaultTipOf(repo, defaultRef), moved = def !== cp.practice.defaultCommit;
  const ip = integratePaths({repo, tip: head, base: head, since: cp.practice.defaultCommit, name});
  out.push(`default: ${short(def)}; ${moved ? `moved since the practice archive (${short(cp.practice.defaultCommit)})` : 'unchanged since the practice archive'}`, `spec drift since the practice archive: ${ip.specDrift?.paths?.length ? ip.specDrift.paths.join(', ') : 'none'}`);
  const it = integratedTree(wt, {defaultCommit: def, tree, parent: head});
  if (!it.ok) return {ok: false, exit: 1, output: [...out, `integrated tree: conflicts ${it.conflicts.join(', ')} (${it.detail}); blocked unless mechanical: take the blocked route.`].join('\n')};
  const rec = await runCheckBackground({repo: wt, name, tree: it.tree, defaultCommit: def, parent: head, practice: cp.practice, env});
  if (rec.status === 'running') return {ok: true, exit: 0, output: [...out, `integrated tree: ${it.tree}`, `pre-integration check running (log ${rec.log}); run this step again to read it`].join('\n'), running: true};
  Store.save(wt, name, 'practice', {...cp.practice, checked: {tree, integratedTree: it.tree, defaultCommit: def, head, record: rec, links: {ok: v.ok, checked: v.checked}, validation: vs, at: new Date().toISOString()}});
  out.push(`checked tree: ${tree}; integrated tree: ${it.tree}`, renderCheck(rec));
  const ok = v.ok && (['pass', 'reused', 'none-declared'].includes(rec.status) || !!checkWaiver(wt, name)) && !ip.specDrift?.paths?.length;
  out.push(ok ? nextLine(name, 'links-and-integration-check') : 'blocked: a failed link verification, a pre-integration check that is not pass or reused, or spec drift; take the blocked route.');
  if (!CHECK_OK.includes(rec.status) && !checkWaiver(wt, name)) out.push(checkBlockerLine(wt, name, 'links-and-integration-check', rec.status, rec.log));
  return {ok, exit: ok ? 0 : 1, output: out.join('\n')};
}

// ---- record-completion: drafts the completion entry from the outputs above.
const isLedger = p => /^openspec\/changes\/(?:archive\/\d{4}-\d{2}-\d{2}-)?[a-z0-9][a-z0-9.-]*\/ledger\.md$/.test(p);
export function checkedRecord(wt, name) {
  const p = Store.load(wt, name, 'practice'), c = p?.checked;
  if (!c) return {ok: false, why: 'no check record from links-and-integration-check in the store'};
  const now = worktreeTree(wt), diff = (git(wt, ['diff', '--name-only', '-z', c.tree, now]) ?? '').split('\0').filter(Boolean).filter(x => !isLedger(x));
  return diff.length ? {ok: false, why: `the worktree changed since the check outside the ledger: ${diff.join(', ')}`} : {ok: true, practice: p, checked: c};
}
// The owner's yes for the admitted delivery (D1; Change Review round 1, FI2): acceptance is never inferred. The latest
// acceptance entry with `approved: yes` whose "Delivery commit" section names `delivery`, when no later entry is a not accepted
// (an acceptance entry with another `approved`, or any entry whose route is `not accepted`). Null when there is none.
// The start admission of the completion worker (2b.5 Finding 7): the change's ledger records the owner's yes later than any no.
// The delivery it names is checked when the worker starts the action (acceptedYes).
export function acceptanceStands(wt, name) {
  const lp = ledgerPath(wt, name); if (!lp) return null;
  let es; try { es = parseRecord(readFileSync(join(wt, lp), 'utf8')).entries; } catch { return null; }
  let yes = -1, no = -1;
  es.forEach((e, i) => { if ((get(e, 'kind') === 'acceptance' && get(e, 'approved') !== 'yes') || get(e, 'route') === 'not accepted') no = i; else if (get(e, 'kind') === 'acceptance' && get(e, 'approved') === 'yes') yes = i; });
  return yes > no ? es[yes] : null;
}
// The acceptance entry that waives the pre-integration check (owner-stops-by-turn, task 7.2): it stands (acceptanceStands), its header
// property `pre-integration-check` is `waived`, and its Approval section holds the owner's words (not empty). A line in the body is no
// waiver. Null when there is none.
export function checkWaiver(wt, name) {
  const e = acceptanceStands(wt, name); if (!e) return null;
  if (String(get(e, 'pre-integration-check') ?? '').trim() !== 'waived') return null;
  return sectionLines(body(e), 'Approval').join('').trim() ? e : null;
}
// The integration mode the acceptance stop shows: local-only on a remote that is not GitHub, else the installed policy's mode.
export const integrationModeOf = repo => notGitHub(repo, 'origin') ? 'local-only' : integrationMode(repo).mode;
export function acceptedYes(wt, name, delivery) {
  const lp = ledgerPath(wt, name); if (!lp || !delivery) return null;
  let es; try { es = parseRecord(readFileSync(join(wt, lp), 'utf8')).entries; } catch { return null; }
  const isNo = e => (get(e, 'kind') === 'acceptance' && get(e, 'approved') !== 'yes') || get(e, 'route') === 'not accepted';
  const names = e => (sectionLines(body(e), 'Delivery commit').join(' ').match(/\b[0-9a-f]{7,40}\b/g) ?? []).some(h => delivery.startsWith(h));
  let yes = -1, no = -1;
  es.forEach((e, i) => { if (isNo(e)) no = i; else if (get(e, 'kind') === 'acceptance' && get(e, 'approved') === 'yes' && names(e)) yes = i; });
  return yes > no ? es[yes] : null;
}
// Task 7.1 (decision 9): after a correction routed behind an acceptance, the delivery review that passed the new delivery names no
// invalidated accepted claim (`acceptance-invalidated: none`): the command appends the acceptance entry copied from the earlier one,
// naming the new delivery and that review entry, and citing the earlier entry's number and the owner's words. Called at one site:
// the planner's change.complete start. Returns {carried: <entry number>, from: <earlier number>, review: <number>} or null.
export function carryAcceptance({wt, name, delivery}) {
  const lp = ledgerPath(wt, name); if (!lp || !delivery || acceptedYes(wt, name, delivery)) return null;
  let rec; try { rec = parseRecord(readFileSync(join(wt, lp), 'utf8')); } catch { return null; }
  const es = rec.entries, at = es.map((e, i) => [e, i]).filter(([e]) => get(e, 'kind') === 'acceptance' || get(e, 'route') === 'not accepted').at(-1);
  if (!at || get(at[0], 'kind') !== 'acceptance' || get(at[0], 'approved') !== 'yes') return null;
  const [earlier, ei] = at, hit = h => h && delivery.startsWith(h);
  if ((sectionLines(body(earlier), 'Delivery commit').join(' ').match(/\b[0-9a-f]{7,40}\b/g) ?? []).some(hit)) return null;
  if (!es.slice(ei + 1).some(e => get(e, 'kind') === 'review disposition' && /^(rework|correct)/i.test(String(get(e, 'route') ?? '').trim()))) return null;
  const rv = es.slice(ei + 1).filter(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.delivery' && get(e, 'result') === 'pass' && hit(sectionSha(e, 'reviewed commit'))).at(-1);
  if (!rv || String(get(rv, 'acceptance-invalidated') ?? '').trim() !== 'none') return null;
  const n = Math.max(0, ...es.map(e => Number(numberOf(e)) || 0)) + 1, r = numberOf(rv), words = sectionLines(body(earlier), 'Approval').join('\n').trim();
  const ev = [...new Set(String(get(rv, 'of') ?? '').match(/\d+/g) ?? [])].filter(x => x !== String(r));
  const copy = JSON.parse(JSON.stringify(earlier)); setHeader(copy, 'entry', String(n));
  setHeader(copy, 'of', `review ${r}${ev.length ? `; evidence ${ev.join(', ')}` : ''}`); setHeader(copy, 'date', new Date().toISOString().slice(0, 10));
  if (words) setHeader(copy, 'authority', words.split('\n')[0]);
  copy.pre = copy.pre.map(l => /^# \d+ ·/.test(l) ? l.replace(/^# \d+/, `# ${n}`) : l);
  const sec = (txt, heading, repl) => { const ls = txt.split('\n'), a = ls.findIndex(l => l.trimEnd() === `## ${heading}`); if (a < 0) return `${txt.replace(/\n+$/, '')}\n\n## ${heading}\n${repl}\n`; let b = ls.findIndex((l, i) => i > a && /^## /.test(l)); if (b < 0) b = ls.length; return [...ls.slice(0, a + 1), repl, '', ...ls.slice(b)].join('\n').replace(/\n+$/, '\n'); };
  let text = body(earlier).replace(/^/, '');
  text = sec(text, 'Delivery commit', `${delivery}, review entry ${r}`);
  text = sec(text, 'Approval', `Carried from acceptance entry ${numberOf(earlier)} (change.complete, no invalidated accepted claim: review entry ${r} records acceptance-invalidated: none). The owner's words there: ${words || 'none'}`);
  copy.rest = ['', ...text.replace(/\n+$/, '').split('\n')];
  appendFileSync(join(wt, lp), `\n---\n\n${serializeEntry(copy)}\n`);
  return {carried: n, from: numberOf(earlier), review: r};
}
// Task 5.1 (decision 4): the skeleton of a completion's success measures from the intent's numbered measures at the delivery commit:
// one line per measure, left for the agent to say confirmed (with what) or pending (what real use will show, and when it is read).
export function measuresSkeleton({repo, name, ad, defaultRef}) {
  let intent = ''; try { intent = chainRead(repo, `change ${name}`, {...(defaultRef ? {defaultRef} : {}), at: ad.delivery})?.idea?.intent?.body ?? ''; } catch { /* read below as none */ }
  return measuresFrom(intent);
}
export function measuresFrom(intent) {
  let sec = sectionLines(intent, 'Success measures'); if (!sec.join('').trim()) sec = sectionLines(intent, 'Measures of success');
  const items = []; for (const l of sec) { const m = /^\s*(\d+)[.)]\s+(.*)$/.exec(l); if (m) items.push({n: m[1], text: m[2].trim()}); else if (items.length && l.trim()) items.at(-1).text += ` ${l.trim()}`; }
  if (!items.length) return {pending: 'none', text: 'none: the intent names no numbered success measure. (written by change.complete)'};
  return {pending: '<the numbers of the measures below recorded pending, or none>', text: [...items.map(i => `${i.n}. ${i.text.length > 160 ? `${i.text.slice(0, 159).trimEnd()}…` : i.text}\n   <confirmed, with what confirmed it; or pending, with what real use will show and when it is read>`), '(the measures are listed by change.complete; write each result)'].join('\n')};
}
export function draftCompletion({repo, wt, name, ad, cr, defaultRef, session, acceptance}) {
  const lp = ledgerPath(wt, name), text = readFileSync(join(wt, lp), 'utf8'), es = parseRecord(text).entries, head = new Set(parseRecord(readAt(wt, 'HEAD', lp) ?? readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) ?? '').entries.map(e => numberOf(e)));
  const drafted = es.find(e => get(e, 'kind') === 'completion' && !head.has(numberOf(e)));
  if (drafted) return {existing: true, number: numberOf(drafted), path: lp};
  const p = cr.practice, c = cr.checked, rec = c.record, n = Math.max(0, ...es.map(e => Number(numberOf(e)) || 0)) + 1, ic = p.integrationCheck;
  const wv = checkWaiver(wt, name), check = r => wv && !['pass', 'reused', 'none-declared'].includes(r.status) ? `pre-integration check: waived (acceptance entry ${numberOf(wv)})` : r.status === 'none-declared' ? 'pre-integration check: none declared' : r.status === 'reused' ? `pre-integration check: reused from ${r.reusedFrom}, on the integrated tree ${c.integratedTree} (${r.reason})` : `pre-integration check: ${r.status} on tree ${r.treeId}${r.runs?.length ? ` (${r.runs.map(x => `${x.declarationFrom ?? '?'} declaration: ${x.status}`).join('; ')})` : ''}${r.reuse ? `; reuse not applied: ${r.reuse.reason}` : ''}`;
  const sm = measuresSkeleton({repo, name, ad, defaultRef});
  const entry = buildEntry(catalogue(), {record: 'change-ledger', kind: 'completion', target: {change: name}, number: n,
    fields: {action: 'change.complete', route: 'pending', session: session ?? 'unknown', source: `the step outputs of change.complete for change ${name}`, purpose: 'Record completion before the archived route\'s commit',
      authority: acceptance ?? '<the owner\'s yes at owner-acceptance>', base: revParse(wt, 'HEAD'), summary: `change ${name} archived at ${archiveState(wt, name).archived}; ${check(rec)}`},
    props: {pending: sm.pending},
    body: [
    '## Binding and checkpoints', `Repository ${repo}; change ${name}; branch change/${name}; tip at entry ${ad.tip}. Delivery commit accepted: ${ad.delivery} (review.delivery entry ${ad.review.number}). Default tip read for the practice archive: ${p.defaultCommit}; for the last pre-integration check: ${c.defaultCommit}.`, '',
    '## Practice archive and corrections', `Practice archive: ${p.status} at ${p.headCommit} on the default ${p.defaultCommit}; archive path ${p.archivePath}; spec combination ${p.specCombination?.status ?? 'not computed'}. Saved practice result: ${Store.storePath(wt, name, 'practice')}. Corrections: <each correction proved mechanical, with its class, differences and verification, or none>.`, '',
    '## Archive', `Archived at ${archiveState(wt, name).archived}. Synchronized specs: ${Object.keys(p.syncedSpecs ?? {}).join(', ') || 'none'}; the comparison with the practice archive's saved digests passed. Links: verified from the archived location (${c.links?.checked ?? 0} repository-local links). Validation: ${c.validation}.`, '',
    '## Pre-integration check', `Before the archive: ${check({...ic, treeId: ic?.treeId})}. Integrated tree ${c.integratedTree} (checked tree ${c.tree}): ${check(rec)}. It covers everything that is integrated except this ledger.`, '',
    '## Integration', `Target: ${defaultRef} at ${c.defaultCommit}; mode: ${integrationModeOf(repo)}.`, '',
    '## Success measures', sm.text, '',
    '## Recovery', 'Not applicable.', ''].join('\n')});
  appendFileSync(join(wt, lp), `\n---\n\n${entry}`);
  return {existing: false, number: n, path: lp, text: entry};
}
async function recordStep({repo, wt, name, ad, defaultRef, env, session, sessions = null}) {
  const cr = checkedRecord(wt, name);
  if (!cr.ok) return stepOrder('record-completion', 'links-and-integration-check', `a check record for the tree as it stands: ${cr.why}`);
  const lp = ledgerPath(wt, name);
  const acc = acceptedYes(wt, name, ad.delivery);
  const d = draftCompletion({repo, wt, name, ad, cr, defaultRef, session, acceptance: acc ? `the owner's yes recorded in acceptance entry ${numberOf(acc)}` : null});
  const out = [d.existing ? `a drafted completion entry ${d.number} is already in ${d.path}; it was not drafted again.` : `drafted completion entry ${d.number} in ${d.path} (route pending):`, ...(d.text ? [d.text] : []),
    'the agent adds: the result of each success measure listed (confirmed or pending), the pending line when measures are listed, and the corrections.'];
  const fu = followUpRows(repo, name, {defaultRef}, sessions);
  if (fu.raised.length || fu.open.length) {
    out.push('follow-ups found now, after ready-to-archive (do not take the archived route):', renderList([...fu.raised, ...fu.open]), `take the blocked route: ./osgk change.complete --route blocked; the answers are owner questions at owner-acceptance on re-entry (recovery.archived-change).`);
    return {ok: false, exit: 1, output: out.join('\n')};
  }
  out.push('follow-ups: none unconfirmed or open.', nextLine(name, 'record-completion'));
  return {ok: true, output: out.join('\n')};
}

// One step. opts: {place, name, step, apply, defaultRef, env, session}. Returns {ok, output, exit} or a refusal.
export async function runStep({ad, repo, name, step, apply = false, defaultRef, env = process.env, session = null, sessions = null}) {
  if (!STEPS.includes(step)) return refusal('unknown-step', 'retry-safe', `"${step}" is not a step of change.complete; the steps are ${STEPS.join(', ')}.`);
  if (apply && step !== 'resolve-before-archive') return refusal('unknown-option', 'retry-safe', '--apply belongs to --step resolve-before-archive.');
  // 2b.8 (2b.7 defect 1): after the completion commit, while no successor entry is drafted and the default has not moved past
  // its checked default, every step is refused: rerunning them drafts a successor entry and a second completion commit
  const tip = revParse(ad.wt, 'HEAD');
  if (isCompletionCommit(repo, tip, name) && !draftedCompletion(ad.wt, name)) {
    const ce = completionEntryAt(repo, tip, name), dt = defaultRef ? revParse(repo, defaultRef) : null;
    const moved = ce.ok && ce.checkedDefault && dt && dt !== ce.checkedDefault && !isAncestor(repo, tip, dt);
    if (!moved) return refusal('completion-committed', 'retry-safe', `change/${name} is at its completion commit ${short(tip)}: the steps are done and are not rerun. Re-run the route: ./osgk change.complete ${name} --route archived (on a remote that is not GitHub it takes the local-only grant from the acceptance entry, with no --approval); it makes no second completion commit. Nothing was written.`);
  }
  const o = {repo, wt: ad.wt, name, ad, defaultRef, env, apply, session, sessions};
  const r = await ({'ready-to-archive': readyToArchive, 'resolve-before-archive': resolveBeforeArchive, 'archive-change': archiveStep, 'links-and-integration-check': linksStep, 'record-completion': recordStep})[step](o);
  return r.ok === false && r.code ? r : {...r, output: `change.complete --step ${step} · change ${name}\n${r.output}`};
}

// The blocked route of change.complete needs a drafted blocker entry (kind blocker) not in HEAD, as the other actions' blocked routes
// do (rule blocked-route). Returns the refusal text, or null.
export function blockerCheck(wt, name) {
  const lp = ledgerPath(wt, name); if (!lp) return null;
  let now = [], was = []; try { now = parseRecord(readFileSync(join(wt, lp), 'utf8')).entries; } catch { /* the route's own draft check reports it */ }
  try { was = parseRecord(readAt(wt, 'HEAD', lp) ?? readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) ?? '').entries; } catch { /* none */ }
  const old = new Set(was.map(e => `${numberOf(e)}`));
  if (now.some(e => get(e, 'kind') === 'blocker' && !old.has(`${numberOf(e)}`))) return null;
  return `no-blocker-entry (retry-safe): ${lp} has no drafted blocker entry. Draft it, then take the route again: ./osgk record-header --file ${lp} --record change-ledger --kind blocker --step <the step that stopped> --body-file - (what stopped, what was tried, the best explanation, what would unblock it, the remaining work). Nothing was committed.`;
}
// ---- the blocked route after archive-change (D1): the commit carries the action's own effects as they are.
export function ownDirtyPaths(wt, name) {
  const st = archiveState(wt, name), p = Store.load(wt, name, 'practice'), links = Store.load(wt, name, 'links');
  const specs = new Set(Object.keys(p?.syncedSpecs ?? {})), sources = new Set([...(links?.incoming ?? [])].filter(l => l.rewrite).map(l => l.source));
  const drafts = new Set(draftPaths(wt)), dirty = git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all']).split('\0').filter(Boolean).map(l => l.slice(3)).filter(x => !drafts.has(x));
  const own = x => (st.archived && x.startsWith(`${st.archived}/`)) || x.startsWith(`openspec/changes/${name}/`) || specs.has(x) || sources.has(x) || (isEntryFile(x) && isRegenerated(wt, x));   // archive-change's own regeneration; a hand edit is not
  return {archived: st.archived, dirty, other: dirty.filter(x => !own(x))};
}
export function prepareArchivedBlocked({wt, name, label, routeName}) {
  const o = ownDirtyPaths(wt, name);
  if (o.other.length) return {refusal: `scope (stop): after archive-change the blocked route commits only the action's own effects (the archive folder, the specs the archive touched, the applied rewrites' sources and the ledger); ${o.other.join(', ')} ${o.other.length === 1 ? 'is' : 'are'} not among them. Nothing was committed.`};
  const lp = `${o.archived}/ledger.md`, abs = join(wt, lp), files = [];
  const text = readFileSync(abs, 'utf8'); let rec; try { rec = parseRecord(text); } catch (e) { return {refusal: `draft-invalid (retry-safe): ${lp}: ${e.message}. Nothing was committed.`}; }
  const errs = validateRecord(rec, catalogue());
  if (errs.length) return {refusal: `draft-invalid (retry-safe): ${lp}: ${errs[0]}. Nothing was committed.`};
  const before = readAt(wt, 'HEAD', lp) ?? readAt(wt, 'HEAD', `openspec/changes/${name}/ledger.md`) ?? '', old = new Set(parseRecord(before).entries.map(e => `${numberOf(e)}`));
  const added = rec.entries.filter(e => !old.has(`${numberOf(e)}`));
  for (const e of added) if (get(e, 'action') !== label.action || get(e, 'change') !== name) return {refusal: `entry-elsewhere (retry-safe): ${lp} entry ${numberOf(e)} names action ${get(e, 'action')} and change ${get(e, 'change') ?? 'none'}, not ${label.action} and change ${name}. Nothing was committed.`};
  for (const e of added) if (get(e, 'route') === 'pending') setHeader(e, 'route', routeName);
  files.push({path: lp, abs, original: text, after: serializeRecord(rec), added: added.map(e => `${get(e, 'record')}/${get(e, 'kind')}`)});
  for (const x of o.dirty.filter(x => x !== lp)) files.push({path: x, abs: join(wt, x), deleted: true, work: true, added: []});
  return {files};
}

// ---- --run: the steps in order in one call (change fewer-mechanical-steps, decision 1). Each step is the same function --step calls, so each keeps
// its own checks; the chain adds only where to start, where to stop and the wait for the background check.
const ALWAYS_JUDGED = ['specification-impact, behaviour, metadata and delta inventory agree', 'no strict scenario loss'];
const parseRows = rows => (rows ?? []).map(x => /^\| (.*?) \| (pass|fail|needs judgment|waived) \| (.*) \|$/.exec(x)).filter(Boolean).map(m => ({guard: m[1], verdict: m[2], why: m[3]}));
const startStep = (wt, name) => {
  const st = archiveState(wt, name);
  if (st.active) return 'ready-to-archive';
  return checkedRecord(wt, name).ok ? 'record-completion' : 'archive-change';
};
const sleepMs = ms => new Promise(r => setTimeout(r, ms));
// opts: {ad, repo, name, judged, defaultRef, env, session, sessions, pollMs, limitMs, now}. Returns {ok, exit, output} or a refusal ({ok: false, code, message}).
export async function runAll({ad, repo, name, judged = false, defaultRef, env = process.env, session = null, sessions = null, pollMs = 5000, limitMs = 100000, now = Date.now}) {
  const t0 = now(), wt = ad.wt, out = [], done = [];
  const finish = (ok, exit, tail) => ({ok, exit, output: [...out, '', `change.complete --run · change ${name}`, ...done.map(d => `- ${d}`), ...tail].join('\n')});
  let i = STEPS.indexOf(startStep(wt, name)), waited = false;
  while (i < STEPS.length) {
    const step = STEPS[i];
    if (now() - t0 >= limitMs) return finish(true, 0, [checkRunning(wt, name) ? `check still running (log ${Store.load(wt, name, 'check-run')?.log ?? 'unknown'}): run ./osgk change.complete ${name} --run again; it resumes at ${step}` : `run ./osgk change.complete ${name} --run again; it resumes at ${step}`]);
    const r = await runStep({ad, repo, name, step, apply: false, defaultRef, env, session, sessions});
    if (r.code) return out.length || done.length ? finish(false, 1, [`stopped at ${step}: ${r.message}`]) : r;
    out.push(r.output);
    if (r.running) {
      done.push(`${step}: the pre-integration check is running`);
      while (checkRunning(wt, name)) {
        if (now() - t0 >= limitMs) return finish(true, 0, [`check still running (log ${Store.load(wt, name, 'check-run')?.log ?? 'unknown'}): run ./osgk change.complete ${name} --run again; it resumes at ${step}`]);
        await sleepMs(pollMs); waited = true;
      }
      continue;
    }
    if (r.ok === false) return finish(false, r.exit ?? 1, [`stopped at ${step}: it did not pass; take the blocked route (rule blocked-route) unless the output above names a correction.`]);
    done.push(`${step}: done`);
    if (step === 'ready-to-archive' && r.rows) {
      const rows = parseRows(r.rows), failed = rows.filter(x => x.verdict === 'fail');
      const judge = rows.filter(x => x.verdict === 'needs judgment' && (r.hasDelta || !ALWAYS_JUDGED.includes(x.guard)));
      if (failed.length) return finish(false, 1, [`stopped after ${step}: ${failed.length} guard row${failed.length === 1 ? '' : 's'} failed (${failed.map(x => x.guard).join('; ')}). Nothing was archived. Resolve what --step resolve-before-archive may, else record the blocker and take the blocked route:`, `./osgk record-header --file ${ledgerPath(wt, name) ?? `openspec/changes/${name}/ledger.md`} --record change-ledger --kind blocker --step ${step} --body-file -`]);
      if (judge.length && !judged) return finish(true, 0, [`stopped after ${step}: ${judge.length} row${judge.length === 1 ? '' : 's'} need${judge.length === 1 ? 's' : ''} your judgment (${judge.map(x => x.guard).join('; ')}). Nothing was archived. Judge each against the report above; when none has a finding, run ./osgk change.complete ${name} --run --judged (a finding is a blocker: record it and take the blocked route).`]);
    }
    if (r.stop) return finish(true, 0, [`stopped after ${step}: ${r.stop}. Nothing further ran; ${/--apply/.test(r.stop) ? `run ./osgk change.complete ${name} --step resolve-before-archive --apply, then ./osgk change.complete ${name} --run` : 'take the blocked route'}.`]);
    i++;
  }
  return finish(true, 0, [`all five steps ran${waited ? ' (the call waited for the check)' : ''}; ${nextLine(name, 'record-completion')}`]);
}

// ---- --status: where the completion stands, reading only.
export function completionStatus({ad, name}) {
  const wt = ad.wt, st = archiveState(wt, name), archived = !!st.archived && !st.active;
  const recorded = archived && (checkedRecord(wt, name).ok);
  const drafted = draftedCompletion(wt, name);
  const state = {'ready-to-archive': archived, 'resolve-before-archive': archived, 'archive-change': archived, 'links-and-integration-check': recorded, 'record-completion': !!drafted};
  const next = STEPS.find(s => !state[s]) ?? null, run = Store.load(wt, name, 'check-run');
  const check = !run ? 'no check run recorded' : checkRunning(wt, name) ? `running (log ${run.log})` : `finished (log ${run.log})`;
  return {output: [`change.complete --status · change ${name}`, ...STEPS.map(s => `${state[s] ? 'done' : s === next ? 'next' : 'not reached'}: ${s}`), `pre-integration check: ${check}`, next ? `next: ./osgk change.complete ${name} --run` : 'every step is done: take the archived route (./osgk change.complete --route archived).'].join('\n')};
}
