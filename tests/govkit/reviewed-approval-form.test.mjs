import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {appendEntry, parseLedger} from '../../govkit/bin/lib/records.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {PLAN, ctx, fill, git, inRepo, read, route} from './fixtures.mjs';
import {draftsIn, execute, passPlanReview, planSimple} from './flow.mjs';

const RATED = () => PLAN().replace(/^Review: .*\nWhy: .*/m, 'Risk: low: nothing is published\nOpenness: low: one clear way\nReach: low: one file')
  .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker')
  ;
const SIMPLE = () => RATED().replace(/## Executive summary\n\n- A sample\.\n\n/, '');
const raise = (wt, words, why = 'a new fact') => level(ctx(wt), {name: 'p1', words, why});
const independentFirst = (wt, note) => {
  start(ctx(wt), {action: 'plan-review', name: 'p1', fresh: true});
  const file = join(draftsIn(wt), 'plan-ledger.plan-review.md'), ledger = join(wt, 'plans/p1/ledger.md'); fill(file);
  let entry = read(file).replace(/^reviewer:.*$/m, 'reviewer: independent · test').replace(/^route:.*$/m, 'route: findings');
  if (note) entry = entry.replace('## Findings\nFilled in.', `## Findings\n- [note] ${note} · evidence: plan`);
  writeFileSync(ledger, appendEntry(read(ledger), entry));
  git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'an independent review');
};
const approvals = wt => parseLedger(read(join(wt, 'plans/p1/ledger.md'))).entries.filter(e => /^kind: approval$/m.test(e.raw));
const yesArgs = {action: 'planning', name: 'p1', route: 'plan approved'};

test('reviewed first: the ask on the reviewed plan says no further build is planned when all tasks were delivered before a rating was raised', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE()}), c = ctx(wt);
  execute(wt);
  raise(wt, ['reach', 'high']);
  independentFirst(wt, 'Keep the search file short'); passPlanReview(wt);
  start(c, {action: 'planning', name: 'p1'});
  const chk = route(c, {...yesArgs, check: true}).output;
  assert.match(chk, /^### How it was built$/m);
  assert.match(chk, /After your yes: the work is already built and no further build is planned/);
  assert.match(chk, /It also left one note, which changes nothing you are asked to approve/);
  assert.match(chk, /### If you say yes\n\n- The work is already built and no further build is planned; it is checked and moves toward your final acceptance\. This approval does not merge the change or grant a timing exception\./);
  assert.match(chk, /Approve and begin \(recommended\): no further build is planned/);
  assert.match(chk, /Approve and hold: your yes is recorded and nothing moves forward/);
  assert.match(chk, /Say yes to approve and begin\./);
  assert.match(chk, /hold it before moving forward: govkit hold/);
  const futureBuild = /will be built|it is built (?:and checked|next|now)|for the build|anything is built|nothing is built/i;
  assert.doesNotMatch(chk, futureBuild);

  const main = git(repo, 'rev-parse', 'main');
  const out = route(c, {...yesArgs, owner: 'yes, continue'}).output;
  assert.match(out, /hold it now, before moving forward: govkit hold/);
  assert.equal(git(repo, 'rev-parse', 'main'), main, 'plan approval does not merge');
  const approval = approvals(wt).at(-1).raw;
  assert.match(approval, /## Shown to the owner\n[\s\S]*### How it was built/);
  assert.doesNotMatch(approval, futureBuild);
  assert.match(start(c, {action: 'execute', name: 'p1'}).output, /nothing: every task is already delivered/);
  assert.match(route(c, {action: 'execute', name: 'p1', route: 'delivered'}).output, /^next: delivery-review for plan p1$/m);
}));

for (const outcome of ['absent', 'partly done', 'blocked']) {
  test(`reviewed approval keeps future-build wording with ${outcome} evidence`, () => inRepo(repo => {
    const {wt} = planSimple(repo, {plan: SIMPLE()}), c = ctx(wt);
    if (outcome !== 'absent') {
      execute(wt);
      const ledger = join(wt, 'plans/p1/ledger.md');
      const evidence = read(ledger);
      assert.match(evidence, /^outcome: done$/m);
      writeFileSync(ledger, evidence.replace(/^outcome: done$/m, `outcome: ${outcome}`));
      git(wt, 'commit', '-qm', `fixture: ${outcome} evidence`, '--', ledger);
    }
    raise(wt, ['reach', 'high']);
    independentFirst(wt); passPlanReview(wt);
    start(c, {action: 'planning', name: 'p1'});
    const shown = route(c, {...yesArgs, check: true}).output;
    assert.match(shown, /^### How it will be built$/m);
    assert.match(shown, /### If you say yes\n\n- It is built next, then checked/);
    assert.match(shown, /Approve and begin \(recommended\): it is built now/);
    assert.match(shown, /hold it before anything is built: govkit hold/);
    assert.doesNotMatch(shown, /no further build is planned/i);
  }));
}
