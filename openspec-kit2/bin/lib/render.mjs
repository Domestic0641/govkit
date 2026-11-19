// Renders one action of framework.md as the Markdown card an agent works from (design D5). Reads only: no state, no files
// beyond the templates it is given. Every line of text comes from framework.md or a template; the card adds headings, the
// slots (`<!-- slot: run block -->`, `<!-- slot: open items -->`, `<!-- slot: fact <id> -->`) and the few sentences of S §8b that
// this file owns (the always-on lead-in, the open-items pointer, the lines for linked and earlier-given rules). Profile, Context, Notes and Kit
// source are never rendered.
import {readFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {STEP_TYPES, stepLines, recordLine, routeLines, rulesOf, factsOf, helpersOf, paragraphs, deliveredBy, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';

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

// W3 design D6: the sentence that stands in for the rule text under mode `harness`; the rules arrive as a message from the kit's session extension.
export const HARNESS_SENTENCE = 'The full text of the rules this card cites that this session does not already hold has been added to the session as a separate message from the kit, headed "osgk rules". It is part of this card, not a message from the owner.';
export const RULES_HEADING = 'osgk rules';
// The text of that message: its heading, then each rule in the `## Rule` heading form.
export const rulesMessage = (doc, ids) => RULES_HEADING + '\n\n' + ids.map(id => { const r = doc.rules.find(x => x.id === id); return `## Rule \`${id}\` · ${r.title}\n\n${r.fields.Statement}\n`; }).join('\n');

// A record entry's template section: its lines, and the body as the agent sees it (null for a template named, not a file). null when the entry has none.
function templateSection(doc, a, r, templatesDir) {
  const e = doc.information.find(i => i.id === r.id)?.entries?.find(x => x.name === r.entry), t = String(e?.template ?? '').trim();
  if (!t) return null;
  const head = [`## Template: \`${r.id}\` › ${r.entry}`, ''];
  if (!t.startsWith('templates/')) return {lines: [...head, `Template: \`${t}\``, ''], body: null};
  const file = join(templatesDir, t.replace(/^templates\//, '')); if (!existsSync(file)) throw new Error(`${a.id}: template ${t} not found at ${file}`);
  const body = templateBody(file);
  return {lines: [...head, ...fence(body), ''], body};
}
// A fact's section for a card or a step: its definition and use, the helper that observes it, and its slot.
function factLines(doc, f, asBuilt, shown) {
  const out = [`## \`${f.id}\` · ${f.title}`, '', `**Definition:** ${f.fields.Definition}`, '', `**Use:** ${f.fields.Use}`, ''];
  const cmd = doc.commands.find(c => c.id === String(f.fields['Observed by']).trim());
  if (cmd) { out.push(`**Helper \`${cmd.id}\`:** ${commandText(cmd, asBuilt)}`, ''); shown.add(cmd.id); }
  out.push(`<!-- slot: fact ${f.id} -->`, '');
  return out;
}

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
    const t = templateSection(doc, a, r, templatesDir); if (!t) continue;
    if (t.body !== null) shownText.push(t.body);
    out.push(...t.lines);
  }

  out.push('# Routes', '', ...a.routes.flatMap(routeLines));
  if (!a.routes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
  if (!a.routes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  out.push('');
  const shown = new Set(), cmdById = id => doc.commands.find(c => c.id === id);
  for (const r of a.routes) { const c = r.command && cmdById(r.command); if (c && !shown.has(c.id)) { shown.add(c.id); out.push(`## Command \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }

  const facts = factsOf(a).map(id => doc.facts.find(f => f.id === id)).filter(Boolean);
  out.push('# Facts', '');
  for (const f of facts) out.push(...factLines(doc, f, asBuilt, shown));
  for (const id of helpersOf(a)) { const c = doc.commands.find(x => x.id === id); if (c && !shown.has(id)) { shown.add(id); out.push(`## Helper \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }

  const staticIds = new Set(staticItems(doc).map(x => x.id)), ids = [...new Set([...rulesOf(a), ...namedRules(doc, shownText.join('\n'))])].filter(id => !staticIds.has(id));
  const delivered = deliveredBy(doc), linkedLines = [], givenLines = [], byName = options.mode === 'by-name' || options.mode === 'harness', citedLines = [];
  out.push(byName ? '# Rules this card cites' : '# Rules in full', '');
  for (const id of ids) { const r = doc.rules.find(x => x.id === id); if (!r) continue;
    if (appliesOf(r) === 'linked') linkedLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary} Delivered by command \`${(delivered.get(id) ?? ['?'])[0]}\`.`);
    else if (given.has(id)) givenLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`);
    else if (byName) { citedLines.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary}`); options.cited?.push(id); }
    else out.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); }
  if (byName) out.push(options.mode === 'harness' ? HARNESS_SENTENCE : BY_NAME_SENTENCE, '', ...citedLines, '');
  if (linkedLines.length) out.push('## Rules delivered by a command', '', ...linkedLines, '');
  if (givenLines.length) out.push('## Rules given in full earlier in this session', '', 'This session was given these rules in full earlier. If you no longer have a rule\'s full text, for example after the conversation was compacted, print it with `osgk rule <id>` before the step that cites it.', '', ...givenLines, '');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

// ---- W3 design D5: mode `steps` ----------------------------------------------------------------------------------------------
// The first sentence of a step's text, for the outline's one line for the step.
const firstSentence = text => { const line = String(text ?? '').trim().split('\n')[0]; const m = line.match(/^.*?(?<!\be\.g|\bi\.e)[.?!](?=\s|$)/); return m ? m[0] : line; };

// The outline and the steps of an action as texts, before the start's slots are filled. {outline, steps: [text, …]}.
// options: given (ids of rules the session holds in full), full (ignore given), asBuilt.
// A rule is in full at the first step that cites it (its Ref, or its id in the step's text), a line at a later step or when the
// session held it at the start; with step 1, the rules the card prints that no step cites (a rule only a template names).
export function renderSteps(doc, actionId, templatesDir, options = {}) {
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const asBuilt = !!options.asBuilt, appliesOf = r => String(r.fields.Applies).trim(), steps = a.steps ?? [], N = steps.length;
  const given = new Set(options.full ? [] : options.given ?? []);
  for (const id of given) if (!doc.rules.some(r => r.id === id)) throw new Error(`--given: no rule ${id}`);
  const topic = id => doc.topics.find(t => t.id === id);
  const onTopics = doc.topics.filter(t => !HIDDEN_TOPICS.includes(t.id)), onRules = doc.rules.filter(r => appliesOf(r) === 'always');

  // the outline
  const out = ['<!-- slot: run block -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', a.fields.Purpose, ''];
  const how = topic('how-to-work'), open = topic('open-items');
  if (how) out.push('# How to work this action', '', how.fields.Statement, '');
  if (open) out.push('## Open items', '', '<!-- slot: open items -->', '', open.fields.Summary, '', '(full rule: `open-items`, in the session\'s instruction file)', '');
  out.push('# Always-on rules', '', 'Each of these is given in full in the session\'s instruction file, which was loaded when the session started.', '', ...onTopics.filter(t => t.id !== 'open-items').map(t => `- **${t.title}** (\`${t.id}\`): ${t.fields.Summary}`), ...onRules.map(r => `- **${r.title}** (\`${r.id}\`): ${r.fields.Summary}`), '');
  out.push('# Procedure', '', 'This card is an outline. Each step is fetched when you reach it, with its templates, facts, helpers and rules.', '', ...steps.map((s, i) => `${i + 1}. ${STEP_TYPES.includes(s.type) ? s.type : 'judge'} \`${s.label || 'step-' + (i + 1)}\` · ${firstSentence(s.text)}`), '');
  out.push('# Routes', '', ...a.routes.flatMap(routeLines));
  if (!a.routes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
  if (!a.routes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  out.push('');
  const shownCmd = new Set(), cmdById = id => doc.commands.find(c => c.id === id);
  for (const r of a.routes) { const c = r.command && cmdById(r.command); if (c && !shownCmd.has(c.id)) { shownCmd.add(c.id); out.push(`## Command \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }
  out.push(`Fetch step 1 now: ./osgk ${a.id} --step 1`);
  const outline = out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';

  // which rules each step cites, and the rules no step cites
  const staticIds = new Set(staticItems(doc).map(x => x.id)), known = id => doc.rules.some(r => r.id === id);
  const templateText = [];
  for (const r of a.records ?? []) { const t = templateSection(doc, a, r, templatesDir); if (t?.body != null) templateText.push(t.body); }
  const cardIds = [...new Set([...rulesOf(a), ...namedRules(doc, templateText.join('\n'))])].filter(id => !staticIds.has(id) && known(id));
  const cites = steps.map((s, i) => [...new Set([...(s.ref?.rules ?? []), ...namedRules(doc, stepLines(s, i).join('\n'))])].filter(id => !staticIds.has(id) && known(id)));
  const uncited = cardIds.filter(id => !cites.some(c => c.includes(id)));
  if (N) cites[0] = [...cites[0], ...uncited];
  const unproduced = (a.records ?? []).filter(r => !steps.some(s => (s.produces ?? []).some(p => p.id === r.id && p.entry === r.entry)));

  const delivered = deliveredBy(doc), seen = new Set(), outs = [];
  steps.forEach((s, i) => {
    const o = [`# Step ${i + 1} of ${N} · ${s.label || 'step-' + (i + 1)}`, '', ...stepLines(s, i), ''];
    // the templates of the records the step produces (and, with step 1, those no step produces)
    const recs = [...(s.produces ?? []), ...(i === 0 ? unproduced : [])];
    for (const r of recs) { const t = templateSection(doc, a, r, templatesDir); if (t) o.push(...t.lines); }
    // the facts and helpers it cites
    const shown = new Set();
    const facts = (s.ref?.facts ?? []).map(id => doc.facts.find(f => f.id === id)).filter(Boolean);
    if (facts.length) { o.push('# Facts', ''); for (const f of facts) o.push(...factLines(doc, f, asBuilt, shown)); }
    for (const id of s.ref?.helpers ?? []) { const c = cmdById(id); if (c && !shown.has(id)) { shown.add(id); o.push(`## Helper \`${c.id}\` · ${c.title}`, '', commandText(c, asBuilt), ''); } }
    // the rules it cites
    const full = [], linked = [], earlier = [], heldLines = [];
    for (const id of cites[i]) { const r = doc.rules.find(x => x.id === id), line = `- **${r.title}** (\`${id}\`): ${r.fields.Summary}`;
      if (appliesOf(r) === 'linked') linked.push(`${line} Delivered by command \`${(delivered.get(id) ?? ['?'])[0]}\`.`);
      else if (given.has(id) && !seen.has(id)) { heldLines.push(line); seen.add(id); }
      else if (seen.has(id)) earlier.push(line);
      else { full.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); seen.add(id); } }
    if (full.length) o.push('# Rules in full', '', ...full);
    if (linked.length) o.push('## Rules delivered by a command', '', ...linked, '');
    if (heldLines.length) o.push('## Rules given in full earlier in this session', '', 'This session was given these rules in full earlier. If you no longer have a rule\'s full text, for example after the conversation was compacted, print it with `osgk rule <id>` before the step that cites it.', '', ...heldLines, '');
    if (earlier.length) o.push('## Rules printed in full at an earlier step', '', 'If you no longer have a rule\'s full text, print it with `osgk rule <id>`.', '', ...earlier, '');
    o.push(i < N - 1 ? `Next: ./osgk ${a.id} --step ${i + 2}` : 'This was the last step; the routes are in the outline.');
    outs.push(o.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n');
  });
  return {outline, steps: outs};
}
