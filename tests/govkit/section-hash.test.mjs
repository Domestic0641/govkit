import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {parseChangeSections, hashSections, hashExecutionExceptions, diffSectionHashes} from '../../govkit/bin/lib/section-hash.mjs';

const source = `# Intent
Aim
# Plan
Meaning
## Execution exceptions
None
## Tasks
Do it
# Delivery
Done
`;
test('fenced headings do not split sections', () => {
  const text = '# Intent\n```md\n# Plan\n```\n~~~\n# Delivery\n~~~\n# Plan\nreal\n';
  const sections = parseChangeSections(text);
  assert.match(sections.intent, /# Plan/);
  assert.match(sections.intent, /# Delivery/);
  assert.match(sections.plan.meaning, /real/);
});
test('line endings and trailing newlines canonicalize', () => {
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r\n') + '\r\n'));
  assert.deepEqual(hashSections(source), hashSections(source.replace(/\n/g, '\r')));
});
test('tasks and delivery are independent of intent and meaning', () => {
  const a = hashSections(source), b = hashSections(source.replace('Do it', 'Other').replace('Done', 'Later'));
  assert.equal(a.intent, b.intent); assert.equal(a.plan.meaning, b.plan.meaning);
  assert.notEqual(a.plan.tasks, b.plan.tasks); assert.notEqual(a.delivery, b.delivery);
  assert.deepEqual(diffSectionHashes(a, b), ['plan.tasks', 'delivery']);
});
test('execution exceptions have an independent digest', () => {
  const a = hashSections(source), b = hashSections(source.replace('None', 'Allowed'));
  assert.equal(a.intent, b.intent); assert.equal(a.plan.meaning, b.plan.meaning);
  assert.notEqual(a.plan.exceptions, b.plan.exceptions);
  assert.equal(a.plan.exceptions, hashExecutionExceptions(parseChangeSections(source).plan.exceptions));
});
test('grammar rejects duplicate or unknown headings and unclosed fences', () => {
  for (const s of ['# Intent\na\n# Intent\nb', '# Intent\n# Unknown\n', '# Plan\nx', '# Intent\n```\nx', '# Intent\n~~~\nx']) assert.throws(() => parseChangeSections(s));
});
test('digest uses UTF-8 byte length and section domain', () => {
  const body = '## Execution exceptions\né\n';
  const expected = createHash('sha256').update(`v1\0plan.exceptions\0${Buffer.byteLength(body)}\0${body}`).digest('hex');
  assert.equal(hashExecutionExceptions(body), `sha256:${expected}`);
});

test('fences respect marker, length, indentation and trailing text', () => {
  const text = '# Intent\n   ````js\n# Plan\n```\n~~~~\n````\n# Plan\nmeaning\n';
  assert.match(parseChangeSections(text).intent, /# Plan/);
  assert.throws(() => parseChangeSections('# Intent\n~~~\n~~~ not a close\n'));
  assert.throws(() => parseChangeSections('# Intent\n# constructor\n'));
});
test('duplicate special plan sections fail closed', () => {
  assert.throws(() => parseChangeSections('# Intent\n# Plan\n## Tasks\na\n## Tasks\nb\n'));
});
