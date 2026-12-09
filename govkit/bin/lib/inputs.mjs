// What `start` prints as the inputs, and the facts derived from committed records and git that it, `open`, `route` and
// `items` share. Everything here is built from committed records and git (drafts are laid over only where a caller passes
// them). It runs no write.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {git, defaultRef, readAt, listAt, revParse, commitOf, branchTip, codeTree, worktreesOf} from './git-store.mjs';
import {readRecord, listRecords} from './store.mjs';
import {parseLedger} from './records.mjs';
import {roundsSince, readLedger} from './finding.mjs';
import {footEntry} from './foot.mjs';
import {NAME, ACTIONS, CHANGE_PREFIX, RECORDS_BRANCH, RESEARCH_FILE, purposeFile, itemFile, requirementsFile, planFile, planLedger, draftsDir} from './paths.mjs';
import {parsePlan, follows, isDue, firstLookLine, researchLine, levelOf, inLevel, planPart, meaningOf, parseItem, parseRequirements, itemStates, orderOf, placeholdersOf, scenarioLines} from './plan.mjs';
import {followUpsOf, countsLine} from './follow-up.mjs';
import {keepsSizeList, isKitText, isKitTextFolder} from './text-size.mjs';

// The lines that tell a plan review its level, and with `steps` the steps of that level (those of the plan-review card up to it), as a worker is given them.
// A delivery review has no level: a worker is given all the steps of its card. '' for any other action.
export function levelText(doc, plan, action, steps = true, holds = undefined) {
  const f = plan?.ratings?.present ? follows(plan) : null, due = s => isDue(s.when?.trim(), holds === undefined ? f?.holds ?? null : holds);
  if (action === 'delivery-review') return steps ? `This is the delivery review. Do these steps and write what you find in the entry:\n\n${(doc.actions.find(a => a.id === action)?.steps ?? []).filter(due).map(s => `- ${collapse(s.text)}`).join('\n')}` : '';
  if (action !== 'plan-review') return '';
  const level = f ? f.planReview.level ?? 'review' : levelOf(plan) || 'review', card = doc.actions.find(a => a.id === 'plan-review');
  const todo = steps ? (card?.steps ?? []).filter(s => s.label !== 'read-plan' && inLevel(s.label, level) && due(s)).map(s => `- ${collapse(s.text)}`) : [];
  return `This is the plan review, at the level ${level}${steps ? '. Do these steps, each level adding to the one below, and write what you find in the entry' : ''}.${todo.length ? `\n\n${todo.join('\n')}` : ''}`;
}
// Whether any item of the plan holds requirement text (an added, changed or removed requirement), read from the items on the records branch.
export const itemsHoldText = (repo, plan) => (plan?.items ?? []).some(id => NAME.test(id) && (readItem(readRecord(repo, itemFile(id)))?.parsed?.capabilities ?? []).some(c => c.ops?.length));
// Whether the project keeps a size list for its kit text: read from its repository, never from the kit folder. It makes the proof of kit text due in a plan.
export const kitTextOf = repo => keepsSizeList(repo);
// Whether a plan's parts or task steps name kit text: a kit text file, or a folder that holds some.
export const namesKitText = plan => (plan?.affected?.parts ?? []).some(p => isKitText(p.path) || (p.folder && isKitTextFolder(`${p.path}/`))) || (plan?.tasks ?? []).some(t => (t.steps ?? []).some(s => s.file && isKitText(s.file)));
// The kit-text requirements as the sessions of a plan that changes kit text are given them: {heading, body}, or null when the project keeps no size list for kit text, the plan names none,
// an item already belongs to kit-text (its requirements are given as the item's own), or the default branch holds none. `caps`: the capabilities the plan's items touch.
export function kitTextBlock(repo, plan, caps) {
  if (!kitTextOf(repo) || !namesKitText(plan) || (caps ?? []).includes('kit-text')) return null;
  const ref = defaultOrHead(repo), req = readAt(repo, ref, requirementsFile('kit-text'));
  if (req === null) return null;
  return {heading: 'Kit text requirements (this plan changes kit text)', body: ['This plan names kit text in its parts or steps, so these requirements, from the default branch, bind it whatever capability its items belong to:', '', ...fence(req)].join('\n')};
}
// The capabilities the named items touch, drafted or recorded.
const capsOfItems = (repo, name, ids) => [...new Set(ids.flatMap(id => touches(readItem(NAME.test(id) ? draftedItem(repo, name, id) ?? readRecord(repo, itemFile(id)) : null))))];
// The conditions that hold for the named plan, with its items' requirement text read; null for a plan with no ratings, so that every step and section is due.
export function holdsFor(repo, name) {
  const p = parsePlan(planText(repo, name) ?? '');
  return p.ratings?.present ? follows({...p, requirementText: itemsHoldText(repo, p), kitText: kitTextOf(repo)}).holds : null;
}

// The placeholders of one record template (`plan`, `capability`, `items`, …).
export const templatePlaceholders = (kitRoot, name) => placeholdersOf(readFileSync(join(kitRoot, 'records', `${name}.md`), 'utf8'));
export const today = () => new Date().toISOString().slice(0, 10);
export const sessionOf = env => env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? env.ANTIGRAVITY_CONVERSATION_ID ?? env.PASEO_AGENT_ID ?? 'unknown';
const OPEN = /^- \[open\]/, collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
export const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body.replace(/\n+$/, ''), f]; };

// ---- git facts
export const primaryTop = repo => worktreesOf(repo)[0]?.path ?? repo;
// The default ref; when it cannot be resolved, the HEAD of the primary checkout.
// The default ref a reader uses. In a clone the resolution names the remote's branch; when the local branch of that name
// holds everything the remote one does (a merge made here and not yet published, as the manual policy leaves it), the local
// branch is the one to read, so what was delivered here shows as delivered and the next change starts from it.
export function defaultOrHead(repo) {
  let ref;
  try { ref = defaultRef(repo); } catch { return commitOf(primaryTop(repo), 'HEAD') ?? 'HEAD'; }
  const m = /^(?:refs\/remotes\/)?([^/]+)\/(.+)$/.exec(ref);
  if (!m || commitOf(repo, `refs/remotes/${m[1]}/${m[2]}`) === null) return ref;
  const local = `refs/heads/${m[2]}`;
  if (commitOf(repo, local) === null) return ref;
  return git(repo, ['merge-base', '--is-ancestor', ref, local], {soft: true}) !== null ? m[2] : ref;
}
// In a clone: the local and the remote default branch, when both exist ({local, remote, name}), else null.
export function defaultPair(repo) {
  let ref;
  try { ref = defaultRef(repo); } catch { return null; }
  const m = /^(?:refs\/remotes\/)?([^/]+)\/(.+)$/.exec(ref);
  if (!m) return null;
  const remote = `refs/remotes/${m[1]}/${m[2]}`, local = `refs/heads/${m[2]}`;
  if (!revParse(repo, remote) || !revParse(repo, local)) return null;
  return {local, remote, name: m[2], remoteName: `${m[1]}/${m[2]}`};
}
// The pair when neither contains the other: what one holds the other lacks, so neither alone says what was delivered.
export function defaultDiverged(repo) {
  const p = defaultPair(repo);
  if (!p) return null;
  const anc = (a, b) => git(repo, ['merge-base', '--is-ancestor', a, b], {soft: true}) !== null;
  return anc(p.local, p.remote) || anc(p.remote, p.local) ? null : p;
}
// The full commit id of a ref, or 'none': what an item's and an entry's base holds (a short id may grow ambiguous).
export const fullRef = (repo, ref) => commitOf(repo, ref) ?? 'none';
export const shortRef = (repo, ref) => git(repo, ['rev-parse', '--short', ref], {soft: true})?.trim() || 'none';
// The worktree where a branch is checked out, or null.
export function worktreeOf(repo, branch) {
  return worktreesOf(repo).find(w => w.branch === branch)?.path ?? null;
}
const readJson = path => { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } };

// ---- capabilities
// The names with a purpose on the records branch.
export const capabilityNames = repo => [...new Set(listRecords(repo, 'capabilities').map(p => /^capabilities\/([^/]+)\/purpose\.md$/.exec(p)?.[1]).filter(n => n && NAME.test(n)))].sort();
export const requirementsAt = (repo, ref, c) => parseRequirements(readAt(repo, ref, requirementsFile(c)) ?? '').requirements;
export const whatItIs = text => {
  const lines = String(text).split('\n'), i = lines.findIndex(l => /^\s*-\s*\*\*What it is:\*\*/.test(l));
  if (i < 0) return null;
  const s = lines[i].replace(/^\s*-\s*\*\*What it is:\*\*\s*/, '').trim() || (lines.slice(i + 1).find(l => l.trim()) ?? '').trim();
  return s || null;
};

// ---- items
// One item file: {raw, status, summary, base, note, authority, parsed} or null when it is not an item with a foot.
export function readItem(text) {
  if (text === null || text === undefined) return null;
  const e = footEntry(text);
  if (!e || e.header[0]?.key !== 'entry') return null;
  return {raw: text, entry: e, kind: hv(e, 'kind'), record: hv(e, 'record'), status: hv(e, 'status'), summary: hv(e, 'summary'), base: hv(e, 'base'),
    note: hv(e, 'note'), authority: hv(e, 'authority'), route: hv(e, 'route'), parsed: parseItem(e.body)};
}
// Every item file on the records branch: {id: item}. A file that does not parse is left out.
export function itemsOf(repo) {
  const out = {};
  for (const p of listRecords(repo, 'items')) {
    const id = /^items\/([^/]+)\.md$/.exec(p)?.[1];
    if (!id || !NAME.test(id)) continue;
    const it = readItem(readRecord(repo, p));
    if (it) out[id] = it;
  }
  return out;
}
// The items that plans delivered and the owner accepted, read at `ref`: each plan whose ledger has a completion entry with
// outcome accepted delivers the items its plan names.
// In a clone both the local and the remote default branch are read, when both exist: a merge made here and not yet published
// is a delivery, and so is one published from elsewhere.
export function deliveredIds(repo, ref) {
  const out = [], pair = defaultPair(repo);
  for (const at of [...new Set([ref, ...(pair ? [pair.local, pair.remote] : [])])]) for (const p of listAt(repo, at, 'plans')) {
    const m = /^plans\/([^/]+)\/ledger\.md$/.exec(p);
    if (!m) continue;
    let accepted = false;
    try { accepted = parseLedger(readAt(repo, at, p) ?? '').entries.some(e => hv(e, 'kind') === 'completion' && hv(e, 'outcome') === 'accepted'); } catch { /* an unreadable ledger delivers nothing */ }
    if (accepted) out.push(...parsePlan(readAt(repo, at, `plans/${m[1]}/plan.md`) ?? '').items);
  }
  return [...new Set(out)];
}
// [[id, blob]]: each item's file on the records branch at `tip` (default: its tip) as a blob id, or 'none'. A plan's review
// records them (the trailer Govkit-Items), so that a later change of an item is seen.
export function itemBlobs(repo, ids, tip = branchTip(repo, RECORDS_BRANCH).tip) {
  return ids.map(id => [id, (tip && NAME.test(id) ? git(repo, ['rev-parse', '--verify', '--quiet', `${tip}:${itemFile(id)}`], {soft: true})?.trim() : null) || 'none']);
}
export const itemsTrailer = pairs => pairs.map(([id, b]) => `${id}=${b}`).join(', ');
export const parseItemsTrailer = s => s == null ? null : new Map(String(s).split(',').map(x => x.trim()).filter(Boolean).map(x => x.split('=')));
export const planText = (repo, plan) => { try { return readFileSync(join(repo, planFile(plan)), 'utf8'); } catch { return null; } };
// The route a plan ended with on its branch, or null: its last route goes to no action (withdrawn), as `next` reads it.
export function endedOn(repo, ref, plan) {
  const out = git(repo, ['log', '--topo-order', '-1', '--format=%B', `--grep=^Govkit-Target: plan ${plan}$`, ref], {soft: true});
  if (!out) return null;
  const t = Object.fromEntries(out.split('\n').map(l => /^Govkit-(Route|To): (.*)$/.exec(l)).filter(Boolean).map(m => [m[1].toLowerCase(), m[2]]));
  return t.route && !['findings', 'blocked'].includes(t.route) && t.to && !ACTIONS.includes(t.to) ? t.route : null;
}
// Every local branch change/<p> is a plan: [{plan, items, text, parsed, committed, worktree, ended}]. Its items come from the plan
// at the branch tip; else from the plan in its worktree; else from the start record of its drafts there. A plan that ended
// (withdrawn) keeps its branch until the owner releases it, and holds no item (inProgressOf).
export function openPlans(repo) {
  const out = [];
  for (const ref of (git(repo, ['for-each-ref', '--format=%(refname)', `refs/heads/${CHANGE_PREFIX}`], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const plan = ref.slice(`refs/heads/${CHANGE_PREFIX}`.length);
    if (!NAME.test(plan)) continue;
    const wt = worktreeOf(repo, `${CHANGE_PREFIX}${plan}`);
    let text = readAt(repo, ref, planFile(plan)), committed = text !== null;
    if (text === null && wt) text = planText(wt, plan);
    const parsed = parsePlan(text ?? '');
    const start = wt ? readJson(join(wt, draftsDir(plan), '.start.json')) : null;
    let items = parsed.items;
    if (!items.length && start) items = start.items ?? [];
    // At the meaning stage the place is made and the plan not approved: nothing of its own on the branch, and no approval in its start record.
    const own = git(repo, ['rev-list', '--count', `${defaultOrHead(repo)}..${ref}`], {soft: true});
    const stage = !committed && own !== null && Number(own.trim()) === 0 && start && !start.approved && start.stage === 'meaning' ? 'meaning' : 'open';
    out.push({plan, items, text, parsed, committed, worktree: wt, stage, ended: endedOn(repo, ref, plan)});
  }
  return out;
}
// id → the open plan that names it, leaving out the plan `except`.
export function inProgressOf(plans, except = null) {
  const out = {};
  for (const p of plans) if (p.plan !== except && !p.ended) for (const id of p.items) if (!(id in out)) out[id] = p.plan;
  return out;
}
// Why an item is stale, or []: each requirement it changes or removes must read at the default ref as it did at its base.
const sameReq = (a, b) => !!a && !!b && JSON.stringify([a.name, a.removed, a.sentence, a.scenarios]) === JSON.stringify([b.name, b.removed, b.sentence, b.scenarios]);
// An add is stale when a live requirement at the default ref has its name (another plan added it since), unless the item's own
// change or remove of that requirement frees the name.
export function staleOf(repo, item, ref) {
  const out = [], caps = item?.parsed?.capabilities ?? [], ops = caps.flatMap(c => c.ops.filter(o => o.op !== 'add').map(o => ({c: c.name, n: o.n})));
  if (ops.length) {
    const base = item.base && item.base !== 'none' ? revParse(repo, item.base) : null;
    if (!base) return [`its base "${item.base || 'none'}" is not a commit of this repository`];
    for (const {c, n} of ops) {
      const then = requirementsAt(repo, base, c).find(r => r.n === n), now = requirementsAt(repo, ref, c).find(r => r.n === n);
      if (!sameReq(then, now)) out.push(`${c} R${n} changed since its base ${shortRef(repo, base)}`);
    }
  }
  for (const c of caps) {
    const own = new Set(c.ops.filter(o => o.op !== 'add').map(o => o.n)), live = requirementsAt(repo, ref, c.name).filter(r => !r.removed && !own.has(r.n));
    for (const o of c.ops.filter(o => o.op === 'add')) {
      const r = live.find(x => x.name.toLowerCase() === o.name.replace(/\s+/g, ' ').trim().toLowerCase());
      if (r) out.push(`${c.name} already has a requirement "${r.name}" (R${r.n})`);
    }
  }
  return out;
}
// The project's items as one view. `overlay` is {id: item} of drafts laid over the records branch.
// wanted: {id: parsed} of the items wanted and not delivered; states and order over them.
export function projectItems(repo, ref, {overlay = {}, except = null, plans = null} = {}) {
  const all = {...itemsOf(repo)}, delivered = deliveredIds(repo, ref);
  for (const [id, it] of Object.entries(overlay)) all[id] = it;
  const open = Object.fromEntries(Object.entries(all).filter(([id, it]) => it.status === 'wanted' && !delivered.includes(id)));
  const wanted = Object.fromEntries(Object.entries(open).map(([id, it]) => [id, it.parsed]));
  plans = plans ?? openPlans(repo);
  const inProgress = inProgressOf(plans, except), states = itemStates(wanted, delivered, inProgress), order = orderOf(wanted, delivered);
  // The reasons an item that reads ready is stale (the states stay as they are: open refuses with item-stale).
  const stale = {};
  for (const [id, it] of Object.entries(open)) if (states[id] === 'ready') { const why = staleOf(repo, it, ref); if (why.length) stale[id] = why; }
  return {all, open, wanted, delivered, plans, inProgress, states, stale, order};
}
export const touches = it => [...new Set((it?.parsed?.capabilities ?? []).map(c => c.name))];
export function itemLine(id, it, state) {
  const deps = it?.parsed?.dependsOn ?? [], caps = touches(it);
  return `- ${id}: ${it?.summary || '(no summary)'} — ${state} · touches ${caps.join(', ') || 'nothing'} · depends on ${deps.length ? deps.join(', ') : 'nothing'}`;
}
// The lines of `govkit items` and of the inputs' Wanted items: in orderOf order; `all` adds delivered and dropped ones.
export function itemLines(view, {capability = null, ready = false, all = false} = {}) {
  const pick = (id, it) => (!capability || touches(it).includes(capability));
  const out = [];
  for (const id of view.order) {
    const it = view.open[id], state = view.states[id], why = view.stale?.[id];
    if (!pick(id, it) || (ready && (state !== 'ready' || why))) continue;
    out.push(itemLine(id, it, why ? `stale: ${why.join('; ')}` : state));
  }
  if (all && !ready) for (const id of Object.keys(view.all).sort()) {
    const it = view.all[id];
    if (id in view.open || !pick(id, it)) continue;
    out.push(itemLine(id, it, view.delivered.includes(id) ? 'delivered' : it.status === 'dropped' ? `dropped${it.note ? ` (${it.note.replace(/^dropped:\s*/, '')})` : ''}` : it.status || 'no status'));
  }
  return out;
}

// ---- research
// The files and folders of a ref's tree, listed once per call (the cache is that call's).
function treeOf(cache, repo, ref) {
  if (!cache.has(ref)) {
    const files = new Set(), dirs = new Set();
    for (const f of (git(repo, ['ls-tree', '-r', '--full-tree', '--name-only', '-z', ref], {soft: true}) ?? '').split('\0')) {
      if (!f) continue;
      files.add(f);
      for (let i = f.indexOf('/'); i >= 0; i = f.indexOf('/', i + 1)) dirs.add(f.slice(0, i));
    }
    cache.set(ref, {files, dirs});
  }
  return cache.get(ref);
}
const inTree = (tree, p) => tree.files.has(p) || tree.dirs.has(p);
// Whether a path a report names has changed on the default ref since the report's base. A path counts when it exists at the
// base or at the default ref (a path deleted since the base is a change); `:12` or `:12-20` after a path is a line, not part of it.
const SURFACES = /^## (?:Repository surfaces|What was read)\s*$/;   // a report's section, and a note's
function sourcesChanged(repo, ref, entry, cache) {
  const base = revParse(repo, hv(entry, 'base') || 'none');
  if (!base) return false;
  const lines = entry.body.split('\n'), i = lines.findIndex(l => SURFACES.test(l));
  if (i < 0) return false;
  const rest = lines.slice(i + 1), j = rest.findIndex(l => /^## /.test(l)), body = (j < 0 ? rest : rest.slice(0, j)).join('\n');
  const then = treeOf(cache, repo, base), now = treeOf(cache, repo, ref);
  const paths = [...new Set([...body.matchAll(/`([^`\n]+)`/g)].map(m => m[1].trim().replace(/:\d+(-\d+)?$/, '').replace(/^\.\//, '').replace(/\/$/, '')).filter(p => p && (inTree(then, p) || inTree(now, p))))];
  if (!paths.length) return false;
  return spawnSync('git', ['--literal-pathspecs', '-C', repo, 'diff', '--quiet', base, ref, '--', ...paths], {stdio: 'ignore'}).status === 1;
}
const FLAG = ' [sources changed]';
// The project's research entries, or null when the file cannot be read.
export const researchEntries = repo => { try { return parseLedger(readRecord(repo, RESEARCH_FILE) ?? '').entries; } catch { return null; } };

// The standards that go with a plan: testing when its Tests section is not none, documentation likewise.
export function standardsFor(text) {
  if (text === null) return [];
  const p = parsePlan(text), out = [];
  if (p.tests.text.trim() && !p.tests.none) out.push('testing');
  if (p.documentation.text.trim() && !p.documentation.none) out.push('documentation');
  return out;
}

// ---- the blocks of the inputs
function capabilitiesBlock(repo, ref, L) {
  L.push('## Capabilities', '');
  const names = capabilityNames(repo);
  for (const c of names) {
    const s = whatItIs(readRecord(repo, purposeFile(c)) ?? '');
    L.push(s ? `- ${c}: ${s}` : `- ${c}`);
    for (const r of requirementsAt(repo, ref, c).filter(x => !x.removed)) L.push(`  - R${r.n} · ${r.name}`);
  }
  if (!names.length) L.push('none');
  L.push('');
}
function researchBlock(repo, ref, L, cache) {
  L.push('## Research entries', '');
  const entries = researchEntries(repo);
  if (entries === null) L.push('(the research file could not be read)');
  else for (const e of entries) L.push(`- ${e.number}  ${hv(e, 'kind')}  ${hv(e, 'date')}  ${hv(e, 'summary')}${hv(e, 'status') ? ` [${hv(e, 'status')}]` : ''}${['report', 'note'].includes(hv(e, 'kind')) && sourcesChanged(repo, ref, e, cache) ? FLAG : ''}`);
  if (entries !== null && !entries.length) L.push('none');
  if (entries !== null) L.push(`The next research entry will be number ${entries.length + 1}. Entries drafted in this action are numbered in the order they are committed: questions first, then reports and notes.`);
  L.push('');
}
// `## Project rules for this action`: the action's rules from govkit.yaml, then the paths to read (each must exist at the ref).
export function rulesBlock(repo, ref, config, action) {
  const a = config?.actions?.[action];
  if (!a || (!a.rules.length && !a.read.length)) return [];
  const L = ['## Project rules for this action', '', ...a.rules.map(r => `- ${r}`)];
  if (a.read.length) {
    if (a.rules.length) L.push('');
    L.push('Read before you go on:', ...a.read.map(p => `- ${p}${readAt(repo, ref, p.replace(/^\.\//, '')) === null && !listAt(repo, ref, p.replace(/^\.\/|\/$/g, '')).length ? ' (missing)' : ''}`));
  }
  return [...L, ''];
}
// The item files of a plan: as they are on the records branch, or, when the item was drafted and changed since the draft was made
// (an item not yet approved, or one revised), the draft in the drafts folder, as the route's check reads it.
function draftedItem(repo, name, id) {
  const file = `item.${id}.md`, dir = join(repo, draftsDir(name));
  try {
    const text = readFileSync(join(dir, file), 'utf8'), made = JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')).drafts?.[file]?.sha1;
    return createHash('sha1').update(text).digest('hex') === made ? null : text;
  } catch { return null; }
}
function itemsOfPlanBlock(repo, name, ids, L) {
  L.push('## Items of this plan', '');
  const texts = Object.fromEntries(ids.map(id => [id, NAME.test(id) ? draftedItem(repo, name, id) : null]));
  for (const id of ids) {
    const text = texts[id] ?? (NAME.test(id) ? readRecord(repo, itemFile(id)) : null);
    L.push(`### ${id}`, '', ...(text === null ? ['not on the records branch'] : [...(texts[id] ? ['drafted, not yet approved (the draft in the drafts folder):', ''] : []), ...fence(text)]), '');
  }
  if (!ids.length) L.push('none', '');
  const parsed = Object.fromEntries(ids.map(id => [id, readItem(texts[id] ?? (NAME.test(id) ? readRecord(repo, itemFile(id)) : null))?.parsed]).filter(([, p]) => p));
  L.push('### Scenarios to show', '', 'A row of How each scenario is shown names a scenario by its name.', '', ...(scenarioLines(parsed, ids).length ? scenarioLines(parsed, ids) : ['none']), '');
}
function findingsBlock(repo, t, L) {
  L.push('## Open findings', '');
  const found = [];
  try {
    for (const e of parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries)
      for (const l of e.body.split('\n')) if (OPEN.test(l)) found.push(`- entry ${e.number}: ${l}`);
  } catch { /* no ledger yet */ }
  L.push(...(found.length ? found : ['none']), '');
}

// One line under the open findings: the rounds of findings or blocks since the owner's last answer (the stop is in `route`).
function roundsLine(repo, t, L) {
  let rs;
  try { rs = roundsSince(readLedger(repo, t.name)); } catch (e) { L.pop(); L.push(`Rounds since the owner's last answer: cannot be counted (${e.message}).`, ''); return; }
  L.pop();
  L.push(`Rounds since the owner's last answer: ${rs.count}${rs.count ? ` (entries ${rs.entries.join(', ')})` : ''}.${rs.count >= 3 ? " The corrections need the owner's answer first: show them what keeps failing and why, then pass their words with --owner." : ''}`, '');
}

// The plan is read from its file in the worktree: the inputs give its path, and the part an action starts from (planning: the path only).
// The two reviews judge the whole plan, so they are given it whole.
const PLAN_PART = {completion: 'Meaning', execute: 'Tasks'}, PLAN_WHOLE = ['plan-review', 'delivery-review'];
function planBlock(repo, name, text, action, L, path = join(repo, planFile(name))) {
  L.push('## The plan as it stands', '');
  if (text === null) { L.push('not written yet', ''); return; }
  L.push(`Path: ${path}`, '');
  if (PLAN_WHOLE.includes(action)) { L.push('The whole plan as it stands.', '', ...fence(text.replace(/\n+$/, '')), ''); return; }
  const part = PLAN_PART[action];
  if (part) { const body = part === 'Meaning' ? meaningOf(text) : planPart(text, part); L.push(`The ${part} part as it stands; read the rest of the plan in that file.`, '', ...(body === null ? [`(the plan has no ${part === 'Meaning' ? 'Items line' : `"## ${part}" part`})`] : fence(body)), ''); }
}

// The lines of `## Changed files`: each file that differs between the change branch's merge base with the default branch and HEAD,
// leaving out plans/<name>/, with the numbers of the tasks whose text in the plan names it (its full path or its base name).
export function changedFilesLines(repo, name, text) {
  const base = git(repo, ['merge-base', defaultOrHead(repo), 'HEAD'], {soft: true})?.trim();
  if (!base) return ['unknown (HEAD has no merge base with the default branch)'];
  const files = (git(repo, ['diff', '--name-only', codeTree(repo, base), codeTree(repo, 'HEAD')], {soft: true}) ?? '').split('\n').filter(f => f && !f.startsWith(`plans/${name}/`));
  const tasks = parsePlan(text ?? '').tasks.filter(t => t.n !== null).map(t => ({n: t.n, text: [t.title, t.realizes, t.stepsText, t.proof, t.read, t.where].join('\n')}));
  const names = (path, t) => [path, path.split('/').at(-1)].some(x => new RegExp(`(?<![\\w./-])${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(t));
  return files.map(f => { const n = tasks.filter(t => names(f, t.text)).map(t => t.n); return `- ${f} · ${n.length ? `task ${n.join(', ')}` : 'no task'}`; });
}

// The inputs as {head, sections: [{title, text}]}: the lines before the first `## ` heading, then each `## ` section (a heading inside a fenced block is text).
export function splitInputs(inputs) {
  const head = [], sections = [];
  let fence = null;
  for (const line of String(inputs).replace(/\n+$/, '').split('\n')) {
    if (fence) { if (line.trim() === fence) fence = null; }
    else { const f = /^(`{3,})/.exec(line); if (f) fence = f[1]; }
    if (!fence && /^## /.test(line) && !/^`{3,}/.test(line)) sections.push({title: line.slice(3).trim(), lines: [line]});
    else (sections.length ? sections.at(-1).lines : head).push(line);
  }
  return {head: head.join('\n'), sections: sections.map(x => ({title: x.title, text: x.lines.join('\n').replace(/\n+$/, '')}))};
}
// The inputs a later start does not print again when this session was given them and they have not changed: one line each names them.
export const NAMED_INPUTS = ['The plan as it stands', 'Items of this plan', 'Requirements now', 'Capabilities', 'Open follow-ups'];
// What a later start prints of the inputs: the head, the sections `known(title, hash)` says the session was given unchanged (one line each), and the others whole.
export function changedInputs(parts, known, hash, {action, name}) {
  const out = [parts.head, ''];
  out.push(`The inputs you were given and that have not changed are named in one line each, not printed again. To print all: govkit start ${action} ${name} --full`, '');
  for (const x of parts.sections) {
    if (!known(x.title, hash(x.text))) { out.push(x.text, ''); continue; }
    const path = /^Path: (.+)$/m.exec(x.text)?.[1];
    out.push(`- ${x.title}${path ? ` (${path})` : ''}: unchanged since you were given it`);
  }
  return out.join('\n').replace(/\n+$/, '') + '\n';
}

// The inputs of `start`. `o`: {stage: 'intent' | 'meaning' | 'open', items: the plan's items, config}.
export function inputsBlock(ctx, t, action, n, request, o = {}) {
  const {repo} = ctx, L = ['# Inputs', '', `- Target: ${t.label}`, `- Stage: ${o.stage === 'meaning' ? `meaning, not approved (${CHANGE_PREFIX}${t.name}; nothing is committed on it until the owner's yes to the plan)` : o.plan ? 'meaning, drafted and not approved (no change is open yet; only the drafts folder exists)' : o.stage === 'intent' ? 'intent (no change is open yet)' : `open (${CHANGE_PREFIX}${t.name})`}`,
    `- Date: ${today()}`, `- Session: ${sessionOf(ctx.env)}`, `- Next for the target: ${n.action ? `${n.action} (${n.why})` : `nothing (${n.why})`}`, ''];
  if (request !== null && request !== undefined) L.push("## The owner's request", '', request, '');
  const ref = defaultOrHead(repo), cache = new Map(), ids = o.items ?? [];
  if (action === 'planning') {
    // The first look, once given: the line to tell the owner, and how far research goes.
    if (o.firstLook) L.push('## First look', '', `Tell the owner, in one line: ${firstLookLine(o.firstLook)}`, researchLine(o.firstLook), '');
    capabilitiesBlock(repo, ref, L);
    const view = projectItems(repo, ref, {except: t.name}), lines = itemLines(view);
    L.push('## Wanted items', '', ...(lines.length ? lines : ['none']), '');
    L.push('## Open follow-ups', '');
    const all = followUpsOf(repo), open = all.filter(f => f.status === 'open');
    L.push(`Follow-ups: ${countsLine(all)}`, '');
    for (const f of open) L.push(`- ${f.id} · for ${f.for} · ${f.summary}`, `  note: ${f.note || 'none'}`);
    if (!open.length) L.push('none');
    L.push('');
    // Offered follow-ups no open plan will ask about: seen in direct work, or in a plan that is not open (this plan counts as open).
    const openPlans = new Set([t.name, ...view.plans.filter(p => !p.ended).map(p => p.plan)]);
    const unasked = all.filter(f => f.status === 'offered' && !openPlans.has(f.seenIn));
    L.push('## Offered follow-ups to put to the owner', '');
    for (const f of unasked) L.push(`- ${f.id} · for ${f.for} · seen in ${f.seenIn}${f.project !== 'none' ? ` · from project ${f.project}` : ''} · ${f.summary}`);
    if (!unasked.length) L.push('none');
    L.push('');
    researchBlock(repo, ref, L, cache);
    L.push('## Open plans', '');
    const shown = view.plans.filter(p => p.plan !== t.name && !p.ended);
    for (const p of shown) {
      const files = (git(repo, ['diff', '--name-only', `${ref}...${CHANGE_PREFIX}${p.plan}`], {soft: true}) ?? '').split('\n').filter(Boolean);
      L.push(`- ${p.plan}: items ${p.items.join(', ') || 'none yet'}`,
        `  - Files: ${files.length ? files.slice(0, 20).join(', ') + (files.length > 20 ? ` (+${files.length - 20} more)` : '') : 'none'}`);
    }
    if (!shown.length) L.push('none');
    L.push('');
    L.push(...rulesBlock(repo, ref, o.config, action));
    L.push('## Standards', '', 'Before writing a Tests section that is not "none", read `govkit standard testing`. Before a Documentation section that is not "none", read `govkit standard documentation`.', '');
    L.push('## Drafting', '', 'A purpose or an item is drafted on request, from the record as it stands or from the template:', '',
      `- govkit draft ${t.name} item <id>`, `- govkit draft ${t.name} purpose <capability>`, '');
    if (o.stage === 'open' || o.plan) {
      planBlock(repo, t.name, o.plan ? o.plan.text : planText(repo, t.name), action, L, o.plan?.path);
      itemsOfPlanBlock(repo, t.name, ids, L);
      const kt = kitTextBlock(repo, parsePlan((o.plan ? o.plan.text : planText(repo, t.name)) ?? ''), capsOfItems(repo, t.name, ids)); if (kt) L.push(`## ${kt.heading}`, '', kt.body, '');
      findingsBlock(repo, t, L);
      if (o.stage === 'open') roundsLine(repo, t, L);
    }
    return L.join('\n');
  }
  findingsBlock(repo, t, L);
  const text = planText(repo, t.name);
  planBlock(repo, t.name, text, action, L);
  itemsOfPlanBlock(repo, t.name, ids, L);
  if (action === 'delivery-review') { const l = changedFilesLines(repo, t.name, text); L.push('## Changed files', '', ...(l.length ? l : ['none']), ''); }
  L.push('## Requirements now', '');
  const caps = [...new Set(ids.flatMap(id => touches(NAME.test(id) ? readItem(readRecord(repo, itemFile(id))) : null)))];
  for (const c of caps) {
    const req = readAt(repo, ref, requirementsFile(c));
    L.push(`### ${c}`, '', ...(req === null ? [`none yet (${requirementsFile(c)} is not on the default branch)`] : fence(req)), '');
  }
  if (!caps.length) L.push('none', '');
  const kt = kitTextBlock(repo, parsePlan(text ?? ''), caps); if (kt) L.push(`## ${kt.heading}`, '', kt.body, '');
  if (action === 'plan-review') {
    L.push('## Research the plan relies on', '');
    const cited = text === null ? [] : parsePlan(text).research.cited, entries = researchEntries(repo) ?? [], start = L.length;
    for (const c of cited) {
      const e = entries.find(x => x.number === c);
      L.push(e ? `- #${c} ${hv(e, 'kind')} · outcome: ${hv(e, 'outcome') || '—'} · ${hv(e, 'summary')}${['report', 'note'].includes(hv(e, 'kind')) && sourcesChanged(repo, ref, e, cache) ? FLAG : ''}` : `- #${c} missing`);
    }
    if (L.length === start) L.push('none');
    L.push('');
  }
  L.push(...rulesBlock(repo, ref, o.config, action));
  return L.join('\n');
}
