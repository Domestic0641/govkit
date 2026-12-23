// Everyday pure tests for priorities-core.mjs and prioritized itemLines / firstReady (V1, V2). No repository.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {orderOf, itemLines, firstReady} from '../../govkit/bin/lib/inputs-core.mjs';
import {parseAssessment, assessmentNotes, setAssessment, parsePriorities, formatPriorities, prioritizedOrder, groupItems} from '../../govkit/bin/lib/priorities-core.mjs';
import {INTENT} from './fixtures.mjs';

const withStrategy = (base, extra) => base.replace(/(Evidence: [^\n]+)/, `$1\n${extra.join('\n')}`);
const stripThree = text => text.split('\n').filter(l => !/^(Priority|Value|Effort):[ \t]/.test(l)).join('\n');

const item = (id, {deps = [], priority, value, effort, state = 'ready', stale, cap = 'notes'} = {}) => {
  const extra = [
    ...(priority ? [`Priority: ${priority}`] : []),
    ...(value ? [`Value: ${value}`] : []),
    ...(effort ? [`Effort: ${effort}`] : []),
  ];
  const text = extra.length ? withStrategy(INTENT({deps, cap}), extra) : INTENT({deps, cap});
  return {id, q: {text, plan: parsePlan(text), status: 'wanted'}, state, stale};
};

const makeView = (list, priorities = {}) => {
  const wanted = {}, states = {}, stale = {};
  for (const x of list) {
    wanted[x.id] = x.q;
    states[x.id] = x.state;
    if (x.stale) stale[x.id] = x.stale;
  }
  return {all: {...wanted}, wanted, delivered: [], states, stale, order: orderOf(wanted), priorities};
};

test('V1: the three lines and the names file round-trip; placeholders and unknown values report and count as no line; rewriting touches no other line', () => {
  const base = INTENT();
  const added = setAssessment(base, {priority: 'Refactor', value: 'high: tests stop running twice (Cost)', effort: 'low'});
  const a = parseAssessment(parsePlan(added).intent.strategy);
  assert.deepEqual(a, {priority: 'Refactor', value: 'high', reason: 'tests stop running twice (Cost)', effort: 'low', assessed: true, problems: []});
  assert.equal(stripThree(added), stripThree(base), 'only the three lines were added');

  const changed = setAssessment(added, {value: 'middle: saves one step (Cost)'});
  assert.deepEqual(parseAssessment(parsePlan(changed).intent.strategy), {priority: 'Refactor', value: 'middle', reason: 'saves one step (Cost)', effort: 'low', assessed: true, problems: []});
  assert.equal(stripThree(changed), stripThree(base), 'changing one line leaves every other line equal');

  const removed = setAssessment(changed, {priority: null, value: null, effort: null});
  assert.equal(removed, base, 'removing all three restores the exact Intent');

  const crlf = t => t.replace(/\n/g, '\r\n');
  assert.equal(setAssessment(crlf(base), {priority: 'Refactor', value: 'high: tests stop running twice (Cost)', effort: 'low'}), crlf(added), 'a text with CRLF line endings gets the same lines and keeps its endings');
  const twice = added.replace('Effort: low', 'Value: low: a second line\nEffort: low'), kept = parseAssessment(parsePlan(setAssessment(twice, {effort: 'high'})).intent.strategy);
  assert.deepEqual([kept.value, kept.effort], ['high', 'high'], 'changing one line keeps the value that counted before');
  for (const v of ['Value: high', 'Value: high:', 'Value: high: TBD', 'Value: high: <what it delivers>']) {
    const a = parseAssessment(`${v}\nEffort: low`);
    assert.deepEqual([a.value, a.assessed, a.problems.length], [null, false, 1], 'a value with no reason, or a placeholder for one, is noted and does not count');
  }

  const bad = parseAssessment([
    "Priority: <one of the owner's priorities> (optional)",
    'Value: urgent: very important',
    'Effort: <low, middle or high> (optional)',
  ].join('\n'));
  assert.deepEqual([bad.priority, bad.value, bad.effort, bad.assessed], [null, null, null, false]);
  assert.equal(bad.problems.length, 3);
  assert.match(bad.problems.join('\n'), /Priority/);
  assert.match(bad.problems.join('\n'), /Value/);
  assert.match(bad.problems.join('\n'), /Effort/);
  assert.match(assessmentNotes('Priority: Unknown', {Refactor: 'desc'}).join('\n'), /not listed in priorities\.md/);

  const names = {Refactor: 'anything that makes code or tests quicker to change', Later: 'parked work'};
  const formatted = formatPriorities(names);
  assert.equal(formatted, '- Later: parked work\n- Refactor: anything that makes code or tests quicker to change\n');
  assert.deepEqual(parsePriorities(formatted), names);
});

test('V2: balance, higher value, name, not assessed last, dependency chains, tie order independence, and cycles', () => {
  const ranked = makeView([
    item('low-high', {value: 'low: tiny', effort: 'high'}),
    item('mid-mid', {value: 'middle: ok', effort: 'middle'}),
    item('high-high', {value: 'high: big', effort: 'high'}),
    item('mid-low', {value: 'middle: nice', effort: 'low'}),
    item('high-mid', {value: 'high: strong', effort: 'middle'}),
    item('high-low', {value: 'high: huge', effort: 'low'}),
    item('unass-b', {}),
    item('unass-a', {}),
    item('low-low', {value: 'low: small', effort: 'low'}),
    item('mid-low-2', {value: 'middle: also nice', effort: 'low'}),
  ]);
  assert.deepEqual(prioritizedOrder(ranked.wanted), [
    'high-low', 'high-mid', 'mid-low', 'mid-low-2', 'high-high', 'mid-mid', 'low-low', 'low-high', 'unass-a', 'unass-b',
  ]);

  // Chain of three: weak <- mid <- strong, with unrelated middle-low after the whole chain.
  const chain = makeView([
    item('other', {value: 'middle: unrelated', effort: 'low'}),
    item('weak', {value: 'low: step 1', effort: 'high'}),
    item('mid', {deps: ['weak'], value: 'low: step 2', effort: 'high'}),
    item('strong', {deps: ['mid'], value: 'high: payoff', effort: 'low'}),
  ]);
  assert.deepEqual(prioritizedOrder(chain.wanted), ['weak', 'mid', 'strong', 'other']);

  // Unassessed item needed by assessed one moves before it and is first ready.
  const unassDep = makeView([
    item('other', {value: 'middle: unrelated', effort: 'low'}),
    item('prep', {}),
    item('payoff', {deps: ['prep'], value: 'high: big win', effort: 'low', state: 'waiting on prep'}),
  ]);
  assert.deepEqual(prioritizedOrder(unassDep.wanted), ['prep', 'payoff', 'other']);
  assert.equal(firstReady(unassDep), 'prep');

  // Reversing Depends on changes nothing; better dep comes first.
  const depsA = makeView([
    item('top', {deps: ['worse', 'better'], value: 'high: top', effort: 'low', state: 'waiting on worse, better'}),
    item('worse', {value: 'low: small', effort: 'high'}),
    item('better', {value: 'middle: nice', effort: 'low'}),
  ]);
  const depsB = makeView([
    item('top', {deps: ['better', 'worse'], value: 'high: top', effort: 'low', state: 'waiting on better, worse'}),
    item('better', {value: 'middle: nice', effort: 'low'}),
    item('worse', {value: 'low: small', effort: 'high'}),
  ]);
  assert.deepEqual(prioritizedOrder(depsA.wanted), ['better', 'worse', 'top']);
  assert.deepEqual(prioritizedOrder(depsB.wanted), ['better', 'worse', 'top']);

  // Cycle lists each item once.
  const cyc = makeView([
    item('a', {deps: ['b'], value: 'high: a', effort: 'low'}),
    item('b', {deps: ['a'], value: 'middle: b', effort: 'low'}),
  ]);
  assert.equal(prioritizedOrder(cyc.wanted).length, 2);
  assert.deepEqual(new Set(prioritizedOrder(cyc.wanted)), new Set(['a', 'b']));
});

test('V2: groups follow first item, firstReady crosses groups and skips stale, input order invariance, empty priorities, and unchanged fallback', () => {
  const names = {Alpha: 'group a', Beta: 'group b', Empty: 'no items here'};
  const listA = [
    item('hi-blocked', {priority: 'Alpha', value: 'high: big', effort: 'low', state: 'waiting on dep'}),
    item('lo-ready', {priority: 'Alpha', value: 'low: small', effort: 'high', state: 'ready'}),
    item('mid-ready', {priority: 'Beta', value: 'middle: solid', effort: 'low', state: 'ready'}),
    item('top-stale', {priority: 'Beta', value: 'high: stale', effort: 'low', state: 'ready', stale: ['notes: drifted']}),
  ];
  const viewA = makeView(listA, names);
  assert.equal(firstReady(viewA), 'mid-ready', 'skips waiting item and stale top-ranked item');

  const moved = makeView([
    item('hi-blocked', {priority: 'Beta', value: 'high: big', effort: 'low', state: 'waiting on dep'}),
    item('lo-ready', {priority: 'Beta', value: 'low: small', effort: 'high', state: 'ready'}),
    item('mid-ready', {priority: 'Alpha', value: 'middle: solid', effort: 'low', state: 'ready'}),
    item('top-stale', {priority: 'Alpha', value: 'high: stale', effort: 'low', state: 'ready', stale: ['notes: drifted']}),
  ], names);
  assert.equal(firstReady(moved), 'mid-ready', 'moving items between groups never changes firstReady');

  const groups = groupItems(prioritizedOrder(viewA.wanted), viewA.wanted, names, {includeEmpty: true});
  assert.deepEqual(groups.map(g => [g.label, g.ids]), [
    ['Alpha', ['hi-blocked', 'lo-ready']],
    ['Beta', ['top-stale', 'mid-ready']],
    ['Empty', []],
  ]);

  // Same items and names in another order print identically.
  const viewB = makeView([...listA].reverse(), {Empty: 'no items here', Beta: 'group b', Alpha: 'group a'});
  assert.deepEqual(itemLines(viewA), itemLines(viewB));

  // Empty named priority shows in unfiltered lists only.
  assert.ok(itemLines(viewA).includes('Empty (no open work)'));
  assert.ok(!itemLines(viewA, {ready: true}).includes('Empty (no open work)'));
  assert.ok(!itemLines(viewA, {capability: 'notes'}).includes('Empty (no open work)'));

  // With no name and no assessment, lines are those of today; also when an item has only value or only effort.
  const plain = makeView([item('b', {}), item('a', {})]);
  const partial = makeView([item('b', {value: 'high: only value'}), item('a', {effort: 'low'})]);
  assert.deepEqual(itemLines(plain), [
    '- a: It works. — ready · touches notes · depends on nothing',
    '- b: It works. — ready · touches notes · depends on nothing',
  ]);
  assert.deepEqual(itemLines(partial), itemLines(plain));
  assert.equal(firstReady(plain), null);
  assert.equal(firstReady(partial), null);

  // A priority named by an item alone gives the grouped list.
  const lonePriority = makeView([item('b', {priority: 'Solo'}), item('a', {})]);
  assert.deepEqual(groupItems(prioritizedOrder(lonePriority.wanted), lonePriority.wanted, {}).map(g => g.label), ['no priority', 'Solo']);
  assert.ok(itemLines(lonePriority).includes('no priority'));
  assert.ok(itemLines(lonePriority).includes('Solo'));
});
