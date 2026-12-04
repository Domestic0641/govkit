// The action command's logic: `next`, `start` and `route`. Everything specific to an action comes from its card, so a new or
// changed card needs no code here. Each function takes {repo, cwd, env, kitRoot, ...} and returns {output, ...} or throws Refusal.
// `repo` is the top of the working tree the call runs in; the records branch is reached through it without a checkout.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, appendFileSync, readdirSync} from 'node:fs';
import {join, resolve, isAbsolute} from 'node:path';
import {createHash} from 'node:crypto';
import {load, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';
import {renderCard, templateOf} from './render.mjs';
import {newEntry, validateEntry, parseLedger, serializeLedger, appendEntry, listEntries} from './records.mjs';
import {readRecord, commitRecords} from './store.mjs';
import {git, ConflictError, branchTip, readAt, listAt, defaultRef} from './git-store.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, capabilityFile, capabilityLedger, researchFile, planLedger, planFile, deliveredFile, worktreeDir} from './paths.mjs';
import {parseCapability, parsePlan, parseDelivered, checkCapability, checkPlan, placeholderIn} from './plan.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, deliveredIds, openPlans, itemStates, planText, standardsFor, inputsBlock, templatePlaceholders} from './inputs.mjs';
import {didYouMean} from './suggest.mjs';
import {ensureWorkspace, usageOf} from './launch.mjs';
import {completionBlocks, costBlock, finishedCompletion, accepted, publishAlways, completionEntry} from './complete.mjs';
import {usageLine} from './usage.mjs';

export class Refusal extends Error {
  constructor(message, exit = 1) { super(message); this.name = 'Refusal'; this.exit = exit; }
}
export const NOTHING_WRITTEN = 'Nothing was written.', NOTHING_COMMITTED = 'Nothing was committed.';
export const refuse = (code, cls, text, tail = NOTHING_COMMITTED) => new Refusal(`${code} (${cls}): ${text} ${tail}`);

// Which kinds of target each action takes (the worker is never started by this command).
const TAKES = {purpose: ['capability'], planning: ['capability', 'plan'], 'plan-review': ['plan'], execute: ['plan'], 'delivery-review': ['plan'], completion: ['plan']};
const LEDGERS = ['capability-ledger', 'research', 'follow-ups', 'plan-ledger'];
const OPEN = /^- \[open\]/, SLOT = '<!-- slot: inputs -->';
export const sha1 = text => createHash('sha1').update(text).digest('hex');
const firstLine = e => String(e?.message ?? e).split('\n')[0];

// ---- trailers
const TRAILER = /^Govkit-(Action|Route|Target|To|Session): (.*)$/;
// The trailers of the newest commit reachable from `ref` whose Govkit-Target is `target` (like "plan p1"), or null.
function trailersWhere(repo, ref, grep, wanted) {
  const out = git(repo, ['log', '--topo-order', '--format=%H%x1f%B%x1e', `--grep=${grep}`, ref], {soft: true});
  if (!out) return null;
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const t = {commit: piece.slice(0, at).replace(/^\s+/, '')};
    for (const l of piece.slice(at + 1).split('\n')) { const m = TRAILER.exec(l); if (m) t[m[1].toLowerCase()] = m[2]; }
    if (wanted(t)) return t;
  }
  return null;
}
export {trailersWhere};
export const trailersOf = (repo, ref, target) => trailersWhere(repo, ref, '^Govkit-Target: ', t => t.target === target);
// The plan as it stood when its review passed: plans/<p>/plan.md at the newest commit on the change's branch that carries
// Govkit-Action: plan-review, Govkit-Route: passed and this target. Execute, delivery review and completion all rest on it, so
// each refuses, at start and at every route, when the plan at HEAD or in the worktree is not that plan (git compares them, not bytes).
const REVIEWED_ACTIONS = ['execute', 'delivery-review', 'completion'];
export function reviewedPlan(repo, t) {
  return trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: plan-review$', c => c.action === 'plan-review' && c.route === 'passed' && c.target === t.label);
}
export function checkReviewedPlan(repo, t, tail) {
  const rel = planFile(t.name), back = why => refuse('plan-moved', 'stop', `${why}; it goes back through planning: govkit start planning ${t.capability} --plan ${t.name}.`, tail);
  const reviewed = reviewedPlan(repo, t);
  if (!reviewed) throw back('no review of this plan has passed on its branch');
  const same = args => git(repo, ['diff', '--quiet', ...args, '--', rel], {soft: true}) !== null;   // exit 1 (or an error) = differs
  if (!same([reviewed.commit, 'HEAD']) || !same([reviewed.commit])) {
    const id = shortOf(repo, reviewed.commit);
    throw refuse('plan-moved', 'stop', `the plan changed after its review passed (${id}). Put it back: git checkout ${id} -- ${rel}. If the plan must change, put it back first, take the route findings with an open finding that says so, and planning will change it.`, tail);
  }
}

// ---- targets and the checkout rule
export function targetOf({capability, plan}, doc, action) {
  const bad = n => { if (typeof n !== 'string' || !NAME.test(n)) throw refuse('bad-name', 'retry-safe', `"${n}" is not a valid name (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN); };
  bad(capability);
  if (plan !== undefined && plan !== null) { bad(plan); return {kind: 'plan', name: plan, label: `plan ${plan}`, capability}; }
  return {kind: 'capability', name: capability, label: `capability ${capability}`, capability};
}
export const branchOf = repo => git(repo, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim() || null;
export function checkout(repo, t, tail) {
  const b = branchOf(repo);
  if (t.kind === 'plan' && b !== CHANGE_PREFIX + t.name) throw refuse('wrong-checkout', 'stop', `a call for ${t.label} must run in the worktree of ${CHANGE_PREFIX}${t.name}, but this checkout is on ${b ?? 'a detached HEAD'}.`, tail);
  if (t.kind === 'capability' && b?.startsWith(CHANGE_PREFIX)) throw refuse('wrong-checkout', 'stop', `a call for ${t.label} must not run on a change branch, and this checkout is on ${b}; run it in the primary checkout.`, tail);
  return b;
}
function checkAction(doc, action, t, tail) {
  const ids = doc.actions.map(a => a.id);
  if (action === 'worker') throw refuse('worker-only', 'stop', 'the worker is started by another action, never by this command.', tail);
  if (!ids.includes(action)) throw refuse('no-such-action', 'retry-safe', `"${action}" is not an action; the actions are ${ids.filter(i => i !== 'worker').join(', ')}${didYouMean(action, ids)}.`, tail);
  if (!TAKES[action]) throw refuse('no-such-action', 'retry-safe', `"${action}" cannot be started by this command.`, tail);
  if (!TAKES[action].includes(t.kind)) throw refuse('wrong-target', 'retry-safe', `${action} takes a ${TAKES[action].join(' or ')} target, not a ${t.kind}${t.kind === 'capability' ? ' (add --plan <name>)' : ' (drop --plan)'}.`, tail);
}
const runLine = (to, t) => {
  const takes = TAKES[to] ?? [];
  const plan = takes.includes('plan') && (t.kind === 'plan' || !takes.includes('capability')) ? ` --plan ${t.kind === 'plan' ? t.name : '<name>'}` : '';
  return `Run: govkit start ${to} ${t.capability}${plan}`;
};

// ---- what is next
export function nextOf(ctx, doc, t) {
  const {repo} = ctx, ids = doc.actions.map(a => a.id).filter(i => i !== 'worker');
  if (t.kind === 'capability') {
    const rb = branchTip(repo, RECORDS_BRANCH), last = rb.ref ? trailersOf(repo, rb.ref, t.label) : null;
    const has = readRecord(repo, capabilityFile(t.name)) !== null;
    return {action: has ? 'planning' : 'purpose', last, why: has ? `the capability record for ${t.name} exists on the records branch.` : `there is no capability record for ${t.name} on the records branch yet.`};
  }
  const exists = git(repo, ['rev-parse', '--verify', '-q', `refs/heads/${CHANGE_PREFIX}${t.name}`], {soft: true}) !== null;
  let last;
  if (exists) last = trailersOf(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, t.label);
  else {   // the branch is gone: a plan that ended left its route commits on the default branch
    let ref = null; try { ref = defaultRef(repo); } catch { /* unknown: use HEAD */ }
    last = trailersOf(repo, ref ?? 'HEAD', t.label);
    if (!last) throw refuse('no-plan', 'stop', `there is no branch ${CHANGE_PREFIX}${t.name} and no route commit for ${t.label} on the default branch, so there is no plan ${t.name}.`);
  }
  if (!last) return {action: 'planning', last, why: 'no route has been committed for the plan yet.'};
  const via = `the last route was ${last.action}: ${last.route}, which goes to ${last.to}.`;
  if (last.route === 'findings' || last.route === 'blocked') return {action: 'planning', last, why: via};
  if (ids.includes(last.to)) return {action: last.to, last, why: via};
  return {action: null, last, ended: last.route, why: via};
}
export function next(ctx, {capability, plan}) {
  const doc = load(ctx.kitRoot);
  const t = plan ? {kind: 'plan', name: plan, label: `plan ${plan}`, capability} : targetOf({capability}, doc);
  if (t.kind === 'plan' && !NAME.test(plan)) throw refuse('bad-name', 'retry-safe', `"${plan}" is not a valid name.`);
  const n = nextOf(ctx, doc, t);
  const lines = [n.action ? `next: ${n.action} for ${t.label}` : `nothing: the plan ended with ${n.ended}`, n.why];
  if (t.kind === 'capability' && n.last) lines.push(`last route: ${n.last.action}: ${n.last.route} (goes to ${n.last.to})`);
  return {output: lines.join('\n') + '\n', action: n.action, last: n.last};
}

// ---- the drafts a card asks for
// [{file, id, entry, ledger, required, path}]: one per file; capability › purpose and wanted share capability.md.
function draftsOf(doc, action, t) {
  const a = doc.actions.find(x => x.id === action), files = new Map();
  for (const r of a.records) {
    let file, ledger = false;
    if (r.id === 'capability' && ['purpose', 'wanted'].includes(r.entry)) file = 'capability.md';
    else if (LEDGERS.includes(r.id)) { file = `${r.id}.${r.entry}.md`; ledger = true; }
    else continue;   // capability › delivered and plan › *: no draft
    if (r.id === 'plan-ledger' && t.kind !== 'plan') continue;   // a capability target has no worktree to hold the plan's ledger
    const d = files.get(file) ?? {file, id: ledger ? r.id : 'capability', entry: ledger ? r.entry : 'purpose', ledger, whens: []};
    d.whens.push(String(r.when ?? '').trim());
    files.set(file, d);
  }
  return [...files.values()];
}
// How a route treats a draft: 'on' (required on this route), 'plain' (no condition: required, unless the route leaves early),
// 'optional' (collected when touched) or 'skip' (a record that belongs to other routes only).
const ON = /^on (.+)$/;
function needOf(d, name) {
  const ons = d.whens.map(w => ON.exec(w)).filter(Boolean).map(m => m[1].split(', ').map(x => x.trim()));
  if (ons.some(n => n.includes(name))) return 'on';
  if (d.whens.some(w => w === '')) return 'plain';
  if (d.whens.some(w => w !== '' && !ON.test(w))) return 'optional';
  return 'skip';
}
// The commit on the records branch that an earlier try of a route made (its worktree commit then failed), while it is still on the branch.
function pendingCommit(repo, started) {
  if (!started?.recordsCommit) return null;
  const tipNow = branchTip(repo, RECORDS_BRANCH).tip;
  return tipNow && git(repo, ['merge-base', '--is-ancestor', started.recordsCommit, tipNow], {soft: true}) !== null ? started.recordsCommit : null;
}
export const draftDir = (repo, t) => join(repo, '.govkit', 'drafts', `${t.kind}-${t.name}`);
export const readStart = dir => { try { return JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')); } catch { return null; } };
const isReview = a => !a.steps.some(s => s.type === 'act') && a.steps.some(s => s.type === 'review');

export function ensureExcluded(repo) {
  const common = git(repo, ['rev-parse', '--git-common-dir']).trim(), file = join(isAbsolute(common) ? common : resolve(repo, common), 'info', 'exclude');
  let text = ''; try { text = readFileSync(file, 'utf8'); } catch { /* none yet */ }
  if (text.split('\n').some(l => l.trim() === '.govkit/')) return;
  mkdirSync(join(file, '..'), {recursive: true});
  appendFileSync(file, (text === '' || text.endsWith('\n') ? '' : '\n') + '.govkit/\n');
}
function capabilityText(kitRoot, name, current, withWanted) {
  let text = current ?? `# Capability: ${name}\n\n${templateOf(kitRoot, 'capability', 'purpose')}\n`;
  if (withWanted && !/^## Wanted\s*$/m.test(text)) text = text.replace(/\n*$/, '\n\n') + templateOf(kitRoot, 'capability', 'wanted') + '\n';
  return text;
}

// ---- workspaces (hand-over.md, "Workspaces"): one output line; never fails the call.
export function workspaceLine(ctx, {path, title}) {
  if (!ctx.launcher) return null;
  try {
    const w = ensureWorkspace(ctx.launcher, {repo: primaryTop(ctx.repo), path, title});
    return w.id ? `workspace: ${title} (${w.id})` : `workspace: not made (${w.why ?? 'no id'})`;
  } catch (e) { return `workspace: not made (${firstLine(e)})`; }
}

// ---- start
export function start(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {action} = opts, doc = load(kitRoot);
  const t = targetOf(opts, doc, action);
  checkAction(doc, action, t, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN);
  // Admission.
  const n = nextOf(ctx, doc, t);
  if (t.kind === 'plan') {
    if (!['planning', 'plan-review', 'delivery-review'].includes(action) && action !== n.action)
      throw refuse('not-next', 'stop', `the next action for ${t.label} is ${n.action ?? 'nothing (it ended)'}, not ${action}.${n.action ? ' ' + runLine(n.action, t) + '.' : ''}`, NOTHING_WRITTEN);
  } else if (action === 'planning' && n.action === 'purpose')
    throw refuse('no-capability', 'stop', `there is no capability record for ${t.name}; start purpose first (govkit start purpose ${t.name}).`, NOTHING_WRITTEN);
  if (t.kind === 'plan' && REVIEWED_ACTIONS.includes(action)) checkReviewedPlan(repo, t, NOTHING_WRITTEN);
  {
    const prior0 = readStart(draftDir(repo, t)), pend = pendingCommit(repo, prior0);
    if (pend) throw refuse('earlier-commit-pending', 'stop', `the route ${prior0.recordsRoute ?? '?'} of ${prior0.action} already committed to the records branch (${shortOf(repo, pend)}) and its commit in the worktree failed; take that route again to finish.`, NOTHING_WRITTEN);
    if (prior0 && prior0.action !== action && !opts.fresh)
      throw refuse('other-action-started', 'stop', `the drafts folder ${draftDir(repo, t)} belongs to ${prior0.action}, which was started for ${t.label} and not finished; finish it with govkit route ${prior0.action}, or start ${action} again with --fresh to replace the folder.`, NOTHING_WRITTEN);
  }
  let request = null;
  if (opts.request != null) request = opts.request;
  if (opts.requestFile != null) {
    try { request = readFileSync(resolve(ctx.cwd ?? repo, opts.requestFile), 'utf8'); }
    catch (e) { throw refuse('bad-request-file', 'retry-safe', `cannot read ${opts.requestFile}: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  }
  const standards = t.kind === 'plan' && ['plan-review', 'execute', 'delivery-review'].includes(action) ? standardsFor(planText(repo, t.name)) : [];
  let inputs = inputsBlock(ctx, t, action, n, request);
  const card = renderCard(doc, action, kitRoot, {standards});
  if (t.kind === 'plan' && action === 'completion') inputs = inputs.replace(/\n+$/, '\n\n') + completionBlocks(ctx, t);
  else if (t.kind === 'plan' && action === 'execute') inputs = inputs.replace(/\n+$/, '\n\n') + costBlock(ctx, t);
  const drafts = draftsOf(doc, action, t);
  const dir = draftDir(repo, t), prior = readStart(dir), same = prior && prior.action === action && prior.target === t.label;
  const tip = branchTip(repo, RECORDS_BRANCH).tip, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const header = {capability: t.capability, ...(t.kind === 'plan' ? {plan: t.name} : {}), action, route: 'pending', date: today(), session: sessionOf(env), base};
  const capCurrent = drafts.some(d => d.file === 'capability.md') ? readRecord(repo, capabilityFile(t.capability)) : null;
  // Nothing has been written so far. Build the drafts to write.
  // A plan keeps its item: the one in the committed plan, else the one the start before it recorded.
  const itemNow = t.kind === 'plan' ? parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').item || (prior?.target === t.label ? prior.item : '') || undefined : undefined;
  const record = {action, target: t.label, date: today(), head: git(repo, ['rev-parse', 'HEAD'], {soft: true})?.trim() || null, recordsTip: tip,
    ...(t.kind === 'plan' ? {capability: t.capability, item: itemNow} : {}), drafts: {}};
  const toWrite = [];
  for (const d of drafts) {
    const path = join(dir, d.file), kept = same && !opts.fresh && existsSync(path);
    if (kept) {
      const text = readFileSync(path, 'utf8'), old = prior.drafts?.[d.file];
      if (d.file === 'capability.md' && old && sha1(text) === old.sha1 && (old.tip ?? prior.recordsTip ?? null) !== (tip ?? null)) {
        // untouched, and the record has moved since it was copied: take the record as it is now
        const fresh = capabilityText(kitRoot, t.capability, capCurrent, action === 'planning');
        toWrite.push({path, text: fresh});
        record.drafts[d.file] = {path, sha1: sha1(fresh), tip};
        continue;
      }
      record.drafts[d.file] = {path, sha1: old?.sha1 ?? sha1(text), ...(old?.tip !== undefined ? {tip: old.tip} : d.file === 'capability.md' ? {tip} : {})};
    } else {
      const text = d.file === 'capability.md' ? capabilityText(kitRoot, t.capability, capCurrent, action === 'planning') : newEntry(kitRoot, d.id, d.entry, header);
      toWrite.push({path, text});
      record.drafts[d.file] = {path, sha1: sha1(text), ...(d.file === 'capability.md' ? {tip} : {})};
    }
  }
  // What the calling session has used so far (docs/completion.md, "Cost"); a restart of the same action keeps the first reading.
  const agent = env?.PASEO_AGENT_ID, keep = same && !opts.fresh;
  if (keep && prior.usage0) record.usage0 = prior.usage0;
  else if (ctx.launcher?.kind === 'paseo' && agent) { const u = usageOf(ctx.launcher, agent); if (u) record.usage0 = {ref: agent, ...u}; }
  if (keep && Array.isArray(prior.hands)) record.hands = prior.hands;
  // A kept review draft that is still as the independent reviewer returned it keeps its record.
  const ind = prior?.independent, indFile = ind ? join(dir, `plan-ledger.${ind.unit}.md`) : null;
  if (same && !opts.fresh && ind?.unit === action && existsSync(indFile) && sha1(readFileSync(indFile, 'utf8')) === ind.sha1) record.independent = ind;
  if (prior && !same) rmSync(dir, {recursive: true, force: true});   // drafts of another action or target are abandoned
  ensureExcluded(repo);
  mkdirSync(dir, {recursive: true});
  for (const w of toWrite) writeFileSync(w.path, w.text);
  writeFileSync(join(dir, '.start.json'), JSON.stringify(record, null, 2) + '\n');
  const paths = drafts.map(d => record.drafts[d.file].path);
  // The inputs go where the card has its slot (a function replacer: project text may hold `$` sequences).
  let full = card.replace(SLOT, () => inputs.replace(/\n+$/, '\n')) + '\n# Drafts\n\n' + (paths.length ? paths.map(p => `- ${p}`).join('\n') + '\n\n' : 'none\n\n') + 'Fill each draft. Nothing is committed until the route.\n';
  const ws = t.kind === 'capability' ? workspaceLine(ctx, {path: repo, title: t.capability}) : null;
  const a0 = doc.actions.find(x => x.id === action), owned = a0.routes.find(r => !(action === 'planning' && r.name === (t.kind === 'plan' ? 'items only' : 'plan written')) && r.decided.some(d => String(a0.steps.find(s => s.label === d.label)?.stop ?? '').trim()));
  if (owned) full += `\nBefore you ask the owner, check the drafts: govkit route ${action} ${t.capability}${t.kind === 'plan' ? ` --plan ${t.name}` : ''} "${owned.name}" --check\n`;
  if (ws) full += `\n${ws}\n`;
  return {output: full, drafts: paths, dir};
}

// ---- route
const ledgerCount = text => { try { return listEntries(text ?? '').length; } catch { return 0; } };
export const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
export function setHeader(raw, key, value) {
  const lines = raw.split('\n');
  let end = lines.indexOf(''); if (end < 0) end = lines.length;
  const i = lines.slice(0, end).findIndex(l => l === `${key}:` || l.startsWith(`${key}: `)), line = value === '' ? `${key}:` : `${key}: ${value}`;
  if (i >= 0) lines[i] = line; else lines.splice(end, 0, line);
  return lines.join('\n');
}
const shortOf = (repo, commit) => git(repo, ['rev-parse', '--short', commit]).trim();
// The `## Meaning` part of the plan: from its heading up to the next `## ` heading.
function meaningPart(text) {
  const lines = String(text ?? '').split('\n'), i = lines.findIndex(l => l === '## Meaning');
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l));
  return lines.slice(i, j < 0 ? lines.length : j).join('\n').trimEnd();
}
// yes when the Meaning at HEAD equals the Meaning at the newest `plan written` commit of this plan on its branch.
function meaningUnchanged(repo, t) {
  const written = trailersWhere(repo, `refs/heads/${CHANGE_PREFIX}${t.name}`, '^Govkit-Action: planning$', c => c.action === 'planning' && c.route === 'plan written' && c.target === t.label);
  if (!written) return false;
  const at = ref => { const o = git(repo, ['show', `${ref}:${planFile(t.name)}`], {soft: true}); return o === null ? null : meaningPart(o); };
  const now = at('HEAD'), then = at(written.commit);
  return now !== null && now === then;
}
const pathsOf = (repo, commit) => git(repo, ['show', '--name-only', '--format=', commit]).split('\n').filter(Boolean).join(', ');

// On every route of a review action (hand-over.md, "Independent review").
function checkIndependent(repo, t, action, dir, started, name) {
  const head = git(repo, ['rev-parse', 'HEAD'], {soft: true})?.trim() || null, ind = started.independent;
  const held = ind && ind.unit === action, taken = held && ind.head === head, file = `plan-ledger.${action}.md`;
  const yes = parsePlan(readAt(repo, 'HEAD', planFile(t.name)) ?? '').independentReview.value === 'yes';
  const again = `Run govkit hand ${t.capability} --plan ${t.name} --unit ${action} again for a new one.`;
  let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* absent */ }
  let reviewer = '';
  try { reviewer = text === null ? '' : parseLedger(text).entries.map(e => hv(e, 'reviewer')).find(v => /^independent/.test(v)) ?? ''; } catch { /* the parse check says why */ }
  // A review taken from a worker is committed as written; the caller may instead review in its own name when the plan allows it.
  if (held && (text === null || sha1(text) !== ind.sha1) && (reviewer || yes || text === null))
    throw refuse('review-edited', 'stop', `the draft ${file} is not as the independent reviewer returned it; an independent review is committed as it was written. ${again}`);
  if (reviewer && !taken) throw refuse('not-independent', 'retry-safe', `the draft ${file} says "reviewer: ${reviewer}", but no independent review was returned for this commit; write "reviewer: same context · <model>", or hand the review: govkit hand ${t.capability} --plan ${t.name} --unit ${action}.`);
  if (yes && !taken && ['passed', 'findings'].includes(name))
    throw refuse('needs-independent', 'stop', `the plan asks for an independent review; run: govkit hand ${t.capability} --plan ${t.name} --unit ${action}.`);
}

// The usage trailers of a route (docs/completion.md, "Cost"): the calling session's use since the start, and each worker taken.
export function usageTrailers(ctx, started) {
  const out = [], u0 = started?.usage0, l = ctx.launcher;
  if (u0?.ref && l?.kind === 'paseo' && ctx.env?.PASEO_AGENT_ID === u0.ref) {
    const now = usageOf(l, u0.ref);
    if (now) out.push(`Govkit-Usage: ${usageLine({model: now.model, input: Math.max(0, now.input - (u0.input ?? 0)), output: Math.max(0, now.output - (u0.output ?? 0)), cached: Math.max(0, now.cached - (u0.cached ?? 0))})}`);
  }
  for (const id of Array.isArray(started?.hands) ? started.hands : []) {
    for (const top of [...new Set([ctx.repo, primaryTop(ctx.repo)])]) {
      let h = null; try { h = JSON.parse(readFileSync(join(top, '.govkit', 'hand', String(id), 'hand.json'), 'utf8')); } catch { continue; }
      if (h?.usage?.model) out.push(`Govkit-Worker-Usage: ${usageLine(h.usage)}`);
      break;
    }
  }
  return out;
}

export function route(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {action, route: name} = opts, doc = load(kitRoot);
  const t = targetOf(opts, doc, action);
  checkAction(doc, action, t, NOTHING_COMMITTED);
  // A completion whose merge is already on the default branch: finish what an earlier call left, from any checkout.
  if (action === 'completion' && name === 'accepted' && t.kind === 'plan' && !opts.check) { const done = finishedCompletion(ctx, t); if (done) return done; }
  const branch = checkout(repo, t, NOTHING_COMMITTED);
  const a = doc.actions.find(x => x.id === action);
  const defaults = [{name: 'blocked', to: BLOCKED_TARGET, kind: 'blocked', decided: []}, {name: 'findings', to: FINDINGS_TARGET, kind: 're-route', decided: []}];
  const routes = [...a.routes, ...defaults.filter(d => !a.routes.some(r => r.name === d.name))], names = routes.map(r => r.name);
  const r = routes.find(x => x.name === name);
  if (!r) throw refuse('no-such-route', 'retry-safe', `"${name}" is not a route of ${action}; the routes are: ${names.join(', ')}${didYouMean(name, names)}.`);
  if (action === 'planning' && t.kind === 'capability' && name === 'plan written')
    throw refuse('not-open', 'retry-safe', `open the change first: govkit open ${t.capability} <plan> --item <id>.`);
  if (action === 'planning' && t.kind === 'plan' && name === 'items only')
    throw refuse('wrong-target', 'retry-safe', 'items only is a route of a capability target: the change is open; the routes are plan written, withdrawn, purpose must change, findings, blocked.');
  // The start record.
  const dir = draftDir(repo, t), started = readStart(dir);
  if (!started || started.action !== action || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `${action} was not started for ${t.label}; run: govkit start ${action} ${t.capability}${t.kind === 'plan' ? ` --plan ${t.name}` : ''}.`);
  if (t.kind === 'plan' && REVIEWED_ACTIONS.includes(action)) checkReviewedPlan(repo, t, NOTHING_COMMITTED);
  const earlier = pendingCommit(repo, started);
  if (earlier) {
    if (started.recordsRoute && started.recordsRoute !== name)
      throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute} of ${action} already committed to the records branch (${shortOf(repo, earlier)}) and its commit in the worktree failed; take the route ${started.recordsRoute} again to finish.`);
    for (const [file, sum] of Object.entries(started.recordsDrafts ?? {})) {
      let text = null; try { text = readFileSync(join(dir, file), 'utf8'); } catch { /* missing */ }
      if (text === null || sha1(text) !== sum)
        throw refuse('earlier-commit-differs', 'stop', `the draft ${file} ${text === null ? 'is missing' : 'differs'} from what the records-branch commit ${shortOf(repo, earlier)} holds; this draft was already committed as it then was; put it back as it was and take the route again. A later change is a new entry in a later action.`);
    }
  }
  const decidedIdx = r.decided.map(d => a.steps.findIndex(s => s.label === d.label)), firstAct = a.steps.findIndex(s => s.type === 'act');
  const lenient = name === 'blocked' || name === 'findings' || ((r.kind === 're-route' || r.kind === 'end') && decidedIdx.every(i => i < (firstAct < 0 ? Infinity : firstAct)));
  const stopped = r.decided.some(d => String(a.steps.find(s => s.label === d.label)?.stop ?? '').trim());
  // A route decided by a step that stops for the owner needs the owner's words, whatever drafts there are.
  const owner = String(opts.owner ?? '').replace(/\s+/g, ' ').trim();
  if (stopped && !owner && !opts.check)
    throw refuse('needs-owner', 'owner-action', `${name} is decided by the owner; ask them, then pass their words: --owner "<their words>".`);
  // Collect the drafts.
  const collected = [];
  for (const d of draftsOf(doc, action, t)) {
    const need = needOf(d, name);
    const path = join(dir, d.file);
    let text = null; try { text = readFileSync(path, 'utf8'); } catch { /* absent */ }
    const untouched = text === null || sha1(text) === started.drafts?.[d.file]?.sha1;
    if (!untouched && !stopped && (d.file === 'capability.md' || (d.ledger && ['approval', 'completion'].includes(d.entry))))
      throw refuse('needs-owner-route', 'retry-safe', `${d.file} records an owner decision, and the route ${name} is not one the owner decides; take the owner's route, or put the draft back.`);
    if (need === 'skip') continue;
    if (untouched) {
      if (need === 'on' || (need === 'plain' && !lenient)) throw refuse('record-missing', 'retry-safe', `the draft ${d.file} (${path}) was not filled in; fill it, or take a route that does not need it.`);
      continue;
    }
    collected.push({...d, path, text});
  }
  // Check each collected ledger draft.
  const parsed = [];
  for (const d of collected.filter(x => x.ledger)) {
    if (d.id === 'follow-ups') throw refuse('unsupported', 'stop', `${d.file}: a follow-up is a file of its own, and this command does not write one yet.`);
    let ledger;
    try { ledger = parseLedger(d.text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${d.file}: ${firstLine(e)}.`); }
    if (ledger.title !== '' || !ledger.entries.length) throw refuse('draft-invalid', 'retry-safe', `${d.file}: it must hold entries and nothing else (each starting with an "entry:" line).`);
    for (const e of ledger.entries) {
      if (e.body.split('\n').some(l => /^entry: /.test(l))) throw refuse('draft-invalid', 'retry-safe', `${d.file}: an entry's body holds an "entry:" line; entries are separated by a line "---" with a blank line on each side.`);
      const want = {record: d.id, kind: d.entry, action, capability: t.capability, ...(t.kind === 'plan' ? {plan: t.name} : {})};
      for (const [k, v] of Object.entries(want)) if (hv(e, k) !== v) throw refuse('entry-elsewhere', 'retry-safe', `${d.file}: its "${k}" is "${hv(e, k)}" but this call is for "${v}"; an entry written for other work is not committed here.`);
      const route = hv(e, 'route');
      if (route !== 'pending' && route !== name) throw refuse('entry-elsewhere', 'retry-safe', `${d.file}: its "route" is "${route}" but this call takes "${name}".`);
      if (hv(e, 'authority') !== '') throw refuse('authority-set', 'retry-safe', `${d.file}: the "authority" line is filled in; leave authority empty: the command writes it.`);
    }
    parsed.push({d, ledger});
  }
  const entries = [];   // {d, raw}
  for (const {d, ledger} of parsed) for (const e of ledger.entries) {
    let raw = e.raw;
    raw = setHeader(raw, 'authority', stopped && ['approval', 'completion'].includes(d.entry) ? owner || '(the owner, asked after this check)' : 'none needed');
    raw = setHeader(raw, 'date', today());
    if (hv(e, 'route') === 'pending') raw = setHeader(raw, 'route', name);
    if (d.entry === 'completion') raw = completionEntry(raw, name);
    if (/^meaning-unchanged:.*\(written by the command\)/m.test(templateOf(kitRoot, d.id, d.entry)))
      raw = setHeader(raw, 'meaning-unchanged', t.kind === 'plan' && meaningUnchanged(repo, t) ? 'yes' : 'no');
    const fixed = parseLedger(raw).entries[0], bad = validateEntry(kitRoot, fixed);
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `${d.file}: ${bad[0]}.`);
    entries.push({d, raw, body: fixed.body});
  }
  // An independent review (hand-over.md, "Independent review").
  if (['plan-review', 'delivery-review'].includes(action)) checkIndependent(repo, t, action, dir, started, name);
  // Open findings.
  if (entries.some(x => x.body.split('\n').some(l => OPEN.test(l))) && name !== 'findings' && name !== 'blocked')
    throw refuse('findings-open', 'retry-safe', `a draft holds a finding that is still open; take the route findings (or blocked), or settle the finding first.`);
  if (name === 'findings' && !entries.some(x => x.body.split('\n').some(l => OPEN.test(l))))
    throw refuse('no-finding', 'retry-safe', 'the route findings needs at least one open finding line in an entry.');
  // Review actions change nothing but their ledger.
  if (isReview(a)) {
    const dirty = git(repo, ['status', '--porcelain']).split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3));
    if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review changes nothing it reviews, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`);
  }
  // The capability draft.
  const cap = collected.find(x => x.file === 'capability.md'), capPath = capabilityFile(t.capability);
  if (cap && action === 'planning') {
    const bad = checkCapability(parseCapability(cap.text), deliveredIds(repo, defaultOrHead(repo), t.capability), templatePlaceholders(kitRoot, 'capability'));
    if (bad.length) throw refuse('items-invalid', 'retry-safe', `${bad.join('; ')}; fix the Wanted part of capability.md.`);
  }
  if (cap) {
    const ph = placeholderIn(cap.text, templatePlaceholders(kitRoot, 'capability'));
    if (ph) throw refuse('draft-invalid', 'retry-safe', `capability.md: a placeholder is still in the text: ${ph}; replace it with what it asks for.`);
  }
  if (cap && !earlier) {
    const then = started.drafts['capability.md']?.tip ?? started.recordsTip, before = then ? readAt(repo, then, capPath) : null, now = readRecord(repo, capPath);
    if (before !== now) throw refuse('changed', 'retry-safe', `the capability record for ${t.capability} changed on the records branch since the start; run govkit start ${action} ${t.capability}${t.kind === 'plan' ? ` --plan ${t.name}` : ''} --fresh, and redo the draft on the new text.`);
  }
  if (action === 'planning' && name === 'plan written' && t.kind === 'plan') {
    const text = planText(repo, t.name);
    if (text === null) throw refuse('no-plan-file', 'retry-safe', `${planFile(t.name)} is not in the worktree; write the plan there.`);
    const plan = parsePlan(text), mismatch = [];
    if (plan.name !== t.name) mismatch.push(`the plan's title names "${plan.name}", not ${t.name}`);
    if (plan.capability !== t.capability) mismatch.push(`the plan names the capability "${plan.capability}", not ${t.capability}`);
    if (mismatch.length) throw refuse('plan-invalid', 'retry-safe', `${mismatch.join('; ')}.`);
    if (started.item && plan.item !== started.item) throw refuse('plan-invalid', 'retry-safe', `the plan was opened for the item ${started.item}; it now names ${plan.item || '(no item)'}.`);
    const taken = openPlans(repo).find(o => o.plan !== t.name && o.capability === t.capability && plan.item && o.item === plan.item);
    if (taken) throw refuse('item-taken', 'stop', `the item ${plan.item} is already planned by the open plan ${taken.plan}; one item has one plan.`);
    const wanted = parseCapability(cap ? cap.text : readRecord(repo, capabilityFile(t.capability)) ?? '').wanted.find(i => i.id === plan.item) ?? null;
    let delivered = ''; try { delivered = readFileSync(join(repo, deliveredFile(t.capability)), 'utf8'); } catch { /* none yet */ }
    const researchCount = (ledgerCount(readRecord(repo, researchFile(t.capability)))) + entries.filter(x => x.d.id === 'research').length;
    const bad = checkPlan(plan, {item: wanted, deliveredLines: parseDelivered(delivered), researchCount, placeholders: templatePlaceholders(kitRoot, 'plan')});
    if (bad.length) throw refuse('plan-invalid', 'retry-safe', `${bad.slice(0, 8).join('; ')}${bad.length > 8 ? ` (+${bad.length - 8} more)` : ''}.`);
  }
  // ---- Commit.
  const session = sessionOf(env), message = `${action}: ${name} (${t.label})\n\nGovkit-Action: ${action}\nGovkit-Route: ${name}\nGovkit-Target: ${t.label}\nGovkit-To: ${r.to}\nGovkit-Session: ${session}\n` + usageTrailers(ctx, started).map(l => l + '\n').join('');
  const pathOf = d => d.id === 'capability-ledger' ? capabilityLedger(t.capability) : d.id === 'research' ? researchFile(t.capability) : planLedger(t.name);
  const onRecords = entries.filter(x => x.d.id !== 'plan-ledger');
  // --check: everything above has run; report what the route would do and change nothing.
  const planArg = t.kind === 'plan' ? ` --plan ${t.name}` : '';
  const report = (mid = [], more = []) => {
    const out = [`check passed: ${action} for ${t.label}: ${name} can be taken.`];
    const recPaths = earlier ? [] : [...new Set([...onRecords.map(x => pathOf(x.d)), ...(cap ? [capPath] : [])])];
    if (recPaths.length) out.push(`would commit on ${RECORDS_BRANCH}: ${recPaths.join(', ')}`);
    if (t.kind === 'plan' && !(action === 'completion' && name === 'accepted')) {
      const rel = planLedger(t.name), mineHere = entries.some(x => x.d.id === 'plan-ledger');
      const dirty = isReview(a) ? [] : (git(repo, ['status', '--porcelain', '-uall']) ?? '').split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l)).map(l => l.slice(3));
      const files = [...new Set([...dirty, ...(mineHere ? [rel] : [])])];
      out.push(`would commit on ${branch}: ${files.length ? files.join(', ') : 'no file changes'}`);
    }
    out.push(...more, ...mid);
    if (stopped) out.push(`Ask the owner, then: govkit route ${action} ${t.capability}${planArg} "${name}" --owner "<their words>"`);
    return {output: out.join('\n') + '\n', check: true};
  };
  if (action === 'completion' && name === 'accepted' && t.kind === 'plan') return accepted(ctx, {t, r, entries, dir, started, message, branch, report: opts.check ? report : null});
  if (opts.check) return report();
  const lines = [];
  if (earlier) lines.push(`commit: ${shortOf(repo, earlier)} on ${RECORDS_BRANCH}: ${pathsOf(repo, earlier)} (made by an earlier try)`);
  else if (onRecords.length || cap) {
    let done = null;
    for (let attempt = 1; attempt <= 3 && !done; attempt++) {
      const texts = new Map();
      for (const x of onRecords) {
        const p = pathOf(x.d);
        texts.set(p, appendEntry(texts.has(p) ? texts.get(p) : readRecord(repo, p) ?? '', x.raw));
      }
      const files = [...texts].map(([path, content]) => ({path, content}));
      if (cap) files.push({path: capPath, content: cap.text});
      try { done = commitRecords({repo, files, message, afterCheck: ctx.afterCheck}); }
      catch (e) { if (!(e instanceof ConflictError)) throw e; if (attempt === 3) throw refuse('clash', 'retry-safe', `another session changed the same record on the records branch; run the route again. (${firstLine(e)}).`); }
    }
    if (!done.unchanged) { started.recordsCommit = done.commit; started.recordsRoute = name;
      started.recordsDrafts = Object.fromEntries([...onRecords.map(x => x.d), ...(cap ? [cap] : [])].map(d => [d.file, sha1(d.text)]));
      writeFileSync(join(dir, '.start.json'), JSON.stringify(started, null, 2) + '\n'); }
    lines.push(done.unchanged ? 'commit: none on records: the records branch already holds this text' : `commit: ${shortOf(repo, done.commit)} on ${RECORDS_BRANCH}: ${pathsOf(repo, done.commit)}`);
  }
  if (t.kind === 'plan') {
    const rel = planLedger(t.name), abs = join(repo, rel), mine = entries.filter(x => x.d.id === 'plan-ledger');
    let original = null; try { original = readFileSync(abs, 'utf8'); } catch { /* new */ }
    if (mine.length) {
      let text = original ?? `# Plan ledger: ${t.name}\n`;
      for (const x of mine) text = appendEntry(text, x.raw);
      mkdirSync(join(abs, '..'), {recursive: true});
      writeFileSync(abs, text);
    }
    const review = isReview(a), spec = review && mine.length ? ['--', rel] : [];
    const saved = git(repo, ['write-tree'], {soft: true})?.trim() || null;   // the index as the user left it
    try {
      if (review) { if (mine.length) git(repo, ['add', '--', rel]); } else git(repo, ['add', '-A']);
      // A route always leaves its trailers on the branch, even when it changes no file: that is how `next` is read.
      git(repo, ['commit', '-q', '--allow-empty', '-F', '-', ...spec], {input: message});
      const id = git(repo, ['rev-parse', 'HEAD']).trim();
      lines.push(`commit: ${shortOf(repo, id)} on ${branch}: ${pathsOf(repo, id) || 'no file changes'}`);
    } catch (e) {
      if (mine.length) { if (original === null) rmSync(abs, {force: true}); else writeFileSync(abs, original); }
      if (saved) git(repo, ['read-tree', saved], {soft: true}); else git(repo, ['reset', '-q'], {soft: true});
      throw refuse('commit-failed', 'stop', `the commit on ${branch} failed: ${firstLine(e)}.${lines.length ? ' The records branch commit above was made.' : ''}`, 'The ledger file was put back.');
    }
  }
  if (!lines.length) lines.push('commit: none');
  const committed = [...(lines.some(l => l.includes(` on ${RECORDS_BRANCH}: `)) ? [RECORDS_BRANCH] : []), ...(t.kind === 'plan' ? [branch] : [])];
  lines.push(...publishAlways(repo, committed));
  rmSync(dir, {recursive: true, force: true});
  const out = [...lines, `next: ${r.to} for ${t.label}`];
  if (TAKES[r.to]) out.push(runLine(r.to, t));
  return {output: out.join('\n') + '\n', commits: lines, to: r.to};
}

// ---- open: the change's branch and worktree, in the middle of `planning` on a capability target
const LEDGER_DRAFT = /^(capability-ledger|research|follow-ups|plan-ledger)\.[a-z-]+\.md$/;
export function open(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {capability, plan, item} = opts;
  load(kitRoot);
  for (const n of [capability, plan])
    if (typeof n !== 'string' || !NAME.test(n)) throw refuse('bad-name', 'retry-safe', `"${n}" is not a valid name (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN);
  const here = branchOf(repo);
  if (here?.startsWith(CHANGE_PREFIX)) throw refuse('wrong-checkout', 'stop', `opening a change must not run on a change branch, and this checkout is on ${here}; run it in the primary checkout.`, NOTHING_WRITTEN);
  const t = {kind: 'capability', name: capability, label: `capability ${capability}`, capability}, dir = draftDir(repo, t), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label || !existsSync(join(dir, 'capability.md')))
    throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}, or its drafts folder is gone; run: govkit start planning ${capability}.`, NOTHING_WRITTEN);
  const earlier = pendingCommit(repo, started);
  if (earlier) throw refuse('earlier-commit-pending', 'stop', `the route ${started.recordsRoute ?? '?'} of ${started.action} already committed to the records branch (${shortOf(repo, earlier)}) and its commit in the worktree failed; take that route again to finish.`, NOTHING_WRITTEN);
  const ref = defaultOrHead(repo), branch = CHANGE_PREFIX + plan, wt = join(primaryTop(repo), worktreeDir(plan));
  if (git(repo, ['rev-parse', '--verify', '-q', `refs/heads/${branch}`], {soft: true}) !== null) throw refuse('plan-exists', 'stop', `the branch ${branch} already exists.`, NOTHING_WRITTEN);
  if (listAt(repo, ref, `plans/${plan}`).length) throw refuse('plan-exists', 'stop', `plans/${plan}/ already exists on ${ref}.`, NOTHING_WRITTEN);
  if (existsSync(wt)) throw refuse('plan-exists', 'stop', `the folder ${wt} already exists.`, NOTHING_WRITTEN);
  const delivered = deliveredIds(repo, ref, capability), cap = parseCapability(readFileSync(join(dir, 'capability.md'), 'utf8')), bad = checkCapability(cap, delivered, templatePlaceholders(kitRoot, 'capability'));
  if (bad.length) throw refuse('items-invalid', 'retry-safe', `${bad.join('; ')}; fix the Wanted part of capability.md.`, NOTHING_WRITTEN);
  const ids = cap.wanted.map(i => i.id);
  if (!ids.includes(item)) throw refuse('no-such-item', 'retry-safe', `"${item}" is not a wanted item in capability.md; the items are ${ids.join(', ')}${didYouMean(item, ids)}.`, NOTHING_WRITTEN);
  const state = itemStates(cap, delivered, openPlans(repo), capability).get(item);
  if (state !== 'ready') throw refuse('item-not-ready', 'stop', `the item ${item} is not ready: ${state}.`, NOTHING_WRITTEN);
  // The drafts as they will be in the worktree (computed now, so that a draft that does not parse refuses before any write).
  const newDir = join(wt, '.govkit', 'drafts', `plan-${plan}`), files = readdirSync(dir).filter(f => f !== '.start.json'), moved = new Map();
  for (const f of files) {
    let text = readFileSync(join(dir, f), 'utf8');
    if (LEDGER_DRAFT.test(f)) {
      try {
        const ledger = parseLedger(text);
        text = serializeLedger({...ledger, entries: ledger.entries.map(e => ({...e, raw: setHeader(e.raw, 'plan', plan)}))});
      } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${f}: ${firstLine(e)}.`, NOTHING_WRITTEN); }
    }
    moved.set(f, text);
  }
  ensureExcluded(repo);
  let ok = false, created = false;   // created: this call made the branch and the worktree, so only then may it remove them
  try {
    git(repo, ['worktree', 'add', '-q', '--no-track', '-b', branch, wt, ref]);
    created = true;
    ctx.afterWorktree?.(wt);
    const planPath = join(wt, planFile(plan));
    mkdirSync(join(planPath, '..'), {recursive: true});
    writeFileSync(planPath, `# Plan: ${plan}\n\nCapability: ${capability} · Wanted item: ${item}\n\n${templateOf(kitRoot, 'plan', 'meaning')}\n\n${templateOf(kitRoot, 'plan', 'tasks')}\n`);
    const base = git(wt, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
    const approval = newEntry(kitRoot, 'plan-ledger', 'approval', {capability, plan, action: 'planning', route: 'pending', date: today(), session: sessionOf(env), base});
    mkdirSync(newDir, {recursive: true});
    const record = {action: 'planning', target: `plan ${plan}`, date: started.date, head: git(wt, ['rev-parse', 'HEAD'], {soft: true})?.trim() || null, recordsTip: started.recordsTip ?? null, capability, item, drafts: {},
      ...(started.usage0 ? {usage0: started.usage0} : {}), ...(Array.isArray(started.hands) ? {hands: started.hands} : {})};
    for (const [f, text] of moved) {
      writeFileSync(join(newDir, f), text);
      const old = started.drafts?.[f], untouched = !old || sha1(readFileSync(join(dir, f), 'utf8')) === old.sha1;
      record.drafts[f] = {...(old ?? {}), path: join(newDir, f), sha1: untouched ? sha1(text) : old.sha1};
    }
    writeFileSync(join(newDir, 'plan-ledger.approval.md'), approval);
    record.drafts['plan-ledger.approval.md'] = {path: join(newDir, 'plan-ledger.approval.md'), sha1: sha1(approval)};
    writeFileSync(join(newDir, '.start.json'), JSON.stringify(record, null, 2) + '\n');
    ctx.afterDrafts?.(wt);
    ok = true;
    rmSync(dir, {recursive: true, force: true});
    const paths = Object.values(record.drafts).map(d => d.path), ws = workspaceLine(ctx, {path: wt, title: `${capability} · ${item}`});
    return {output: [`opened: ${branch}`, `worktree: ${wt}`, `plan file: ${planPath}`, 'drafts:', ...paths.map(p => `- ${p}`), ...(ws ? [ws] : []),
      `Go on in the worktree: cd ${wt}`, `Then: govkit route planning ${capability} --plan ${plan} "plan written" --owner "<their words>"`].join('\n') + '\n', worktree: wt, branch, drafts: paths};
  } catch (e) {
    if (ok) throw e;
    if (created) {
      git(repo, ['worktree', 'remove', '--force', wt], {soft: true});
      rmSync(wt, {recursive: true, force: true});
      git(repo, ['worktree', 'prune'], {soft: true});
      git(repo, ['branch', '-D', branch], {soft: true});
    }
    throw refuse('open-failed', 'stop', `${firstLine(e)}; ${created ? 'the branch and the worktree were removed' : 'nothing was created'} and the drafts are as they were.`);
  }
}
