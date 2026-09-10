import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

function git(cwd, args, { allowFailure = false } = {}) {
  const result = spawnSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8',
    env: {
      ...process.env,
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null',
      GIT_TERMINAL_PROMPT: '0',
    },
  });
  if (!allowFailure && result.status !== 0) {
    throw new Error(`git ${args.join(' ')} failed: ${result.stderr}`);
  }
  return result;
}

function output(cwd, args) {
  return git(cwd, args).stdout.trim();
}

function optionalOutput(cwd, args) {
  const result = git(cwd, args, { allowFailure: true });
  return result.status === 0 ? result.stdout.trim() : undefined;
}

function publishingRemote(cwd, branch) {
  return optionalOutput(cwd, ['config', '--get', `branch.${branch}.pushRemote`])
    ?? optionalOutput(cwd, ['config', '--get', 'remote.pushDefault'])
    ?? optionalOutput(cwd, ['config', '--get', `branch.${branch}.remote`]);
}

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
    /final response is the brief\s+handoff/,
    /Transient progress updates may\s+precede that final response only when higher-priority runtime instructions\s+require them/,
    /external-agent-first work[\s\S]*without a presiding\s+governed-agent session/,
    /proposed target[\s\S]*does not yet exist as a repository artifact/,
    /producer self-check, not another reviewer or evaluation framework/,
    /Judge[\s\S]*observable facts; do not try to prove hidden reasoning/,
    /outbound prompt is transport, not\s+governed state/,
  ]) assert.match(operations, contract);

  assert.match(gettingStarted, /You can start with the presiding governed agent/);
  assert.match(gettingStarted, /start directly with the external agent/);
  assert.match(governance, /sole presentation exception[\s\S]*qualified governed-agent-first final\s+response/);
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

test('outbound publication is one qualified, verified, fail-closed attempt', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const gettingStarted = await readFile('.openspec-kit/docs/getting-started.md', 'utf8');

  for (const contract of [
    /explicit request to send, assign, or hand work to an external agent is\s+outbound/,
    /supplied External Governed Work Packet[\s\S]*inbound/,
    /supports both readings, ask the owner to choose\s+outbound or inbound/,
    /clear, qualified owner Direction[\s\S]*exactly one safe, non-force publication attempt/,
    /workflow consumes that authority;\s*it does not create it/,
    /Do not retry after a failed or ambiguous attempt/,
    /dirty\s+worktree, uncommitted content, or prompt text is never included/,
    /branch\.<name>\.pushRemote`, `remote\.pushDefault`, then\s+`branch\.<name>\.remote/,
    /absent[\s\S]*destination stops before handoff\s+production/,
    /identical fetch and push endpoints/,
    /Differing endpoints are ambiguous/,
    /git merge-base --is-ancestor/,
    /ordinary\s+`git push` semantics/,
    /git ls-remote[\s\S]*compare its\s+resolved object ID with the exact checkpoint/,
    /Only after all six steps succeed[\s\S]*externally\s+usable repository/,
    /force push, tag, merge, pull request, release, prompt\s+publication, unrelated branch update, inbound publication/,
  ]) assert.match(operations, contract);

  assert.match(gettingStarted, /one safe, non-force push[\s\S]*verifies the remote ref/);
  assert.match(gettingStarted, /push or verification fails, no outbound\s+handoff is returned/);
  for (const name of eligible) {
    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.match(skill, /Operations owns direction classification[\s\S]*does\s+not create that authority/);
  }
});

test('representative Git fixtures prove fast-forward safety and exact-ref verification', async () => {
  const root = await mkdtemp(join(tmpdir(), 'osgk-external-advisory-'));
  const source = join(root, 'source');
  const remote = join(root, 'remote.git');
  const differentPushRemote = join(root, 'different-push.git');
  const diverged = join(root, 'diverged');
  const inspector = join(root, 'inspector');
  const branch = 'advisory-checkpoint';

  try {
    git(root, ['init', '--bare', remote]);
    git(root, ['init', '--bare', differentPushRemote]);
    git(root, ['init', '--initial-branch=main', source]);
    git(source, ['branch', '-m', branch]);
    git(source, ['config', 'user.name', 'OSGK Test']);
    git(source, ['config', 'user.email', 'osgk-test@example.invalid']);
    await writeFile(join(source, 'README.md'), 'initial\n');
    git(source, ['add', 'README.md']);
    git(source, ['commit', '-m', 'initial']);
    git(source, ['remote', 'add', 'origin', remote]);

    const first = output(source, ['rev-parse', 'HEAD']);
    assert.deepEqual(output(source, ['remote']).split(/\r?\n/u), ['origin']);
    assert.equal(publishingRemote(source, branch), undefined, 'a sole origin is not an implicit publishing selector');
    git(source, ['remote', 'add', 'fallback', differentPushRemote]);
    git(source, ['config', `branch.${branch}.remote`, 'origin']);
    assert.equal(publishingRemote(source, branch), 'origin');
    git(source, ['config', 'remote.pushDefault', 'fallback']);
    assert.equal(publishingRemote(source, branch), 'fallback');
    git(source, ['config', `branch.${branch}.pushRemote`, 'origin']);
    assert.equal(publishingRemote(source, branch), 'origin');
    git(source, ['config', '--unset', `branch.${branch}.pushRemote`]);
    git(source, ['config', '--unset', 'remote.pushDefault']);
    git(source, ['config', '--unset', `branch.${branch}.remote`]);
    git(source, ['remote', 'remove', 'fallback']);
    assert.equal(publishingRemote(source, branch), undefined, 'unset selectors stop before publication');
    git(source, ['config', `branch.${branch}.remote`, 'origin']);
    assert.equal(publishingRemote(source, branch), 'origin');
    assert.equal(output(source, ['remote', 'get-url', '--all', 'origin']), remote);
    assert.equal(output(source, ['remote', 'get-url', '--push', '--all', 'origin']), remote);

    git(source, ['remote', 'set-url', '--add', '--push', 'origin', differentPushRemote]);
    assert.equal(output(source, ['remote', 'get-url', 'origin']), remote);
    assert.equal(output(source, ['remote', 'get-url', '--push', 'origin']), differentPushRemote);
    git(source, ['push', 'origin', `${first}:refs/heads/${branch}`]);
    assert.equal(output(source, ['ls-remote', '--heads', 'origin', `refs/heads/${branch}`]), '');
    assert.match(
      output(differentPushRemote, ['rev-parse', `refs/heads/${branch}`]),
      new RegExp(`^${first}$`),
    );
    assert.equal(output(source, ['rev-parse', `refs/remotes/origin/${branch}`]), first);
    git(source, ['remote', 'set-url', '--delete', '--push', 'origin', differentPushRemote]);
    git(source, ['remote', 'set-url', '--add', '--push', 'origin', remote]);
    git(source, ['fetch', '--prune', 'origin']);

    assert.equal(output(source, ['rev-list', first, '--not', '--remotes=origin']), first);
    git(source, ['push', 'origin', `${first}:refs/heads/${branch}`]);
    assert.match(output(source, ['ls-remote', '--exit-code', '--heads', 'origin', `refs/heads/${branch}`]), new RegExp(`^${first}\\s+refs/heads/${branch}$`));

    await writeFile(join(source, 'README.md'), 'fast-forward\n');
    git(source, ['add', 'README.md']);
    git(source, ['commit', '-m', 'fast-forward']);
    const fastForward = output(source, ['rev-parse', 'HEAD']);
    git(source, ['fetch', 'origin']);
    assert.equal(output(source, ['rev-list', fastForward, '--not', '--remotes=origin']), fastForward);
    assert.equal(git(source, ['merge-base', '--is-ancestor', `refs/remotes/origin/${branch}`, fastForward]).status, 0);
    git(source, ['push', 'origin', `${fastForward}:refs/heads/${branch}`]);
    assert.match(output(source, ['ls-remote', '--exit-code', '--heads', 'origin', `refs/heads/${branch}`]), new RegExp(`^${fastForward}\\s+refs/heads/${branch}$`));
    git(root, ['clone', '--branch', branch, remote, inspector]);
    assert.equal(output(inspector, ['rev-parse', 'HEAD']), fastForward);

    git(root, ['clone', '--branch', branch, remote, diverged]);
    git(diverged, ['config', 'user.name', 'OSGK Divergence']);
    git(diverged, ['config', 'user.email', 'osgk-divergence@example.invalid']);
    await writeFile(join(diverged, 'DIVERGED.md'), 'remote branch\n');
    git(diverged, ['add', 'DIVERGED.md']);
    git(diverged, ['commit', '-m', 'remote divergence']);
    const remoteOnly = output(diverged, ['rev-parse', 'HEAD']);
    git(diverged, ['push', 'origin', `HEAD:refs/heads/${branch}`]);

    await writeFile(join(source, 'LOCAL.md'), 'local branch\n');
    git(source, ['add', 'LOCAL.md']);
    git(source, ['commit', '-m', 'local divergence']);
    const localOnly = output(source, ['rev-parse', 'HEAD']);
    git(source, ['fetch', 'origin']);
    assert.equal(git(source, ['merge-base', '--is-ancestor', `refs/remotes/origin/${branch}`, localOnly], { allowFailure: true }).status, 1);
    assert.notEqual(git(source, ['push', 'origin', `${localOnly}:refs/heads/${branch}`], { allowFailure: true }).status, 0);

    const verifiedRemote = output(source, ['ls-remote', '--exit-code', '--heads', 'origin', `refs/heads/${branch}`]).split(/\s+/u)[0];
    assert.equal(verifiedRemote, remoteOnly);
    assert.notEqual(verifiedRemote, localOnly);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('Operations owns faithful incorporation and conditional source preservation', async () => {
  const operations = await readFile('.openspec-kit/standards/operations-and-handoffs.md', 'utf8');
  const delta = await readFile(
    'openspec/changes/require-external-advisory-preservation-decision/specs/governed-work/spec.md',
    'utf8',
  );
  const packetSource = await readFile(
    'roadmaps/deterministic-governance-action-packets/references/2026-09-06-cli-experiment-preparation-external-advisory.md',
    'utf8',
  );

  assert.match(operations, /preserve[\s\S]*material conclusions[\s\S]*credible alternatives/);
  assert.match(operations, /normal\s+records are sufficient[\s\S]*no separate packet needs to be retained/);
  assert.match(operations, /complete curated External Governed Work Packet[\s\S]*noncanonical source/);
  assert.match(operations, /Put every current constraint in its normal canonical owner/);
  assert.match(operations, /Record one of these two\s+results[\s\S]*include the packet locator in a retention result/);
  assert.match(operations, /remains incomplete[\s\S]*must not report durable incorporation complete until[\s\S]*result is recorded/);
  assert.doesNotMatch(operations, /fidelity score[\s\S]*SHALL calculate/i);

  assert.match(delta, /normal owning records are sufficient[\s\S]*without creating a redundant permanent packet/);
  assert.match(delta, /retains the complete packet[\s\S]*records that preservation result and locator/);
  assert.match(delta, /Scenario: Preservation decision is absent[\s\S]*workflow remains incomplete until it records either/);

  assert.match(packetSource, /noncanonical and advisory/);
  assert.match(packetSource, /Original inspected repository checkpoint/);
  assert.match(packetSource, /current roadmap owns strategy/);
  for (const name of eligible) {
    const skill = await readFile(`.agents/skills/${name}/SKILL.md`, 'utf8');
    assert.doesNotMatch(skill, /normal records are sufficient/);
    assert.match(skill, /source-preservation result required by\s+Operations/);
    assert.match(skill, /Without that\s+result,/);
    assert.match(skill, /remains\s+incomplete/);
    assert.doesNotMatch(skill, /substantial original reasoning would otherwise be expensive to reconstruct/);
  }
});
