import assert from 'node:assert/strict';
import test from 'node:test';
import { lineEndingKind, splitLines, stripFinalNewline, toLf } from '../.openspec-kit/lib/line-endings.mjs';

test('toLf converts CR LF and leaves LF, empty and lone CR input alone', () => {
  assert.equal(toLf('a\nb\n'), 'a\nb\n');
  assert.equal(toLf('a\r\nb\r\n'), 'a\nb\n');
  assert.equal(toLf('a\r\nb\n'), 'a\nb\n');
  assert.equal(toLf(''), '');
  assert.equal(toLf('a\rb'), 'a\rb');
});

test('splitLines gives the same lines for LF, CR LF and mixed input', () => {
  assert.deepEqual(splitLines('a\nb\n'), ['a', 'b', '']);
  assert.deepEqual(splitLines('a\r\nb\r\n'), ['a', 'b', '']);
  assert.deepEqual(splitLines('a\r\nb\nc'), ['a', 'b', 'c']);
  assert.deepEqual(splitLines(''), ['']);
  assert.deepEqual(splitLines('a\rb'), ['a\rb']);
});

test('stripFinalNewline removes exactly one final LF or CR LF', () => {
  assert.equal(stripFinalNewline('a\n'), 'a');
  assert.equal(stripFinalNewline('a\r\n'), 'a');
  assert.equal(stripFinalNewline('a\n\n'), 'a\n');
  assert.equal(stripFinalNewline('a'), 'a');
  assert.equal(stripFinalNewline(''), '');
  assert.equal(stripFinalNewline('a\r'), 'a\r');
});

test('lineEndingKind classifies none, lf, crlf and mixed text', () => {
  assert.equal(lineEndingKind(''), 'none');
  assert.equal(lineEndingKind('abc'), 'none');
  assert.equal(lineEndingKind('a\nb\n'), 'lf');
  assert.equal(lineEndingKind('a\r\nb\r\n'), 'crlf');
  assert.equal(lineEndingKind('a\r\nb\n'), 'mixed');
  assert.equal(lineEndingKind('a\rb'), 'none');
  assert.equal(lineEndingKind('a\rb\n'), 'lf');
});
