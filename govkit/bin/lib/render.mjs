// Renders one action of the kit as the Markdown card an agent works from, and the static text of a session's instruction file.
// Reads only: the parsed document and the template and standard files under the kit root. Every line of text comes from the kit's files;
// the card adds headings and the input slot.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {stepLines, recordLine, routeLines, rulesOf, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';

const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body, f]; };
const appliesOf = r => String(r.fields.Applies).trim();

// The template of one entry of a record: the first fenced block after `## Entry kind: <entry>`, else the section `## <entry>`.
export function templateOf(kitRoot, recordId, entryName) {
  const file = join(kitRoot, 'records', `${recordId}.md`), missing = new Error(`template for ${recordId} › ${entryName} not found in records/${recordId}.md`);
  if (!existsSync(file)) throw missing;
  const lines = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const kind = lines.findIndex(l => l.trim() === `## Entry kind: ${entryName}`);
  if (kind >= 0) {
    let i = kind + 1;
    while (i < lines.length && !/^\s*(`{3,}|~{3,})/.test(lines[i]) && !/^## /.test(lines[i])) i++;
    const open = lines[i]?.match(/^\s*(`{3,}|~{3,})/);
    if (open) { let j = i + 1; while (j < lines.length && !(lines[j].trim().startsWith(open[1]) && /^\s*[`~]+\s*$/.test(lines[j]))) j++; return lines.slice(i + 1, j).join('\n').trimEnd(); }
  }
  const sec = lines.findIndex(l => /^## /.test(l) && l.slice(3).trim().toLowerCase() === String(entryName).toLowerCase());
  if (sec < 0) throw missing;
  let end = sec + 1; while (end < lines.length && !/^## /.test(lines[end])) end++;
  return lines.slice(sec, end).join('\n').trimEnd();
}

// The static text: each preamble topic, then each rule that applies always; each is `## <title>`, a blank line and the Statement.
export const renderStatic = doc => [...doc.topics, ...doc.rules.filter(r => appliesOf(r) === 'always')].map(x => `## ${x.title}\n\n${x.fields.Statement}\n\n`).join('').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';

// options: given (ids of rules the session already holds), standards (ids of standards to append), only ([{id, entry}]: of the
// templates the card shows, show only these).
export function renderCard(doc, actionId, kitRoot, options = {}) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const given = new Set(options.given ?? []);
  for (const id of given) if (!doc.rules.some(r => r.id === id)) throw new Error(`--given: no rule ${id}`);
  const standards = options.standards ?? [];
  const stdFile = id => join(kitRoot, 'standards', `${id}.md`);
  for (const id of standards) if (!existsSync(stdFile(id))) throw new Error(`no standard ${id} (standards/${id}.md)`);

  const returning = a.routes.length === 1 && a.routes[0].kind === 'return';
  const f = a.fields, out = ['<!-- slot: inputs -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', f.Purpose, '',
    `Runs in: ${f.Context} · profile: ${f.Profile}${f.Isolation ? ` · isolation: ${f.Isolation}` : ''}`, ''];
  out.push('# Procedure', '', ...a.steps.flatMap((s, i) => stepLines(s, i)), '');

  out.push('# Records and templates', '');
  let shown;
  if (returning) {   // no Records: the entries the route's drafts items name (parse keeps them as `› entry: …` in the detail), else the steps' Produces
    const drafted = a.routes[0].info.filter(x => x.mode === 'drafts').map(x => { const m = String(x.detail).match(/^›\s*([^:]+?)\s*(?::|$)/); return m ? {id: x.id, entry: m[1]} : null; }).filter(Boolean);
    shown = (drafted.length ? drafted : a.steps.flatMap(s => s.produces ?? [])).filter((x, i, all) => all.findIndex(y => y.id === x.id && y.entry === x.entry) === i);
  } else { out.push(...a.records.map(recordLine), ''); shown = a.records; }
  if (options.only) shown = shown.filter(r => options.only.some(o => o.id === r.id && o.entry === r.entry));
  for (const r of shown) out.push(`## Template: \`${r.id}\` › ${r.entry}`, '', ...fence(templateOf(kitRoot, r.id, r.entry)), '');

  out.push('# Routes', '', ...a.routes.flatMap(routeLines));
  if (!returning) {
    if (!a.routes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
    if (!a.routes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  }
  out.push('');
  if (f.Notes) out.push('# Notes', '', f.Notes, '');

  const full = [], held = [];
  for (const id of rulesOf(a)) { const r = doc.rules.find(x => x.id === id); if (!r || appliesOf(r) === 'always') continue;
    if (given.has(id)) held.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`); else full.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); }
  if (full.length || held.length) out.push('# Rules', '', ...full);
  if (held.length) out.push('## Rules this session already holds', '', ...held, '');
  if (standards.length) out.push('# Standards', '', ...standards.map(id => readFileSync(stdFile(id), 'utf8').trim() + '\n'));
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
