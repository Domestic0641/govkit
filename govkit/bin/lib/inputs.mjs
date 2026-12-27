// Derived repository facts and hand-input blocks from committed records and git (read-only).
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {git, defaultRef, readAt, readListed, listAt, listEntriesAt, revParse, commitOf, codeTree, worktreesOf, isAncestor} from './git-store.mjs';
import {readRecord, listRecordEntries} from './store.mjs';
import {parseLedger} from './records.mjs';
import {NAME, ACTIONS, CHANGE_PREFIX, requirementsFile, draftsDir, planLedger} from './paths.mjs';
import {resolveArtifactAt, CHANGE_DRAFT} from './change-artifact.mjs';
import {parsePlan, follows, parseRequirements, placeholdersOf, assignmentOf, pathIn, scenariosOf} from './plan.mjs';
import {requirementChanges} from './complete-core.mjs';
import {isIntentYes} from './target-core.mjs';
import {orderOf, standardsFor as planStandardsFor} from './inputs-core.mjs';
import {parsePriorities, PRIORITIES_FILE} from './priorities-core.mjs';
import {hv} from './target-core.mjs';
export {levelText, itemLines, firstReady} from './inputs-core.mjs';

const readJson = p => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };
const readWorktreeAt = (repo, _, p) => { try { return readFileSync(join(repo, p), 'utf8'); } catch { return null; } };

export function standardsFor(text, {tasks} = {}) {
  if (tasks === undefined || text === null) return planStandardsFor(text);
  const whole = parsePlan(text), paths = whole.tasks.filter(t => tasks.includes(t.n)).flatMap(t => t.write ?? t.steps.map(s => s.file).filter(Boolean)).map(p => typeof p === 'object' ? p.path : p);
  const tests = paths.some(p => /(?:^|\/)(?:tests?\/|[^/]*\.(?:test|spec)\.)/i.test(p));
  const docs = paths.some(p => /\.(?:md|txt)$/i.test(p) || /^(?:docs|capabilities)\//.test(p));
  return planStandardsFor(`# Intent\n\n## Strategy check\n${whole.intent?.strategy ?? ''}\n\n## Target shape\n${whole.intent?.targetShape ?? ''}\n\n# Plan\n\n## Tasks\n\n### Tests\n${tests ? '- tests changed' : '- none'}\n\n### Documentation\n${docs ? '- documentation changed' : '- none'}\n\n### 1. Scoped\nWrite: ${paths.map(p => `\`${p}\``).join(', ') || 'none'}\n`);
}

export function holdsFor(repo, name) {
  const p = parsePlan(planText(repo, name) ?? '');
  return p.ratings?.present ? follows(p).holds : null;
}

// The placeholders of the change.md template, which a plan must not still hold.
export const templatePlaceholders = kitRoot => placeholdersOf(readFileSync(join(kitRoot, 'records', 'change.md'), 'utf8'));
export const today = () => new Date().toISOString().slice(0, 10);
export const sessionOf = env => env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? env.ANTIGRAVITY_CONVERSATION_ID ?? env.PASEO_AGENT_ID ?? 'unknown';

// ---- git facts
export const primaryTop = repo => worktreesOf(repo)[0]?.path ?? repo;
export function defaultOrHead(repo) {
  let ref;
  try { ref = defaultRef(repo); } catch { return commitOf(primaryTop(repo), 'HEAD') ?? 'HEAD'; }
  const m = /^(?:refs\/remotes\/)?([^/]+)\/(.+)$/.exec(ref);
  if (!m || commitOf(repo, `refs/remotes/${m[1]}/${m[2]}`) === null) return ref;
  const local = `refs/heads/${m[2]}`;
  if (commitOf(repo, local) === null) return ref;
  return git(repo, ['merge-base', '--is-ancestor', ref, local], {soft: true}) !== null ? m[2] : ref;
}
export function defaultPair(repo) {
  let ref;
  try { ref = defaultRef(repo); } catch { return null; }
  const m = /^(?:refs\/remotes\/)?([^/]+)\/(.+)$/.exec(ref);
  if (!m) return null;
  const remote = `refs/remotes/${m[1]}/${m[2]}`, local = `refs/heads/${m[2]}`;
  return revParse(repo, remote) && revParse(repo, local) ? {local, remote, name: m[2], remoteName: `${m[1]}/${m[2]}`} : null;
}
export function defaultDiverged(repo) {
  const p = defaultPair(repo);
  if (!p) return null;
  return isAncestor(repo, p.local, p.remote) || isAncestor(repo, p.remote, p.local) ? null : p;
}
export const shortRef = (repo, ref) => git(repo, ['rev-parse', '--short', ref], {soft: true})?.trim() || 'none';
export const worktreeOf = (repo, branch) => worktreesOf(repo).find(w => w.branch === branch)?.path ?? null;

// ---- capabilities (capabilities/<name>.md on the default branch) and queued changes (plans/<id>/change.md on the records branch)
export const capabilityNames = (repo, ref = defaultOrHead(repo)) => listAt(repo, ref, 'capabilities').map(p => /^capabilities\/([^/]+)\.md$/.exec(p)?.[1]).filter(n => n && NAME.test(n)).sort();
export const requirementsAt = (repo, ref, c) => parseRequirements(readAt(repo, ref, requirementsFile(c)) ?? '').requirements;
const queuedPlans = entries => [...entries.keys()].map(p => ({p, id: /^plans\/([^/]+)\/change\.md$/.exec(p)?.[1]})).filter(x => x.id && NAME.test(x.id));
const queuedPaths = entries => queuedPlans(entries).flatMap(x => [x.p, planLedger(x.id)]);
const ledgersIn = entries => [...entries.keys()].map(p => ({p, id: /^plans\/([^/]+)\/ledger\.md$/.exec(p)?.[1]})).filter(x => x.id);
const archivedLedgers = (entries, known) => ledgersIn(entries).filter(x => !known.includes(x.id));
const isAcceptedLedger = text => { try { return parseLedger(text ?? '').entries.some(e => hv(e, 'kind') === 'completion' && hv(e, 'outcome') === 'accepted'); } catch { return false; } };
function deliveredRefs(repo, ref) {
  const pair = defaultPair(repo);
  return uniqueRefs(repo, [ref, ...(pair ? [pair.local, pair.remote] : [])]);
}
function deliveredAtRefs(repo, refs) {
  const out = [];
  for (const at of refs) {
    const entries = listEntriesAt(repo, at, 'plans');
    const ledgers = ledgersIn(entries);
    const texts = readListed(repo, entries, ledgers.map(x => x.p));
    for (const {p, id} of ledgers) if (isAcceptedLedger(texts.get(p))) out.push(id);
  }
  return out;
}
// The refs in order, without a second name for a commit already listed; one that does not resolve stays, so that its read reports it.
function uniqueRefs(repo, refs) {
  const seen = new Set(), out = [];
  for (const r of refs) {
    if (!r) continue;
    const key = git(repo, ['rev-parse', '--verify', '--quiet', r], {soft: true})?.trim() || r;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(r);
  }
  return out;
}
// id → {text, plan, status} for each queued change on the records branch.
export function queuedOf(repo, {entries = listRecordEntries(repo, 'plans'), texts} = {}) {
  const ids = queuedPlans(entries);
  const byPath = texts ?? readListed(repo, entries, queuedPaths(entries));
  const out = {};
  for (const {p, id} of ids) {
    const text = byPath.get(p) ?? null, plan = parsePlan(text);
    out[id] = {text, plan, status: plan.intent?.status ?? '', base: approvalBase(byPath.get(planLedger(id)) ?? null)};
  }
  return out;
}
// The names of the changes accepted at ref (their ledgers hold an accepted completion).
export function deliveredIds(repo, ref, {recordEntries = listRecordEntries(repo, 'plans'), recordTexts, refs = deliveredRefs(repo, ref), known = deliveredAtRefs(repo, refs)} = {}) {
  const out = [...known];
  // With records.archive_plans on, an accepted plan's ledger lives on the records branch.
  const archived = archivedLedgers(recordEntries, out);
  const archivedTexts = recordTexts ?? readListed(repo, recordEntries, archived.map(x => x.p));
  for (const {p, id} of archived) if (isAcceptedLedger(archivedTexts.get(p))) out.push(id);
  // The owner's acceptance writes no completion entry, so an accepted completion commit on the default branch counts too.
  for (const at of refs) for (const body of (git(repo, ['log', '-F', '--grep=Govkit-Route: accepted', '--format=%B%x1e', at], {soft: true}) ?? '').split('\x1e')) {
    const lines = body.split('\n').map(l => l.trim()), target = lines.map(l => /^Govkit-Target: plan (\S+)$/.exec(l)?.[1]).find(Boolean);
    if (target && lines.includes('Govkit-Action: completion') && lines.includes('Govkit-Route: accepted')) out.push(target);
  }
  return [...new Set(out)];
}
export function resolveDraftIn(dir) {
  const path = join(dir, CHANGE_DRAFT);
  return existsSync(path) ? {path, rel: CHANGE_DRAFT, text: readFileSync(path, 'utf8')} : null;
}
export const planText = (repo, plan) => resolveArtifactAt((r, p) => readWorktreeAt(repo, r, p), 'worktree', plan)?.text ?? null;
export function endedOn(repo, ref, plan) {
  const out = git(repo, ['log', '--topo-order', '-1', '--format=%B', `--grep=^Govkit-Target: plan ${plan}$`, ref], {soft: true});
  if (!out) return null;
  const t = Object.fromEntries(out.split('\n').map(l => /^Govkit-(Route|To): (.*)$/.exec(l)).filter(Boolean).map(m => [m[1].toLowerCase(), m[2]]));
  return t.route && !['findings', 'blocked'].includes(t.route) && t.to && !ACTIONS.includes(t.to) ? t.route : null;
}
// The accepted completion commit of a plan for a branch tip, on `at`: its Govkit-Tip is the tip or, when it has none, the tip
// is its second or a later parent (merges by v0.5.0). null when there is none, so a reused name is not taken as accepted.
export function completionOfTip(repo, at, plan, tip) {
  const need = ['Govkit-Action: completion', 'Govkit-Route: accepted', `Govkit-Target: plan ${plan}`];
  for (const rec of (git(repo, ['log', '--topo-order', '-F', `--grep=${need[2]}`, '--format=%H%x00%P%x00%B%x1e', at], {soft: true}) ?? '').split('\x1e')) {
    const [id, parents = '', body = ''] = rec.replace(/^\n/, '').split('\x00'), lines = body.split('\n').map(l => l.trim()), said = lines.find(l => l.startsWith('Govkit-Tip: '));
    if (id && need.every(x => lines.includes(x)) && (said ? said === `Govkit-Tip: ${tip}` : parents.split(' ').slice(1).includes(tip))) return id;
  }
  return null;
}
export function openPlans(repo) {
  const out = [];
  for (const ref of (git(repo, ['for-each-ref', '--format=%(refname)', `refs/heads/${CHANGE_PREFIX}`], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const plan = ref.slice(`refs/heads/${CHANGE_PREFIX}`.length);
    if (!NAME.test(plan)) continue;
    const wt = worktreeOf(repo, `${CHANGE_PREFIX}${plan}`), committedArtifact = resolveArtifactAt((r, p) => readAt(repo, r, p), ref, plan);
    let text = committedArtifact?.text ?? null;
    const committed = text !== null;
    if (text === null && wt) text = planText(wt, plan);
    const start = wt ? readJson(join(wt, draftsDir(plan), '.start.json')) : null;
    const own = git(repo, ['rev-list', '--count', `${defaultOrHead(repo)}..${ref}`], {soft: true});
    const stage = !committed && own !== null && Number(own.trim()) === 0 && start && !start.approved && start.stage === 'meaning' ? 'meaning' : 'open';
    // Only the branch's own commits end it, so a reused name does not read an earlier change's ending.
    const def = defaultOrHead(repo), ended = completionOfTip(repo, def, plan, commitOf(repo, ref)) ? 'accepted' : endedOn(repo, `${def}..${ref}`, plan);
    out.push({plan, text, committed, worktree: wt, stage, ended});
  }
  return out;
}

// The base an Intent was approved at: the `base:` of the ledger's last Intent approval, else its first approval ('none' with neither).
export function approvalBase(ledgerText) {
  let all = []; try { all = parseLedger(ledgerText ?? '').entries.filter(e => hv(e, 'kind') === 'approval'); } catch { /* none */ }
  const e = all.findLast(isIntentYes) ?? all[0];
  return (e && hv(e, 'base')) || 'none';
}
const sameReq = (a, b) => !!a && !!b && JSON.stringify([a.name, a.removed, a.sentence, a.scenarios]) === JSON.stringify([b.name, b.removed, b.sentence, b.scenarios]);
// The requirements a change changes or removes that differ at ref from its approval base: applying it would overwrite them.
export function driftOf(repo, plan, base, ref) {
  const ops = (plan.capabilities ?? []).flatMap(c => c.ops.filter(o => o.op !== 'add').map(o => ({c: c.name, n: o.n})));
  if (!ops.length) return [];
  const at = base && base !== 'none' ? revParse(repo, base) : null;
  if (!at) return [`its Intent approval base "${base || 'none'}" is not a commit of this repository`];
  return ops.filter(({c, n}) => { const now = requirementsAt(repo, ref, c).find(r => r.n === n); return now && !sameReq(requirementsAt(repo, at, c).find(r => r.n === n), now); })
    .map(({c, n}) => `${c}: R${n} changed since its Intent was approved at ${shortRef(repo, at)}`);
}
// Why a change no longer applies at ref: its drifted requirements (with an approval base) and the problems of its capability deltas there.
export const staleOf = (repo, plan, ref, base = null) => [...(base === null ? [] : driftOf(repo, plan, base, ref)),
  ...requirementChanges(plan.capabilities, c => readAt(repo, ref, requirementsFile(c)), 'check').flatMap(r => r.problems.map(x => `${r.capability}: ${x}`))];
// The queued changes still wanted: in dependency order, each ready, waiting on another, in progress (its branch exists) or stale.
export function queuedItems(repo, ref) {
  const recordEntries = listRecordEntries(repo, 'plans');
  const refs = deliveredRefs(repo, ref), known = deliveredAtRefs(repo, refs);
  const recordTexts = readListed(repo, recordEntries, [...queuedPaths(recordEntries), ...archivedLedgers(recordEntries, known).map(x => x.p)]);
  const all = queuedOf(repo, {entries: recordEntries, texts: recordTexts}), delivered = deliveredIds(repo, ref, {recordEntries, recordTexts, refs, known}), open = new Set(openPlans(repo).filter(p => !p.ended).map(p => p.plan));
  const wanted = Object.fromEntries(Object.entries(all).filter(([id, q]) => q.status === 'wanted' && !delivered.includes(id))), states = {}, stale = {};
  for (const [id, q] of Object.entries(wanted)) {
    const waiting = (q.plan.intent?.dependsOn ?? []).filter(d => d !== id && !delivered.includes(d));
    states[id] = open.has(id) ? `in progress: plan ${id}` : waiting.length ? `waiting on ${waiting.join(', ')}` : 'ready';
    if (states[id] === 'ready') { const why = staleOf(repo, q.plan, ref, q.base); if (why.length) stale[id] = why; }
  }
  return {all, wanted, delivered, states, stale, order: orderOf(wanted), priorities: parsePriorities(readRecord(repo, PRIORITIES_FILE) ?? '')};
}

// ---- hand input blocks
export function changedFilesLines(repo, name, text) {
  const base = git(repo, ['merge-base', defaultOrHead(repo), 'HEAD'], {soft: true})?.trim();
  if (!base) return ['unknown (HEAD has no merge base with the default branch)'];
  const files = (git(repo, ['diff', '--name-only', codeTree(repo, base), codeTree(repo, 'HEAD')], {soft: true}) ?? '').split('\n').filter(f => f && !f.startsWith(`plans/${name}/`));
  const tasks = parsePlan(text ?? '').tasks.filter(t => t.n !== null).map(t => ({n: t.n, write: t.fresh ? assignmentOf(t).write : t.steps.map(s => s.file).filter(Boolean)}));
  return files.map(f => { const n = tasks.filter(t => pathIn(f, t.write)).map(t => t.n); return `- ${f} · ${n.length ? `task ${n.join(', ')}` : 'no task'}`; });
}
// The scenarios of the change's added and changed requirements, for the delivery review.
export function deliveryCriteriaBlock(plan, name) {
  const lines = scenariosOf(plan.capabilities, name).map(c => `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}): ${c.text}`);
  return lines.length ? ['## Complete review criteria', '', "The scenarios of the change's added and changed requirements:", ...lines].join('\n') : '';
}
