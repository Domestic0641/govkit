// Pure text/block composition, trailer parsing, and capability/hold/item formatting helpers from inputs.mjs. No I/O imports.
import {footEntry} from './foot.mjs';
import {parsePlan, follows, isDue, levelOf, inLevel, parseItem, PATH} from './plan.mjs';
import {isKitText, isKitTextFolder} from './text-size-core.mjs';

export const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
export const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
export const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body.replace(/\n+$/, ''), f]; };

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

// Whether a plan's parts or task steps name kit text: a kit text file, or a folder that holds some.
export const namesKitText = plan => (plan?.affected?.parts ?? []).some(p => isKitText(p.path) || (p.folder && isKitTextFolder(`${p.path}/`))) || (plan?.tasks ?? []).some(t => (t.steps ?? []).some(s => s.file && isKitText(s.file)));
export const whatItIs = text => {
  const lines = String(text).split('\n'), i = lines.findIndex(l => /^\s*-\s*\*\*What it is:\*\*/.test(l));
  if (i < 0) return null;
  const s = lines[i].replace(/^\s*-\s*\*\*What it is:\*\*\s*/, '').trim() || (lines.slice(i + 1).find(l => l.trim()) ?? '').trim();
  return s || null;
};

// One item file: {raw, status, summary, base, note, authority, parsed} or null when it is not an item with a foot.
export function readItem(text) {
  if (text === null || text === undefined) return null;
  const e = footEntry(text);
  if (!e || e.header[0]?.key !== 'entry') return null;
  return {raw: text, entry: e, kind: hv(e, 'kind'), record: hv(e, 'record'), status: hv(e, 'status'), summary: hv(e, 'summary'), base: hv(e, 'base'),
    note: hv(e, 'note'), authority: hv(e, 'authority'), route: hv(e, 'route'), parsed: parseItem(e.body)};
}
export const itemsTrailer = pairs => pairs.map(([id, b]) => `${id}=${b}`).join(', ');
export const parseItemsTrailer = s => s == null ? null : new Map(String(s).split(',').map(x => x.trim()).filter(Boolean).map(x => x.split('=')));
// id → the open plan that names it, leaving out the plan `except`.
export function inProgressOf(plans, except = null) {
  const out = {};
  for (const p of plans) if (p.plan !== except && !p.ended) for (const id of p.items) if (!(id in out)) out[id] = p.plan;
  return out;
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

// The standards that go with a plan: code-design when it changes code or tests, testing when its Tests section is not none,
// test-operations when it touches test lanes, budgets, broad runs or levels, documentation likewise.
const DOC_FOLDERS = ['docs', 'capabilities', 'govkit/standards', 'govkit/cards', 'govkit/rules', 'govkit/records'];
const FOLDER_PATH = /^[\w.@-]+(?:\/[\w.@-]+)*$/;
function isCodePath(raw) {
  let p = String(raw ?? '').trim().replace(/^new:\s*/i, '').replace(/^\.\//, '');
  if (!p) return false;
  const folder = p.endsWith('/'), core = folder ? p.replace(/\/+$/, '') : p;
  if (folder) return FOLDER_PATH.test(core) && !DOC_FOLDERS.some(d => core === d || core.startsWith(`${d}/`));
  return PATH.test(core) && !/\.(md|txt)$/i.test(core);
}
function planPaths(p) {
  const paths = (p.affected?.parts ?? []).map(x => x.folder ? `${x.path}/` : x.path);
  for (const t of p.tasks ?? []) {
    const write = t.write ?? t.steps?.map(s => s.file).filter(Boolean) ?? [];
    for (const w of write) paths.push(typeof w === 'object' ? w.path : w);
  }
  return paths;
}
function planChangesCode(p) {
  return planPaths(p).some(isCodePath);
}
const TEST_OPS_PATH = /(?:^|\/)(?:govkit\.yaml|testing-guide\.md|TESTING\.md)$/;
const TEST_OPS_TERMS = /\b(large tests?|slow lane|broad runs?|quarantined?|check\.level|testing guide)\b/i;
const TEST_OPS_LEVEL = /\b(Growing|Large)\b/;
function planTouchesTestOps(p) {
  const paths = planPaths(p);
  if (paths.some(path => TEST_OPS_PATH.test(String(path ?? '').trim().replace(/^new:\s*/i, '').replace(/^\.\//, '')))) return true;
  if (p.tests?.none) return false;
  const tests = String(p.tests?.text ?? '');
  return TEST_OPS_TERMS.test(tests) || TEST_OPS_LEVEL.test(tests);
}
export function standardsFor(text) {
  if (text === null) return [];
  const p = parsePlan(text), out = [];
  const tests = p.tests.text.trim() && !p.tests.none;
  if (tests || planChangesCode(p)) out.push('code-design');
  if (tests) out.push('testing');
  if (planTouchesTestOps(p)) out.push('test-operations');
  if (p.documentation.text.trim() && !p.documentation.none) out.push('documentation');
  return [...new Set(out)];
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
