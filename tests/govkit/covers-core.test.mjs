// What a check covers (covers-core.mjs): the setting, its lines and this repository's own entry.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {join, posix} from 'node:path';
import {fileURLToPath} from 'node:url';
import {KINDS, COVERS_FORM, readCovers, coversLines, namedFiles} from '../../govkit/bin/lib/covers-core.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {recordedLines} from '../../govkit/bin/lib/deliver-core.mjs';

const ALL = Object.fromEntries(Object.keys(KINDS).map(k => [k, 'no tool']));
const settings = covers => ({check: covers ? {covers} : {}, noCheck: null});
const NONE = {check: null, noCheck: 'docs only'};

test('V1: each wrong setting is refused by name, and a right one is read', () => {
  assert.deepEqual(readCovers({...ALL, long_files: ['a']}).problems, []);
  const without = {...ALL};
  delete without.long_files;
  const wrong = [{...ALL, speed: 'x'}, without, ...[{}, null, '', ' ', [], [''], [1], ['a\nb'], 'a\nb', '<reason>', ['<file>'], 7].map(v => ({...ALL, long_files: v}))];
  for (const value of wrong) assert.match(readCovers(value).problems.join(), /check\.covers\.(long_files|speed) /, JSON.stringify(value));
  for (const value of ['x', ['a'], null]) assert.match(readCovers(value).problems.join(), /not a mapping/);
  assert.throws(() => parseConfig(COVERS_FORM.replace('check:', 'check:\n  command: ["x"]')), /check\.covers\.long_files still holds the form/);
  assert.throws(() => parseConfig('check:\n  none: "docs"\n  covers:\n    long_files: "x"\n'), /check\.covers goes with/);
  assert.equal(parseConfig('check:\n  command: ["x"]\n').check.covers, undefined);
});

test('V2: six lines, or the one line that says there is none', () => {
  const covers = {...ALL, long_files: ['a', 'b']}, lines = coversLines(settings(covers));
  assert.equal(lines.length, 6);
  assert.ok(lines.includes('- Check covers long files: `a`, `b`'));
  assert.ok(lines.includes('- Check does not cover duplicate code: no tool'));
  assert.deepEqual(coversLines(settings()), ['- Check covers unknown: govkit.yaml has no check.covers']);
  assert.deepEqual(coversLines(NONE), ['- Check covers nothing: docs only']);
  assert.deepEqual(coversLines({check: null, noCheck: null}), ['- Check covers nothing: this project names no check']);
  assert.deepEqual(coversLines(settings(covers), settings(covers)), lines);
  assert.deepEqual(recordedLines([], [...lines, ...coversLines(NONE), ...coversLines(settings())].join('\n')).split('\n').length, 8);
});

test('V2: a line that differs from the default branch says what it was', () => {
  const now = settings({...ALL, long_files: ['a'], import_cycles: ['b']});
  const changed = coversLines(now, settings({...ALL, long_files: ['c'], banned_patterns: ['d']})).filter(l => l.includes('changed here'));
  assert.deepEqual(changed.map(l => /was: (.*); the reviewer/.exec(l)[1]), ['not covered: no tool', 'covered by `d`', 'covered by `c`']);
  assert.ok(coversLines(now, settings()).every(l => l.includes('was: unknown;')));
  assert.match(coversLines(settings(), now)[0], /unknown.*was: the six kinds in check\.covers;/);
  assert.match(coversLines(NONE, now)[0], /nothing: docs only \(changed here, was: the six kinds/);
  assert.match(coversLines(NONE, settings())[0], /was: unknown;/);
});

test('V3: this repository states all six kinds, and each file it names is a file', () => {
  const root = fileURLToPath(new URL('../..', import.meta.url));
  const {covers} = parseConfig(readFileSync(join(root, 'govkit.yaml'), 'utf8')).check;
  assert.deepEqual(Object.keys(covers).sort(), Object.keys(KINDS).sort());
  for (const file of namedFiles(covers)) {
    assert.ok(posix.normalize(file) === file && !/^\.\.|^\/|\\/.test(file), file);
    assert.ok(statSync(join(root, file)).isFile(), file);
  }
});
