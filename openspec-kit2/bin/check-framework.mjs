// Checks for framework.md and its tools: the content round trip, line endings, the invariant checker and its failing
// examples, and the card renderer. Writes nothing in the repository (one failing example uses a temporary directory). Needs Node only.
// Usage: node bin/check-framework.mjs [--framework <path>]
import {readFileSync, readdirSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync, cpSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {deepStrictEqual} from 'node:assert';
import {execFileSync, spawnSync} from 'node:child_process';
import {parse, serialize, parseContingent, check, newStep, factsOf, rulesOf, printedFacts, uncitedRules, ruleNamedBy} from './lib/framework.mjs';
import {budgetProblems, readBudget} from './lib/budget.mjs';
import {ADAPTER_DOCS, adapterProblems} from './lib/adapters.mjs';
import {ACTIONS as BUILT_ACTIONS} from './lib/action-admission.mjs';
import {OBSERVED} from './lib/action-start.mjs';
import {run as traceCheck} from '../trace/lib/check.mjs';
import {cases as traceKnownAnswers} from '../trace/lib/known-answers.mjs';
import {renderCard, renderStatic, actionData, namedRules, staticItems, commandText, FACTS_LEAD} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fi = process.argv.indexOf('--framework');
const frameworkPath = fi > 0 ? process.argv[fi + 1] : join(root, 'framework.md');
const text = readFileSync(frameworkPath, 'utf8');

const results = [];
const run = (name, fn) => {
  let problems;
  try { problems = fn() ?? []; } catch (e) { problems = [`threw: ${e.message}`]; }
  results.push({name, problems});
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
};

// Words per heading unit (`#` and `##`), so a lost word is named by the unit it left.
const unitsOf = t => { const units = new Map(); let key = '(start)';
  for (const line of t.split('\n')) { const h = line.match(/^#{1,2} (.+)$/); if (h) key = `${line.startsWith('##') ? '##' : '#'} ${h[1].trim()}`; if (!units.has(key)) units.set(key, []); units.get(key).push(line); }
  return units; };
const wordCounts = lines => { const m = new Map(); for (const w of lines.join(' ').split(/\s+/).filter(Boolean)) m.set(w, (m.get(w) ?? 0) + 1); return m; };

run('round trip keeps every word in every unit', () => {
  const a = unitsOf(text), b = unitsOf(serialize(parse(text))), out = [];
  for (const [key, lines] of a) { const x = wordCounts(lines), y = wordCounts(b.get(key) ?? []), diff = [];
    for (const w of new Set([...x.keys(), ...y.keys()])) if ((x.get(w) ?? 0) !== (y.get(w) ?? 0)) diff.push(w);
    if (diff.length) out.push(`${key}: words differ: ${diff.slice(0, 8).join(' ')}`); }
  for (const key of b.keys()) if (!a.has(key)) out.push(`${key}: unit added by serialize`);
  return out; });

run('reparsing the serialized text gives the same parse', () => {
  try { deepStrictEqual(parse(serialize(parse(text))), parse(text)); return []; } catch (e) { return ['parse(serialize(parse(x))) differs from parse(x)']; } });

run('CR LF text parses like LF text', () => {
  try { deepStrictEqual(parse(text.replace(/\n/g, '\r\n')), parse(text)); return []; } catch (e) { return ['the CR LF copy parses differently']; } });

const clone = x => structuredClone(x);
const doc = parse(text);

run('parser forms: route Command round-trips between Decided by and Information', () => {
  const d = clone(doc), r = d.actions.flatMap(a => a.routes).find(r => r.decided.length && r.info.length); r.command = 'integrate';
  const lines = serialize(d).split('\n'), i = lines.findIndex(l => l === '  - Command: `integrate`'), p = [];
  if (i < 0) return ['serialize dropped the route Command'];
  if (!/^ {4}- `/.test(lines[i - 1])) p.push('Command does not follow the Decided by items');
  if (lines[i + 1] !== '  - Information:') p.push('Information does not follow Command');
  try { deepStrictEqual(parse(lines.join('\n')), d); } catch { p.push('reparse differs'); }
  return p; });

run('parser forms: two-record contingency', () => {
  const one = parseContingent('by `a` › e.p → x: fresh | y: same'), two = parseContingent('by `a` or `b` › e.p → x: fresh | y: same'), p = [];
  if (one?.id !== 'a' || JSON.stringify(one.ids) !== '["a"]') p.push('single form: ids wrong');
  if (two?.id !== 'a' || JSON.stringify(two.ids) !== '["a","b"]' || two.entry !== 'e' || two.property !== 'p' || two.map.length !== 2) p.push('two-record form: not read');
  const sp = parseContingent('by `a` or `b` › review disposition.coverage → x: fresh | y: same');
  if (sp?.entry !== 'review disposition' || sp.property !== 'coverage' || sp.map.length !== 2) p.push('an entry name with a space is not read');
  const ctx = doc.actions.find(a => a.id === 'idea.intent').fields.Context;
  if (JSON.stringify(parseContingent(ctx)?.ids) !== '["idea-ledger","change-ledger"]') p.push("idea.intent's Context does not read as the two-record form");
  return p; });

run('parser forms: property values', () => {
  const e = doc.information.find(i => i.id === 'research')?.entries.find(x => x.name === 'report'), v = e?.propValues ?? [], p = [];
  const basis = v.find(x => x.name === 'basis'), outcome = v.find(x => x.name === 'outcome');
  if (JSON.stringify(basis?.values) !== '["answered","supplied"]') p.push('basis: values not read');
  if (JSON.stringify(outcome?.values) !== '["answered","stopped at the budget","blocked"]' || outcome?.note !== 'answered reports only') p.push('outcome: values or note not read');
  if (JSON.stringify(e?.properties) !== '["basis","outcome"]') p.push('properties is no longer the list of names');
  return p; });

run('parser forms: preamble topics', () => {
  const want = ['blocked-route', 'context-rules', 'record-header', 'findings-route', 'how-to-work', 'how-to-read-a-step', 'open-items', 'follow-ups'], p = [];
  if (JSON.stringify(doc.topics.map(t => t.id)) !== JSON.stringify(want)) p.push(`topic ids are ${doc.topics.map(t => t.id).join(', ')}`);
  for (const t of doc.topics) { if (!t.title) p.push(`${t.id}: no title`); for (const f of ['Summary', 'Statement']) if (!t.fields[f]) p.push(`${t.id}: empty ${f}`); }
  if (!doc.preamble.includes('## blocked-route')) p.push('doc.preamble is not kept whole');
  return p; });

run('check() reports no problem on framework.md', () => check(doc));

// One mutation per covered invariant, applied to a deep copy; check() must report the expected message.
// Invariants 11, 15 and the runtime part of 14 are checked at commit time and by a run (C2, C3), not here.
const act = (d, id) => d.actions.find(a => a.id === id) ?? (() => { throw new Error(`no action ${id}`); })();
const rec = (d, a, id, entry) => act(d, a).records.find(r => r.id === id && r.entry === entry) ?? (() => { throw new Error(`no record ${id} › ${entry} in ${a}`); })();
const examples = [
  [1, /has Options but decides no route/, d => act(d, 'idea.intent').steps.push({...newStep('judge', 'stray-question'), options: 'yes / no'})],
  [2, /is used twice/, d => { const s = act(d, 'idea.intent').steps; s.push({...newStep('observe', s[0].label)}); }],
  [3, /has no producing step/, d => act(d, 'idea.intent').records.push({id: 'research', entry: 'plan', steps: []})],
  [4, /written by no step on route/, d => { delete rec(d, 'idea.intent', 'research', 'report').when; }],
  [4, /written by no step on route/, d => { delete rec(d, 'change.propose', 'change', 'proposal').when; }],
  [5, /is decided by `no-such-step`, which is not one of its steps/, d => act(d, 'idea.intent').routes[0].decided.push({label: 'no-such-step', answer: ''})],
  ['5a', /sets `change`.*not one of the action's Records/, d => act(d, 'idea.intent').routes[0].info.push({mode: 'sets', id: 'change', detail: 'proposal: x = y'})],
  [6, /an action that returns has exactly one route/, d => act(d, 'research.execute').routes.push({name: 'extra', to: 'idea.intent', kind: 'next', decided: [], info: []})],
  [7, /invokes .* which has no return route/, d => { act(d, 'idea.research').steps.find(s => s.type === 'delegate').invokes = 'idea.intent'; }],
  [8, /has Blocked if, but the action has no blocked route/, d => { d.topics = d.topics.filter(t => t.id !== 'blocked-route'); }],
  [9, /cites rule `no.such.rule`, which is not in the catalogue/, d => { act(d, 'idea.intent').steps[0].ref.rules.push('no.such.rule'); }],
  [10, /cites always fact `project.context`, but its command's Definition and Effects name neither/, d => { const c = d.commands.find(c => c.id === 'change.write'); for (const f of ['Definition', 'Effects']) c.fields[f] = c.fields[f].replaceAll('project.context', 'the context'); }],
  [12, /maps coverage value "effectively new" 0 times/, d => { d.information.find(i => i.id === 'idea-ledger').entries.find(e => e.name === 'review').propValues = [{name: 'coverage', values: ['new', 'bounded', 'unbounded', 'effectively new'], note: ''}]; act(d, 'idea.intent').fields.Context = 'by `idea-ledger` › review.coverage → new: same | bounded: same | unbounded: same'; }],
  [12, /reads `no-such-ledger` › review, which is not an entry in the catalogue/, d => { act(d, 'idea.intent').fields.Context = 'by `idea-ledger` or `no-such-ledger` › review.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same'; }],
  [13, /no Context/, d => { act(d, 'idea.intent').fields.Context = ''; }],
  [14, /produces no `review` entry line \(schema invariant 14\)/, d => { const s = act(d, 'review.planning').steps.find(s => s.type === 'review'); s.produces = []; }],
  [16, /has Isolation but no review step to isolate/, d => { act(d, 'research.execute').fields.Isolation = 'by review.isolation'; }],
  ['D8', /owner\.requests: Summary is empty/, d => { d.rules.find(r => r.id === 'owner.requests').fields.Summary = ' '; }],
  [17, /whose Kind is helper; a route command is Kind: route/, d => { act(d, 'change.write').routes[0].command = 'plan-readiness'; }],
  // The new shape of roadmap item M3 (schema §8b, §6a): a fetched rule, and work handed on.
  [7, /invokes research\.execute, whose Context is same; an action that a delegate step invokes has Context fresh or either/, d => { act(d, 'research.execute').fields.Context = 'same'; }],
  [9, /cites `owner\.clear-communication`, which is fetched: no step lists a fetched rule in Ref/, d => { d.rules.find(r => r.id === 'owner.clear-communication').fields.Applies = 'fetched'; }],
  [18, /sessions\.cleanup: Applies is fetched, but no step, no always or pasted rule and no topic of the static text names it/, d => { d.rules.find(r => r.id === 'sessions.cleanup').fields.Applies = 'fetched'; for (const a of d.actions) for (const st of a.steps) st.ref.rules = st.ref.rules.filter(x => x !== 'sessions.cleanup'); }],
  [18, /idea\.intent: step `[a-z-]+` names `no\.such-rule` in a call of `osgk rule`, which is no rule and no topic/, d => { act(d, 'idea.intent').steps[0].text += '\n- **A rare path.** Print `./osgk rule no.such-rule` first.'; }],
  // Facts printed or fetched (schema §8, invariants 10 and 19).
  [19, /idea\.intent: step `develop-objective` lists the fact `idea\.summary` in Ref and does not name it in its text: write its id in backticks/, d => { const st = act(d, 'idea.intent').steps[0]; st.text = st.text.replaceAll('`idea.summary`', 'the summaries'); }],
  [19, /idea\.intent: step `develop-objective` lists the fact `project\.spec-text` in Ref and does not name it in its text: give the call `osgk openspec-show`/, d => { const st = act(d, 'idea.intent').steps[0]; st.text = st.text.replaceAll('osgk openspec-show', 'the show command'); }],
  [19, /fact project\.inventory: the Definition is 3\d\d bytes, over 300/, d => { const f = d.facts.find(f => f.id === 'project.inventory'); f.fields.Definition = f.fields.Definition.trim() + ' ' + 'x'.repeat(300 - Buffer.byteLength(f.fields.Definition.trim())); }],
];
for (const [inv, expect, mutate] of examples) run(`invariant ${inv} is enforced: ${String(expect).slice(1, 48)}…`, () => {
  const d = clone(doc); mutate(d);
  return check(d).some(m => expect.test(m)) ? [] : ['check() did not report the mutation']; });
// The accepting side of the same invariants: `either` is a context, and a fetched rule that a step names and no step cites is no problem.
run('invariants 7, 9, 13 and 18 accept Context: either on an invoked action and a fetched rule that a step names', () => { const d = clone(doc);
  act(d, 'research.execute').fields.Context = 'either'; d.rules.find(r => r.id === 'sessions.cleanup').fields.Applies = 'fetched';
  for (const a of d.actions) for (const st of a.steps) if (st.ref.rules.includes('sessions.cleanup')) { st.ref.rules = st.ref.rules.filter(x => x !== 'sessions.cleanup'); st.text += '\n- **Closing sessions.** Print `./osgk rule sessions.cleanup` before you close one.'; }
  return check(d).filter(m => /either|fetched|osgk rule/.test(m)); });
// Sb D6, decision 4: a fetched rule that a preamble topic names with its situation counts as cited; one named nowhere does not.
run('a fetched rule named by a preamble topic with its situation is cited; a planted fetched rule named nowhere is reported', () => { const p = [];
  const un = uncitedRules(doc);
  for (const id of ['sessions.from-a-follow-up', 'sessions.another-repository']) if (un.includes(id) || !ruleNamedBy(doc, id).topics.some(t => t.startsWith('topic follow-ups ('))) p.push(`${id} is reported as cited by no action: ${JSON.stringify(ruleNamedBy(doc, id))}`);
  const d = clone(doc); d.rules.push({...clone(d.rules.find(r => r.id === 'sessions.another-repository')), id: 'planted.nowhere'});
  if (!uncitedRules(d).includes('planted.nowhere')) p.push('a planted fetched rule named nowhere is not reported');
  return p; });
// A route command on a Kind: route command is not a problem.
run('invariant 17 accepts a Kind: route command', () => { const d = clone(doc); act(d, 'change.write').routes[0].command = 'integrate'; return check(d).filter(m => /names command/.test(m)); });

// A return route may draft a preamble topic's record (design D5): the follow-up list is stated once in the preamble.
const returnOf = (d, id) => act(d, id).routes.find(r => r.kind === 'return');
run('invariant 6 accepts a return route that drafts the preamble topic follow-ups', () => {
  const d = clone(doc); returnOf(d, 'execute.worker').info.push({mode: 'drafts', id: 'follow-ups', detail: 'one for each thing noticed'});
  return check(d).filter(m => /follow-ups/.test(m)); });
run('invariant 6 still reports a drafted record that is no topic and that no caller commits', () => {
  const d = clone(doc); returnOf(d, 'execute.worker').info.push({mode: 'drafts', id: 'no-such-record', detail: 'x'});
  return check(d).some(m => /drafts `no-such-record`, but no caller commits it/.test(m)) ? [] : ['check() did not report the draft']; });

// A `linked` rule has one delivering command, named by its Statement (design D5). F has no linked rule yet, so each example makes one in a copy.
const linkedCopy = () => { const d = clone(doc), r = d.rules.find(r => r.id === 'owner.requests'), c = d.commands.find(c => c.id === 'rule');
  r.fields.Applies = 'linked'; r.fields.Statement += '\n\n**What carries it.** The command `rule` prints it.';
  c.fields.Definition += '\n\n**Delivers.** It prints `owner.requests` at the moment the rule applies.'; return {d, r, c}; };
run('linked rules: a copy with all three parts right raises no problem', () => check(linkedCopy().d));
run('linked rules: a linked rule that no command delivers is reported', () => { const {d, c} = linkedCopy(); c.fields.Definition = c.fields.Definition.replace(/\n\n\*\*Delivers\.\*\*.*$/s, '');
  return check(d).some(m => /owner\.requests: Applies is linked.*found none/.test(m)) ? [] : ['not reported']; });
run('linked rules: a linked rule whose "What carries it." paragraph does not name the command is reported', () => { const {d, r} = linkedCopy(); r.fields.Statement = r.fields.Statement.replace('The command `rule` prints it.', 'A command prints it.');
  return check(d).some(m => /owner\.requests: its Statement has no "\*\*What carries it\.\*\*" paragraph naming command `rule`/.test(m)) ? [] : ['not reported']; });
run('linked rules: a "Delivers." paragraph that names a rule that is not linked is reported', () => { const {d, r} = linkedCopy(); r.fields.Applies = 'pasted';
  return check(d).some(m => /`rule`: a "\*\*Delivers\.\*\*" paragraph names `owner\.requests`, which is not a linked rule/.test(m)) ? [] : ['not reported']; });

// ---- the card renderer (design D5, D6 item 5)
const templatesDir = join(dirname(frameworkPath), 'templates');
const cards = new Map();
const cardOf = id => { if (!cards.has(id)) cards.set(id, renderCard(doc, id, templatesDir)); return cards.get(id); };
const noSlots = card => card.replace(/<!-- slot: (?:run block|open items|fact [^ ]+) -->/g, '');
const count = (card, needle) => card.split(needle).length - 1;
const fencesBalanced = card => { let open = null; for (const line of card.split('\n')) { const m = line.match(/^(`{3,})(.*)$/);
    if (!m) continue; if (!open) open = m[1].length; else if (m[2].trim() === '' && m[1].length >= open) open = null; }
  return open === null; };
const perAction = (name, test) => run(`render: ${name}`, () => doc.actions.flatMap(a => { let card; try { card = cardOf(a.id); } catch (e) { return [`${a.id}: ${e.message}`]; } return test(a, card).map(m => `${a.id}: ${m}`); }));

perAction('every action renders', () => []);
perAction('no comment outside a slot', (a, c) => noSlots(c).includes('<!--') ? ['a `<!--` is left outside the slots'] : []);
perAction('code fences are balanced', (a, c) => fencesBalanced(c) ? [] : ['a code fence is not closed']);
perAction('no Profile, Context or Kit source', (a, c) => /^\*\*(Profile|Context|Kit source):\*\*|^(Profile|Context):/m.test(c) || /Kit source/.test(c) ? ['Profile, Context or Kit source text is on the card'] : []);
const sentences = t => t.split('\n').flatMap(l => l.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').split(/(?<=[.;!?])\s+/)).map(x => x.replace(/\s+/g, ' ').trim()).filter(x => x.length >= 30);
const templateText = d => readdirSync(d, {withFileTypes: true}).map(e => e.isDirectory() ? templateText(join(d, e.name)) : readFileSync(join(d, e.name), 'utf8')).join('\n');
const outsideNotes = (() => { const d = parse(text); for (const a of d.actions) delete a.fields.Notes; return (serialize(d) + '\n' + templateText(templatesDir)).replace(/\s+/g, ' '); })();
const notesSentences = [...new Set(doc.actions.flatMap(a => sentences(String(a.fields.Notes ?? ''))))].filter(x => !outsideNotes.includes(x));
perAction('no Notes text', (a, c) => { const flat = c.replace(/\s+/g, ' '); return notesSentences.filter(x => flat.includes(x)).map(x => `a sentence of an action's Notes is on the card: "${x.slice(0, 50)}…"`); });
const isStatic = new Set(staticItems(doc).map(x => x.id));
const pastedOf = a => [...new Set([...rulesOf(a), ...namedRules(doc, cardFences(cardOf(a.id)))])].filter(id => !isStatic.has(id) && doc.rules.some(r => r.id === id) && !['linked', 'fetched'].includes(String(doc.rules.find(r => r.id === id).fields.Applies).trim()));
function cardFences(c) { return [...c.matchAll(/^(`{4,})markdown\n([\s\S]*?)\n\1$/gm)].map(m => m[2]).join('\n'); }
perAction('each cited pasted rule has its heading once, in full', (a, c) => pastedOf(a).filter(id => count(c, `\n## Rule \`${id}\` · `) !== 1).map(id => `rule ${id}: heading is not there exactly once`));
perAction('no Statement of a static item is on the card', (a, c) => staticItems(doc).filter(x => c.includes(x.fields.Statement)).map(x => `the Statement of static item ${x.id} is on the card`));
perAction('the always-on section lists no item: no line of the list, and no static item\'s id', (a, c) => {
  const sec = c.split('\n# Always-on rules\n\n')[1]?.split('\n# Procedure')[0] ?? '';
  return [...sec.split('\n').filter(l => /^- \*\*/.test(l)).map(l => `an item line is on the card: ${l.slice(0, 60)}`), ...staticItems(doc).filter(x => x.id !== 'open-items').filter(x => sec.includes(`(\`${x.id}\`)`)).map(x => `static item ${x.id} is named in the always-on section`)]; });
perAction('each rule a rendered template names, and that is not static, has its heading once', (a, c) =>
  namedRules(doc, cardFences(c)).filter(id => !isStatic.has(id) && !['linked', 'fetched'].includes(String(doc.rules.find(r => r.id === id).fields.Applies).trim())).filter(id => count(c, `\n## Rule \`${id}\` · `) !== 1).map(id => `rule ${id}: named by a template, heading is not there exactly once`));
perAction('--given: a given pasted rule is one line under "Rules given in full earlier in this session", not a heading; --full ignores --given', (a, c) => {
  const ids = pastedOf(a), p = [];
  if (!ids.length) return p;
  const g = renderCard(doc, a.id, templatesDir, {given: ids}), sec = g.split('\n## Rules given in full earlier in this session\n')[1] ?? '';
  for (const id of ids) { const r = doc.rules.find(x => x.id === id);
    if (count(g, `\n## Rule \`${id}\` · `) !== 0) p.push(`rule ${id}: still has its heading when given`);
    if (count(sec, `- **${r.title}** (\`${id}\`): ${r.fields.Summary}\n`) !== 1) p.push(`rule ${id}: its one line is not there exactly once`); }
  if (renderCard(doc, a.id, templatesDir, {given: ids, full: true}) !== c) p.push('a card rendered with given and full differs from the default card');
  if (renderCard(doc, a.id, templatesDir, {given: []}) !== c) p.push('an empty given differs from the default card');
  return p; });
run('render: --given refuses an id that is no rule, and ignores a rule the card does not show', () => {
  const p = [];
  try { renderCard(doc, 'idea.intent', templatesDir, {given: ['no.such.rule']}); p.push('no error for an id that is no rule'); } catch (e) { if (!/no rule no\.such\.rule/.test(e.message)) p.push('wrong error: ' + e.message); }
  const other = doc.rules.find(r => String(r.fields.Applies).trim() === 'pasted' && !pastedOf(doc.actions.find(a => a.id === 'idea.intent')).includes(r.id));
  if (renderCard(doc, 'idea.intent', templatesDir, {given: [other.id]}) !== cardOf('idea.intent')) p.push('a given rule the card does not show changed the card');
  return p; });
run('render: a fetched rule is pasted on no card, also when a template names it', () => {
  // review.isolation is named by a template that the idea.research card shows. In a copy it is made fetched and named by a line of a step.
  const d = clone(doc), r = d.rules.find(r => r.id === 'review.isolation'), p = [];
  if (!namedRules(doc, cardFences(cardOf('idea.research'))).includes('review.isolation')) return ['the example no longer holds: no template on the idea.research card names review.isolation'];
  r.fields.Applies = 'fetched';
  for (const a of d.actions) for (const st of a.steps) st.ref.rules = st.ref.rules.filter(x => x !== 'review.isolation');
  act(d, 'idea.research').steps[0].text += '\n- **An isolated review.** Print `./osgk rule review.isolation` before you decide on one.';
  const bad = check(d).filter(m => /review\.isolation/.test(m)); if (bad.length) p.push(`the copy is not sound: ${bad[0]}`);
  for (const a of d.actions) { const card = renderCard(d, a.id, templatesDir);
    if (card.includes(r.fields.Statement) || card.includes('\n## Rule `review.isolation` · ')) p.push(`${a.id}: the card holds the fetched rule`); }
  if (!renderCard(d, 'idea.research', templatesDir).includes('`./osgk rule review.isolation`')) p.push('the line that names the rule is not on the idea.research card');
  return p; });
run('render: a linked rule is one line under "Rules delivered by a command", naming the command', () => {
  const d = clone(doc), r = d.rules.find(r => r.id === 'planning.minimum-sufficiency'), c = d.commands.find(c => c.id === 'rule');
  r.fields.Applies = 'linked'; r.fields.Statement += '\n\n**What carries it.** The command `rule` prints it.'; c.fields.Definition += '\n\n**Delivers.** It prints `planning.minimum-sufficiency`.';
  const card = renderCard(d, 'idea.intent', templatesDir), want = `- **${r.title}** (\`${r.id}\`): ${r.fields.Summary} Delivered by command \`rule\`.\n`, p = [];
  if (count(card, '\n## Rules delivered by a command\n\n' + want) !== 1) p.push('the linked line is not there exactly once under its heading');
  if (count(card, `\n## Rule \`${r.id}\` · `) !== 0) p.push('a linked rule has its heading');
  return p; });
perAction('each route command is shown once, in route order, under its Command heading', (a, c) => {
  const cmds = [...new Set(a.routes.map(r => r.command).filter(Boolean))], p = [];
  let last = -1;
  for (const id of cmds) { const cmd = doc.commands.find(x => x.id === id), head = `\n## Command \`${id}\` · ${cmd.title}\n\n${commandText(cmd, false)}\n`;
    if (count(c, head) !== 1) p.push(`command ${id}: not shown exactly once under its heading`);
    const at = c.indexOf(head); if (at < last) p.push(`command ${id}: not in route order`); last = at; }
  return p; });
run('render: a built command shows its first paragraph; a command not built (kit-update) shows its whole Definition, or with asBuilt the paragraph after the mark', () => {
  const p = [], built = doc.commands.find(c => c.id === 'follow-up'), notBuilt = doc.commands.find(c => c.id === 'kit-update');
  const paras = d => d.split(/\n[ \t]*\n/).map(x => x.trim()).filter(Boolean);
  if (commandText(built, false) !== paras(built.fields.Definition)[0] || commandText(built, true) !== paras(built.fields.Definition)[0]) p.push('a built command does not show its first paragraph');
  const np = paras(notBuilt.fields.Definition);
  if (!/^\*\*Not built yet\.\*\*/.test(np[0])) p.push('kit-update is expected to be not built');
  if (commandText(notBuilt, false) !== notBuilt.fields.Definition.trim()) p.push('a command not built does not show its whole Definition');
  if (commandText(notBuilt, true) !== np[1]) p.push('asBuilt does not show the paragraph after the mark');
  const lone = {fields: {Definition: '**Not built yet.** only the mark.'}};
  if (commandText(lone, true) !== '**Not built yet.** only the mark.') p.push('asBuilt does not fall back to the mark paragraph');
  const card = renderCard(doc, 'change.complete', templatesDir, {asBuilt: true});
  const integ = doc.commands.find(x => x.id === 'integrate');   // built by C6 task 6.1: the card shows its first paragraph
  if (!card.includes('\n## Command `integrate` · ' + integ.title + '\n\n' + paras(integ.fields.Definition)[0] + '\n')) p.push('change.complete --as-built does not show the built integrate by its first paragraph');
  return p; });
run('render: the static text holds the seventeen static items once each, topics then always-on rules, and nothing else', () => {
  const t = renderStatic(doc), p = [], items = staticItems(doc);
  if (items.length !== 17) p.push(`${items.length} static items, not 17`);
  const heads = [...t.matchAll(/^## Rule `([^`]+)` · /gm)].map(m => m[1]);
  if (JSON.stringify(heads) !== JSON.stringify(items.map(x => x.id))) p.push('the headings are not the static items in order');
  if (t !== items.map(x => `## Rule \`${x.id}\` · ${x.title}\n\n${x.fields.Statement}\n\n`).join('')) p.push('the text is not the headings and Statements alone');
  if (execFileSync(process.execPath, [join(root, 'bin', 'render.mjs'), '--static', '--framework', frameworkPath], {encoding: 'utf8'}) !== t) p.push('render.mjs --static differs from renderStatic');
  return p; });
run('rule: prints a named rule or topic in full, refuses an unknown id, and with no id prints its usage and its Definition without the mark', () => {
  const rule = (...a) => spawnSync(process.execPath, [join(root, 'bin', 'rule.mjs'), ...a, '--framework', frameworkPath], {encoding: 'utf8'}), p = [];
  const ok = rule('owner.requests', 'open-items'), want = ['owner.requests', 'open-items'].map(id => { const x = doc.rules.find(r => r.id === id) ?? doc.topics.find(t => t.id === id); return `## Rule \`${id}\` · ${x.title}\n\n${x.fields.Statement}\n`; }).join('\n');
  if (ok.status !== 0 || ok.stdout !== want) p.push('a named rule and a named topic are not printed in full, in the order given');
  const bad = rule('owner.requests', 'no.such.rule');
  if (bad.status !== 2 || bad.stdout !== '' || !/unknown-rule-id/.test(bad.stderr) || !/retry-safe/.test(bad.stderr) || !/no\.such\.rule/.test(bad.stderr) || bad.stderr.trim().split('\n').length !== 1) p.push('an unknown id is not refused with the code, class and id on one stderr line and nothing on stdout');
  const none = rule(), def = doc.commands.find(c => c.id === 'rule').fields.Definition;
  if (none.status !== 2 || !/^usage:/.test(none.stdout) || none.stdout.includes('Not built yet') || !none.stdout.includes(def.split(/\n\s*\n/)[1].trim())) p.push('no id: usage and the Definition without the "Not built yet" paragraph are not printed');
  return p; });
run('render: the idea.research card shows review.isolation, named by a template', () => cardOf('idea.research').includes('\n## Rule `review.isolation` · ') ? [] : ['review.isolation is not on the idea.research card']);
const openItems = doc.topics.find(t => t.id === 'open-items');
perAction('open items sit under How to work this action: the slot, the Summary and the pointer, once; the Statement is not on the card', (a, c) => {
  const head = c.split('\n# Always-on rules')[0], p = [];
  if (!head.includes('\n## Open items\n\n<!-- slot: open items -->\n\n' + openItems.fields.Summary + '\n\n(full rule: `open-items`, in the session\'s instruction file)\n')) p.push('## Open items does not show the slot, the Summary and the pointer');
  if (count(c, '<!-- slot: open items -->') !== 1) p.push('open items slot is not there exactly once');
  if (count(c, '\n## Open items\n') !== 1) p.push('## Open items heading is not there exactly once');
  if (count(c, '\n## Rule `open-items` · ') !== 0 || c.includes(openItems.fields.Statement)) p.push('the open-items rule is on the card in full');
  if (/^- \*\*.*\(`open-items`\)/m.test(c)) p.push('open-items is in the always-on list');
  return p; });
perAction('the always-on section is the heading and the one sentence, before the procedure', (a, c) => {
  const sec = c.split('\n# Always-on rules\n\n')[1]?.split('\n# Procedure')[0] ?? '';
  return sec === 'The always-on rules and topics are in the session\'s instruction file, which was loaded when the session started. They apply to every step.\n' ? [] : [`the section is not the one sentence: ${JSON.stringify(sec.slice(0, 120))}`]; });
// Schema §8b, "What a card shows of a fact": a slot for each printed fact and for no fetched one; the Facts heading and its one sentence only
// with a printed fact; no Definition label, no Use line; the helpers under their own heading.
perAction('the run block slot, and a fact slot for exactly the printed facts', (a, c) => { const printed = printedFacts(doc, a), fetched = factsOf(a).filter(id => !printed.includes(id)), body = c.slice(0, c.indexOf('\n# Rules in full\n') < 0 ? c.length : c.indexOf('\n# Rules in full\n')), facts = body.includes('\n# Facts\n') ? body.slice(body.indexOf('\n# Facts\n')) : '';
  return [...(count(c, '<!-- slot: run block -->') === 1 ? [] : ['run block slot is not there exactly once']),
    ...printed.filter(id => count(c, `<!-- slot: fact ${id} -->`) !== 1).map(id => `printed fact ${id}: slot is not there exactly once`),
    ...fetched.filter(id => count(c, `<!-- slot: fact ${id} -->`) !== 0 || c.includes(`\n## \`${id}\` · `)).map(id => `fetched fact ${id}: the card shows it`),
    ...(printed.length ? (count(c, `\n# Facts\n\n${FACTS_LEAD}\n`) === 1 ? [] : ['the Facts section does not open with its one sentence']) : (c.includes('\n# Facts\n') ? ['a Facts section with no printed fact'] : [])),
    ...(/\*\*(Definition|Use):\*\*/.test(facts.split('\n# Helpers\n')[0]) ? ['the Facts section shows a Definition label or a Use line'] : []),
    ...(/\n## Helper `/.test(facts.split('\n# Helpers\n')[0]) ? ['a helper is shown under Facts, not under Helpers'] : [])]; });
// Schema invariant 10, last sentence: the start command of a built action can observe every fact it must print. That it fills a slot for
// exactly those facts on a card is checked by check-actions, which runs the command.
const unobserved = d => BUILT_ACTIONS.flatMap(id => printedFacts(d, d.actions.find(a => a.id === id)).filter(f => !OBSERVED.includes(f)).map(f => `${id}: the start command observes no value for the printed fact ${f}`));
run('invariant 10: the start command of each built action observes every printed fact its steps cite', () => unobserved(doc));
run('invariant 10 is enforced: a built action that cites a printed fact the start command does not observe is reported', () => { const d = clone(doc);
  d.actions.find(a => a.id === 'idea.intent').steps[0].ref.facts.push('ledger.latest-action');
  return unobserved(d).some(m => /idea\.intent: the start command observes no value for the printed fact ledger\.latest-action/.test(m)) ? [] : ['the planted fact was not reported']; });
// Schema §2, "Templates on a returning action's card": the card of an action whose only route is a return shows the template of each entry its steps Produce.
run('render: the card of research.execute shows the report template, once, and pastes the four rules its steps cite and no other', () => { const c = cardOf('research.execute'), p = [];
  if (count(c, '\n## Template: `research` › report\n') !== 1) p.push('the report template is not shown exactly once');
  const pasted = [...c.matchAll(/\n## Rule `([a-z.-]+)` · /g)].map(m => m[1]).sort(), want = ['evidence.exploratory-vs-confirmatory', 'evidence.least-elaborate-method', 'evidence.validate-relative-to-claim', 'research.sources-and-depth'];
  if (JSON.stringify(pasted) !== JSON.stringify(want)) p.push(`the card pastes ${pasted.join(', ')}`);
  return p; });
run('render: an action with Records shows the templates of its Records, not of every entry its steps Produce', () => { const d = clone(doc), a = d.actions.find(x => x.id === 'idea.intent');
  a.steps[0].produces = [...(a.steps[0].produces ?? []), {id: 'idea', entry: 'sequence'}];
  return renderCard(d, 'idea.intent', templatesDir).includes('## Template: `idea` › sequence') ? ['idea.intent shows the template of an entry that is not one of its Records'] : []; });
run('render: a fact made fetched in a copy loses its slot, and an action left with no printed fact has no Facts section', () => { const d = clone(doc), p = [];
  d.facts.find(f => f.id === 'project.context').fields.Use = 'selective';
  const seq = renderCard(d, 'idea.propose-sequence', templatesDir), intent = renderCard(d, 'idea.intent', templatesDir);
  if (seq.includes('\n# Facts\n') || seq.includes('<!-- slot: fact ')) p.push('idea.propose-sequence still has a Facts section or a slot');
  if (intent.includes('<!-- slot: fact project.context -->') || !intent.includes('<!-- slot: fact project.inventory -->')) p.push('idea.intent: the slots do not follow Use');
  return p; });
perAction('each Template field shows as the entry says', (a, c) => a.records.flatMap(r => { const t = String(doc.information.find(i => i.id === r.id)?.entries.find(e => e.name === r.entry)?.template ?? '').trim(), head = `## Template: \`${r.id}\` › ${r.entry}`;
  if (!t) return c.includes(head) ? [`${r.id} › ${r.entry} has no Template but shows one`] : [];
  if (!c.includes(head)) return [`${r.id} › ${r.entry}: no template section`];
  const body = c.split(head)[1].split(/\n#{1,2} /)[0];
  return t.startsWith('openspec:') ? (body.includes(`Template: \`${t}\``) && !/^`{3,}/m.test(body) ? [] : [`${r.id} › ${r.entry}: ${t} is not shown as text with no fence`]) : (/^`{4,}markdown$/m.test(body) ? [] : [`${r.id} › ${r.entry}: ${t} is not in a fence`]); }));
run('render: change.propose shows its openspec templates as text; change.write shows none for drafts', () => {
  const p = cardOf('change.propose'), w = cardOf('change.write'), out = [];
  for (const t of ['openspec: proposal', 'openspec: design']) if (!p.includes(`Template: \`${t}\``)) out.push(`change.propose: ${t} is not on the card`);
  if (w.includes('## Template: `change` › drafts')) out.push('change.write shows a template for drafts');
  return out; });
run('render: --json parses and carries the same action as parse()', () => {
  const j = JSON.parse(execFileSync(process.execPath, [join(root, 'bin', 'render.mjs'), 'idea.intent', '--json', '--framework', frameworkPath], {encoding: 'utf8'})), p = [];
  if (j.action?.id !== 'idea.intent') p.push('action.id is not idea.intent');
  try { deepStrictEqual(j, JSON.parse(JSON.stringify(actionData(doc, 'idea.intent')))); } catch { p.push('the JSON differs from parse()'); }
  return p; });

// ---- the card budget (design D4): the limits are CW's, found beside the framework file
const cwPath = join(dirname(frameworkPath), 'docs', 'card-weight.md'), cwText = existsSync(cwPath) ? readFileSync(cwPath, 'utf8') : null;
run('budget: every card, the static rule text and the reference small change are within the limits of card-weight.md', () => budgetProblems(doc, templatesDir, cwText));
run('budget: a rule made 200,000 bytes longer puts idea.intent, the designed total and the full total over their limits', () => {
  // The rule is planning.minimum-sufficiency, or if the reference planner session no longer cites it on two cards, the pasted rule most of its cards cite.
  const planner = readBudget(cwText).sessions[0]?.cards ?? [], cites = id => planner.filter(c => rulesOf(doc.actions.find(a => a.id === c) ?? {steps: []}).includes(id)).length;
  const pasted = doc.rules.filter(r => String(r.fields.Applies).trim() === 'pasted').map(r => r.id);
  const id = cites('planning.minimum-sufficiency') >= 2 ? 'planning.minimum-sufficiency' : pasted.sort((x, y) => cites(y) - cites(x))[0];
  // the trial cards are smaller, so the rule is made longer by more than at the base (trial design D5, item 4: 120,000 bytes no longer reach the designed limit)
  const d = clone(doc); d.rules.find(r => r.id === id).fields.Statement += '\n\n' + 'x'.repeat(200000);
  const out = budgetProblems(d, templatesDir, cwText), p = [];
  if (!out.some(m => /^idea\.intent: the card is \d+ bytes, over its limit/.test(m))) p.push('idea.intent is not named as over its limit');
  if (!out.some(m => /^the reference small change, designed, is \d+ bytes, over/.test(m))) p.push('the designed total is not named as over its limit');
  if (!out.some(m => /^the reference small change, in full, is \d+ bytes, over/.test(m))) p.push('the full total is not named as over its limit');
  return p; });
run('budget: a missing card-weight.md, a missing limit row and a missing table are each reported (never passes by finding nothing)', () => {
  const p = [], has = (out, re) => out.some(m => re.test(m));
  if (!has(budgetProblems(doc, templatesDir, null), /not beside the framework file/)) p.push('a missing card-weight.md is not reported');
  if (!has(budgetProblems(doc, templatesDir, cwText.replace(/^\| `idea\.intent` .*$/gm, '')), /^idea\.intent: no limit row/)) p.push('an action with no limit row is not reported');
  if (!has(budgetProblems(doc, templatesDir, cwText.replace(/^(\| `idea\.intent` )/gm, '| `no.such.action` | 1 |\n$1')), /^no\.such\.action: a limit row names no action/)) p.push('a limit row naming no action is not reported');
  if (!has(budgetProblems(doc, templatesDir, cwText.replace(/^\| Static rule text .*$/m, '')), /no usable row "Static rule text"/)) p.push('a missing "Static rule text" row is not reported');
  if (!has(budgetProblems(doc, templatesDir, cwText.replace('## The reference small change', '## Another')), /no "## The reference small change" table/)) p.push('a missing reference table is not reported');
  return p; });

// ---- the two adapter documents (design D6)
const adapterFile = n => join(dirname(frameworkPath), 'docs', n), adapterText = Object.fromEntries(ADAPTER_DOCS.map(n => [n, existsSync(adapterFile(n)) ? readFileSync(adapterFile(n), 'utf8') : '']));
run('adapters: both documents serialize back to their own text and every reference resolves in framework.md', () => adapterProblems(doc, frameworkPath).problems);
run('adapters: the references found in each document (recorded, not a limit)', () => { const c = adapterProblems(doc, frameworkPath).counts; console.log(`     references: ${ADAPTER_DOCS.map(n => `${n} ${c[n]}`).join(', ')}`); return ADAPTER_DOCS.some(n => !(c[n] > 0)) ? ['a document yields no reference'] : []; });
run('adapters: a dotted id, a rule name and a command name that framework.md lacks are each reported; "the RPC command `clone`" raises nothing', () => {
  const p = [], t = {...adapterText}, k = ADAPTER_DOCS[0], mk = extra => adapterProblems(doc, frameworkPath, {...t, [k]: t[k] + '\n' + extra + '\n'}).problems;
  if (!mk('See `no.such.id`.').some(m => /the id `no\.such\.id`/.test(m))) p.push('a dotted id F does not have is not reported');
  if (!mk('The rule `nosuchrule` applies.').some(m => /rule `nosuchrule`/.test(m))) p.push('a rule name F does not have is not reported');
  if (!mk('The command `nosuchcommand` runs.').some(m => /command `nosuchcommand`/.test(m))) p.push('a command name F does not have is not reported');
  if (mk('Use the RPC command `clone` here.').length) p.push('"the RPC command `clone`" raised a problem');
  return p; });

run('adapters: a framework path whose docs/ lacks one adapter document reports it as not beside the framework file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-framework-')), keep = ADAPTER_DOCS[1], gone = ADAPTER_DOCS[0];
  try { mkdirSync(join(dir, 'docs')); writeFileSync(join(dir, 'docs', keep), adapterText[keep]);
    const out = adapterProblems(doc, join(dir, 'framework.md')).problems;
    return out.includes(`docs/${gone} is not beside the framework file`) ? [] : [`a missing docs/${gone} is not reported`]; }
  finally { rmSync(dir, {recursive: true, force: true}); } });
// ---- the reference copies (change slim-rules-and-static-text, design D6; change adopt-outcome-cards, design D10)
// rules-before-m1.md holds the rules and topics before item M1; framework-before-m3.md holds framework.md whole before item M3.
// Neither reaches a session: no install list names reference/, trace/ or bin/trace.mjs.
const REF_COPIES = [{file: 'rules-before-m1.md', mustBeNamed: true}, {file: 'framework-before-m3.md', mustBeNamed: false}];
const readRef = file => { const p = join(dirname(frameworkPath), 'reference', file); return existsSync(p) ? readFileSync(p, 'utf8') : null; };
const refTexts = Object.fromEntries(REF_COPIES.map(c => [c.file, readRef(c.file)])), refText = refTexts['rules-before-m1.md'];
const manifests = ['install-manifest.txt', join('..', '.openspec-kit', 'distribution.txt')].map(n => join(dirname(frameworkPath), n)).filter(existsSync).map(p => [p, readFileSync(p, 'utf8')]);
const NOT_INSTALLED = ['reference/', 'trace/', 'bin/trace.mjs'];
const referenceProblems = (d, refs, lists) => { const p = [];
  for (const {file, mustBeNamed} of REF_COPIES) { const ref = refs[file];
    if (ref == null) { p.push(`reference/${file} is not beside the framework file`); continue; }
    const named = [...d.topics, ...d.rules, ...d.facts, ...d.actions].filter(x => `${x.fields['Kit source'] ?? ''}\n${x.fields.Notes ?? ''}`.includes(`reference/${file}`));
    if (mustBeNamed && !named.length) p.push(`no rule or topic names reference/${file} in its Kit source`);
    for (const x of named) if (!ref.includes(`\n## ${x.id} · `)) p.push(`${x.id}: no section "## ${x.id} · " in reference/${file}`); }
  for (const [name, body] of lists) for (const n of NOT_INSTALLED) if (body.split('\n').some(l => l.trim() === n || l.trim().startsWith(n) || l.includes(`/${n}`))) p.push(`${name} has a line that names ${n}`);
  return p; };
run('reference copies: every item whose Kit source or Notes names one has a section in it, and no install list names reference/, trace/ or bin/trace.mjs', () => referenceProblems(doc, refTexts, manifests));
run('reference copies: a copy with one section removed, a missing copy of each, and a manifest line "reference/" or "trace/" are each reported', () => {
  const p = [], id = [...doc.topics, ...doc.rules].find(x => String(x.fields['Kit source'] ?? '').includes('reference/rules-before-m1.md'))?.id;
  if (!id || refText == null) return ['no reference copy to damage'];
  const cut = refText.replace(new RegExp(`\n## ${id.replace(/[.]/g, '\\.')} · [\\s\\S]*?(?=\n## |$)`), '');
  if (!referenceProblems(doc, {...refTexts, 'rules-before-m1.md': cut}, manifests).some(m => m.startsWith(`${id}: no section`))) p.push('a removed section is not reported');
  for (const {file} of REF_COPIES) if (!referenceProblems(doc, {...refTexts, [file]: null}, manifests).some(m => m === `reference/${file} is not beside the framework file`)) p.push(`a missing reference/${file} is not reported`);
  { const d = clone(doc), a = d.actions[0]; a.fields.Notes += '\nThe original is in `reference/framework-before-m3.md`, section `## ' + a.id + '`.';
    const m3 = refTexts['framework-before-m3.md']; if (m3 != null && !referenceProblems(d, {...refTexts, 'framework-before-m3.md': m3.replace(`\n## ${a.id} · `, '\n## gone.action · ')}, manifests).some(m => m.startsWith(`${a.id}: no section`))) p.push('an action whose Notes name the M3 copy, and whose section is gone from it, is not reported'); }
  for (const n of ['reference/', 'trace/', 'bin/trace.mjs']) if (!referenceProblems(doc, refTexts, [['install-manifest.txt', `bin/osgk.mjs\n${n}\n`]]).some(m => m.includes(`names ${n}`))) p.push(`a manifest line "${n}" is not reported`);
  return p; });
// ---- the install manifest is the payload (governed cutover D13; capability distribution-boundary): every listed path exists, none is a
// maintenance-only path (bin/check-*.mjs, trace/, reference/, docs/ and the design files), and the release bundler's list equals it.
const manifestLines = body => body.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
const MAINTENANCE = [/^bin\/check-[^/]*\.mjs$/, /^bin\/check-/, /^trace(\/|$)/, /^reference(\/|$)/, /^docs(\/|$)/, /^vendor(\/|$)/, /^bin\/framework-server\.mjs$/, /^bin\/server(\/|$)/, /^\.\./, /^\//];
const manifestProblems = (lines, exists, bundler) => { const p = [];
  for (const l of lines) {
    if (MAINTENANCE.some(r => r.test(l.replace(/\/$/, '')))) p.push(`the manifest lists ${l}, a maintenance path or a path outside the kit folder`);
    else if (!exists(l)) p.push(`the manifest lists ${l}, which does not exist in the kit folder`);
  }
  if (bundler) { const a = [...new Set(lines)].sort().join('\n'), b = [...new Set(bundler)].sort().join('\n');
    if (a !== b) { const m = new Set(lines), bs = new Set(bundler); p.push(`the release bundler's list differs from the manifest: only in the manifest [${lines.filter(x => !bs.has(x)).join(', ')}]; only in the bundler [${bundler.filter(x => !m.has(x)).join(', ')}]`); } }
  return p; };
// The bundler lives in the source repository's scripts/ (one folder above the kit folder), not in the payload. It exports payloadPaths(root).
const bundlerFile = join(kitDirEarly(), '..', 'scripts', 'osgk-release-bundle.mjs');
function kitDirEarly() { return dirname(frameworkPath); }
const bundlerPaths = await (async () => { if (!existsSync(bundlerFile)) return {note: 'no scripts/osgk-release-bundle.mjs beside the kit folder'};
  const m = await import(bundlerFile); return typeof m.payloadPaths === 'function' ? {paths: m.payloadPaths(join(kitDirEarly(), '..'))} : {note: 'the bundler exports no payloadPaths yet (task 5.2)'}; })();
if (bundlerPaths.note) console.log(`note: the bundler list is not compared: ${bundlerPaths.note}`);
const manifestFile = join(kitDirEarly(), 'install-manifest.txt');
run('install manifest: every path exists, none is a maintenance path, and the release bundler\'s list equals it', () => existsSync(manifestFile) ? manifestProblems(manifestLines(readFileSync(manifestFile, 'utf8')), l => existsSync(join(kitDirEarly(), l.replace(/\/$/, ''))), bundlerPaths.paths) : ['install-manifest.txt is not beside framework.md']);
run('install manifest: a line bin/check-x.mjs, trace/, reference/, a missing path and a bundler list that differs are each reported', () => { const p = [];
  const ok = ['bin/osgk.mjs', 'framework.md'], here = l => ok.includes(l);
  if (manifestProblems(ok, here, ok).length) p.push('a clean manifest is reported');
  for (const l of ['bin/check-all.mjs', 'bin/check-session.mjs', 'trace/', 'reference/', 'docs/x.md']) if (!manifestProblems([...ok, l], () => true).some(m => m.includes(`lists ${l}`))) p.push(`a manifest line ${l} is not reported`);
  if (!manifestProblems([...ok, 'bin/gone.mjs'], here).some(m => m.includes('does not exist'))) p.push('a missing path is not reported');
  if (!manifestProblems(ok, here, ['bin/osgk.mjs']).some(m => m.includes('bundler')) || !manifestProblems(ok, here, [...ok, 'bin/extra.mjs']).some(m => m.includes('only in the bundler [bin/extra.mjs]'))) p.push('a bundler list that differs is not reported');
  return p; });
// ---- the placement tables (change adopt-outcome-cards, design D2): every sentence of the reference copy has one row in trace/table/,
// and every row holds for framework.md. It reads this kit only: framework.md, reference/, trace/.
const kitDir = dirname(frameworkPath);
run('placement tables: every sentence before item M3 has one row, and every row holds (node bin/trace.mjs check)', () => traceCheck({kit: kitDir}).problems);
run('placement tables: the check gives its known answers (a scratch kit without a defect, then one planted defect for each check)', () => traceKnownAnswers().filter(c => !c.ok).map(c => `${c.name}: ${c.detail}`));
run('placement tables: a copy of framework.md in which one kept sentence is changed is reported', () => {
  const dir = mkdtempSync(join(tmpdir(), 'check-framework-')), a = 'Do not return control while useful work can proceed safely under existing authority.';
  try { for (const n of ['reference', 'trace']) cpSync(join(kitDir, n), join(dir, n), {recursive: true});
    const text = readFileSync(frameworkPath, 'utf8'); if (text.split(a).length !== 2) return ['the sentence to change is not in framework.md exactly once'];
    writeFileSync(join(dir, 'framework.md'), text.replace(a, a.replace('safely ', '')));
    return traceCheck({kit: dir}).problems.some(m => m.startsWith('owner.continue-or-stop') && m.includes('not word for word')) ? [] : ['the changed sentence of owner.continue-or-stop is not reported']; }
  finally { rmSync(dir, {recursive: true, force: true}); } });
// R2b D2.5, D2.6, D2.8 (Automated Evidence 6): on each card, every step line that prints a fetched rule says "run plainly"; the
// write-plan step lists plan-readiness's checks; change.execute names the tests entry before `tasks done`; each route that
// takes --where shows `--where here|apart`
const PLAIN = '(run plainly: no pipe, head, tail or redirect)';
perAction('a step line that prints a rule says "run plainly"', (a, c) => c.split('\n').filter(l => /^\s+- \*\*/.test(l) && /`\.\/osgk rule [a-z]/.test(l)).filter(l => (l.match(/`\.\/osgk rule [a-z][^`]*`/g) ?? []).length !== count(l, PLAIN)).map(l => `no "run plainly": ${l.trim().slice(0, 90)}`));
run('render: write-plan lists the readiness checks; change.execute names the tests entry before tasks done', () => {
  const p = [], w = cardOf('change.write'), e = cardOf('change.execute');
  const rl = w.split('\n').find(l => l.includes('**The readiness checks.**')) ?? '';
  for (const x of ['`plan-readiness`', 'every required artifact', 'approval commit', 'Execution direction', 'a Proof line on every task', 'done item', 'task count', 'archive rehearsal']) if (!rl.includes(x)) p.push(`change.write's readiness line lacks "${x}"`);
  const ti = e.indexOf('**The tests entry, before `tasks done`.**'), ri = e.indexOf('- **tasks done**');
  if (ti < 0 || ri < 0 || ti > ri) p.push('change.execute does not name the tests entry before the route tasks done');
  return p; });
run('render: each route that takes --where shows `--where here|apart`', () => {
  const p = [];
  for (const [a, r] of [['review.planning', 'plan passed'], ['review.dispose', 'rework']]) {
    const c = cardOf(a), i = c.indexOf(`- **${r}** →`), block = c.slice(i, c.indexOf('\n- **', i + 1));
    if (i < 0 || !block.startsWith(`- **${r}** → change.execute\n  - Take it with: \`--where here|apart\` (here: this session, a simple change; apart: a fresh executor session)\n`)) p.push(`${a}'s route ${r} does not show --where here|apart`);
  }
  for (const a of doc.actions) if (!['review.planning', 'review.dispose'].includes(a.id) && cardOf(a.id).includes('Take it with: `--where')) p.push(`${a.id} shows --where, which only plan passed and rework take`);
  return p; });
process.exit(results.some(r => r.problems.length) ? 1 : 0);
