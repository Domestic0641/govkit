import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const sharedLink = /operations-and-handoffs\.md#reuse-owner-operated-external-advisory-work/;
const eligible = [
  'osgk-improvement-capture',
  'osgk-roadmap-develop',
  'osgk-change-initiate',
  'osgk-plan-review',
  'osgk-change-review',
];
const ineligible = [
  'osgk-change-execute',
  'osgk-change-update',
  'osgk-change-complete',
  'osgk-manage-documentation',
];

test('Operations owns the five-workflow external advisory boundary', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  assert.equal(operations.match(/^## Reuse owner-operated external advisory work$/gmu)?.length, 1);
  for (const name of ['Improvement Capture', 'Roadmap Develop', 'Change\\s+Initiate', 'Plan Review', 'Change Review']) {
    assert.match(operations, new RegExp(name));
  }
  for (const name of eligible) assert.match(await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8'), sharedLink);
  for (const name of ineligible) assert.doesNotMatch(await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8'), sharedLink);
});

test('the packet keeps a fixed provenance envelope and a free-form result', async () => {
  const packet = await readFile('.openspec-kit/docs/templates/external-governed-work-packet.md', 'utf8');
  for (const field of [
    'Workflow', 'Repository', 'Exact inspected Git checkpoint', 'Target',
    'Work completed externally', 'Work remaining locally',
    'Local or Codex verification required', 'Limitations',
    'Important evidence and assumptions', 'Owner decisions or confirmations',
    'Unresolved matters',
  ]) assert.match(packet, new RegExp(`\\*\\*${field}:\\*\\*`));
  assert.match(packet, /## Workflow result[\s\S]*free-form Markdown/);
  assert.doesNotMatch(packet, /## (?:Tasks|Roadmap|Plan|Findings)$/mu);
});

test('review composition and owner discovery link to the shared owner', async () => {
  const review = await readFile('.openspec-kit/standards/review-and-response.md', 'utf8');
  const gettingStarted = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
  assert.match(review, /##* Compose owner-operated external Stage 1 work/);
  assert.match(review, /without internal redispatch or repeated semantic review/);
  assert.match(gettingStarted, /Develop roadmap X using an external owner-operated advisory/);
  assert.match(gettingStarted, /templates\/external-governed-work-packet\.md/);
  assert.match(gettingStarted, sharedLink);
  assert.match(await readFile('.openspec-kit/distribution.txt', 'utf8'), /^\.openspec-kit\/$/mu);
});
