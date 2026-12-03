// Renders one action of framework.md as the Markdown card an agent works from (design D5). Reads only: no state, no files
// beyond the templates it is given. Every line of text comes from framework.md or a template; the card adds headings, the
// slots (`<!-- slot: run block -->`, `<!-- slot: open items -->`, `<!-- slot: fact <id> -->`) and the few sentences of S §8b that
// this file owns (the always-on lead-in, the open-items pointer, the lines for linked and earlier-given rules). Profile, Context, Notes and Kit
// source are never rendered.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {stepLines, recordLine, routeLines, rulesOf, factsOf, helpersOf, paragraphs, deliveredBy, BLOCKED_TARGET, FINDINGS_TARGET, HIDDEN_TOPICS} from './framework.mjs';   // HIDDEN_TOPICS: how-to-work is its own section; how-to-read-a-step is not on a card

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

// The one sentence that opens a card's Facts section (S §8b).
export const FACTS_LEAD = 'The start of this action observed these values at the base that the run block names. Each fact says what its value means, then gives the value.';

// options: given (ids of rules the session was given in full and still holds), full (ignore given), asBuilt (show every command as built).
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

  // The trial (trial design D5, item 4): the always-on text is in the session's instruction file; the card names it once and lists nothing.
  out.push('# Always-on rules', '', 'The always-on rules and topics are in the session\'s instruction file, which was loaded when the session started. They apply to every step.', '');

  out.push('# Procedure', '', ...(a.steps ?? []).flatMap((s, i) => stepLines(s, i)), '');

  out.push('# Records and templates', '', ...(a.records ?? []).map(recordLine), '');
  const shownText = [];
  // Templates on a returning action's card (S §2): it has no Records, so the card shows the template of each entry its steps Produce.
  const returning = a.routes.length === 1 && a.routes[0].kind === 'return';
  const produced = returning ? (a.steps ?? []).flatMap(s => s.produces ?? []).filter((x, i, all) => all.findIndex(y => y.id === x.id && y.entry === x.entry) === i) : [];
  for (const r of returning ? produced : a.records ?? []) {
    const e = doc.information.find(i => i.id === r.id)?.entries?.find(x => x.name === r.entry), t = String(e?.template ?? '').trim();
    if (!t) continue;
    out.push(`## Template: \`${r.id}\` › ${r.entry}`, '');
    if (t.startsWith('templates/')) { const file = join(templatesDir, t.replace(/^templates\//, '')); if (!existsSync(file)) throw new Error(`${a.id}: template ${t} not found at ${file}`); const body = templateBody(file); shownText.push(body); out.push(...fence(body), ''); }
    else out.push(`Template: \`${t}\``, '');
  }

  // R2b D2.8: a route that takes --where shows it on its line (action.mjs takes --where on exactly these two routes)
  const WHERE = ['review.planning/plan passed', 'review.dispose/rework'], whereLine = '  - Take it with: `--where here|apart` (here: this session, a simple change; apart: a fresh executor session)';
  out.push('# Routes', '', ...a.routes.flatMap(r => WHERE.includes(`${a.id}/${r.name}`) ? [...routeLines(r).slice(0, 1), whereLine, ...routeLines(r).slice(1)] : routeLines(r)));
  if (!a.routes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
  if (!a.routes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  out.push('');
  const shown = new Set(), cmdById = id => doc.commands.find(c => c.id === id);
  for (const r of a.routes) { const c = r.command && cmdById(r.command); if (c && !shown.has(c.id)) { shown.add(c.id); out.push(`## Command \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }

  // The Facts section (S §8b, "What a card shows of a fact"): only the printed facts, each with its Definition and its slot.
  const facts = factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(f => f && String(f.fields.Use).trim() === 'always');
  if (facts.length) out.push('# Facts', '', FACTS_LEAD, '');
  for (const f of facts) out.push(`## \`${f.id}\` · ${f.title}`, '', String(f.fields.Definition).trim(), '', `<!-- slot: fact ${f.id} -->`, '');
  const helpers = helpersOf(a).map(id => doc.commands.find(x => x.id === id)).filter(c => c && !shown.has(c.id));
  if (helpers.length) out.push('# Helpers', '');
  for (const c of helpers) { if (shown.has(c.id)) continue; shown.add(c.id); out.push(`## Helper \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); }

  const staticIds = new Set(staticItems(doc).map(x => x.id)), ids = [...new Set([...rulesOf(a), ...namedRules(doc, shownText.join('\n'))])].filter(id => !staticIds.has(id));
  const delivered = deliveredBy(doc), linkedLines = [], givenLines = [];
  out.push('# Rules in full', '');
  for (const id of ids) { const r = doc.rules.find(x => x.id === id); if (!r) continue;
    if (appliesOf(r) === 'fetched') continue;   // never on a card, also when a template names it: the agent prints it with `osgk rule` (S §8b)
    if (appliesOf(r) === 'linked') linkedLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary} Delivered by command \`${(delivered.get(id) ?? ['?'])[0]}\`.`);
    else if (given.has(id)) givenLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`);
    else out.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); }
  if (linkedLines.length) out.push('## Rules delivered by a command', '', ...linkedLines, '');
  if (givenLines.length) out.push('## Rules given in full earlier in this session', '', 'This session was given these rules in full earlier. If you no longer have a rule\'s full text, for example after the conversation was compacted, print it with `osgk rule <id>` before the step that cites it.', '', ...givenLines, '');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
