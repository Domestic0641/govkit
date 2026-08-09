import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const profilePath = '.openspec-kit/standards/isolated-agent-profiles.md';
const reviewPath = '.openspec-kit/standards/review-and-response.md';
const workflowPaths = {
  roadmap: '.agents/skills/osgk-roadmap-develop/SKILL.md',
  plan: '.agents/skills/osgk-plan-review/SKILL.md',
  change: '.agents/skills/osgk-change-review/SKILL.md',
};

const expectedRows = [
  ['Luna low', 'Luna medium', 'Terra low'],
  ['Luna medium', 'Luna high', 'Terra low'],
  ['Luna high', 'Luna xhigh', 'Terra low'],
  ['Luna xhigh', 'Luna xhigh', 'Terra low'],
  ['Terra low', 'Terra medium', 'Terra low'],
  ['Terra medium', 'Terra high', 'Terra low'],
  ['Terra high', 'Terra xhigh', 'Terra low'],
  ['Terra xhigh', 'Terra xhigh', 'Terra low'],
  ['Sol low', 'Sol medium', 'Terra low'],
  ['Sol medium', 'Sol high', 'Terra low'],
  ['Sol high', 'Sol xhigh', 'Terra low'],
  ['Sol xhigh', 'Sol xhigh', 'Terra low'],
];

test('the profile standard owns the exact twelve-row Codex mapping', async () => {
  const standard = await readFile(profilePath, 'utf8');
  const rows = [...standard.matchAll(/^\| (Luna|Terra|Sol) (low|medium|high|xhigh) \| (Luna|Terra|Sol) (low|medium|high|xhigh) \| Terra low \|$/gm)]
    .map(([, producerModel, producerReasoning, reviewerModel, reviewerReasoning]) => [
      `${producerModel} ${producerReasoning}`,
      `${reviewerModel} ${reviewerReasoning}`,
      'Terra low',
    ]);
  assert.deepEqual(rows, expectedRows);
  assert.ok(rows.every(([producer, reviewer, reader]) => producer.split(' ')[0] === reviewer.split(' ')[0] && reader === 'Terra low'));
  assert.ok(rows.every((row) => row.every((cell) => !/\bmax\b/.test(cell))));

  const config = JSON.parse(await readFile('.openspec-kit/config/isolated-agent-profiles.json', 'utf8'));
  assert.equal(config.harnesses.codex.dispatch, 'internal-subagent-only');
  assert.equal(JSON.stringify(config).includes('gpt-5.6-'), false, 'config duplicates the model selector');
  assert.equal(config.profiles['stage-1-reviewer'].permissions, 'read-only');
});

test('canonical declarations and workflow projections omit Producer', async () => {
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');
  const declaration = governance.slice(governance.indexOf('### 7. Declare'), governance.indexOf('### 8. Perform'));
  const order = ['Phase', 'Lifecycle position / gate', 'Approval evidence', 'Mode', 'Change / roadmap', 'Approved scope', 'Checkpoint / commit'];
  let previous = -1;
  for (const field of order) {
    const current = declaration.indexOf(`**${field}:**`);
    assert.ok(current > previous, `${field} is absent or out of order`);
    previous = current;
  }
  assert.doesNotMatch(declaration, /^\s*- \*\*Producer:\*\*/m);
  const footer = governance.slice(governance.indexOf('#### Handoff and final footer'), governance.indexOf('## Apply exact owner overrides'));
  assert.doesNotMatch(footer, /^\s*- \*\*Producer:\*\*/m);

  for (const name of ['change-complete', 'change-execute', 'change-initiate', 'change-review', 'change-update', 'manage-documentation', 'plan-review', 'roadmap-develop']) {
    assert.doesNotMatch(await readFile(`.agents/skills/osgk-${name}/SKILL.md`, 'utf8'), /^- \*\*Producer:\*\*/m, `${name} declares Producer`);
  }
});

test('only automatic isolated Preflight resolves the current Producer configuration', async () => {
  const shared = await readFile(reviewPath, 'utf8');
  const profiles = await readFile(profilePath, 'utf8');
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const readme = await readFile('.openspec-kit/README.md', 'utf8');

  assert.match(shared, /Only after automatic Preflight selects isolated Stage 1/);
  assert.match(shared, /Human entry and context-integrated Stage 1 perform no\s+Producer lookup and do not ask for a Producer fallback/);
  assert.match(shared, /which exact supported model and reasoning row to\s+use/);
  assert.match(shared, /owner-provided, selected-only, and non-actual/);
  assert.match(shared, /An invalid\s+or ambiguous answer remains stopped/);
  assert.ok(shared.replace(/\s+/g, ' ').includes('earlier configuration transition may remain diagnostic evidence but does not replace an unambiguous current value or create a mixed selection row'));
  assert.match(profiles, /codex-current-config\.mjs/);
  assert.match(profiles, /Use its unambiguous\s+current effective model and reasoning for the table row/);
  assert.match(profiles, /accept\s+only an explicit owner answer that identifies exactly one supported model and\s+reasoning row/);
  assert.match(profiles, /owner-provided,\s+selected-only, and non-actual/);
  assert.match(profiles, /Missing, ambiguous, or unsupported answers remain stopped/);
  assert.match(profiles, /Human and\s+context-integrated review do not run this discovery procedure or request this\s+fallback/);
  for (const text of [governance, operations, readme]) assert.doesNotMatch(text, /codex-current-config\.mjs/);
  for (const path of Object.values(workflowPaths)) {
    assert.doesNotMatch(await readFile(path, 'utf8'), /owner-provided, selected-only/, `${path} duplicates the owner-fallback procedure`);
  }
});

test('bounded and human review never dispatch while automatic complete passes retain proportional isolation', async () => {
  const shared = await readFile(reviewPath, 'utf8');
  assert.match(shared, /Human entry uses context-integrated Stage 1[\s\S]*even when that\n\s+invocation asks for isolated/);
  assert.match(shared, /Automatic Change Review uses isolated Stage 1 for `new` or `effectively new`/);
  assert.match(shared, /Automatic Roadmap and Plan Review stays context-integrated for Verification/);
  assert.match(shared, /`unbounded` coverage stops/);

  for (const [relationship, path] of Object.entries(workflowPaths)) {
    const workflow = await readFile(path, 'utf8');
    assert.match(workflow, /Human entry\s+always stays context-integrated/, `${relationship} permits human dispatch`);
    assert.match(workflow, /fresh session/, `${relationship} lacks manual fresh-session guidance`);
    assert.match(workflow, /Automatic .*?(Verification|`new`)/s, `${relationship} lacks automatic complete-pass routing`);
  }

  for (const capability of ['change-review', 'plan-review', 'roadmap-development']) {
    const delta = await readFile(`openspec/changes/govern-review-agent-selection/specs/${capability}/spec.md`, 'utf8');
    const firstResult = delta.match(/#### Scenario: Owner directly requests first-[\s\S]*?(?=\n#### Scenario:|$)/)?.[0] ?? '';
    assert.match(firstResult, /coverage is recorded as `new` and Stage 1 is context-integrated/, `${capability} changes first-result coverage`);
    assert.doesNotMatch(firstResult, /invocation is bounded/, `${capability} conflates coverage with context ownership`);
  }
});

test('automatic isolation is internal-only and has a frozen manual packet fallback', async () => {
  const shared = await readFile(reviewPath, 'utf8');
  for (const required of ['exactly one internal subagent', 'Never launch another', 'agent CLI', 'frozen manual packet', 'current\npresiding harness, model, and reasoning']) {
    assert.ok(shared.includes(required), `shared review contract lacks: ${required}`);
  }
  for (const path of Object.values(workflowPaths)) {
    const workflow = await readFile(path, 'utf8');
    const normalized = workflow.replace(/\s+/g, ' ');
    assert.ok(normalized.includes('exactly one internal subagent'));
    assert.ok(normalized.includes('Never launch another harness or agent CLI'));
    assert.ok(normalized.includes('frozen manual packet'));
    assert.ok(normalized.includes('validate its returned identity and output contract'));
    assert.doesNotMatch(workflow, /\b(?:codex exec|pi --|npx .*codex)\b/i, 'workflow contains an external-agent launch canary');
  }
});

test('records distinguish selected, requested, and actual configuration and fresh readers stay fixed', async () => {
  const standard = await readFile(profilePath, 'utf8');
  assert.match(standard, /selected, requested, and actual/);
  assert.match(standard, /actual configuration/);
  assert.match(standard, /helper\s+failure separately and mark the supplied Producer row owner-provided,\s+selected-only, and non-actual/);
  assert.match(standard, /always\s+requests `gpt-5\.6-terra` with low reasoning for a fresh reader/);
  const documentation = await readFile('.openspec-kit/standards/documentation.md', 'utf8');
  assert.doesNotMatch(documentation, /gpt-5\.6-terra/);
  assert.match(documentation, /does not restate or\s+escalate that mapping/);
  assert.match(documentation, /route the\s+concern to its governed owner rather than escalating the reader/);
});
