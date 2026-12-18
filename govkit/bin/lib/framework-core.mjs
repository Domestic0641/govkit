// framework.md: the owner's action framework. Parse to a document and serialize back.
// The shape is schema/action-schema.md; this file implements it and adds nothing to it.
//
// Format:
//   # Title                         (first level-1 heading; text before `# Actions` is the preamble)
//   ## topic-id · Title             (preamble topic: **Status:** / **Summary:** / **Statement:** / **Kit source:**; read into doc.topics, the preamble text is kept whole)
//   # Actions
//   ## id · Title                   (an action)
//   **Workflow:** Planning          (free-text fields, until the next field or heading; see FIELDS)
//   **Purpose:** ...
//   **Context:** same | fresh | fork | by `record` › entry.property → value: context | ...   (two records: by `a` or `b` › entry.property → ...; schema §6a; the entry name is the text between › and the first `.`, so it may hold a space: `review disposition`)
//   **Profile:** planner | by `record` › entry.property → value: profile | ...
//   **Procedure:**
//   1. judge `label` · Sentence     (type: observe | judge | act | delegate; label: slug, unique in the action)
//      continuation of the sentence, indented 3 spaces
//      - When: simple               (one of plan.mjs CONDITIONS: the step is shown only for work whose ratings make it hold; none means always)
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
//   - `record` › entry — `label`, `label` · when: <text>   (the action's required output and the steps that produce it; the optional `· when:` part states the condition under which the record is committed, kept as written and never evaluated, schema §5)
//   **Routes:**
//   - **name** → target
//     - Kind: next | re-route | end | return | blocked
//     - Decided by:
//       - `label` → answer         (the question is not copied; the label is the reference)
//     - Command: `name`            (optional: the route command, a Kind: route command; between Decided by and Information, schema §6; a route has no Effects; a route `- Effects:` line is read only so the checker can report it, invariant 17)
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
//   A property may declare its values: `basis (answered | supplied)`, with an optional note after `;` inside the brackets (`name (v1 | v2; note)`).
//   Line endings: CR LF is read as LF.
import {CONDITIONS, conditionOk} from './plan.mjs';

export const FIELDS = ['Workflow', 'Purpose', 'Context', 'Profile', 'Isolation', 'Notes'];   // Isolation: on the gate review actions only, 'by independent-review' (owner 2026-10-26)
export const BOTTOM = ['Notes'];
export const STEP_TYPES = ['observe', 'judge', 'act', 'delegate', 'review'];   // review: checks earlier steps' output and leaves a line in the action's review entry (schema §3a, owner 2026-10-26)
// Step fields in file order: key, label, which types may carry it.
export const STEP_PARTS = [
  ['phase', 'Phase', STEP_TYPES], ['when', 'When', STEP_TYPES], ['options', 'Options', ['judge']], ['ref', 'Ref', STEP_TYPES], ['stop', 'Stop', STEP_TYPES], ['ask', 'Ask', STEP_TYPES],
  ['produces', 'Produces', STEP_TYPES], ['mutates', 'Mutates', ['act']], ['blocked', 'Blocked if', ['act', 'delegate', 'observe', 'review']],
  ['invokes', 'Invokes', ['delegate']], ['passes', 'Passes', ['delegate']], ['expects', 'Expects', ['delegate']], ['then', 'Then', ['delegate']],
  ['of', 'Of', ['review']], ['against', 'Against', ['review']]];
// review steps: the sentence is the criteria; Of names the earlier steps whose output is checked; Against the catalogue entries they are checked against (the approval is the reviewed entry's own header). Isolation is the action's field.   // Review: criteria on a step whose output is a Record or a mutation (schema §3, owner 2026-10-26); Isolation: none | by review.isolation
export const ISOLATION = ['none', 'by independent-review'];
export const REVIEW_WORKER = 'worker';   // the isolated reviewer a Review with isolation delegates to
export const REF_KINDS = ['rules', 'facts', 'helpers', 'steps'];
export const CONTEXTS = ['same', 'fresh', 'fork', 'either'];   // either: the action does work that another action hands on, here or apart (schema §6a, owner 2026-11-20)
export const INVOKED_CONTEXTS = ['fresh', 'either'];   // the Context of an action a delegate step invokes (invariant 7)
export const HIDDEN_TOPICS = ['how-to-work', 'how-to-read-a-step'];   // preamble topics that are not in the static text: the first is its own section of a card, the second is on no card
// The ids a text names in calls of `osgk rule` (a fetched rule is named this way, schema §8b): `osgk rule a.b c-d` gives ['a.b', 'c-d'].
export const FACT_DEFINITION_LIMIT = 300;   // bytes of UTF-8 text (schema §8, invariant 19)
export const ruleCalls = text => [...String(text ?? '').matchAll(/osgk rule((?: +[a-z][a-z-]*(?:\.[a-z-]+)?)+)/g)].flatMap(m => m[1].trim().split(/ +/));
// Where a rule is named: the actions whose steps cite it, and, for a fetched rule, each preamble topic paragraph that names
// it in a call of `osgk rule` with its situation (the paragraph's bold lead), as `topic <id> ("<lead>")` (Sb D6, decision 4).
export function ruleNamedBy(doc, id) {
  const r = doc.rules.find(x => x.id === id); if (!r) return {actions: [], topics: []};
  const actions = doc.actions.filter(a => rulesOf(a).includes(id)).map(a => a.id), topics = [];
  if (String(r.fields.Applies).trim() === 'fetched') for (const t of doc.topics ?? []) for (const para of String(t.fields.Statement ?? '').split(/\n\s*\n/)) {
    const lead = /^\*\*([^*]+?)\.?\*\*/.exec(para.trim())?.[1];
    if (lead && ruleCalls(para).includes(id)) topics.push(`topic ${t.id} ("${lead}")`);
  }
  return {actions, topics};
}
// The rules cited by no action and, when fetched, named by no preamble topic with its situation.
export const uncitedRules = doc => doc.rules.filter(r => !['always'].includes(String(r.fields.Applies).trim())).map(r => r.id)
  .filter(id => { const n = ruleNamedBy(doc, id); return !n.actions.length && !n.topics.length; });
export const KINDS = ['next', 're-route', 'end', 'return', 'blocked'];
export const TERMINAL = ['next', 're-route', 'end'];
export const MODES = ['writes', 'sets', 'passes', 'drafts'];   // sets: a property value on one of the action's Records (schema §6)
export const WRITE_MODES = ['append', 'update', 'rewrite', 'tick'];   // tick: unticked tasks are the writer's; a tick marks a task or question complete (tasks, research questions), the one artifact part act steps mutate
export const CATEGORIES = ['artifact', 'record', 'payload'];
// optional: fields serialized only when they hold text, so a file that never had them round-trips unchanged.
// Kit source on facts, commands and profiles: the drafts carry it (frame for-owner T5); framework.md items may leave it out.
// A rule's Summary is required, not optional: one or two sentences for the agent, at most 350 bytes (schema §8); check() reports an empty one.
export const CATALOGUES = [
  {key: 'rules', heading: 'Rules', fields: ['Status', 'Applies', 'Summary', 'Statement', 'Kit source'], applies: ['always', 'pasted', 'fetched', 'linked']},
  {key: 'information', heading: 'Information', fields: ['Category', 'Status', 'Definition', 'Location', 'Write rules', 'Kit source']},   // plus Entries, after Write rules
  {key: 'facts', heading: 'Facts', fields: ['Status', 'Definition', 'Observed by', 'Use', 'Kit source'], optional: ['Kit source'], use: ['always', 'selective']},
  {key: 'commands', heading: 'Commands', fields: ['Kind', 'Status', 'Definition', 'Effects', 'Kit source'], optional: ['Kit source'], kinds: ['action', 'route', 'helper']},
  {key: 'profiles', heading: 'Profiles', fields: ['Status', 'Model', 'Definition', 'Kit source'], optional: ['Kit source']},
  {key: 'gates', heading: 'Gates', fields: ['Policy source', 'Modes', 'Required sections', 'Required records', 'Rules'], optional: ['Policy source', 'Modes', 'Required sections', 'Required records', 'Rules']},
];
// The default blocked and findings routes (schema §6): every action has them unless it names its own (owner 2026-10-26: both go to the disposer).
export const BLOCKED_TARGET = 'planning';
export const FINDINGS_TARGET = 'planning';
const catOf = h => CATALOGUES.find(c => c.heading === h);
const esc = l => l.replace(/^(#)/, '\\$1');
const unesc = l => l.replace(/^\\(#)/, '$1');

export const newStep = (type = 'judge', label = '') => ({type, label, text: '', when: '', options: '', ref: Object.fromEntries(REF_KINDS.map(k => [k, []])), stop: '', ask: '', produces: [], mutates: '', blocked: '', invokes: '', passes: [], expects: [], then: '', of: [], against: []});
export const newAction = (id, title) => ({id, title, fields: Object.fromEntries(FIELDS.map(f => [f, ''])), steps: [], records: [], routes: []});
export const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').split('-').filter(Boolean).slice(0, 4).join('-');

// `name`, or `name (v1 | v2 | …; note)`: the commas that separate properties are the ones outside brackets.
const parseProps = t => { const parts = []; let depth = 0, cur = '';
  for (const ch of String(t)) { if (ch === '(') depth++; else if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === ',' && !depth) { parts.push(cur); cur = ''; } else cur += ch; }
  parts.push(cur);
  return parts.map(x => x.trim()).filter(Boolean).map(x => { const m = x.match(/^([^\s(]+)\s*(?:\((.*)\))?$/s); if (!m || m[2] === undefined) return {name: x, values: [], note: ''};
    const [vals, ...note] = m[2].split(';'); return {name: m[1], values: vals.split('|').map(v => v.trim()).filter(Boolean), note: note.join(';').trim()}; }); };
const parseEntries = t => [...String(t).matchAll(/`([^`]+)`\s*›\s*([^;]+)/g)].map(x => ({id: x[1].trim(), entry: x[2].trim()}));
const parseInfoList = t => String(t).split(';').map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^`([^`]+)`:?\s*(.*)$/); return m ? {id: m[1], detail: m[2]} : {id: s, detail: ''}; });
const parseRef = t => { const ref = Object.fromEntries(REF_KINDS.map(k => [k, []]));
  for (const part of String(t).split(';')) { const m = part.trim().match(/^(rules?|facts?|helpers?|steps?)\s+(.*)$/); if (!m) continue;
    const k = REF_KINDS.find(x => x.startsWith(m[1].replace(/s$/, ''))); ref[k].push(...[...m[2].matchAll(/`([^`]+)`/g)].map(x => x[1])); }
  return ref; };

export function parse(text) {
  const doc = {title: 'Action framework', preamble: '', topics: [], actions: [], ...Object.fromEntries(CATALOGUES.map(c => [c.key, []]))};
  let section = null, cat = null, item = null, field = null, step = null, sfield = null, route = null, rfield = null, ent = null, topic = null, tfield = null;
  const pre = [];
  for (const line of String(text).replace(/\r\n/g, '\n').split('\n')) {
    const h1 = line.match(/^# (.+)$/);
    if (h1) { const name = h1[1].trim();
      if (name === 'Actions') { section = 'actions'; cat = null; } else if (catOf(name)) { section = 'catalogue'; cat = catOf(name); } else if (!section) doc.title = name;
      item = field = step = route = null; continue; }
    if (!section) { pre.push(line);
      const t2 = line.match(/^## ([^\s·]+)\s*(?:·\s*(.*))?$/), tf = line.match(/^\*\*(.+?):\*\*\s*(.*)$/);
      if (t2) { topic = {id: t2[1], title: (t2[2] ?? '').trim() || t2[1], fields: {Status: [], Summary: [], Statement: [], 'Kit source': []}}; doc.topics.push(topic); tfield = null; }
      else if (topic && tf && tf[1] in topic.fields) { tfield = tf[1]; if (tf[2].trim()) topic.fields[tfield].push(tf[2]); }
      else if (topic && tfield) topic.fields[tfield].push(line);
      continue; }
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
      if (e) { ent = {name: e[1].trim(), write: '', template: '', properties: [], propValues: [], propText: ''}; item.entries.push(ent); continue; }
      const k = line.match(/^ {2}- (Write|Template|Properties):\s*(.*)$/);
      if (k && ent) { const v = k[2].trim();
        if (k[1] === 'Write') ent.write = WRITE_MODES.includes(v) ? v : ''; else if (k[1] === 'Template') ent.template = v.replace(/^`|`$/g, ''); else { ent.propText = v; ent.propValues = parseProps(v); ent.properties = ent.propValues.map(x => x.name); } }
      continue; }
    if (field === 'Procedure') {
      const s = line.match(new RegExp("^\\d+\\.\\s+(" + STEP_TYPES.join("|") + ")\\s+`([^`]+)`\\s*(?:·\\s*(.*))?$"));
      if (s) { step = {...newStep(s[1], s[2].trim()), text: (s[3] ?? '').trim(), unkept: []}; item.steps.push(step); sfield = null; continue; }
      const k = step && line.match(/^ {3}- ([A-Za-z ]+?):\s*(.*)$/);
      if (k) { const p = STEP_PARTS.find(p => p[1] === k[1]); if (!p) { sfield = null; step.unkept.push(line.trim()); continue; } sfield = p[0]; const v = k[2];
        if (sfield === 'ref') step.ref = parseRef(v); else if (sfield === 'produces' || sfield === 'against') step[sfield] = parseEntries(v); else if (sfield === 'of') step.of = [...v.matchAll(/`([^`]+)`/g)].map(x => x[1].trim()); else if (sfield === 'passes' || sfield === 'expects') step[sfield] = parseInfoList(v);
        else if (sfield === 'invokes') step.invokes = v.replace(/`/g, '').trim(); else step[sfield] = v; continue; }
      if (step && sfield && /^ {5}\S/.test(line) && typeof step[sfield] === 'string') { step[sfield] += '\n' + line.slice(5); continue; }
      if (step && !sfield && /^ {3,}\S/.test(line)) { step.text += '\n' + line.slice(3); continue; }
      if (step && line.trim()) step.unkept.push(line.trim());   // a line the reader does not keep: noted so the checker can refuse it, never printed
      continue; }
    if (field === 'Records') {
      const r = line.match(/^- `([^`]+)`\s*›\s*([^—]+?)\s*(?:—\s*(.*))?$/);
      if (r) { const [steps, when] = (r[3] ?? '').split(/\s+·\s+when:\s*/), w = (when ?? '').trim();
        const rec = {id: r[1], entry: r[2].trim(), steps: [...steps.matchAll(/`([^`]+)`/g)].map(x => x[1])}; if (w) rec.when = w; item.records.push(rec); }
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
      const cm = line.match(/^ {2}- Command:\s*`([^`]+)`\s*$/);
      if (cm) { rfield = null; route.command = cm[1]; continue; }
      const ef = line.match(/^ {2}- Effects:\s*(.*)$/);   // not a route field (invariant 17): kept so the checker can report it and serialize keeps it
      if (ef) { rfield = null; route.effects = ef[1]; continue; }
      const k = line.match(/^ {2}- Kind:\s*(.*)$/);
      if (k) { rfield = null; route.kind = KINDS.includes(k[1].trim()) ? k[1].trim() : 'next'; continue; }
      continue; }
    if (field && item.fields[field]) item.fields[field].push(unesc(line));
  }
  doc.preamble = pre.join('\n').trim();
  for (const t of doc.topics) for (const k of Object.keys(t.fields)) t.fields[k] = t.fields[k].join('\n').trim();
  for (const x of [doc.actions, ...CATALOGUES.map(c => doc[c.key])].flat()) for (const k of Object.keys(x.fields)) x.fields[k] = x.fields[k].join('\n').trim();
  return doc;
}

const block = (name, text) => { const t = String(text ?? '').trim(); return t ? [`**${name}:**`, ...t.split('\n').map(esc), ''] : [`**${name}:**`, '']; };
const one = s => String(s ?? '').replace(/\s*\n\s*/g, ' ').trim();
const refText = ref => REF_KINDS.filter(k => ref?.[k]?.length).map(k => `${k} ${ref[k].map(x => '`' + x + '`').join(', ')}`).join('; ');
const entriesText = xs => (xs ?? []).map(x => '`' + x.id + '` › ' + x.entry).join('; ');
const infoText = xs => (xs ?? []).map(x => '`' + x.id + '`' + (x.detail ? ': ' + one(x.detail) : '')).join('; ');

// One step as Markdown. `keepPhase` is for serialization; cards hide phase metadata.
// `noWhen` hides conditions when the card already selected the steps.
export function stepLines(s, i, opts = {}) {
  const out = [], [first, ...rest] = String(s.text ?? '').trim().split('\n');
  out.push(`${i + 1}. ${STEP_TYPES.includes(s.type) ? s.type : 'judge'} \`${s.label || 'step-' + (i + 1)}\`${first ? ' · ' + first : ''}`, ...rest.map(l => '   ' + l));
  for (const [k, name] of STEP_PARTS) {
    if ((k === 'phase' && !opts.keepPhase) || (k === 'when' && opts.noWhen)) continue;
    let v = k === 'ref' ? refText(s.ref) : k === 'produces' || k === 'against' ? entriesText(s[k]) : k === 'of' ? (s.of ?? []).map(x => '`' + x + '`').join(', ') : k === 'passes' || k === 'expects' ? infoText(s[k]) : k === 'invokes' ? (s.invokes ? '`' + s.invokes + '`' : '') : String(s[k] ?? '').trim();
    if (!v) continue;
    const [f1, ...fr] = v.split('\n'); out.push(`   - ${name}: ${f1}`.trimEnd(), ...fr.map(l => '     ' + l));
  }
  return out;
}
export const recordLine = r => `- \`${r.id}\` › ${r.entry}${r.steps?.length ? ' — ' + r.steps.map(x => '`' + x + '`').join(', ') : ''}${r.when ? ' · when: ' + one(r.when) : ''}`;
export function routeLines(r) {
  const out = [`- **${r.name.trim() || 'unnamed'}** → ${r.to.trim()}`, `  - Kind: ${KINDS.includes(r.kind) ? r.kind : 'next'}`];
  if (r.decided?.length) out.push('  - Decided by:', ...r.decided.map(x => `    - \`${x.label}\`${x.answer ? ' → ' + one(x.answer) : ''}`));
  if (r.command) out.push(`  - Command: \`${r.command}\``);
  if (r.effects) out.push(`  - Effects: ${one(r.effects)}`);
  if (r.info?.length) out.push('  - Information:', ...r.info.map(x => `    - ${MODES.includes(x.mode) ? x.mode : 'passes'} \`${x.id}\`: ${one(x.detail)}`.trimEnd()));
  return out;
}

export function serialize(doc) {
  const out = [`# ${doc.title}`, '', doc.preamble, '', '# Actions', ''];
  for (const a of doc.actions) {
    out.push(`## ${a.id} · ${a.title}`, '');
    for (const f of FIELDS) if (!BOTTOM.includes(f) && (f !== 'Isolation' || String(a.fields[f] ?? '').trim())) out.push(...block(f, a.fields[f]));
    out.push('**Procedure:**');
    (a.steps ?? []).forEach((s, i) => out.push(...stepLines(s, i, {keepPhase: true})));
    out.push('', '**Records:**');
    for (const r of a.records ?? []) out.push(recordLine(r));
    out.push('', '**Routes:**');
    for (const r of a.routes) out.push(...routeLines(r));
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
            if (e.properties?.length) out.push(`  - Properties: ${e.propText && JSON.stringify(parseProps(e.propText).map(x => x.name)) === JSON.stringify(e.properties) ? e.propText : e.properties.join(', ')}`);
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
// The printed facts of an action: the facts its steps cite whose Use is `always` (schema §8, invariant 10).
export const printedFacts = (doc, a) => factsOf(a).filter(id => String(doc.facts.find(f => f.id === id)?.fields.Use).trim() === 'always');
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
export const parseContingent = t => { const m = String(t ?? '').trim().match(/^by\s+`([^`]+)`(?:\s+or\s+`([^`]+)`)?\s*›\s*([^.]+?)\s*\.([^\s]+)\s*→\s*(.*)$/); if (!m) return null;
  return {id: m[1], ids: [m[1], m[2]].filter(Boolean), entry: m[3], property: m[4], map: m[5].split('|').map(p => p.split(':').map(x => x.trim())).filter(p => p.length === 2)}; };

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
      if (s.phase !== undefined && !['1', '2', '1 or 2'].includes(String(s.phase).trim())) out.push(`${a.id}: step \`${s.label}\` has Phase: ${String(s.phase).trim()}, which is not one of 1, 2, 1 or 2`);
      if (String(s.when ?? '').trim() && !conditionOk(String(s.when).trim())) out.push(`${a.id}: step \`${s.label}\` has When: ${String(s.when).trim()}, which is not one of ${CONDITIONS.join(', ')}`);
      for (const l of s.unkept ?? []) out.push(`${a.id}: step \`${s.label}\` has a line the reader does not keep: "${l.length > 60 ? l.slice(0, 60) + '…' : l}"`);
      if (!STEP_TYPES.includes(s.type)) out.push(`${a.id}: step \`${s.label}\` has type ${s.type}; one of ${STEP_TYPES.join(', ')}`);
      for (const [k, name, types] of STEP_PARTS) if (!types.includes(s.type) && (Array.isArray(s[k]) ? s[k].length : String(s[k] ?? '').trim()) && k !== 'ref') out.push(`${a.id}: step \`${s.label}\` (${s.type}) carries ${name}, which only ${types.join('/')} steps carry`);
      for (const x of s.ref?.rules ?? []) { const r = doc.rules.find(c => c.id === x); if (!r) out.push(`${a.id}: step \`${s.label}\` cites rule \`${x}\`, which is not in the catalogue`); else if (String(r.fields.Applies).trim() === 'always') out.push(`${a.id}: step \`${s.label}\` cites \`${x}\`, which applies always and is cited by no step`);
        else if (String(r.fields.Applies).trim() === 'fetched') out.push(`${a.id}: step \`${s.label}\` cites \`${x}\`, which is fetched: no step lists a fetched rule in Ref; a line of the step names it with \`osgk rule ${x}\` (schema invariant 9)`); }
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
        if (!(s.produces ?? []).some(x => /review$/.test(x.entry))) out.push(`${a.id}: review step \`${s.label}\` produces no review entry line (schema invariant 14)`);
        if (deciding(s) || String(s.stop).trim()) out.push(`${a.id}: review step \`${s.label}\` decides or stops: a review reports; planning decides`);
      }
      if (s.type === 'delegate') { const w = doc.actions.find(x => x.id === s.invokes);
        if (!w) out.push(`${a.id}: step \`${s.label}\` invokes \`${s.invokes || '?'}\`, which is not an action`);
        else { const ret = w.routes.find(r => r.kind === 'return'), wc = String(w.fields.Context ?? '').trim();
          if (CONTEXTS.includes(wc) && !INVOKED_CONTEXTS.includes(wc)) out.push(`${a.id}: step \`${s.label}\` invokes ${w.id}, whose Context is ${wc}; an action that a delegate step invokes has Context ${INVOKED_CONTEXTS.join(' or ')} (schema invariant 7)`);
          if (!ret) out.push(`${a.id}: step \`${s.label}\` invokes ${w.id}, which has no return route`);
          else for (const e of s.expects ?? []) if (!ret.info.some(x => x.mode === 'drafts' && x.id === e.id)) out.push(`${a.id}: step \`${s.label}\` expects \`${e.id}\`, which ${w.id}'s return does not draft`); } }
    }
    for (const r of a.records ?? []) {
      if (!entryOf(r.id, r.entry)) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} is not an entry in the catalogue`);
      const producers = (a.steps ?? []).filter(s => (s.produces ?? []).some(p => p.id === r.id && p.entry === r.entry)).map(s => s.label);
      if (!producers.length) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} has no producing step`);
      for (const x of r.steps ?? []) if (!byLabel[x]) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} names step \`${x}\`, which is not one of its steps`); else if (!producers.includes(x)) out.push(`${a.id}: record \`${r.id}\` › ${r.entry} names step \`${x}\`, which does not produce it`);
    }
    // Invariant 4 (schema §5, §6): a record no step writes on some terminal route must say so with `when:`. A route that a
    // deciding answer ends leaves at that step; any other terminal route runs to the end. A judge step writes only when no later
    // non-judge step produces the same record: what a judge develops in conversation is written by the act step after approval.
    for (const r of a.records ?? []) if (!r.when) {
      const steps = a.steps ?? [], prod = steps.map((s, i) => ({s, i})).filter(x => (x.s.produces ?? []).some(p => p.id === r.id && p.entry === r.entry));
      const writers = prod.filter(x => x.s.type !== 'judge' || !prod.some(y => y.i > x.i && y.s.type !== 'judge'));
      for (const t of a.routes.filter(t => TERMINAL.includes(t.kind))) {
        const named = (t.decided ?? []).map(d => ({d, i: steps.findIndex(s => s.label === d.label)})).filter(x => x.i >= 0).sort((x, y) => y.i - x.i)[0];
        const leaves = named && named.d.answer && steps[named.i].type !== 'review' ? named.i : steps.length - 1;
        if (!writers.some(x => x.i <= leaves)) { out.push(`${a.id}: record \`${r.id}\` › ${r.entry} is written by no step on route "${t.name}", which leaves at step \`${steps[leaves]?.label}\`: add \`· when: <condition>\` to the record`); break; }
      }
    }
    // Invariant 8: a step that can be blocked needs a blocked route, the action's own or the preamble's default.
    for (const s of a.steps ?? []) if (String(s.blocked ?? '').trim() && !a.routes.some(r => r.kind === 'blocked') && !(doc.topics ?? []).some(t => t.id === 'blocked-route')) out.push(`${a.id}: step \`${s.label}\` has Blocked if, but the action has no blocked route and the preamble has no \`blocked-route\` topic`);
    // Invariant 10: the action's command observes every always fact the action's steps cite. Checked for an action with a
    // `Kind: action` command of its own id in the catalogue (only change.write has one until C3).
    { const cmd = doc.commands.find(c => c.id === a.id && String(c.fields.Kind).trim() === 'action'), said = cmd ? `${cmd.fields.Definition}\n${cmd.fields.Effects}` : '';
      if (cmd) for (const id of factsOf(a)) { const f = doc.facts.find(c => c.id === id);
        if (f && String(f.fields.Use).trim() === 'always' && !said.includes(id) && !(f.fields['Observed by'] && said.includes(f.fields['Observed by']))) out.push(`${a.id}: the action cites always fact \`${id}\`, but its command's Definition and Effects name neither it nor \`${f.fields['Observed by']}\`, which observes it`); } }
    for (const r of a.routes) {
      if (r.command) { const c = doc.commands.find(x => x.id === r.command);
        if (!c) out.push(`${a.id}: route "${r.name}" names command \`${r.command}\`, which is not in the Commands catalogue`);
        else if (String(c.fields.Kind).trim() !== 'route') out.push(`${a.id}: route "${r.name}" names command \`${r.command}\`, whose Kind is ${String(c.fields.Kind).trim() || 'unset'}; a route command is Kind: route`); }
      if (r.effects) out.push(`${a.id}: route "${r.name}" carries Effects; a route has none, its command does`);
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
      const callers = doc.actions.filter(c => (c.steps ?? []).some(s => (s.type === 'delegate' && s.invokes === a.id) || (a.id === REVIEW_WORKER && s.type === 'review' && String(c.fields.Isolation ?? '').trim() === 'by independent-review')) || c.routes.some(r => r.to === a.id));
      if (!callers.length) out.push(`${a.id}: returns, but no action delegates to it`);
      for (const x of rets[0].info.filter(x => x.mode === 'drafts')) if (!(doc.topics ?? []).some(t => t.id === x.id) && !callers.some(c => c.routes.some(r => r.info.some(y => y.id === x.id && y.mode === 'writes')) || (c.records ?? []).some(r => r.id === x.id))) out.push(`${a.id}: drafts \`${x.id}\`, but no caller commits it`); }
    { const iso = String(a.fields.Isolation ?? '').trim();
      if (iso && !ISOLATION.includes(iso)) out.push(`${a.id}: Isolation "${iso}" is not one of ${ISOLATION.join(', ')}`);
      if (iso === 'by independent-review' && !(a.steps ?? []).some(s => s.type === 'review')) out.push(`${a.id}: has Isolation but no review step to isolate`); }
    for (const f of ['Context', 'Profile']) { const v = String(a.fields[f] ?? '').trim(), cont = parseContingent(v);
      if (!v) out.push(`${a.id}: no ${f}`);
      else if (cont) { const ids = cont.ids ?? [cont.id], named = ids.map(id => `\`${id}\``).join(' or '), es = ids.map(id => entryOf(id, cont.entry));
        ids.forEach((id, i) => { if (!es[i]) out.push(`${a.id}: ${f} reads \`${id}\` › ${cont.entry}, which is not an entry in the catalogue`);
          else if (!(es[i].properties ?? []).includes(cont.property)) out.push(`${a.id}: ${f} reads property ${cont.property} of \`${id}\` › ${cont.entry}, which that entry does not declare`); });
        if (es.every(Boolean) && !ids.some(id => writersOf(doc, id, cont.entry).some(w => upstream(a.id).has(w.action)))) out.push(`${a.id}: ${f} reads ${named} › ${cont.entry}, which no action before it writes`);
        // A property that declares values is mapped value by value: each once, and no other.
        const declared = es.map(e => e?.propValues?.find(x => x.name === cont.property)?.values ?? []).find(v => v.length);
        if (declared) { const keys = cont.map.map(([k]) => k);
          for (const v of declared) { const n = keys.filter(k => k === v).length; if (n !== 1) out.push(`${a.id}: ${f} maps ${cont.property} value "${v}" ${n} times; each declared value is mapped exactly once`); }
          for (const k of keys) if (!declared.includes(k)) out.push(`${a.id}: ${f} maps "${k}", which is not a declared value of ${cont.property} (${declared.join(' | ')})`); }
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
  for (const r of doc.rules) if (!String(r.fields.Summary ?? '').trim()) out.push(`${r.id}: Summary is empty; every rule carries a Summary (schema §8)`);
  // Invariant 18: a fetched rule is named in a call of `osgk rule` by text that reaches a session, and such a call names only rules and topics.
  { const applies = r => String(r.fields.Applies).trim(), texts = [...doc.actions.flatMap(a => (a.steps ?? []).map(s => ({where: `${a.id}: step \`${s.label}\``, text: s.text}))),
      ...doc.rules.filter(r => ['always', 'pasted'].includes(applies(r))).map(r => ({where: `rule ${r.id}`, text: r.fields.Statement})), ...(doc.topics ?? []).filter(t => !HIDDEN_TOPICS.includes(t.id)).map(t => ({where: `topic ${t.id}`, text: t.fields.Statement}))];
    const named = new Set(texts.flatMap(t => ruleCalls(t.text)));
    for (const r of doc.rules) if (applies(r) === 'fetched' && !named.has(r.id)) out.push(`${r.id}: Applies is fetched, but no step, no always or pasted rule and no topic of the static text names it in a call of \`osgk rule\` (schema invariant 18)`);
    for (const t of [...texts, ...doc.rules.filter(r => applies(r) === 'fetched').map(r => ({where: `rule ${r.id}`, text: r.fields.Statement}))]) for (const id of ruleCalls(t.text)) if (!doc.rules.some(r => r.id === id) && !(doc.topics ?? []).some(x => x.id === id)) out.push(`${t.where} names \`${id}\` in a call of \`osgk rule\`, which is no rule and no topic of the catalogue (schema invariant 18)`); }
  // Invariant 19: a step names each fact of its Ref in its own text, and a Definition is at most 300 bytes.
  { const useOf = f => String(f.fields.Use).trim(), by = f => String(f.fields['Observed by'] ?? '').trim().replace(/^`|`$/g, '');
    for (const f of doc.facts) { const n = Buffer.byteLength(String(f.fields.Definition ?? '').trim()); if (n > FACT_DEFINITION_LIMIT) out.push(`fact ${f.id}: the Definition is ${n} bytes, over ${FACT_DEFINITION_LIMIT} (schema invariant 19)`); }
    for (const a of doc.actions) {
      for (const s of a.steps ?? []) for (const id of s.ref?.facts ?? []) { const f = doc.facts.find(c => c.id === id); if (!f) continue;
        const cmd = doc.commands.some(c => c.id === by(f)) ? by(f) : null, byId = String(s.text).includes('`' + id + '`');
        const ok = useOf(f) === 'always' || !cmd ? byId : new RegExp(`osgk ${cmd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(s.text);
        if (!ok) out.push(`${a.id}: step \`${s.label}\` lists the fact \`${id}\` in Ref and does not name it in its text: ${useOf(f) === 'always' || !cmd ? 'write its id in backticks' : `give the call \`osgk ${cmd}\``} (schema invariant 19)`); } } }
  // A `linked` rule is delivered by one command (S §8b, design D5).
  const linked = doc.rules.filter(r => String(r.fields.Applies).trim() === 'linked');
  const delivers = deliveredBy(doc);
  for (const r of linked) { const by = delivers.get(r.id) ?? [];
    if (by.length !== 1) out.push(`${r.id}: Applies is linked, so exactly one command delivers it (a paragraph "**Delivers.**" naming it); ${by.length ? 'found ' + by.map(x => '`' + x + '`').join(', ') : 'found none'}`);
    else if (!paragraphs(r.fields.Statement).some(p => /^\*\*What carries it\.\*\*/.test(p) && p.includes('`' + by[0] + '`'))) out.push(`${r.id}: its Statement has no "**What carries it.**" paragraph naming command \`${by[0]}\``); }
  for (const [id, by] of delivers) if (!linked.some(r => r.id === id)) out.push(`${by.map(x => '`' + x + '`').join(', ')}: a "**Delivers.**" paragraph names \`${id}\`, which is not a linked rule`);
  return out;
}
// Paragraphs of a text are separated by a blank line.
export const paragraphs = t => String(t ?? '').split(/\n[ \t]*\n/).map(p => p.trim()).filter(Boolean);
// The derived view of D5: rule id -> the commands whose Definition has a "**Delivers.**" paragraph naming that rule's id in backticks.
export const deliveredBy = doc => { const m = new Map();
  for (const c of doc.commands) for (const p of paragraphs(c.fields.Definition)) if (p.startsWith('**Delivers.**'))
    for (const [, id] of p.matchAll(/`([^`]+)`/g)) if (doc.rules.some(r => r.id === id)) m.set(id, [...new Set([...(m.get(id) ?? []), c.id])]);
  return m; };
// The minimal kit keeps the framework as files. `assemble` reads them and builds the one document `parse` reads:
//   preamble/<id>.md   a topic: `## id · Title`, then its text
//   cards/<id>.md      an action, in the schema's format
//   rules/<id>.md      `# Title`, a line `Applies: always|pasted`, a line `Summary: …`, then the rule's text
//   records/README.md  the table of records: id, kind and entry kinds
//   config/model-roles.yaml  the roles and the workflows each covers, which are the profiles
const escBody = t => t.split('\n').map(l => l.replace(/^(#)/, '\\$1')).join('\n').trim();
export function ruleSection({id, text}) {
  const lines = text.split('\n'), title = (lines.find(l => /^# /.test(l)) ?? `# ${id}`).slice(2).trim();
  const head = k => { const i = lines.findIndex(l => new RegExp(`^${k}:\\s*`).test(l)); if (i < 0) return ['', -1];
    let j = i + 1; while (j < lines.length && lines[j].trim() && !/^[A-Z][a-z]+:\s/.test(lines[j]) && !/^#/.test(lines[j])) j++;
    return [lines.slice(i, j).join(' ').replace(new RegExp(`^${k}:\\s*`), '').trim(), j]; };
  const [applies, a] = head('Applies'), [summary, b] = head('Summary');
  const body = lines.slice(Math.max(a, b, lines.findIndex(l => /^# /.test(l)) + 1)).join('\n');
  return `## ${id} · ${title}\n\n**Status:**\ndraft\n\n**Applies:**\n${applies}\n\n**Summary:**\n${summary}\n\n**Statement:**\n${escBody(body)}\n`;
}
export function recordSections(readme) {
  const recs = new Map();
  for (const l of readme.split('\n')) { const c = l.split('|').map(x => x.trim()); if (c.length < 6 || !/^`[a-z-]+`/.test(c[1])) continue;
    const id = c[1].match(/^`([a-z-]+)`/)[1], r = recs.get(id) ?? {category: /artifact/.test(c[2]) ? 'artifact' : 'record', entries: []};
    for (const e of c[4].split(',').map(x => x.trim().split(/\s/)[0]).filter(Boolean)) if (!r.entries.includes(e)) r.entries.push(e);
    recs.set(id, r); }
  return [...recs].map(([id, r]) => `## ${id} · ${id}\n\n**Category:**\n${r.category}\n\n**Status:**\ndraft\n\n**Definition:**\nSee records/README.md.\n\n**Entries:**\n${r.entries.map(e => `- **${e}**\n  - Write: ${r.category === 'artifact' ? 'rewrite' : 'append'}\n  - Template: \`records/${id}.md\``).join('\n')}\n`);
}
export function profileSections(yamlText) {
  const names = new Set(); let inRoles = false, inFlows = false;
  for (const l of yamlText.split('\n')) { if (/^roles:/.test(l)) { inRoles = true; continue; } if (!inRoles || /^\s*#/.test(l)) continue;
    const r = l.match(/^ {2}([a-z][a-z0-9-]*):\s*$/); if (r) { names.add(r[1]); inFlows = false; continue; }
    if (/^ {4}workflows:/.test(l)) { inFlows = true; continue; } const w = l.match(/^ {6}- ([a-z0-9-]+)/); if (inFlows && w) names.add(w[1]); else if (/^ {4}\S/.test(l)) inFlows = false; }
  return [...names].map(n => `## ${n} · ${n}\n\n**Status:**\ndraft\n\n**Model:**\nFrom config/model-roles.yaml.\n\n**Definition:**\nThe ${n} profile.\n`);
}
export function gateSections(gatesConfig, revisionLabel = 'governing-kit', descriptor) {
  if (!gatesConfig?.gates) return [];
  const ps = gatesConfig.protectedSurfaces ?? {}, th = gatesConfig.thresholds ?? {}, rt = gatesConfig.ratchet ?? {};
  const budget = descriptor.researchReadBudget;
  const flow = descriptor.gates.map(g => `Gate ${g.gate}: ${g.name}`).join(' → ');
  const rows = descriptor.gates.map(g => {
    const requirements = [g.requiredSections?.length && `sections: ${g.requiredSections.join(', ')}`, g.requiredRecords?.length && `records: ${g.requiredRecords.join(', ')}`].filter(Boolean).join('; ');
    const details = {
      1: [`Inline when planned reading is known and at most ${budget.maxLines} lines, the lower of risk and openness is at most ${th.research.inlineMaxMinRiskOpenness}, and there is no unknown surface, broad sweep or external source`, 'Inline or worker', 'Otherwise send research to a worker'],
      3: ['Review may be skipped only when all ratings are low and the surface is unprotected; otherwise a plan review is required', 'Skip or review', 'Missing required review stops progress'],
      4: [requirements + '; protected surfaces also require a plan review and owner approval', 'Pass or fail', 'Missing approval or policy digest stops progress'],
      5: [`In-context needs <${th.execution.loopMinTasks} pending tasks, verify = ${th.execution.inContextVerify}${th.execution.inContextRequireUnprotected ? ', an unprotected surface' : ''}, risk != high, and a fresh warm-context \`Where: here: <boundary>\`; other <${th.execution.loopMinTasks} pending tasks run on worker (<= ${th.execution.workerMaxTasks}); loop starts at ${th.execution.loopMinTasks} pending tasks`, 'In-context, worker or loop', 'Route execution to the selected mode; ratchets can keep a higher mode'],
      6: ['Required sections and passing scenario proofs; without scenarios, passing task proofs and project check; with scenarios, a supplied project check must not fail. Stale policy, waivers, limit raises and excluded edits can stop verification', 'Pass or fail', 'Failure stops progress; review isolation depends on risk and execution'],
      7: [`Auto-merge needs risk at most ${g.autoMergeRequires?.risk} and reach at most ${g.autoMergeRequires?.reach}${g.autoMergeRequires?.requireAllPriorGatesPass ? ', all prior gates passed' : ''}${g.autoMergeRequires?.requireNoProtectedSurface ? ', an unprotected surface' : ''}, and no vetoes`, 'Auto-merge or owner acceptance', 'Otherwise owner acceptance is required; failed prior gates still stop progress'],
    };
    const [criteria, decision, consequence] = details[g.gate] ?? [requirements || 'Review the applicable evidence', 'Pass or fail', 'Pass continues; missing requirements stop progress'];
    return `| Gate ${g.gate}: ${g.name} | ${criteria} | ${decision} | ${consequence} |`;
  });
  const overview = ['### Gate flow', '', flow, '', '### Decision overview', '', '| Gate | Criteria and logic | Decision | Consequences |', '| --- | --- | --- | --- |', ...rows].join('\n');
  const policyBlock = [
    `## policy · Gate policy`,
    '',
    `**Policy source:**`,
    revisionLabel,
    '',
    `**Rules:**`,
    `- Protected prefixes: ${(ps.prefixes ?? []).join(', ') || 'none'} (capability deltas protected: ${ps.capabilityDeltasAlwaysProtected ? 'yes' : 'no'})`,
    `- Research inline: at most ${budget.maxLines} lines (${budget.from}); tools: ${budget.tools.join(', ')}; min(risk, openness) <= ${th.research?.inlineMaxMinRiskOpenness ?? '?'}`,
    `- Execution: in-context <${th.execution?.loopMinTasks ?? '?'} pending tasks, verify=${th.execution?.inContextVerify ?? '?'}, unprotected=${th.execution?.inContextRequireUnprotected ? 'yes' : 'no'}, risk!=high, fresh warm-context \`Where: here: <boundary>\`; worker <=${th.execution?.workerMaxTasks ?? '?'} pending tasks; loop >=${th.execution?.loopMinTasks ?? '?'} pending tasks`,
    `- Diff isolation: in-context <=${th.diffIsolation?.inContextMaxLines ?? '?'} lines / <=${th.diffIsolation?.inContextMaxFiles ?? '?'} files / <=${th.diffIsolation?.inContextMaxHunks ?? '?'} hunks; worker <=${th.diffIsolation?.workerMaxLines ?? '?'} lines / <=${th.diffIsolation?.workerMaxFiles ?? '?'} files / <=${th.diffIsolation?.workerMaxHunks ?? '?'} hunks; mixed authorship isolated: ${th.diffIsolation?.isolateOnMixedAuthorship ? 'yes' : 'no'}; middle-risk isolated: ${th.diffIsolation?.isolateOnMiddleRiskInContext ? 'yes' : 'no'}; non-low warm anchor isolated: ${th.diffIsolation?.isolateOnNonLowWarmAnchor ? 'yes' : 'no'}`,
    `- Ratchet: monotonic=${rt.monotonic ? 'yes' : 'no'}, shrink_does_not_downgrade=${rt.shrinkDoesNotDowngrade ? 'yes' : 'no'}`,
    '',
  ].join('\n');
  const perGate = Object.entries(gatesConfig.gates).sort((a, b) => Number(a[0]) - Number(b[0])).map(([n, g]) => {
    const out = [`## gate-${n} · Gate ${n}: ${g.name}`, ''];
    if (g.modes?.length) out.push('**Modes:**', g.modes.join(', '), '');
    if (g.requiredSections?.length) out.push('**Required sections:**', g.requiredSections.join(', '), '');
    if (g.requiredRecords?.length) out.push('**Required records:**', g.requiredRecords.join(', '), '');
    if (g.autoMergeRequires) {
      const am = g.autoMergeRequires;
      out.push('**Rules:**', `auto-merge requires risk=${am.risk}, reach=${am.reach}, all_prior_gates_pass=${am.requireAllPriorGatesPass}, no_protected_surface=${am.requireNoProtectedSurface}`, '');
    }
    return out.join('\n');
  });
  return [policyBlock, overview, ...perGate];
}
