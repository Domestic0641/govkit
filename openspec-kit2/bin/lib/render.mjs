// Renders one action of framework.md as the Markdown card an agent works from (design D5). Reads only: no state, no files
// beyond the templates it is given. Every line of text comes from framework.md or a template; the card adds headings, the
// slots (`<!-- slot: run block -->`, `<!-- slot: open items -->`, `<!-- slot: fact <id> -->`) and the few sentences of S §8b that
// this file owns (the always-on lead-in, the open-items pointer, the lines for linked and earlier-given rules). Profile, Context, Notes and Kit
// source are never rendered.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {stepLines, recordLine, routeLines, rulesOf, factsOf, helpersOf, paragraphs, deliveredBy, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';

const HIDDEN_TOPICS = ['how-to-work', 'how-to-read-a-step'];   // the first is its own section; the second is not on a card
const LISTED_HIDDEN = [...HIDDEN_TOPICS, 'open-items'];       // not in the always-on list; open-items has its slot and Summary under How to work this action; its Statement is in the instruction file
const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body, f]; };
// A template as the agent sees it: the file without its comment lines (H6).
const templateBody = file => readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\n/, '').replace(/^(?:[ \t]*\n)+/, '').trimEnd();

// Catalogue rule ids that a rendered template's text names as a whole token (D5, owner decision 6). Comments are already gone.
export const namedRules = (doc, text) => doc.rules.map(r => r.id).filter(id => new RegExp(`(?<![\\w.-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-]|\\.\\w)`).test(text));

export function actionData(doc, actionId) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  return {action: a, records: a.records ?? [], routes: a.routes ?? [], facts: factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(Boolean), rules: rulesOf(a).map(id => doc.rules.find(r => r.id === id)).filter(Boolean)};
}

// The command rule (design D1). A command is not built when its first paragraph starts with `**Not built yet.**`.
// Built: the first paragraph. Not built: the whole Definition, or with asBuilt the paragraph after the mark (the mark's own when there is none).
const NOT_BUILT = /^\*\*Not built yet\.\*\*/;
export const commandText = (c, asBuilt) => { const ps = paragraphs(c.fields.Definition);
  if (!ps.length) return '';
  if (!NOT_BUILT.test(ps[0])) return ps[0];
  return asBuilt ? (ps[1] ?? ps[0]) : String(c.fields.Definition).trim(); };

// The seventeen static items (S §8b): the preamble topics that are on a card, and the rules with Applies: always.
export const staticItems = doc => [...doc.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)), ...doc.rules.filter(r => String(r.fields.Applies).trim() === 'always')];

// The static rule text (design D2): the seventeen static items in order, the six topics in F's order then the eleven always-on rules in
// catalogue order. Each is a rule heading, a blank line and the Statement; nothing else.
export const renderStatic = doc => staticItems(doc).map(x => `## Rule \`${x.id}\` · ${x.title}\n\n${x.fields.Statement}\n\n`).join('');

// W3 design D4: the sentence that stands in for the rule text under mode `by-name`.
export const BY_NAME_SENTENCE = 'The full text of these rules is not on this card. Before a step that cites a rule, print it with `./osgk rule <id>` (several ids may be given at once), unless this session already has its full text.';

// options: given (ids of rules the session was given in full and still holds), full (ignore given), asBuilt (show every command as built),
// mode (W3 design D1: `by-name` prints no rule Statement, only a line for each rule the card cites; any other value is as built).
export function renderCard(doc, actionId, templatesDir, options = {}) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const asBuilt = !!options.asBuilt, appliesOf = r => String(r.fields.Applies).trim();
  const given = new Set(options.full ? [] : options.given ?? []);
  for (const id of given) if (!doc.rules.some(r => r.id === id)) throw new Error(`--given: no rule ${id}`);
  const topic = id => doc.topics.find(t => t.id === id);
  const onTopics = doc.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)), onRules = doc.rules.filter(r => String(r.fields.Applies).trim() === 'always');
  const out = ['<!-- slot: run block -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', a.fields.Purpose, ''];

  const how = topic('how-to-work');
  const open = topic('open-items');
  if (how) out.push('# How to work this action', '', how.fields.Statement, '');
  if (open) out.push('## Open items', '', '<!-- slot: open items -->', '', open.fields.Summary, '', '(full rule: `open-items`, in the session\'s instruction file)', '');

  out.push('# Always-on rules', '', 'Each of these is given in full in the session\'s instruction file, which was loaded when the session started.', '', ...onTopics.filter(t => t.id !== 'open-items').map(t => `- **${t.title}** (\`${t.id}\`): ${t.fields.Summary}`), ...onRules.map(r => `- **${r.title}** (\`${r.id}\`): ${r.fields.Summary}`), '');

  out.push('# Procedure', '', ...(a.steps ?? []).flatMap((s, i) => stepLines(s, i)), '');

  out.push('# Records and templates', '', ...(a.records ?? []).map(recordLine), '');
  const shownText = [];
  for (const r of a.records ?? []) {
    const e = doc.information.find(i => i.id === r.id)?.entries?.find(x => x.name === r.entry), t = String(e?.template ?? '').trim();
    if (!t) continue;
    out.push(`## Template: \`${r.id}\` › ${r.entry}`, '');
    if (t.startsWith('templates/')) { const file = join(templatesDir, t.replace(/^templates\//, '')); if (!existsSync(file)) throw new Error(`${a.id}: template ${t} not found at ${file}`); const body = templateBody(file); shownText.push(body); out.push(...fence(body), ''); }
    else out.push(`Template: \`${t}\``, '');
  }

  out.push('# Routes', '', ...a.routes.flatMap(routeLines));
  if (!a.routes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
  if (!a.routes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  out.push('');
  const shown = new Set(), cmdById = id => doc.commands.find(c => c.id === id);
  for (const r of a.routes) { const c = r.command && cmdById(r.command); if (c && !shown.has(c.id)) { shown.add(c.id); out.push(`## Command \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }

  const facts = factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(Boolean);
  out.push('# Facts', '');
  for (const f of facts) {
    out.push(`## \`${f.id}\` · ${f.title}`, '', `**Definition:** ${f.fields.Definition}`, '', `**Use:** ${f.fields.Use}`, '');
    const cmd = doc.commands.find(c => c.id === String(f.fields['Observed by']).trim());
    if (cmd) { out.push(`**Helper \`${cmd.id}\`:** ${commandText(cmd, asBuilt)}`, ''); shown.add(cmd.id); }
    out.push(`<!-- slot: fact ${f.id} -->`, '');
  }
  for (const id of helpersOf(a)) { const c = doc.commands.find(x => x.id === id); if (c && !shown.has(id)) { shown.add(id); out.push(`## Helper \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }

  const staticIds = new Set(staticItems(doc).map(x => x.id)), ids = [...new Set([...rulesOf(a), ...namedRules(doc, shownText.join('\n'))])].filter(id => !staticIds.has(id));
  const delivered = deliveredBy(doc), linkedLines = [], givenLines = [], byName = options.mode === 'by-name', citedLines = [];
  out.push(byName ? '# Rules this card cites' : '# Rules in full', '');
  for (const id of ids) { const r = doc.rules.find(x => x.id === id); if (!r) continue;
    if (appliesOf(r) === 'linked') linkedLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary} Delivered by command \`${(delivered.get(id) ?? ['?'])[0]}\`.`);
    else if (given.has(id)) givenLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`);
    else if (byName) citedLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`);
    else out.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); }
  if (byName) out.push(BY_NAME_SENTENCE, '', ...citedLines, '');
  if (linkedLines.length) out.push('## Rules delivered by a command', '', ...linkedLines, '');
  if (givenLines.length) out.push('## Rules given in full earlier in this session', '', 'This session was given these rules in full earlier. If you no longer have a rule\'s full text, for example after the conversation was compacted, print it with `osgk rule <id>` before the step that cites it.', '', ...givenLines, '');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
