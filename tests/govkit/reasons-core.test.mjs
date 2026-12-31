// Reasons required at plan and delivery (reasons-core.mjs), action rules/read (milestones.mjs, hand.mjs), and direct-change warnings (V16, V17, V23).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parsePlan, planShown} from '../../govkit/bin/lib/plan.mjs';
import {checkPlan} from '../../govkit/bin/lib/plan-check-core.mjs';
import {planReasons, evaluateDelivery, expectedPlace, projectRulesSection, missingProofFiles, scaffoldDeliveryReasons} from '../../govkit/bin/lib/reasons-core.mjs';
import {parseFixProofs, fixProofProblems, isBadFixPath} from '../../govkit/bin/lib/finding-core.mjs';
import {fixLinesOf} from '../../govkit/bin/lib/deliver-core.mjs';
import {changeFacts} from '../../govkit/bin/lib/change-report-core.mjs';
import {plannedProofs} from '../../govkit/bin/lib/change-artifact.mjs';
import {parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';
import {BEGIN, END, isKitBlockUpdate} from '../../govkit/bin/lib/install-core.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';

const deliveryReasons = opts => evaluateDelivery(opts).reasons;
const replacedOrGoneLine = opts => evaluateDelivery(opts).reviewLine;
const missingLoosenedLines = opts => evaluateDelivery(opts).missingLoosened;

const KIT_ROOT = fileURLToPath(new URL('../../govkit', import.meta.url));

const GATES = parseGatesConfig(readFileSync(join(KIT_ROOT, 'config/gates.yaml'), 'utf8'));
const diffOf = (path, {add = [], del = [], mode = '', start = 1} = {}) =>
  [`diff --git a/${path} b/${path}`, ...(mode ? [`${mode} file mode 100644`] : []), `--- a/${path}`, `+++ b/${path}`, `@@ -${start} +${start} @@`, ...del.map(l => `-${l}`), ...add.map(l => `+${l}`)].join('\n');

const basePlan = ({extraMeaning = '', parts = '- `govkit/bin/lib/a.mjs`: updates a', tests = '- V1 [suite everyday] Behaviour · risk · proof · cheaper: unit test is cheapest · task 1', write = '`govkit/bin/lib/a.mjs`'} = {}) => parsePlan(`# Intent

Status: draft

## Ratings & models
Risk: low: small
Openness: low: clear
Reach: low: local

# Plan

## Executive summary
- Code size: +2 -1

## Parts affected
${parts}

${extraMeaning}

## Tasks

### Tests
${tests}

### 1. Edit
Realizes: Behaviour
Write: ${write}
Read: none
Verify: command
Proof: \`node --test a.test.mjs\` exits 0
Where: here: a.mjs
- 1.1 \`govkit/bin/lib/a.mjs\`: change it
`);

test('V16: placement rules apply only in kit source, check prose place, and highlight always-on and could be stronger', () => {
  const inst = basePlan({write: '`govkit/cards/planning.md`'});
  assert.deepEqual(planReasons(inst, {gatesConfig: GATES, kitSource: false}), []);
  const miss = planReasons(inst, {gatesConfig: GATES, kitSource: true});
  assert.ok(miss.some(m => /govkit\/cards\/planning\.md.*has no bullet/.test(m)));

  const wrong = basePlan({
    write: '`govkit/cards/planning.md`',
    extraMeaning: '## Where each rule sits\n- `govkit/cards/planning.md`: a rule · standard · wrong place',
  });
  assert.ok(planReasons(wrong, {gatesConfig: GATES, kitSource: true}).some(m => /expected "card"/.test(m)));

  const badPlace = basePlan({
    write: '`govkit/cards/planning.md`',
    extraMeaning: '## Where each rule sits\n- `govkit/cards/planning.md`: a rule · bogus · why',
  });
  assert.ok(planReasons(badPlace, {gatesConfig: GATES, kitSource: true}).some(m => /unknown place "bogus"/.test(m)));

  const good = basePlan({
    write: '`govkit/cards/planning.md`, `AGENTS.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/records/change.md`, `tests/TESTING.md`',
    extraMeaning: [
      '## Where each rule sits',
      '- `govkit/cards/planning.md`: planning rule · card · one action uses it',
      '- `AGENTS.md`: direct-change notice · always-on · runs before any command',
      '- `govkit/rules/always.md`: direct-change notice · always-on · runs before any command',
      '- `govkit/rules/findings.md`: findings check · rule · could be stronger: not automated yet',
      '- `govkit/records/change.md`: cheaper field · record · shape of a bullet',
      '- `tests/TESTING.md`: test layout · guide · repo fact',
    ].join('\n'),
  });
  assert.deepEqual(planReasons(good, {gatesConfig: GATES, kitSource: true}), []);
  const shown = planShown(good);
  assert.match(shown, /### Rules to notice/);
  assert.match(shown, /direct-change notice · always-on/);
  assert.match(shown, /could be stronger: not automated yet/);
  assert.doesNotMatch(shown, /test layout · guide/);
  assert.equal(expectedPlace('govkit/standards/testing.md'), 'standard');
  assert.equal(expectedPlace('govkit/preamble/route.md'), 'always-on');
  assert.equal(expectedPlace('govkit/design.md'), 'guide');
});

test('V16: new code needs Existing-Surface Check and suite lines need cheaper:', () => {
  const newLone = basePlan({parts: '- `new: govkit/bin/lib/foo.mjs`: new helper'});
  assert.ok(newLone.affected.parts.some(p => p.path === 'govkit/bin/lib/foo.mjs' && p.isNew));
  assert.ok(planReasons(newLone, {gatesConfig: GATES}).some(m => /Existing-Surface Check/.test(m)));
  const newNoCheck = basePlan({parts: '- `new: govkit/bin/lib/foo.mjs`: new helper\n- Evidence read: none'});
  assert.ok(checkPlan(newNoCheck, {gatesConfig: GATES}).some(m => /Existing-Surface Check/.test(m)));
  const newWithCheck = basePlan({parts: '- `new: govkit/bin/lib/foo.mjs`: new helper\n- Existing-Surface Check: searched lib/, none fits'});
  assert.deepEqual(planReasons(newWithCheck, {gatesConfig: GATES}), []);

  const noCheaper = basePlan({tests: '- V1 [suite everyday] Behaviour · risk · proof · task 1'});
  assert.equal(plannedProofs('- V1 [suite everyday] Behaviour · risk · proof · task 1').bad.length, 0);
  assert.ok(planReasons(noCheaper, {gatesConfig: GATES}).some(m => /V1.*cheaper:/.test(m)));

  const oneOff = basePlan({tests: '- V1 [one-off] Check · risk · proof · task 1'});
  assert.deepEqual(planReasons(oneOff, {gatesConfig: GATES}), []);
});

test('V17: delivery refuses loosened tests, silencing, rules, unnamed deps, expired/due until:, unmarked skips, and unplaced instructions', () => {
  const diff = [
    diffOf('tests/a.test.mjs', {del: ["test('x', () => {", '  assert.equal(1, 1);', '});'], add: ["test.skip('y', () => {});"]}),
    diffOf('src/a.mjs', {add: ['const a = 1; // eslint-disable-line']}),
    diffOf('package.json', {add: ['"foo": "1"']}),
    diffOf('govkit/cards/planning.md', {add: ['rule']}),
  ].join('\n');
  const facts = changeFacts({diff, before: {'package.json': '{"dependencies":{}}'}, after: {'package.json': '{"dependencies":{"foo":"1"}}'}});
  const testFiles = {
    'tests/a.test.mjs': "test.skip('y', () => {});\n",
    'tests/old.test.mjs': '// until: 2026-12-01\ntest.skip("old", () => {});\n',
    'tests/due.test.mjs': '// until: my-change\ntest("temp", () => {});\n',
  };
  const bad = deliveryReasons({plan: basePlan(), planText: 'no deps mentioned', facts, testFiles, today: '2026-12-22', changeName: 'my-change', gatesConfig: GATES, kitSource: true});
  assert.ok(bad.some(m => /`tests\/a\.test\.mjs`.*Loosened/.test(m)));
  assert.ok(bad.some(m => /`src\/a\.mjs`.*Loosened/.test(m)));
  assert.ok(bad.some(m => /`package\.json`|New dependency "foo"/.test(m)));
  assert.ok(bad.some(m => /Temporary mark expired.*tests\/old\.test\.mjs:1/.test(m)));
  assert.ok(bad.some(m => /Temporary mark due.*tests\/due\.test\.mjs:1/.test(m)));
  assert.ok(bad.some(m => /Unmarked skip.*tests\/a\.test\.mjs:1/.test(m)));
  assert.ok(bad.some(m => /changed instruction file `govkit\/cards\/planning\.md`/.test(m)));

  // Non-kit source ignores instruction file placement.
  const nonKit = deliveryReasons({plan: basePlan(), planText: 'uses foo', facts, testFiles: {'tests/a.test.mjs': '// until: 2027-01-01\ntest.skip("y", () => {});\n'}, today: '2026-12-22', changeName: 'my-change', gatesConfig: GATES, kitSource: false});
  assert.ok(!nonKit.some(m => /instruction file/.test(m)));
  assert.ok(!nonKit.some(m => /Unmarked skip/.test(m)));
  assert.ok(!nonKit.some(m => /New dependency/.test(m)));

  const answered = parsePlan(`# Intent\n# Plan\n## Where each rule sits\n- \`govkit/cards/planning.md\`: x · card · one action\n# Delivery\n## Loosened tests and rules\n- \`tests/a.test.mjs\`: replaced\n- \`src/a.mjs\`: legacy api\n`);
  const ok = deliveryReasons({
    plan: answered,
    planText: 'uses foo',
    facts,
    testFiles: {'tests/a.test.mjs': '// until: 2027-01-01\ntest.skip("y", () => {});\n'},
    today: '2026-12-22',
    changeName: 'my-change',
    gatesConfig: GATES,
    kitSource: true,
  });
  assert.deepEqual(ok, []);
});

test('a new skip passes as permanent only with its own reason, and is listed with it', () => {
  const facts = (path, lines, at) => {
    const diff = [`diff --git a/${path} b/${path}`, `--- a/${path}`, `+++ b/${path}`, `@@ -0,0 +${at} @@`, `+${lines[at - 1]}`].join('\n');
    return changeFacts({diff, tests: {stays: {[path]: `${lines.join('\n')}\n`}}});
  };
  const passes = [
    ["test.skip('a', () => {}); // permanent: no release on Windows"],
    ['// permanent: no release on Windows', "test.skip('a', () => {});"],
    ['/* permanent: no release on Windows */', "test.skip('a', () => {});"],
    ['# permanent: no release on Windows', '@pytest.mark.skipif(', '    sys.platform == "win32", reason="x")'],
  ];
  for (const lines of passes) {
    const at = lines.findIndex(l => /skip/.test(l) && !/permanent/.test(l)) + 1 || 1, f = facts('tests/a.test.mjs', lines, at);
    assert.deepEqual(deliveryReasons({facts: f}), [], lines.join(' / '));
    assert.deepEqual(f.loosened, []);
    assert.equal(f.lines.at(-1), `- Permanent skips added: tests/a.test.mjs:${at}: no release on Windows`);
  }
  const refused = [
    [["test.skip('a', () => {});"], 1],
    [["test.skip('a', () => {}); // permanent:"], 1],
    [["test.skip('a', () => {}); // permanent: <reason>"], 1],
    [["test.skip('a', () => {}); // permanent: TODO"], 1],
    [["test.skip('a', () => {}); // permanent: no Windows", "test.skip('b', () => {});"], 2],
    [["/* permanent: no Windows */ test.skip('a', () => {});", "test.skip('b', () => {});"], 2],
    [["test.only('a', () => {}); // permanent: the only one that matters"], 1],
    [["test('a', {only: true}, () => {}); // permanent: the only one that matters"], 1],
    [["const s = '// permanent: in a string'; test.skip('a', () => {});"], 1],
    [["test('a', {skip: process.platform === 'win32'}, () => {});"], 1],
  ];
  for (const [lines, at] of refused) {
    const f = facts('tests/a.test.mjs', lines, at), said = deliveryReasons({facts: f});
    assert.ok(said.some(m => /Unmarked skip.*until:.*permanent: <reason>/.test(m)), lines.join(' / '));
    assert.deepEqual(f.loosened, ['tests/a.test.mjs']);
  }
  const lost = changeFacts({diff: ['diff --git a/tests/a.test.mjs b/tests/a.test.mjs', '@@ -1 +1 @@', "-test('gone', () => {});", "-test('also gone', () => {});", "+test.skip('a', () => {}); // permanent: no Windows"].join('\n'), tests: {stays: {'tests/a.test.mjs': "test.skip('a', () => {}); // permanent: no Windows\n"}}});
  assert.deepEqual(lost.loosened, ['tests/a.test.mjs']);
  assert.match(lost.lines.at(-1), /^- Permanent skips added: /);
});

test('a new file with a permanent and an unmarked skip stays named: one is listed, the other refused', () => {
  const path = 'tests/new.test.mjs', lines = ["test.skip('a', () => {}); // permanent: no release on Windows", "test.skip('b', () => {});"];
  const facts = changeFacts({diff: diffOf(path, {mode: 'new', add: lines}), tests: {fresh: {[path]: `${lines.join('\n')}\n`}}});
  assert.deepEqual(facts.loosened, [path]);
  assert.ok(facts.lines.includes(`- Permanent skips added: ${path}:1: no release on Windows`));
  const refused = deliveryReasons({facts}).filter(m => m.startsWith('Unmarked skip'));
  assert.equal(refused.length, 1);
  assert.match(refused[0], /tests\/new\.test\.mjs:2/);
});

test('an until: mark counts in a comment, not in sample text inside a string', () => {
  const at = line => deliveryReasons({testFiles: {'tests/a.test.mjs': `${line}\n`}, today: '2026-12-22', changeName: 'my-change'}).length;
  for (const line of ['// until: 2026-12-01', "test.skip('it', () => {}); // don't keep, until: 2026-12-01", '# until: my-change', ' * until: my-change', "const url = 'http://x'; // until: 2026-12-01"]) assert.equal(at(line), 1, line);
  for (const line of ["const sample = '// until: 2026-12-01';", 'const until = "until: 2026-12-01";', '// until: 2027-01-01', '// wait until it ends']) assert.equal(at(line), 0, line);
  const long = `${"a/'b' ".repeat(20_000)}until: 2026-12-01`, from = Date.now();
  assert.equal(at(long), 0); assert.ok(Date.now() - from < 1000);
});

test('V9: an action the plan does not list stops delivery and is named; a listed one passes', () => {
  const plan = {actions: ['push to origin'], tasks: [{n: 1, actions: ['run migration']}]};
  const ev = (task, body) => ({header: [{key: 'kind', value: 'evidence'}, {key: 'task', value: String(task)}], body});
  const ok = deliveryReasons({plan, evidence: [ev(1, '## Actions that needed a yes\n- run migration · where: staging\n- push to origin\n- none\n')]});
  assert.deepEqual(ok, []);
  const bad = deliveryReasons({plan, evidence: [ev(1, '## Actions that needed a yes\n- delete prod db · where: prod\n- install global tool\n')]});
  assert.equal(bad.length, 2);
  assert.match(bad[0], /delete prod db/);
  assert.match(bad[1], /install global tool/);
  const loose = deliveryReasons({plan, evidence: [ev(1, '## Actions that needed a yes\ndelete prod db\n1. install global tool\n  a line that goes on\n')]});
  assert.equal(loose.length, 2, 'a plain or numbered line counts too');
  for (const only of ['  - delete prod db · where: prod', '  delete prod db', '- none\n  - delete prod db', '* delete prod db']) assert.equal(deliveryReasons({plan, evidence: [ev(1, `## Actions that needed a yes\n${only}\n`)]}).length, 1, only);
  assert.deepEqual(deliveryReasons({plan, evidence: [ev(1, '## Actions that needed a yes\n- push to origin\n  after the merge\n')]}), [], 'a wrapped line belongs to its item');
  for (const no of ['none', '- none', 'none: nothing was needed', 'not applicable', 'No.']) assert.deepEqual(deliveryReasons({plan, evidence: [ev(1, `## Actions that needed a yes\n${no}\n`)]}), [], no);
});

test('no project rules and no read lines give no section', () => {
  assert.equal(projectRulesSection({rules: [], read: []}), '');
});

test('V10: only a real kit update silences the warning for AGENTS.md', () => {
  const sha = s => createHash('sha256').update(s).digest('hex');
  const blk = body => `${BEGIN}\n${body}\n${END}\n`;
  const rec = (version, block, pretty = false) => JSON.stringify({version, block: sha(block)}, null, pretty ? 2 : 0);
  const oldBlock = blk('old rule\nanother old rule');
  const newBlock = blk('new rule\nanother new rule');
  const editedBlock = blk('new rule');
  const beforeAgents = `# Project\nkeep me\n${oldBlock}tail\n`;
  const afterAgents = `# Project\nkeep me\n${newBlock}tail\n`;
  const beforeRecord = rec('govkit-v0.5.0', oldBlock);
  const afterRecord = rec('govkit-v0.6.0', newBlock);

  assert.equal(isKitBlockUpdate({agents: beforeAgents, record: beforeRecord}, {agents: afterAgents, record: afterRecord}), true, 'real replacement');
  assert.equal(isKitBlockUpdate(
    {agents: beforeAgents, record: beforeRecord},
    {agents: `# Project\nkeep me\n${editedBlock}tail\n`, record: rec('govkit-v0.5.0', editedBlock, true)},
  ), false, 'rule removed inside the block with only a reformatted record');
  assert.equal(isKitBlockUpdate(
    {agents: beforeAgents, record: beforeRecord},
    {agents: `# Project\nkeep me\n${editedBlock}tail\n`, record: afterRecord},
  ), false, 'block does not match its recorded hash');
  assert.equal(isKitBlockUpdate(
    {agents: beforeAgents, record: beforeRecord},
    {agents: `# Project\n${newBlock}tail\n`, record: afterRecord},
  ), false, 'rule removed outside the block');
  assert.equal(isKitBlockUpdate(
    {agents: '# Project\nkeep me\ntail\n', record: beforeRecord},
    {agents: afterAgents, record: afterRecord},
  ), false, 'before text with no kit block');
  assert.equal(isKitBlockUpdate({agents: beforeAgents, record: null}, {agents: afterAgents, record: afterRecord}), false, 'missing before record');
  assert.equal(isKitBlockUpdate({agents: beforeAgents, record: beforeRecord}, {agents: afterAgents, record: null}), false, 'missing after record');
  assert.equal(isKitBlockUpdate({agents: beforeAgents, record: '{bad'}, {agents: afterAgents, record: afterRecord}), false, 'unreadable record');
});

test('V4: recorded tests missing are named once with first task, respect touched files, survive special names, and ignore unrecorded evidence', () => {
  const special = 'a "q" `b` \nline';
  const ev = (task, lines) => ({header: [{key: 'kind', value: 'evidence'}, {key: 'outcome', value: 'done'}, {key: 'task', value: String(task)}], body: `## Proof observed\n${lines}\n`});
  const evidence = [
    ev(1, `Tests added (written by the command): \`tests/a.test.mjs\` ${JSON.stringify(['gone_one', 'moved_one', 'elsewhere', special])}`),
    ev(2, `Tests added (written by the command): \`tests/a.test.mjs\` ${JSON.stringify(['gone_one'])}`),
    ev(3, '- V1: ran → passed'),
  ];
  const facts = {changed: ['tests/a.test.mjs', 'tests/b.test.mjs'], losses: [], loosened: [], ruleFiles: [], skips: [], newDeps: []};
  const testFiles = {
    'tests/a.test.mjs': "test('kept', () => {});\n",
    'tests/b.test.mjs': "test('moved_one', () => {});\n",
    'tests/untouched.test.mjs': "test('elsewhere', () => {});\n",
  };
  const bad = deliveryReasons({facts, testFiles, evidence});
  const gone = bad.filter(m => m.includes('gone_one'));
  assert.equal(gone.length, 1);
  assert.match(gone[0], /tests\/a\.test\.mjs.*gone_one.*task 1/);
  assert.ok(!bad.some(m => m.includes('moved_one')), 'found in another touched test file');
  assert.ok(bad.some(m => m.includes('elsewhere') && m.includes('task 1')), 'untouched file does not count');
  assert.ok(bad.some(m => m.includes(special) && m.includes('task 1')), 'special name survives JSON record');
  assert.deepEqual(deliveryReasons({facts, testFiles, evidence: [ev(3, '- V1: ran → passed')]}), []);
});

test('V5: in a file that cannot be read, a replacement must still be there by name', () => {
  const path = 'pkg/a_test.go', testFiles = {[path]: 'func TestNew(t *testing.T) {\n}\n'}, facts = {changed: [path], losses: [{path, lost: ['TestOld'], changed: [], checks: []}], loosened: [path]};
  const said = name => deliveryReasons({facts, testFiles, plan: parsePlan(`# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- \`${path}\` › TestOld: replaced by \`${path}\` › ${name}\n`)});
  assert.deepEqual(said('TestNew'), []);
  assert.match(said('TestInvented').join('\n'), /which is not there.*gone: <why/);
});

test('V5: lost tests require valid replacement or gone reason; file-level reason only for changed, checks or unmarked skip', () => {
  const before = "test('old', () => { assert.ok(1); assert.ok(2); });\ntest('stay', () => { assert.ok(3); });\n";
  const after = "test('stay', () => { assert.ok(3); });\ntest('rep', () => { assert.ok(1); });\ntest.skip('sk', () => {});\n";
  const diff = diffOf('tests/a.test.mjs', {del: before.trim().split('\n'), add: after.trim().split('\n')});
  const facts = changeFacts({diff, tests: {staysBefore: {'tests/a.test.mjs': before}, stays: {'tests/a.test.mjs': after}}});
  const testFiles = {'tests/a.test.mjs': after};
  const planWith = body => parsePlan(`# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n${body}\n`);

  // No answer: refuses lost test with line to fill.
  const noAns = deliveryReasons({facts, testFiles});
  assert.ok(noAns.some(m => m.includes('`tests/a.test.mjs` › old') && m.includes('fill in ## Loosened tests and rules: - `tests/a.test.mjs` › old: replaced by `<file>` › <test>')));
  // Empty gone: reason, missing replacement, skipped replacement all refused.
  assert.ok(deliveryReasons({plan: planWith('- `tests/a.test.mjs` › old: gone:   '), facts, testFiles}).some(m => m.includes('old')));
  assert.ok(deliveryReasons({plan: planWith('- `tests/a.test.mjs` › old: replaced by `tests/a.test.mjs` › missing'), facts, testFiles}).some(m => m.includes('not there')));
  assert.ok(deliveryReasons({plan: planWith('- `tests/a.test.mjs` › old: replaced by `tests/a.test.mjs` › sk'), facts, testFiles}).some(m => m.includes('skipped')));

  // Valid replacement passes, and no file-level reason is asked when the only loss was the removed test (ignore unmarked skip via until:).
  const afterNoSkip = "test('stay', () => { assert.ok(3); });\ntest('rep', () => { assert.ok(1); });\n";
  const factsClean = changeFacts({diff: diffOf('tests/a.test.mjs', {del: before.trim().split('\n'), add: afterNoSkip.trim().split('\n')}), tests: {staysBefore: {'tests/a.test.mjs': before}, stays: {'tests/a.test.mjs': afterNoSkip}}});
  const okRep = planWith('- `tests/a.test.mjs` › old: replaced by `tests/a.test.mjs` › rep');
  assert.deepEqual(deliveryReasons({plan: okRep, facts: factsClean, testFiles: {'tests/a.test.mjs': afterNoSkip}}), []);
  assert.equal(replacedOrGoneLine({plan: okRep, facts: factsClean, testFiles: {'tests/a.test.mjs': afterNoSkip}}), '- Tests replaced or gone: `tests/a.test.mjs` › old: replaced by `tests/a.test.mjs` › rep');

  // File-level gone: passes too.
  assert.deepEqual(deliveryReasons({plan: planWith('- `tests/a.test.mjs`: gone: feature removed'), facts: factsClean, testFiles: {'tests/a.test.mjs': afterNoSkip}}), []);

  // Staying test with fewer assertions still needs the file-level reason.
  const lessAfter = "test('stay', () => {});\ntest('rep', () => { assert.ok(1); });\n";
  const factsLess = changeFacts({diff: diffOf('tests/a.test.mjs', {del: before.trim().split('\n'), add: lessAfter.trim().split('\n')}), tests: {staysBefore: {'tests/a.test.mjs': before}, stays: {'tests/a.test.mjs': lessAfter}}});
  assert.ok(deliveryReasons({plan: okRep, facts: factsLess, testFiles: {'tests/a.test.mjs': lessAfter}}).some(m => m.startsWith('Loosened tests and rules: `tests/a.test.mjs`')));

  // Unmarked skip still needs the file-level reason.
  assert.ok(deliveryReasons({plan: okRep, facts, testFiles}).some(m => m.startsWith('Loosened tests and rules: `tests/a.test.mjs`')));
});

test('V7: planReasons refuses worker task writing under plans/ and allows here task', () => {
  const workerPlan = parsePlan('# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 2. Build\nWrite: `src/a.mjs`, `plans/p1/ledger.md`\nRead: none\nVerify: command\nProof: `node --test`\nWhere: a worker\n');
  const bad = planReasons(workerPlan);
  assert.equal(bad.length, 1);
  assert.equal(bad[0], 'task 2: a worker cannot write `plans/p1/ledger.md` (nothing under .git, .govkit, items/ or plans/); leave it out. A worker reports its results under ## Proof observed, which the command files');

  const herePlan = parsePlan('# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 2. Record\nWrite: `plans/p1/change.md`\nRead: none\nVerify: command\nProof: `node --test`\nWhere: here: own record\n');
  assert.deepEqual(planReasons(herePlan), []);

  const mixedPlan = parsePlan('# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 2. Build\nWrite: `Plans/p1/change.md`\nRead: none\nVerify: command\nProof: `node --test`\nWhere: a worker\n');
  assert.equal(planReasons(mixedPlan).length, 1);
  assert.match(planReasons(mixedPlan)[0], /Plans\/p1\/change\.md/);
});

test('V1: unwritable paths are refused for workers in any case, allowed for here tasks, and .github/ or src/items/ are allowed', () => {
  const paths = ['.git/config', '.govkit/hand/x', 'items/a.md', 'plans/p1/ledger.md', 'Items/b.md'];
  const planWith = (where, list) => parsePlan(`# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 3. Build\nWrite: ${list.map(p => `\`${p}\``).join(', ')}\nRead: none\nVerify: command\nProof: \`node --test\`\nWhere: ${where}\n`);
  assert.deepEqual(
    planReasons(planWith('a worker', paths)),
    paths.map(p => `task 3: a worker cannot write \`${p}\` (nothing under .git, .govkit, items/ or plans/); leave it out. A worker reports its results under ## Proof observed, which the command files`),
  );
  assert.deepEqual(planReasons(planWith('here: own record', paths)), []);
  assert.deepEqual(planReasons(planWith('a worker', ['.github/workflows/ci.yml', 'src/items/a.mjs'])), []);
});

test('V8: missingProofFiles notes each missing file path once per task, skips new:, existing, globs, top-level files, and observation tasks', () => {
  const plan = parsePlan(`# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 1. Create\nWrite: \`new: src/created.mjs\`, \`new: src/fresh/\`\nRead: none\nVerify: command\nProof: \`node --test tests/missing.test.mjs ./tests/missing.test.mjs ./tests/prefixed.test.mjs tests/exists.test.mjs src/created.mjs ./src/created.mjs src/fresh/sub.mjs tests/*.test.mjs top.mjs ./top.mjs\` passes\nWhere: a worker\n\n### 2. Observe\nWrite: none\nRead: none\nVerify: observation\nProof: \`check docs/absent.md\` is read by the reviewer\nWhere: a worker\n`);
  const there = new Set(['tests/exists.test.mjs']);
  assert.deepEqual(missingProofFiles(plan, p => there.has(p)), [
    'task 1: Proof names `tests/missing.test.mjs`, which does not exist and which no task marks `new:`; name the right file, or mark it `new:` in the Write list of the task that creates it',
    'task 1: Proof names `tests/prefixed.test.mjs`, which does not exist and which no task marks `new:`; name the right file, or mark it `new:` in the Write list of the task that creates it',
  ]);
  const crossTask = parsePlan('# Intent\nStatus: draft\n\n# Plan\n\n## Tasks\n\n### 1. Check\nWrite: `src/a.mjs`\nVerify: command\nProof: `node --test ./tests/later.test.mjs` passes\nWhere: a worker\n\n### 2. Add\nWrite: `new: tests/later.test.mjs`\nVerify: command\nProof: `node --test tests/later.test.mjs` passes\nWhere: a worker\n');
  assert.deepEqual(missingProofFiles(crossTask, () => false), []);
});

test('V5: a skipped replacement is refused also in a file that cannot be read', () => {
  const jsxPath = 'tests/a.test.jsx';
  const jsxFiles = {[jsxPath]: "test.skip('new', () => {});\n"};
  const jsxFacts = {changed: [jsxPath], losses: [{path: jsxPath, lost: ['old'], changed: [], checks: []}], loosened: [jsxPath]};
  const jsxPlan = parsePlan(`# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- \`${jsxPath}\` › old: replaced by \`${jsxPath}\` › new\n`);
  assert.ok(deliveryReasons({facts: jsxFacts, testFiles: jsxFiles, plan: jsxPlan}).some(m => m.includes('which is skipped')));
});

test('V5: the answers of two tests are found in any order when one title begins with the other', () => {
  const apiPath = 'tests/api.test.mjs';
  const apiFacts = {changed: [apiPath], losses: [{path: apiPath, lost: ['api', 'api: empty'], changed: [], checks: []}], loosened: [apiPath]};
  const apiPlan = parsePlan(`# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- \`${apiPath}\` › api: empty: gone: endpoint removed\n- \`${apiPath}\` › api: gone: old api removed\n`);
  assert.deepEqual(deliveryReasons({facts: apiFacts, testFiles: {[apiPath]: ''}, plan: apiPlan}), []);
});

test('V2: a recorded proof with the right exit and the wrong output is read back as failed', async () => {
  const {recordedCheck} = await import('../../govkit/bin/lib/deliver-core.mjs');
  const hash = '0'.repeat(40);
  const failedEntry = {
    header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'abc'}],
    body: [
      '## Proofs run',
      '- task 1 · `node -e "console.log(\'wrong\');process.exit(3)"` · exit 3 · 0.1 s · expected exit 3 · expected `right`',
      '    exit 3 · expected exit 3 · output:',
      '    wrong',
      '',
      '## Mechanical check',
      '- Proof lines: task 1 111111111111',
      '- Verdicts: project passed; task 1 failed',
      `- Checked on: code ${hash} · default branch main · project check passed`,
    ].join('\n'),
  };
  const rcFail = recordedCheck(failedEntry);
  assert.equal(rcFail.proofResults[0].verdict, 'failed');
  const twoPassedLines = {...failedEntry, body: failedEntry.body.replace(/^- task 1 .*\n.*\n.*$/m, '- task 1 · `sh a` · exit 0 · 0.1 s\n    ok\n- task 1 · `sh b` · exit 0 · 0.1 s\n    ok')};
  assert.deepEqual(recordedCheck(twoPassedLines).proofResults.map(r => r.verdict), ['failed', 'failed'], 'a recorded failure stands when no line shows it');

  const passedEntry = {
    header: [{key: 'kind', value: 'delivery-review'}, {key: 'base', value: 'abc'}],
    body: [
      '## Proofs run',
      '- task 1 · `node -e "console.log(\'right\');process.exit(3)"` · exit 3 · 0.1 s · expected exit 3 · expected `right`',
      '    right',
      '',
      '## Mechanical check',
      '- Proof lines: task 1 111111111111',
      '- Verdicts: project passed; task 1 passed',
      `- Checked on: code ${hash} · default branch main · project check passed`,
    ].join('\n'),
  };
  const rcPass = recordedCheck(passedEntry);
  assert.equal(rcPass.proofResults[0].verdict, 'passed');
});

test('V1: deliveryReasons checks fix proofs for missing, duplicate, missing patch, test/plans path, and empty reason', () => {
  const withProofs = body => parsePlan(`# Intent\n# Plan\n# Delivery\n## Proof of fixes\n${body}\n`);
  const miss = deliveryReasons({fixIds: ['10.9'], plan: withProofs('')});
  assert.equal(miss[0], 'Proof of fixes: finding 10.9 was corrected and has no proof; under # Delivery, in ## Proof of fixes, write - 10.9: `<command that runs its test>` with a diff block below it that takes out only this correction, or - 10.9: no test: <why this fix needs none>');

  const dup = deliveryReasons({fixIds: ['10.9'], plan: withProofs('- 10.9: no test: one\n- 10.9: no test: two')});
  assert.match(dup[0], /10\.9.*two entries/);

  const noPatch = deliveryReasons({fixIds: ['10.9'], plan: withProofs('- 10.9: `node --test a.test.mjs`')});
  assert.match(noPatch[0], /10\.9.*no diff patch/);

  const emptyReason = deliveryReasons({fixIds: ['10.4'], plan: withProofs('- 10.4: no test:   ')});
  assert.match(emptyReason[0], /10\.4.*empty no test reason/);

  for (const badPath of ['tests/a.test.mjs', 'plans/p1/change.md', 'src/foo.test.js']) {
    const body = `- 10.9: \`node --test\`\n  \`\`\`diff\n  --- a/${badPath}\n  +++ b/${badPath}\n  @@ -1 +1 @@\n  -a\n  +b\n  \`\`\``;
    const bad = deliveryReasons({fixIds: ['10.9'], plan: withProofs(body)});
    assert.match(bad[0], new RegExp(`10\\.9.*${badPath.replace(/\./g, '\\.')}`), badPath);
  }

  const good = `- 10.9: \`node --test a.test.mjs\`\n  \`\`\`diff\n  --- a/src/a.mjs\n  +++ b/src/a.mjs\n  @@ -1 +1 @@\n  -a\n  +b\n  \`\`\`\n- 10.4: no test: comment only`;
  assert.deepEqual(deliveryReasons({fixIds: ['10.9', '10.4'], plan: withProofs(good)}), []);
});

test('V3: planned Tests that go refuses kept or skipped tests, answers dropped ones, prefers Delivery, ignores case:, and checks Go comments by line', () => {
  const planOf = (toGo, delivery = '') => parsePlan(`# Intent\n## Strategy check\nKind: simplify\n\n## Tests\n- \`tests/a.test.mjs\` · with the code · covers a\n- Time: \`everyday\` · 1 s → 2 s · idle\n\n# Plan\n## Tests that go\n${toGo}\n${delivery ? `\n# Delivery\n## Loosened tests and rules\n${delivery}\n` : ''}`);
  const goneFacts = (path, lost) => ({changed: [path], losses: [{path, lost, changed: [], checks: []}], loosened: [path], ruleFiles: [], skips: [], newDeps: []});

  // One of two listed tests gone (needs no second answer), the other stays skipped (refused).
  const two = '- `tests/a.test.mjs` › first · checks: a · gone: removed\n- `tests/a.test.mjs` › second · checks: b · gone: removed';
  const staySkipped = "test.skip('second', () => {});\n";
  const badKept = deliveryReasons({plan: planOf(two), facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': staySkipped}});
  assert.equal(badKept.length, 1);
  assert.match(badKept[0], /Tests that go: `tests\/a\.test\.mjs` › second is still in `tests\/a\.test\.mjs`/);

  // Both gone with valid planned answers: passes with no Delivery answer and is listed in replacedOrGoneLine.
  const bothPlan = planOf('- `tests/a.test.mjs` › first · checks: a · replaced by `tests/a.test.mjs` › rep · broken once: broke\n- `tests/a.test.mjs` › second · checks: b · gone: removed');
  const repFiles = {'tests/a.test.mjs': "test('rep', () => { assert.ok(1); });\n"};
  assert.deepEqual(deliveryReasons({plan: bothPlan, facts: goneFacts('tests/a.test.mjs', ['first', 'second']), testFiles: repFiles}), []);
  assert.equal(replacedOrGoneLine({plan: bothPlan, facts: goneFacts('tests/a.test.mjs', ['first', 'second']), testFiles: repFiles}), '- Tests replaced or gone: `tests/a.test.mjs` › first: replaced by `tests/a.test.mjs` › rep; `tests/a.test.mjs` › second: gone: removed');

  // Planned replacement that is missing or skipped is refused.
  const missRep = deliveryReasons({plan: bothPlan, facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': ''}});
  assert.match(missRep.join('\n'), /replacement `tests\/a\.test\.mjs` › rep, which is not there/);
  const skipRep = deliveryReasons({plan: bothPlan, facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': "test.skip('rep', () => {});\n"}});
  assert.match(skipRep.join('\n'), /replacement `tests\/a\.test\.mjs` › rep, which is skipped/);

  // A line under # Delivery counts first over the planned line.
  const override = planOf('- `tests/a.test.mjs` › first · checks: a · replaced by `tests/a.test.mjs` › missing · broken once: broke', '- `tests/a.test.mjs` › first: gone: dropped instead');
  assert.deepEqual(deliveryReasons({plan: override, facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': ''}}), []);
  assert.equal(replacedOrGoneLine({plan: override, facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': ''}}), '- Tests replaced or gone: `tests/a.test.mjs` › first: gone: dropped instead');

  // A line with case: answers for no whole test.
  const caseOnly = planOf('- `tests/a.test.mjs` › first · case: empty · checks: a · gone: dead branch');
  assert.match(deliveryReasons({plan: caseOnly, facts: goneFacts('tests/a.test.mjs', ['first']), testFiles: {'tests/a.test.mjs': ''}}).join('\n'), /is gone with no answer/);

  // In an unreadable Go file, a name only in a comment does not count as the test; a real test line is refused.
  const goPlan = planOf('- `pkg/a_test.go` › TestOld · checks: a · gone: removed');
  assert.deepEqual(deliveryReasons({plan: goPlan, facts: goneFacts('pkg/a_test.go', ['TestOld']), testFiles: {'pkg/a_test.go': '// func TestOld(t *testing.T) {}\n'}}), []);
  const goReal = deliveryReasons({plan: goPlan, facts: goneFacts('pkg/a_test.go', ['TestOld']), testFiles: {'pkg/a_test.go': 'func TestOld(t *testing.T) {}\n'}});
  assert.match(goReal.join('\n'), /Tests that go: `pkg\/a_test\.go` › TestOld is still in `pkg\/a_test\.go`/);

  // In a Rust file (unreadable by testCases and lineCases), delivery refuses while kept, ignores comment-only, and accepts a Rust replacement.
  const rsPlan = planOf('- `src/lib.rs` › old_case · checks: parse · replaced by `src/lib.rs` › new_case · broken once: dropped check');
  assert.match(deliveryReasons({plan: rsPlan, facts: goneFacts('src/lib.rs', []), testFiles: {'src/lib.rs': '#[test]\nfn old_case() {}\n#[test]\nfn new_case() {}\n'}}).join('\n'), /Tests that go: `src\/lib\.rs` › old_case is still in `src\/lib\.rs`/);
  assert.deepEqual(deliveryReasons({plan: rsPlan, facts: goneFacts('src/lib.rs', []), testFiles: {'src/lib.rs': '// fn old_case() {}\n#[test]\nfn new_case() {}\n'}}), []);
  assert.equal(replacedOrGoneLine({plan: rsPlan, facts: goneFacts('src/lib.rs', []), testFiles: {'src/lib.rs': '// fn old_case() {}\n#[test]\nfn new_case() {}\n'}}), '- Tests replaced or gone: `src/lib.rs` › old_case: replaced by `src/lib.rs` › new_case');
  // Even with empty losses (non-TEST file or staying Go/Rust file), a missing replacement is refused.
  assert.match(deliveryReasons({plan: rsPlan, facts: goneFacts('src/lib.rs', []), testFiles: {'src/lib.rs': '// fn old_case() {}\n'}}).join('\n'), /replacement `src\/lib\.rs` › new_case, which is not there/);
  assert.match(deliveryReasons({plan: rsPlan, facts: goneFacts('src/lib.rs', []), testFiles: {}}).join('\n'), /replacement `src\/lib\.rs` › new_case, which is not there/);
  const goRepPlan = planOf('- `pkg/a_test.go` › TestOld · checks: a · replaced by `pkg/a_test.go` › TestNew · broken once: dropped check');
  assert.match(deliveryReasons({plan: goRepPlan, facts: goneFacts('pkg/a_test.go', []), testFiles: {'pkg/a_test.go': '// func TestOld(t *testing.T) {}\n'}}).join('\n'), /replacement `pkg\/a_test\.go` › TestNew, which is not there/);
});

test('V2: placeholders are rejected in loosenedReasons and judgeAnswer', () => {
  const before = "test('old', () => { assert.ok(1); });\ntest('stay', () => { assert.ok(2); });\n";
  const after = "test('stay', () => {});\n";
  const diff = diffOf('tests/a.test.mjs', {del: before.trim().split('\n'), add: after.trim().split('\n')});
  const facts = changeFacts({diff, tests: {staysBefore: {'tests/a.test.mjs': before}, stays: {'tests/a.test.mjs': after}}});
  const placeholderPlan = parsePlan('# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- `tests/a.test.mjs`: <what makes it right>\n- `tests/a.test.mjs` › old: gone: <why what it protected is gone>\n');
  const bad = deliveryReasons({plan: placeholderPlan, facts, testFiles: {'tests/a.test.mjs': after}});
  assert.ok(bad.some(m => m.startsWith('Loosened tests and rules: `tests/a.test.mjs`')), 'file placeholder rejected');
  assert.ok(bad.some(m => m.includes('`tests/a.test.mjs` › old') && m.includes('needs `replaced by')), 'gone placeholder rejected');

  const fileGonePlaceholder = parsePlan('# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- `tests/a.test.mjs`: gone: <reason>\n');
  const bad2 = deliveryReasons({plan: fileGonePlaceholder, facts, testFiles: {'tests/a.test.mjs': after}});
  assert.ok(bad2.some(m => m.startsWith('Loosened tests and rules: `tests/a.test.mjs`')), 'file gone placeholder rejected');
  assert.ok(bad2.some(m => m.includes('`tests/a.test.mjs` › old')), 'file gone placeholder does not satisfy dropped test');
});

test('V2: missingLoosenedLines and scaffoldDeliveryReasons insert missing lines once and are idempotent with placeholders', () => {
  const before = "test('old', () => { assert.ok(1); });\ntest('stay', () => { assert.ok(2); });\n";
  const after = "test('stay', () => {});\n";
  const diff = diffOf('tests/a.test.mjs', {del: before.trim().split('\n'), add: after.trim().split('\n')});
  const facts = changeFacts({diff, tests: {staysBefore: {'tests/a.test.mjs': before}, stays: {'tests/a.test.mjs': after}}});
  const planText = '# Intent\nStatus: draft\n\n# Plan\n';
  const missing = missingLoosenedLines({plan: parsePlan(planText), facts, testFiles: {'tests/a.test.mjs': after}});
  assert.deepEqual(missing, [
    '- `tests/a.test.mjs`: <what makes it right>',
    '- `tests/a.test.mjs` › old: gone: <why what it protected is gone>',
  ]);

  const first = scaffoldDeliveryReasons(planText, missing);
  assert.equal(first.added.length, 2);
  assert.match(first.text, /# Delivery\n\n## Loosened tests and rules\n\n- `tests\/a\.test\.mjs`: <what makes it right>\n- `tests\/a\.test\.mjs` › old: gone: <why what it protected is gone>\n/);

  // Second run while placeholders remain: still reported missing, but scaffolding adds nothing and does not duplicate.
  const stillMissing = missingLoosenedLines({plan: parsePlan(first.text), facts, testFiles: {'tests/a.test.mjs': after}});
  assert.equal(stillMissing.length, 2);
  const second = scaffoldDeliveryReasons(first.text, stillMissing);
  assert.deepEqual(second.added, []);
  assert.equal(second.text, first.text);

  // Handles test names containing colons inside an existing # Delivery section.
  const withColon = '# Intent\n# Plan\n# Delivery\n## Loosened tests and rules\n- `tests/api.test.mjs` › api: empty: <placeholder>\n\n## Proof of fixes\n';
  const colonRes = scaffoldDeliveryReasons(withColon, [
    '- `tests/api.test.mjs` › api: empty: gone: <why what it protected is gone>',
    '- `tests/api.test.mjs` › api: gone: <why what it protected is gone>',
  ]);
  assert.deepEqual(colonRes.added, ['- `tests/api.test.mjs` › api: gone: <why what it protected is gone>']);
  assert.match(colonRes.text, /api: empty: <placeholder>\n- `tests\/api\.test\.mjs` › api: gone:/);
});

test('V2: test-code fix proofs parse, validate, require changed test file, survive fixLinesOf, and keep isBadFixPath blocking test patches', () => {
  const parsed = parseFixProofs('- 10.7: test-code: `node --test tests/a.test.mjs` · asserted timeout branch\n  ```diff\n  --- a/tests/a.test.mjs\n  +++ b/tests/a.test.mjs\n  @@ -1 +1 @@\n  -a\n  +b\n  ```');
  assert.deepEqual(parsed, [{id: '10.7', testCode: true, test: 'node --test tests/a.test.mjs', what: 'asserted timeout branch'}]);

  // Missing command or description refused.
  assert.match(fixProofProblems(['10.7'], parseFixProofs('- 10.7: test-code: `` · desc'))[0], /no test command/);
  assert.match(fixProofProblems(['10.7'], parseFixProofs('- 10.7: test-code: `node --test`'))[0], /no test-code description/);

  // Changed-test guard via deliveryReasons (excludes plans/ and non-code docs under tests/).
  const plan = parsePlan('# Intent\n# Plan\n# Delivery\n## Proof of fixes\n- 10.7: test-code: `node --test tests/a.test.mjs` · asserted timeout branch\n');
  assert.deepEqual(deliveryReasons({fixIds: ['10.7'], plan, changedSinceReview: ['tests/a.test.mjs']}), []);
  assert.match(deliveryReasons({fixIds: ['10.7'], plan, changedSinceReview: ['src/a.mjs']})[0], /no test file changed/);
  assert.match(deliveryReasons({fixIds: ['10.7'], plan, changedSinceReview: ['plans/tests/ledger.md', 'plans/tests/change.md', 'tests/README.md']})[0], /no test file changed/);

  // Fence-aware scaffold never modifies a fenced # Delivery example inside # Plan, and handles CRLF records cleanly.
  const fenced = '# Intent\nStatus: draft\n\n# Plan\n```markdown\n# Delivery\n## Loosened tests and rules\n```\n\n# Delivery\n\n## Diff summary\n- ok\n';
  const scaf = scaffoldDeliveryReasons(fenced, ['- `tests/a.test.mjs`: <what makes it right>']);
  assert.equal(scaf.added.length, 1);
  assert.equal(scaf.text.slice(0, fenced.indexOf('\n\n# Delivery\n\n## Diff summary')), fenced.slice(0, fenced.indexOf('\n\n# Delivery\n\n## Diff summary')));
  assert.match(scaf.text.slice(fenced.indexOf('\n\n# Delivery\n\n## Diff summary')), /## Loosened tests and rules\n\n- `tests\/a\.test\.mjs`: <what makes it right>/);

  const crlf = '# Intent\r\nStatus: draft\r\n\r\n# Plan\r\n\r\n# Delivery\r\n\r\n## Diff summary\r\n- ok\r\n';
  const crlf1 = scaffoldDeliveryReasons(crlf, ['- `tests/a.test.mjs`: <what makes it right>']);
  assert.equal(crlf1.added.length, 1);
  assert.equal((crlf1.text.match(/^# Delivery\r?$/gm) ?? []).length, 1, 'no duplicate # Delivery on CRLF');
  assert.equal(scaffoldDeliveryReasons(crlf1.text, ['- `tests/a.test.mjs`: <what makes it right>']).added.length, 0, 'idempotent on CRLF');
  assert.ok(parsePlan(crlf1.text).delivery.present, 'CRLF scaffolded record still parses cleanly');

  // isBadFixPath still blocks test-file patches on code fixes and names the test-code: form.
  assert.equal(isBadFixPath('tests/a.test.mjs'), true);
  const badPatch = '- 10.9: `node --test`\n  ```diff\n  --- a/tests/a.test.mjs\n  +++ b/tests/a.test.mjs\n  @@ -1 +1 @@\n  -a\n  +b\n  ```';
  assert.match(fixProofProblems(['10.9'], parseFixProofs(badPatch))[0], /test-code:/);

  // fixLinesOf retains `- Fix proof: <id> · test code · ...`.
  const line = '- Fix proof: 10.7 · test code · `node --test tests/a.test.mjs` · passed (0.2 s) · asserted timeout branch';
  assert.deepEqual(fixLinesOf(`- Changed outside all task write scopes: none\n${line}\n- Project check: passed`), [line]);
});

test('V1: evaluateDelivery returns expected reasons, reviewLine, and missingLoosened across all refusal categories in one pass', () => {
  const plan = {
    actions: [],
    tasks: [{n: 1, actions: []}],
    meaning: {'Where each rule sits': ''},
    delivery: {
      fixProofs: '',
      loosened: '- `tests/t.test.mjs` › replaced-case: replaced by `tests/rep.test.mjs` › rep-case',
    },
  };
  const facts = {
    changed: ['govkit/cards/x.md', 'tests/t.test.mjs', 'tests/rep.test.mjs'],
    newDeps: [
      {path: 'package.json', names: ['left-pad']},
      {path: 'go.mod', names: [], changed: true},
    ],
    loosened: ['tests/t.test.mjs'],
    ruleFiles: ['eslint.config.mjs'],
    skips: [{path: 'tests/t.test.mjs', line: 5, text: "test.skip('unmarked', () => {});", permanent: null}],
    losses: [{path: 'tests/t.test.mjs', lost: ['replaced-case', 'lost-case'], changed: [], checks: []}],
  };
  const testFiles = {
    'tests/t.test.mjs': [
      '// until: 2020-01-01',
      "test('a', () => {});",
      '// until: reshape-delivery-checks',
      "test('b', () => {});",
      "test.skip('unmarked', () => {});",
    ].join('\n'),
    'tests/rep.test.mjs': "test('rep-case', () => { assert.ok(true); });\n",
  };
  const evidence = [{
    header: [{key: 'kind', value: 'evidence'}, {key: 'outcome', value: 'done'}, {key: 'task', value: '1'}],
    body: [
      '## Proof observed',
      'Tests added (written by the command): `tests/t.test.mjs` ["rec-gone"]',
      '## Actions that needed a yes',
      '- push to main · where: origin',
    ].join('\n'),
  }];
  assert.deepEqual(evaluateDelivery({
    plan,
    planText: 'no deps named here',
    facts,
    testFiles,
    today: '2026-12-30',
    changeName: 'reshape-delivery-checks',
    gatesConfig: {instructionSurfaces: ['govkit/cards/']},
    kitSource: true,
    evidence,
    fixIds: [7],
    changedSinceReview: ['src/only-code.mjs'],
  }), {
    reasons: [
      'Proof of fixes: finding 7 was corrected and has no proof; under # Delivery, in ## Proof of fixes, write - 7: `<command that runs its test>` with a diff block below it that takes out only this correction, or - 7: no test: <why this fix needs none>',
      'Loosened tests and rules: `tests/t.test.mjs` needs a reason under # Delivery, in ## Loosened tests and rules: - `tests/t.test.mjs`: <what makes it right>',
      'Loosened tests and rules: `eslint.config.mjs` needs a reason under # Delivery, in ## Loosened tests and rules: - `eslint.config.mjs`: <what makes it right>',
      '`tests/t.test.mjs` › lost-case is gone with no answer; fill in ## Loosened tests and rules: - `tests/t.test.mjs` › lost-case: replaced by `<file>` › <test> (or, after the name, gone: <why what it protected is gone>)',
      '`tests/t.test.mjs` › rec-gone (recorded by task 1) is gone with no answer; fill in ## Loosened tests and rules: - `tests/t.test.mjs` › rec-gone: replaced by `<file>` › <test> (or, after the name, gone: <why what it protected is gone>)',
      'New dependency "left-pad" (package.json) is not named in the plan; name it in the plan with why it is needed',
      'New dependency manifest `go.mod` changed and is not named in the plan; name it in the plan',
      'Temporary mark expired: `tests/t.test.mjs:1` has `until: 2020-01-01` (today is 2026-12-30); remove it or update its mark',
      'Temporary mark due: `tests/t.test.mjs:3` has `until: reshape-delivery-checks` (this change); remove the temporary test or skip',
      'Unmarked skip: `tests/t.test.mjs:5` adds a skip with neither mark on its line or the line above: `until: <change name or YYYY-MM-DD>` for a skip to be removed then, or `permanent: <reason>` for one that is right for good, such as a platform it can never run on (in a comment on its line, or alone on the line above; never on an `.only`)',
      'Where each rule sits: changed instruction file `govkit/cards/x.md` has no bullet in ## Where each rule sits: - `<file>`: <rule> · <command | record | card | standard | rule | guide | always-on | cut> · <why no stronger or narrower place can hold it>',
      'Actions that needed a yes: task 1 took unlisted action "push to main · where: origin"',
    ],
    reviewLine: '- Tests replaced or gone: `tests/t.test.mjs` › replaced-case: replaced by `tests/rep.test.mjs` › rep-case',
    missingLoosened: [
      '- `tests/t.test.mjs`: <what makes it right>',
      '- `eslint.config.mjs`: <what makes it right>',
      '- `tests/t.test.mjs` › lost-case: gone: <why what it protected is gone>',
      '- `tests/t.test.mjs` › rec-gone: gone: <why what it protected is gone>',
    ],
  });
});

test('V5: not worth keeping groups require owner approval in plan approved, beat file-level gone:, cover case:-only groups, and report approved removals for review', () => {
  const planWith = (toGo, delivery = '') => parsePlan(`# Intent\n## Strategy check\nKind: simplify\n\n## Tests\n- \`tests/a.test.mjs\` · with the code · covers a\n- Time: \`everyday\` · 1 s → 2 s · idle\n\n# Plan\n## Tests that go\n${toGo}\n${delivery ? `\n# Delivery\n## Loosened tests and rules\n${delivery}\n` : ''}`);
  const goneFacts = (path, lost) => ({changed: [path], losses: [{path, lost, changed: [], checks: []}], loosened: [path], ruleFiles: [], skips: [], newDeps: []});
  const approval = (lines, authority = 'owner says yes') => [{
    header: [{key: 'kind', value: 'approval'}, {key: 'route', value: 'plan approved'}, {key: 'authority', value: authority}],
    body: `## Shown to the owner\n${lines.map(l => `  ${l}`).join('\n')}\n## What changed\nfirst approval`,
  }];
  const oldGrpLine = '- Group `old-grp` (1 test): no-contract — checks: helper · why: internal · unnoticed: minor drift';

  const wholePlan = planWith([
    '- Group `old-grp` · checks: helper · not worth keeping (no-contract): internal · unnoticed: minor drift',
    '- `tests/a.test.mjs` › old · checks: helper · not worth keeping: group `old-grp`',
    '- `tests/a.test.mjs` › gone-one · checks: removed api · gone: api removed',
  ].join('\n'));
  const facts = goneFacts('tests/a.test.mjs', ['old', 'gone-one']);

  // Unapproved group stops delivery.
  const unapproved = evaluateDelivery({plan: wholePlan, facts, testFiles: {'tests/a.test.mjs': ''}, ledger: []});
  assert.ok(unapproved.reasons.some(m => /group `old-grp` has not been approved/.test(m)));
  assert.ok(unapproved.reasons.some(m => /`tests\/a\.test\.mjs` › old.*group `old-grp`, which the owner has not approved/.test(m)));

  // Unapproved group is STILL refused even when # Delivery has a file-level gone: line.
  const withFileGone = planWith([
    '- Group `old-grp` · checks: helper · not worth keeping (no-contract): internal · unnoticed: minor drift',
    '- `tests/a.test.mjs` › old · checks: helper · not worth keeping: group `old-grp`',
  ].join('\n'), '- `tests/a.test.mjs`: gone: dropped file');
  const blockedFileGone = evaluateDelivery({plan: withFileGone, facts: goneFacts('tests/a.test.mjs', ['old']), testFiles: {'tests/a.test.mjs': ''}, ledger: []});
  assert.ok(blockedFileGone.reasons.some(m => /group `old-grp` has not been approved/.test(m)));
  assert.ok(blockedFileGone.reasons.some(m => /`tests\/a\.test\.mjs` › old.*group `old-grp`, which the owner has not approved/.test(m)));

  // Case:-only unapproved group is also stopped at delivery.
  const caseOnlyPlan = planWith([
    '- Group `case-grp` · checks: edge · not worth keeping (no-regression): dead path · unnoticed: none',
    '- `tests/a.test.mjs` › table · case: dead · checks: edge · not worth keeping: group `case-grp`',
  ].join('\n'));
  const blockedCaseOnly = evaluateDelivery({plan: caseOnlyPlan, facts: {changed: [], losses: [], loosened: [], ruleFiles: [], skips: [], newDeps: []}, testFiles: {'tests/a.test.mjs': "test('table', () => {});\n"}, ledger: []});
  assert.ok(blockedCaseOnly.reasons.some(m => /group `case-grp` has not been approved/.test(m)));

  // Auto-approved plan approval does not authorize the group.
  const autoApproved = evaluateDelivery({plan: wholePlan, facts, testFiles: {'tests/a.test.mjs': ''}, ledger: approval([oldGrpLine], 'auto-approved (all-low unprotected)')});
  assert.ok(autoApproved.reasons.some(m => /group `old-grp` has not been approved/.test(m)));

  // Extra removed test naming the approved group under # Delivery > ## Loosened tests and rules is refused.
  const extraDelivery = planWith([
    '- Group `old-grp` · checks: helper · not worth keeping (no-contract): internal · unnoticed: minor drift',
    '- `tests/a.test.mjs` › old · checks: helper · not worth keeping: group `old-grp`',
  ].join('\n'), '- `tests/a.test.mjs` › push-guard: not worth keeping: group `old-grp`');
  const blockedExtra = evaluateDelivery({plan: extraDelivery, facts: goneFacts('tests/a.test.mjs', ['old', 'push-guard']), testFiles: {'tests/a.test.mjs': ''}, ledger: approval([oldGrpLine])});
  assert.ok(blockedExtra.reasons.some(m => /`tests\/a\.test\.mjs` › push-guard.*not listed under that group in ## Tests that go/.test(m)));

  // Extra test added to the group in ## Tests that go after owner approved 1 test is refused (count mismatch).
  const expandedPlan = planWith([
    '- Group `old-grp` · checks: helper · not worth keeping (no-contract): internal · unnoticed: minor drift',
    '- `tests/a.test.mjs` › old · checks: helper · not worth keeping: group `old-grp`',
    '- `tests/a.test.mjs` › push-guard · checks: push · not worth keeping: group `old-grp`',
  ].join('\n'));
  const blockedCount = evaluateDelivery({plan: expandedPlan, facts: goneFacts('tests/a.test.mjs', ['old', 'push-guard']), testFiles: {'tests/a.test.mjs': ''}, ledger: approval([oldGrpLine])});
  assert.ok(blockedCount.reasons.some(m => /group `old-grp` has not been approved/.test(m)));

  // Owner-approved group passes and is reported in - Tests replaced or gone: alongside gone:.
  const ok = evaluateDelivery({plan: wholePlan, facts, testFiles: {'tests/a.test.mjs': ''}, ledger: approval([oldGrpLine])});
  assert.deepEqual(ok.reasons, []);
  assert.equal(ok.reviewLine, '- Tests replaced or gone: `tests/a.test.mjs` › old: not worth keeping: group `old-grp`; `tests/a.test.mjs` › gone-one: gone: api removed');
});
