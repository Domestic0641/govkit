// What `start` prints as the inputs, and the reads of committed records and git that it and `open` share. Everything here is built
// from committed records and git, never from drafts. It runs no write.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {git, defaultRef, readAt, listAt, revParse} from './git-store.mjs';
import {readRecord, listRecords} from './store.mjs';
import {parseLedger} from './records.mjs';
import {NAME, CHANGE_PREFIX, capabilityFile, researchFile, planFile, planLedger} from './paths.mjs';
import {parseCapability, parsePlan, readyItems, placeholdersOf, placeholderIn} from './plan.mjs';
import {openFollowUps, TARGET_NEW} from './follow-up.mjs';

// The placeholders of one record template (`plan` or `capability`).
export const templatePlaceholders = (kitRoot, name) => placeholdersOf(readFileSync(join(kitRoot, 'records', `${name}.md`), 'utf8'));
export const today = () => new Date().toISOString().slice(0, 10);
export const sessionOf = env => env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? 'unknown';
const OPEN = /^- \[open\]/, collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();

// ---- git facts
export const primaryTop = repo => /^worktree (.+)$/m.exec(git(repo, ['worktree', 'list', '--porcelain'], {soft: true}) ?? '')?.[1] ?? repo;
// The default ref; when it cannot be resolved, the HEAD of the primary checkout.
export function defaultOrHead(repo) {
  try { return defaultRef(repo); } catch { return git(primaryTop(repo), ['rev-parse', 'HEAD'], {soft: true})?.trim() || 'HEAD'; }
}
// The wanted items of a capability that a plan delivered and the owner accepted, read at `ref`.
export function deliveredIds(repo, ref, capability) {
  const out = [];
  for (const p of listAt(repo, ref, 'plans')) {
    const m = /^plans\/([^/]+)\/ledger\.md$/.exec(p);
    if (!m) continue;
    let accepted = false;
    try { accepted = parseLedger(readAt(repo, ref, p) ?? '').entries.some(e => hv(e, 'kind') === 'completion' && hv(e, 'outcome') === 'accepted'); } catch { /* an unreadable ledger delivers nothing */ }
    if (!accepted) continue;
    const plan = parsePlan(readAt(repo, ref, `plans/${m[1]}/plan.md`) ?? '');
    if (plan.capability === capability && plan.item) out.push(plan.item);
  }
  return [...new Set(out)];
}
// The worktree where a branch is checked out, or null.
export function worktreeOf(repo, branch) {
  for (const block of (git(repo, ['worktree', 'list', '--porcelain'], {soft: true}) ?? '').split('\n\n')) {
    if (/^branch (.+)$/m.exec(block)?.[1] === `refs/heads/${branch}`) return /^worktree (.+)$/m.exec(block)?.[1] ?? null;
  }
  return null;
}
const readJson = path => { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } };
// Every local branch change/<p> is an open plan: [{plan, capability, item, text, parsed, committed}]. Its plan is read at the
// branch tip; when the tip has none, from the branch's worktree; when there is no file either, the plan is still open and its
// item and capability come from the start record of its drafts there, so that an item cannot be planned twice.
export function openPlans(repo) {
  const out = [];
  for (const ref of (git(repo, ['for-each-ref', '--format=%(refname)', `refs/heads/${CHANGE_PREFIX}`], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const plan = ref.slice(`refs/heads/${CHANGE_PREFIX}`.length);
    if (!NAME.test(plan)) continue;
    let text = readAt(repo, ref, planFile(plan)), committed = text !== null;
    const wt = committed ? null : worktreeOf(repo, `${CHANGE_PREFIX}${plan}`);
    if (text === null && wt) text = planText(wt, plan);
    if (text !== null) { const parsed = parsePlan(text); out.push({plan, capability: parsed.capability, item: parsed.item, text, parsed, committed}); continue; }
    const rec = wt ? readJson(join(wt, '.govkit', 'drafts', `plan-${plan}`, '.start.json')) : null;
    if (rec?.item) out.push({plan, capability: rec.capability ?? '', item: rec.item, text: null, parsed: parsePlan(''), committed});
  }
  return out;
}
// id → state, for each wanted item of a parsed capability.
export function itemStates(cap, delivered, plans, capability) {
  const ready = new Set(readyItems(cap, delivered)), done = new Set(delivered), out = new Map();
  for (const it of cap.wanted) {
    if (!it.id) continue;
    const owner = plans.find(p => p.capability === capability && p.item === it.id);
    out.set(it.id, done.has(it.id) ? 'delivered' : owner ? `in progress: plan ${owner.plan}` : ready.has(it.id) ? 'ready' : `waiting on ${it.dependsOn.filter(d => !done.has(d)).join(', ')}`);
  }
  return out;
}
// The files and folders of a ref's tree, listed once per call of `start` (the cache is that call's).
function treeOf(cache, repo, ref) {
  if (!cache.has(ref)) {
    const files = new Set(), dirs = new Set();
    for (const f of (git(repo, ['ls-tree', '-r', '--full-tree', '--name-only', '-z', ref], {soft: true}) ?? '').split('\0')) {
      if (!f) continue;
      files.add(f);
      for (let i = f.indexOf('/'); i >= 0; i = f.indexOf('/', i + 1)) dirs.add(f.slice(0, i));   // a folder counts when a listed path starts with it plus /
    }
    cache.set(ref, {files, dirs});
  }
  return cache.get(ref);
}
const inTree = (tree, p) => tree.files.has(p) || tree.dirs.has(p);
// Whether a path a report names has changed on the default ref since the report's base. A path counts when it exists at the
// base or at the default ref (a path deleted since the base is a change); `:12` or `:12-20` after a path is a line, not part of it.
const SURFACES = /^## Repository surfaces\s*$/;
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
const ledgerOf = (repo, capability) => { try { return parseLedger(readRecord(repo, researchFile(capability)) ?? '').entries; } catch { return null; } };

// ---- the plan's own text
export const planText = (repo, plan) => { try { return readFileSync(join(repo, planFile(plan)), 'utf8'); } catch { return null; } };
const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body.replace(/\n+$/, ''), f]; };
// The standards that go with a plan: testing when its Tests section is not none, documentation likewise.
export function standardsFor(text) {
  if (text === null) return [];
  const p = parsePlan(text), out = [];
  if (p.tests.text.trim() && !p.tests.none) out.push('testing');
  if (p.documentation.text.trim() && !p.documentation.none) out.push('documentation');
  return out;
}

const whatItIs = text => {
  const lines = String(text).split('\n'), i = lines.findIndex(l => /^\s*-\s*\*\*What it is:\*\*/.test(l));
  if (i < 0) return null;
  const s = lines[i].replace(/^\s*-\s*\*\*What it is:\*\*\s*/, '').trim() || (lines.slice(i + 1).find(l => l.trim()) ?? '').trim();
  return s || null;
};
const capabilityNames = repo => [...new Set(listRecords(repo, 'capabilities').map(p => /^capabilities\/([^/]+)\//.exec(p)?.[1]).filter(Boolean))];

function planningBlocks(ctx, t, L, ref) {
  const {repo} = ctx, delivered = deliveredIds(repo, ref, t.capability), plans = openPlans(repo);
  const text = readRecord(repo, capabilityFile(t.capability)), cap = parseCapability(text ?? ''), states = itemStates(cap, delivered, plans, t.capability);
  L.push('## Wanted items', '');
  const mine = cap.wanted.map(i => `- ${i.id || '(no id)'}: ${i.title} — ${states.get(i.id) ?? 'no id'}`);
  L.push(...(mine.length ? mine : ['none']), '', '## Other capabilities', '');
  const others = capabilityNames(repo).filter(n => n !== t.capability);
  for (const name of others) {
    const other = readRecord(repo, capabilityFile(name)), s = other === null ? null : whatItIs(other);
    L.push(s ? `- ${name}: ${s}` : `- ${name}`);
    for (const i of parseCapability(other ?? '').wanted) L.push(`  - ${i.id || '(no id)'}: ${i.title}`);
  }
  if (!others.length) L.push('none');
  return {plans};
}
// The plan's Delivered changes on one line: the ops as written, joined with "; ", or none; "not written yet" while it holds
// nothing or the template's own placeholders.
function deliveredLine(parsed, holders) {
  const d = parsed.delivered;
  if (d.none) return 'none';
  const line = d.ops.map(o => (o.op === 'add' ? `add: ${collapse(o.text)}` : `${o.op} D${o.n}: ${collapse(o.rest)}`)).join('; ');
  return !line || placeholderIn(line, holders) ? 'not written yet' : line;
}
function planBlocks(ctx, t, L, ref, plans) {
  const {repo} = ctx, holders = templatePlaceholders(ctx.kitRoot, 'plan');
  L.push('', '## Open plans', '');
  const shown = plans.filter(p => !(t.kind === 'plan' && p.plan === t.name)), start = L.length;
  for (const p of shown) {
    const files = (git(repo, ['diff', '--name-only', `${ref}...${CHANGE_PREFIX}${p.plan}`], {soft: true}) ?? '').split('\n').filter(Boolean);
    L.push(`- ${p.plan} (capability ${p.capability}, item ${p.item})`, `  - Delivered changes: ${deliveredLine(p.parsed, holders)}`,
      `  - Files: ${files.length ? files.slice(0, 20).join(', ') + (files.length > 20 ? ` (+${files.length - 20} more)` : '') : 'none'}`);
  }
  if (L.length === start) L.push('none');
}

export function inputsBlock(ctx, t, action, n, request) {
  const {repo, kitRoot} = ctx, L = ['# Inputs', '', `- Target: ${t.label}`, `- Date: ${today()}`, `- Session: ${sessionOf(ctx.env)}`,
    `- Next for the target: ${n.action ? `${n.action} (${n.why})` : `nothing (${n.why})`}`, ''];
  if (request !== null) L.push("## The owner's request", '', request, '');
  const ref = defaultOrHead(repo), cache = new Map();
  let plans = [];
  if (t.kind === 'capability' || action === 'planning') {
    if (action === 'planning') ({plans} = planningBlocks(ctx, t, L, ref));
    else {
      L.push('## Capabilities', '');
      const names = capabilityNames(repo);
      for (const name of names) { const text = readRecord(repo, capabilityFile(name)), s = text === null ? null : whatItIs(text); L.push(s ? `- ${name}: ${s}` : `- ${name}`); }
      if (!names.length) L.push('none');
    }
    L.push('', '## Research entries', '');
    const entries = ledgerOf(repo, t.capability);
    if (entries === null) L.push('(the research file could not be read)');
    else for (const e of entries) L.push(`- ${e.number}  ${hv(e, 'kind')}  ${hv(e, 'date')}  ${hv(e, 'summary')}${hv(e, 'status') ? ` [${hv(e, 'status')}]` : ''}${hv(e, 'kind') === 'report' && sourcesChanged(repo, ref, e, cache) ? FLAG : ''}`);
    if (!entries?.length && entries !== null) L.push('none');
    if (entries !== null) L.push(`The next research entry will be number ${entries.length + 1}. Entries drafted in this action are numbered in the order they are committed: questions first, then reports.`);
    L.push('', '## Open follow-ups', '');
    // purpose also reads the open follow-ups for a capability that does not exist yet (rules/follow-ups.md, "At the target").
    const open = openFollowUps(repo, action === 'purpose' ? [t.capability, TARGET_NEW] : [t.capability]);
    for (const f of open) L.push(`- ${f.id} · for ${f.for} · ${f.summary}`, `  note: ${f.note || 'none'}`);
    if (!open.length) L.push('none');
    L.push('');
    if (action === 'planning') {
      planBlocks(ctx, t, L, ref, plans);
      L.push('', '## Standards', '', `Before writing a Tests section that is not "none", read ${join(kitRoot, 'standards', 'testing.md')}. Before a Documentation section that is not "none", read ${join(kitRoot, 'standards', 'documentation.md')}.`, '');
    }
  }
  if (t.kind === 'plan') {
    L.push('## Open findings', '');
    const found = [];
    try {
      for (const e of parseLedger(readFileSync(join(repo, planLedger(t.name)), 'utf8')).entries)
        for (const l of e.body.split('\n')) if (OPEN.test(l)) found.push(`- entry ${e.number}: ${l}`);
    } catch { /* no ledger yet */ }
    L.push(...(found.length ? found : ['none']), '');
    const text = planText(repo, t.name);
    L.push('## The plan as it stands', '', ...(text === null ? ['not written yet'] : fence(text)), '');
    if (action === 'plan-review') {
      L.push('## Research the plan relies on', '');
      const cited = text === null ? [] : parsePlan(text).research.cited, entries = ledgerOf(repo, t.capability) ?? [], start = L.length;
      for (const c of cited) {
        const e = entries.find(x => x.number === c);
        L.push(e ? `- #${c} ${hv(e, 'kind')} · outcome: ${hv(e, 'outcome') || '—'} · ${hv(e, 'summary')}${hv(e, 'kind') === 'report' && sourcesChanged(repo, ref, e, cache) ? FLAG : ''}` : `- #${c} missing`);
      }
      if (L.length === start) L.push('none');
      L.push('');
    }
  }
  return L.join('\n');
}
