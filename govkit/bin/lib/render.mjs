// Renders one action of the kit as the Markdown card an agent works from, and the static text of a session's instruction file.
// Reads only: the parsed document and the template and standard files under the kit root.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {stepLines, recordLine, routeLines, rulesOf, BLOCKED_TARGET, FINDINGS_TARGET} from './framework.mjs';
import {inLevel, isDue} from './plan.mjs';

const fence = body => { const n = Math.max(4, ...[...body.matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', body, f]; };
const appliesOf = r => String(r.fields.Applies).trim();

// The template of one entry of a record: the first fenced block after `## Entry kind: <entry>`, else the section `## <entry>`.
// Logical record `plan` resolves to `records/change.md` first, falling back to `records/plan.md` when absent.
export function templateOf(kitRoot, recordId, entryName) {
  const candidates = recordId === 'plan'
    ? [join(kitRoot, 'records', 'change.md'), join(kitRoot, 'records', 'plan.md')]
    : [join(kitRoot, 'records', `${recordId}.md`)];
  const file = candidates.find(f => existsSync(f));
  const missing = new Error(`template for ${recordId} › ${entryName} not found in records/${recordId}.md`);
  if (!file) throw missing;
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
// The visible line at the top of the kit's block in AGENTS.md (the markers are HTML comments, which a reader of the rendered file does not see).
export const BLOCK_NOTICE = '> Managed by govkit. This section is replaced on every update; put the project\'s own rules outside it.';
export const renderStatic = doc => BLOCK_NOTICE + '\n\n' + [...doc.topics, ...doc.rules.filter(r => appliesOf(r) === 'always')].map(x => `## ${x.title}\n\n${x.fields.Statement}\n\n`).join('').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';

// The entries a returning action drafts (no Records): those its route's drafts items name (parse keeps them as `› entry: …` in the detail), else the steps' Produces.
const returnedOf = a => {
  const drafted = a.routes[0].info.filter(x => x.mode === 'drafts').map(x => { const m = String(x.detail).match(/^›\s*([^:]+?)\s*(?::|$)/); return m ? {id: x.id, entry: m[1]} : null; }).filter(Boolean);
  return (drafted.length ? drafted : a.steps.flatMap(s => s.produces ?? [])).filter((x, i, all) => all.findIndex(y => y.id === x.id && y.entry === x.entry) === i);
};
// The standards of the kit: the names, one text each.
export const standardNames = kitRoot => existsSync(join(kitRoot, 'standards')) ? readdirSync(join(kitRoot, 'standards')).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)).sort() : [];
export const standardText = (kitRoot, id) => readFileSync(join(kitRoot, 'standards', `${id}.md`), 'utf8').trim() + '\n';
// What `govkit rule <name>` prints: the rule whole, as the old card printed it.
export const ruleText = r => `## Rule \`${r.id}\` · ${r.title}\n\n${r.fields.Statement}\n`;
export const firstSentence = text => { const t = String(text ?? '').replace(/\s+/g, ' ').trim(); return /^.*?[.!?](?=\s|$)/.exec(t)?.[0] ?? t; };
// The first sentence of a standard's opening paragraph: when it is given.
const standardLine = (kitRoot, id) => firstSentence(standardText(kitRoot, id).split(/\n\s*\n/).slice(1).find(p => !/^(#|<!--)/.test(p.trim())) ?? '');

const planningViewOf = (opts = {}) => {
  const view = opts.view ?? (String(opts.phase ?? '') === '1' ? 'intent' : String(opts.phase ?? '') === '2' ? 'expanded' : '');
  if (!['intent', 'expanded'].includes(view)) throw new Error('planning view must be intent or expanded');
  return {view, delta: view === 'expanded' && Boolean(opts.delta), hasOpenFindings: Boolean(opts.hasOpenFindings), correctionDue: Boolean(opts.correctionDue), hasRevisionDraft: opts.hasRevisionDraft !== false};
};

// Project planning into additive-reveal Intent View or Expanded View (delta or combined).
export function projectPlanning(doc, opts = {}) {
  const {view, delta, hasOpenFindings, correctionDue, hasRevisionDraft} = planningViewOf(opts), a = doc.actions.find(x => x.id === 'planning');
  if (!a) throw new Error('no action planning');
  const holds = {findings: hasOpenFindings};
  const steps = a.steps.filter(s => { const ph = s.phase?.trim(); return !(view === 'intent' && ph !== '1' && ph !== '1 or 2') && !(view === 'expanded' && delta && ph !== '2') && isDue(s.when?.trim(), holds); });
  const labels = new Set(steps.map(s => s.label)), routeLabels = view === 'expanded' ? new Set(steps.filter(s => s.phase?.trim() === '2').map(s => s.label)) : labels;
  const records = a.records.flatMap(r => { const producers = r.steps.filter(l => labels.has(l)), itemRevision = view === 'expanded' && (r.id === 'items' && r.entry === 'item' || r.id === 'governance-ledger' && r.entry === 'approval' && hasRevisionDraft); return producers.length || !r.steps.length || itemRevision ? [{...r, steps: producers}] : []; });
  const routes = a.routes.flatMap(r => { const decided = r.decided.filter(d => routeLabels.has(d.label)), correction = view === 'expanded' && correctionDue && ['corrected', 'delivery corrected'].includes(r.name); return decided.length || !r.decided.length || correction ? [{...r, decided}] : []; });
  return {...a, steps, records, routes};
}

// An action that works at two stages (planning): its records name a `next` route that only the open stage takes, and an `end` route is decided
// before that. The open stage begins at the first step that produces such a record; the intent stage is the steps before it. The steps that
// cite the findings rule (settling them) belong to the open stage too. null when the action has no such split.
export function splitOf(a) {
  const on = r => /^on (.+)$/.exec(String(r.when ?? '').trim())?.[1].split(',').map(x => x.trim()) ?? [], nexts = a.routes.filter(r => r.kind === 'next').map(r => r.name);
  const at = a.records.filter(r => on(r).some(n => nexts.includes(n))).flatMap(r => r.steps).map(l => a.steps.findIndex(s => s.label === l)).filter(i => i >= 0);
  if (!at.length) return null;
  const cut = Math.min(...at);
  if (!a.routes.some(r => r.kind === 'end' && r.decided.some(d => a.steps.findIndex(s => s.label === d.label) < cut))) return null;
  // The meaning stage (a change whose place is made and whose plan is not approved): every step up to the last that decides an end route,
  // less each step before the cut that decides a route no later step decides (the ask for the item, answered at the yes; the settling of
  // findings, which need the plan's ledger).
  const decides = i => a.routes.filter(r => r.decided.some(d => d.label === a.steps[i].label)), lastEnd = Math.max(...a.steps.map((s, i) => decides(i).some(r => r.kind === 'end') ? i : -1));
  const intentOnly = i => i < cut && decides(i).some(r => r.decided.every(d => a.steps.findIndex(s => s.label === d.label) < cut));
  const meaning = a.steps.map((s, i) => i).filter(i => i <= Math.max(lastEnd, cut) && !intentOnly(i));
  return {cut, settle: a.steps.map((s, i) => i).filter(i => i < cut && a.steps[i].ref.rules.includes('findings')), meaning};
}
// What the meaning stage does on the work's way: only where the plan has a design choice (or no ratings yet) is its Meaning asked now, before the rest.
const meaningWay = fol => !fol?.rated || fol.way === 'ask-first' ? "the plan's Meaning is written and asked now, and the other steps print once the plan is approved."
  : fol.way === 'in-place' ? 'the work is done in place by this session, with no plan written by hand and no further ask; the route done in place records and merges it.'
  : fol.way === 'review-first' ? 'the plan has no design choice, so it is written whole and reviewed before the owner is asked once, on the reviewed plan; its steps are all printed here.'
  : "the owner's yes to what is wanted covers the plan of simple work, so it is written and recorded with no ask unless it goes outside its item; its steps are all printed here.";
const ranges = ns => ns.reduce((r, n, i) => (n === ns[i - 1] + 1 ? r[r.length - 1][1] = n : r.push([n, n]), r), []).map(([x, y]) => x === y ? `${x}` : `${x}-${y}`).join(', ');

// options: stage ('intent' | 'meaning' | 'open': the steps of that stage, for an action that has two), level (the plan review's level: the steps of that level and below),
// follows (the result of plan.mjs `follows` for a plan with ratings: a step with a `When:` condition is printed only when it holds, and one line names those left out),
// where ({'<record> › <entry>': where its draft is}),
// standards (ids of the standards the command gave), notice (a line printed instead of the card), whole (the old form, below).
export function renderCard(doc, actionId, kitRoot, options = {}) {
  const planningOpt = actionId === 'planning' && (options.planning || options.view)
    ? planningViewOf({...options.planning, ...(options.view ? {view: options.view} : {}), ...(options.delta !== undefined ? {delta: options.delta} : {})})
    : null;
  if (planningOpt) {
    const a = projectPlanning(doc, planningOpt);
    doc = {...doc, actions: doc.actions.map(x => x.id === actionId ? a : x)};
    options = {...options, planning: planningOpt, stage: undefined, follows: undefined};
  }
  if (options.whole) return wholeCard(doc, actionId, kitRoot, options);
  const a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  const standards = options.standards ?? [];
  for (const id of standards) if (!existsSync(join(kitRoot, 'standards', `${id}.md`))) throw new Error(`no standard ${id} (standards/${id}.md)`);
  if (options.notice) return `<!-- slot: inputs -->\n\n${options.notice}\n`;
  const returning = a.routes.length === 1 && a.routes[0].kind === 'return', split = options.stage ? splitOf(a) : null, f = a.fields;
  const all = a.steps.map((s, i) => i), staged = !split ? all : options.stage === 'intent' ? all.slice(0, split.cut) : options.stage === 'meaning' ? split.meaning : [...split.settle, ...all.slice(split.cut)];
  const atLevel = options.level ? staged.filter(i => inLevel(a.steps[i].label, options.level)) : staged;
  const holds = options.follows?.rated ? options.follows.holds : null, idx = holds ? atLevel.filter(i => isDue(a.steps[i].when?.trim(), holds)) : atLevel, notDue = atLevel.filter(i => !idx.includes(i));
  const steps = idx.map(i => a.steps[i]), labels = new Set(steps.map(s => s.label)), where = options.where ?? {};
  // On the intent stage a step that only settles findings does not decide a route: a route decided by such steps alone prints on the open stage.
  const deciding = split && options.stage !== 'open' ? new Set(steps.filter((s, k) => !split.settle.includes(idx[k])).map(s => s.label)) : labels;
  // A route decided only by steps that are not due is not printed; the default blocked and findings routes stand in for one of those names that was left out.
  const shownRoutes = a.routes.filter(r => !r.decided.length || r.decided.some(d => deciding.has(d.label)));
  const out = ['<!-- slot: inputs -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', f.Purpose, '',
    `Runs in: ${f.Context} · role: ${f.Profile}${f.Isolation ? ` · isolation: ${f.Isolation}` : ''}`, '', '# Procedure', ''];
  if (planningOpt) out.push(planningOpt.view === 'intent'
    ? 'Intent View (before Gate 0): work out scope, items, requirements, and ratings, then run `govkit advance <name>`.'
    : planningOpt.delta
      ? 'Expanded View (same-session delta, after Gate 0): # Intent is locked by default (editing # Intent invalidates Gate 0 on next `govkit advance`). Newly unlocked Plan and execution-prep steps:'
      : 'Expanded View (after Gate 0): # Intent is locked by default (editing # Intent invalidates Gate 0 on next `govkit advance`); Plan and execution-prep steps are unlocked.', '');
  if (split) out.push(options.stage === 'intent' ? `Intent stage: steps ${ranges(idx.map(i => i + 1))} of ${a.steps.length}. The others print once the change is open.`
    : options.stage === 'meaning' ? `Meaning stage: steps ${ranges(idx.map(i => i + 1))} of ${a.steps.length}. The item was approved at the yes that made the change's place; ${meaningWay(options.follows)}`
    : `Open stage: steps ${ranges(idx.map(i => i + 1))} of ${a.steps.length}. The others belong to the intent stage.`, '');
  if (notDue.length) out.push(`Not due for this work, left out: ${notDue.map(i => `step ${i + 1} (When: ${a.steps[i].when.trim()})`).join(', ')}; ${options.follows.source === 'look' ? 'the first look put the work on' : "the plan's ratings put it on"} the ${options.follows.path} path${holds.open ? ', with an open problem' : ''}.`, '');
  if (atLevel.length < staged.length) out.push(`Level ${options.level}: steps ${ranges(atLevel.map(i => i + 1))} of ${a.steps.length}. The others belong to a deeper level.`, '');
  out.push(...idx.flatMap(i => stepLines(a.steps[i], i, {noWhen: !!holds || !!options.planning})), '', '# Records', '');
  if (returning) out.push(...returnedOf(a).map(x => `- \`${x.id}\` › ${x.entry}`));
  else out.push(...a.records.filter(r => (!split && !holds) || r.steps.some(l => labels.has(l)) || (holds && !r.steps.length)).map(r => recordLine(options.level || holds ? {...r, steps: r.steps.filter(l => labels.has(l))} : r) + (where[`${r.id} › ${r.entry}`] ? ` · draft: ${where[`${r.id} › ${r.entry}`]}` : '')));
  out.push('', 'Each draft is printed with its fields and sections under Drafts below; its fields are the judgments to make.', '', '# Routes', '',
    ...shownRoutes.flatMap(routeLines));
  if (!returning) {
    if (!shownRoutes.some(r => r.kind === 'blocked')) out.push(`- **blocked** → ${BLOCKED_TARGET}`, '  - Kind: blocked', '  - See: `blocked-route`');
    if (!shownRoutes.some(r => r.name === 'findings')) out.push(`- **findings** → ${FINDINGS_TARGET}`, '  - Kind: re-route', '  - See: `findings-route`');
  }
  out.push('');
  if (f.Notes) out.push('# Notes', '', f.Notes, '');
  const rules = rulesOf({steps}).map(id => doc.rules.find(r => r.id === id)).filter(r => r && appliesOf(r) !== 'always');
  if (rules.length) out.push('# Rules', '', ...rules.map(r => `- \`${r.id}\` · ${firstSentence(r.fields.Summary)} · \`govkit rule ${r.id}\``), '');
  if (standards.length) out.push('# Standards', '', ...standards.map(id => `- \`${id}\` · ${standardLine(kitRoot, id)} · \`govkit standard ${id}\``), '');
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

// The whole form: every template, every rule and standard in full. options: given (ids of rules left out and named with their command),
// standards (ids of standards to append), only ([{id, entry}]: of the templates the card shows, show only these; none shows no template).
function wholeCard(doc, actionId, kitRoot, options = {}) {
  let a = doc.actions.find(x => x.id === actionId);
  if (!a) throw new Error(`no action ${actionId}`);
  if (actionId === 'worker' && options.unit === 'tasks') a = {...a, routes: a.routes.map(r => ({...r, info: r.info.filter(i => i.id === 'plan-ledger' && /›\s*evidence\s*:/.test(i.detail))})), steps: a.steps.map(s => ({...s, ref: {...s.ref, rules: s.ref.rules.filter(id => id !== 'research')}}))};
  const given = new Set(options.given ?? []);
  if (actionId === 'worker' && options.unit === 'tasks') given.delete('research');
  for (const id of given) if (!doc.rules.some(r => r.id === id)) throw new Error(`--given: no rule ${id}`);
  const standards = options.standards ?? [];
  const stdFile = id => join(kitRoot, 'standards', `${id}.md`);
  for (const id of standards) if (!existsSync(stdFile(id))) throw new Error(`no standard ${id} (standards/${id}.md)`);

  const returning = a.routes.length === 1 && a.routes[0].kind === 'return';
  const f = a.fields, out = ['<!-- slot: inputs -->', '', `# Action: ${a.id} · ${a.title}`, '', '## Purpose', '', f.Purpose, '',
    `Runs in: ${f.Context} · role: ${f.Profile}${f.Isolation ? ` · isolation: ${f.Isolation}` : ''}`, ''];
  out.push('# Procedure', '', ...a.steps.flatMap((s, i) => stepLines(s, i, {noWhen: !!options.planning})), '');

  let shown = returning ? returnedOf(a) : a.records;
  if (options.only) shown = shown.filter(r => options.only.some(o => o.id === r.id && o.entry === r.entry));
  if (!returning || shown.length) out.push('# Records and templates', '');
  if (!returning) out.push(...a.records.map(recordLine), '');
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
    if (given.has(id)) held.push(`- **${r.title}** (\`${id}\`): ${r.fields.Summary} \`govkit rule ${id}\` prints it.`); else full.push(`## Rule \`${id}\` · ${r.title}`, '', r.fields.Statement, ''); }
  if (full.length || held.length) out.push('# Rules', '', ...full);
  if (held.length) out.push('## Not included here', '', ...held, '');
  if (standards.length) out.push('# Standards', '', ...standards.map(id => readFileSync(stdFile(id), 'utf8').trim() + '\n'));
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
