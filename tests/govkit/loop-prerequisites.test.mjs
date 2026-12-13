// What the serial loop needs of the hand-over and delivery code before it can run: a result read when a worker quoted it, a ledger read with extra
// blank lines about its separators, a result repaired after its hand-over failed, and an earlier task's evidence left standing when a later task
// commits files of its own. Small unit tests on scratch repositories; no session is started.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {normalResult, hand, handWait} from '../../govkit/bin/lib/hand.mjs';
import {parseLedger, serializeLedger} from '../../govkit/bin/lib/records.mjs';
import {deliveredTasks} from '../../govkit/bin/lib/deliver.mjs';
import {git, seed, approveIntent, ctx} from './fixtures.mjs';
import {openAndPlan, passPlanReview, execute} from './flow.mjs';
import {inRepo, ctx as handCtx, begin, question, drafts, handJson, writeResult, fakeResearch, cleanup} from './hand-shared.mjs';

after(cleanup);

const RESULT = 'entry: 1\nkind: evidence\nrecord: plan-ledger\n\n## Done\n\nall of it\n';

test('a result a worker quoted with "> " is read as the result inside the quote, and a plain one is left as it is', () => {
  assert.equal(normalResult(RESULT), RESULT, 'a plain result');
  const quoted = RESULT.replace(/\n$/, '').split('\n').map(l => (l === '' ? '>' : `> ${l}`)).join('\n') + '\n';
  assert.equal(normalResult(quoted), RESULT, 'a quoted result');
  const fence = n => '`'.repeat(n);
  assert.equal(normalResult(`${fence(4)}markdown\n${RESULT}${fence(4)}\n`), RESULT, 'a fenced result');
  const both = `${fence(4)}markdown\n${RESULT}${fence(4)}`.split('\n').map(l => (l === '' ? '>' : `> ${l}`)).join('\n') + '\n';
  assert.equal(normalResult(both), RESULT, 'a quoted fenced result');
  assert.equal(normalResult(null), null);
});

test('a ledger reads with extra blank lines about its separators, and a ledger written the usual way still round-trips byte for byte', () => {
  const text = 'entry: 1\nkind: approval\n\n## A\nx\n\n---\n\nentry: 2\nkind: approval\n\n## A\ny\n';
  assert.equal(serializeLedger(parseLedger(text)), text, 'the usual way');
  for (const loose of [text.replace(/\n\n---\n\n/g, '\n\n\n---\n\n\n'), text.replace(/\n\n---\n\n/g, '\n\n\n\n---\n\n'), text.replace(/\n\n---\n\n/g, '\n\n---\n\n\n')]) {
    const l = parseLedger(loose);
    assert.deepEqual(l.entries.map(e => e.number), [1, 2], 'both entries are read');
    assert.equal(l.entries[0].raw, 'entry: 1\nkind: approval\n\n## A\nx', 'the blank lines about the separator are not part of an entry');
    assert.equal(serializeLedger(l), text, 'writing it back gives the usual form');
  }
});

test('a failed hand-over whose result is repaired is taken in as it stands, and one left unrepaired keeps its failed state', () => {
  inRepo(repo => {
    begin(repo); writeFileSync(join(drafts(repo), 'research.question.md'), question(1, 'Q1'));
    const idle = {Status: 'idle', CreatedAt: '2026-12-08T10:00:00.000Z', UpdatedAt: '2026-12-08T10:12:30.000Z'};
    const {l} = fakeResearch(repo, {stop: {out: {}}, archive: {out: {}}, inspect: {out: idle}});
    const x = handCtx(repo, {launcher: l, env: {}}), r = hand(x, {name: 'p1', unit: 'research', wait: true});
    const id = r.id, file = join(repo, '.govkit', 'hand', id, 'hand.json');
    assert.equal(handWait(x, {id}).state, 'failed', 'the worker wrote no result');
    assert.equal(handJson(repo, id).awaitingResult, true);
    // Nothing is written while the result stays as it was, and the failed state stands.
    const before = readFileSync(file, 'utf8');
    const still = handWait(x, {id});
    assert.equal(still.state, 'failed'); assert.equal(readFileSync(file, 'utf8'), before, 'an unrepaired hand-over is left exactly as it failed');
    // A result written since is taken in without running the worker again.
    writeResult(repo, id, {outcome: 'answered', summary: 'REPAIRED-MARK'});
    const again = handWait(x, {id});
    assert.equal(again.state, 'returned'); assert.match(again.output, /taken into: /);
    const h = handJson(repo, id);
    assert.equal(h.state, 'returned'); assert.equal(h.repaired, true); assert.equal(h.why, undefined); assert.equal(h.awaitingResult, undefined);
    assert.match(readFileSync(join(drafts(repo), 'research.report.md'), 'utf8'), /REPAIRED-MARK/);
  });
});

test('a later task committing its own files leaves an earlier task delivered; a change to the earlier task\'s file does not', () => {
  inRepo(repo => {
    seed(repo); approveIntent(repo);
    const wt = openAndPlan(repo, {}), commit = m => { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', m); }, planPath = join(wt, 'plans/p1/plan.md');
    passPlanReview(wt); execute(wt, 'p1');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'the first task delivered');
    // A second task, with files of its own, written into the plan: the first task's own terms are untouched.
    writeFileSync(planPath, readFileSync(planPath, 'utf8').replace(/\n+$/, '') + `

### 2. Add a second file

Realizes: Notes can be searched
Write: \`new: second.txt\`
Read: \`capabilities/notes.md\`
Mechanical: eligible
- 2.1 new: \`second.txt\`: the second file is made
Proof: \`test -f second.txt\` shows the file
Where: a worker
`);
    commit('the second task');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a plan text change outside the first task');
    writeFileSync(join(wt, 'second.txt'), 'SECOND\n'); commit('the second task\'s own file');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [[1, 3]], 'a later task\'s commit of its own files');
    writeFileSync(join(wt, 'search.txt'), 'CHANGED\n'); commit('a change to the first task\'s file');
    assert.deepEqual([...deliveredTasks(wt, 'p1')], [], 'a change to a file the first task names');
  });
});
