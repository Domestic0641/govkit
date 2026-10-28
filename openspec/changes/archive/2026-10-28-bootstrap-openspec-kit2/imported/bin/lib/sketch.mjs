// sketch.md: the owner's first-pass writing space. Parse to a document and serialize back.
//
// Format:
//   # Title                      (first level-1 heading; everything before the first workflow is the preamble)
//   # Workflow                   (later level-1 headings)
//   ## id · Title                (an action; the id `owner` is the owner's entry box, drawn outside the workflows)
//   **Status:** blank            (blank | reviewed | agreed)
//   **Context:** ...             (free-text parts, until the next part or heading:
//                                 Context, Model, Norms, Writes and effects, Open questions)
//   **Dispositions:**
//   - **name** → target
//     - When: the criteria for taking the route
//     - Hands on: what the next action receives
// What an action receives is not written on the action: it is the "Hands on" of its incoming routes.
// drafts.md (the agent's drafts, reference only) uses the same format, plus a Sources part and
// Context/Model lines on routes; parse() reads both, serialize() writes only the sketch's fields.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';

export const TEXT_PARTS = ['Context', 'Model', 'Norms', 'Writes and effects', 'Open questions'];
const READ_PARTS = [...TEXT_PARTS, 'Sources'];
export const CORE = ['Norms', 'Writes and effects'];          // with Dispositions, the parts the owner agrees
export const STATUSES = ['blank', 'draft', 'reviewed', 'agreed'];
export const ROUTE_FIELDS = ['when', 'handsOn'];
export const FIELD_LABEL = {when: 'When', handsOn: 'Hands on', context: 'Context', model: 'Model'};
const FIELDS = Object.fromEntries(Object.entries(FIELD_LABEL).map(([k, v]) => [v.toLowerCase(), k]));
const PART_NAMES = [...READ_PARTS, 'Dispositions', 'Status'];

const unescapeLine = l => l.replace(/^\\(#)/, '$1');
const escapeLine = l => l.replace(/^(#)/, '\\$1');
const emptyRoute = () => ({name: '', to: '', when: '', handsOn: '', context: '', model: ''});

export function parse(text) {
  const doc = {title: null, preamble: [], groups: []};
  let group = null, action = null, part = null, route = null, field = null;
  for (const line of text.split('\n')) {
    const g = line.match(/^# (.+)$/);
    if (g) {
      if (doc.title === null) doc.title = g[1].trim();
      else { group = {name: g[1].trim(), actions: []}; doc.groups.push(group); }
      action = part = route = field = null; continue;
    }
    if (!group) { if (doc.title !== null) doc.preamble.push(line); continue; }
    const a = line.match(/^## ([^\s·]+)\s*(?:·\s*(.*))?$/);
    if (a) {
      action = {id: a[1], title: (a[2] ?? '').trim() || a[1], status: 'blank', parts: Object.fromEntries(READ_PARTS.map(p => [p, []])), dispositions: []};
      group.actions.push(action); part = route = field = null; continue;
    }
    if (!action) continue;
    const p = line.match(/^\*\*(.+?):\*\*\s*(.*)$/);
    if (p && PART_NAMES.includes(p[1])) {
      route = field = null;
      if (p[1] === 'Status') { action.status = STATUSES.includes(p[2].trim()) ? p[2].trim() : 'blank'; part = null; continue; }
      part = p[1]; if (part !== 'Dispositions' && p[2].trim()) action.parts[part].push(p[2]); continue;
    }
    if (part === 'Dispositions') {
      const r = line.match(/^- \*\*(.+?)\*\*\s*(?:→|->)\s*(.*)$/);
      if (r) { route = {...emptyRoute(), name: r[1].trim(), to: r[2].trim()}; action.dispositions.push(route); field = null; continue; }
      const f = line.match(/^\s+- (When|Hands on|Context|Model):\s*(.*)$/i);
      if (f && route) { field = FIELDS[f[1].toLowerCase()]; route[field] = f[2]; continue; }
      if (route && field && /^\s{4,}\S/.test(line)) { route[field] += '\n' + line.replace(/^\s{4}/, ''); continue; }
      continue;
    }
    if (part) action.parts[part].push(unescapeLine(line));
  }
  doc.preamble = doc.preamble.join('\n').trim();
  for (const g of doc.groups) for (const a of g.actions) for (const p of READ_PARTS) a.parts[p] = a.parts[p].join('\n').trim();
  return doc;
}

export function serialize(doc) {
  const out = [`# ${doc.title}`, '', doc.preamble, ''];
  for (const g of doc.groups) {
    out.push(`# ${g.name}`, '');
    for (const a of g.actions) {
      out.push(`## ${a.id} · ${a.title}`, '');
      if (a.id !== 'owner') out.push(`**Status:** ${a.status || 'blank'}`, '');
      if (a.id !== 'owner') for (const p of TEXT_PARTS) {
        const t = (a.parts[p] ?? '').trim();
        out.push(`**${p}:**`, ...(t ? t.split('\n').map(escapeLine) : []), '');
      }
      out.push('**Dispositions:**');
      for (const r of a.dispositions) {
        out.push(`- **${r.name.trim() || 'unnamed'}** → ${r.to.trim()}`);
        for (const k of ROUTE_FIELDS) {
          const [first, ...rest] = String(r[k] ?? '').trim().split('\n');
          out.push(`  - ${FIELD_LABEL[k]}: ${first}`.trimEnd(), ...rest.map(l => '    ' + l));
        }
      }
      out.push('');
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

export const isOwner = a => a.id === 'owner';
export const allActions = doc => doc.groups.flatMap(g => g.actions);
// Incoming routes: what an action receives, derived from the arrows that point at it.
export const incoming = (doc, id) => allActions(doc).flatMap(a => a.dispositions.filter(r => r.to === id).map(r => ({from: a.id, fromTitle: a.title, ...r})));
// Progress over the parts the owner agrees: Norms, Writes and effects, and Dispositions with criteria.
export const written = a => CORE.filter(p => a.parts[p]).length + (a.dispositions.length && a.dispositions.every(r => r.when.trim()) ? 1 : 0);
export const CORE_COUNT = CORE.length + 1;

// Reference material for each action, keyed by sketch id:
//   draft: the agent's draft (drafts.md): parts, routes by name, and the Context/Model the draft put
//          on the routes into the action;
//   kit:   reference.md, the kit summary and draft check;
//   pilot: the earlier card in actions/, whole.
// Split and renamed actions read the material of the action they came from.
export const ALIAS = {
  'intake.route': 'intake.discover',
  'plan-review.stage1': 'plan-review.review', 'plan-review.stage2': 'plan-review.review',
  'change-review.stage1': 'change-review.review', 'change-review.stage2': 'change-review.review',
};
const sections = (text, re) => {
  const out = {}; let id = null;
  for (const line of text.split('\n')) { const m = line.match(re); if (m) { id = m[1]; out[id] = ''; continue; } if (id) out[id] += line + '\n'; }
  return out;
};
export function references(root, doc) {
  const read = f => existsSync(join(root, f)) ? readFileSync(join(root, f), 'utf8') : '';
  const drafts = parse(read('drafts.md') || '# x\n'); const raw = sections(read('drafts.md'), /^## ([^\s·]+)/);
  const kit = sections(read('reference.md'), /^## ([a-z][\w.-]*)\s*$/);
  const pilot = {};
  const dir = join(root, 'actions');
  if (existsSync(dir)) for (const f of readdirSync(dir).filter(f => f.endsWith('.md'))) pilot[f.replace(/\.md$/, '')] = readFileSync(join(dir, f), 'utf8');
  const all = allActions(drafts), byId = Object.fromEntries(all.map(a => [a.id, a]));
  const refs = {};
  for (const a of allActions(doc)) {
    const src = byId[a.id] ? a.id : ALIAS[a.id] ?? a.id, d = byId[src];
    const into = all.flatMap(x => x.dispositions.filter(r => r.to === src).map(r => ({from: x.title, ...r})));
    const fromRoutes = k => into.filter(r => r[k]).map(r => `- *From ${r.from} (${r.name}):* ${r[k]}`).join('\n');
    refs[a.id] = {
      from: src,
      draft: d ? {...d.parts, Context: fromRoutes('context'), Model: fromRoutes('model'), Dispositions: Object.fromEntries(d.dispositions.map(r => [r.name, r])), full: raw[src] ?? ''} : null,
      kit: kit[src] ?? kit[ALIAS[a.id]] ?? '',
      pilot: pilot[a.id] ?? pilot[ALIAS[a.id]] ?? pilot[src] ?? '',
    };
  }
  return refs;
}

export const load = root => parse(readFileSync(join(root, 'sketch.md'), 'utf8'));
export const exists = root => existsSync(join(root, 'sketch.md'));
