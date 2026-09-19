import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';

const read = path => readFile(path, 'utf8');
const slug = heading => heading.toLowerCase().trim().replace(/[`*_]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
const documentationConsumers = [
  'AGENTS.md', '.openspec-kit/GOVERNANCE.md', '.openspec-kit/templates/agents-block.md',
  '.openspec-kit/standards/documentation-map.md', '.openspec-kit/standards/planning-and-exploration.md',
  '.openspec-kit/standards/review-and-response.md', '.openspec-kit/README.md', 'docs/README.md',
  '.openspec-kit/docs/documentation-management.md',
  '.agents/skills/osgk-manage-documentation/SKILL.md', '.agents/skills/osgk-change-initiate/SKILL.md',
  '.agents/skills/osgk-change-update/SKILL.md', '.agents/skills/osgk-change-execute/SKILL.md',
  '.agents/skills/osgk-plan-review/SKILL.md', '.agents/skills/osgk-change-review/SKILL.md',
  '.agents/skills/osgk-roadmap-develop/SKILL.md', '.agents/skills/osgk-change-complete/SKILL.md',
];

test('Documentation links and generated locators resolve to the canonical owner', async () => {
  const [documentation, sourceText, actionText, catalog] = await Promise.all([
    read('.openspec-kit/standards/documentation.md'),
    read('.openspec-kit/config/agent-actions/facts.yaml'),
    read('.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'),
    read('.openspec-kit/docs/generated/agent-action-facts.md'),
  ]);
  const anchors = new Set([...documentation.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => slug(match[1])));
  for (const path of documentationConsumers) {
    const text = await read(path);
    for (const match of text.matchAll(/(?:\.\.\/)*documentation\.md#([a-z0-9-]+)/g)) {
      assert.ok(anchors.has(match[1]), `${path} has stale Documentation anchor #${match[1]}`);
    }
  }
  const source = parseReadableYaml(sourceText);
  assert.equal(source.schema, 'osgk-fact-catalog/v1');
  for (const id of source.baseSelection) assert.ok(source.facts.some((fact) => fact.id === id), id);
  assert.match(actionText, /governance\.frame-and-route/);
  assert.match(catalog, /# Agent-action fact catalog/);
  assert.match(catalog, /## Owner view/);
  for (const heading of ['What it tells the agent', 'How obtained', 'When refreshed and included', 'If unavailable', 'What it cannot decide']) assert.match(catalog, new RegExp(heading));
  assert.match(catalog, /## Maintainer details/);
});

test('agent-action guide explains the complete packet, schema, and state boundaries', async () => {
  const guide = await read('.openspec-kit/docs/agent-action-runtime.md');
  for (const section of ['current governed frame', 'workspace and checkpoint', 'changes since confirmation', 'reconciliation', 'submission', 'diagnostic details']) assert.match(guide, new RegExp(section.replaceAll(' ', '\\s+'), 'iu'));
  assert.match(guide, /opaque request reference/u);
  assert.doesNotMatch(guide, /--expected-revision|"sourceRevision"|"contextDigest"/u);
  for (const boundary of ['`authority`', 'compatibility', 'result', 'frame', 'judgment', 'observations', 'record', 'session status']) assert.match(guide, new RegExp(boundary, 'u'));
  for (const distinction of ['observed HEAD', 'trustedCheckpoint', 'prior record', 'currentAction', 'controlReturnReason']) assert.match(guide, new RegExp(distinction, 'u'));
  assert.doesNotMatch(guide, /confirmFrameAudit|OSGK_CONFIRM_FRAME_AUDIT|governanceSafety/);
});
