import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const [planning, initiate, review, initiationSpec] = await Promise.all([
  readFile('.openspec-kit/standards/planning-and-exploration.md', 'utf8'),
  readFile('.agents/skills/osgk-change-initiate/SKILL.md', 'utf8'),
  readFile('.agents/skills/osgk-plan-review/SKILL.md', 'utf8'),
  readFile('openspec/specs/change-initiation/spec.md', 'utf8'),
]);

const planReviewDelta = await readFile(
  'openspec/changes/archive/2026-09-10-repair-governed-git-continuation-and-recovery/specs/plan-review/spec.md',
  'utf8',
);

const documentation = '## Documentation Plan';
const evidence = '## Evidence and Acceptance Plan';

function planningObjects({ proposal = evidence, design = documentation, readable = true } = {}) {
  if (!readable) return false;
  const documents = `${proposal}\n${design}`;
  const count = heading => documents.split(heading).length - 1;
  const canonical = design.includes(documentation) && proposal.includes(evidence);
  const fullLabels = /### Automated Evidence 1: Claim/u.test(proposal)
    && /### Human Acceptance 1: Decision/u.test(proposal);
  return count(documentation) === 1 && count(evidence) === 1 && canonical && fullLabels;
}

test('required planning-object fixtures distinguish every deterministic failure', () => {
  const conforming = `${evidence}\n\n### Automated Evidence 1: Claim\n\n### Human Acceptance 1: Decision`;
  assert.equal(planningObjects({ proposal: conforming }), true);
  const cases = [
    ['missing', { proposal: '' }],
    ['duplicate', { proposal: `${conforming}\n${evidence}` }],
    ['misplaced', { proposal: documentation, design: evidence }],
    ['unreadable', { proposal: conforming, readable: false }],
    ['shorthand-labelled', { proposal: `${evidence}\n\n### AE1\n\n### HA1` }],
  ];
  for (const [name, fixture] of cases) assert.equal(planningObjects(fixture), false, name);
  for (const term of ['missing', 'duplicate', 'misplaced', 'unreadable', 'shorthand']) {
    assert.match(`${planning}\n${initiate}\n${initiationSpec}`, new RegExp(term, 'ui'), term);
  }
  assert.match(initiate, /Return an incomplete first plan[\s\S]*do not checkpoint or hand it to review/u);
});

function taskDecision({ independent = false, selectiveSubtasks = false, parentIntegration = false, laterLifecycle = false, preparesAcceptance = false, collectsAcceptance = false } = {}) {
  if (laterLifecycle || collectsAcceptance) return 'reject';
  if (preparesAcceptance) return 'flat';
  if (independent && !selectiveSubtasks) return 'split';
  if (selectiveSubtasks) return parentIntegration ? 'integrate' : 'subtasks';
  return parentIntegration ? 'integrate' : 'flat';
}

test('task-ledger fixtures preserve flat work, truthful splits, and real parents', () => {
  assert.equal(taskDecision(), 'flat', 'coherent leaf');
  assert.equal(taskDecision({ independent: true }), 'split', 'independent work hidden in one checkbox');
  assert.equal(taskDecision({ independent: true, selectiveSubtasks: true }), 'subtasks', 'useful selective subtasks');
  assert.equal(taskDecision({ selectiveSubtasks: true, parentIntegration: true }), 'integrate', 'genuine integration parent');
  assert.notEqual(taskDecision({ selectiveSubtasks: true }), 'integrate', 'ceremonial parent');
  for (const duty of ['independent review', 'finding disposition', 'Human Acceptance', 'completion', 'archive', 'roadmap transitions']) {
    assert.match(`${planning}\n${initiate}`, new RegExp(duty, 'u'), duty);
    assert.equal(taskDecision({ laterLifecycle: true }), 'reject', duty);
  }
  assert.equal(taskDecision({ preparesAcceptance: true }), 'flat', 'execution may prepare acceptance material');
  assert.equal(taskDecision({ collectsAcceptance: true }), 'reject', 'execution may not collect owner acceptance');
  assert.match(planning, /requesting, inferring, or recording the owner's Human Acceptance/u);
  assert.match(planning, /execution may still prepare the concrete prompts and evidence/u);
});

test('Plan Review reconciliation is ordered before rigor and dispatch', () => {
  const preflight = review.match(/## Preflight and Stage 1[\s\S]*?(?=\n## Stage 2)/u)?.[0] ?? '';
  const reconciliation = preflight.indexOf('before substantive assessment');
  const rigor = preflight.indexOf('Record factor evidence');
  const dispatch = preflight.indexOf('For automatic isolation');
  assert.ok(reconciliation >= 0 && rigor > reconciliation && dispatch > rigor);
  assert.match(preflight, /incomplete first plan returns to\s+Change Initiate/u);
  assert.match(preflight, /already complete plan routes through Change\s+Update/u);
});

test('readiness reconciles the stated specification result before later normalization', () => {
  const requirement = planReviewDelta.match(
    /### Requirement: Plan Review owns every complete-plan mutation gate([\s\S]*?)(?=\n### Requirement:|$)/u,
  )?.[1] ?? '';
  const titles = [...requirement.matchAll(/^#### Scenario: (.+)$/gmu)].map(match => match[1]);
  const derived = [...new Set(titles)];
  const repeated = [
    'Successive plan corrections remain one commit',
    'Published plan checkpoint cannot be amended',
    'First-plan boundary is incomplete',
    'Complete-plan boundary fails after initiation',
  ];
  const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
  const scenarioBlock = title => new RegExp(
    `^#### Scenario: ${escapeRegExp(title)}\\n(?:- \\*\\*(?:WHEN|THEN)\\*\\*.*(?:\\n {2}.*)*\\n?){2}`,
    'gmu',
  );
  const anyScenarioBlock = /^#### Scenario: .+\n(?:- \*\*(?:WHEN|THEN)\*\*.*(?:\n {2}.*)*\n?){2}/gmu;
  let normalized = requirement;
  for (const title of repeated) {
    const blocks = [...normalized.matchAll(scenarioBlock(title))];
    assert.equal(blocks.length, 2, `${title} has one complete reviewed duplicate to remove`);
    normalized = `${normalized.slice(0, blocks[1].index)}${normalized.slice(blocks[1].index + blocks[1][0].length)}`;
    const retained = [...normalized.matchAll(scenarioBlock(title))];
    assert.equal(retained.length, 1, `${title} retains exactly one complete occurrence`);
    assert.equal(retained[0][0], blocks[0][0], `${title} retains its complete first occurrence`);
  }
  const normalizedTitles = [...normalized.matchAll(/^#### Scenario: (.+)$/gmu)].map(match => match[1]);
  const declaredTwelve = derived.filter(title => ![
    'Preflight fails before reviewer selection',
    'Isolated reviewer exposes a missed eligibility defect',
  ].includes(title));

  assert.equal(declaredTwelve.length, 12, 'the rejected declaration contains 12 titles');
  assert.equal(derived.length, 14, 'retaining first occurrences yields 14 unique scenarios');
  assert.deepEqual(normalizedTitles, derived, 'mechanical removal preserves the first occurrence and exact order');
  assert.equal(
    normalized.replace(anyScenarioBlock, ''),
    requirement.replace(anyScenarioBlock, ''),
    'mechanical removal preserves every non-scenario requirement paragraph',
  );
  assert.doesNotMatch(
    normalized,
    /Plan Review routes multiple authorized corrections through Change Update/u,
    'wording unique to a removed later block does not remain',
  );
  assert.deepEqual(
    derived.filter(title => !declaredTwelve.includes(title)),
    ['Preflight fails before reviewer selection', 'Isolated reviewer exposes a missed eligibility defect'],
  );
  assert.match(planning, /compare that result with the actual accepted requirements/u);
  assert.match(planning, /Do not require planning\s+to predict results that depend on implementation or runtime state/u);
});
