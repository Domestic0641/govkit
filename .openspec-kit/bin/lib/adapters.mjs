// The two adapter documents (docs/cutover-adapter.md, docs/harness-adapters.md), read where they are (design D6). A document is its
// title, its introduction and its sections; the references to framework.md in it are checked so a renamed or removed rule, command or
// action does not leave them stale. Reads only. Node built-ins only.
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';

export const ADAPTER_DOCS = ['cutover-adapter.md', 'harness-adapters.md'];
const EXT = new Set(['md', 'mjs', 'js', 'json', 'yaml']);

// Section heading: `## <id> · <Title>` (the id is the text before the first " · ") or `## <Title>` (the id is the title).
export function parseAdapter(text) {
  const t = String(text).replace(/\r\n/g, '\n'), at = t.search(/^## /m), head = at < 0 ? t : t.slice(0, at), m = head.match(/^# (.*)\n?/);
  if (!m) throw new Error('the document has no "# " title line');
  const sections = [];
  if (at >= 0) for (const chunk of t.slice(at).split(/^(?=## )/m)) { const nl = chunk.indexOf('\n'), line = (nl < 0 ? chunk : chunk.slice(0, nl)).slice(3), body = nl < 0 ? '' : chunk.slice(nl + 1), dot = line.indexOf(' · ');
    sections.push(dot >= 0 ? {id: line.slice(0, dot), title: line.slice(dot + 3), body} : {id: line, title: line, body}); }
  return {title: m[1], introduction: head.slice(m[0].length), sections};
}
export const serializeAdapter = d => `# ${d.title}\n${d.introduction}` + d.sections.map(s => `## ${s.id === s.title ? s.title : s.id + ' · ' + s.title}\n${s.body}`).join('');

// Every reference to framework.md in a document: [{kind, name, section}], kind 'id' (a dotted id) or rule | helper | command | preamble.
export function referencesIn(d) {
  const refs = [];
  for (const s of [{id: '(introduction)', body: d.introduction}, ...d.sections]) { const text = s.body;
    // A name after its kind word; a plural covers the names joined by a comma or "and".
    for (const m of text.matchAll(/(?<!RPC )\b(rule|helper|command|preamble)(s?)\s+((?:`[^`\n]+`)(?:(?:,\s*|,?\s+and\s+)`[^`\n]+`)*)/g)) {
      const names = [...m[3].matchAll(/`([^`\n]+)`/g)];
      for (const n of (m[2] ? names : names.slice(0, 1))) { refs.push({kind: m[1], name: n[1], section: s.id}); } }
    for (const m of text.matchAll(/`([a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+)`/g)) { const last = m[1].split('.').pop();
      if (!EXT.has(last)) refs.push({kind: 'id', name: m[1], section: s.id}); } }
  return refs;
}

// The reference's resolution against the parse of framework.md; true when it resolves.
export function resolves(doc, ref) {
  const has = (list, n) => list.some(x => x.id === n);
  switch (ref.kind) {
    case 'rule': return has(doc.rules, ref.name);
    case 'helper': case 'command': return has(doc.commands, ref.name);
    case 'preamble': return has(doc.topics, ref.name);
    default: { const named = new Set([...String(doc.preamble ?? '').matchAll(/`([^`\n]+)`/g)].map(m => m[1]));
      return has(doc.actions, ref.name) || has(doc.rules, ref.name) || has(doc.facts, ref.name) || has(doc.commands, ref.name) || has(doc.topics, ref.name) || named.has(ref.name); } }
}

// Problems for both documents found beside the framework file under docs/; also the count of references found in each.
export function adapterProblems(doc, frameworkPath, text = {}) {
  const out = [], counts = {};
  for (const name of ADAPTER_DOCS) { const file = join(dirname(frameworkPath), 'docs', name), raw = text[name] ?? (existsSync(file) ? readFileSync(file, 'utf8') : null);
    if (raw == null) { out.push(`docs/${name} is not beside the framework file`); continue; }
    let d; try { d = parseAdapter(raw); } catch (e) { out.push(`docs/${name}: ${e.message}`); continue; }
    const lf = raw.replace(/\r\n/g, '\n');
    if (serializeAdapter(d) !== lf) out.push(`docs/${name}: serializing the parse does not give back the document's text`);
    if (JSON.stringify(parseAdapter(serializeAdapter(d))) !== JSON.stringify(d)) out.push(`docs/${name}: reparsing the serialized text gives a different parse`);
    const refs = referencesIn(d); counts[name] = refs.length;
    for (const r of refs) if (!resolves(doc, r)) out.push(`docs/${name} ${r.section}: ${r.kind === 'id' ? 'the id' : r.kind} \`${r.name}\` is not ${r.kind === 'id' ? 'an action, rule, fact or command' : 'a ' + (r.kind === 'preamble' ? 'preamble topic' : r.kind === 'rule' ? 'rule' : 'command')} of framework.md`); }
  return {problems: out, counts};
}
