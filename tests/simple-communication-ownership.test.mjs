import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

const deliveryTasks = fixture => [
  `UPDATE ${fixture.owner}`,
  ...fixture.consumers
    .filter(consumer => consumer.action !== 'NONE')
    .map(consumer => `${consumer.action} ${consumer.path}`),
];

test('Governance owns one direct simpler-faithful communication rule', async () => {
  const [governance, template, root] = await Promise.all([
    read('.openspec-kit/GOVERNANCE.md'),
    read('.openspec-kit/templates/agents-block.md'),
    read('AGENTS.md'),
  ]);

  assert.match(governance, /Can this be\s+rewritten in simpler language without losing necessary meaning\?/u);
  assert.match(governance, /substantial or consequential communication/u);
  for (const scope of ['reasoning', 'reviews', 'recommendations', 'plans', 'handoffs', 'Explore results']) {
    assert.ok(governance.includes(scope), `canonical trigger lost scope: ${scope}`);
  }
  for (const term of ['specialist', 'technical', 'domain', 'project-specific', 'internal governance']) {
    assert.ok(governance.includes(term), `missing terminology case: ${term}`);
  }
  assert.match(governance, /Do not simplify away[\s\S]+confirmation or correction process/u);
  assert.equal(root.slice(root.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->')).trimEnd(), template.trimEnd());
  assert.match(template, /Before presenting substantial communication[\s\S]+GOVERNANCE\.md#clear-communication/u);
  assert.doesNotMatch(template, /Can this be rewritten in simpler language/u);
  assert.ok(template.trim().split(/\s+/).length <= 450, 'managed kernel exceeds 450 words');
});

test('Documentation turns directly affected consumer decisions into delivery work', async () => {
  const documentation = await read('.openspec-kit/standards/documentation.md');
  for (const pattern of [
    /### Keep reusable knowledge with one owner/u,
    /choose one document\s+to contain it completely/u,
    /directly affected consumers/u,
    /information\s+needed before following the link/u,
    /Keep an intentional copy only for a recorded reason/u,
    /record how it will stay synchronized/u,
  ]) assert.match(documentation, pattern);

  assert.match(documentation, /Add every\s+required owner or consumer change to the delivery tasks/u);
  assert.match(documentation, /Before delivery, check[\s\S]+After delivery, check the resulting document relationships/u);
  assert.match(documentation, /remove any copy\s+the canonical rule does not justify/u);
  assert.match(documentation, /small local edit[\s\S]+needs no consumer review/u);
});

test('representative owner and consumer plans produce only required delivery tasks', async () => {
  const fixtures = JSON.parse(await read('tests/simple-communication-ownership-fixtures.json'));
  assert.deepEqual(fixtures.cases.map(({ id }) => id), [
    'shared-rule-with-distinct-consumers',
    'justified-synchronized-copy',
    'unrelated-local-edit',
  ]);

  for (const fixture of fixtures.cases) {
    assert.ok(fixture.owner, `${fixture.id} lacks one complete owner`);
    assert.deepEqual(deliveryTasks(fixture), fixture.expectedTasks, fixture.id);
  }

  const shared = fixtures.cases[0];
  assert.deepEqual(shared.consumers.map(({ treatment }) => treatment), [
    'local-action-and-reference',
    'canonical-reference-only',
    'necessary-pre-action-invariant',
  ]);

  const synchronized = fixtures.cases[1].consumers[0];
  assert.ok(synchronized.reason && synchronized.maintenance);

  const local = fixtures.cases[2];
  assert.equal(local.materiallyChangedReusableContent, false);
  assert.deepEqual(local.consumers, []);
  assert.equal(deliveryTasks(local).length, 1, 'local edit gained ceremonial consumer tasks');
});

test('Fresh Reader remains conditional and owner counterevidence preserves authority', async () => {
  const documentation = await read('.openspec-kit/standards/documentation.md');
  assert.match(documentation, /Apply Governance's clear-communication rule throughout this check/u);
  assert.match(documentation, /state the practical point in ordinary language/u);
  assert.match(documentation, /Feedback authorizes assessment, not editing/u);
  assert.match(documentation, /Correct the text and repeat affected evidence only after the existing authority\s+checks permit it/u);
  assert.match(documentation, /style preference alone is not a\s+comprehension failure/u);
});

test('Roadmap Develop invokes the canonical writing check without copying it', async () => {
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const authoring = roadmap.match(/## Authoring procedure[\s\S]*?(?=\n## Review procedure)/u)?.[0] ?? '';
  assert.match(authoring, /Before sending a new or materially revised[\s\S]+documentation\.md#evaluating-and-correcting-writing/u);
  assert.match(authoring, /strategy remains the same/u);
  assert.match(authoring, /protected-planning\s+confirmation route/u);
  assert.doesNotMatch(authoring, /Can this be rewritten in simpler language/u);
});
