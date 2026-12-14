// The ledger primitives: parse and write back, new entries, validation, append-only, listing.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {footEntry} from '../../govkit/bin/lib/foot.mjs';
import {parseLedger, serializeLedger, newEntry, validateEntry, appendEntry, appendOnly, listEntries, entryDef, sectionsFor, HEADER_KEYS, REQUIRED} from '../../govkit/bin/lib/records.mjs';
import {purposeFile, itemFile, requirementsFile, planFile, planLedger, draftsDir, recordOf, followUpFile, GOVERNANCE_LEDGER, RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const HEADER = {action: 'planning', route: 'next', date: '2026-12-03', session: 's1', authority: 'none needed', base: 'abc1234', summary: 'one line'};

// A draft with every required value and every section filled.
function filled(record, kind, extra = {}) {
  const made = newEntry(kit, record, kind, {...HEADER, ...extra}), at = made.indexOf('\n## Record\n'), foot = at < 0 ? '' : made.slice(at);   // a record with a foot keeps it last
  const out = [];
  for (const l of (at < 0 ? made : made.slice(0, at)).split('\n')) {
    if (/^## /.test(l)) out.push(l, `Filled for ${l.slice(3)}.`);
    else if (!l.startsWith('>')) out.push(l);   // the instructions go; the answers are written
  }
  return out.join('\n').replace(/\n+$/, '\n') + foot;
}
const parsed = text => (/^entry:/.test(text) ? parseLedger(text).entries[0] : footEntry(text));

test('a ledger round-trips byte for byte', () => {
  const text = '# Title\n\nsome words\n\n---\n\nentry: 1\nkind: approval\n\n## A\nx\n\n---\n\nentry: 2\nkind: approval\n\n## A\ny\n\n---\n\nentry: 3\nkind: approval\n\n## A\nz\n';
  const l = parseLedger(text);
  assert.equal(l.title, '# Title\n\nsome words');
  assert.equal(l.entries.length, 3);
  assert.equal(serializeLedger(l), text);
  const bare = text.split('\n\n---\n\n').slice(1).join('\n\n---\n\n');
  assert.equal(serializeLedger(parseLedger(bare)), bare);
  assert.deepEqual(parseLedger(''), {title: '', entries: []});
  assert.deepEqual(parseLedger(undefined), {title: '', entries: []});
});

test('appendEntry numbers 1 then 2 and leaves earlier bytes alone', () => {
  const one = appendEntry('', newEntry(kit, 'research', 'question', HEADER));
  assert.equal(parsed(one).number, 1);
  const two = appendEntry(one, newEntry(kit, 'research', 'question', HEADER));
  assert.ok(two.startsWith(one));
  assert.deepEqual(parseLedger(two).entries.map(e => e.number), [1, 2]);
  assert.equal(serializeLedger(parseLedger(two)), two);
  const titled = appendEntry('# Title\n', newEntry(kit, 'research', 'question', HEADER));
  assert.equal(parseLedger(titled).entries[0].number, 1);
});

test('a new entry reports what is unfilled; a filled one reports nothing', () => {
  const draft = parsed(newEntry(kit, 'research', 'question', {action: 'planning'}));
  const msgs = validateEntry(kit, draft);
  for (const k of ['route', 'date', 'session', 'base', 'summary']) assert.ok(msgs.some(m => m.includes(`"${k}"`)), k);
  assert.ok(!msgs.some(m => m.includes('"entry"')), 'a draft number is allowed');
  for (const h of entryDef(kit, 'research', 'question').sections) assert.ok(msgs.some(m => m.includes(h)), h);
  assert.deepEqual(validateEntry(kit, parsed(filled('research', 'question', {status: 'open', concerns: 'notes'}))), []);
  assert.deepEqual(validateEntry(kit, parsed(filled('plan-ledger', 'approval', {approved: 'meaning', plan: 'p', checked: '2026-12-05T00:00:00.000Z', recorded: '2026-12-05T00:00:01.000Z'}))), []);
  assert.deepEqual(REQUIRED.filter(k => !HEADER_KEYS.includes(k)), []);
  assert.ok(!HEADER_KEYS.includes('capability') && !REQUIRED.includes('capability'), 'the header has no capability line');
});

test('a draft shows the words a writer chooses from on the field line, and a command-filled field stays blank', () => {
  const draft = newEntry(kit, 'plan-ledger', 'evidence', {action: 'execute'});
  assert.match(draft, /^outcome: <done \| partly done \| blocked>$/m);
  assert.match(validateEntry(kit, parsed(draft)).join('\n'), /"outcome" still holds a placeholder: <done \| partly done \| blocked>/);
  assert.match(validateEntry(kit, parsed(draft.replace(/^outcome:.*$/m, 'outcome: delivered'))).join('\n'), /"outcome" is "delivered"; it must be one of done \| partly done \| blocked/);
  assert.match(newEntry(kit, 'plan-ledger', 'completion', {action: 'completion'}), /^outcome:$/m);
});

test('an item entry: its header and status are checked; its body is left to checkItem', () => {
  const item = newEntry(kit, 'items', 'item', {...HEADER, summary: '', status: 'wanted'});
  assert.ok(validateEntry(kit, parsed(item)).some(m => /"summary"/.test(m)), 'an empty summary is reported');
  const body = '# One line\n\n## Why\nx\n\n## Capability: notes\n\n### Added requirements\n\n#### Requirement: A\nB.\n\n##### Scenario: S\n- WHEN a\n- THEN b\n';
  const ok = body + item.slice(item.indexOf('\n## Record')).replace(/^- summary:$/m, '- summary: one line');
  assert.deepEqual(validateEntry(kit, parsed(ok)), [], 'sections that vary are not compared with the template');
  assert.ok(validateEntry(kit, parsed(ok.replace('- status: wanted', '- status: maybe'))).some(m => /"status"/.test(m)));
});

test('an unknown kind, a wrong heading order, a bad enum value and a placeholder are each reported', () => {
  const ok = filled('research', 'question', {status: 'open'});
  assert.ok(validateEntry(kit, parsed(ok.replace('kind: question', 'kind: nonsense'))).some(m => /nonsense/.test(m)));
  const swapped = ok.replace('## Question', '## TMP').replace('## Where to look', '## Question').replace('## TMP', '## Where to look');
  assert.ok(validateEntry(kit, parsed(swapped)).some(m => /out of the template's order/.test(m)));
  const f = filled('follow-ups', 'follow-up', {for: 'capability', 'seen-in': 'direct work', status: 'offered', note: 'n'});
  assert.deepEqual(validateEntry(kit, parsed(f)), []);
  assert.ok(validateEntry(kit, parsed(f.replace('- status: offered', '- status: maybe'))).some(m => /"status"/.test(m) && /offered/.test(m)));
  assert.ok(validateEntry(kit, parsed(ok.replace('route: next', 'route: <the route>'))).some(m => /placeholder/.test(m)));
  assert.ok(validateEntry(kit, parsed(ok.replace('session: s1', 'extra: 1\nsession: s1'))).some(m => /"extra"/.test(m)));
});

const ledger = (status = 'open', task = '- [open] first') => {
  const e = n => `entry: ${n}\nkind: report\nrecord: research\ndate: 2026-12-0${n}\nsummary: sum ${n}\nstatus: ${status}\n\n## Answer\nline\n${task}\n`;
  return `# T\n\n---\n\n${e(1)}\n---\n\n${e(2)}`;
};

test('appendOnly accepts growth, status and bracket changes; reports edits and removals', () => {
  const old = ledger();
  assert.deepEqual(appendOnly(old, appendEntry(old, newEntry(kit, 'research', 'question', HEADER))), []);
  assert.deepEqual(appendOnly(old, old.replace('status: open', 'status: answered')), []);
  assert.deepEqual(appendOnly(old, old.replace('- [open] first', '- [done] first · settled: yes')), []);
  assert.equal(appendOnly(old, old.replace('line', 'edited')).length, 1);
  assert.ok(appendOnly(old, old.replace('summary: sum 1', 'summary: other')).some(m => /header/.test(m)));
  const without = old.split('\n\n---\n\n').slice(0, 2).join('\n\n---\n\n');
  assert.ok(appendOnly(old, without).some(m => /entry 2/.test(m)));
});

test('listEntries gives the summaries', () => {
  const l = listEntries(ledger());
  assert.deepEqual(l.map(e => [e.number, e.kind, e.date, e.summary, e.status]), [[1, 'report', '2026-12-01', 'sum 1', 'open'], [2, 'report', '2026-12-02', 'sum 2', 'open']]);
  assert.equal('status' in listEntries('entry: 1\nkind: x\n')[0], false);
});

test('paths name branches and folders, and refuse bad names', () => {
  assert.equal(purposeFile('a-1'), 'capabilities/a-1/purpose.md');
  assert.equal(itemFile('alpha'), 'items/alpha.md');
  assert.equal(requirementsFile('a-1'), 'capabilities/a-1.md');
  assert.equal(planFile('p'), 'plans/p/plan.md');
  assert.equal(planLedger('p'), 'plans/p/ledger.md');
  assert.equal(draftsDir('p'), '.govkit/drafts/plan-p');
  assert.deepEqual([GOVERNANCE_LEDGER, RESEARCH_FILE], ['ledger.md', 'research.md']);
  assert.equal(recordOf(GOVERNANCE_LEDGER)?.record, 'governance-ledger');
  assert.equal(recordOf(RESEARCH_FILE)?.record, 'research');
  assert.deepEqual(recordOf('plans/p/ledger.md'), {record: 'plan-ledger', plan: 'p'});
  assert.deepEqual(recordOf(followUpFile('f1')), {record: 'follow-ups'});
  assert.equal(recordOf('items/alpha.md'), null, 'an item is an artifact, not a ledger');
  assert.equal(recordOf('capabilities/a/purpose.md'), null, 'a purpose is an artifact, not a ledger');
  assert.throws(() => itemFile('Bad Name'));
  assert.throws(() => planFile('../x'));
});

test('appendOnly reports a changed title block and a change of trailing spaces', () => {
  const old = ledger();
  assert.ok(appendOnly(old, old.replace('# T', '# Other')).some(m => /title/.test(m)));
  assert.deepEqual(appendOnly('', old), []);
  const sp = old.replace('line\n- [open] first\n\n---', 'line\n- [open] first\nfoo  \n\n---');
  assert.equal(appendOnly(sp, sp.replace('foo  ', 'foo')).length, 1);
});

test('validateEntry reports empty template keys and placeholders inside values, but not an empty note', () => {
  const ev = filled('plan-ledger', 'evidence', {plan: 'p'}).replace(/^outcome:.*$/m, 'outcome:');
  assert.ok(validateEntry(kit, parsed(ev)).some(m => /"outcome"/.test(m)));
  const pr = filled('plan-ledger', 'plan-review', {plan: 'p'}).replace(/^meaning-unchanged:.*$/m, 'meaning-unchanged: <yes, no, or "wording: " and the reason> (written by the command)');
  assert.ok(validateEntry(kit, parsed(pr)).some(m => /meaning-unchanged/.test(m)));
  const f = filled('follow-ups', 'follow-up', {for: 'capability', 'seen-in': 'direct work', status: 'offered'}).replace(/^- note:.*$/m, '- note:');
  assert.deepEqual(validateEntry(kit, parsed(f)), []);
});

test('appendEntry accepts exactly one entry with no title', () => {
  const e = newEntry(kit, 'research', 'question', HEADER);
  assert.throws(() => appendEntry('', '# Title\n\n---\n\n' + e));
  assert.throws(() => appendEntry('', e + '\n---\n\n' + e));
  assert.throws(() => appendEntry('', 'entry: 1\nnot a header\n'));
});

test('a re-check in the planner\'s context may be the short entry; an independent review keeps the full template', () => {
  const short = (reviewer, kind = 'plan-review') => {
    const full = filled('plan-ledger', kind, {plan: 'p', reviewer, 'meaning-unchanged': 'yes'});
    return full.slice(0, full.indexOf('\n\n')) + '\n\n## What was corrected\nThe tasks.\n\n## Checked against\nThe earlier findings.\n\n## Findings\nnone\n';
  };
  for (const kind of ['plan-review', 'delivery-review']) {
    assert.deepEqual(validateEntry(kit, parsed(short('same context · test', kind))), [], kind);
    assert.ok(validateEntry(kit, parsed(short('independent · test', kind))).some(m => /is not one of the template's headings/.test(m)), kind);
  }
  assert.deepEqual(validateEntry(kit, parsed(filled('plan-ledger', 'plan-review', {plan: 'p', reviewer: 'same context · test', 'meaning-unchanged': 'yes'}))), [], 'the full form is still accepted');
  const approval = filled('plan-ledger', 'approval', {plan: 'p', approved: 'meaning', checked: 'c', recorded: 'r'});
  assert.deepEqual(validateEntry(kit, parsed(approval)), [], 'a first approval has no re-check line to fill');
});

const Q = {'check-tasks': '## Do the tasks carry the whole meaning and nothing more?', 'check-documents': '## Are the Tests and Documentation sections sound?', 'review-risks': '## Are the stated risks true, and what was left out?', 'review-meaning': '## Can the tasks deliver the meaning and serve the purposes?', 'challenge-research': '## Is the research enough to judge the approach?', 'challenge-alternatives': '## Is there a better way the plan did not list?', 'level-right': "## Is the plan's level right?"};
const IMP = '## What could be improved';
const SIMPLE_Q = '## Does the result stay within its listed parts, its ratings and every requirement the item did not name?';
const DQ = ['## What was read and what the check flagged?', '## Is each task delivered as planned?', '## Did anything unplanned change?', '## Was every action taken covered by an approval?', SIMPLE_Q, '## Were the planned tests and documents made?', '## Is each scenario shown by evidence?'];

test('the two independent reviews hold one section for each question of their level', () => {
  const heads = text => text.split('\n').filter(l => l.startsWith('## '));
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'plan-review').sections, ['## Read', ...Object.values(Q), IMP, '## Findings']);
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'delivery-review').sections, ['## Proofs run', '## Mechanical check', ...DQ, IMP, '## Findings']);
  assert.deepEqual(heads(review('plan-review', 'check')), ['## Read', Q['check-tasks'], Q['check-documents'], Q['level-right'], IMP, '## Findings']);
  assert.deepEqual(heads(review('plan-review', 'review')), ['## Read', ...['check-tasks', 'check-documents', 'review-risks', 'review-meaning', 'level-right'].map(k => Q[k]), IMP, '## Findings']);
  assert.deepEqual(heads(review('plan-review', 'challenge')), ['## Read', ...Object.values(Q), IMP, '## Findings']);
  assert.deepEqual(heads(review('delivery-review')), ['## Proofs run', '## Mechanical check', ...DQ, IMP, '## Findings']);
  const msg = validateEntry(kit, parsed(review('plan-review', 'check').replace(Q['check-documents'], '## Research covers')))[0];
  assert.ok(msg.includes('"## Research covers" is not one of the template\'s headings'), msg);
});

test('the review entries carry the conditions of their steps: a plan with ratings is asked the sections that are due', () => {
  const holds = (simple, open, text = false) => ({simple, beyond: !simple, open, 'requirement-text': text});
  const delivery = (h, level) => sectionsFor(kit, entryDef(kit, 'plan-ledger', 'delivery-review'), level, h).filter(x => DQ.includes(x));
  assert.deepEqual(delivery(holds(true, false)), [DQ[0], DQ[1], DQ[2], DQ[3], SIMPLE_Q, DQ[5]], 'simple work with no requirement text: tests and documents, no scenarios');
  assert.deepEqual(delivery(holds(true, false, true)), DQ, 'requirement text brings the question on scenarios');
  assert.deepEqual(delivery(holds(false, false)), DQ.filter(x => x !== SIMPLE_Q), 'beyond the simple path: every question but the simple path\'s');
  assert.deepEqual(delivery(null), DQ, 'a plan with no ratings is asked everything');
  const plan = (h, level) => sectionsFor(kit, entryDef(kit, 'plan-ledger', 'plan-review'), level, h);
  assert.ok(!plan(holds(false, false), 'challenge').includes(Q['challenge-research']) && !plan(holds(false, false), 'challenge').includes(Q['challenge-alternatives']), 'openness low: neither question on an open problem');
  assert.ok(plan(holds(false, true), 'challenge').includes(Q['challenge-research']) && plan(holds(false, true), 'challenge').includes(Q['challenge-alternatives']));
  assert.ok(plan(null, 'challenge').includes(Q['challenge-research']), 'a plan with a Review line at challenge is asked both');
});

test('the evidence entry holds the section that asks what could be improved', () => {
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'evidence').sections, ['## Done', '## Proof observed', '## Differs from the task', '## Actions that needed a yes', IMP, '## Findings']);
});

// A review draft as the command makes it, with every section filled.
const review = (kind, level, {findings = 'none', reviewer = 'independent · test'} = {}) => {
  const made = newEntry(kit, 'plan-ledger', kind, {...HEADER, plan: 'p', reviewer, 'meaning-unchanged': 'yes', ...(level ? {level} : {})});
  const [head, ...secs] = made.split('\n## ');
  return head + secs.map(sec => '\n## ' + (sec.startsWith('Findings\n') ? `Findings\n${findings}\n` : `${sec.split('\n')[0]}\nFilled in.\n`)).join('');
};
const problems = text => validateEntry(kit, parsed(text));

test('each question section carries its criteria as an instruction, and an unanswered one is named', () => {
  const made = newEntry(kit, 'plan-ledger', 'plan-review', {...HEADER, plan: 'p', level: 'review'});
  assert.match(made, /## Are the stated risks true, and what was left out\?\n> Level review\. Test each risk/);
  assert.ok(!made.includes('Is the research enough'), 'a section of a deeper level is not made');
  assert.ok(problems(made).every(m => !/Answers/.test(m)));
  assert.ok(problems(made.replace(/(## Is the plan's level right\?\n)(> .*\n)+/, '$1')).some(m => /section "## Is the plan's level right\?" is empty/.test(m)));
});

test('an answered review entry is accepted at each level and in the delivery review; the words are never judged', () => {
  for (const [kind, level] of [['plan-review', 'check'], ['plan-review', 'review'], ['plan-review', 'challenge'], ['delivery-review']]) {
    assert.deepEqual(problems(review(kind, level)), [], `${kind} ${level}`);
    assert.deepEqual(problems(review(kind, level, {reviewer: 'same context · test'})), [], `${kind} ${level} in context`);
    assert.deepEqual(problems(review(kind, level).replace('\nFilled in.\n', '\nnot applicable: no tests in this plan\n')), [], 'not applicable is an answer');
  }
});

test('the short re-check form is not asked for Answers', () => {
  const full = review('plan-review', 'review', {reviewer: 'same context · test'});
  const short = full.slice(0, full.indexOf('\n\n')) + '\n\n## What was corrected\nThe tasks.\n\n## Checked against\nThe earlier findings.\n\n## Findings\nnone\n';
  assert.deepEqual(problems(short), []);
});

test('a ledger saved with Windows line endings parses as the same ledger', () => {
  const text = '# Title\n\n---\n\nentry: 1\nkind: x\n\n## Body\nline\n';
  assert.deepEqual(parseLedger(text.replace(/\n/g, '\r\n')).entries.map(e => e.number), parseLedger(text).entries.map(e => e.number));
});

test('follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings', () => {
  const def = entryDef(kit, 'follow-ups', 'follow-up');
  assert.ok(def.enums.status.includes('merged'));
  assert.deepEqual(def.enums['raised-by'], ['owner', 'agent']);
  const base = filled('follow-ups', 'follow-up', {for: 'capability', 'seen-in': 'direct work', status: 'merged', note: 'merged: kept-id'});
  assert.deepEqual(validateEntry(kit, parsed(base)), [], 'merged status and empty raised-by are accepted');
  assert.deepEqual(validateEntry(kit, parsed(base.replace(/^- raised-by:.*\n/m, ''))), [], 'legacy follow-up without raised-by is accepted');
  assert.deepEqual(validateEntry(kit, parsed(base.replace(/^- raised-by:.*$/m, '- raised-by: owner'))), []);
  assert.deepEqual(validateEntry(kit, parsed(base.replace(/^- raised-by:.*$/m, '- raised-by: agent'))), []);
  assert.ok(validateEntry(kit, parsed(base.replace(/^- raised-by:.*$/m, '- raised-by: bot'))).some(m => /"raised-by"/.test(m) && /owner \| agent/.test(m)));
  const withMerged = base.replace('\n## Record\n', '\n\n## Merged from dup-1\nExtra evidence.\n\n## Merged from dup-2\nMore detail.\n\n## Record\n');
  assert.deepEqual(validateEntry(kit, parsed(withMerged)), [], 'trailing Merged-from headings are accepted');
  const emptyMerged = base.replace('\n## Record\n', '\n\n## Merged from dup-1\n\n## Record\n');
  assert.ok(validateEntry(kit, parsed(emptyMerged)).some(m => /section "## Merged from dup-1" is empty/.test(m)));
  const dupMerged = base.replace('\n## Record\n', '\n\n## Merged from dup-1\nA.\n\n## Merged from dup-1\nB.\n\n## Record\n');
  assert.ok(validateEntry(kit, parsed(dupMerged)).some(m => /Merged from dup-1/.test(m)));
  const badName = base.replace('\n## Record\n', '\n\n## Merged from Bad Name\nA.\n\n## Record\n');
  assert.ok(validateEntry(kit, parsed(badName)).some(m => /"## Merged from Bad Name" is not one of the template's headings/.test(m)));
  const nonFollowUp = filled('research', 'question', {status: 'open'}) + '\n## Merged from dup-1\nA.\n';
  assert.ok(validateEntry(kit, parsed(nonFollowUp)).some(m => /"## Merged from dup-1" is not one of the template's headings/.test(m)));
});
