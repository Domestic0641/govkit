import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('Documentation exposes the three responsibilities in order', async () => {
  const text = await read('.openspec-kit/standards/documentation.md');
  const headings = [
    '## Decide documentation responsibility',
    '## Documentation requirements',
    '## Plan, produce, and rewrite documentation',
  ].map(heading => text.indexOf(heading));
  assert.ok(headings.every(index => index >= 0));
  assert.deepEqual([...headings].sort((a, b) => a - b), headings);
  assert.match(text, /What documentation is required, why, for whom, and where does it belong\?/);
});
test('durable writing applies the shared rewrite without copying its method', async () => {
  const [governance, documentation] = await Promise.all([
    read('.openspec-kit/GOVERNANCE.md'),
    read('.openspec-kit/standards/documentation.md'),
  ]);
  assert.match(governance, /same-context rewrite/);
  assert.match(governance, /actual\s+rewrite\s+attempt/);
  assert.match(governance, /Even when the communication appears clear[\s\S]+bounded\s+rewrite attempt/);
  assert.match(documentation, /Governance's \[clear communication rule\]/);
  assert.match(documentation, /Required structured metadata, commands, identifiers/);
  assert.doesNotMatch(documentation, /Fresh Reader|fresh-reader/u);
});

test('human guide remains route orientation rather than a second standard', async () => {
  const guide = await read('.openspec-kit/docs/documentation-management.md');
  assert.match(guide, /## Manage documentation during an OpenSpec change/);
  assert.match(guide, /## Manage documentation as standalone work/);
  assert.match(guide, /approval/);
  assert.match(guide, /project|Kit/);
  assert.match(guide, /assessment applies all\s+relevant Documentation requirements together unless you explicitly narrow/);
  assert.match(guide, /narrowed assessment still reports any material factual, permission,\s+or safety defect outside its requested scope/);
  assert.doesNotMatch(guide, /three lenses|Step 1:|Step 2:|checks completeness and\s+correctness, writing quality and audience effectiveness, and organization/);
});

test('managed kernel remains synchronized, bounded, and linked', async () => {
  const [root, template] = await Promise.all([read('AGENTS.md'), read('.openspec-kit/templates/agents-block.md')]);
  assert.equal(root.slice(root.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->')).trimEnd(), template.trimEnd());
  assert.ok(template.trim().split(/\s+/).length <= 450);
  assert.match(template, /GOVERNANCE\.md#clear-communication/);
  assert.match(template, /osgk-same-context-rewrite\/SKILL\.md/);
  assert.match(template, /documentation\.md#documentation-requirements/);
});
