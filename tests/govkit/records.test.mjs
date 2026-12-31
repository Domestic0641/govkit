// The ledger primitives: parse and write back, new entries, validation, append-only, listing.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, mkdtempSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {footEntry} from '../../govkit/bin/lib/foot.mjs';
import {parseLedger, serializeLedger, newEntry, validateEntry, appendEntry, appendOnly, entryDef, REQUIRED} from '../../govkit/bin/lib/records.mjs';
import {strategyProblems, queueReminder, listedFollowUps, shownProblems} from '../../govkit/bin/lib/follow-up-core.mjs';
import {planScope} from '../../govkit/bin/lib/gates-core.mjs';
import {planCapabilityDeltas} from '../../govkit/bin/lib/hand-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {draftFindings} from '../../govkit/bin/lib/finding.mjs';
import {findingsOf, joinFindings, reviewFindingProblems, withLine} from '../../govkit/bin/lib/finding-core.mjs';
import {NOLAUNCH} from './fixtures.mjs';
import {requirementsFile, changeFile, planLedger, draftsDir, recordOf, followUpFile, researchFile} from '../../govkit/bin/lib/paths.mjs';

const kit = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'govkit');
const HEADER_KEYS = readFileSync(join(kit, 'records', 'header.md'), 'utf8').split('\n').map(l => /^([a-z][a-z-]*):/.exec(l)?.[1]).filter(Boolean);
const HEADER = {action: 'planning', route: 'next', date: '2026-12-03', session: 's1', authority: 'none needed', base: 'abc1234', summary: 'one line'};

// A draft with every required value and every section filled.
function filled(record, kind, extra = {}) {
  const made = newEntry(kit, record, kind, {...HEADER, ...extra}), at = made.indexOf('\n## Record\n'), foot = at < 0 ? '' : made.slice(at);   // a record with a foot keeps it last
  const out = [];
  for (const l of (at < 0 ? made : made.slice(0, at)).split('\n')) {
    if (/^## /.test(l)) out.push(l, l === '## Findings' ? 'none' : `Filled for ${l.slice(3)}.`);
    else if (!l.startsWith('>')) out.push(l);   // the instructions go; the answers are written
  }
  return out.join('\n').replace(/\n+$/, '\n') + foot;
}
const parsed = text => (/^entry:/.test(text) ? parseLedger(text).entries[0] : footEntry(text));

test('V1: research reports with blank-surrounded horizontal rules parse as one entry and round-trip while multi-entry ledgers still split', () => {
  const cases = [
    ['mid-body rule', 'entry: 1\nkind: report\n\n## Answer\nfirst\n\n---\n\n## Section\nsecond\n'],
    ['trailing rule', 'entry: 1\nkind: report\n\n## Answer\nfirst\n\n---\n'],
    ['consecutive rules', 'entry: 1\nkind: report\n\n## Answer\nfirst\n\n---\n\n---\n\n## Next\nsecond\n'],
  ];
  for (const [label, text] of cases) {
    const l = parseLedger(text);
    assert.equal(l.title, '', label);
    assert.equal(l.entries.length, 1, label);
    assert.equal(l.entries[0].number, 1, label);
    assert.equal(serializeLedger(l), text, label);
  }
  const multi = 'entry: 1\nkind: report\n\n## Answer\nfirst\n\n---\n\n## Details\nmore\n\n---\n\nentry: 2\nkind: note\n\n## Answer\nsecond\n';
  const lm = parseLedger(multi);
  assert.deepEqual(lm.entries.map(e => e.number), [1, 2]);
  assert.match(lm.entries[0].body, /---\n\n## Details/);
  assert.equal(serializeLedger(lm), multi);
  assert.throws(() => parseLedger('---\n\nentry: 1\nkind: report\n\n## Answer\nx\n'), /starts with a separator and no title/);
});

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
});

test('a draft shows the words a writer chooses from on the field line, and a command-filled field stays blank', () => {
  const draft = newEntry(kit, 'plan-ledger', 'evidence', {action: 'execute'});
  assert.match(draft, /^outcome: <done \| partly done \| blocked>$/m);
  assert.match(validateEntry(kit, parsed(draft)).join('\n'), /"outcome" still holds a placeholder: <done \| partly done \| blocked>/);
  assert.match(validateEntry(kit, parsed(draft.replace(/^outcome:.*$/m, 'outcome: delivered'))).join('\n'), /"outcome" is "delivered"; it must be one of done \| partly done \| blocked/);
  assert.match(newEntry(kit, 'plan-ledger', 'completion', {action: 'completion'}), /^outcome:$/m);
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

test('paths name branches and folders, and refuse bad names', () => {
  assert.equal(requirementsFile('a-1'), 'capabilities/a-1.md');
  assert.equal(changeFile('p'), 'plans/p/change.md');
  assert.equal(planLedger('p'), 'plans/p/ledger.md');
  assert.equal(draftsDir('p'), '.govkit/drafts/plan-p');
  assert.equal(researchFile(12, 'Which module owns routing?'), 'research/12-which-module-owns-routing.md');
  assert.equal(researchFile(3, '***'), 'research/3-entry.md', 'a summary with no letter or digit');
  assert.equal(researchFile(3, 'x'.repeat(60)), `research/3-${'x'.repeat(40)}.md`);
  assert.equal(recordOf('ledger.md'), null, 'there is no project-wide governance ledger');
  assert.equal(recordOf(researchFile(12, 'A note'))?.record, 'research');
  assert.equal(recordOf('research.md'), null, 'the single research file is no longer a record');
  for (const bad of ['research/readme.md', 'research/12.md', 'research/x-12-note.md', 'research/12-Note.md', 'research/12-a/b.md']) assert.equal(recordOf(bad), null, bad);
  assert.deepEqual(recordOf('plans/p/ledger.md'), {record: 'plan-ledger', plan: 'p'});
  assert.deepEqual(recordOf(followUpFile('f1')), {record: 'follow-ups'});
  assert.equal(recordOf('plans/p/change.md'), null, 'a change.md is an artifact, not a ledger');
  assert.throws(() => requirementsFile('Bad Name'));
  assert.throws(() => changeFile('../x'));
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

test('validateEntry ignores a placeholder-like word inside a code span of any backtick run, and still flags a bare one', () => {
  const check = summary => validateEntry(kit, parsed(filled('research', 'question', {summary}))).filter(m => /placeholder/.test(m));
  for (const quoted of ['cites `Govkit-Tip: <tip>` here', 'cites ``git show `<tip>` `` here']) assert.deepEqual(check(quoted), [], quoted);
  for (const bare of ['cites <tip> here', 'both `a` <id> `b` here', 'unclosed ``<id>` here']) assert.equal(check(bare).length, 1, bare);
});

test('appendEntry accepts exactly one entry with no title', () => {
  const e = newEntry(kit, 'research', 'question', HEADER);
  assert.throws(() => appendEntry('', '# Title\n\n---\n\n' + e));
  assert.throws(() => appendEntry('', e + '\n---\n\n' + e));
  assert.throws(() => appendEntry('', 'entry: 1\nnot a header\n'));
});

test('a re-check in the planner\'s context may be the short entry for delivery reviews only; an independent review keeps the full template', () => {
  const short = (reviewer, kind = 'delivery-review') => {
    const full = filled('plan-ledger', kind, {plan: 'p', reviewer, 'meaning-unchanged': 'yes'});
    return full.slice(0, full.indexOf('\n\n')) + '\n\n## What was corrected\nThe tasks.\n\n## Checked against\nThe earlier findings.\n\n## Findings\nnone\n';
  };
  assert.deepEqual(validateEntry(kit, parsed(short('same context · test', 'delivery-review'))), []);
  const shaped = short('same context · test').replace('## Findings', '## Shape\nThe answers.\n\n## Findings');
  assert.deepEqual(validateEntry(kit, parsed(shaped), {shape: true}), []);
  assert.ok(validateEntry(kit, parsed(short('same context · test')), {shape: true}).some(m => /"## (Proofs run|Shape)" is missing|is not one of/.test(m)), 'an agreed shape is answered in the short form too');
  assert.ok(validateEntry(kit, parsed(shaped), {shape: false}).length, 'no shape, no section');
  assert.ok(validateEntry(kit, parsed(short('same context · test', 'plan-review'))).some(m => /is not one of the template's headings/.test(m)));
  for (const kind of ['plan-review', 'delivery-review']) {
    assert.ok(validateEntry(kit, parsed(short('independent · test', kind))).some(m => /is not one of the template's headings/.test(m)), kind);
  }
  const prErr = validateEntry(kit, parsed(short('independent · test', 'plan-review'))).join('\n');
  assert.doesNotMatch(prErr, /same context/);
  assert.deepEqual(validateEntry(kit, parsed(filled('plan-ledger', 'plan-review', {plan: 'p', reviewer: 'same context · test', 'meaning-unchanged': 'yes'}))), [], 'the full form is still accepted');
  const approval = filled('plan-ledger', 'approval', {plan: 'p', approved: 'meaning', checked: 'c', recorded: 'r'});
  assert.deepEqual(validateEntry(kit, parsed(approval)), [], 'a first approval has no re-check line to fill');
});

const PLAN_REVIEW_SECTIONS = ['## Checked', '## Judgment', '## Findings'];
const DELIVERY_REVIEW_SECTIONS = ['## Proofs run', '## Mechanical check', '## Checked', '## Shape', '## Judgment', '## Findings'];
test('exception-only review records: absent judgment or nonterminal required mechanical evidence does not validate', () => {
  const heads = text => text.split('\n').filter(l => l.startsWith('## '));
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'plan-review').sections, PLAN_REVIEW_SECTIONS);
  assert.deepEqual(entryDef(kit, 'plan-ledger', 'delivery-review').sections, DELIVERY_REVIEW_SECTIONS);
  for (const level of ['check', 'review', 'challenge']) assert.deepEqual(heads(review('plan-review', level)), PLAN_REVIEW_SECTIONS);
  assert.deepEqual(heads(review('delivery-review')), DELIVERY_REVIEW_SECTIONS);
  const fullPlanWithImp = review('plan-review', 'review').replace('## Judgment\nFilled in.\n', '## Judgment\npassed\n\n### Improvements\n- tidy · why: clarity · seen: here · for: cap\n');
  assert.deepEqual(problems(fullPlanWithImp), [], 'judgment with verdict and optional Improvements validates');
  const bareImp = review('plan-review', 'review').replace('## Judgment\nFilled in.\n', '## Judgment\n### Improvements\n- tidy · why: clarity · seen: here · for: cap\n');
  assert.ok(problems(bareImp).some(m => /Judgment/i.test(m)), 'bare Improvements block without verdict is rejected');
  const placeholderJudgment = review('plan-review', 'review').replace('## Judgment\nFilled in.\n', '## Judgment\n<verdict>\n\n### Improvements\n- tidy · why: clarity · seen: here · for: cap\n');
  assert.ok(problems(placeholderJudgment).some(m => /Judgment/i.test(m)), 'placeholder verdict in Judgment is rejected');
  const emptyJudgment = review('delivery-review').replace('## Judgment\nFilled in.\n', '## Judgment\n');
  assert.ok(problems(emptyJudgment).some(m => /section "## Judgment" is empty/.test(m)), 'absent judgment is rejected');
  const nonterminalMech = review('delivery-review').replace('## Mechanical check\nFilled in.\n', '## Mechanical check\npending\n');
  assert.ok(problems(nonterminalMech).some(m => /Mechanical check/i.test(m)), 'nonterminal mechanical evidence is rejected');

  // V8: indented output holding pending, running, ---, ##, and finding lines is accepted and yields no findings; unindented pending is still refused.
  const indentedOutput = '- Fix proof: 4.1 · `node --test a.test.mjs` · passed with the correction (0.1 s), failed without it (0.1 s)\n    Exit: 1\n    pending\n    running\n    ---\n    ## heading inside output\n    - [open] result: a.mjs:1 wrong\n    - [open] result: a.mjs:1 wrong · instead: fix\n    - [corrected] fixed\n';
  const mechReview = review('delivery-review').replace('## Mechanical check\nFilled in.\n', `## Mechanical check\n${indentedOutput}`).replace('## Proofs run\nFilled in.\n', `## Proofs run\n    - [open] result: b.mjs:2 wrong\n`);
  assert.deepEqual(problems(mechReview), []);
  assert.deepEqual(findingsOf(parseLedger, mechReview), []);
  assert.deepEqual(reviewFindingProblems(parsed(mechReview).body, 'delivery-review'), []);
  assert.equal(joinFindings(mechReview), mechReview);
  const mechWithReal = mechReview.replace('## Findings\nnone\n', '## Findings\n- [open] real finding\n');
  assert.deepEqual(findingsOf(parseLedger, mechWithReal).map(f => f.text), ['real finding']);
  assert.match(withLine(mechWithReal, 0, '- [corrected] settled'), /## Mechanical check[\s\S]* {4}- \[open\] result: a\.mjs:1 wrong[\s\S]*## Findings\n- \[corrected\] settled\n/);
});

test('V1: review and evidence Findings must be none or finding lines with indented continuations; prose is refused by line', () => {
  const ev = body => filled('plan-ledger', 'evidence', {plan: 'p', outcome: 'done', task: '1', worker: 'this session'}).replace('## Findings\nnone\n', `## Findings\n${body}\n`);
  assert.deepEqual(problems(ev('none')), []);
  assert.deepEqual(problems(ev('- [open] missing test\n  at foo.mjs:10\n- [note] minor\n- [corrected] fixed')), []);
  assert.deepEqual(problems(review('plan-review', 'review', {findings: '- [open] gap\n  details'})), []);
  for (const [label, text] of [
    ['evidence prose', ev('Found a broken edge case')],
    ['plan-review prose', review('plan-review', 'review', {findings: 'The plan skips validation.'})],
    ['delivery-review bullet', review('delivery-review', undefined, {findings: '- broken test'})],
  ]) {
    const p = problems(text);
    assert.ok(p.some(m => /section "## Findings" has a line that is not a finding:/.test(m)), `${label}: ${p}`);
  }
});

// A review draft as the command makes it, with every section filled.
const review = (kind, level, {findings = 'none', reviewer = 'independent · test'} = {}) => {
  const made = newEntry(kit, 'plan-ledger', kind, {...HEADER, plan: 'p', reviewer, 'meaning-unchanged': 'yes', ...(level ? {level} : {})});
  const [head, ...secs] = made.split('\n## ');
  return head + secs.map(sec => '\n## ' + (sec.startsWith('Findings\n') ? `Findings\n${findings}\n` : `${sec.split('\n')[0]}\nFilled in.\n`)).join('');
};
const problems = text => validateEntry(kit, parsed(text));

test('a ledger saved with Windows line endings parses as the same ledger', () => {
  const text = '# Title\n\n---\n\nentry: 1\nkind: x\n\n## Body\nline\n';
  assert.deepEqual(parseLedger(text.replace(/\n/g, '\r\n')).entries.map(e => e.number), parseLedger(text).entries.map(e => e.number));
});

test('follow-up validation accepts merged status, optional raised-by, and trailing Merged-from headings', () => {
  const def = entryDef(kit, 'follow-ups', 'follow-up');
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

const SC = (kind, depth, more = '', evidence = 'read the queue', smallest = 'one line; nothing beyond it', upkeep = 'nothing lasting added') => `Kind: ${kind}\nDepth: ${depth}\nEvidence: ${evidence}\nSmallest: ${smallest}\nUpkeep: ${upkeep}\n${more}`;
const cited = (kind, depth) => SC(kind, depth, '', 'read #1');
test('strategyProblems: a valid block passes, a deeper depth passes, a shallow one or a placeholder is refused with the exact format, a Waived line lowers the minimum', () => {
  assert.deepEqual(strategyProblems(SC('fix', 'light'), 'low'), []);
  assert.deepEqual(strategyProblems(SC('fix', 'light', '', 'read the queue', 'one line; nothing beyond it', 'benefit: stops dupes · if we do nothing: minor · replaces: none · later cost: one line · verdict: build'), 'low'), []);
  assert.deepEqual(strategyProblems(cited('fix', 'full'), 'low', [1]), []);
  const shallow = strategyProblems(SC('addition', 'light'), 'low');
  assert.match(shallow[0], /addition needs Depth focused/);
  assert.match(shallow.at(-1), /Kind: <fix \| simplify \| addition \| portfolio>\nDepth: <light \| focused \| full>\nEvidence: <what was checked>\nSmallest: <the smallest version .*>\nUpkeep: <"nothing lasting added", or: benefit: … · if we do nothing: … · replaces: … · later cost: … · verdict: …>\nWaived: /);
  assert.match(strategyProblems(cited('fix', 'focused'), 'high', [1])[0], /at high openness needs Depth full/);
  assert.equal(strategyProblems(SC('portfolio', 'light', "Waived: yes, a quick look is enough\n"), 'low').length, 0);
  assert.ok(strategyProblems(SC('portfolio', 'light', 'Waived: <the owner\'s words>\n'), 'low').length > 0, 'a placeholder waiver does not lower it');
  for (const re of [/Kind must be/, /Depth must be/, /Evidence must/, /Smallest must/, /Upkeep must/]) assert.match(strategyProblems('', 'low').join('\n'), re, 'a missing block');
  assert.deepEqual(strategyProblems(SC('fix', 'light'), '<low | middle | high>'), [], 'a placeholder openness is not high');
  assert.deepEqual(strategyProblems(cited('addition', 'focused'), 'middle', [1]), [], 'a valid focused addition');
  assert.deepEqual(strategyProblems(cited('addition', 'focused'), undefined, [1]), [], 'a missing openness is not high');
  assert.ok(strategyProblems(undefined, 'low').length >= 3 && strategyProblems('Kind: <fix | simplify | addition | portfolio>\nDepth: light\nEvidence: <what was checked>', 'low').length >= 2);
  assert.ok(strategyProblems('Kind: fix\nDepth: light\nEvidence: none', 'low').length > 0, 'a placeholder word is not evidence');
  for (const left of ['', 'none', '<the smallest version>']) assert.match(strategyProblems(SC('fix', 'light', '', 'read the queue', left), 'low')[0], /^Strategy check: Smallest must name the smallest version/, `"${left}" does not say the smallest version`);
  for (const bad of ['', 'none', '<"nothing lasting added">', 'benefit: … · if we do nothing: … · replaces: … · later cost: … · verdict: …', 'benefit: ... · if we do nothing: x']) assert.match(strategyProblems(SC('fix', 'light', '', 'read the queue', 'one line; nothing beyond it', bad), 'low')[0], /^Strategy check: Upkeep must say "nothing lasting added"/, `"${bad}" does not answer Upkeep`);
});

test('V1: Evidence at focused or full depth cites research entries that exist; light depth asks for none', () => {
  const known = [1, 2, 503], found = (depth, evidence, more = '') => strategyProblems(SC('fix', depth, more, evidence), 'low', known).join('\n');
  for (const depth of ['focused', 'full', 'FOCUSED']) {
    assert.match(found(depth, 'read the queue'), /must cite at least one research entry as `#<n>`.*govkit rule research/, depth);
    assert.match(found(depth, 'read #999999'), /cites #999999, .*govkit rule research/, depth);
    const beside = found(depth, 'read #503 and #999999');
    assert.match(beside, /cites #999999,/, depth);
    assert.doesNotMatch(beside, /#503/, depth);
    assert.equal(found(depth, 'read #1, #2 and #503'), '', depth);
  }
  for (const evidence of ['read the queue', 'read #1', 'read #999999']) assert.equal(found('light', evidence), '', evidence);
  for (const line of ['Value: #1\n', 'Waived: #1\n']) assert.match(found('focused', 'read the queue', line), /must cite/, line);
  for (const evidence of ['name#1', '#1abc']) assert.match(found('focused', evidence), /must cite/, evidence);
  for (const evidence of ['seen (#1)', 'seen `#1`']) assert.equal(found('focused', evidence), '', evidence);
  const both = strategyProblems(SC('fix', 'focused'), 'high', known);
  assert.match(both[0], /needs Depth full/);
  assert.match(both[1], /must cite/);
  assert.match(both.at(-1), /^put this under/);
});

test('queueReminder: fires at 15 open or offered, or the oldest over 30 days; ignores other statuses and bad dates', () => {
  const f = (status, date = '2000-01-01') => ({status, date}), now = '2026-12-21', fresh = '2026-12-20';
  assert.equal(queueReminder([f('open', fresh)], now), '');
  assert.match(queueReminder([f('open', fresh), f('offered')], now), /^strategy suggested: 2 follow-ups .*govkit rule follow-ups/);
  assert.equal(queueReminder(Array.from({length: 12}, () => f('open', fresh)).concat([f('done'), f('dropped'), f('merged'), f('open', 'bad'), f('open', '')]), now), '', 'other statuses and bad dates stay under 15');
  const old = queueReminder([f('open', '2026-01-01'), f('open', '2026-99-99')], now);
  assert.match(old, /^strategy suggested: 2 follow-ups .* the oldest 354 days old/, 'an impossible date adds to the count only; the old item still fires');
  assert.doesNotMatch(old, /NaN/);
  assert.match(queueReminder(Array.from({length: 15}, () => f('open', fresh)), now), /^strategy suggested: 15 /);
  assert.equal(queueReminder([f('done'), f('merged'), f('taken')], now), '');
  assert.equal(queueReminder([f('open', 'bad')], now), '');
});
test('shownProblems: shows the first 8, counts the rest, and always keeps the format block last', () => {
  const many = Array.from({length: 10}, (_, i) => `p${i}`), block = 'put this under "## Strategy check" in # Intent:\nKind: <fix>';
  assert.equal(shownProblems(['a', 'b']), 'a; b.');
  assert.equal(shownProblems(many), 'p0; p1; p2; p3; p4; p5; p6; p7 (and 2 more).');
  assert.equal(shownProblems([...many, block]), `p0; p1; p2; p3; p4; p5; p6; p7 (and 2 more).\n${block}`);
  assert.equal(shownProblems([block]), `.\n${block}`);
  const prefixed = `change.b.md: ${block}`;
  assert.equal(shownProblems([...Array.from({length: 9}, (_, i) => `change.b.md: q${i}`), prefixed]), `${Array.from({length: 8}, (_, i) => `change.b.md: q${i}`).join('; ')} (and 1 more).\n${prefixed}`, 'a file-prefixed format block is kept');
});

test('follow-up list shows open and offered by default; --all adds done and dropped but never merged', () => {
  const list = ['open', 'offered', 'done', 'dropped', 'merged'].map(status => ({id: status, status, for: 'workflow', seenIn: 'p1'}));
  assert.deepEqual(listedFollowUps(list, {}).map(f => f.id), ['open', 'offered']);
  assert.deepEqual(listedFollowUps(list, {all: true}).map(f => f.id), ['open', 'offered', 'done', 'dropped']);
  assert.deepEqual(listedFollowUps(list, {status: 'done'}).map(f => f.id), ['done']);
});

test('a bulleted none or No requirement changes line is no capability delta; a real delta still counts', () => {
  for (const raw of ['none: fixes only', '- none', '* None.', '- No requirement changes: corrects a format string', 'No requirement changes: why'])
    assert.deepEqual(planCapabilityDeltas({intent: {capabilityDeltas: raw}}), [], raw);
  assert.equal(planCapabilityDeltas({intent: {capabilityDeltas: '- workflow: adds R9'}}).length, 1);
  assert.deepEqual(planCapabilityDeltas({intent: {}}), []);
});

test('V11: only a real requirement change counts in planScope and planCapabilityDeltas', () => {
  const planWith = deltas => parsePlan(`# Intent\n\nStatus: draft\n\n## Ratings & models\nRisk: low: small\nOpenness: low: clear\nReach: low: local\n\n## Capability deltas\n${deltas}\n\n# Plan\n`);
  const counts = (deltas, expected, label) => {
    const plan = planWith(deltas);
    assert.equal(planScope(plan).capabilityDeltas.length > 0, expected, `planScope: ${label}`);
    assert.equal(planCapabilityDeltas(plan).length > 0, expected, `planCapabilityDeltas: ${label}`);
  };
  counts('### Capability: workflow\nNo requirement changes: corrects a format string', false, 'only No requirement changes with reason');
  counts('### Capability: workflow\nNo requirement changes: first\n\n### Capability: records\nNo requirement changes: second', false, 'multiple No requirement changes');
  counts('### Capability: workflow\nNo requirement changes', true, 'No requirement changes without reason');
  counts('### Capability: workflow\n#### Added requirements\n##### Requirement: New rule\nA rule.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'added requirement');
  counts('### Capability: workflow\n#### Changed requirements\n##### Requirement: R1\nUpdated.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'changed requirement');
  counts('### Capability: workflow\n#### Removed requirements\n##### Requirement: R1\nBecause obsolete.', true, 'removed requirement');
  counts('### Capability: workflow\nNo requirement changes: untouched\n\n### Capability: records\n#### Added requirements\n##### Requirement: R9\nAdded.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'mixed plan');
  counts('### Capability: workflow\nunreadable text with no heading', true, 'block that cannot be read');
  counts('### Capability: workflow\n#### Weird heading\n##### Requirement: R1\nText.', true, 'unknown group heading');
  counts('### Capability: workflow\nNo requirement changes: why\n#### Added requirements\n##### Requirement: R1\nText.', true, 'No requirement changes mixed with group');
  counts('No requirement changes: why\n\n### Capability: records\n#### Added requirements\n##### Requirement: R9\nAdded.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'leading No requirement changes followed by real capability addition');
  counts('### Capability: workflow\nNo requirement changes: untouched\n\n### Capability records\n#### Added requirements\n##### Requirement: R9\nAdded.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'valid no-change block followed by malformed Capability heading');
  counts('No requirement changes: why\n\n### Capability: workflow\nNo requirement changes: untouched', true, 'stray text before valid no-change block');
  counts('none\n\n### Capability: records\n#### Added requirements\n##### Requirement: R9\nAdded.\n\n###### Scenario: S\n- **WHEN** x\n- **THEN** y', true, 'leading none followed by a real addition');
  counts('No requirement changes: why\n\n### Capability: records\nunreadable text', true, 'leading No requirement changes followed by a block that cannot be read');
  counts('### Capability: workflow\nNo requirement changes: why\n##### Requirement: R1\nText.', true, 'a requirement with no group heading under a no-change block');
  counts('No requirement changes: a reason\nthat runs on to a second line', false, 'a reason on two lines');
});

test('advance counts open findings of the evidence draft only, not of review drafts waiting to be recorded', () => {
  const dir = mkdtempSync(join(tmpdir(), 'govkit-drafts-'));
  try {
    for (const f of ['plan-ledger.evidence.md', 'plan-ledger.delivery-review.md']) writeFileSync(join(dir, f), `entry: ?\nkind: evidence\n\n## Findings\n- [open] in ${f}\n`);
    assert.equal(draftFindings(dir).length, 2);
    const only = draftFindings(dir, /^plan-ledger\.evidence\.md$/);
    assert.deepEqual(only.map(x => [x.entry, x.n, x.status]), [['plan-ledger.evidence.md', 1, 'open']]);
  } finally { rmSync(dir, {recursive: true, force: true}); }
});

test('tests never inherit the host session: no PASEO_ or ANTIGRAVITY_ variable, and GOVKIT_ only as a fixture sets it', () => {
  assert.deepEqual(Object.keys(NOLAUNCH).filter(k => /^(PASEO_|ANTIGRAVITY_)/.test(k)), []);
  assert.deepEqual(Object.keys(NOLAUNCH).filter(k => k.startsWith('GOVKIT_')), ['GOVKIT_LAUNCHER']);
});
