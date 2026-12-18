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
import {roundsSince, readLedger} from './ledger-state.mjs';
import {NAME, ACTIONS, CHANGE_PREFIX, RECORDS_BRANCH, RESEARCH_FILE, purposeFile, itemFile, requirementsFile, changeFile, planFile, planLedger, draftsDir} from './paths.mjs';
import {resolveArtifactAt, CHANGE_DRAFT, LEGACY_DRAFT} from './change-artifact.mjs';
import {parsePlan, follows, parseRequirements, itemStates, orderOf, placeholdersOf, scenarioLines, assignmentOf, pathIn, criteriaOf, baselineProblems} from './plan.mjs';
import {followUpsOf, linkedFollowUps} from './follow-up-state.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {keepsSizeList} from './text-size.mjs';
import {renderInputs} from './start-inputs.mjs';
import {STOP_AT} from './action-core.mjs';
import {collapse, hv, fence, levelText, namesKitText, whatItIs, readItem, inProgressOf, touches, itemLine, itemLines, standardsFor as planStandardsFor, splitInputs, NAMED_INPUTS, changedInputs} from './inputs-core.mjs';
export {levelText, namesKitText, whatItIs, readItem, itemsTrailer, parseItemsTrailer, inProgressOf, touches, itemLine, itemLines, splitInputs, NAMED_INPUTS, changedInputs, fence} from './inputs-core.mjs';

// Task workers get standards for their own writes, not unrelated plan sections.
export function standardsFor(text, {tasks} = {}) {
  if (tasks === undefined || text === null) return planStandardsFor(text);
  const selected = parsePlan(text).tasks.filter(t => tasks.includes(t.n));
  const paths = selected.flatMap(t => t.write ?? t.steps.map(s => s.file).filter(Boolean)).map(p => typeof p === 'object' ? p.path : p);
  const writes = paths.map(p => `\`${p}\``).join(', ');
  const tests = paths.some(p => /(?:^|\/)(?:tests?\/|[^/]*\.(?:test|spec)\.)/i.test(p));
  const docs = paths.some(p => /\.(?:md|txt)$/i.test(p) || /^(?:docs|capabilities)\//.test(p));
  return planStandardsFor(`# Plan: scoped\n\n## Tasks\n\n### Tests\n${tests ? '- tests changed' : '- none'}\n\n### Documentation\n${docs ? '- documentation changed' : '- none'}\n\n### 1. Scoped\nWrite: ${writes || 'none'}\n`);
}

// Whether any item of the plan holds requirement text (an added, changed or removed requirement), read from the items on the records branch.
export const itemsHoldText = (repo, plan) => (plan?.items ?? []).some(id => NAME.test(id) && (readItem(readRecord(repo, itemFile(id)))?.parsed?.capabilities ?? []).some(c => c.ops?.length));
// Whether the project keeps a size list for its kit text: read from its repository, never from the kit folder. It makes the proof of kit text due in a plan.
export const kitTextOf = repo => keepsSizeList(repo);
// The kit-text requirements as the sessions of a plan that changes kit text are given them: {heading, body}, or null when the project keeps no size list for kit text, the plan names none,
// an item already belongs to kit-text (its requirements are given as the item's own), or the default branch holds none. `caps`: the capabilities the plan's items touch.
export function kitTextBlock(repo, plan, caps, {unit} = {}) {
  if (!kitTextOf(repo) || !namesKitText(plan) || (unit !== 'tasks' && (caps ?? []).includes('kit-text'))) return null;
  const ref = defaultOrHead(repo), req = readAt(repo, ref, requirementsFile('kit-text'));
  if (req === null) return null;
  return {heading: 'Kit text requirements (this plan changes kit text)', body: ['This plan names kit text in its parts or steps, so these requirements, from the default branch, bind it whatever capability its items belong to:', '', ...fence(req)].join('\n')};
}
// The capabilities the named items touch, drafted or recorded.
export const capsOfItems = (repo, name, ids) => [...new Set(ids.flatMap(id => touches(readItem(NAME.test(id) ? draftedItem(repo, name, id) ?? readRecord(repo, itemFile(id)) : null))))];
// The conditions that hold for the named plan, with its items' requirement text read; null for a plan with no ratings, so that every step and section is due.
export function holdsFor(repo, name) {
  const p = parsePlan(planText(repo, name) ?? '');
  return p.ratings?.present ? follows({...p, requirementText: itemsHoldText(repo, p), kitText: kitTextOf(repo)}).holds : null;
}

// The placeholders of one record template (`plan`, `capability`, `items`, …).
export const templatePlaceholders = (kitRoot, name) => {
  const file = name === 'plan' && existsSync(join(kitRoot, 'records', 'change.md'))
    ? join(kitRoot, 'records', 'change.md')
    : join(kitRoot, 'records', `${name}.md`);
  return placeholdersOf(readFileSync(file, 'utf8'));
};
export const today = () => new Date().toISOString().slice(0, 10);
export const sessionOf = env => env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? env.ANTIGRAVITY_CONVERSATION_ID ?? env.PASEO_AGENT_ID ?? 'unknown';
const OPEN = /^- \[open\]/;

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
// The pre-change requirements of each item at the base recorded in its foot, keyed by item and capability; null for one whose
// base is missing or is not a commit of this repository. This is the baseline scenario comparison and criteria locators use.
export function baselineOfItems(repo, items) {
  const out = {};
  for (const [id, it] of Object.entries(items ?? {})) {
    const base = it?.base && it.base !== 'none' ? commitOf(repo, it.base) : null;
    if (!base) { out[id] = null; continue; }
    const caps = {};
    for (const c of it?.parsed?.capabilities ?? []) caps[c.name] = requirementsAt(repo, base, c.name);
    out[id] = caps;
  }
  return out;
}

// ---- items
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
    if (accepted) out.push(...parsePlan(resolveArtifactAt((r, path) => readAt(repo, r, path), at, m[1])?.text ?? '').items);
  }
  return [...new Set(out)];
}
// [[id, blob]]: each item's file on the records branch at `tip` (default: its tip) as a blob id, or 'none'. A plan's review
// records them (the trailer Govkit-Items), so that a later change of an item is seen.
export function itemBlobs(repo, ids, tip = branchTip(repo, RECORDS_BRANCH).tip) {
  return ids.map(id => [id, (tip && NAME.test(id) ? git(repo, ['rev-parse', '--verify', '--quiet', `${tip}:${itemFile(id)}`], {soft: true})?.trim() : null) || 'none']);
}
const readWorktreeAt = (repo, _, path) => { try { return readFileSync(join(repo, path), 'utf8'); } catch { return null; } };
export function resolveDraftIn(dir, name = '') {
  const c = join(dir, CHANGE_DRAFT), p = join(dir, LEGACY_DRAFT), hasC = existsSync(c), hasP = existsSync(p);
  if (hasC && hasP) throw new Error(`both change and legacy artifacts exist in ${dir}${name ? ` for ${name}` : ''}`);
  if (hasC) return {path: c, rel: CHANGE_DRAFT, text: readFileSync(c, 'utf8')};
  if (hasP) return {path: p, rel: LEGACY_DRAFT, text: readFileSync(p, 'utf8')};
  return null;
}
export const resolveWorktreePath = (repo, name) =>
  resolveArtifactAt((_r, p) => (existsSync(join(repo, p)) ? '' : null), 'worktree', name)?.path ?? null;
export function planArtifact(repo, plan) {
  const found = resolveArtifactAt((r, path) => readWorktreeAt(repo, r, path), 'worktree', plan);
  return found ? {path: join(repo, found.path), rel: found.path, text: found.text} : null;
}
export const planText = (repo, plan) => planArtifact(repo, plan)?.text ?? null;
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
    const committedArtifact = resolveArtifactAt((r, path) => readAt(repo, r, path), ref, plan);
    let text = committedArtifact?.text ?? null, committed = text !== null;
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

// ---- the blocks of the inputs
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
export function draftedItem(repo, name, id) {
  const file = `item.${id}.md`, dir = join(repo, draftsDir(name));
  try {
    const text = readFileSync(join(dir, file), 'utf8'), made = JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')).drafts?.[file]?.sha1;
    return typeof made !== 'string' || createHash('sha1').update(text).digest('hex') === made ? null : text;
  } catch { return null; }
}
// The lines of `## Changed files`: each file that differs between the change branch's merge base with the default branch and HEAD,
// leaving out plans/<name>/, with the numbers of the tasks whose approved Write scope holds it, by the same matcher the mechanical
// check uses. A Read line or a matching basename grants nothing; before Write existed, the exact step files stand in.
export function changedFilesLines(repo, name, text) {
  const base = git(repo, ['merge-base', defaultOrHead(repo), 'HEAD'], {soft: true})?.trim();
  if (!base) return ['unknown (HEAD has no merge base with the default branch)'];
  const files = (git(repo, ['diff', '--name-only', codeTree(repo, base), codeTree(repo, 'HEAD')], {soft: true}) ?? '').split('\n').filter(f => f && !f.startsWith(`plans/${name}/`));
  const tasks = parsePlan(text ?? '').tasks.filter(t => t.n !== null).map(t => ({n: t.n, write: t.fresh ? assignmentOf(t).write : t.steps.map(s => s.file).filter(Boolean)}));
  return files.map(f => { const n = tasks.filter(t => pathIn(f, t.write)).map(t => t.n); return `- ${f} · ${n.length ? `task ${n.join(', ')}` : 'no task'}`; });
}


// The open finding lines of a plan's ledger: one line for each `- [open]` line in an entry body.
function openFindings(repo, plan) {
  const found = [];
  try {
    for (const e of parseLedger(readFileSync(join(repo, planLedger(plan)), 'utf8')).entries)
      for (const l of e.body.split('\n')) if (OPEN.test(l)) found.push(`- entry ${e.number}: ${l}`);
  } catch { /* no ledger yet */ }
  return found;
}
// The rounds line under the open findings: the rounds since the owner's last answer.
function roundsText(repo, t) {
  let rs;
  try { rs = roundsSince(readLedger(repo, t.name)); }
  catch (e) { return `Rounds since the owner's last answer: cannot be counted (${e.message}).`; }
  return `Rounds since the owner's last answer: ${rs.count}${rs.count ? ` (entries ${rs.entries.join(', ')})` : ''}.${rs.count >= STOP_AT ? " The corrections need the owner's answer first: show them what keeps failing and why, then pass their words with --owner." : ''}`;
}
// The item texts, authored scenario delta and complete criteria (with original scenario text) a plan's items block shows.
function planCriteriaData(repo, name, ids) {
  const texts = Object.fromEntries(ids.map(id => [id, NAME.test(id) ? draftedItem(repo, name, id) : null]));
  const records = Object.fromEntries(ids.map(id => [id, readItem(texts[id] ?? (NAME.test(id) ? readRecord(repo, itemFile(id)) : null))]).filter(([, it]) => it));
  const parsed = Object.fromEntries(Object.entries(records).map(([id, it]) => [id, it.parsed]));
  const baseline = baselineOfItems(repo, records), full = criteriaOf(parsed, ids, baseline), authored = full.filter(c => c.authored);
  return {texts, records, parsed, baseline, full, authored, missing: baselineProblems(parsed, ids, baseline)};
}
const criteriaLocator = (repo, ids, data) => `Complete criteria (item texts and the requirements at each recorded base: ${ids.map(id => `${id} at ${data.records[id]?.base && data.records[id].base !== 'none' ? shortRef(repo, data.records[id].base) : 'no base'}`).join(', ')}):`;
const fullCriteriaLines = data => data.full.map(c => {
  if (c.status === 'changed') return `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}) [changed]: was ${c.was.text}; now ${c.text}`;
  if (c.status === 'removed') return `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}) [removed]: was ${c.was.text}`;
  if (c.status === 'unknown') return `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}) [unclassified: pre-change baseline missing]: ${c.text}`;
  return `- ${c.item} · ${c.requirement} · ${c.scenario} (${c.name}) [${c.status}]: ${c.text}`;
});
// The complete criteria of a plan's items for the local delivery start, or '' when the plan has none.
export function deliveryCriteriaBlock(repo, name, ids) {
  return deliveryCriteriaLines(repo, name, ids).join('\n');
}
const deliveryCriteriaLines = (repo, name, ids) => {
  const data = planCriteriaData(repo, name, ids);
  if (!data.full.length && !data.missing.length) return [];
  return [`## Complete review criteria`, '', criteriaLocator(repo, ids, data), ...data.missing.map(m => `- ${m}`), ...fullCriteriaLines(data)];
};
function planItemsData(repo, name, ids) {
  const data = planCriteriaData(repo, name, ids);
  const items = ids.map(id => {
    const drafted = data.texts[id] !== null;
    const text = data.texts[id] ?? (NAME.test(id) ? readRecord(repo, itemFile(id)) : null);
    return {id, text, drafted};
  });
  const scenarios = scenarioLines(data.parsed, ids, data.baseline);
  if (data.full.length || data.missing.length) {
    scenarios.push(criteriaLocator(repo, ids, data));
    scenarios.push(...data.missing.map(m => `- ${m}`));
    scenarios.push(...fullCriteriaLines(data));
  }
  return {ids, items, scenarios};
}
// The action's project rules as plain data: the rule names and the paths to read, with missing ones flagged.
function projectRulesOf(repo, ref, config, action) {
  const a = config?.actions?.[action];
  if (!a || (!a.rules.length && !a.read.length)) return null;
  return {rules: a.rules, read: a.read.map(p => ({path: p, missing: readAt(repo, ref, p.replace(/^\.\//, '')) === null && !listAt(repo, ref, p.replace(/^\.\/|\/$/g, '')).length}))};
}
// The inputs of `start`: gather the live facts from the repository, then hand them to the pure `renderInputs`.
// `o`: {stage: 'intent' | 'meaning' | 'open', items: the plan's items, config, capabilities, full}.
export function inputsBlock(ctx, t, action, n, request, o = {}) {
  const {repo} = ctx, ref = defaultOrHead(repo), cache = new Map(), ids = o.items ?? [];
  const stage = action === 'planning' ? (o.stage ?? 'open') : 'open';
  const touched = o.capabilities ?? (ids.length ? capsOfItems(repo, t.name, ids) : []);
  const data = {
    action, name: t.name, stage, drafted: Boolean(o.plan), full: Boolean(o.full),
    target: t.label, date: today(), session: sessionOf(ctx.env), next: n, request: request ?? null, touched,
  };
  if (action === 'planning') {
    data.capabilities = capabilityNames(repo).map(c => ({
      name: c,
      whatItIs: whatItIs(readRecord(repo, purposeFile(c)) ?? ''),
      requirements: requirementsAt(repo, ref, c).filter(x => !x.removed).map(r => ({n: r.n, name: r.name})),
    }));
    const view = o.view ?? projectItems(repo, ref, {except: t.name});
    data.wantedItems = itemLines(view);
    if (o.links) {
      const linked = linkedFollowUps(repo, o.links.ids);
      if (linked.error) throw refuse('bad-scope', 'retry-safe', linked.error, NOTHING_WRITTEN);
      Object.assign(data, linked);
    } else {
      data.followUps = followUpsOf(repo, stage === 'intent');
      if (stage !== 'intent') {
        const openPlans = new Set([t.name, ...view.plans.filter(p => !p.ended).map(p => p.plan)]);
        data.offeredFollowUps = data.followUps.filter(f => f.status === 'offered' && !openPlans.has(f.seenIn));
      }
    }
    const entries = researchEntries(repo);
    data.research = entries === null ? {readable: false, entries: [], total: 0, names: []} : {
      readable: true, total: entries.length, names: [t.name, ...ids],
      entries: entries.map(e => ({number: e.number, kind: hv(e, 'kind'), date: hv(e, 'date'), summary: hv(e, 'summary'), status: hv(e, 'status'),
        outcome: hv(e, 'outcome'), concerns: hv(e, 'concerns'), flag: ['report', 'note'].includes(hv(e, 'kind')) && sourcesChanged(repo, ref, e, cache)})),
    };
    data.openPlans = view.plans.filter(p => p.plan !== t.name && !p.ended).map(p => ({
      plan: p.plan, items: p.items,
      files: (git(repo, ['diff', '--name-only', `${ref}...${CHANGE_PREFIX}${p.plan}`], {soft: true}) ?? '').split('\n').filter(Boolean),
    }));
    data.projectRules = projectRulesOf(repo, ref, o.config, action);
    const artifact = o.plan ? null : planArtifact(repo, t.name);
    const text = o.plan ? o.plan.text : (artifact?.text ?? null);
    if (stage === 'open' || o.plan) {
      data.plan = {path: o.plan?.path ?? artifact?.path ?? join(repo, changeFile(t.name)), text};
      data.planItems = planItemsData(repo, t.name, ids);
      data.kitText = kitTextBlock(repo, parsePlan(text ?? ''), capsOfItems(repo, t.name, ids));
      data.findings = openFindings(repo, t.name);
      if (stage === 'open') data.rounds = roundsText(repo, t);
    }
  } else {
    data.findings = openFindings(repo, t.name);
    const artifact = planArtifact(repo, t.name), text = artifact?.text ?? null;
    data.plan = {path: artifact?.path ?? join(repo, changeFile(t.name)), text};
    data.planItems = planItemsData(repo, t.name, ids);
    if (action === 'delivery-review') data.changedFiles = changedFilesLines(repo, t.name, text);
    const caps = [...new Set(ids.flatMap(id => touches(NAME.test(id) ? readItem(readRecord(repo, itemFile(id))) : null)))];
    data.requirements = caps.map(c => ({cap: c, text: readAt(repo, ref, requirementsFile(c))}));
    data.kitText = kitTextBlock(repo, parsePlan(text ?? ''), caps);
    if (action === 'plan-review') {
      data.cited = text === null ? [] : parsePlan(text).research.cited;
      data.research = {readable: true, entries: (researchEntries(repo) ?? []).map(e => ({number: e.number, kind: hv(e, 'kind'), date: hv(e, 'date'), summary: hv(e, 'summary'), status: hv(e, 'status'),
        outcome: hv(e, 'outcome'), concerns: hv(e, 'concerns'), flag: ['report', 'note'].includes(hv(e, 'kind')) && sourcesChanged(repo, ref, e, cache)}))};
    }
    data.projectRules = projectRulesOf(repo, ref, o.config, action);
  }
  return renderInputs(data);
}
