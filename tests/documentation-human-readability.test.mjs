import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = path => readFile(path, 'utf8');
const paths = {
  governance: '.openspec-kit/GOVERNANCE.md',
  documentation: '.openspec-kit/standards/documentation.md',
  planning: '.openspec-kit/standards/planning-and-exploration.md',
  review: '.openspec-kit/standards/review-and-response.md',
  initiate: '.agents/skills/osgk-change-initiate/SKILL.md',
};

test('canonical owners cover prospective documents and explanation before metadata', async () => {
  const [governance, documentation, planning, review] = await Promise.all([
    read(paths.governance), read(paths.documentation), read(paths.planning), read(paths.review),
  ]);
  assert.match(governance, /practical result[\s\S]+metadata never substitutes/);
  assert.match(documentation, /every new or materially revised document understandable/);
  assert.ok(documentation.includes('Before first presenting a covered document'));
  assert.ok(documentation.includes('the producing workflow must apply'));
  assert.match(documentation, /agent-facing normative procedure[\s\S]+human maintainer/);
  assert.ok(documentation.includes('conditional Fresh Reader'));
  assert.match(documentation, /none replaces this\s+producer check/);
  for (const pattern of [/practical recommendation/, /before-and-after/, /material\s+uncertainty/]) assert.match(planning, pattern);
  assert.match(review, /protected-planning confirmation[\s\S]+assessment result[\s\S]+affected-surface inventory is supporting detail/);
  assert.doesNotMatch(review, /what changes, what remains stable, affected surfaces and consequences/);
});

test('Change Initiate states only its local pre-write duty and consumers retain owner links', async () => {
  const initiate = await read(paths.initiate);
  assert.match(initiate, /protected-planning extension[\s\S]+pre-write response duty[\s\S]+distinct from the later editorial pass/);
  assert.match(initiate, /initiation-specific emphasis[\s\S]+linked canonical owner/);
  assert.doesNotMatch(initiate, /changed and preserved meaning, consequences, uncertainty, owner decision, and route/);
  const consumers = {
    '.agents/skills/osgk-roadmap-develop/SKILL.md': /planning-and-exploration\.md#add-requirements-for-protected-planning-meaning/,
    '.agents/skills/osgk-plan-review/SKILL.md': /documentation\.md#(?:evaluating-and-correcting-writing|make-planning-artifacts-understandable-to-their-owner)/,
    '.agents/skills/osgk-change-review/SKILL.md': /review-and-response\.md#stage-2--assess-decide-and-route/,
    '.agents/skills/osgk-change-update/SKILL.md': /planning-and-exploration\.md#add-requirements-for-protected-planning-meaning/,
    '.agents/skills/osgk-manage-documentation/SKILL.md': /documentation\.md#evaluating-and-correcting-writing/,
    '.agents/skills/osgk-change-execute/SKILL.md': /documentation\.md#evaluating-and-correcting-writing/,
  };
  for (const [path, pattern] of Object.entries(consumers)) assert.match(await read(path), pattern, path);
});

test('fixtures distinguish opaque, understandable, small, and technical cases', async () => {
  const fixture = JSON.parse(await read('tests/documentation-human-readability-fixtures.json'));
  assert.equal(fixture.cases.length, 8);
  for (const category of ['general-document', 'agent-instruction', 'protected-meaning-preview']) {
    assert.ok(fixture.cases.some(item => item.category === category && item.expected === 'opaque'));
    assert.ok(fixture.cases.some(item => item.category === category && item.expected === 'understandable'));
  }
  assert.ok(fixture.cases.some(item => item.id === 'small-clear'));
  assert.ok(fixture.cases.some(item => item.id === 'technical-clear' && /OpenSpec preflight/.test(item.text)));
});

test('the contract prohibits mechanical substitutes and states structural-test limits', async () => {
  const documentation = await read(paths.documentation);
  const normalized = documentation.replace(/\s+/g, ' ');
  for (const phrase of ['fixed template', 'controlled vocabulary', 'readability score', 'banned-word list', 'automatic rewrite', 'repository-wide documentation audit']) {
    assert.ok(normalized.includes(phrase), phrase);
  }
  const source = await read('tests/documentation-human-readability.test.mjs');
  assert.match(source, /structural checks do not execute arbitrary agent workflows or prove human comprehension/);
  // Structural checks do not execute arbitrary agent workflows or prove human comprehension.
});

test('managed copy, guide orientation, and direct distribution remain coherent', async () => {
  const [root, template, guide, readme, distribution] = await Promise.all([
    read('AGENTS.md'), read('.openspec-kit/templates/agents-block.md'),
    read('.openspec-kit/docs/documentation-management.md'), read('.openspec-kit/README.md'),
    read('.openspec-kit/distribution.txt'),
  ]);
  assert.equal(root.slice(root.indexOf('<!-- BEGIN OPENSPEC GOVERNANCE KIT -->')).trimEnd(), template.trimEnd());
  assert.ok(template.trim().split(/\s+/).length <= 450, 'managed kernel exceeds 450 words');
  for (const retained of [
    'Question, Feedback, or Direction', 'BUILD/CHANGE', 'OPERATE',
    'Preserve the latest visible governed frame', 'Read full Governance', 'osgk-roadmap-develop',
    'osgk-change-complete', 'exact-version preflight', 'complete state declaration',
    'documentation writing', 'Return control only', 'governance footer',
  ]) assert.ok(template.includes(retained), `managed kernel lost: ${retained}`);
  assert.doesNotMatch(template, /Explain protected-meaning recommendations before metadata/);
  assert.doesNotMatch(template, /define necessary technical terms/);
  assert.doesNotMatch(template, /latest visible governed frame:/, 'managed frame must not be a compressed field chain');
  assert.match(guide, /^# Manage documentation[\s\S]+The \[documentation standard\][\s\S]+requires new or materially revised durable documents/);
  assert.match(guide, /prospective[\s\S]+does not trigger an audit/);
  assert.match(guide, /opaque[\s\S]+Prefer:/);
  assert.match(readme, /documentation management guide/);
  assert.match(distribution, /\.agents\/skills\/osgk-\*\//);
  assert.doesNotMatch(distribution, /openspec-\*/);
});

test('successor evaluation derives admission from prompts, provenance, and response content', async () => {
  const v1 = JSON.parse(await read('openspec/changes/make-documentation-and-protected-meaning-previews-human-readable/readability-evaluation.json'));
  const run = JSON.parse(await read('openspec/changes/make-documentation-and-protected-meaning-previews-human-readable/readability-evaluation-v2.json'));
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
  const contains = (output, marker) => normalize(output).includes(normalize(marker));
  const score = item => Boolean(item.prompt && item.producer?.role && item.producer?.source && item.producer?.assignment === item.id)
    && item.requiredMeaning.every(group => group.some(marker => contains(item.output, marker)))
    && Object.values(item.criteria).every(group => group.some(marker => contains(item.output, marker)))
    && item.contradictions.every(marker => !contains(item.output, marker));
  assert.equal(v1.generationId, 'documentation-readability-run-v1');
  assert.equal(run.predecessor.status, 'inadmissible');
  assert.equal(run.predecessor.generationId, v1.generationId);
  assert.equal(run.assignments.length, 8);
  assert.deepEqual([...new Set(run.assignments.map(item => item.category))].sort(), ['agent-instruction', 'human-guidance', 'openspec-record', 'protected-preview']);
  assert.ok(run.assignments.every(score));
  assert.equal(run.terminalState, 'complete');
  assert.match(run.claimLimit, /only to these assignments[\s\S]+does not guarantee/);
  assert.equal(score({...run.assignments[0], output: 'Completely unrelated output.'}), false, 'unrelated case must fail');
  assert.equal(score({...run.assignments[0], output: 'Audit every existing document before presenting it as ready.'}), false, 'meaning-distorting case must fail');
  assert.equal(score({...run.assignments[0], producer: {}}), false, 'missing provenance must fail');
  assert.equal(/"checks"\s*:/.test(await read('openspec/changes/make-documentation-and-protected-meaning-previews-human-readable/readability-evaluation-v2.json')), false, 'self-recorded checks are prohibited');
});
