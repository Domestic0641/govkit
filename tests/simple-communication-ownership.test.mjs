import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const deliveryTasks = fixture => [`UPDATE ${fixture.owner}`, ...fixture.consumers.filter(c => c.action !== 'NONE').map(c => `${c.action} ${c.path}`)];

test('Governance, Documentation, and Planning have distinct canonical ownership', async () => {
  const [governance, documentation, planning] = await Promise.all([
    read('.openspec-kit/GOVERNANCE.md'), read('.openspec-kit/standards/documentation.md'), read('.openspec-kit/standards/planning-and-exploration.md'),
  ]);
  assert.match(governance, /## Clear communication/);
  assert.match(documentation, /## Decide documentation responsibility[\s\S]+## Documentation requirements[\s\S]+## Plan, produce, and evaluate documentation/);
  assert.match(planning, /### Make planning artifacts understandable to their owner/);
  assert.doesNotMatch(documentation, /## Clear communication|### Make planning artifacts understandable to their owner/);
});
test('reusable knowledge has one owner and deliberate consumers', async () => {
  const documentation = await read('.openspec-kit/standards/documentation.md');
  assert.match(documentation, /### Keep reusable knowledge with one owner/);
  assert.match(documentation, /One document owns each reusable rule or explanation completely/);
  assert.match(documentation, /directly affected\s+consumers/);
  assert.match(documentation, /maintenance mechanism/);
  assert.match(documentation, /documentation-architecture defect/);
});

test('representative plans produce only required delivery work', async () => {
  const fixtures = JSON.parse(await read('tests/simple-communication-ownership-fixtures.json'));
  for (const fixture of fixtures.cases) assert.deepEqual(deliveryTasks(fixture), fixture.expectedTasks, fixture.id);
  assert.deepEqual(fixtures.cases[0].consumers.map(c => c.treatment), [
    'local-action-and-reference', 'canonical-reference-only', 'necessary-pre-action-invariant',
  ]);
  assert.ok(fixtures.cases[1].consumers[0].reason && fixtures.cases[1].consumers[0].maintenance);
  assert.deepEqual(fixtures.cases[2].consumers, []);
});

test('Roadmap Develop invokes producer evaluation without copying it', async () => {
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const authoring = roadmap.match(/## Authoring procedure[\s\S]*?(?=\n## Review procedure)/)?.[0] ?? '';
  assert.match(authoring, /documentation\.md#produce-and-evaluate-the-documentation/);
  assert.match(authoring, /strategy remains the same/);
  assert.doesNotMatch(authoring, /Can this be rewritten in simpler language/);
});
