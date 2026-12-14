// The decisions on test times (govkit/bin/lib/test-times.mjs): plain data in, plain data out, no repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readTimes, relativeTo, timesText, filesOver, checkLines, pickBaseline, costAgainst, costLines, slowLine, unsettled, acceptedOver, oldSummary, fileOffered, moveOffered, moveSummary,
  figureOf, perFileApplies, recommendMove, moveLine, totalsLine, sumTests, named, nextLevel, levelOf} from '../../govkit/bin/lib/test-times.mjs';

const TOP = '/work/p1';
const reporter = JSON.stringify({files: {'/work/p1/tests/a.test.mjs': {seconds: 70.04, tests: 3}, '/work/p1/tests/b.test.mjs': {seconds: 5, tests: 2}}});

test('a times text is read with paths relative to the top folder; bad or empty text gives none', () => {
  assert.deepEqual(readTimes(reporter, TOP), {total: null, files: {'tests/a.test.mjs': {seconds: 70, tests: 3}, 'tests/b.test.mjs': {seconds: 5, tests: 2}}});
  assert.equal(readTimes('', TOP), null); assert.equal(readTimes('not json', TOP), null); assert.equal(readTimes('{"files": 3}', TOP), null); assert.equal(readTimes(undefined, TOP), null);
  assert.deepEqual(readTimes(timesText(12.34, {'x.test.mjs': {seconds: 1, tests: 1}}), TOP), {total: 12.3, files: {'x.test.mjs': {seconds: 1, tests: 1}}});
  assert.deepEqual(readTimes('{"files": {}}', TOP), {total: null, files: {}});
});

test('an absolute path from another worktree is cut at its worktree folder; one from nowhere is left out', () => {
  assert.equal(relativeTo('/home/u/Dev/p/.govkit/worktrees/p2/tests/a.test.mjs', TOP), 'tests/a.test.mjs');
  assert.equal(relativeTo('/elsewhere/tests/a.test.mjs', TOP), null);
  const t = JSON.stringify({files: {'/elsewhere/a.test.mjs': {seconds: 1, tests: 1}, '/h/.govkit/worktrees/p2/tests/c.test.mjs': {seconds: 2, tests: 1}, 'rel/d.test.mjs': {seconds: 3}}});
  assert.deepEqual(Object.keys(readTimes(t, TOP).files), ['tests/c.test.mjs', 'rel/d.test.mjs']);
});

test('files over a limit are marked new, changed or old; exactly at the limit is not over; no limit gives none', () => {
  const files = {'a.test.mjs': {seconds: 61, tests: 1}, 'b.test.mjs': {seconds: 60, tests: 1}, 'c.test.mjs': {seconds: 90, tests: 4}, 'd.test.mjs': {seconds: 99, tests: 1}, 'e.test.mjs': {seconds: 3, tests: 1}};
  assert.deepEqual(filesOver(files, 60, {added: ['a.test.mjs'], changed: ['c.test.mjs', 'e.test.mjs']}).map(o => [o.file, o.mark]), [['a.test.mjs', 'new'], ['c.test.mjs', 'changed'], ['d.test.mjs', 'old']]);
  assert.deepEqual(filesOver(files, null), []); assert.deepEqual(filesOver(null, 60), []); assert.deepEqual(filesOver({}, 60), []);
});

test('the check lines give the time against the figure, then each file over; with no time or no limit they say less', () => {
  const over = [{file: 'a.test.mjs', seconds: 70, mark: 'new'}];
  assert.deepEqual(checkLines({total: 200, figure: 180, level: 'growing', tests: 40, over, limit: 60}), ['Time: 200 s in the run, against 180 s at growing; 40 tests', 'Test files over 60 s: a.test.mjs 70 s in the run (new)']);
  assert.deepEqual(checkLines({total: 20, figure: 60, level: 'start', over: [], limit: 60, perFile: false}), ['Time: 20 s in the run, against 60 s at start']);
  assert.deepEqual(checkLines({total: 20, level: 'growing', over: [], limit: 60}), ['Time: 20 s in the run', 'Test files over 60 s: none']);
  assert.deepEqual(checkLines({total: null, over: [], limit: null}), []);
});

test('the baseline is the candidate whose last commit is the latest', () => {
  const c = (name, at) => ({name, at, times: {files: {}}});
  assert.equal(pickBaseline([c('a', 5), c('b', 9), c('c', 7)]).name, 'b');
  assert.equal(pickBaseline([]), null); assert.equal(pickBaseline(null), null); assert.equal(pickBaseline([{name: 'x', at: 1, times: null}]), null);
});

test('the cost counts the added, changed and removed files only, against a baseline; an untouched file and a missing baseline count nothing', () => {
  const before = {'new.test.mjs': undefined, 'chg.test.mjs': {seconds: 10, tests: 4}, 'gone.test.mjs': {seconds: 8, tests: 3}, 'same.test.mjs': {seconds: 50, tests: 9}};
  const now = {'new.test.mjs': {seconds: 6, tests: 2}, 'chg.test.mjs': {seconds: 14, tests: 5}, 'same.test.mjs': {seconds: 70, tests: 9}};
  const cost = costAgainst({before, now, added: ['new.test.mjs'], changed: ['chg.test.mjs'], removed: ['gone.test.mjs', 'never.test.mjs']});
  assert.equal(cost.seconds, 6 + 4 - 8); assert.equal(cost.tests, 2 + 1 - 3);
  assert.deepEqual(cost.rows.map(r => [r.file, r.kind]), [['chg.test.mjs', 'changed'], ['gone.test.mjs', 'removed'], ['new.test.mjs', 'new']]);
  assert.equal(costAgainst({before: null, now}), null);
  assert.match(costLines(null)[0], /no baseline/);
  assert.deepEqual(costLines(cost), ['Test files this change touched, before and now: chg.test.mjs 10 s → 14 s; gone.test.mjs 8 s → not timed; new.test.mjs not timed → 6 s', 'Net on those files: 2 s added']);
  assert.match(costLines({rows: [], seconds: -3.5, tests: 0})[1], /3\.5 s saved/);
});

test('a new or changed file over its limit needs an accepted line naming it; corrected does not settle it; an old file needs none', () => {
  const over = [{file: 'tests/a.test.mjs', seconds: 70, mark: 'new'}, {file: 'tests/b.test.mjs', seconds: 80, mark: 'changed'}, {file: 'tests/c.test.mjs', seconds: 90, mark: 'old'}];
  assert.match(slowLine(over[0], 60), /^- \[open\] the test file `tests\/a\.test\.mjs` is new and took 70 s in the run, over its 60 s limit.* · evidence: .* · touches: delivery$/);
  const allow = (file, seconds) => `the test file \`${file}\` took ${seconds} s · allowed: 65-75 s · scope: p1 · until: 2026-12-31 · why: measured · owner: "allow ${file} at 65-75 s for p1 through 2026-12-31"`;
  const when = {name: 'p1', today: '2026-12-12'};
  const lines = [{status: 'accepted', text: allow('tests/a.test.mjs', 70)}, {status: 'corrected', text: 'the test file `tests/b.test.mjs` … trimmed'}];
  assert.deepEqual(unsettled(over, lines, when).map(o => o.file), ['tests/b.test.mjs']);
  assert.deepEqual(acceptedOver(over, lines, when).map(o => o.file), ['tests/a.test.mjs']);
  assert.deepEqual(unsettled(over, [], when).map(o => o.file), ['tests/a.test.mjs', 'tests/b.test.mjs']);
  assert.deepEqual(unsettled(over, [{status: 'accepted', text: 'the test file `tests/xa.test.mjs`'}], when).map(o => o.file), ['tests/a.test.mjs', 'tests/b.test.mjs'], 'a longer path is not the file');
  assert.deepEqual(unsettled(over, [{status: 'accepted', text: 'the test file `tests/a.test.mjs` took 70 s; the owner allows it'}], when).map(o => o.file), ['tests/a.test.mjs', 'tests/b.test.mjs'], 'an older free-text acceptance is history, not permission');
  assert.ok(named('see `tests/a.test.mjs`.', 'tests/a.test.mjs')); assert.ok(!named('tests/a.test.mjs.bak', 'tests/a.test.mjs'));
});

test('an old file gives one follow-up: an offered or open one naming it is found, a dropped one is not', () => {
  const o = {file: 'tests/c.test.mjs', seconds: 90, mark: 'old'}, summary = oldSummary(o, 60);
  assert.match(summary, /tests\/c\.test\.mjs/);
  assert.ok(fileOffered([{status: 'offered', summary}], o.file)); assert.ok(fileOffered([{status: 'open', summary}], o.file));
  assert.ok(!fileOffered([{status: 'dropped', summary}], o.file)); assert.ok(!fileOffered([], o.file)); assert.ok(!fileOffered(null, o.file));
});

test('the figure is the Start figure at Start and the target above; per-file limits only from Growing up', () => {
  assert.equal(figureOf('start', {target: 180}), 60); assert.equal(figureOf('start', {target: 180, startLimit: 90}), 90);
  assert.equal(figureOf('growing', {target: 180}), 180); assert.equal(figureOf('large', {target: 600}), 600); assert.equal(figureOf('growing', {}), null);
  assert.equal(perFileApplies('start'), false); assert.equal(perFileApplies('growing'), true); assert.equal(perFileApplies('large'), true);
  assert.equal(levelOf('odd'), 'start'); assert.equal(nextLevel('start'), 'growing'); assert.equal(nextLevel('large'), null);
});

test('a move up is recommended when this run and the two before are over the figure, and not otherwise', () => {
  const r = (total, earlier, level = 'growing') => recommendMove({level, total, earlier, figure: 180});
  assert.equal(r(200, [190, 181]), true, 'three over');
  assert.equal(r(200, [190]), false, 'two runs over');
  assert.equal(r(200, [190, 100]), false, 'one under between');
  assert.equal(r(100, [190, 190]), false, 'this run under');
  assert.equal(r(180, [190, 190]), false, 'exactly at the figure is not over');
  assert.equal(r(200, [190, 190], 'large'), false, 'never at Large');
  assert.equal(r(200, [190, 190, 100]), true, 'only the two latest count');
  assert.equal(r(200, [null, 190]), false); assert.equal(recommendMove({level: 'growing', total: 200, earlier: [190, 190], figure: null}), false);
  assert.match(moveLine({level: 'growing', total: 200, earlier: [190, 181], figure: 180}), /200 s against 180 s at growing, and 190 s and 181 s .* large/);
  assert.ok(moveOffered([{status: 'offered', summary: `${moveSummary('growing')}: x`}], 'growing')); assert.ok(!moveOffered([{status: 'done', summary: moveSummary('growing')}], 'growing'));
});

test('the totals line says how many tests the change added or removed, or that there is no baseline', () => {
  assert.equal(totalsLine({tests: 40, delta: 3}), '40 tests, 3 added by this change'); assert.equal(totalsLine({tests: 40, delta: -2}), '40 tests, 2 removed by this change');
  assert.equal(totalsLine({tests: 40, delta: 0}), '40 tests, none added or removed'); assert.match(totalsLine({tests: 40, delta: null}), /no baseline/);
  assert.equal(sumTests({a: {tests: 2}, b: {tests: 3}, c: {}}), 5); assert.equal(sumTests(undefined), 0);
});

// ---- timing recovery (plan delivery-check-coordination, task 10): one pure reading of the reporter's rows, where an
// invalid, ambiguous or unrelated row leaves a time unknown rather than making one up.
test('coordination: timing recovery — valid rows are read, bad and conflicting rows stay unknown, and an unrelated path manufactures no time', () => {
  const valid = JSON.stringify({files: {'/work/p1/tests/a.test.mjs': {seconds: 70.04, tests: 3}, 'tests/b.test.mjs': {seconds: 5}}});
  assert.deepEqual(readTimes(valid, TOP), {total: null, files: {'tests/a.test.mjs': {seconds: 70, tests: 3}, 'tests/b.test.mjs': {seconds: 5, tests: 0}}});
  // Bad rows are left out: a negative time, a time that is not a number, a row without one, and a row that is not an object.
  const bad = JSON.stringify({files: {'tests/neg.test.mjs': {seconds: -3}, 'tests/str.test.mjs': {seconds: '9'}, 'tests/none.test.mjs': {tests: 2}, 'tests/row.test.mjs': 7}});
  assert.deepEqual(readTimes(bad, TOP), {total: null, files: {}});
  // The same file by two keys: a time that conflicts with it is not a time, whichever row would have won.
  const conflict = JSON.stringify({files: {'/work/p1/tests/a.test.mjs': {seconds: 5, tests: 2}, 'tests/a.test.mjs': {seconds: 9, tests: 2}}});
  assert.deepEqual(readTimes(conflict, TOP), {total: null, files: {}}, 'a conflicting row leaves the file unknown');
  // A path that belongs to no place this run wrote cannot give a time to a file of this project.
  const unrelated = JSON.stringify({files: {'/elsewhere/tests/a.test.mjs': {seconds: 11, tests: 1}}});
  assert.deepEqual(readTimes(unrelated, TOP), {total: null, files: {}});
});
