// The action command's logic: `next`, `start` and `route`. Everything specific to an action comes from its card, so a new or
// changed card needs no code here. Each function takes {repo, cwd, env, kitRoot, ...} and returns {output, ...} or throws Refusal.
// `repo` is the top of the working tree the call runs in; the records branch is reached through it without a checkout.
import {existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, appendFileSync} from 'node:fs';
import {join, resolve, isAbsolute} from 'node:path';
import {createHash} from 'node:crypto';
import {load, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';
import {renderCard, templateOf} from './render.mjs';
import {newEntry, validateEntry, parseLedger, appendEntry, listEntries} from './records.mjs';
import {readRecord, listRecords, commitRecords} from './store.mjs';
import {git, ConflictError, branchTip, readAt, defaultRef} from './git-store.mjs';
import {NAME, CHANGE_PREFIX, RECORDS_BRANCH, capabilityFile, capabilityLedger, researchFile, planLedger} from './paths.mjs';
import {didYouMean} from './suggest.mjs';

export class Refusal extends Error {
  constructor(message, exit = 1) { super(message); this.name = 'Refusal'; this.exit = exit; }
}
const NOTHING_WRITTEN = 'Nothing was written.', NOTHING_COMMITTED = 'Nothing was committed.';
const refuse = (code, cls, text, tail = NOTHING_COMMITTED) => new Refusal(`${code} (${cls}): ${text} ${tail}`);

// Which kinds of target each action takes (the worker is never started by this command).
const TAKES = {purpose: ['capability'], planning: ['capability', 'plan'], 'plan-review': ['plan'], execute: ['plan'], 'delivery-review': ['plan'], completion: ['plan']};
const LEDGERS = ['capability-ledger', 'research', 'follow-ups', 'plan-ledger'];
const OPEN = /^- \[open\]/, SLOT = '<!-- slot: inputs -->';
const sha1 = text => createHash('sha1').update(text).digest('hex');
const today = () => new Date().toISOString().slice(0, 10);
const sessionOf = env => env.KIT_SESSION ?? env.PI_SESSION_ID ?? 'unknown';
const firstLine = e => String(e?.message ?? e).split('\n')[0];

// ---- trailers
const TRAILER = /^Kit-(Action|Route|Target|To|Session): (.*)$/;
// The trailers of the newest commit reachable from `ref` whose Kit-Target is `target` (like "plan p1"), or null.
export function trailersOf(repo, ref, target) {
  const out = git(repo, ['log', '--topo-order', '--format=%H%x1f%B%x1e', '--grep=^Kit-Target: ', ref], {soft: true});
  if (!out) return null;
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const t = {commit: piece.slice(0, at).replace(/^\s+/, '')};
    for (const l of piece.slice(at + 1).split('\n')) { const m = TRAILER.exec(l); if (m) t[m[1].toLowerCase()] = m[2]; }
    if (t.target === target) return t;
  }
  return null;
}

// ---- targets and the checkout rule
function targetOf({capability, plan}, doc, action) {
  const bad = n => { if (typeof n !== 'string' || !NAME.test(n)) throw refuse('bad-name', 'retry-safe', `"${n}" is not a valid name (lower-case letters, digits and hyphens).`, NOTHING_WRITTEN); };
  bad(capability);
  if (plan !== undefined && plan !== null) { bad(plan); return {kind: 'plan', name: plan, label: `plan ${plan}`, capability}; }
  return {kind: 'capability', name: capability, label: `capability ${capability}`, capability};
}
const branchOf = repo => git(repo, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim() || null;
function checkout(repo, t, tail) {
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
  return `Run: kit start ${to} ${t.capability}${plan}`;
};

// ---- what is next
function nextOf(ctx, doc, t) {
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
const PLACEHOLDER = /<[^<>\n]+>/;
const draftDir = (repo, t) => join(repo, '.kit', 'drafts', `${t.kind}-${t.name}`);
const readStart = dir => { try { return JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')); } catch { return null; } };
const isReview = a => !a.steps.some(s => s.type === 'act') && a.steps.some(s => s.type === 'review');

function ensureExcluded(repo) {
  const common = git(repo, ['rev-parse', '--git-common-dir']).trim(), file = join(isAbsolute(common) ? common : resolve(repo, common), 'info', 'exclude');
  let text = ''; try { text = readFileSync(file, 'utf8'); } catch { /* none yet */ }
  if (text.split('\n').some(l => l.trim() === '.kit/')) return;
  mkdirSync(join(file, '..'), {recursive: true});
  appendFileSync(file, (text === '' || text.endsWith('\n') ? '' : '\n') + '.kit/\n');
}
const whatItIs = text => {
  const lines = String(text).split('\n'), i = lines.findIndex(l => /^\s*-\s*\*\*What it is:\*\*/.test(l));
  if (i < 0) return null;
  const s = lines[i].replace(/^\s*-\s*\*\*What it is:\*\*\s*/, '').trim() || (lines.slice(i + 1).find(l => l.trim()) ?? '').trim();
  return s || null;
};
function capabilityText(kitRoot, name, current, withWanted) {
  let text = current ?? `# Capability: ${name}\n\n${templateOf(kitRoot, 'capability', 'purpose')}\n`;
  if (withWanted && !/^## Wanted\s*$/m.test(text)) text = text.replace(/\n*$/, '\n\n') + templateOf(kitRoot, 'capability', 'wanted') + '\n';
  return text;
}

// ---- start
function inputsBlock(ctx, doc, t, action, n, request) {
  const {repo} = ctx, L = ['# Inputs', '', `- Target: ${t.label}`, `- Date: ${today()}`, `- Session: ${sessionOf(ctx.env)}`,
    `- Next for the target: ${n.action ? `${n.action} (${n.why})` : `nothing (${n.why})`}`, ''];
  if (request !== null) L.push("## The owner's request", '', request, '');
  if (t.kind === 'capability' || action === 'planning') {
    L.push('## Capabilities', '');
    const names = [...new Set(listRecords(repo, 'capabilities').map(p => /^capabilities\/([^/]+)\//.exec(p)?.[1]).filter(Boolean))];
    for (const name of names) { const text = readRecord(repo, capabilityFile(name)), s = text === null ? null : whatItIs(text); L.push(s ? `- ${name}: ${s}` : `- ${name}`); }
    if (!names.length) L.push('none');
    L.push('', '## Research entries', '');
    let entries = []; try { entries = listEntries(readRecord(repo, researchFile(t.capability)) ?? ''); } catch { L.push('(the research file could not be read)'); }
    for (const e of entries) L.push(`- ${e.number}  ${e.kind}  ${e.date}  ${e.summary}${e.status ? ` [${e.status}]` : ''}`);
    if (!entries.length) L.push('none');
    L.push('', '## Open follow-ups', '');
    const open = [];
    for (const p of listRecords(repo, 'follow-ups')) {
      try {
        const e = parseLedger(readRecord(repo, p) ?? '').entries[0], v = k => (e?.header.find(h => h.key === k)?.value ?? '').trim();
        if (e && v('status') === 'open' && v('for') === t.capability) open.push(`- ${v('summary')} (${p})`);
      } catch { /* an unreadable follow-up is not listed */ }
    }
    L.push(...(open.length ? open : ['none']), '');
  }
  if (t.kind === 'plan') {
    L.push('## Open findings', '');
    const found = [];
    try {
      for (const e of parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries)
        for (const l of e.body.split('\n')) if (OPEN.test(l)) found.push(`- entry ${e.number}: ${l}`);
    } catch { /* no ledger yet */ }
    L.push(...(found.length ? found : ['none']), '');
  }
  return L.join('\n');
}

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
    throw refuse('no-capability', 'stop', `there is no capability record for ${t.name}; start purpose first (kit start purpose ${t.name}).`, NOTHING_WRITTEN);
  {
    const prior0 = readStart(draftDir(repo, t)), pend = pendingCommit(repo, prior0);
    if (pend) throw refuse('earlier-commit-pending', 'stop', `the route ${prior0.recordsRoute ?? '?'} of ${prior0.action} already committed to the records branch (${shortOf(repo, pend)}) and its commit in the worktree failed; take that route again to finish.`, NOTHING_WRITTEN);
    if (prior0 && prior0.action !== action && !opts.fresh)
      throw refuse('other-action-started', 'stop', `the drafts folder ${draftDir(repo, t)} belongs to ${prior0.action}, which was started for ${t.label} and not finished; finish it with kit route ${prior0.action}, or start ${action} again with --fresh to replace the folder.`, NOTHING_WRITTEN);
  }
  let request = null;
  if (opts.request != null) request = opts.request;
  if (opts.requestFile != null) {
    try { request = readFileSync(resolve(ctx.cwd ?? repo, opts.requestFile), 'utf8'); }
    catch (e) { throw refuse('bad-request-file', 'retry-safe', `cannot read ${opts.requestFile}: ${firstLine(e)}.`, NOTHING_WRITTEN); }
  }
  const card = renderCard(doc, action, kitRoot), inputs = inputsBlock(ctx, doc, t, action, n, request);
  const drafts = draftsOf(doc, action, t);
  const dir = draftDir(repo, t), prior = readStart(dir), same = prior && prior.action === action && prior.target === t.label;
  const tip = branchTip(repo, RECORDS_BRANCH).tip, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  const header = {capability: t.capability, ...(t.kind === 'plan' ? {plan: t.name} : {}), action, route: 'pending', date: today(), session: sessionOf(env), base};
  const capCurrent = drafts.some(d => d.file === 'capability.md') ? readRecord(repo, capabilityFile(t.capability)) : null;
  // Nothing has been written so far. Build the drafts to write.
  const record = {action, target: t.label, date: today(), head: git(repo, ['rev-parse', 'HEAD'], {soft: true})?.trim() || null, recordsTip: tip, drafts: {}};
  const toWrite = [];
  for (const d of drafts) {
    const path = join(dir, d.file), kept = same && !opts.fresh && existsSync(path);
    if (kept) {
      const text = readFileSync(path, 'utf8'), old = prior.drafts?.[d.file];
      record.drafts[d.file] = {path, sha1: old?.sha1 ?? sha1(text), ...(old?.tip !== undefined ? {tip: old.tip} : d.file === 'capability.md' ? {tip} : {})};
    } else {
      const text = d.file === 'capability.md' ? capabilityText(kitRoot, t.capability, capCurrent, action === 'planning') : newEntry(kitRoot, d.id, d.entry, header);
      toWrite.push({path, text});
      record.drafts[d.file] = {path, sha1: sha1(text), ...(d.file === 'capability.md' ? {tip} : {})};
    }
  }
  if (prior && !same) rmSync(dir, {recursive: true, force: true});   // drafts of another action or target are abandoned
  ensureExcluded(repo);
  mkdirSync(dir, {recursive: true});
  for (const w of toWrite) writeFileSync(w.path, w.text);
  writeFileSync(join(dir, '.start.json'), JSON.stringify(record, null, 2) + '\n');
  const paths = drafts.map(d => record.drafts[d.file].path);
  // The inputs go where the card has its slot (a function replacer: project text may hold `$` sequences).
  const full = card.replace(SLOT, () => inputs.replace(/\n+$/, '\n')) + '\n# Drafts\n\n' + (paths.length ? paths.map(p => `- ${p}`).join('\n') + '\n\n' : 'none\n\n') + 'Fill each draft. Nothing is committed until the route.\n';
  return {output: full, drafts: paths, dir};
}

// ---- route
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
function setHeader(raw, key, value) {
  const lines = raw.split('\n');
  let end = lines.indexOf(''); if (end < 0) end = lines.length;
  const i = lines.slice(0, end).findIndex(l => l === `${key}:` || l.startsWith(`${key}: `)), line = value === '' ? `${key}:` : `${key}: ${value}`;
  if (i >= 0) lines[i] = line; else lines.splice(end, 0, line);
  return lines.join('\n');
}
const shortOf = (repo, commit) => git(repo, ['rev-parse', '--short', commit]).trim();
const pathsOf = (repo, commit) => git(repo, ['show', '--name-only', '--format=', commit]).split('\n').filter(Boolean).join(', ');

export function route(ctx, opts) {
  const {repo, kitRoot, env} = ctx, {action, route: name} = opts, doc = load(kitRoot);
  const t = targetOf(opts, doc, action);
  checkAction(doc, action, t, NOTHING_COMMITTED);
  const branch = checkout(repo, t, NOTHING_COMMITTED);
  const a = doc.actions.find(x => x.id === action);
  const defaults = [{name: 'blocked', to: BLOCKED_TARGET, kind: 'blocked', decided: []}, {name: 'findings', to: FINDINGS_TARGET, kind: 're-route', decided: []}];
  const routes = [...a.routes, ...defaults.filter(d => !a.routes.some(r => r.name === d.name))], names = routes.map(r => r.name);
  const r = routes.find(x => x.name === name);
  if (!r) throw refuse('no-such-route', 'retry-safe', `"${name}" is not a route of ${action}; the routes are: ${names.join(', ')}${didYouMean(name, names)}.`);
  if (action === 'planning' && t.kind === 'capability' && name === 'plan written')
    throw refuse('not-built', 'stop', "creating the change's branch is not built yet, so `planning` cannot take the route `plan written` on a capability target.");
  // The start record.
  const dir = draftDir(repo, t), started = readStart(dir);
  if (!started || started.action !== action || started.target !== t.label)
    throw refuse('not-started', 'retry-safe', `${action} was not started for ${t.label}; run: kit start ${action} ${t.capability}${t.kind === 'plan' ? ` --plan ${t.name}` : ''}.`);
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
  if (stopped && !owner)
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
    raw = setHeader(raw, 'authority', stopped && ['approval', 'completion'].includes(d.entry) ? owner : 'none needed');
    raw = setHeader(raw, 'date', today());
    if (hv(e, 'route') === 'pending') raw = setHeader(raw, 'route', name);
    const fixed = parseLedger(raw).entries[0], bad = validateEntry(kitRoot, fixed);
    if (bad.length) throw refuse('draft-invalid', 'retry-safe', `${d.file}: ${bad[0]}.`);
    entries.push({d, raw, body: fixed.body});
  }
  // Open findings.
  if (entries.some(x => x.body.split('\n').some(l => OPEN.test(l))) && name !== 'findings' && name !== 'blocked')
    throw refuse('findings-open', 'retry-safe', `a draft holds a finding that is still open; take the route findings (or blocked), or settle the finding first.`);
  if (name === 'findings' && !entries.some(x => x.body.split('\n').some(l => OPEN.test(l))))
    throw refuse('no-finding', 'retry-safe', 'the route findings needs at least one open finding line in an entry.');
  // Review actions change nothing but their ledger.
  if (isReview(a)) {
    const dirty = git(repo, ['status', '--porcelain']).split('\n').filter(l => l && !/^\?\? "?\.kit\//.test(l)).map(l => l.slice(3));
    if (dirty.length) throw refuse('dirty-worktree', 'stop', `a review changes nothing it reviews, and the worktree has changes: ${dirty.slice(0, 5).join(', ')}${dirty.length > 5 ? ', …' : ''}; put them back or commit them first.`);
  }
  // The capability draft.
  const cap = collected.find(x => x.file === 'capability.md'), capPath = capabilityFile(t.capability);
  if (cap) {
    const ph = PLACEHOLDER.exec(cap.text);
    if (ph) throw refuse('draft-invalid', 'retry-safe', `capability.md: a placeholder is still in the text: ${ph[0]}; replace it with what it asks for.`);
  }
  if (cap && !earlier) {
    const then = started.drafts['capability.md']?.tip ?? started.recordsTip, before = then ? readAt(repo, then, capPath) : null, now = readRecord(repo, capPath);
    if (before !== now) throw refuse('changed', 'retry-safe', `the capability record for ${t.capability} changed on the records branch since the start; run kit start ${action} ${t.capability}${t.kind === 'plan' ? ` --plan ${t.name}` : ''} --fresh, and redo the draft on the new text.`);
  }
  // ---- Commit.
  const session = sessionOf(env), message = `${action}: ${name} (${t.label})\n\nKit-Action: ${action}\nKit-Route: ${name}\nKit-Target: ${t.label}\nKit-To: ${r.to}\nKit-Session: ${session}\n`;
  const pathOf = d => d.id === 'capability-ledger' ? capabilityLedger(t.capability) : d.id === 'research' ? researchFile(t.capability) : planLedger(t.name);
  const onRecords = entries.filter(x => x.d.id !== 'plan-ledger');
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
  rmSync(dir, {recursive: true, force: true});
  const out = [...lines, `next: ${r.to} for ${t.label}`];
  if (TAKES[r.to]) out.push(runLine(r.to, t));
  return {output: out.join('\n') + '\n', commits: lines, to: r.to};
}
