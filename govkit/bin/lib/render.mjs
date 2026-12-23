// Renders one action's concise markdown card, record templates, rules, standards, and the static AGENTS.md block.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const appliesOf = r => String(r.fields.Applies).trim();

// The template of one entry of a record: the first fenced block after `## Entry kind: <entry>`, else `## <entry>`.
export function templateOf(kitRoot, recordId, entryName) {
  const file = join(kitRoot, 'records', `${recordId === 'plan' ? 'change' : recordId}.md`);
  const missing = new Error(`template for ${recordId} › ${entryName} not found in records/${recordId}.md`);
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

export const BLOCK_NOTICE = '> Managed by govkit. This section is replaced on every update; put the project\'s own rules outside it.';
export const renderStatic = doc => BLOCK_NOTICE + '\n\n' + [...doc.topics, ...doc.rules.filter(r => appliesOf(r) === 'always')].map(x => `## ${x.title}\n\n${x.fields.Statement}\n\n`).join('').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';

export const standardNames = kitRoot => existsSync(join(kitRoot, 'standards')) ? readdirSync(join(kitRoot, 'standards')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort() : [];
export const standardText = (kitRoot, id) => readFileSync(join(kitRoot, 'standards', `${id}.md`), 'utf8').trim() + '\n';
export const ruleText = r => `## Rule \`${r.id}\` · ${r.title}\n\n${r.fields.Statement}\n`;
const firstSentence = text => { const t = String(text ?? '').replace(/\s+/g, ' ').trim(); return /^.*?[.!?](?=\s|$)/.exec(t)?.[0] ?? t; };
const standardLine = (kitRoot, id) => firstSentence(standardText(kitRoot, id).split(/\n\s*\n/).slice(1).find(p => !/^(#|<!--)/.test(p.trim())) ?? '');

// The planning card's view: `intent` (phase 1) or `expanded` (phase 2).
const planningViewOf = (opts = {}) => {
  const view = opts.view ?? (String(opts.phase ?? '') === '1' ? 'intent' : String(opts.phase ?? '') === '2' ? 'expanded' : '');
  if (!['intent', 'expanded'].includes(view)) throw new Error('planning view must be intent or expanded');
  return view;
};

export function renderCard(doc, actionId, kitRoot, options = {}) {
  const view = actionId === 'planning' && (options.planning || options.view) ? planningViewOf({...options.planning, ...(options.view ? {view: options.view} : {})}) : null;
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const standards = options.standards ?? [];
  for (const id of standards) if (!existsSync(join(kitRoot, 'standards', `${id}.md`))) throw new Error(`no standard ${id} (standards/${id}.md)`);
  const isIntentStage = actionId === 'planning' && (view === 'intent' || options.stage === 'intent');
  const cardFile = join(kitRoot, 'cards', `${isIntentStage ? 'intent' : actionId}.md`);
  if (!existsSync(cardFile)) throw new Error(`no card file ${cardFile}`);
  const parts = ['<!-- slot: inputs -->', '', readFileSync(cardFile, 'utf8').trimEnd()];
  if (standards.length) {
    parts.push('', '# Standards', '', ...standards.map(id => `- \`${id}\` · ${standardLine(kitRoot, id)} · \`govkit standard ${id}\``));
  }
  return parts.join('\n') + '\n';
}
