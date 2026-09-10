import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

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
  const [documentation, sourceText, generatedText, catalog] = await Promise.all([
    read('.openspec-kit/standards/documentation.md'),
    read('.openspec-kit/config/governance-qualification/rules.json'),
    read('.openspec-kit/config/governance-qualification/rules.generated.json'),
    read('.openspec-kit/docs/generated/governance-qualification-rules.md'),
  ]);
  const anchors = new Set([...documentation.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => slug(match[1])));
  for (const path of documentationConsumers) {
    const text = await read(path);
    for (const match of text.matchAll(/(?:\.\.\/)*documentation\.md#([a-z0-9-]+)/g)) {
      assert.ok(anchors.has(match[1]), `${path} has stale Documentation anchor #${match[1]}`);
    }
  }
  const source = JSON.parse(sourceText);
  const generated = JSON.parse(generatedText);
  const rule = source.rules.find(item => item.id === 'documentation-plan');
  assert.match(rule.source, /#record-the-documentation-plan$/);
  assert.equal(rule.nextLookup, rule.source);
  assert.ok(generated.rules.some(item => item.id === 'documentation-plan' && item.source === rule.source && item.nextLookup === rule.nextLookup));
  assert.match(catalog, /#record-the-documentation-plan\)/);
});
