// V1: Intent `## Tests` checks. V2: Plan `## Tests that go` checks.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseRefactorTests, refactorTestProblems, refactorTestsShown, parseTestsThatGo, testsThatGoProblems, hasListedTest, testTimeLine, notWorthKeepingShown, approvedGroups} from '../../govkit/bin/lib/refactor-tests-core.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';

const TESTS_TEMPLATE = `- \`<test set or file>\` · <first: the change that does it | with the code | leave: why> · <what it covers>
- Time: \`<test set>\` · <seconds now> s → <seconds at most> s · <how it was measured, and how busy the computer was>`;
const SET = '- `tests/a.test.mjs` · with the code · covers pricing';
const TIME = '- Time: `everyday` · 4 s → 6 s · run once on idle host';
const intent = (tests, kind = 'simplify') => ({strategy: `Kind: ${kind}`, tests});
const refusedIntent = (tests, what, kind = 'simplify') => {
  const out = refactorTestProblems(intent(tests, kind));
  assert.match(out.join('\n'), what, String(tests));
  assert.match(out.at(-1), /^put this under "## Tests" in # Intent:\n- `<test set or file>`[\s\S]*\nor: - none: <why no tests cover this code>$/);
};

test('V1: simplify Intent refuses missing, template, malformed, duplicate, none-without-reason, and missing/non-integer Time with the form', () => {
  for (const t of [undefined, '', TESTS_TEMPLATE]) refusedIntent(t, /needs `## Tests`/);
  refusedIntent(`- \`tests/a.test.mjs\` · later · covers pricing\n${TIME}`, /does not match the form/);
  refusedIntent(`- \`tests/a.test.mjs\` · first: · covers pricing\n${TIME}`, /does not match the form/);
  refusedIntent(`- \`tests/a.test.mjs\` · leave: <why> · covers pricing\n${TIME}`, /does not match the form/);
  refusedIntent(`- \`tests/a.test.mjs\` · with the code · <what it covers>\n${TIME}`, /does not match the form/);
  refusedIntent(`${SET}\n${SET}\n${TIME}`, /named twice/);
  for (const none of ['- none', '- none: <why no tests cover this code>']) refusedIntent(none, /"none" needs why/);
  refusedIntent(`${SET}\n- none: no tests\n${TIME}`, /keep one of them/);
  refusedIntent(SET, /answers need a `Time` line/);
  refusedIntent(TIME, /name each test set or file, or "none" and why/);
  refusedIntent(`${SET}\n- Time: \`everyday\` · 4.5 s → 6 s · idle`, /does not match the form/);
  refusedIntent(`${SET}\n- Time: \`everyday\` · 4 s → 6.2 s · idle`, /does not match the form/);
  refusedIntent(`${SET}\n- Time: everyday · 4 s → 6 s · idle`, /does not match the form/);
  refusedIntent(`${SET}\n- Time: \`everyday\` · 4 s → 6 s · `, /does not match the form/);
  refusedIntent(`${SET}\n${TIME}\n${TIME}`, /Time for `everyday` is named twice/);
});

test('V1: valid simplify Intent passes with answers and Time lines, or none with reason; open/bound rules hold', () => {
  const full = `- \`tests/a.test.mjs\` · first: prep-change · covers core\n- \`tests/b.test.mjs\` · with the code · covers api\n- \`tests/c.test.mjs\` · leave: unrelated · covers cli\n${TIME}\n- Time: \`feature\` · 10 s → 12 s · warm run`;
  assert.deepEqual(refactorTestProblems(intent(full)), []);
  assert.equal(parseRefactorTests(full).withCode, true);
  assert.deepEqual(refactorTestProblems(intent('- none: no tests cover this module')), []);
  assert.equal(parseRefactorTests('- none: no tests cover this module').withCode, false);
  // Silent for open (unchanged Intent) and bound queued approvals.
  assert.deepEqual(refactorTestProblems(intent(''), {open: {intentChanged: false}}), []);
  assert.ok(refactorTestProblems(intent(''), {open: {intentChanged: true}}).length);
  assert.deepEqual(refactorTestProblems(intent(''), {bound: true}), []);
  // Non-simplify: absent or template-only passes; filled is validated and held to.
  for (const kind of ['fix', 'addition', 'portfolio']) {
    assert.deepEqual(refactorTestProblems(intent('', kind)), []);
    assert.deepEqual(refactorTestProblems(intent(TESTS_TEMPLATE, kind)), []);
    refusedIntent(SET, /answers need a `Time` line/, kind);
    assert.deepEqual(refactorTestProblems(intent(`${SET}\n${TIME}`, kind)), []);
  }
  assert.deepEqual(refactorTestsShown(intent(full)), [`### Tests\n\n${full}`]);
  assert.deepEqual(refactorTestsShown(intent('')), []);
});

const TO_GO_TEMPLATE = `- \`<file>\` › <test name> · checks: <everything it checks, and by which path> · replaced by \`<file>\` › <test name> · broken once: <what is broken to see that test fail>
- \`<file>\` › <test name> · checks: <everything it checks, and by which path> · gone: <why nothing has to protect it>
- \`<file>\` › <test name> · case: <which case inside it> · checks: <…> · <replaced by … · broken once: … | gone: …>`;
const toGoPlan = (toGo, tests = `${SET}\n${TIME}`) => parsePlan(`# Intent\n\n## Strategy check\nKind: simplify\n\n## Tests\n${tests}\n\n# Plan\n${toGo === null ? '' : `\n## Tests that go\n${toGo}\n`}`);
const NAMES = {
  'tests/a.test.mjs': ['old test', 'price: $5 · total', 'table test'],
  'tests/b.test.mjs': ['new test', 'calc: $5 · total'],
};
const refusedToGo = (toGo, what, {tests = `${SET}\n${TIME}`, names = NAMES} = {}) => {
  const out = testsThatGoProblems(toGoPlan(toGo, tests), names);
  assert.match(out.join('\n'), what, String(toGo));
  assert.match(out.at(-1), /^put this under "## Tests that go" in # Plan:\n- `<file>` › <test name>/);
};

test('V2: tests that go refuses missing when with the code, missing file/test, self-replace, missing broken once, duplicates without case:, and malformed lines', () => {
  for (const t of [null, '', TO_GO_TEMPLATE]) refusedToGo(t, /needs `## Tests that go`/);
  refusedToGo('- `tests/a.test.mjs` › missing test · checks: math · gone: obsolete', /not in `tests\/a\.test\.mjs` at the merge base/);
  refusedToGo('- `tests/no-such.test.mjs` › old test · checks: math · gone: obsolete', /file not found/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · replaced by `tests/a.test.mjs` › old test · broken once: broke x', /cannot be replaced by itself/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · replaced by `tests/b.test.mjs` › new test', /does not match the form/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · replaced by `tests/b.test.mjs` › new test · broken once: <what>', /does not match the form/);
  // Misspelled name among good ones is refused.
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · gone: obsolete\n- `tests/a.test.mjs` › old tes · checks: math · gone: obsolete', /old tes is not in `tests\/a\.test\.mjs`/);
  // Two whole-test lines without case: are refused.
  refusedToGo('- `tests/a.test.mjs` › old test · checks: a · gone: obsolete\n- `tests/a.test.mjs` › old test · checks: b · gone: obsolete', /listed twice without `case:`/);
  // Same-file replacement with parenthesized note or identical name is refused without case: (with hint).
  refusedToGo('- `tests/a.test.mjs` › old test · checks: boundary · replaced by `tests/a.test.mjs` › old test (via public `FileResolverResource` boundary) · broken once: broke resolver', /cannot be replaced by itself without `case:`.*add `· case:` or choose another name/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · replaced by `tests/a.test.mjs` › old test · broken once: broke x', /cannot be replaced by itself without `case:`.*add `· case:` or choose another name/);
  for (const none of ['- none', '- none: <why no test goes>']) refusedToGo(none, /"none" needs why/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math · gone: obsolete\n- none: nothing', /keep one of them/);
  refusedToGo('- `tests/a.test.mjs` › old test · gone: obsolete', /does not match the form/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: math', /does not match the form/);
});

test('V2: valid tests that go passes, including names with colon, dollar sign, and middle dot, and multiple case: lines for one test', () => {
  const ok = [
    '- `tests/a.test.mjs` › price: $5 · total · checks: pricing · replaced by `tests/b.test.mjs` › calc: $5 · total · broken once: dropped tax',
    '- `tests/a.test.mjs` › table test · case: empty input · checks: zero total · gone: dead branch',
    '- `tests/a.test.mjs` › table test · case: negative input · checks: rejects negative · replaced by `tests/b.test.mjs` › new test · broken once: removed guard',
  ].join('\n');
  const parsed = parseTestsThatGo(ok);
  assert.equal(parsed.items[0].name, 'price: $5 · total');
  assert.deepEqual(parsed.items[0].replacedBy, {file: 'tests/b.test.mjs', name: 'calc: $5 · total'});
  assert.equal(parsed.items[0].brokenOnce, 'dropped tax');
  assert.deepEqual(testsThatGoProblems(toGoPlan(ok), NAMES), []);
  // Same-file replacement with parenthesized note or identical name is allowed when case: is set.
  assert.deepEqual(testsThatGoProblems(toGoPlan([
    '- `tests/a.test.mjs` › old test · case: legacy path · checks: boundary · replaced by `tests/a.test.mjs` › old test (via public `FileResolverResource` boundary) · broken once: broke resolver',
    '- `tests/a.test.mjs` › old test · case: direct path · checks: math · replaced by `tests/a.test.mjs` › old test · broken once: broke x',
  ].join('\n')), NAMES), []);
  assert.deepEqual(testsThatGoProblems(toGoPlan('- none: all existing tests stay'), NAMES), []);
  // Without `with the code`, absent section passes; present section is still checked.
  const leaveTests = `- \`tests/a.test.mjs\` · leave: untouched · covers pricing\n${TIME}`;
  assert.deepEqual(testsThatGoProblems(toGoPlan(null, leaveTests), NAMES), []);
  refusedToGo('- `tests/a.test.mjs` › missing · checks: math · gone: obsolete', /not in `tests\/a\.test\.mjs`/, {tests: leaveTests});
  // Rust file (unreadable by testCases): whole-word match on non-comment lines accepts real test and refuses comment-only.
  const rustReal = '#[test]\nfn old_case() {}\n', rustComment = '// fn old_case() {}\n';
  assert.deepEqual(testsThatGoProblems(toGoPlan('- `src/lib.rs` › old_case · checks: parse · gone: dead'), {'src/lib.rs': n => hasListedTest(rustReal, n, null)}), []);
  refusedToGo('- `src/lib.rs` › old_case · checks: parse · gone: dead', /not in `src\/lib\.rs` at the merge base/, {names: {'src/lib.rs': n => hasListedTest(rustComment, n, null)}});
});

test('V4: testTimeLine reports everyday and feature sets, over the limit, not run, regex chars, and suffix names without mixing them', () => {
  const tests = [
    '- `tests/a.test.mjs` · with the code · covers a',
    '- Time: `everyday` · 12 s → 10 s · idle',
    '- Time: `tests/feature/*.test.mjs` · 20 s → 15 s · idle',
    '- Time: `tests/a/b` · 5 s → 6 s · idle',
    '- Time: `b` · 3 s → 4 s · idle',
  ].join('\n');
  const proj = [
    '`node tools/check.mjs` passed · 9.4 s',
    '    Feature set `node --test tests/feature/*.test.mjs` passed · 18.2 s',
    '    Feature set `node --test tests/a/b` passed · 5.1 s',
  ].join('\n');
  assert.equal(
    testTimeLine(tests, proj),
    '- Test time: `everyday` 12 s → 10 s, now 9.4 s; `tests/feature/*.test.mjs` 20 s → 15 s, now 18.2 s (over the limit); `tests/a/b` 5 s → 6 s, now 5.1 s; `b` 3 s → 4 s, not run by this check',
  );
  // Also matches `b` independently when `b` ran and `tests/a/b` did not.
  assert.equal(
    testTimeLine(tests, '- Project check: `node tools/check.mjs` passed · 10.5 s\n    Feature set `node --test b` passed · 2.3 s'),
    '- Test time: `everyday` 12 s → 10 s, now 10.5 s (over the limit); `tests/feature/*.test.mjs` 20 s → 15 s, not run by this check; `tests/a/b` 5 s → 6 s, not run by this check; `b` 3 s → 4 s, now 2.3 s',
  );
  assert.equal(testTimeLine('', proj), '');
});

test('V4: Group and not worth keeping entries validate condition, unnoticed, undeclared/empty/duplicate groups, show for owner, and parse approvedGroups', () => {
  const valid = [
    '- Group `old-helpers` · checks: internal helper formatting · not worth keeping (no-contract): no requirement or external format relies on it · unnoticed: minor whitespace changes',
    '- Group `dead-paths` · checks: unreachable fallback · not worth keeping (no-regression): no later change could believably break it · unnoticed: fallback branch drift',
    '- `tests/a.test.mjs` › old test · checks: helper output · not worth keeping: group `old-helpers`',
    '- `tests/a.test.mjs` › table test · case: unused branch · checks: fallback · not worth keeping: group `dead-paths`',
    '- `tests/a.test.mjs` › price: $5 · total · checks: pricing · replaced by `tests/b.test.mjs` › new test · broken once: dropped tax',
    '- `tests/b.test.mjs` › new test · checks: obsolete · gone: feature deleted',
  ].join('\n');
  const parsed = parseTestsThatGo(valid);
  assert.equal(parsed.groups.length, 2);
  assert.equal(parsed.items.length, 4);
  assert.equal(parsed.items[0].group, 'old-helpers');
  assert.equal(parsed.items[1].caseName, 'unused branch');
  assert.equal(parsed.items[1].group, 'dead-paths');
  assert.deepEqual(testsThatGoProblems(toGoPlan(valid), NAMES), []);

  // Refusals: missing condition, invalid condition, missing unnoticed, placeholder unnoticed, undeclared group, empty group, duplicate group, none + group.
  refusedToGo('- Group `g` · checks: x · not worth keeping: why · unnoticed: y\n- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `g`', /does not match the form/);
  refusedToGo('- Group `g` · checks: x · not worth keeping (cheaper): why · unnoticed: y\n- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `g`', /invalid condition "cheaper"/);
  refusedToGo('- Group `g` · checks: x · not worth keeping (no-contract): why\n- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `g`', /does not match the form/);
  refusedToGo('- Group `g` · checks: x · not worth keeping (no-contract): why · unnoticed: <what>\n- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `g`', /does not match the form/);
  refusedToGo('- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `missing`', /names undeclared group `missing`/);
  refusedToGo('- Group `empty-g` · checks: x · not worth keeping (no-contract): why · unnoticed: y', /group `empty-g` is empty/);
  refusedToGo('- Group `dup` · checks: x · not worth keeping (no-contract): why · unnoticed: y\n- Group `dup` · checks: z · not worth keeping (no-regression): w · unnoticed: q\n- `tests/a.test.mjs` › old test · checks: x · not worth keeping: group `dup`', /declared twice/);
  refusedToGo('- Group `g` · checks: x · not worth keeping (no-contract): why · unnoticed: y\n- none: nothing', /keep one of them/);

  // notWorthKeepingShown and approvedGroups round-trip; auto-approved entries are ignored.
  const shown = notWorthKeepingShown(toGoPlan(valid));
  assert.match(shown.join('\n'), /### Tests not worth keeping/);
  assert.match(shown.join('\n'), /publishing, loss of data or access never go this way/);
  assert.match(shown.join('\n'), /- Group `old-helpers` \(1 test\): no-contract/);
  const approval = (authority, body) => ({header: [{key: 'kind', value: 'approval'}, {key: 'route', value: 'plan approved'}, {key: 'authority', value: authority}], body: `## Shown to the owner\n${body.split('\n').map(l => `  ${l}`).join('\n')}\n## What changed\nfirst approval`});
  const approved = approvedGroups([approval('yes', shown.join('\n'))]);
  assert.deepEqual([...approved.keys()].sort(), ['dead-paths', 'old-helpers']);
  assert.equal(approved.get('old-helpers'), '- Group `old-helpers` (1 test): no-contract — checks: internal helper formatting · why: no requirement or external format relies on it · unnoticed: minor whitespace changes');
  assert.deepEqual([...approvedGroups([approval('auto-approved (all-low unprotected)', shown.join('\n'))]).keys()], []);
});
