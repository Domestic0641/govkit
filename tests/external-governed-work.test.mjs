import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const sharedLink = /operations-and-handoffs\.md#reuse-owner-operated-external-advisory-work/;
const eligible = [
  'osgk-improvement-capture',
  'osgk-roadmap-develop',
  'osgk-change-initiate',
  'osgk-plan-review',
  'osgk-change-review',
];
const ineligible = [
  'osgk-change-execute',
  'osgk-change-update',
  'osgk-change-complete',
  'osgk-manage-documentation',
];

test('Operations owns the five-workflow external advisory boundary', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  assert.equal(operations.match(/^## Reuse owner-operated external advisory work$/gmu)?.length, 1);
  for (const name of ['Improvement Capture', 'Roadmap Develop', 'Change\\s+Initiate', 'Plan Review', 'Change Review']) {
    assert.match(operations, new RegExp(name));
  }
  for (const name of eligible) assert.match(await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8'), sharedLink);
  for (const name of ineligible) assert.doesNotMatch(await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8'), sharedLink);
});

test('the packet keeps a fixed provenance envelope and a free-form result', async () => {
  const packet = await readFile('.openspec-kit/docs/templates/external-governed-work-packet.md', 'utf8');
  for (const field of [
    'Workflow', 'Repository', 'Exact inspected Git checkpoint', 'Target',
    'Shared external-advisory procedure', 'Governed skill',
    'Eligible work performed',
    'Work completed externally', 'Work remaining locally',
    'Local or governed-agent verification required', 'Limitations',
    'Important evidence and assumptions', 'Owner decisions or confirmations',
    'Unresolved matters',
  ]) assert.match(packet, new RegExp(`\\*\\*${field}:\\*\\*`));
  assert.match(packet, /## Workflow result[\s\S]*free-form Markdown/);
  assert.match(packet, /Before returning,[\s\S]*re-read the shared procedure/);
  assert.doesNotMatch(packet, /## (?:Tasks|Roadmap|Plan|Findings)$/mu);
});

test('review composition and owner discovery link to the shared owner', async () => {
  const review = await readFile('.openspec-kit/standards/review-and-response.md', 'utf8');
  const gettingStarted = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
  const agentsTemplate = await readFile('.openspec-kit/templates/agents-block.md', 'utf8');
  const rootAgents = await readFile('AGENTS.md', 'utf8');
  assert.match(review, /##* Compose owner-operated external Stage 1 work/);
  assert.match(review, /without internal redispatch or repeated semantic review/);
  assert.match(review, /Review can begin in only two ways/);
  assert.match(review, /Who performs the Stage 1 analysis does not create another way to begin review/);
  assert.match(review, /internally isolated reviewer[\s\S]*selected after automatic\s+entry/);
  assert.match(review, /external agent[\s\S]*owner supplies[\s\S]*through human entry/);
  assert.match(review, /presiding governed agent still owns Preflight, Stage 2/);
  assert.match(gettingStarted, /Develop roadmap X using an\s+external owner-operated advisory/);
  assert.match(gettingStarted, /templates\/external-governed-work-packet\.md/);
  assert.match(gettingStarted, sharedLink);
  assert.match(agentsTemplate, sharedLink);
  assert.match(rootAgents, sharedLink);
  assert.equal(
    agentsTemplate.match(/External agents follow/g)?.length,
    1,
  );
  assert.equal(
    rootAgents.match(/External agents follow/g)?.length,
    1,
  );
  assert.match(await readFile('.openspec-kit/distribution.txt', 'utf8'), /^\.openspec-kit\/$/mu);
});

test('both entry routes avoid prompt transport machinery', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const gettingStarted = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');
  const governance = await readFile('.openspec-kit/GOVERNANCE.md', 'utf8');

  for (const contract of [
    /owner may start with the presiding governed agent or directly with the\s+external agent/,
    /complete response is the brief\s+handoff/,
    /external-agent-first work[\s\S]*without a presiding\s+governed-agent session/,
    /proposed target[\s\S]*does not yet exist as a repository artifact/,
    /producer self-check, not another reviewer or evaluation framework/,
    /Judge[\s\S]*observable facts; do not try to prove hidden reasoning/,
    /outbound prompt is transport, not\s+governed state/,
  ]) assert.match(operations, contract);

  assert.match(gettingStarted, /You can start with the presiding governed agent/);
  assert.match(gettingStarted, /start directly with the external agent/);
  assert.match(governance, /sole presentation exception[\s\S]*qualified governed-agent-first response/);
  assert.match(operations, /^# External Governed Advisory Handoff$/mu);
  assert.match(operations, /This entire response is the assignment for the external advisory agent/);
  assert.match(operations, /read-only advisory work[\s\S]*no lifecycle, mutation,\s+acceptance, or publication authority/);
  assert.match(operations, /— End of External Governed Advisory Handoff —/);
  assert.match(governance, /no ordinary Governance footer/);
  for (const name of eligible) {
    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.match(skill, /external agent may perform only/i);
    assert.match(skill, /presiding governed agent[\s\S]*retains/i);
  }
  for (const retired of [
    /EXTERNAL_AGENT_HANDOFF/,
    /child transport commit/,
    /Publish and link one handoff safely/,
    /cleanup checkpoint/,
  ]) assert.doesNotMatch(`${operations}\n${gettingStarted}`, retired);
});

test('Operations owns faithful incorporation and conditional source preservation', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const packetSource = await readFile(
    'roadmaps/deterministic-governance-action-packets/references/2026-09-06-cli-experiment-preparation-external-advisory.md',
    'utf8',
  );

  assert.match(operations, /preserve[\s\S]*material conclusions[\s\S]*credible alternatives/);
  assert.match(operations, /normal\s+records are sufficient[\s\S]*no separate packet needs to be retained/);
  assert.match(operations, /complete curated External Governed Work Packet[\s\S]*noncanonical source/);
  assert.match(operations, /Put every current constraint in its normal canonical owner/);
  assert.doesNotMatch(operations, /fidelity score[\s\S]*SHALL calculate/i);

  assert.match(packetSource, /noncanonical and advisory/);
  assert.match(packetSource, /Original inspected repository checkpoint/);
  assert.match(packetSource, /current roadmap owns strategy/);
  for (const name of eligible) {
    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.doesNotMatch(skill, /normal records are sufficient/);
  }
});
