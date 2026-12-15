// Pure rendering of the inputs a `start` action prints. It takes plain data gathered by `inputs.mjs` (or a test
// fixture) and touches no repository, disk or clock. The per-stage matrix collapses sections a stage does not read
// to one line (keeping their `## <title>` headings) and scopes planning follow-ups and research to touched capabilities.
import {matchCapabilities} from './research-core.mjs';
import {meaningOf, planPart} from './plan.mjs';
import {CHANGE_PREFIX, requirementsFile} from './paths.mjs';

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const fence = body => { const n = Math.max(4, ...[...String(body ?? '').matchAll(/`+/g)].map(m => m[0].length + 1)), f = '`'.repeat(n); return [f + 'markdown', String(body ?? '').replace(/\n+$/, ''), f]; };
const STATUSES = ['offered', 'open', 'taken', 'dropped', 'done', 'merged'];
const countsLine = list => STATUSES.map(s => `${list.filter(f => f.status === s).length} ${s}`).join(', ');
const TOKEN = /[a-z0-9][a-z0-9_-]*/g;

// The live capability names named as whole tokens in a request. Tokens keep hyphens and underscores inside a name, so
// `notes` does not match `notes-extra`. Order follows `liveCaps`.
export function capabilitiesFromRequest(request, liveCaps = []) {
  const tokens = new Set((collapse(request).toLowerCase().match(TOKEN) ?? []));
  const out = [];
  for (const c of liveCaps ?? []) {
    const t = collapse(c).toLowerCase();
    if (t !== '' && tokens.has(t) && !out.includes(c)) out.push(c);
  }
  return out;
}

const collapseLine = (action, name, what = '') => `${what ? `${what}; ` : ''}collapsed at this stage; to print it: govkit start ${action} ${name} --full`;

function rulesLines(pr) {
  if (!pr) return [];
  const L = ['## Project rules for this action', '', ...(pr.rules ?? []).map(r => `- ${r}`)], read = pr.read ?? [];
  if (read.length) {
    if ((pr.rules ?? []).length) L.push('');
    L.push('Read before you go on:', ...read.map(x => `- ${x.path}${x.missing ? ' (missing)' : ''}`));
  }
  return [...L, ''];
}

function planSection(L, data, action) {
  const plan = data.plan;
  L.push('## The plan as it stands', '');
  if (!plan || plan.text === null || plan.text === undefined) { L.push('not written yet', ''); return; }
  L.push(`Path: ${plan.path}`, '');
  if (['plan-review', 'delivery-review'].includes(action)) { L.push('The whole plan as it stands.', '', ...fence(plan.text.replace(/\n+$/, '')), ''); return; }
  const part = {completion: 'Meaning', execute: 'Tasks'}[action];
  if (part) {
    const body = part === 'Meaning' ? meaningOf(plan.text) : planPart(plan.text, part);
    L.push(`The ${part} part as it stands; read the rest of the plan in that file.`, '', ...(body === null ? [`(the plan has no ${part === 'Meaning' ? 'Items line' : `"## ${part}" part`})`] : fence(body)), '');
  }
}

function itemsSection(L, data, action, collapsed) {
  L.push('## Items of this plan', '');
  if (collapsed) {
    const ids = data.planItems?.ids ?? [];
    L.push(collapseLine(action, data.name, ids.length ? `items ${ids.join(', ')}` : 'no items'), '');
    return;
  }
  const ids = data.planItems?.ids ?? [], items = data.planItems?.items ?? [];
  for (const it of items) {
    L.push(`### ${it.id}`, '', ...(it.text === null || it.text === undefined ? ['not on the records branch'] : [...(it.drafted ? ['drafted, not yet approved (the draft in the drafts folder):', ''] : []), ...fence(it.text)]), '');
  }
  if (!ids.length) L.push('none', '');
  L.push('### Scenarios to show', '', 'A row of How each scenario is shown names a scenario by its name.', '', ...((data.planItems?.scenarios ?? []).length ? data.planItems.scenarios : ['none']), '');
}

function findingsSection(L, data, action, {rounds = null, collapseEmpty = false} = {}) {
  L.push('## Open findings', '');
  const found = data.findings ?? [];
  if (!found.length && collapseEmpty && !data.full) L.push('none');
  else L.push(...(found.length ? found : ['none']));
  if (rounds !== null && rounds !== undefined) L.push(rounds);
  L.push('');
}

function requirementsSection(L, data, action, collapsed) {
  L.push('## Requirements now', '');
  const reqs = data.requirements ?? [];
  if (collapsed) {
    L.push(collapseLine(action, data.name, reqs.length ? `requirements for ${reqs.map(r => r.cap).join(', ')}` : 'no requirements'), '');
    return;
  }
  for (const r of reqs) L.push(`### ${r.cap}`, '', ...(r.text === null || r.text === undefined ? [`none yet (${requirementsFile(r.cap)} is not on the default branch)`] : fence(r.text)), '');
  if (!reqs.length) L.push('none', '');
}

function planningStageText(data, action, stage) {
  if (action !== 'planning') return `open (${CHANGE_PREFIX}${data.name})`;
  if (data.drafted) return 'meaning, drafted and not approved (no change is open yet; only the drafts folder exists)';
  if (stage === 'meaning') return `meaning, not approved (${CHANGE_PREFIX}${data.name}; nothing is committed on it until the owner's yes to the plan)`;
  if (stage === 'intent') return 'intent (no change is open yet)';
  return `open (${CHANGE_PREFIX}${data.name})`;
}

// Render the inputs of a start action from `data`, a plain object gathered by `inputs.mjs`.
export function renderInputs(data = {}) {
  const action = data.action ?? 'planning', name = data.name ?? '', stage = data.stage ?? 'open';
  const full = Boolean(data.full), drafted = Boolean(data.drafted);
  const next = data.next ?? {}, nextText = next.action ? `${next.action} (${next.why})` : `nothing (${next.why})`;
  const L = ['# Inputs', '', `- Target: ${data.target ?? `plan ${name}`}`, `- Stage: ${planningStageText(data, action, stage)}`,
    `- Date: ${data.date ?? ''}`, `- Session: ${data.session ?? 'unknown'}`, `- Next for the target: ${nextText}`, ''];
  if (data.request !== null && data.request !== undefined) L.push("## The owner's request", '', data.request, '');
  const touched = data.touched ?? [];

  if (action === 'planning') {
    const capabilities = data.capabilities ?? [], wanted = data.wantedItems ?? [];
    const followUps = data.followUps ?? [], offered = data.offeredFollowUps ?? [];
    const research = data.research ?? {readable: true, entries: [], total: 0, names: []};
    const collapsed = !full && stage !== 'intent';

    L.push('## Capabilities', '');
    if (collapsed) L.push(collapseLine(action, name, `${capabilities.length} capabilities`));
    else {
      for (const c of capabilities) {
        L.push(c.whatItIs ? `- ${c.name}: ${c.whatItIs}` : `- ${c.name}`);
        for (const r of c.requirements ?? []) L.push(`  - R${r.n} · ${r.name}`);
      }
      if (!capabilities.length) L.push('none');
    }
    L.push('');

    L.push('## Wanted items', '');
    if (collapsed) L.push(collapseLine(action, name, `${wanted.length} wanted items`));
    else L.push(...(wanted.length ? wanted : ['none']));
    L.push('');

    L.push('## Open follow-ups', '');
    const open = followUps.filter(f => f.status === 'open');
    if (!full && stage === 'open') L.push(`collapsed at this stage; ${open.length} open follow-ups; fetch them with: govkit follow-up list --status open`);
    else if (full) {
      L.push(`Follow-ups: ${countsLine(followUps)}`, '');
      for (const f of open) L.push(`- ${f.id}${f.raisedBy === 'owner' ? ' [owner]' : ''} · for ${f.for} · ${f.summary}`, `  note: ${f.note || 'none'}`);
      if (!open.length) L.push('none');
    } else {
      L.push(`Follow-ups: ${countsLine(followUps)}`, '');
      const matched = open.filter(f => touched.includes(f.for));
      for (const f of matched) L.push(`- ${f.id}${f.raisedBy === 'owner' ? ' [owner]' : ''} · for ${f.for} · ${f.summary}`, `  note: ${f.note || 'none'}`);
      if (!matched.length) L.push('none');
      L.push(`Other open follow-ups: ${open.length - matched.length} — list them: govkit follow-up list --status open`);
    }
    L.push('');

    L.push('## Offered follow-ups to put to the owner', '');
    if (collapsed) L.push(collapseLine(action, name, `${offered.length} offered follow-ups`));
    else {
      for (const f of offered) L.push(`- ${f.id} · for ${f.for} · seen in ${f.seenIn}${f.project !== 'none' ? ` · from project ${f.project}` : ''} · ${f.summary}`);
      if (!offered.length) L.push('none');
    }
    L.push('');

    L.push('## Research entries', '');
    if (!research.readable) L.push('(the research file could not be read)');
    else {
      const entries = research.entries ?? [], total = research.total ?? entries.length;
      const matched = full ? entries : entries.filter(e => matchCapabilities(e.concerns, touched, research.names ?? []));
      for (const e of matched) L.push(`- ${e.number}  ${e.kind}  ${e.date}  ${e.summary}${e.status ? ` [${e.status}]` : ''}${e.flag ? ' [sources changed]' : ''}`);
      if (!matched.length) L.push('none');
      if (!full) L.push(`Other research entries: ${total - matched.length} — list them: govkit research list; show one: govkit research show <n>`);
      L.push(`The next research entry will be number ${total + 1}. Entries drafted in this action are numbered in the order they are committed: questions first, then reports and notes.`);
    }
    L.push('');

    L.push('## Open plans', '');
    const shown = (data.openPlans ?? []).filter(p => p.plan !== name);
    for (const p of shown) {
      const files = p.files ?? [];
      L.push(`- ${p.plan}: items ${(p.items ?? []).join(', ') || 'none yet'}`,
        `  - Files: ${files.length ? files.slice(0, 20).join(', ') + (files.length > 20 ? ` (+${files.length - 20} more)` : '') : 'none'}`);
    }
    if (!shown.length) L.push('none');
    L.push('');

    L.push(...rulesLines(data.projectRules));
    L.push('## Standards', '', 'Before changing code or tests, read `govkit standard code-design`. Before writing a Tests section that is not "none", read `govkit standard testing`. Before changing test lanes, budgets, broad runs, or testing level, read `govkit standard test-operations`. Before a Documentation section that is not "none", read `govkit standard documentation`. Before auditing or refactoring existing code or tests, run `govkit hotspots` and read `govkit standard refactoring`.', '');
    L.push('## Drafting', '');
    if (collapsed) L.push(collapseLine(action, name, 'drafting commands'));
    else L.push('A purpose or an item is drafted on request, from the record as it stands or from the template:', '', `- govkit draft ${name} item <id>`, `- govkit draft ${name} purpose <capability>`);
    L.push('');

    if (stage === 'open' || drafted || data.plan) {
      planSection(L, data, action);
      itemsSection(L, data, action, false);
      if (data.kitText) L.push(`## ${data.kitText.heading}`, '', data.kitText.body, '');
      findingsSection(L, data, action, {rounds: stage === 'open' ? data.rounds ?? null : null});
    }
    return L.join('\n');
  }

  findingsSection(L, data, action, {collapseEmpty: action === 'execute'});
  planSection(L, data, action);
  itemsSection(L, data, action, !full && ['execute', 'completion'].includes(action));
  if (action === 'delivery-review') {
    const files = data.changedFiles ?? [];
    L.push('## Changed files', '', ...(files.length ? files : ['none']), '');
  }
  requirementsSection(L, data, action, !full && ['execute', 'delivery-review', 'completion'].includes(action));
  if (data.kitText) L.push(`## ${data.kitText.heading}`, '', data.kitText.body, '');
  if (action === 'plan-review') {
    L.push('## Research the plan relies on', '');
    const entries = data.research?.entries ?? [], cited = data.cited ?? [], start = L.length;
    for (const c of cited) {
      const e = entries.find(x => x.number === c);
      L.push(e ? `- #${c} ${e.kind} · outcome: ${e.outcome || '—'} · ${e.summary}${e.flag ? ' [sources changed]' : ''}` : `- #${c} missing`);
    }
    if (L.length === start) L.push('none');
    L.push('');
  }
  L.push(...rulesLines(data.projectRules));
  return L.join('\n');
}
