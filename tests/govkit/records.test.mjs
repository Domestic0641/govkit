// The ledger primitives: parse and write back, new entries, validation, append-only, listing.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {footEntry} from '../../govkit/bin/lib/foot.mjs';
import {parseLedger, serializeLedger, newEntry, validateEntry, appendEntry, appendOnly, listEntries, entryDef, HEADER_KEYS, REQUIRED} from '../../govkit/bin/lib/records.mjs';
import {purposeFile, itemFile, requirementsFile, planFile, planLedger, draftsDir, recordOf, followUpFile, GOVERNANCE_LEDGER, RESEARCH_FILE} from '../../govkit/bin/lib/paths.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const HEADER = {action: 'planning', route: 'next', date: '2026-12-03', session: 's1', authority: 'none needed', base: 'abc1234', summary: 'one line'};

// A draft with every required value and every section filled.
function filled(record, kind, extra = {}) {
  const def = entryDef(kit, record, kind);
  const made = newEntry(kit, record, kind, {...HEADER, ...extra}), at = made.indexOf('\n## Record\n'), foot = at < 0 ? '' : made.slice(at);   // a record with a foot keeps it last
  let t = at < 0 ? made : made.slice(0, at);
  for (const h of def.sections) t = def.guidance[h] === '' ? t.trimEnd() + `\nFilled for ${h.slice(3)}.\n` : t.replace(def.guidance[h], `Filled for ${h.slice(3)}.`);   // an empty guidance is the last section's
  return t + foot;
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
  for (const k of ['route', 'date', 'session', 'authority', 'base', 'summary']) assert.ok(msgs.some(m => m.includes(`"${k}"`)), k);
  assert.ok(!msgs.some(m => m.includes('"entry"')), 'a draft number is allowed');
  for (const h of entryDef(kit, 'research', 'question').sections) assert.ok(msgs.some(m => m.includes(h)), h);
  assert.deepEqual(validateEntry(kit, parsed(filled('research', 'question', {status: 'open', concerns: 'notes'}))), []);
  assert.deepEqual(validateEntry(kit, parsed(filled('plan-ledger', 'approval', {approved: 'meaning', plan: 'p', checked: '2026-12-05T00:00:00.000Z', recorded: '2026-12-05T00:00:01.000Z'}))), []);
  assert.deepEqual(REQUIRED.filter(k => !HEADER_KEYS.includes(k)), []);
  assert.ok(!HEADER_KEYS.includes('capability') && !REQUIRED.includes('capability'), 'the header has no capability line');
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
  assert.deepEqual(validateEntry(kit, parsed(answeredAll(filled('plan-ledger', 'plan-review', {plan: 'p', reviewer: 'same context · test', 'meaning-unchanged': 'yes'})))), [], 'the full form is still accepted');
  const approval = filled('plan-ledger', 'approval', {plan: 'p', approved: 'meaning', checked: 'c', recorded: 'r'});
  assert.deepEqual(validateEntry(kit, parsed(approval)), [], 'a first approval has no re-check line to fill');
});

test('the two independent reviews hold short sections: Read, Findings, Answers; Proofs run, Mechanical check, Findings, Answers', () => {
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'plan-review').sections, ['## Read', '## Findings', '## Answers']);
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'delivery-review').sections, ['## Proofs run', '## Mechanical check', '## Findings', '## Answers']);
  const old = filled('plan-ledger', 'plan-review', {plan: 'p', reviewer: 'independent · test', 'meaning-unchanged': 'yes'}).replace('## Answers', '## Research covers');
  const msg = validateEntry(kit, parsed(old))[0];
  assert.ok(msg.endsWith('"## Research covers" is not one of the template\'s headings. The template\'s headings, each once and in this order: ## Read | ## Findings | ## Answers (a re-check with "reviewer: same context" holds only: ## What was corrected | ## Checked against | ## Findings)'), msg);
  assert.ok(!/the body's sections/.test(msg) && msg.split('## Findings').length === 3, 'each heading of the template is listed once');
});

// A review draft as the command makes it, with every section but Answers filled; `answers` replaces the Answers lines when given.
const review = (kind, level, {answers, findings = 'none', reviewer = 'independent · test'} = {}) => {
  const made = newEntry(kit, 'plan-ledger', kind, {...HEADER, plan: 'p', reviewer, 'meaning-unchanged': 'yes', ...(level ? {level} : {})});
  const [head, ...secs] = made.split('\n## ');
  return head + secs.map(sec => '\n## ' + (sec.startsWith('Answers\n') ? sec : sec.startsWith('Findings\n') ? `Findings\n${findings}\n` : `${sec.split('\n')[0]}\nFilled in.\n`)).join('').replace(/## Answers\n[\s\S]*$/, m => answers ? `## Answers\n${answers}\n` : m);
};
const lines = text => text.split('\n').filter(l => l.startsWith('- ') && l.includes(' · '));
const ids = text => lines(text).map(l => l.split(' ')[1]);
const GOOD = {'review-risks': 'read the risks, all hold; left out: none, each is covered', 'challenge-research': 'enough, it rests on report 1', 'challenge-alternatives': 'read the code; not listed: none, no simpler way'};
const answeredAll = text => text.replace(/^(- ([a-z-]+) · [^:]*:) .*$/gm, (a, h, id) => `${h} ${GOOD[id] ?? 'checked it against the plan and it holds'}`);
const problems = text => validateEntry(kit, parsed(text));
const set = (text, id, answer) => text.replace(new RegExp(`^(- ${id} · [^:]*:) .*$`, 'm'), `$1 ${answer}`);

test('a review draft is written with one Answers line for each step of its level, in the card\'s order', () => {
  const check = ['check-tasks', 'check-documents', 'level-right'], rev = ['check-tasks', 'check-documents', 'review-risks', 'review-meaning', 'level-right'];
  assert.deepEqual(ids(review('plan-review', 'check')), check);
  assert.deepEqual(ids(review('plan-review', 'review')), rev);
  assert.deepEqual(ids(review('plan-review', 'challenge')), ['check-tasks', 'check-documents', 'review-risks', 'review-meaning', 'challenge-research', 'challenge-alternatives', 'level-right']);
  assert.deepEqual(ids(review('delivery-review')), ['read-delivery', 'tasks-delivered', 'nothing-unplanned', 'tests-and-documents', 'criteria-shown']);
  assert.match(lines(review('plan-review', 'check'))[0], /^- check-tasks · do the tasks carry the whole meaning and nothing more: <.+>$/);
  assert.ok(!review('plan-review', 'check').includes('read-plan'), 'the Read section holds the read step');
});

test('an answered review entry is accepted at each level and in the delivery review', () => {
  for (const [kind, level] of [['plan-review', 'check'], ['plan-review', 'review'], ['plan-review', 'challenge'], ['delivery-review']]) {
    assert.deepEqual(problems(answeredAll(review(kind, level))), [], `${kind} ${level}`);
    assert.deepEqual(problems(answeredAll(review(kind, level, {reviewer: 'same context · test'}))), [], `${kind} ${level} in context`);
  }
  assert.ok(problems(review('plan-review', 'check')).some(m => /check-tasks.*placeholder/.test(m)), 'the pre-filled lines are not answers');
});

test('a review entry is refused for a missing line, a thin answer and the three specific steps', () => {
  const ok = answeredAll(review('plan-review', 'challenge')), one = text => { const m = problems(text); return m.length === 1 && !m[0].includes('\n') ? m[0] : m; };
  assert.match(one(ok.replace(/^- review-meaning · .*\n/m, '')), /Answers has no line for step review-meaning/);
  assert.match(one(set(ok, 'check-tasks', '')), /step check-tasks: the answer is empty or still a placeholder/);
  for (const bare of ['sound', 'ok', 'none', 'n/a', 'passed', 'yes', 'it is fine']) assert.match(one(set(ok, 'check-tasks', bare)), /step check-tasks: .* too short/, bare);
  assert.deepEqual(problems(set(ok, 'check-tasks', 'see finding 2')), []);
  assert.match(one(set(ok, 'review-risks', 'read every risk and found them true')), /step review-risks: .*"left out:"/);
  assert.match(one(set(ok, 'review-risks', 'read the risks; left out:')), /step review-risks/);
  assert.match(one(set(ok, 'challenge-research', 'the reports cover each question asked')), /step challenge-research: begin with "enough" or "not enough"/);
  assert.match(one(set(ok, 'challenge-research', 'not enough, the second question is open')), /step challenge-research: "not enough" needs a finding line/);
  const open = answeredAll(review('plan-review', 'challenge', {findings: '- [open] the second question must be answered first'}));
  assert.deepEqual(problems(set(open, 'challenge-research', 'not enough, see finding 1 above')), []);
  assert.match(one(set(ok, 'challenge-alternatives', 'read the code and found nothing simpler')), /step challenge-alternatives: .*"not listed:"/);
});

test('the short re-check form is not asked for Answers', () => {
  const full = review('plan-review', 'review', {reviewer: 'same context · test'});
  const short = full.slice(0, full.indexOf('\n\n')) + '\n\n## What was corrected\nThe tasks.\n\n## Checked against\nThe earlier findings.\n\n## Findings\nnone\n';
  assert.deepEqual(problems(short), []);
});
