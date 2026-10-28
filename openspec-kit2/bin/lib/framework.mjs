// framework.md: the owner's action framework. Parse to a document and serialize back.
// The shape is schema/action-schema.md; this file implements it and adds nothing to it.
//
// Format:
//   # Title                         (first level-1 heading; text before `# Actions` is the preamble)
//   # Actions
//   ## id · Title                   (an action)
//   **Workflow:** Planning          (free-text fields, until the next field or heading; see FIELDS)
//   **Purpose:** ...
//   **Context:** same | fresh | fork | by `record` › entry.property → value: context | ...
//   **Profile:** planner | by `record` › entry.property → value: profile | ...
//   **Procedure:**
//   1. judge `label` · Sentence     (type: observe | judge | act | delegate; label: slug, unique in the action)
//      continuation of the sentence, indented 3 spaces
//      - Options: a / b             (judge only; a judge step with Options is a deciding step)
//      - Ref: rules `r`, `r`; facts `f`; helpers `h`; steps `label`
//      - Stop: always | only if ...
//      - Ask: what the owner is asked
//      - Produces: `record` › entry; `record` › entry
//      - Mutates: ...               (act)
//      - Blocked if: ...            (act, delegate)
//      - Invokes: `action-id`       (delegate) · Passes: `info`: detail · Expects: `info`: detail · Then: ...
//        (field continuation lines indented 5 spaces)
//   **Records:**
//   - `record` › entry — `label`, `label`      (the action's required output and the steps that produce it)
//   **Routes:**
//   - **name** → target
//     - Kind: next | re-route | end | return | blocked
//     - Decided by:
//       - `label` → answer         (the question is not copied; the label is the reference)
//     - Information:
//       - writes `record`: detail  (route writes: this route only; action Records are committed by every terminal route)
//       - sets `record`: entry: property = value   (marks a property on one of the action's Records)
//       - passes `item`: detail
//       - drafts `item`: detail    (return routes only)
//   **Notes:**
//   # Rules / # Information / # Facts / # Commands / # Profiles   (catalogues, see CATALOGUES)
//   ## item-id · Name
//   **Field:** ...
//   Information items also have **Entries:** - **name** / - Write: / - Template: / - Properties: a, b
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';

export const FIELDS = ['Workflow', 'Purpose', 'Context', 'Profile', 'Isolation', 'Notes'];   // Isolation: on the gate review actions only, 'by review.isolation' (owner 2026-10-26)
export const BOTTOM = ['Notes'];
export const STEP_TYPES = ['observe', 'judge', 'act', 'delegate', 'review'];   // review: checks earlier steps' output and leaves a line in the action's review entry (schema §3a, owner 2026-10-26)
// Step fields in file order: key, label, which types may carry it.
export const STEP_PARTS = [
  ['options', 'Options', ['judge']], ['ref', 'Ref', STEP_TYPES], ['stop', 'Stop', STEP_TYPES], ['ask', 'Ask', STEP_TYPES],
  ['produces', 'Produces', STEP_TYPES], ['mutates', 'Mutates', ['act']], ['blocked', 'Blocked if', ['act', 'delegate', 'observe', 'review']],
  ['invokes', 'Invokes', ['delegate']], ['passes', 'Passes', ['delegate']], ['expects', 'Expects', ['delegate']], ['then', 'Then', ['delegate']],
  ['of', 'Of', ['review']], ['against', 'Against', ['review']]];
// review steps: the sentence is the criteria; Of names the earlier steps whose output is checked; Against the catalogue entries they are checked against (the approval is the reviewed entry's own header). Isolation is the action's field.   // Review: criteria on a step whose output is a Record or a mutation (schema §3, owner 2026-10-26); Isolation: none | by review.isolation
export const ISOLATION = ['none', 'by review.isolation'];
export const REVIEW_WORKER = 'review.worker';   // the isolated reviewer a Review with isolation delegates to
export const REF_KINDS = ['rules', 'facts', 'helpers', 'steps'];
export const CONTEXTS = ['same', 'fresh', 'fork'];
export const KINDS = ['next', 're-route', 'end', 'return', 'blocked'];
export const TERMINAL = ['next', 're-route', 'end'];
export const MODES = ['writes', 'sets', 'passes', 'drafts'];   // sets: a property value on one of the action's Records (schema §6)
export const WRITE_MODES = ['append', 'update', 'rewrite', 'tick'];   // tick: the body is protected; only completion marks change (tasks, research questions), the one artifact part act steps mutate
export const CATEGORIES = ['artifact', 'record', 'payload'];
// optional: fields serialized only when they hold text, so a file that never had them round-trips unchanged.
// Intent: one sentence before the Statement, "Encourage: … Prevent: …" (schema §8, owner 2026-10-26). Kit source on facts,
// commands and profiles: the drafts carry it (frame for-owner T5); framework.md items may leave it out.
export const CATALOGUES = [
  {key: 'rules', heading: 'Rules', fields: ['Status', 'Applies', 'Intent', 'Statement', 'Kit source'], optional: ['Intent'], applies: ['always', 'pasted', 'linked']},
  {key: 'information', heading: 'Information', fields: ['Category', 'Status', 'Definition', 'Location', 'Write rules', 'Kit source']},   // plus Entries, after Write rules
  {key: 'facts', heading: 'Facts', fields: ['Status', 'Definition', 'Observed by', 'Use', 'Kit source'], optional: ['Kit source'], use: ['always', 'selective']},
  {key: 'commands', heading: 'Commands', fields: ['Kind', 'Status', 'Definition', 'Effects', 'Kit source'], optional: ['Kit source'], kinds: ['action', 'route', 'helper']},
  {key: 'profiles', heading: 'Profiles', fields: ['Status', 'Model', 'Definition', 'Kit source'], optional: ['Kit source']},
];
// The default blocked and findings routes (schema §6): every action has them unless it names its own (owner 2026-10-26: both go to the disposer).
export const BLOCKED_TARGET = 'review.dispose';
export const FINDINGS_TARGET = 'review.dispose';
const catOf = h => CATALOGUES.find(c => c.heading === h);
const esc = l => l.replace(/^(#)/, '\\$1');
const unesc = l => l.replace(/^\\(#)/, '$1');

export const newStep = (type = 'judge', label = '') => ({type, label, text: '', options: '', ref: Object.fromEntries(REF_KINDS.map(k => [k, []])), stop: '', ask: '', produces: [], mutates: '', blocked: '', invokes: '', passes: [], expects: [], then: '', of: [], against: []});
export const newAction = (id, title) => ({id, title, fields: Object.fromEntries(FIELDS.map(f => [f, ''])), steps: [], records: [], routes: []});
export const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').filter(Boolean).slice(0, 4).join('-');

const parseEntries = t => [...String(t).matchAll(/`([^`]+)`\s*›\s*([^;]+)/g)].map(x => ({id: x[1].trim(), entry: x[2].trim()}));
const parseInfoList = t => String(t).split(';').map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^`([^`]+)`:?\s*(.*)$/); return m ? {id: m[1], detail: m[2]} : {id: s, detail: ''}; });
const parseRef = t => { const ref = Object.fromEntries(REF_KINDS.map(k => [k, []]));
  for (const part of String(t).split(';')) { const m = part.trim().match(/^(rules?|facts?|helpers?|steps?)\s+(.*)$/); if (!m) continue;
    const k = REF_KINDS.find(x => x.startsWith(m[1].replace(/s$/, ''))); ref[k].push(...[...m[2].matchAll(/`([^`]+)`/g)].map(x => x[1])); }
  return ref; };

export function parse(text) {
  const doc = {title: 'Action framework', preamble: '', actions: [], ...Object.fromEntries(CATALOGUES.map(c => [c.key, []]))};
  let section = null, cat = null, item = null, field = null, step = null, sfield = null, route = null, rfield = null, ent = null;
  const pre = [];
  for (const line of text.split('\n')) {
    const h1 = line.match(/^# (.+)$/);
    if (h1) { const name = h1[1].trim();
      if (name === 'Actions') { section = 'actions'; cat = null; } else if (catOf(name)) { section = 'catalogue'; cat = catOf(name); } else if (!section) doc.title = name;
      item = field = step = route = null; continue; }
    if (!section) { pre.push(line); continue; }
    const h2 = line.match(/^## ([^\s·]+)\s*(?:·\s*(.*))?$/);
    if (h2) { const id = h2[1], title = (h2[2] ?? '').trim() || h2[1];
      if (section === 'actions') { item = {...newAction(id, title), fields: Object.fromEntries(FIELDS.map(f => [f, []]))}; doc.actions.push(item); }
      else { item = {id, title, fields: Object.fromEntries(cat.fields.map(f => [f, []]))}; if (cat.key === 'information') item.entries = []; doc[cat.key].push(item); }
      field = step = route = null; continue; }
    if (!item) continue;
    const f = line.match(/^\*\*(.+?):\*\*\s*(.*)$/);
    const names = section === 'actions' ? [...FIELDS, 'Procedure', 'Records', 'Routes'] : [...cat.fields, ...(cat.key === 'information' ? ['Entries'] : [])];
    if (f && names.includes(f[1])) { field = f[1]; step = route = ent = null; if (f[2].trim() && item.fields[field]) item.fields[field].push(f[2]); continue; }
    if (section === 'catalogue' && field === 'Entries') {
      const e = line.match(/^- \*\*(.+?)\*\*\s*$/);
      if (e) { ent = {name: e[1].trim(), write: '', template: '', properties: []}; item.entries.push(ent); continue; }
      const k = line.match(/^ {2}- (Write|Template|Properties):\s*(.*)$/);
      if (k && ent) { const v = k[2].trim();
        if (k[1] === 'Write') ent.write = WRITE_MODES.includes(v) ? v : ''; else if (k[1] === 'Template') ent.template = v.replace(/^`|`$/g, ''); else ent.properties = v.split(',').map(x => x.trim()).filter(Boolean); }
      continue; }
    if (field === 'Procedure') {
      const s = line.match(new RegExp("^\\d+\\.\\s+(" + STEP_TYPES.join("|") + ")\\s+`([^`]+)`\\s*(?:·\\s*(.*))?$"));
      if (s) { step = {...newStep(s[1], s[2].trim()), text: (s[3] ?? '').trim()}; item.steps.push(step); sfield = null; continue; }
      const k = step && line.match(/^ {3}- ([A-Za-z ]+?):\s*(.*)$/);
      if (k) { const p = STEP_PARTS.find(p => p[1] === k[1]); if (!p) { sfield = null; continue; } sfield = p[0]; const v = k[2];
        if (sfield === 'ref') step.ref = parseRef(v); else if (sfield === 'produces' || sfield === 'against') step[sfield] = parseEntries(v); else if (sfield === 'of') step.of = [...v.matchAll(/`([^`]+)`/g)].map(x => x[1].trim()); else if (sfield === 'passes' || sfield === 'expects') step[sfield] = parseInfoList(v);
        else if (sfield === 'invokes') step.invokes = v.replace(/`/g, '').trim(); else step[sfield] = v; continue; }
      if (step && sfield && /^ {5}\S/.test(line) && typeof step[sfield] === 'string') { step[sfield] += '\n' + line.slice(5); continue; }
      if (step && !sfield && /^ {3}\S/.test(line)) { step.text += '\n' + line.slice(3); continue; }
      continue; }
    if (field === 'Records') {
      const r = line.match(/^- `([^`]+)`\s*›\s*([^—]+?)\s*(?:—\s*(.*))?$/);
      if (r) item.records.push({id: r[1], entry: r[2].trim(), steps: [...(r[3] ?? '').matchAll(/`([^`]+)`/g)].map(x => x[1])});
      continue; }
    if (field === 'Routes') {
      const r = line.match(/^- \*\*(.+?)\*\*\s*(?:→|->)\s*(.*)$/);
      if (r) { route = {name: r[1].trim(), to: r[2].trim(), kind: 'next', decided: [], info: []}; item.routes.push(route); rfield = null; continue; }
      if (!route) continue;
      if (/^ {2}- Decided by:\s*$/.test(line)) { rfield = 'decided'; continue; }
      if (/^ {2}- Information:\s*$/.test(line)) { rfield = 'info'; continue; }
      const dl = line.match(/^ {4}- `([^`]+)`\s*(?:→\s*(.*))?$/);
      if (rfield === 'decided' && dl) { route.decided.push({label: dl[1], answer: (dl[2] ?? '').trim()}); continue; }
      const ri = line.match(/^ {4}- (?:(writes|sets|passes|drafts) )?`([^`]+)`:?\s*(.*)$/);
      if (rfield === 'info' && ri) { route.info.push({mode: ri[1] ?? 'passes', id: ri[2], detail: ri[3]}); continue; }
      const k = line.match(/^ {2}- Kind:\s*(.*)$/);
      if (k) { rfield = null; route.kind = KINDS.includes(k[1].trim()) ? k[1].trim() : 'next'; continue; }
      continue; }
    if (field && item.fields[field]) item.fields[field].push(unesc(line));
  }
  doc.preamble = pre.join('\n').trim();
  for (const x of [doc.actions, ...CATALOGUES.map(c => doc[c.key])].flat()) for (const k of Object.keys(x.fields)) x.fields[k] = x.fields[k].join('\n').trim();
  return doc;
}

const block = (name, text) => { const t = String(text ?? '').trim(); return t ? [`**${name}:**`, ...t.split('\n').map(esc), ''] : [`**${name}:**`, '']; };
const one = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const refText = ref => REF_KINDS.filter(k => ref?.[k]?.length).map(k => `${k} ${ref[k].map(x => '`' + x + '`').join(', ')}`).join('; ');
const entriesText = xs => (xs ?? []).map(x => '`' + x.id + '` › ' + x.entry).join('; ');
const infoText = xs => (xs ?? []).map(x => '`' + x.id + '`' + (x.detail ? ': ' + one(x.detail) : '')).join('; ');

export function serialize(doc) {
  const out = [`# ${doc.title}`, '', doc.preamble, '', '# Actions', ''];
  for (const a of doc.actions) {
    out.push(`## ${a.id} · ${a.title}`, '');
    for (const f of FIELDS) if (!BOTTOM.includes(f) && (f !== 'Isolation' || String(a.fields[f] ?? '').trim())) out.push(...block(f, a.fields[f]));
    out.push('**Procedure:**');
    (a.steps ?? []).forEach((s, i) => {
      const [first, ...rest] = String(s.text ?? '').trim().split('\n');
      out.push(`${i + 1}. ${STEP_TYPES.includes(s.type) ? s.type : 'judge'} \`${s.label || 'step-' + (i + 1)}\`${first ? ' · ' + first : ''}`, ...rest.map(l => '   ' + l));
      for (const [k, name] of STEP_PARTS) {
        let v = k === 'ref' ? refText(s.ref) : k === 'produces' || k === 'against' ? entriesText(s[k]) : k === 'of' ? (s.of ?? []).map(x => '`' + x + '`').join(', ') : k === 'passes' || k === 'expects' ? infoText(s[k]) : k === 'invokes' ? (s.invokes ? '`' + s.invokes + '`' : '') : String(s[k] ?? '').trim();
        if (!v) continue;
        const [f1, ...fr] = v.split('\n'); out.push(`   - ${name}: ${f1}`.trimEnd(), ...fr.map(l => '     ' + l));
      }
    });
    out.push('', '**Records:**');
    for (const r of a.records ?? []) out.push(`- \`${r.id}\` › ${r.entry}${r.steps?.length ? ' — ' + r.steps.map(x => '`' + x + '`').join(', ') : ''}`);
    out.push('', '**Routes:**');
    for (const r of a.routes) {
      out.push(`- **${r.name.trim() || 'unnamed'}** → ${r.to.trim()}`, `  - Kind: ${KINDS.includes(r.kind) ? r.kind : 'next'}`);
      if (r.decided?.length) out.push('  - Decided by:', ...r.decided.map(x => `    - \`${x.label}\`${x.answer ? ' → ' + one(x.answer) : ''}`));
      if (r.info?.length) out.push('  - Information:', ...r.info.map(x => `    - ${MODES.includes(x.mode) ? x.mode : 'passes'} \`${x.id}\`: ${one(x.detail)}`.trimEnd()));
    }
    out.push('');
    for (const f of BOTTOM) out.push(...block(f, a.fields[f]));
  }
  for (const c of CATALOGUES) {
    out.push(`# ${c.heading}`, '');
    for (const r of doc[c.key]) {
      out.push(`## ${r.id} · ${r.title}`, '');
      for (const f of c.fields) {
        if (c.optional?.includes(f) && !String(r.fields[f] ?? '').trim()) continue;
        out.push(...block(f, r.fields[f]));
        if (f === 'Write rules' && c.key === 'information') {
          out.push('**Entries:**');
          for (const e of r.entries ?? []) {
            out.push(`- **${String(e.name).trim() || 'unnamed'}**`);
            if (WRITE_MODES.includes(e.write)) out.push(`  - Write: ${e.write}`);
            if (String(e.template ?? '').trim()) out.push(`  - Template: \`${String(e.template).trim()}\``);
            if (e.properties?.length) out.push(`  - Properties: ${e.properties.join(', ')}`);
          }
          out.push('');
        }
      }
    }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

// ---- derived views (schema §2)
export const deciding = s => s.type === 'judge' && String(s.options ?? '').trim();
export const stops = a => (a.steps ?? []).filter(s => String(s.stop ?? '').trim()).map(s => ({label: s.label, stop: one(s.stop), ask: one(s.ask)}));
export const rulesOf = a => [...new Set((a.steps ?? []).flatMap(s => s.ref?.rules ?? []))];
export const factsOf = a => [...new Set((a.steps ?? []).flatMap(s => s.ref?.facts ?? []))];
export const helpersOf = a => [...new Set((a.steps ?? []).flatMap(s => s.ref?.helpers ?? []))];
export const incoming = (doc, id) => doc.actions.flatMap(a => a.routes.filter(r => r.to === id).map(r => ({from: a.id, fromTitle: a.title, ...r})));
// Everything a route commits: the action's records (terminal routes) plus its own writes.
export const commits = (a, r) => [...(TERMINAL.includes(r.kind) ? (a.records ?? []).map(x => ({mode: 'writes', id: x.id, detail: x.entry + ' entry', record: true})) : []), ...(r.info ?? []).filter(x => x.mode !== 'passes')];
// Where a catalogue item is used, by action and place.
export const usedBy = (doc, cat, id) => doc.actions.flatMap(a => {
  const out = [];
  if (cat === 'rules' || cat === 'facts' || cat === 'commands') for (const s of a.steps ?? []) if ((s.ref?.[cat === 'commands' ? 'helpers' : cat] ?? []).includes(id)) out.push({action: a.id, title: a.title, field: `step \`${s.label}\``, detail: one(s.text)});
  if (cat === 'profiles' && String(a.fields.Profile ?? '').includes(id)) out.push({action: a.id, title: a.title, field: 'Profile', detail: a.fields.Profile});
  if (cat === 'information') { for (const r of a.records ?? []) if (r.id === id) out.push({action: a.id, title: a.title, field: 'record', detail: r.entry});
    for (const s of a.steps ?? []) for (const p of s.produces ?? []) if (p.id === id) out.push({action: a.id, title: a.title, field: `step \`${s.label}\` produces`, detail: p.entry});
    for (const r of a.routes) for (const x of r.info ?? []) if (x.id === id) out.push({action: a.id, title: a.title, field: `${x.mode} on route "${r.name}" → ${r.to}`, detail: x.detail}); }
  return out; });
// Who writes an entry: as an action record, or as a route write naming "<entry> entr…" in its detail.
export const writersOf = (doc, infoId, entry) => doc.actions.flatMap(a => [
  ...(a.records ?? []).filter(r => r.id === infoId && r.entry === entry).map(() => ({action: a.id, route: '(record: every terminal route)'})),
  ...a.routes.filter(r => (r.info ?? []).some(x => x.id === infoId && (x.mode === 'writes' || x.mode === 'drafts') && String(x.detail ?? '').toLowerCase().includes(String(entry).toLowerCase() + ' entr'))).map(r => ({action: a.id, route: r.name}))]);
// Contingent Context/Profile: "by `record` › entry.property → v: x | v: x"
export const parseContingent = t => { const m = String(t ?? '').trim().match(/^by\s+`([^`]+)`\s*›\s*([^.\s]+)\.([^\s]+)\s*→\s*(.*)$/); if (!m) return null;
  return {id: m[1], entry: m[2], property: m[3], map: m[4].split('|').map(p => p.split(':').map(x => x.trim())).filter(p => p.length === 2)}; };

// ---- checks (schema §9)
export function check(doc) {
  const out = [], ids = new Set(doc.actions.map(a => a.id));
  const entryOf = (id, e) => doc.information.find(c => c.id === id)?.entries?.find(x => x.name === e);
  const upstream = id => { const seen = new Set(); const walk = x => { for (const i of incoming(doc, x)) if (!seen.has(i.from)) { seen.add(i.from); walk(i.from); } }; walk(id); return seen; };
  for (const a of doc.actions) {
    const labels = (a.steps ?? []).map(s => s.label), byLabel = Object.fromEntries((a.steps ?? []).map(s => [s.label, s]));
    for (const s of a.steps ?? []) {
      if (!s.label) out.push(`${a.id}: a step has no label`);
      else if (labels.filter(x => x === s.label).length > 1) out.push(`${a.id}: step label \`${s.label}\` is used twice`);
      // A label cut from its question (an earlier tool kept four words) ends on a joining word; name the step instead.
      else if (/-(and|or|but|the|a|an|of|in|on|to|for|with|is|are|be|does|do|can|this|that|each|it)$/.test(s.label)) out.push(`${a.id}: step label \`${s.label}\` ends on "${s.label.split('-').pop()}" and reads as cut off; name what the step settles`);
      if (!STEP_TYPES.includes(s.type)) out.push(`${a.id}: step \`${s.label}\` has type ${s.type}; one of ${STEP_TYPES.join(', ')}`);
      for (const [k, name, types] of STEP_PARTS) if (!types.includes(s.type) && (Array.isArray(s[k]) ? s[k].length : String(s[k] ?? '').trim()) && k !== 'ref') out.push(`${a.id}: step \`${s.label}\` (${s.type}) carries ${name}, which only ${types.join('/')} steps carry`);
      for (const x of s.ref?.rules ?? []) { const r = doc.rules.find(c => c.id === x); if (!r) out.push(`${a.id}: step \`${s.label}\` cites rule \`${x}\`, which is not in the catalogue`); else if (String(r.fields.Applies).trim() === 'always') out.push(`${a.id}: step \`${s.label}\` cites \`${x}\`, which applies always and is cited by no step`); }
      for (const x of s.ref?.facts ?? []) if (!doc.facts.some(c => c.id === x)) out.push(`${a.id}: step \`${s.label}\` cites fact \`${x}\`, which is not in the catalogue`);
      for (const x of s.ref?.helpers ?? []) if (!doc.commands.some(c => c.id === x)) out.push(`${a.id}: step \`${s.label}\` cites helper \`${x}\`, which is not in the catalogue`);
      for (const x of s.ref?.steps ?? []) if (!byLabel[x]) out.push(`${a.id}: step \`${s.label}\` refers to step \`${x}\`, which is not one of its steps`);
      for (const p of s.produces ?? []) { if (!entryOf(p.id, p.entry)) out.push(`${a.id}: step \`${s.label}\` produces \`${p.id}\` › ${p.entry}, which is not an entry in the catalogue`);
        else if (!(a.records ?? []).some(r => r.id === p.id && r.entry === p.entry) && !a.routes.some(r => (r.info ?? []).some(x => x.id === p.id && String(x.detail).toLowerCase().includes(p.entry.toLowerCase() + ' entr')))) out.push(`${a.id}: step \`${s.label}\` produces \`${p.id}\` › ${p.entry}, but it is neither one of the action's Records nor written by a route`); }
      if (deciding(s)) { const routed = a.routes.some(r => (r.decided ?? []).some(x => x.label === s.label));
        if (!routed && !String(s.stop).trim() && !s.produces?.length) out.push(`${a.id}: step \`${s.label}\` has Options but decides no route, has no Stop and produces no entry: it is procedure, or one of these is missing`);
        if (String(s.stop).trim() && !routed && !s.produces?.length) out.push(`${a.id}: step \`${s.label}\` stops for the owner but decides no route and produces nothing`); }
      if (String(s.stop).trim() && !String(s.ask).trim()) out.push(`${a.id}: step \`${s.label}\` has a Stop but no Ask: say what the owner is asked`);
      if (s.type === 'review') {
        if (!String(s.text ?? '').trim()) out.push(`${a.id}: review step \`${s.label}\` has no criteria: its sentence says what is checked, as claims`);
        if (!(s.of ?? []).length) out.push(`${a.id}: review step \`${s.label}\` names no step in Of: say whose output is checked`);
        for (const x of s.of ?? []) { const j = labels.indexOf(x); if (j < 0) out.push(`${a.id}: review step \`${s.label}\` reviews \`${x}\`, which is not one of its steps`); else if (j >= labels.indexOf(s.label)) out.push(`${a.id}: review step \`${s.label}\` reviews \`${x}\`, which is not before it: a review follows the steps whose output it checks`); }
        for (const x of s.against ?? []) if (!entryOf(x.id, x.entry)) out.push(`${a.id}: review step \`${s.label}\` checks against \`${x.id}\` › ${x.entry}, which is not an entry in the catalogue`);
        if (!(s.produces ?? []).some(x => x.entry === 'review')) out.push(`${a.id}: review step \`${s.label}\` produces no \`review\` entry line (schema invariant 14)`);
        if (deciding(s) || String(s.stop).trim()) out.push(`${a.id}: review step \`${s.label}\` decides or stops: a review reports; review.dispose decides`);
      }
      if (s.type === 'delegate') { const w = doc.actions.find(x => x.id === s.invokes);
        if (!w) out.push(`${a.id}: step \`${s.label}\` invokes \`${s.invokes || '?'}\`, which is not an action`);
        else { const ret = w.routes.find(r => r.kind === 'return'); if (!ret) out.push(`${a.id}: step \`${s.label}\` invokes ${w.id}, which has no return route`);
          else for (const e of s.expects ?? []) if (!ret.info.some(x => x.mode === 'drafts' && x.id === e.id)) out.push(`${a.id}: step \`${s.label}\` expects \`${e.id}\`, which ${w.id}'s return does not draft`); } }
    }
    for (const r of a.records ?? []) {
      if (!entryOf(r.id, r.entry)) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} is not an entry in the catalogue`);
      const producers = (a.steps ?? []).filter(s => (s.produces ?? []).some(p => p.id === r.id && p.entry === r.entry)).map(s => s.label);
      if (!producers.length) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} has no producing step`);
      for (const x of r.steps ?? []) if (!byLabel[x]) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} names step \`${x}\`, which is not one of its steps`); else if (!producers.includes(x)) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} names step \`${x}\`, which does not produce it`);
    }
    for (const r of a.routes) {
      if (!r.to) out.push(`${a.id}: route "${r.name}" has no target`);
      for (const x of r.decided ?? []) { const s = byLabel[x.label];
        if (!s) out.push(`${a.id}: route "${r.name}" is decided by \`${x.label}\`, which is not one of its steps`);
        else if (x.answer && !deciding(s)) out.push(`${a.id}: route "${r.name}" is decided by \`${x.label}\` → ${x.answer}, but that step has no Options: give it Options, or name it with no answer as a precondition`);
        else if (x.answer && !s.options.split('/').map(o => o.trim().toLowerCase()).some(o => o.startsWith(x.answer.toLowerCase()))) out.push(`${a.id}: route "${r.name}": \`${x.label}\` → ${x.answer} is not one of its Options (${s.options})`); }
      for (const x of r.info ?? []) { const c = doc.information.find(c => c.id === x.id);
        if (!c) out.push(`${a.id}: route "${r.name}" delivers \`${x.id}\`, which is not in the catalogue`);
        else { if (x.mode === 'drafts' && r.kind !== 'return') out.push(`${a.id}: route "${r.name}" drafts \`${x.id}\`, but only a return route drafts`);
          if (x.mode === 'writes' && r.kind === 'return') out.push(`${a.id}: return route "${r.name}" writes \`${x.id}\`; a return drafts, and its caller writes`);
          if (x.mode === 'sets' && !(a.records ?? []).some(rec => rec.id === x.id && String(x.detail).toLowerCase().startsWith(rec.entry.toLowerCase()))) out.push(`${a.id}: route "${r.name}" sets \`${x.id}\`: ${one(x.detail)}, but that is not one of the action's Records (detail starts with the entry name)`);
          if (x.mode === 'writes') for (const rec of a.records ?? []) if (rec.id === x.id && String(x.detail).toLowerCase().includes(rec.entry.toLowerCase() + ' entr')) out.push(`${a.id}: route "${r.name}" writes ${rec.entry}, which is one of the action's Records: every terminal route commits it; list only this route's own writes`);
          if (c.fields.Category === 'payload' && x.mode === 'passes' && !incoming(doc, a.id).some(i => (i.info ?? []).some(y => y.id === x.id))) out.push(`${a.id}: route "${r.name}" passes on payload \`${x.id}\`, but no route into ${a.id} delivers it`); } }
    }
    const rets = a.routes.filter(r => r.kind === 'return');
    if (rets.length) { if (a.routes.length > 1) out.push(`${a.id}: an action that returns has exactly one route, the return`);
      if (!rets[0].decided?.some(x => byLabel[x.label]?.type === 'judge')) out.push(`${a.id}: the return route is decided by no judge step: the worker returns only when it has judged the result complete`);
      const callers = doc.actions.filter(c => (c.steps ?? []).some(s => (s.type === 'delegate' && s.invokes === a.id) || (a.id === REVIEW_WORKER && s.type === 'review' && String(c.fields.Isolation ?? '').trim() === 'by review.isolation')) || c.routes.some(r => r.to === a.id));
      if (!callers.length) out.push(`${a.id}: returns, but no action delegates to it`);
      for (const x of rets[0].info.filter(x => x.mode === 'drafts')) if (!callers.some(c => c.routes.some(r => r.info.some(y => y.id === x.id && y.mode === 'writes')) || (c.records ?? []).some(r => r.id === x.id))) out.push(`${a.id}: drafts \`${x.id}\`, but no caller commits it`); }
    { const iso = String(a.fields.Isolation ?? '').trim();
      if (iso && !ISOLATION.includes(iso)) out.push(`${a.id}: Isolation "${iso}" is not one of ${ISOLATION.join(', ')}`);
      if (iso === 'by review.isolation' && !(a.steps ?? []).some(s => s.type === 'review')) out.push(`${a.id}: has Isolation but no review step to isolate`); }
    for (const f of ['Context', 'Profile']) { const v = String(a.fields[f] ?? '').trim(), cont = parseContingent(v);
      if (!v) out.push(`${a.id}: no ${f}`);
      else if (cont) { const e = entryOf(cont.id, cont.entry);
        if (!e) out.push(`${a.id}: ${f} reads \`${cont.id}\` › ${cont.entry}, which is not an entry in the catalogue`);
        else if (!(e.properties ?? []).includes(cont.property)) out.push(`${a.id}: ${f} reads property ${cont.property} of \`${cont.id}\` › ${cont.entry}, which that entry does not declare`);
        else if (!writersOf(doc, cont.id, cont.entry).some(w => upstream(a.id).has(w.action))) out.push(`${a.id}: ${f} reads \`${cont.id}\` › ${cont.entry}, which no action before it writes`);
        for (const [, target] of cont.map) if (f === 'Context' ? !CONTEXTS.includes(target) : !doc.profiles.some(p => p.id === target)) out.push(`${a.id}: ${f} maps to ${target}, which is not a ${f === 'Context' ? 'context' : 'catalogued profile'}`); }
      else if (f === 'Context' && !CONTEXTS.includes(v) && !/^to settle/.test(v)) out.push(`${a.id}: Context "${v}" is not one of ${CONTEXTS.join(', ')} or contingent (by \`record\` › entry.property → …)`);
      else if (f === 'Profile' && !doc.profiles.some(p => p.id === v)) out.push(`${a.id}: Profile \`${v}\` is not in the catalogue`); }
  }
  // The text an agent reads states what holds now; who decided it and when belong in Notes, Kit source and the working
  // records (owner, 2026-10-27). Flags a date, an "(owner, …)" attribution or a "Draft by the agent" tag anywhere else.
  const PROVENANCE = /\b20\d\d-\d\d-\d\d\b|\([Oo]wner,? 20|[;,] owner,? 20|\bDraft by the agent\b/;
  const strings = (x, skip) => typeof x === 'string' ? [x] : Array.isArray(x) ? x.flatMap(y => strings(y, skip)) : x && typeof x === 'object' ? Object.entries(x).filter(([k]) => !skip.includes(k)).flatMap(([, v]) => strings(v, skip)) : [];
  for (const a of doc.actions) for (const t of strings(a, ['Notes', 'notes'])) { const m = t.match(PROVENANCE); if (m) { out.push(`${a.id}: carries a provenance note ("${t.slice(Math.max(0, m.index - 30), m.index + 30).trim()}"); move it to Notes or the working records`); break; } }
  for (const c of CATALOGUES) for (const x of doc[c.key]) for (const t of strings(x, ['Kit source'])) { const m = t.match(PROVENANCE); if (m) { out.push(`${x.id}: carries a provenance note ("${t.slice(Math.max(0, m.index - 30), m.index + 30).trim()}"); move it to Kit source or the working records`); break; } }
  for (const c of doc.facts) if (c.fields['Observed by'] && !doc.commands.some(x => x.id === c.fields['Observed by']) && !parseEntries('`' + c.fields['Observed by'].replace(/^`|`$/g, '') + '`').length && !/›/.test(c.fields['Observed by'])) out.push(`fact ${c.id}: observed by \`${c.fields['Observed by']}\`, which is neither a helper nor an entry property`);
  return out;
}
export const load = root => parse(readFileSync(join(root, 'framework.md'), 'utf8'));
export const exists = root => existsSync(join(root, 'framework.md'));
