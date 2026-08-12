import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(path, 'utf8');

test('the canonical trace attributes available facts to their owning surfaces', async () => {
  const standard = await read('.openspec-kit/standards/review-and-response.md');
  const section = standard.slice(standard.indexOf('### Reconstruct an evidence trace'));

  for (const phrase of [
    '**Preflight:**',
    '**Stage 1:**',
    '**Stage 2:**',
    '**Correction and review return:**',
    'source checkpoint',
    'canonical expectation',
    'observable failure',
    'detection source',
    'invalidated and preserved proof',
    'terminal review status',
  ]) assert.match(section, new RegExp(phrase.replaceAll('*', '\\*'), 'u'));

  assert.match(standard, /Stage 2 owns review records and checkpoint writes/u);
  assert.match(section, /adds only the new facts that surface owns/u);
  assert.match(section, /source that detected a concern is separate from the lifecycle stage/u);
  assert.match(section, /supplied human feedback,\nFresh Reader evidence, a test, real use/u);
  assert.match(section, /human\nfeedback enters Stage 2 without manufacturing a Stage 1 contribution/u);
});

test('the examples stay proportional and evidence-bounded', async () => {
  const standard = await read('.openspec-kit/standards/review-and-response.md');
  const section = standard.slice(standard.indexOf('### Reconstruct an evidence trace'));

  assert.match(section, /For a compact omission/u);
  assert.match(section, /Use the fuller form for a cross-layer defect/u);
  assert.match(section, /origin statement, its evidentiary strength, and an earlier-detection-gap/u);
  assert.match(section, /Each may be `unknown`/u);
  assert.match(section, /No private reasoning, attention, intent, or\nunderstanding is inferred/u);
  assert.match(section, /A\s+hypothesis is not evidence-supported merely because it is plausible/u);
});

test('the trace creates no parallel schema or mandatory causal obligation', async () => {
  const standard = await read('.openspec-kit/standards/review-and-response.md');
  const section = standard.slice(standard.indexOf('### Reconstruct an evidence trace'));

  assert.match(section, /not a schema, registry, new item\nidentifier, artifact, required causal field, review step, or completion\ncondition/u);
  assert.match(section, /original `Feedback Item <number>` or `Review\s+Finding <number>`/u);
  assert.match(section, /distinct optional interpretations/u);

  for (const path of [
    '.agents/skills/osgk-plan-review/SKILL.md',
    '.agents/skills/osgk-change-review/SKILL.md',
    '.agents/skills/osgk-roadmap-develop/SKILL.md',
    '.agents/skills/osgk-improvement-capture/SKILL.md',
  ]) {
    const consumer = await read(path);
    assert.doesNotMatch(consumer, /Reconstruct an evidence trace without creating another record format/u);
  }
});
