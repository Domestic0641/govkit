// What the tests cost in the owner's texts (complete.mjs): the acceptance text and the simple-work report, with a baseline, without one, and with no times at all.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {start} from '../../govkit/bin/lib/action.mjs';
import {git, inRepo, ctx, seed, approveIntent, PLAN, route} from './fixtures.mjs';
import {openAndPlan, execute, passDeliveryReview, accept} from './flow.mjs';
import {commitOnMain, reviewed, cleanup} from './complete-shared.mjs';

after(cleanup);

const times = (total, files) => `${JSON.stringify({total, files})}\n`;
// Commits plans/<plan>/test-times.json on the branch of `wt` (what the delivery review's route records).
const record = (wt, plan, text) => { mkdirSync(join(wt, 'plans', plan), {recursive: true}); writeFileSync(join(wt, 'plans', plan, 'test-times.json'), text); git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'times'); };
const config = 'check:\n  command: ["true"]\n  timeout: 30\n  level: growing\n  file_limit: 60\n';
const BASE = times(10, {'search.txt': {seconds: 4, tests: 5}, 'tests/other.test.mjs': {seconds: 6, tests: 20}});

test('the acceptance text shows the check time against the level, the tests and the touched files before and now, with a baseline from main', () => inRepo(repo => {
  const wt = reviewed(repo, {config});
  commitOnMain(repo, {'plans/old/test-times.json': BASE}, 'an earlier change recorded its times');
  record(wt, 'p1', times(25, {'search.txt': {seconds: 9, tests: 8}, 'tests/other.test.mjs': {seconds: 6, tests: 20}}));
  const out = start(ctx(wt), {action: 'completion', name: 'p1'}).output;
  assert.match(out, /## What the tests cost\n\n- Check time: 25 s in the run, against 30 s at growing\n- Tests: 28 tests, 3 added by this change \(against old\)\n- Test files this change touched, before and now: search\.txt 4 s → 9 s\n- Net on those files: 5 s added\n/);
}));

test('the simple-work report shows the same, and says there is no baseline when no earlier change recorded its times', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {items: {alpha: {noChange: true}}});
  const plan = PLAN().replace('Realizes: Notes can be searched', 'Realizes: alpha').replace(/^Proof: .*/m, 'Proof: `test -f search.txt` shows the file').replace(/^Review: .*\nWhy: .*/m, 'Risk: low: R\nOpenness: low: one clear way\nReach: low: one file')
    .replace('## Simpler alternatives considered', '## Parts affected\n\n- `README.md`: the find command is described · used by: readers\n- `new: search.txt`: the search file · used by: the find command\n- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n## Simpler alternatives considered').replaceAll('Where: here', 'Where: a worker')
    .replace(/## Executive summary\n\n- A sample\.\n\n/, '');
  const wt = openAndPlan(repo, {plan});
  execute(wt, 'p1'); passDeliveryReview(wt);
  record(wt, 'p1', times(12, {'search.txt': {seconds: 3, tests: 2}}));
  start(ctx(wt), {action: 'completion', name: 'p1'});
  const out = route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted'}).output;
  assert.match(out, /What the tests cost:\n- Check time: 12 s in the run/);
  assert.match(out, /- Tests: 2 tests, no baseline to say how many were added or removed\n- Test files this change touched, before and now: no baseline/);
}));

test('with no times file recorded the acceptance text has no section on the tests', () => inRepo(repo => {
  const wt = reviewed(repo);
  assert.doesNotMatch(start(ctx(wt), {action: 'completion', name: 'p1'}).output, /What the tests cost|Check time:/);
}));
