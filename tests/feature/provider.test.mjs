import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {resolveProfiles, resolveModels, modelsList} from '../../govkit/bin/lib/models.mjs';
import {hand, handStandaloneResearch} from '../../govkit/bin/lib/hand.mjs';
import {start, advance} from '../../govkit/bin/lib/milestones.mjs';
import {KIT as kitRoot, kitRoot as kitDir, TEST_HOST_CONFIG, inRepo, git, ctx, seed, approveIntent, rateStartingItems, PLAN as FIXTURE_PLAN} from './fixtures.mjs';
import {buildOpenAndPlan, passPlanReview} from './flow.mjs';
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
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-hand-prov-'));
  try {
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    const c = {...ctx(repo, env), launcher: l, env};

    // Overriding only provider to antigravity in the host file leaves pi's model -> no-such-model names both provider and source
    writeHostFixture(xdg, HOST_FIXTURE + 'tiers:\n  low:\n    planner:\n      provider: antigravity\n');
    const brief = join(repo, '.git', 'brief.md'); writeFileSync(brief, 'Carry on planning p1.');
    assert.throws(() => hand(c, {name: 'p1', unit: 'planning', brief}), /does not offer the model claude-bridge\/claude-opus-5-5 on provider antigravity.*from .*model-roles\.yaml/s);

    // Setting both provider: antigravity and model: gemini-4-neon in the host file starts the planner with --provider antigravity
    writeHostFixture(xdg, HOST_FIXTURE + 'tiers:\n  low:\n    planner:\n      provider: antigravity\n      model: gemini-4-neon\n');
    const rOk = hand(c, {name: 'p1', unit: 'planning', brief});
    assert.match(rOk.output, /handed planning on: planning-/);
    const runCall = calls().find(x => x[0] === 'run');
    assert.ok(runCall, 'paseo run was called');
    assert.equal(runCall[runCall.indexOf('--provider') + 1], 'antigravity');
    assert.equal(runCall[runCall.indexOf('--model') + 1], 'gemini-4-neon');
  } finally { rmSync(xdg, {recursive: true, force: true}); }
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

test('host matrix layer respects direct overrides and ignores project govkit.yaml matrix', () => inRepo(repo => {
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
    assert.deepEqual([p.executor.model, p.executor.thinking, p.executor.modelLevel], ['matrix-model', 'low', 'host']);
    assert.doesNotMatch(modelsList({...ctx(repo, env), env}).output, /Active providers \(project\):/);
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

test('delivery-reviewers resolves delivery-reviewer independently on host and ignores project override', () => inRepo(repo => {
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

    // Project govkit.yaml delivery-reviewers is ignored
    const projYaml = deliveryProviders('  delivery-reviewers: revproj\n').replace(/^version: 1\n/, '').split('roles:')[0];
    writeFileSync(join(repo, 'govkit.yaml'), projYaml);
    git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'project delivery-reviewers');
    const projRes = resolveModels({kitRoot: kitDir, repo, env, ratings: {risk: 'low', openness: 'middle', reach: 'low'}});
    assert.deepEqual(
      [projRes['delivery-reviewer'].provider, projRes['delivery-reviewer'].model, projRes['delivery-reviewer'].thinking, projRes['delivery-reviewer'].providerLevel],
      ['rev-host', 'rh-med', 'medium', 'host'],
    );
    assert.doesNotMatch(modelsList({...ctx(repo, env), env}).output, /Active providers \(project\):/);
  } finally {
    rmSync(xdg, {recursive: true, force: true});
  }
}));

test('all three hand dispatch paths refuse malformed default govkit.yaml before launching', () => inRepo(repo => {
  seed(repo);
  const {l, calls} = fake();
  const wt = buildOpenAndPlan(repo, {plan: FIXTURE_PLAN().replace(/^Where: here.*$/m, 'Where: a worker')});
  passPlanReview(wt, 'p1');
  const approved = advance({...ctx(wt), launcher: l}, 'p1', {owner: 'yes, the plan'});
  const id = approved.output.match(/handed: (tasks-\S+)/)?.[1];
  const runsBefore = calls().filter(x => x[0] === 'run').length;

  // Break default branch govkit.yaml with an invalid active key after plan approval.
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: invalid\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'invalid settings');

  // 1. Direct task hand
  assert.throws(() => hand({...ctx(wt), launcher: l}, {name: 'p1', unit: 'tasks', tasks: '1'}), /bad-project-config/);
  // 2. Planning hand-on (settle the task hand first so worker-out does not mask bad-project-config)
  if (id) {
    const hf = join(wt, '.govkit', 'hand', id, 'hand.json');
    writeFileSync(hf, JSON.stringify({...JSON.parse(readFileSync(hf, 'utf8')), state: 'returned'}, null, 2));
  }
  const brief = join(repo, '.git', 'brief.md');
  writeFileSync(brief, 'Carry on planning p1.');
  assert.throws(() => hand({...ctx(wt), launcher: l}, {name: 'p1', unit: 'planning', brief}), /bad-project-config/);
  // 3. Standalone research hand
  assert.throws(() => handStandaloneResearch({...ctx(wt), launcher: l}, {questionRaw: 'entry: ?\nkind: question\n\n## Question\nCheck?\n'}), /bad-project-config/);

  assert.equal(calls().filter(x => x[0] === 'run').length, runsBefore, 'no new worker should be started');
}));

test('kept CLI paths: hand again replaces timer via CLI and measure --json returns parseable JSON', () => inRepo(repo => {
  seed(repo);
  const {l} = fake();
  const wt = buildOpenAndPlan(repo, {plan: FIXTURE_PLAN().replace(/^Where: here.*$/m, 'Where: a worker')});
  passPlanReview(wt, 'p1');
  const approved = advance({...ctx(wt), launcher: l}, 'p1', {owner: 'yes, the plan'});
  const id = approved.output.match(/handed: (tasks-\S+)/)?.[1];
  assert.ok(id, approved.output);

  const handFile = join(wt, '.govkit', 'hand', id, 'hand.json');
  const h = JSON.parse(readFileSync(handFile, 'utf8'));
  const session = h.session ?? 'sess-main';
  const beforeTime = '2020-01-01T00:00:00.000Z';
  writeFileSync(handFile, JSON.stringify({...h, session, wakeups: {ids: ['old-timer'], times: [beforeTime]}}, null, 2));

  const stubDir = mkdtempSync(join(tmpdir(), 'govkit-paseo-stub-'));
  try {
    const stub = join(stubDir, 'paseo'), logFile = join(stubDir, 'calls.jsonl');
    writeFileSync(stub, `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2);
fs.appendFileSync(${JSON.stringify(logFile)}, JSON.stringify(args) + '\\n');
if (args[0] === 'schedule' && args[1] === 'delete') { process.stdout.write('{"ok":true}\\n'); process.exit(0); }
if (args[0] === 'heartbeat' && args[1] === 'create') { process.stdout.write('{"id":"new-timer-1"}\\n'); process.exit(0); }
process.stdout.write('[]\\n');
`, {mode: 0o755});
    const env = {...process.env, XDG_CONFIG_HOME: TEST_HOST_CONFIG, GOVKIT_PASEO_CLI: stub, PASEO_AGENT_ID: session, GOVKIT_SESSION: session};
    const r = spawnSync(process.execPath, [CLI, 'hand', 'again', id, '--minutes', '15'], {cwd: wt, encoding: 'utf8', env});
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /in 15 minutes/);
    assert.match(r.stdout, /new-timer-1/);

    const logged = readFileSync(logFile, 'utf8').trim().split('\n').map(line => JSON.parse(line));
    const deletes = logged.filter(a => a[0] === 'schedule' && a[1] === 'delete');
    const creates = logged.filter(a => a[0] === 'heartbeat' && a[1] === 'create');
    assert.deepEqual(deletes.map(a => a[2]), ['old-timer']);
    assert.equal(creates.length, 1);

    const updated = JSON.parse(readFileSync(handFile, 'utf8'));
    assert.deepEqual(updated.wakeups.ids, ['new-timer-1']);
    assert.ok(Array.isArray(updated.wakeups.times) && updated.wakeups.times.length > 0);
    assert.notEqual(updated.wakeups.times[0], beforeTime);

    // Settle the hand record so `measure p1 --json` prints pure JSON without a running-worker status line.
    writeFileSync(handFile, JSON.stringify({...updated, state: 'returned'}, null, 2));
    const m = spawnSync(process.execPath, [CLI, 'measure', 'p1', '--json'], {cwd: wt, encoding: 'utf8', env});
    assert.equal(m.status, 0, m.stderr);
    const data = JSON.parse(m.stdout);
    assert.equal(typeof data, 'object');
  } finally {
    rmSync(stubDir, {recursive: true, force: true});
  }
}));
