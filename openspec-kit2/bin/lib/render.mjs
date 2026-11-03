// Renders one action of framework.md as the Markdown card an agent works from (design D5). Reads only: no state, no files
// beyond the templates it is given. Every line of text comes from framework.md or a template; the card adds headings, the two
// kinds of slot (`<!-- slot: run block -->`, `<!-- slot: fact <id> -->`) and nothing else. Profile, Context, Notes and Kit
// source are never rendered.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {stepLines, recordLine, routeLines, rulesOf, factsOf, helpersOf, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';

const HIDDEN_TOPICS = ['how-to-work', 'how-to-read-a-step'];   // the first is its own section; the second is not on a card
const LISTED_HIDDEN = [...HIDDEN_TOPICS, 'open-items'];       // not in the always-on list; open-items has its slot and Summary under How to work this action, and its Statement under Rules in full
const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body, f]; };
// A template as the agent sees it: the file without its comment lines (H6).
const templateBody = file => readFileSync(file, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/^\s*\n/, '').replace(/^(?:[ \t]*\n)+/, '').trimEnd();

// A rule with no Intent line is summarized by its Statement's first sentence.
const firstSentence = t => String(t).trim().split(/(?<=\.)\s/)[0];

// Catalogue rule ids that a rendered template's text names as a whole token (D5, owner decision 6). Comments are already gone.
export const namedRules = (doc, text) => doc.rules.map(r => r.id).filter(id => new RegExp(`(?<![\\w.-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-]|\\.\\w)`).test(text));

export function actionData(doc, actionId) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  return {action: a, records: a.records ?? [], routes: a.routes ?? [], facts: factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(Boolean), rules: rulesOf(a).map(id => doc.rules.find(r => r.id === id)).filter(Boolean)};
}

export function renderCard(doc, actionId, templatesDir) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const topic = id => doc.topics.find(t => t.id === id);
  const onTopics = doc.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)), onRules = doc.rules.filter(r => String(r.fields.Applies).trim() === 'always');
  const out = ['<!-- slot: run block -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', a.fields.Purpose, ''];

  const how = topic('how-to-work');
  const open = topic('open-items');
  if (how) out.push('# How to work this action', '', how.fields.Statement, '');
  if (open) out.push('## Open items', '', '<!-- slot: open items -->', '', open.fields.Summary, '', '(full rule: `open-items`, under Rules in full)', '');

  out.push('# Always-on rules', '', 'Each rule is given in full under Rules in full below.', '', ...onTopics.filter(t => t.id !== 'open-items').map(t => `- **${t.title}** (\`${t.id}\`): ${t.fields.Summary}`), ...onRules.map(r => `- **${r.title}** (\`${r.id}\`): ${r.fields.Intent || firstSentence(r.fields.Statement)}`), '');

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

  const facts = factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(Boolean), shown = new Set();
  out.push('# Facts', '');
  for (const f of facts) {
    out.push(`## \`${f.id}\` · ${f.title}`, '', `**Definition:** ${f.fields.Definition}`, '', `**Use:** ${f.fields.Use}`, '');
    const cmd = doc.commands.find(c => c.id === String(f.fields['Observed by']).trim());
    if (cmd) { out.push(`**Helper \`${cmd.id}\`:** ${cmd.fields.Definition}`, ''); shown.add(cmd.id); }
    out.push(`<!-- slot: fact ${f.id} -->`, '');
  }
  for (const id of helpersOf(a)) { const c = doc.commands.find(x => x.id === id); if (c && !shown.has(id)) out.push(`## Helper \`${c.id}\` · ${c.title}`, '', c.fields.Definition, ''); }

  const ids = [...onTopics.map(t => t.id), ...onRules.map(r => r.id), ...rulesOf(a), ...namedRules(doc, shownText.join('\n'))];
  out.push('# Rules in full', '');
  for (const id of [...new Set(ids)]) { const t = topic(id), r = doc.rules.find(x => x.id === id), x = t ?? r; if (!x) continue;
    out.push(`## Rule \`${id}\` · ${x.title}`, '', t ? t.fields.Statement : r.fields.Statement, ''); }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
