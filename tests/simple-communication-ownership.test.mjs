import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');

test('Governance owns one direct simpler-faithful communication rule', async () => {
  const [governance, template, root] = await Promise.all([
    read('.openspec-kit/GOVERNANCE.md'),
    read('.openspec-kit/templates/agents-block.md'),
    read('AGENTS.md'),
  ]);

  assert.match(governance, /Can this be rewritten in simpler\s+language without losing necessary meaning\?/u);
  for (const term of ['specialist', 'technical', 'domain', 'project-specific', 'internal governance']) {
    assert.ok(governance.includes(term), `missing terminology case: ${term}`);
  }
  assert.match(governance, /protected meaning[\s\S]+confirmation or correction route/u);
  assert.equal(root.slice(root.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->')).trimEnd(), template.trimEnd());
  assert.match(template, /Before presenting substantial communication[\s\S]+GOVERNANCE\.md#clear-communication/u);
  assert.doesNotMatch(template, /Can this be rewritten in simpler language/u);
  assert.ok(template.trim().split(/\s+/).length <= 450, 'managed kernel exceeds 450 words');
});

test('Documentation turns directly affected consumer decisions into delivery work', async () => {
  const documentation = await read('.openspec-kit/standards/documentation.md');
  for (const phrase of [
    'one complete canonical owner',
    'directly affected consumers',
    'canonical reference only',
    'necessary pre-action invariant',
    'deliberately synchronized or self-contained copy',
  ]) assert.ok(documentation.includes(phrase), phrase);

  assert.match(documentation, /every resulting non-`NONE`\s+owner or consumer action/u);
  assert.match(documentation, /Plan Review checks[\s\S]+Change Review inspects/u);
  assert.match(documentation, /Copied shared content is a documentation-\s*architecture defect/u);
  assert.match(documentation, /small local edit[\s\S]+consumer sweep/u);
});

test('Fresh Reader remains conditional and owner counterevidence preserves authority', async () => {
  const documentation = await read('.openspec-kit/standards/documentation.md');
  assert.match(documentation, /For substantial communication\s+or shared-document journeys/u);
  assert.match(documentation, /central practical point, action, or decision in ordinary language/u);
  assert.match(documentation, /Feedback\s+authorizes assessment only/u);
  assert.match(documentation, /Correct wording and repeat affected evidence only\s+after existing authority checks qualify that Direction/u);
  assert.match(documentation, /style preference without a practical comprehension\s+failure is not counterevidence/u);
});

test('Roadmap Develop invokes the canonical writing check without copying it', async () => {
  const roadmap = await read('.agents/skills/osgk-roadmap-develop/SKILL.md');
  const authoring = roadmap.match(/## Authoring procedure[\s\S]*?(?=\n## Review procedure)/u)?.[0] ?? '';
  assert.match(authoring, /Before handing a new or materially revised[\s\S]+documentation\.md#evaluating-and-correcting-writing/u);
  assert.match(authoring, /protected strategy\s+remains unchanged/u);
  assert.match(authoring, /protected-planning confirmation route/u);
  assert.doesNotMatch(authoring, /Can this be rewritten in simpler language/u);
});
