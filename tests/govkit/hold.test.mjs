// `govkit hold`: approved work the owner holds waits at the build, on the simple path and beyond it, and goes ahead on their words.
// On scratch repositories with a fake `paseo`; the real one is never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {start, next} from '../../govkit/bin/lib/action.mjs';
import {hold} from '../../govkit/bin/lib/level.mjs';
import {hand, status} from '../../govkit/bin/lib/hand.mjs';
import {git, rateStartingItems, openChange, checked, toMeaning} from './fixtures.mjs';
import {openAndPlan, planSimple} from './flow.mjs';
import {fake, inRepo, ctx, refused, HPLAN, begin, passReview, cleanup, P} from './hand-shared.mjs';

after(cleanup);

// A plan on the simple path: low ratings, its tasks written before the ask, a worker builds it.
const SIMPLE = `# Plan: p1

Items: alpha
Risk: low: a small change to one file
Openness: low: one clear way
Reach: low: one file

## Parts affected

- \`README.md\`: the find command is described · used by: readers
- Evidence read: none bears on this work

## Actions that need a yes

- none, because nothing here needs one.

## Tasks

### 1. Add search

Realizes: Notes can be searched
Write: \`README.md\`
Read: \`capabilities/notes.md\`
Mechanical: eligible
- 1.1 \`README.md\`: the find command is described
Proof: \`test -f README.md\` shows the file
Where: a worker
Profile: cheap-executor: one small edit a command proves
`;
const nextOf = (wt, o = {}) => next(ctx(wt), {name: 'p1'}).output;

test('hold beyond the simple path: the plan review stays next, then next says held; execute, the tasks hand refuse, status shows held; the go-ahead lets execute start', () => inRepo(repo => {
  begin(repo);
  start(ctx(repo), {action: 'planning', name: 'p1'}); rateStartingItems(ctx(repo));
  const wt = openChange(ctx(repo), {plan: HPLAN('check')}).worktree;
  refused('owner-needed', () => hold(ctx(wt), {name: 'p1'}));
  const head = git(wt, 'rev-parse', 'HEAD').trim(), said = hold(ctx(wt), {name: 'p1', owner: 'yes, but hold it'}).output;
  assert.match(said, /is held on the owner's words/);
  assert.equal(git(wt, 'diff', '--name-only', head, 'HEAD').trim(), '', 'the hold changes no file');
  assert.match(git(wt, 'log', '-1', '--format=%B'), /^Govkit-Hold: held: yes, but hold it$/m);
  assert.match(hold(ctx(wt), {name: 'p1', owner: 'again'}).output, /already held/);
  checked(ctx(wt), {action: 'planning', name: 'p1', route: 'plan written', owner: 'the meaning, yes'});
  assert.match(nextOf(wt), /^next: plan-review for plan p1\n/, 'the plan is still reviewed');
  passReview(wt);
  const out = nextOf(wt);
  assert.match(out, /^held: plan p1 is held by the owner\n.*"yes, but hold it".*govkit hold p1 go --owner/s);
  assert.ok(!/ended|nothing:/.test(out), out);
  assert.equal(next(ctx(wt), {name: 'p1'}).action, null);
  refused('held', () => start(ctx(wt), {action: 'execute', ...P}));
  const {l} = fake();
  refused('held', () => hand(ctx(wt, {launcher: l}), {...P, unit: 'tasks', tasks: '1'}));
  assert.match(status(ctx(wt, {launcher: l})).output, /- p1 \(items alpha\): held by the owner \("yes, but hold it"\)/);
  assert.match(hold(ctx(wt), {name: 'p1', go: true, owner: 'go ahead'}).output, /is released/);
  assert.match(nextOf(wt), /^next: execute for plan p1\n/);
  assert.match(start(ctx(wt), {action: 'execute', ...P}).output, /execute/);
  assert.match(hold(ctx(wt), {name: 'p1', go: true, owner: 'again'}).output, /is not held/);
}));

test('hold on the simple path: a plan written and then held waits; next says held and execute is refused', () => inRepo(repo => {
  const {wt} = planSimple(repo, {plan: SIMPLE});   // by the yes to its item: its plan recorded with no second ask
  assert.match(nextOf(wt), /^next: execute for plan p1\n/);
  hold(ctx(wt), {name: 'p1', owner: 'hold it, I am not ready'});
  assert.match(nextOf(wt), /^held: plan p1 is held by the owner\n/);
  refused('held', () => start(ctx(wt), {action: 'execute', ...P}));
  hold(ctx(wt), {name: 'p1', go: true, owner: 'go'});
  assert.match(nextOf(wt), /^next: execute for plan p1\n/);
}));

test('hold is refused at the meaning stage, as at intent: nothing is committed on the branch before the plan\'s yes', () => inRepo(repo => {
  const wt = toMeaning(repo);
  refused('not-open', () => hold(ctx(wt), {name: 'p1', owner: 'wait'}), /not approved yet/);
  assert.equal(git(repo, 'rev-parse', 'change/p1'), git(repo, 'rev-parse', 'main'));
}));
