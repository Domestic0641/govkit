import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { resolve, dirname } from 'node:path';
import { parseReadableYaml } from '../.openspec-kit/lib/agent-action-runtime/yaml.mjs';

const read = path => readFile(path, 'utf8');
const slug = heading => heading.toLowerCase().trim().replace(/[`*_]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
const documentationConsumers = [
  'AGENTS.md', '.openspec-kit/standards/governed-routing.md', '.openspec-kit/templates/agents-block.md',
  '.openspec-kit/standards/documentation-map.md', '.openspec-kit/standards/planning-and-exploration.md',
  '.openspec-kit/standards/review-and-response.md', '.openspec-kit/README.md', 'docs/README.md',
  '.openspec-kit/docs/documentation-management.md',
  '.agents/skills/osgk-manage-documentation/SKILL.md', '.agents/skills/osgk-change-initiate/SKILL.md',
  '.agents/skills/osgk-change-update/SKILL.md', '.agents/skills/osgk-change-execute/SKILL.md',
  '.agents/skills/osgk-plan-review/SKILL.md', '.agents/skills/osgk-change-review/SKILL.md',
  '.agents/skills/osgk-roadmap-develop/SKILL.md', '.agents/skills/osgk-change-complete/SKILL.md',
];

test('Documentation links and generated locators resolve to the canonical owner', async () => {
  const [documentation, sourceText, loaded, catalog] = await Promise.all([
    read('.openspec-kit/standards/documentation.md'),
    read('.openspec-kit/config/agent-actions/facts.yaml'),
    import('../.openspec-kit/lib/agent-action-runtime/action.mjs').then(({loadAction})=>loadAction(process.cwd())),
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
  for (const procedure of Object.values(loaded.action.actions)) {
    assert.match(procedure.procedure, /^\.openspec-kit\/config\/agent-actions\/governance\/procedures\/[a-z-]+\.md$/u);
    const text = await read(procedure.procedure);
    const links = [...text.matchAll(/\[[^\]]+\]\(([^)\s]+)#([a-z0-9-]+)\)/gu)];
    for (const [, target, anchor] of links) {
      const content = await read(resolve(dirname(procedure.procedure), target));
      const headings = new Set([...content.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => slug(match[1])));
      assert.ok(headings.has(anchor), `${procedure.procedure}: ${target}#${anchor}`);
    }
  }
  assert.match(catalog, /# Agent-action fact catalog/);
  assert.match(catalog, /## Owner view/);
  for (const heading of ['What it tells the agent', 'How obtained', 'When refreshed and included', 'If unavailable', 'What it cannot decide']) assert.match(catalog, new RegExp(heading));
  assert.match(catalog, /## Maintainer details/);
});

test('instruction authoring aid is linked from its canonical documentation owner', async () => {
  const owner = await read('.openspec-kit/standards/documentation.md');
  assert.ok(owner.includes('(../templates/agent-instruction.md)'));
  const aid = await read('.openspec-kit/templates/agent-instruction.md');
  assert.deepEqual([...aid.matchAll(/^## (.+)$/gm)].map((match) => match[1]), ['Procedure','Facts','Rules']);
});
