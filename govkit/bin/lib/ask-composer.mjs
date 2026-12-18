// Pure (no-I/O) owner-ask composer for intent, plan, reviewed, revised, and completion stops.
// Enforces the tight above-the-line vs. below-the-line boundary.
import {tierRank} from './profiles.mjs';
import {evaluateGates, isAllLowUnprotected} from './gates-core.mjs';

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const normLines = list => (list ?? []).map(collapse);

// ---- Kit text growth summary (kit-text R3, above the line)
const signed = n => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n)}`;
const pct = (change, before) => before > 0 ? `${signed(Math.round(change / before * 1000) / 10).replace(/^([+−]?)(\d+)$/, '$1$2.0')}%` : 'new';
const wordsFmt = n => `${n} word${n === 1 ? '' : 's'}`;
export const growthShown = sizes => !sizes?.files?.length ? [] : (all => [['### What this does to the size of kit text', '',
  `- All kit text: ${wordsFmt(all.wordsBefore)} now, ${wordsFmt(all.wordsAfter)} planned (${signed(all.wordsChange)} words, ${pct(all.wordsChange, all.wordsBefore)})`,
  ...sizes.files.map(f => `- ${f.file}: ${wordsFmt(f.wordsBefore)} now, ${wordsFmt(f.wordsAfter)} planned (${signed(f.wordsChange)} words, ${pct(f.wordsChange, f.wordsBefore)})`),
  ...(sizes.removed?.length ? ['', 'Removed to pay for it:', ...sizes.removed.map(r => `- ${r.file}: "${collapse(String(r.sentence).replace(/`/g, ''))}" (${wordsFmt(r.words)})`)] : [])].join('\n')])(sizes.kit ?? {wordsBefore: sizes.total.wordsBefore, wordsAfter: sizes.total.wordsAfter, wordsChange: sizes.total.wordsChange});

// ---- Plan / reviewed ask helpers
const RATINGS = ['low', 'middle', 'high'];
const FACTORS = ['risk', 'openness', 'reach'];
const WAYS = ['in-place', 'simple', 'ask-first', 'review-first'];
const LOWER = (a, b) => RATINGS[Math.min(RATINGS.indexOf(a), RATINGS.indexOf(b))];

const planPartOf = (plan, label) => { const m = plan?.meaning ?? {}, k = Object.keys(m).find(x => x.toLowerCase() === label.toLowerCase()); return k ? m[k] : ''; };
const LEVEL_HOW = { check: 'checked here, by the planner, that it is complete and consistent', review: 'by a fresh reviewer, who tests each risk and assumption it states', challenge: 'by a fresh reviewer, who also looks for a simpler or better way and for what would make it fail' };
export const PLAN_YES = 'The plan\'s tasks are written next, then reviewed, then built.';
export const SIMPLE_YES = 'It is built by a worker you can see, checked, merged and published as the project\'s policy says; no further ask is made.';

export function follows(input, gatesConfig) {
  const gates = gatesConfig ? evaluateGates(input?.gateSnapshot ?? input, gatesConfig) : null;
  const x = input ?? {}, isPlan = x.ratings !== undefined || x.review !== undefined, src = isPlan ? (x.ratings ?? {}) : x;
  const word = v => String(typeof v === 'object' && v !== null ? v.rating : v ?? '').toLowerCase(), rate = f => RATINGS.includes(word(src[f])) ? word(src[f]) : 'high';
  const pathLine = src.path, said = pathLine === true || (typeof pathLine === 'string' ? /^simple\b/i.test(pathLine) : Boolean(pathLine?.simple));
  const marked = Boolean(src.inPlace ?? x.inPlace) || (typeof pathLine === 'string' ? /^in[ \t-]+place\b/i.test(pathLine) : Boolean(pathLine?.inPlace));
  const requirementText = Boolean(x.requirementText), kitText = Boolean(x.kitText), hasRatings = isPlan ? Boolean(src.present) : FACTORS.some(f => src[f] !== undefined && src[f] !== '' && src[f] !== null) || said;
  if (!hasRatings) {
    const level = (isPlan ? x.review?.level : x.level) || 'review', open = level === 'challenge';
    return {...(gates ? {gates} : {}), rated: false, path: 'beyond', way: 'ask-first', inPlace: false, askFirst: true, planReview: {due: true, level}, research: 'as-today', freshDelivery: false, afterYes: PLAN_YES,
      holds: {simple: false, beyond: true, open, 'requirement-text': requirementText, 'kit-text': kitText, 'in-place': false, 'ask-first': true, 'review-first': false}};
  }
  const [risk, openness, reach] = FACTORS.map(rate);
  const gateBlocksSimple = Boolean(gates && (gates.protectedSurface?.protected || gates.byGate?.[3]?.mode === 'isolated' || (gates.byGate?.[7]?.mode === 'owner-accept' && (risk !== 'low' || reach !== 'low'))));
  const simple = !gateBlocksSimple && (said || (risk === 'low' && openness === 'low' && reach !== 'high')), open = openness !== 'low';
  const snapshot = x.gateSnapshot ?? x;
  const skipPlanReview = isAllLowUnprotected({...snapshot, ratings: {risk, openness, reach}}, gatesConfig);
  const research = {low: 'repository', middle: 'practice', high: 'alternatives'}[LOWER(openness, risk)];
  const freshDelivery = risk === 'high' || Boolean(gates && gates.byGate?.[6]?.mode === 'isolated');
  const inPlace = marked && simple && [risk, openness, reach].every(r => r === 'low') && !requirementText, way = inPlace ? 'in-place' : simple ? 'simple' : open ? 'ask-first' : 'review-first';
  const afterYes = {
    'in-place': 'After your yes: this session makes the edit on a branch of its own; the kit checks it against the files safe to edit in place and runs the project\'s check, then it is merged and published as the project\'s policy says, and you get a report that shows the change.',
    simple: 'After your yes: a planner writes the tasks and has them built by a worker; the result is checked, merged and published as the project\'s policy says, and you get a report. You are not asked again unless the plan needs something you did not approve.',
    'ask-first': `After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked${freshDelivery ? ' by a fresh session' : ''}, and you are asked to accept it.`,
    'review-first': `After your yes: the plan is written and a fresh reviewer reviews it; then you are asked once, on the reviewed plan, with what the review found. Nothing is built before that yes; then it is built and checked${freshDelivery ? ' by a fresh session' : ''}, and you are asked to accept it.`,
  }[way];
  return {...(gates ? {gates} : {}), rated: true, path: simple ? 'simple' : 'beyond', way, inPlace, askFirst: simple ? null : open, planReview: skipPlanReview ? {due: false, level: null} : {due: true, level: open ? 'challenge' : 'review'}, research, freshDelivery, afterYes,
    holds: {simple, beyond: !simple, open, 'requirement-text': requirementText, 'kit-text': kitText, 'in-place': inPlace, 'ask-first': !simple && open, 'review-first': !simple && !open}};
}
export const yesOf = plan => plan?.ratings?.present && follows(plan).path === 'simple' ? SIMPLE_YES : PLAN_YES;
export const reviewedAfterYes = (plan, {delivered = false} = {}) => delivered
  ? `After your yes: the work is already built and no further build is planned; it is checked${follows(plan).freshDelivery ? ' by a fresh session' : ''} and moves toward your final acceptance. This approval does not merge the change or grant a timing exception.`
  : `After your yes: it is built and checked${follows(plan).freshDelivery ? ' by a fresh session' : ''}, and you are asked to accept it. The plan is written and was reviewed before this ask.`;

const ratingsShown = (plan, reviewed = false, delivered = false) => {
  const k = plan.ratings, cap = f => f[0].toUpperCase() + f.slice(1);
  return ['### The ratings', '', ...FACTORS.map(f => `- ${cap(f)}: ${k[f].rating || 'missing'}${k[f].reason ? `: ${k[f].reason}` : ''}`), ...(k.path.simple ? [`- Path: simple, on your word${k.path.words ? `: ${k.path.words}` : ''}`] : []), ...(k.path.inPlace ? [`- Path: done in place, shown right by: ${k.path.check}`] : []), '', reviewed ? reviewedAfterYes(plan, {delivered}) : follows(plan).afterYes];
};

function workerMixLines(plan, slots = null) {
  const tasks = plan?.tasks ?? [], execCount = tasks.filter(t => t.profile?.name === 'executor').length;
  const strongTasks = tasks.filter(t => t.profile?.name === 'strong-executor'), exceptions = tasks.filter(t => t.profile?.name && tierRank(t.profile.name) >= 0);
  if (!execCount && !strongTasks.length && !exceptions.length) return [];
  const out = execCount || strongTasks.length ? [`Workers: ${execCount} executor, ${strongTasks.length} strong-executor`] : [];
  for (const t of strongTasks) out.push(`- task ${t.n}: strong-executor — ${t.profile.reason}`);
  for (const t of exceptions) {
    const s = slots?.[t.profile.name], tuple = s ? ` (${s.provider ?? 'unknown'}, ${s.model ?? 'unknown'}, ${s.thinking ?? 'default'})` : '';
    out.push(`- Exception: task ${t.n} on ${t.profile.name}${tuple} — ${t.profile.reason}`);
  }
  return out;
}
const executionExceptionsBlock = plan => { const ex = plan?.executionExceptions; return !ex || ex.none || !ex.text?.trim() ? [] : ['', '### Execution exceptions', '', ex.text.trim()]; };

// Above-the-line plan body: omits Parts affected, What changes where, Tasks, Kit text proof, and Research relied on.
export function planHow(plan, {reviewed = false, delivered = false, slots = null} = {}) {
  const part = (head, label) => { const t = planPartOf(plan, label); return t ? ['', `### ${head}`, '', t] : []; };
  const r = plan.review ?? {level: '', why: ''}, how = LEVEL_HOW[r.level] ? `${LEVEL_HOW[r.level]}.${r.why ? ` Why: ${r.why}` : ''}` : planPartOf(plan, 'Review');
  const mix = workerMixLines(plan, slots);
  return [delivered ? '### How it was built' : '### How it will be built', '', planPartOf(plan, 'Executive summary'),
    ...part('Simpler alternatives considered', 'Simpler alternatives considered'), ...part('Not included', 'Not included'), ...part('Risks and assumptions', 'Risks and assumptions'),
    ...executionExceptionsBlock(plan), ...(mix.length ? ['', ...mix] : []), '',
    ...(plan.ratings?.present ? ratingsShown(plan, reviewed, delivered) : [reviewed ? reviewedAfterYes(plan, {delivered}) : `How it is reviewed: ${how}`])].join('\n');
}

const yesBlock = (lines, next, way = '') => ['### If you say yes', '', ...lines.map(l => `- ${l}`), ...(next ? ['', `Recommended next step: ${next}`] : []), ...(way ? ['', way] : [])].join('\n');

export const NO_ACTIONS = 'None are needed beyond this change\'s own branch and the project\'s publishing setting.';
export const ACTIONS_ONLY = 'Only the actions listed above are taken; any other stops the work and is asked about alone.';
const actionsBlock = plan => {
  const list = (plan?.actions ?? []).map(a => collapse(a.replace(/`/g, ''))).filter(Boolean);
  return ['### Actions that need your yes', '', ...(list.length ? list.map((a, i) => `${i + 1}. ${a}`) : [NO_ACTIONS])].join('\n');
};

export const REVIEWED_YES = 'It is built next, then checked, and you are asked to accept it.';
const REVIEWED_DELIVERED_YES = 'The work is already built and no further build is planned; it is checked and moves toward your final acceptance. This approval does not merge the change or grant a timing exception.';
const choiceBlock = (plan, reviewed = false, delivered = false) => {
  const simple = plan?.ratings?.present && follows(plan).path === 'simple';
  const [one, two, four] = reviewed && delivered
    ? ['no further build is planned; the already-built work is checked and moves toward your final acceptance (this approval does not merge the change or grant a timing exception).', 'your yes is recorded and nothing moves forward until you say to go ahead.', 'the change is dropped without merging.']
    : reviewed
      ? ['it is built now, then checked, and you are asked to accept it.', 'your yes is recorded and nothing is built until you say to go ahead.', 'the change is dropped, and its plan and its review with it.']
      : [simple ? 'a worker builds it now, it is checked, merged and published as the project\'s policy says, and you get a report.' : 'the plan\'s tasks are written next, then reviewed, then built, and you are asked to accept it.', `your yes is recorded and ${simple ? 'nothing is built' : 'the tasks are written and reviewed, and then nothing is built'} until you say to go ahead.`, 'the change is dropped and nothing is recorded.'];
  return ['### Your choice', '', `1. Approve and begin (recommended): ${one}`, `2. Approve and hold: ${two}`, '3. Revise: nothing is recorded; tell me what to change.', `4. Withdraw: ${four}`, '', 'Say yes to approve and begin.'].join('\n');
};
const asksEnd = (plan, lines, next, reviewed = false, delivered = false) => [actionsBlock(plan), yesBlock([...lines, ACTIONS_ONLY], next), choiceBlock(plan, reviewed, delivered)];

export const DECISIONS_HEAD = '### Decisions for you';
const DECISIONS_SAID = 'A yes to the plan takes the recommended choice of each; say which you want otherwise.';
export function decisionsShown(plan) {
  const mine = (plan?.decisions ?? []).filter(d => String(d.ask ?? '').trim()), one = s => collapse(String(s ?? '').replace(/`/g, ''));
  if (!mine.length) return [];
  return [[DECISIONS_HEAD, '', DECISIONS_SAID, ...mine.flatMap((d, i) => ['', `**${i + 1}. ${one(d.ask)}**`, '', `- Recommended: ${one(d.choice)}`, `- Other options, not recommended: ${one(d.rejected)}`, `- Why: ${one(d.why)}`])].join('\n')];
}

export function planShown(plan, {sizes, slots = null} = {}) {
  return [...decisionsShown(plan), planHow(plan, {slots}), ...growthShown(sizes), ...asksEnd(plan, [yesOf(plan)])].join('\n\n');
}

const SETTLED_SAID = {corrected: 'Corrected', accepted: 'Accepted', narrowed: 'Narrowed', rejected: 'Not taken up', dropped: 'Dropped', open: 'Still open'};
export function reviewShown(review, {delivered = false} = {}) {
  const part = (text, key) => new RegExp(` · ${key}: (.*?)(?= · (?:evidence|touches|why): |$)`).exec(text)?.[1] ?? '', clean = s => collapse(String(s ?? '').replace(/`/g, ''));
  const found = (review?.findings ?? []).filter(f => f.status !== 'note'), notes = Number(review?.notes ?? (review?.findings ?? []).filter(f => f.status === 'note').length) || 0;
  const lines = found.flatMap((f, i) => {
    const text = String(f.text ?? ''), why = clean(part(text, 'why'));
    return [`${i + 1}. Found: ${clean(text.split(' · evidence: ')[0].split(' · touches: ')[0].split(' · why: ')[0])}`, `   ${SETTLED_SAID[f.status] ?? clean(f.status)}${why ? `: ${why}` : '.'}`];
  });
  return ['### What the review found', '', `A fresh reviewer reviewed this plan before you were asked. ${found.length ? `It raised ${found.length === 1 ? 'one point' : `${found.length} points`}; what was done about ${found.length === 1 ? 'it' : 'each'} is below, and the plan above is the plan as it now stands.` : 'It found nothing to put right.'}`,
    ...(lines.length ? ['', ...lines] : []), ...(notes ? ['', `It also left ${notes === 1 ? 'one note' : `${notes} notes`}${delivered ? '' : ' for the build'}, which ${notes === 1 ? 'changes' : 'change'} nothing you are asked to approve.`] : [])].join('\n');
}

export function reviewedShown(plan, review, {sizes, delivered = false, slots = null} = {}) {
  return [...decisionsShown(plan), planHow(plan, {reviewed: true, delivered, slots}), ...growthShown(sizes), reviewShown(review, {delivered}), ...asksEnd(plan, [delivered ? REVIEWED_DELIVERED_YES : REVIEWED_YES], '', true, delivered)].join('\n\n');
}

// ---- Intent ask
const OPS = {add: 'Added', change: 'Changed', remove: 'Removed'};
const scenarioBlock = (s, tag = '') => [`##### Scenario: ${s.name}${tag}`, ...normLines(s.when).map(w => `- WHEN ${w}`), ...normLines(s.then).map(t => `- THEN ${t}`)];
const normName = s => collapse(String(s ?? '')).toLowerCase();
const normScenario = s => ({name: collapse(s.name), when: (s.when ?? []).map(collapse), then: (s.then ?? []).map(collapse)});
const scenEqual = (a, b) => normName(a.name) === normName(b.name) && JSON.stringify([normLines(a.when), normLines(a.then)]) === JSON.stringify([normLines(b.when), normLines(b.then)]);

function localScenarioDiff(before = [], after = []) {
  const queues = new Map();
  for (const s of (before ?? []).map(normScenario)) { const k = normName(s.name); if (!queues.has(k)) queues.set(k, []); queues.get(k).push(s); }
  const unchanged = [], changed = [], added = [], removed = [];
  for (const now of (after ?? []).map(normScenario)) {
    const queue = queues.get(normName(now.name));
    if (!queue?.length) { added.push(now); continue; }
    const was = queue.shift();
    if (scenEqual(was, now)) unchanged.push(now); else changed.push({was, now});
  }
  for (const queue of queues.values()) removed.push(...queue);
  return {unchanged, added, changed, removed};
}

function localRequirementDelta(capability, ops = [], before = null) {
  return (ops ?? []).map(op => {
    const old = op.op === 'add' ? null : (before ?? []).find(r => r.n === op.n) ?? null;
    const base = {capability, op: op.op, n: op.n ?? null, name: op.name, sentence: op.sentence ?? '', oldName: old?.name ?? '', oldSentence: old?.sentence ?? '', reason: op.reason ?? '', raw: op.raw ?? '', before: old, beforeKnown: op.op === 'add' ? true : !!old && !old.removed};
    if (op.op === 'add') return {...base, ...localScenarioDiff([], op.scenarios), beforeKnown: true};
    if (op.op === 'remove') return {...base, unchanged: [], added: [], changed: [], removed: (old?.scenarios ?? []).map(normScenario)};
    return {...base, ...localScenarioDiff(old?.scenarios ?? [], op.scenarios ?? [])};
  });
}

function requirementDeltaBody(d) {
  if (d.op === 'add' || !d.beforeKnown) return d.raw;
  if (d.op === 'remove') {
    const lines = [`#### Requirement: ${d.name} (R${d.n})`];
    if (d.reason) lines.push('', `Because ${d.reason}.`);
    for (const s of d.removed) lines.push('', ...scenarioBlock(s, ' (removed)'));
    return lines.join('\n');
  }
  const nameChanged = collapse(d.name) !== collapse(d.oldName), sentenceChanged = collapse(d.sentence) !== collapse(d.oldSentence);
  if (!d.added.length && !d.changed.length && !d.removed.length && !nameChanged && !sentenceChanged) return '';
  const lines = [`#### Requirement: ${d.name} (R${d.n})`];
  if (d.sentence) lines.push('', d.sentence);
  for (const s of d.added) lines.push('', ...scenarioBlock(s));
  for (const {was, now} of d.changed) lines.push('', ...scenarioBlock(now), '', ...scenarioBlock(was, ' (deleted)'));
  for (const s of d.removed) lines.push('', ...scenarioBlock(s, ' (removed)'));
  return lines.join('\n');
}

export const FOLLOW_UPS_HEAD = '### Follow-ups taken up';
export function followUpsShown(followUps) {
  const clean = s => collapse(String(s ?? '').replace(/`/g, '')), takeUps = followUps?.takeUps ?? [];
  if (!takeUps.length) return [];
  return [[FOLLOW_UPS_HEAD, '', ...takeUps.map(f => {
    const target = f.followUp?.for ? ` · for ${clean(f.followUp.for)}` : '', summary = clean(f.followUp?.summary ?? '');
    return `- ${f.id}${target}${summary ? ` · ${summary}` : ''} · taken up by item ${f.item}`;
  })].join('\n')];
}

export function startingItems({items = [], start} = {}) {
  if (start === undefined) return items.slice(0, 1);
  const selected = new Set(Array.isArray(start) ? start : String(start).split(',').map(id => id.trim()));
  return items.filter(it => selected.has(it.id));
}

function updatedItemBlock(it, i, total, {number, mark, text, part, whole, starting, baseline}) {
  const p = it.prior, norm = s => collapse(text(s)), sameList = (a, b) => JSON.stringify(a ?? []) === JSON.stringify(b ?? []);
  const deps = (it.dependsOn ?? []).map(d => number.has(d) ? `item ${number.get(d)}` : d);
  const meta = [];
  if (norm(it.title) !== norm(p.title)) meta.push(`- Title updated from: ${text(p.title)}`);
  if (!sameList(it.capabilities, p.capabilities)) meta.push(`- Capability (updated): ${(it.capabilities ?? []).map(mark).join(', ')}`);
  if (!sameList(it.dependsOn, p.dependsOn)) meta.push(`- Depends on (updated): ${deps.length ? deps.join(', ') : 'nothing'}`);
  const fields = [['Purpose', 'purpose'], ['Why', 'why'], ['What changes', 'whatChanges'], ['Definition of Done', 'definitionOfDone'], ['You will see', 'see'], ['Not included', 'notIncluded']];
  const changed = [], unchanged = [];
  for (const [label, key] of fields) {
    if (norm(it[key]) !== norm(p[key])) changed.push(...part(`${label} (updated)`, it[key]));
    else if (text(it[key])) unchanged.push(label);
  }
  const opsChanged = JSON.stringify(it.capabilityOps ?? []) !== JSON.stringify(p.capabilityOps ?? []);
  const before = it.before ?? baseline[it.id] ?? null;
  const reqDeltas = opsChanged ? (whole && starting.has(it)
    ? (it.capabilityOps ?? []).flatMap(c => (c.ops ?? []).map(o => {
        const d = localRequirementDelta(c.name, [o], before?.[c.name] ?? null)[0], body = requirementDeltaBody(d);
        return text(body) ? part(`${OPS[d.op] ?? d.op} requirement, in ${c.name}`, body) : [];
      }).flat())
    : ['', '**Requirements (updated)**', '', `Updated requirements in ${(it.capabilityOps ?? []).filter(c => (c.ops ?? []).length).map(c => c.name).join(', ') || 'none'}.`]) : [];
  if (!opsChanged && (it.capabilityOps ?? []).some(c => (c.ops ?? []).length)) unchanged.push('Requirements');
  const head = `### Item ${i + 1} of ${total}: ${text(it.title)} (updated)`;
  if (!meta.length && !changed.length && !reqDeltas.length) {
    const note = it.followUpsAdded
      ? 'Existing item — scope, requirements, and dependencies are unchanged; only its linked follow-ups are updated below.'
      : 'Existing item — no changes to scope, requirements, or dependencies.';
    return [head, '', note].join('\n');
  }
  const tail = unchanged.length ? ['', `Unchanged sections omitted: ${unchanged.join(', ')}.`] : [];
  return [head, ...(meta.length ? ['', ...meta] : []), ...changed, ...reqDeltas, ...tail].join('\n');
}

export function intentParts({items = [], newCapabilities = [], existing = [], next = '', planner = '', whole = false, start, followUps, baseline = {}} = {}) {
  const number = new Map(items.map((it, i) => [it.id, i + 1])), fresh = new Set(newCapabilities.map(c => c.name)), old = new Set(existing), blocks = [];
  const mark = n => `${n} (${old.has(n) || !fresh.has(n) ? 'existing' : 'new'})`, text = s => String(s ?? '').trim();
  for (const c of newCapabilities.filter(c => !old.has(c.name))) blocks.push(['### New capability: ' + c.name, '', text(c.whatItIs)].join('\n'));
  const starting = new Set(startingItems({items, start}));
  items.forEach((it, i) => {
    const deps = (it.dependsOn ?? []).map(d => number.has(d) ? `item ${number.get(d)}` : d);
    const part = (head, body) => text(body) ? ['', `**${head}**`, '', text(body)] : [];
    if (it.prior) { blocks.push(updatedItemBlock(it, i, items.length, {number, mark, text, part, whole, starting, baseline})); return; }
    const before = it.before ?? baseline[it.id] ?? null;
    const deltas = whole && starting.has(it) ? (it.capabilityOps ?? []).flatMap(c => (c.ops ?? []).map(o => {
      const d = localRequirementDelta(c.name, [o], before?.[c.name] ?? null)[0], body = requirementDeltaBody(d);
      return text(body) ? part(`${OPS[d.op] ?? d.op} requirement, in ${c.name}`, body) : [];
    }).flat()) : [];
    const headerLines = [`### Item ${i + 1} of ${items.length}: ${text(it.title)}`, '', `- Capability: ${(it.capabilities ?? []).map(mark).join(', ')}`, `- Depends on: ${deps.length ? deps.join(', ') : 'nothing'}`];
    blocks.push([...headerLines, ...part('Purpose', it.purpose), ...part('Why', it.why), ...part('What changes', it.whatChanges), ...part('Definition of Done', it.definitionOfDone), ...part('You will see', it.see), ...part('Not included', it.notIncluded), ...part('Ratings & models', it.ratingsAndModels), ...deltas].join('\n'));
  });
  blocks.push(...followUpsShown(followUps));
  if (text(planner)) blocks.push(text(planner));
  const created = newCapabilities.filter(c => !old.has(c.name)).map(c => c.name);
  const yes = [`The wanted ${items.length === 1 ? 'item is' : 'items are'} recorded${items.length > 1 ? ', in this order' : ''}: ${items.map((it, i) => `item ${i + 1}, ${text(it.title)} (${it.id})`).join('; ')}.`,
    ...(created.length ? [`New ${created.length === 1 ? 'capability' : 'capabilities'} recorded: ${created.join(', ')}.`] : [])];
  return {blocks, yes, next: text(next)};
}

export const firstLookLine = look => `First look (a first guess): ${FACTORS.map(f => `${f} ${look?.[f]?.rating ?? '?'}`).join(', ')}.`;
export function researchLine(look) {
  const how = follows({risk: look?.risk?.rating, openness: look?.openness?.rating, reach: look?.reach?.rating}).research;
  return `Research goes ${{repository: 'as far as the repository and the project\'s own evidence', practice: 'to the repository, the project\'s own evidence and the established practice outside it', alternatives: 'to the repository, the project\'s own evidence, the options found outside it, and a look for a better way'}[how]}.`;
}
export const phaseOneRatingsOf = record => record?.phaseOneRatings ?? record?.firstLook;
export const phaseOneRatingsLine = ratings => ['### Ratings for what starts now', '', ...FACTORS.map(f =>
  `- ${f[0].toUpperCase() + f.slice(1)}: ${ratings[f]?.rating ?? 'missing'}${ratings[f]?.reason ? `: ${ratings[f].reason}` : ''}`)].join('\n');
const lookBlock = spec => spec.phaseOneRatings ? [phaseOneRatingsLine(spec.phaseOneRatings)] : spec.firstLook ? [firstLookLine(spec.firstLook)] : [];

export const inPlaceEligible = (ratings, items) => FACTORS.every(f => (ratings?.[f]?.rating ?? ratings?.[f]) === 'low')
  && items.length > 0 && !items.some(it => (it.capabilityOps ?? it.capabilities ?? []).some(c => c.ops?.length));

export function wayOfLook(spec) {
  const look = phaseOneRatingsOf(spec);
  if (WAYS.includes(spec?.way)) return spec.way;
  if (!look || !FACTORS.every(f => RATINGS.includes(look[f]?.rating))) return null;
  return follows({risk: look.risk.rating, openness: look.openness.rating, reach: look.reach.rating,
    inPlace: Boolean(spec.inPlace) && inPlaceEligible(look, startingItems(spec))}).way;
}

export const WAY_SAID = {
  'in-place': 'as work small enough to do in place. This session makes the edit itself, on a branch of its own. The edit is checked against the files the project lists as safe to edit in place, the project\'s check is run, and it is merged and published as the project\'s policy says, with no further ask. You are next told when it is merged, in a report that shows the change.',
  simple: 'as simple work. It is planned, built, checked, merged and published as the project\'s policy says, with no further ask, and reported. You are next told when it is merged, in its report. You are asked before that only if its plan needs something this ask does not show.',
  'ask-first': 'as larger work with a design choice. Its plan is written, and you are next asked on that plan, before its review, with the decisions that are yours first. Nothing is built before that yes.',
  'review-first': 'as larger work with no design choice. Its plan is written and a fresh reviewer reviews it. You are next asked once, on the reviewed plan, with what the review found. Nothing is built before that yes.',
};
export function wayLine(way, count = 1, positions = [1]) {
  if (!WAY_SAID[way]) return '';
  const head = count <= 1 ? 'How it goes' : positions.length === 1
    ? `How item ${positions[0]} goes, the one to begin on` : `How items ${positions.join(', ')} go, the ones to begin on`;
  return `${head}: ${WAY_SAID[way]}`;
}

export const NO_ACTIONS_KNOWN = 'None is known to be needed beyond this change\'s own branch and the project\'s publishing setting.';
const KNOWN_LATER = 'You are asked about these again with the plan, and none is taken before that yes.';
const knownActionsBlock = list => {
  const known = (list ?? []).map(a => collapse(String(a).replace(/`/g, ''))).filter(Boolean);
  return ['### Actions that need your yes', '', ...(known.length ? known.map((a, i) => `${i + 1}. ${a}`) : [NO_ACTIONS_KNOWN])].join('\n');
};

export function intentShown(spec = {}) {
  const way = wayOfLook(spec), once = way === 'simple' || way === 'in-place', p = intentParts({...spec, whole: once});
  const known = once ? [knownActionsBlock(spec.actions)] : (spec.actions ?? []).length ? [`${knownActionsBlock(spec.actions)}\n\n${KNOWN_LATER}`] : [];
  const ordering = (spec.items ?? []).length > 1 && spec.ordering ? [`### Ordering\n\n${String(spec.ordering).trim()}`] : [];
  const ratingsModels = spec.ratingsAndModels ? [`### Ratings & models\n\n${String(spec.ratingsAndModels).trim()}`] : [];
  const projection = spec.gatesConfig ? [`### Projected gates\n\n${follows(spec.gateSnapshot ?? {}, spec.gatesConfig).gates.trace}`] : [];
  return [...lookBlock(spec), ...ratingsModels, ...p.blocks, ...ordering, ...known, ...projection, yesBlock([...p.yes, ...(once ? [ACTIONS_ONLY] : [])], p.next, wayLine(way, (spec.items ?? []).length, startingItems(spec).map(it => spec.items.indexOf(it) + 1)))].join('\n\n');
}

export function askShown(spec, plan, {sizes, slots = null} = {}) {
  const p = intentParts(spec);
  return [...lookBlock(spec), ...p.blocks, ...decisionsShown(plan), planHow(plan, {slots}), ...growthShown(sizes), ...asksEnd(plan, [...p.yes, yesOf(plan)], p.next)].join('\n\n');
}

// ---- Diff-only revisedShown
const ABOVE_THE_LINE_SECTIONS = ['Executive summary', 'Actions that need a yes', 'Simpler alternatives considered', 'Risks and assumptions', 'How each scenario is shown', 'Not included', 'Execution exceptions'];
const meaningBody = (plan, label) => {
  if (label === 'Execution exceptions') return String(plan?.executionExceptions?.text ?? '').trim();
  const key = Object.keys(plan?.meaning ?? {}).find(k => k.toLowerCase() === label.toLowerCase());
  return key ? String(plan.meaning[key] ?? '').trim() : '';
};
const askedDecisions = plan => (plan?.decisions ?? []).filter(d => String(d?.ask ?? '').trim());
const decisionKey = d => JSON.stringify([d.title, d.ask, d.choice, d.why, d.rejected].map(collapse));
const nonEmptyLines = text => String(text ?? '').split('\n').map(l => l.trimEnd()).filter(l => l.trim());

function diffSectionBody(prevText, currText) {
  const prev = nonEmptyLines(prevText), curr = nonEmptyLines(currText);
  const prevSet = new Set(prev.map(collapse)), currSet = new Set(curr.map(collapse));
  const added = curr.filter(l => !prevSet.has(collapse(l)));
  const removed = prev.filter(l => !currSet.has(collapse(l)));
  const lines = [
    ...added,
    ...removed.map(l => `Removed: ${l.replace(/^- /, '')}`),
  ];
  return lines.join('\n') || '(removed)';
}

export function composeRevisedShown(a, b, changedSet, opts = {}) {
  const blocks = [], unchanged = [];
  const showSection = (heading, body) => blocks.push([`#### ${heading}`, '', body].join('\n'));
  if (changedSet.has('Items')) showSection('Items', `Items: ${(b.items ?? []).join(', ')}`);
  else if ((a.items ?? []).length || (b.items ?? []).length) unchanged.push('Items');
  for (const label of ABOVE_THE_LINE_SECTIONS) {
    const prev = meaningBody(a, label), curr = meaningBody(b, label);
    const moved = label === 'Execution exceptions' ? collapse(prev) !== collapse(curr) : changedSet.has(label);
    if (moved) showSection(label, diffSectionBody(prev, curr));
    else if (collapse(prev) || collapse(curr)) unchanged.push(label);
  }
  const before = new Map(askedDecisions(a).map(d => [d.title, decisionKey(d)]));
  const after = askedDecisions(b);
  const changedOwners = after.filter(d => before.get(d.title) !== decisionKey(d));
  const goneOwners = askedDecisions(a).filter(d => !after.some(x => x.title === d.title));
  if (changedOwners.length || goneOwners.length) {
    const dblocks = changedOwners.length ? decisionsShown({decisions: changedOwners}) : [];
    if (dblocks.length) blocks.push(...dblocks);
    if (goneOwners.length) blocks.push([DECISIONS_HEAD, '', ...goneOwners.map(d => `- Removed: ${collapse(String(d.title))}`)].join('\n'));
  } else if (after.length || askedDecisions(a).length) unchanged.push('Decisions (one put to the owner, with its Ask line)');
  if (typeof opts?.recheck === 'string' && opts.recheck.trim()) blocks.push(['### Re-check', '', opts.recheck.trim()].join('\n'));
  const growth = growthShown(opts?.sizes);
  if (growth.length) blocks.push(...growth);
  const prevMix = workerMixLines(a, opts?.slots).join('\n'), currMix = workerMixLines(b, opts?.slots).join('\n');
  if (currMix && currMix !== prevMix) blocks.push(currMix);
  const lines = [...(blocks.length ? blocks : ['No protected section changed.'])];
  if (unchanged.length) lines.push(`Unchanged protected sections: ${unchanged.join(', ')}.`);
  return lines.join('\n\n');
}

// ---- Completion ask (above the line: Diff summary, What the agent proved, Human acceptance, kit-text growth, Follow-ups raised, What acceptance does)
export function completionShown(spec = {}) {
  const delivery = spec.delivery ?? spec.plan?.delivery ?? {}, blocks = [];
  const diffSummary = String(spec.diffSummary ?? delivery.diffSummary ?? '').trim(), proved = String(spec.proved ?? delivery.proved ?? '').trim();
  if (diffSummary) blocks.push(['### Diff summary', '', diffSummary].join('\n'));
  if (proved) blocks.push(['### What the agent proved', '', proved].join('\n'));
  const rawAcceptance = spec.humanAcceptance ?? delivery.humanAcceptance ?? '';
  if (Array.isArray(rawAcceptance)) {
    const ownerOnly = rawAcceptance.filter(r => !r?.confirmedBy || String(r.confirmedBy).toLowerCase() === 'owner');
    if (ownerOnly.length) blocks.push(['### Human acceptance', '', ...ownerOnly.map((r, i) => typeof r === 'string' ? `${i + 1}. ${r}` : `${i + 1}. ${r.check ?? r.scenario ?? r.text}${r.expected ? ` — ${r.expected}` : ''}`)].join('\n'));
  } else if (String(rawAcceptance).trim()) blocks.push(['### Human acceptance', '', String(rawAcceptance).trim()].join('\n'));
  blocks.push(...growthShown(spec.sizes));
  const followUps = spec.followUpsRaised ?? delivery.followUpsRaised ?? [];
  if (Array.isArray(followUps)) {
    const raised = followUps.filter(f => !f?.unrelated);
    if (raised.length) blocks.push(['### Follow-ups raised', '', ...raised.map(f => typeof f === 'string' ? `- ${f}` : `- ${f.id}${f.summary ? ` · ${collapse(f.summary)}` : ''}`)].join('\n'));
  } else if (String(followUps).trim() && !/^none$/i.test(String(followUps).trim())) blocks.push(['### Follow-ups raised', '', String(followUps).trim()].join('\n'));
  const acceptanceDoes = String(spec.whatAcceptanceDoes ?? delivery.whatAcceptanceDoes ?? '').trim();
  if (acceptanceDoes) blocks.push(['### What acceptance does', '', acceptanceDoes].join('\n'));
  return blocks.join('\n\n');
}
