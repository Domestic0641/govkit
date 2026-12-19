import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {execFileSync, spawnSync} from 'node:child_process';
import {sessionOf} from '../../govkit/bin/lib/inputs.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {resolveProfiles, resolveModels, modelsList, modelsUse, modelsProvider} from '../../govkit/bin/lib/models.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {KIT as kitRoot, kitRoot as kitDir, inRepo, git, ctx, seed, rateStartingItems, itemBody, writeItem, fill, intentDir, route} from './fixtures.mjs';
import {fake, cleanup} from './hand-shared.mjs';

after(cleanup);
const CLI = kitRoot;

test('sessionOf recognizes Antigravity and Paseo session IDs while keeping GOVKIT_SESSION and PI_SESSION_ID precedence', () => {
  assert.equal(sessionOf({GOVKIT_SESSION: 'g1', PI_SESSION_ID: 'p1', ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'g1');
  assert.equal(sessionOf({PI_SESSION_ID: 'p1', ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'p1');
  assert.equal(sessionOf({ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'a1');
  assert.equal(sessionOf({PASEO_AGENT_ID: 'pa1'}), 'pa1');
  assert.equal(sessionOf({}), 'unknown');
});

test('config.mjs accepts provider in models, tiers, and workers, rejects empty provider, and rejects legacy profiles and intake', () => {
  const c = parseConfig('workers:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\nmodels:\n  worker:\n    provider: antigravity\n');
  assert.deepEqual(c.slots.executor, {provider: 'antigravity', model: 'gemini-4-neon'});
  assert.deepEqual(c.models.worker, {provider: 'antigravity'});
  assert.throws(() => parseConfig('workers:\n  executor:\n    provider: ""\n'), /workers\.executor\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    provider: "   "\n'), /models\.worker\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    colour: blue\n'), /a role has provider, model, thinking/);
  assert.throws(() => parseConfig('profiles:\n  executor:\n    model: m\n'), /legacy "profiles" key is no longer supported/);
  assert.throws(() => parseConfig('intake: strong-planner\n'), /legacy "intake" key is no longer supported/);
});

test('CLI accepts --provider on models set and hand, and lists --provider in help', () => inRepo(repo => {
  const help = execFileSync(process.execPath, [CLI, 'help', 'models'], {encoding: 'utf8'});
  assert.match(help, /--provider <name>/);
  const handHelp = execFileSync(process.execPath, [CLI, 'help', 'hand'], {encoding: 'utf8'});
  assert.match(handHelp, /--provider <name>/);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const env = {...process.env, GOVKIT_LAUNCHER: 'none', XDG_CONFIG_HOME: join(repo, '.empty-xdg')};
  const set = spawnSync(process.execPath, [CLI, 'models', 'set', 'p1', 'worker', '--provider', 'antigravity', '--model', 'gemini-4-neon', '--owner', 'use agy'], {cwd: repo, encoding: 'utf8', env});
  assert.equal(set.status, 0, set.stderr);
  assert.match(set.stdout, /provider antigravity, model gemini-4-neon/);
  const list = spawnSync(process.execPath, [CLI, 'models', 'p1'], {cwd: repo, encoding: 'utf8', env});
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /- worker: antigravity \(change\) · gemini-4-neon \(change\)/);
}));

test('hand forwards --provider (including --unit planning --items) and names provider and model in no-such-model refusals', () => inRepo(repo => {
  seed(repo);
  // Commit a wanted item `alpha` so hand --unit planning --items alpha can start its planner
  start(ctx(repo), {action: 'planning', name: 'p0'});
  const dir0 = intentDir(repo, 'p0');
  draft(ctx(repo), {name: 'p0', kind: 'item', id: 'alpha'});
  writeItem(join(dir0, 'item.alpha.md'), itemBody());
  fill(join(dir0, 'governance-ledger.approval.md'));
  rateStartingItems(ctx(repo), 'p0', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  route(ctx(repo), {action: 'planning', name: 'p0', route: 'intent approved', check: true});
  route(ctx(repo), {action: 'planning', name: 'p0', route: 'intent approved', owner: 'yes'});

  // Start planning for p1 and rate the starting item
  start(ctx(repo), {action: 'planning', name: 'p1'});
  rateStartingItems(ctx(repo), 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);

  // Fake Paseo where antigravity offers gemini-4-neon, not claude-bridge/claude-opus-5-5
  const {l, calls} = fake({
    'provider models antigravity': {out: [{id: 'gemini-4-neon'}]},
    'provider models pi': {out: [{id: 'claude-bridge/claude-opus-5-5'}]},
  });
  const c = {...ctx(repo), launcher: l};

  // Overriding only provider to antigravity leaves pi's model -> no-such-model names both provider and providerLevel
  const rFail = hand(c, {name: 'p1', unit: 'planning', items: 'alpha', provider: 'antigravity'});
  assert.match(rFail.output, /does not offer the model claude-bridge\/claude-opus-5-5 on provider antigravity.*provider at the hand-over level/);

  // Passing both provider: antigravity and model: gemini-4-neon starts the planner with --provider antigravity
  const rOk = hand(c, {name: 'p1', unit: 'planning', items: 'alpha', provider: 'antigravity', model: 'gemini-4-neon'});
  assert.match(rOk.output, /planner: planning · p1/);
  const runCall = calls().find(x => x[0] === 'run');
  assert.ok(runCall, 'paseo run was called');
  assert.equal(runCall[runCall.indexOf('--provider') + 1], 'antigravity');
  assert.equal(runCall[runCall.indexOf('--model') + 1], 'gemini-4-neon');
}));

test('action.mjs plannerLine names configured non-default provider alongside model and effort', () => inRepo(repo => {
  seed(repo);
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\ntiers:\n  low:\n    planner:\n      provider: antigravity\n      model: gemini-4-neon\n      thinking: medium\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'configure antigravity planner');
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  rateStartingItems(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
  const out = route({...ctx(repo), launcher: fake({}).l}, {action: 'planning', name: 'p1', route: 'intent approved', check: true}).output;
  assert.match(out, /Planner: when you say yes, it starts on the low tier's low\.planner \(antigravity · gemini-4-neon · medium\), picked by/);
}));

test('profile_sets and active_set work in config.mjs, host settings, modelsList, and govkit models use (including mixed providers)', () => inRepo(repo => {
  // Project config parsing & validation
  const cfg = parseConfig('profile_sets:\n  hybrid:\n    tiers:\n      high:\n        planner:\n          provider: antigravity\n          model: gemini-4-neon\n          thinking: medium\n    workers:\n      executor:\n        provider: pi\n        model: deepseek/deepseek-flash\n        thinking: low\nactive_set: hybrid\n');
  assert.equal(cfg.activeSet, 'hybrid');
  assert.equal(cfg.profileSets.hybrid.executor.provider, 'pi');
  assert.equal(cfg.profileSets.hybrid['high.planner'].provider, 'antigravity');
  assert.throws(() => parseConfig('active_set: missing\n'), /active_set is "missing", which is not in profile_sets/);
  assert.throws(() => parseConfig('profile_sets:\n  default:\n    workers:\n      executor:\n        model: m\n'), /profile_sets\.default is reserved/);

  // Host file with two sets (including a mixed-provider set) + top-level tiers/workers layering
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-sets-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const hostPath = join(xdg, 'govkit', 'model-roles.yaml');
    writeFileSync(hostPath, [
      'version: 1',
      'active_set: hybrid',
      'profile_sets:',
      '  hybrid:',
      '    tiers:',
      '      high:',
      '        planner:',
      '          provider: antigravity',
      '          model: gemini-4-neon',
      '          thinking: medium',
      '    workers:',
      '      executor:',
      '        provider: pi',
      '        model: deepseek/deepseek-flash',
      '        thinking: low',
      '      strong-executor:',
      '        provider: antigravity',
      '        model: gemini-4-hydrogen',
      '        thinking: medium',
      '  antigravity:',
      '    workers:',
      '      executor:',
      '        provider: antigravity',
      '        model: gemini-4-hydrogen',
      '        thinking: low',
      'tiers:',
      '  high:',
      '    planner:',
      '      thinking: high',
      '',
    ].join('\n'));
    const env = {...process.env, XDG_CONFIG_HOME: xdg, GOVKIT_LAUNCHER: 'none'};

    // Active set applies, and top-level tiers/workers layer on top
    const P = resolveProfiles({kitRoot: kitDir, repo, env});
    assert.deepEqual([P.executor.provider, P.executor.model], ['pi', 'deepseek/deepseek-flash']);
    assert.deepEqual([P['strong-executor'].provider, P['strong-executor'].model], ['antigravity', 'gemini-4-hydrogen']);
    assert.deepEqual([P['high.planner'].provider, P['high.planner'].model, P['high.planner'].thinking], ['antigravity', 'gemini-4-neon', 'high']);

    // modelsList prints the active profile set and all three difficulty pairs plus both worker profiles
    const listed = modelsList({...ctx(repo, env), env}).output;
    assert.match(listed, /Active profile set: hybrid \(host\)\./);
    for (const slot of ['low.planner', 'low.reviewer', 'medium.planner', 'medium.reviewer', 'high.planner', 'high.reviewer', 'executor', 'strong-executor']) {
      assert.match(listed, new RegExp(`^- ${slot.replace('.', '\\.')}: `, 'm'));
    }

    // govkit models use switches to antigravity via CLI
    const sw = spawnSync(process.execPath, [CLI, 'models', 'use', 'antigravity'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(sw.status, 0, sw.stderr);
    assert.match(sw.stdout, /active profile set: antigravity/);
    assert.equal(resolveProfiles({kitRoot: kitDir, repo, env}).executor.provider, 'antigravity');

    // Unknown set name is refused without modifying the file
    const before = readFileSync(hostPath, 'utf8');
    const bad = spawnSync(process.execPath, [CLI, 'models', 'use', 'nope'], {cwd: repo, encoding: 'utf8', env});
    assert.notEqual(bad.status, 0);
    assert.match(bad.stderr, /no-such-set/);
    assert.equal(readFileSync(hostPath, 'utf8'), before);

    // govkit models use default clears active_set
    const clr = spawnSync(process.execPath, [CLI, 'models', 'use', 'default'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(clr.status, 0, clr.stderr);
    assert.match(clr.stdout, /active profile set cleared/);
    assert.equal(resolveModels({kitRoot: kitDir, repo, env}).worker.provider, 'pi');
  } finally {
    rmSync(xdg, {recursive: true, force: true});
  }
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

test('provider matrix validates selections and required rows', () => {
  const c = parseConfig(matrix);
  assert.equal(c.activeProviders.workers, 'alpha');
  assert.equal(c.matrixSlots.executor.provider, 'bridge');
  assert.throws(() => parseConfig(matrix.replace('workers: alpha', 'workers: missing')), /undefined provider/);
  assert.throws(() => parseConfig(matrix.replace('      strong-executor:\n        model: strong-model\n        thinking: high\n', '')), /missing slot/);
  assert.throws(() => parseConfig(matrix.replace('thinking: medium', 'wrong: medium')), /not a setting|requires thinking/);
});

test('host and project matrix layers respect sets and direct overrides and list selections', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-matrix-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    writeFileSync(join(xdg, 'govkit', 'model-roles.yaml'), matrix + 'profile_sets:\n  chosen:\n    workers:\n      executor:\n        model: set-model\nactive_set: chosen\nworkers:\n  executor:\n    thinking: low\n');
    let p = resolveProfiles({kitRoot: kitDir, repo, env});
    assert.deepEqual([p.executor.provider, p.executor.model, p.executor.thinking], ['bridge', 'matrix-model', 'low']);
    assert.match(modelsList({...ctx(repo, env), env}).output, /Active providers \(host\): workers: alpha/);
    writeFileSync(join(repo, 'govkit.yaml'), matrix.replace('matrix-model', 'project-model') + 'workers:\n  executor:\n    thinking: high\n');
    git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'project matrix');
    p = resolveProfiles({kitRoot: kitDir, repo, env});
    assert.deepEqual([p.executor.model, p.executor.thinking, p.executor.modelLevel], ['project-model', 'high', 'project']);
    assert.match(modelsList({...ctx(repo, env), env}).output, /Active providers \(project\): workers: alpha/);
  } finally { rmSync(xdg, {recursive: true, force: true}); }
}));

test('provider switch round trips and preserves the host file on invalid candidates', () => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-switch-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const file = join(xdg, 'govkit', 'model-roles.yaml'), env = {...process.env, XDG_CONFIG_HOME: xdg}, c = {kitRoot: kitDir, env};
    writeFileSync(file, matrix);
    modelsProvider(c, {target: 'workers', provider: 'default'});
    modelsProvider(c, {target: 'workers', provider: 'alpha'});
    assert.equal(resolveProfiles({kitRoot: kitDir, env}).executor.model, 'matrix-model');
    let before = readFileSync(file, 'utf8');
    assert.throws(() => modelsProvider(c, {target: 'workers', provider: 'missing'}));
    assert.equal(readFileSync(file, 'utf8'), before);
    writeFileSync(file, matrix + 'roles:\n'); before = readFileSync(file, 'utf8');
    assert.throws(() => modelsProvider(c, {target: 'workers', provider: 'default'}));
    assert.equal(readFileSync(file, 'utf8'), before);
  } finally { rmSync(xdg, {recursive: true, force: true}); }
});

test('CLI govkit models provider switches groups and profiles, clears selections, and refuses invalid input without editing', () => inRepo(repo => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-cli-provider-'));
  try {
    mkdirSync(join(xdg, 'govkit'), {recursive: true});
    const hostPath = join(xdg, 'govkit', 'model-roles.yaml');
    const env = {...process.env, XDG_CONFIG_HOME: xdg};
    writeFileSync(hostPath, `providers:
  alpha:
    provider: bridge
    tiers:
      low:
        planner:
          model: alpha-low-plan
          thinking: low
        reviewer:
          model: alpha-low-rev
          thinking: low
      medium:
        planner:
          model: alpha-med-plan
          thinking: medium
        reviewer:
          model: alpha-med-rev
          thinking: medium
      high:
        planner:
          model: alpha-high-plan
          thinking: high
        reviewer:
          model: alpha-high-rev
          thinking: high
    workers:
      executor:
        model: alpha-exec
        thinking: medium
      strong-executor:
        model: alpha-strong
        thinking: high
  beta:
    tiers:
      high:
        reviewer:
          model: beta-high-rev
          thinking: high
`);
    // Switch group (planners) and override individual profile (high.reviewer)
    const r1 = spawnSync(process.execPath, [CLI, 'models', 'provider', 'planners', 'alpha'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(r1.status, 0, r1.stderr);
    assert.match(r1.stdout, /active providers: planners: alpha/);
    const r2 = spawnSync(process.execPath, [CLI, 'models', 'provider', 'high.reviewer', 'beta'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(r2.status, 0, r2.stderr);
    assert.match(r2.stdout, /active providers: planners: alpha, high\.reviewer: beta/);

    // govkit models displays active providers and resolved slots immediately
    const list = spawnSync(process.execPath, [CLI, 'models'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(list.status, 0, list.stderr);
    assert.match(list.stdout, /planners: alpha/);
    assert.match(list.stdout, /high\.reviewer: beta/);
    assert.match(list.stdout, /high\.reviewer: beta \(host\) · beta-high-rev \(host\) · high \(host\)/);

    // Invalid provider, unknown target, and missing slot refuse without modifying host file
    const before = readFileSync(hostPath, 'utf8');
    for (const args of [
      ['models', 'provider', 'planners', 'nope'],
      ['models', 'provider', 'bogus', 'alpha'],
      ['models', 'provider', 'planners', 'beta'],
    ]) {
      const bad = spawnSync(process.execPath, [CLI, ...args], {cwd: repo, encoding: 'utf8', env});
      assert.notEqual(bad.status, 0);
      assert.equal(readFileSync(hostPath, 'utf8'), before);
    }

    // Clear one target, then clear all
    const clrOne = spawnSync(process.execPath, [CLI, 'models', 'provider', 'high.reviewer', 'default'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(clrOne.status, 0, clrOne.stderr);
    assert.match(clrOne.stdout, /active providers: planners: alpha/);
    assert.doesNotMatch(spawnSync(process.execPath, [CLI, 'models'], {cwd: repo, encoding: 'utf8', env}).stdout, /high\.reviewer: beta/);

    const clrAll = spawnSync(process.execPath, [CLI, 'models', 'provider', 'default'], {cwd: repo, encoding: 'utf8', env});
    assert.equal(clrAll.status, 0, clrAll.stderr);
    assert.match(clrAll.stdout, /active providers cleared in/);
    assert.doesNotMatch(spawnSync(process.execPath, [CLI, 'models'], {cwd: repo, encoding: 'utf8', env}).stdout, /Active providers/);
  } finally {
    rmSync(xdg, {recursive: true, force: true});
  }
}));
