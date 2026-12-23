import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {resolveProfiles, resolveModels, modelsList} from '../../govkit/bin/lib/models.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {KIT as kitRoot, kitRoot as kitDir, TEST_HOST_CONFIG, inRepo, git, ctx, seed, approveIntent, rateStartingItems} from './fixtures.mjs';
import {fake, cleanup} from './hand-shared.mjs';

const HOST_FIXTURE = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');
const writeHostFixture = (xdg, content = HOST_FIXTURE) => {
  mkdirSync(join(xdg, 'govkit'), {recursive: true});
  const file = join(xdg, 'govkit', 'model-roles.yaml');
  writeFileSync(file, content);
  return file;
};

after(cleanup);
const CLI = kitRoot;

test('hand forwards configured provider (including --unit planning --brief) and names provider and model in no-such-model refusals', () => inRepo(repo => {
  seed(repo);
  approveIntent(repo, {name: 'p0', items: {alpha: {}}});

  // Start planning for p1 and rate the starting item
  start(ctx(repo), {action: 'planning', name: 'p1'});
  rateStartingItems(ctx(repo), 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);

  // Fake Paseo where antigravity offers gemini-4-neon, not claude-bridge/claude-opus-5-5
  const {l, calls} = fake({
    'provider models antigravity': {out: [{id: 'gemini-4-neon'}]},
    'provider models pi': {out: [{id: 'claude-bridge/claude-opus-5-5'}]},
  });
  const c = {...ctx(repo), launcher: l};

  // Overriding only provider to antigravity in govkit.yaml leaves pi's model -> no-such-model names both provider and source
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\ntiers:\n  low:\n    planner:\n      provider: antigravity\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'override planner provider');
  const brief = join(repo, '.git', 'brief.md'); writeFileSync(brief, 'Carry on planning p1.');
  assert.throws(() => hand(c, {name: 'p1', unit: 'planning', brief}), /does not offer the model claude-bridge\/claude-opus-5-5 on provider antigravity.*from .*model-roles\.yaml \(provider from govkit\.yaml/s);

  // Setting both provider: antigravity and model: gemini-4-neon in govkit.yaml starts the planner with --provider antigravity
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\ntiers:\n  low:\n    planner:\n      provider: antigravity\n      model: gemini-4-neon\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'override planner provider and model');
  const rOk = hand(c, {name: 'p1', unit: 'planning', brief});
  assert.match(rOk.output, /handed planning on: planning-/);
  const runCall = calls().find(x => x[0] === 'run');
  assert.ok(runCall, 'paseo run was called');
  assert.equal(runCall[runCall.indexOf('--provider') + 1], 'antigravity');
  assert.equal(runCall[runCall.indexOf('--model') + 1], 'gemini-4-neon');
}));

const matrix = `providers:
  alpha:
    provider: bridge
    workers:
      executor:
        model: matrix-model
        thinking: medium
      strong-executor:
        model: strong-model
        thinking: high
active_providers:
  workers: alpha
`;

test('host and project matrix layers respect direct overrides and list selections', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-matrix-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    const hostYaml = HOST_FIXTURE
      .replace('active_providers:', `  alpha:\n    provider: bridge\n    workers:\n      executor:\n        model: matrix-model\n        thinking: medium\n      strong-executor:\n        model: strong-model\n        thinking: high\nactive_providers:`)
      .replace('  workers: kit', '  workers: alpha')
      + 'workers:\n  executor:\n    thinking: low\n';
    writeFileSync(join(xdg, 'govkit', 'model-roles.yaml'), hostYaml);
    let p = resolveProfiles({kitRoot: kitDir, repo, env});
    assert.deepEqual([p.executor.provider, p.executor.model, p.executor.thinking], ['bridge', 'matrix-model', 'low']);
    assert.match(modelsList({...ctx(repo, env), env}).output, /Active providers \(host\):.*workers: alpha/);
    writeFileSync(join(repo, 'govkit.yaml'), matrix.replace('matrix-model', 'project-model') + 'workers:\n  executor:\n    thinking: high\n');
    git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'project matrix');
    p = resolveProfiles({kitRoot: kitDir, repo, env});
    assert.deepEqual([p.executor.model, p.executor.thinking, p.executor.modelLevel], ['project-model', 'high', 'project']);
    assert.match(modelsList({...ctx(repo, env), env}).output, /Active providers \(project\): workers: alpha/);
  } finally { rmSync(xdg, {recursive: true, force: true}); }
}));

test('CLI govkit models provider switches one target and refuses an invalid one without editing', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-cli-provider-'));
  try {
    const hostPath = writeHostFixture(xdg, HOST_FIXTURE.replace('  planners: kit\n', ''));
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    const r1 = spawnSync(process.execPath, [CLI, 'models', 'provider', 'planners', 'kit'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(r1.status, 0, r1.stderr);
    assert.match(r1.stdout, /active providers:.*planners: kit/);
    const before = readFileSync(hostPath, 'utf8');
    assert.match(before, /^  planners: "kit"$/m, 'the choice is written');
    const bad = spawnSync(process.execPath, [CLI, 'models', 'provider', 'planners', 'nope'], {cwd: repo, encoding: 'utf8', env});
    assert.notEqual(bad.status, 0);
    assert.equal(readFileSync(hostPath, 'utf8'), before);
    const list = spawnSync(process.execPath, [CLI, 'models'], {cwd: repo, encoding: 'utf8', env});
    assert.ok(list.stdout.includes(`Host file: ${hostPath}`), list.stdout + list.stderr);
  } finally {
    rmSync(xdg, {recursive: true, force: true});
  }
}));

const deliveryBase = HOST_FIXTURE
  .replace('active_providers:\n  planners: kit\n  reviewers: kit\n  delivery-reviewers: kit\n  workers: kit\n', '')
  .replace('roles:\n  live-check:\n    default:\n      provider: pi\n      model: openrouter/~deepseek/deepseek-flash-latest\n      thinking: low\n', '');
const deliveryProviders = (extra = '') => `${deliveryBase}  revhost:
    provider: rev-host
    tiers:
      low:
        reviewer:
          model: rh-low
          thinking: low
      medium:
        reviewer:
          model: rh-med
          thinking: medium
      high:
        reviewer:
          model: rh-high
          thinking: high
  revproj:
    provider: rev-proj
    tiers:
      low:
        reviewer:
          model: rp-low
          thinking: low
      medium:
        reviewer:
          model: rp-med
          thinking: medium
      high:
        reviewer:
          model: rp-high
          thinking: high
active_providers:
  planners: kit
  reviewers: kit
  workers: kit
${extra}roles:
  live-check:
    default:
      provider: pi
      model: openrouter/~deepseek/deepseek-flash-latest
      thinking: low
`;

test('delivery-reviewers resolves delivery-reviewer independently, project overrides host', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-delivery-prov-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const hostPath = join(xdg, 'govkit', 'model-roles.yaml');
    const env = {...process.env, XDG_CONFIG_HOME: xdg};

    // Unset: delivery-reviewer uses the resolved <tier>.reviewer slot (same as plan-reviewer)
    writeFileSync(hostPath, deliveryProviders());
    const unset = resolveModels({kitRoot: kitDir, repo, env, ratings: {risk: 'low', openness: 'high', reach: 'low'}});
    assert.deepEqual(
      [unset['delivery-reviewer'].provider, unset['delivery-reviewer'].model, unset['delivery-reviewer'].thinking],
      [unset['plan-reviewer'].provider, unset['plan-reviewer'].model, unset['plan-reviewer'].thinking],
    );

    // Host delivery-reviewers set: delivery-reviewer follows host provider; plan-reviewer and resolveProfiles stay untouched
    writeFileSync(hostPath, deliveryProviders('  delivery-reviewers: revhost\n'));
    const hostRes = resolveModels({kitRoot: kitDir, repo, env, ratings: {risk: 'low', openness: 'high', reach: 'low'}});
    assert.deepEqual(
      [hostRes['delivery-reviewer'].provider, hostRes['delivery-reviewer'].model, hostRes['delivery-reviewer'].thinking, hostRes['delivery-reviewer'].providerLevel],
      ['rev-host', 'rh-high', 'high', 'host'],
    );
    assert.equal(hostRes['plan-reviewer'].model, unset['plan-reviewer'].model);
    assert.equal(resolveProfiles({kitRoot: kitDir, repo, env})['high.reviewer'].model, unset['plan-reviewer'].model);

    // Project overrides host
    const projYaml = deliveryProviders('  delivery-reviewers: revproj\n').replace(/^version: 1\n/, '').split('roles:')[0];
    writeFileSync(join(repo, 'govkit.yaml'), projYaml);
    git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'project delivery-reviewers');
    const projRes = resolveModels({kitRoot: kitDir, repo, env, ratings: {risk: 'low', openness: 'middle', reach: 'low'}});
    assert.deepEqual(
      [projRes['delivery-reviewer'].provider, projRes['delivery-reviewer'].model, projRes['delivery-reviewer'].thinking, projRes['delivery-reviewer'].providerLevel],
      ['rev-proj', 'rp-med', 'medium', 'project'],
    );
    assert.match(modelsList({...ctx(repo, env), env}).output, /Active providers \(project\):.*delivery-reviewers: revproj/);
    assert.match(modelsList({...ctx(repo, env), env}).output, /- delivery-reviewer: rev-proj \(project\) · rp-low \(project\) · low \(project\)/);
  } finally {
    rmSync(xdg, {recursive: true, force: true});
  }
}));

test('project override records govkit.yaml as source for overridden fields only', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-proj-override-'));
  try {
    const hostPath = writeHostFixture(xdg);
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    writeFileSync(join(repo, 'govkit.yaml'), 'workers:\n  strong-executor:\n    model: project-exec\n');
    git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'override strong-executor model');
    const roles = resolveModels({kitRoot: kitDir, repo, env});
    assert.equal(roles.worker.model, 'project-exec');
    assert.equal(roles.worker.modelLevel, 'project');
    assert.match(roles.worker.modelSource, /^govkit\.yaml \(at /);
    assert.equal(roles.worker.providerLevel, 'host');
    assert.equal(roles.worker.providerSource, hostPath);
    assert.equal(roles.worker.thinkingLevel, 'host');
    assert.equal(roles.worker.thinkingSource, hostPath);
    const out = modelsList({...ctx(repo, env), env}).output;
    assert.match(out, /- worker: pi \(host\) · project-exec \(project\) · medium \(host\) \[from .*model-roles\.yaml, govkit\.yaml \(at /);
  } finally { rmSync(xdg, {recursive: true, force: true}); }
}));
