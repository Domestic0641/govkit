// V1, V2 and the raise note: a project's minimum ratings, read from its settings and decided from files, ratings and ledger entries alone.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {namedFilesIn} from '../../govkit/bin/lib/gates-core.mjs';
import {ratingProblems, ownerSet, raisedSince, uncoveredFiles, mostChanged, raiseNote, raiseLine} from '../../govkit/bin/lib/level-core.mjs';
import {parseLedger} from '../../govkit/bin/lib/records.mjs';

const YAML = `rating_minimums:
  reach:
    middle:
      - src/api.js
      - src/a.js
    high:
      - src/core.js
      - src/a.js
      - ./src/auth.js
      - lib/
  risk:
    high:
      - db/
`;
const minimums = parseConfig(YAML).ratingMinimums;
const rated = (reach, risk = 'high', reason = '') => ({reach: {rating: reach, reason}, risk: {rating: risk, reason}});
const problems = (files, ratings = rated('middle'), over = {}) => ratingProblems({name: 'p1', ratings, files, minimums, ...over});
const entry = (line, authority) => parseLedger(`# L\n\n---\n\nentry: 1\nkind: owner-answer\naction: level\nroute: owner-override\nauthority: ${authority}\n\n## Rounds answered\n${line}\n`).entries[0];

test('a rating below what a written file needs is refused with the file and the command', () => {
  assert.deepEqual(problems(['src/core.js']), ['Reach is middle, but src/core.js needs a higher one: govkit.yaml sets its minimum at high. Raise it: govkit level p1 reach high --why "<reason>". Only the owner can keep it lower: govkit level p1 reach middle --owner "<their words>".']);
  // Planned and changed files arrive in one list: a file, a file in a named folder, a written folder holding a named file.
  for (const file of ['lib/x.js', 'lib/', 'lib', 'src/', 'src/auth.js']) assert.match(problems(['README.md', file])[0], new RegExp(`but ${file} needs a higher one`), file);
  assert.match(problems(['db/1.sql'], rated('high', 'low'))[0], /^Risk is low, but db\/1\.sql .*govkit level p1 risk high/);
});

test('both ratings too low give two texts; at the minimum, with no named file or no setting, there are none', () => {
  const both = problems(['src/core.js', 'db/1.sql'], rated('middle', 'middle'));
  assert.equal(both.length, 2);
  assert.match(both.join(' '), /Reach is middle.*Risk is middle/);
  assert.deepEqual(problems(['src/core.js', 'db/1.sql'], rated('high')), []);
  assert.deepEqual(problems(['src/api.js']), []);
  assert.deepEqual(problems(['README.md', 'src/cor'], rated('low', 'low')), []);
  assert.deepEqual(problems(['src/core.js'], rated('low'), {minimums: null}), []);
  assert.deepEqual(problems(['src/core.js'], rated('', 'huge')), []);
});

test('only files needing more than the rating are named, the highest need first', () => {
  const files = ['src/api.js', 'src/a.js', 'src/core.js', 'src/auth.js', 'lib/x.js'];
  assert.match(problems(files, rated('low'))[0], /but src\/core\.js, src\/a\.js, src\/auth\.js and 2 more need a higher one: govkit\.yaml sets their highest minimum at high/);
  const atMiddle = problems(files)[0];
  assert.doesNotMatch(atMiddle, /api\.js/);
  assert.match(atMiddle, /and 1 more need a higher one/);
  assert.match(problems(['src/api.js'], rated('low'))[0], /at middle\. Raise it: govkit level p1 reach middle/);
});

test('only the owner\'s recorded words let a lower rating pass, for that rating only', () => {
  const files = ['src/core.js', 'db/1.sql'], reason = 'small · set by the owner: keep it middle', ratings = rated('middle', 'middle', reason);
  const kept = entry('- reach middle · set by the owner: keep it middle', 'keep it middle');
  const left = problems(files, ratings, {entries: [kept]});
  assert.equal(left.length, 1);
  assert.match(left[0], /^Risk/);
  assert.equal(problems(files, ratings).length, 2, 'words written into the plan without a ledger entry');
  assert.equal(problems(files, rated('middle', 'middle', 'small'), {entries: [kept]}).length, 2, 'a plan that does not carry the words');
  const words = 'risk is middle, not reach middle', risk = entry(`- risk middle · set by the owner: ${words}`, words), said = `x · set by the owner: ${words}`;
  assert.match(problems(files, rated('middle', 'middle', said), {entries: [risk]}).join(' '), /^Reach/, 'an entry for risk whose words mention reach');
  assert.equal(ownerSet('risk', 'middle', said, [risk]), true);
});

test('without the key there are no minimums, and a configured path matches however it is spelled', () => {
  assert.equal(parseConfig('publication: manual\n').ratingMinimums, null);
  assert.equal(parseConfig(null).ratingMinimums, null);
  assert.deepEqual(namedFilesIn(['./src/auth.js', 'src/auth.js'], ['./src/auth.js']), ['src/auth.js']);
  assert.deepEqual(namedFilesIn(['src/auth.js'], ['src/./auth.js']), ['src/auth.js']);
});

test('a wrong setting is refused with its key named', () => {
  const refuses = (body, key) => assert.throws(() => parseConfig(`rating_minimums:${body}\n`), e => e.name === 'ConfigError' && e.message.includes(key), body);
  for (const body of [' {}', ' null', ' []', ' high']) refuses(body, 'rating_minimums');
  refuses('\n  openness:\n    high:\n      - a.js', 'rating_minimums.openness');
  for (const body of [' {}', ' null', ' ["a.js"]']) refuses(`\n  reach:${body}`, 'rating_minimums.reach');
  for (const level of ['low', 'huge']) refuses(`\n  reach:\n    ${level}:\n      - a.js`, `rating_minimums.reach.${level}`);
  for (const list of [' []', ' null', ' a.js', ' [3]', ' [""]', ' {}']) refuses(`\n  risk:\n    high:${list}`, 'rating_minimums.risk.high');
  for (const path of ['/etc/x', 'C:/x', '../x', 'a/../b', 'src/*.js', '.', './', '././', './.'])
    refuses(`\n  reach:\n    high:\n      - "${path}"`, 'rating_minimums.reach.high');
});

const version = (reach, risk, {tasks = 1, openness = 'low', reason = 'why'} = {}) => ({
  tasks: Array.from({length: tasks}, (_, i) => ({n: i + 1})),
  ratings: {reach: {rating: reach, reason}, risk: {rating: risk, reason}, openness: {rating: openness, reason}},
});

test('a raise between the first plan with tasks and the last is named with both levels and the last reason', () => {
  const raised = raisedSince([version('low', 'low', {tasks: 0}), version('middle', 'middle'), version('middle', 'high'), version('high', 'middle', {reason: 'a <core> file\nchanged'})]);
  assert.deepEqual(raised.map(r => [r.factor, r.from, r.to]), [['reach', 'middle', 'high']]);
  assert.equal(raiseLine(raised[0]), '- Rating raised: reach middle → high · a ‹core› file changed');
  assert.equal(raiseNote(raised[0]), "Reach was raised from middle to high after the plan was first committed (a ‹core› file changed), as read from the plan's commits.");
  for (const versions of [[], [version('low', 'low', {tasks: 0}), version('high', 'high')], [version('middle', 'middle'), version('high', 'high'), version('middle', 'middle')],
    [version('high', 'high'), version('low', 'low')], [version('low', 'low'), version('low', 'low', {openness: 'high'})]])
    assert.deepEqual(raisedSince(versions), []);
});

test('files that are protected, or covered for that rating at the new level or higher, are left out', () => {
  const raise = {factor: 'reach', from: 'low', to: 'middle'};
  const files = ['z.js', 'govkit/bin/x.mjs', 'src/api.js', 'src/core.js', 'lib/x.js', 'db/1.sql'];
  assert.deepEqual(uncoveredFiles(files, ['govkit/'], minimums, raise), ['z.js', 'db/1.sql']);
  assert.deepEqual(uncoveredFiles(files, ['govkit/'], minimums, {...raise, to: 'high'}), ['z.js', 'src/api.js', 'db/1.sql']);
  assert.deepEqual(uncoveredFiles(files, [], null, raise), files);
});

test('ten uncovered files are named, most changed lines first, and the rest counted', () => {
  const numstat = Array.from({length: 12}, (_, i) => `${i}\t1\tf${i}.js\0`).join('') + '-\t-\timage.png\0';
  const note = raiseNote({factor: 'risk', from: 'low', to: 'high', reason: 'r'}, mostChanged(numstat));
  assert.match(note, /^Risk was raised .*no entry covers: f11\.js, f10\.js, .*, f2\.js and 3 more\. If one of them was the reason/);
});
