// Pure in-memory provider configuration and session ID tests.
import test from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {sessionOf} from '../../govkit/bin/lib/inputs.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {resolveProfiles, resolveModels, modelsList, modelsProvider} from '../../govkit/bin/lib/models.mjs';
import {kitRoot as kitDir, TEST_HOST_CONFIG} from './fixtures.mjs';
import {kitRoles} from '../../govkit/bin/lib/models.mjs';
import {SLOTS} from '../../govkit/bin/lib/profiles.mjs';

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

test('sessionOf recognizes Antigravity and Paseo session IDs while keeping GOVKIT_SESSION and PI_SESSION_ID precedence', () => {
  assert.equal(sessionOf({GOVKIT_SESSION: 'g1', PI_SESSION_ID: 'p1', ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'g1');
  assert.equal(sessionOf({PI_SESSION_ID: 'p1', ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'p1');
  assert.equal(sessionOf({ANTIGRAVITY_CONVERSATION_ID: 'a1', PASEO_AGENT_ID: 'pa1'}), 'a1');
  assert.equal(sessionOf({PASEO_AGENT_ID: 'pa1'}), 'pa1');
  assert.equal(sessionOf({}), 'unknown');
});

test('config.mjs accepts provider in models, tiers, and workers, and rejects an empty provider or an unknown model key', () => {
  const c = parseConfig('workers:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\nmodels:\n  worker:\n    provider: antigravity\n');
  assert.deepEqual(c.slots.executor, {provider: 'antigravity', model: 'gemini-4-neon'});
  assert.deepEqual(c.models.worker, {provider: 'antigravity'});
  assert.throws(() => parseConfig('workers:\n  executor:\n    provider: ""\n'), /workers\.executor\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    provider: "   "\n'), /models\.worker\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    colour: blue\n'), /a role has provider, model, thinking/);
});

test('a project\'s provider matrix yields its active selections and slots', () => {
  const c = parseConfig(matrix);
  assert.equal(c.activeProviders.workers, 'alpha');
  assert.equal(c.matrixSlots.executor.provider, 'bridge');
});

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
    for (const target of ['bogus', 'delivery-reviewers']) assert.throws(() => modelsProvider(c, {target, provider: 'alpha'}), `${target}: an unknown target, or a provider without the slot`);
    assert.equal(readFileSync(file, 'utf8'), before);
    writeFileSync(file, matrix + 'roles:\n'); before = readFileSync(file, 'utf8');
    assert.throws(() => modelsProvider(c, {target: 'workers', provider: 'default'}));
    assert.equal(readFileSync(file, 'utf8'), before);
  } finally { rmSync(xdg, {recursive: true, force: true}); }
});

test('missing or unset host file refuses with starter wording and modelsList prints the refusal line instead of throwing', t => {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-missing-host-'));
  t.after(() => rmSync(xdg, {recursive: true, force: true}));
  const envUnset = {};
  assert.throws(() => resolveModels({kitRoot: kitDir, repo: null, env: envUnset}), /no host model settings: create .*starter-model-roles\.yaml/);
  assert.match(modelsList({kitRoot: kitDir, repo: null, env: envUnset}).output, /^no host model settings: create /);
  const envMissing = {XDG_CONFIG_HOME: xdg};
  const expectedPath = join(xdg, 'govkit', 'model-roles.yaml');
  assert.throws(() => resolveModels({kitRoot: kitDir, repo: null, env: envMissing}), new RegExp(`no host model settings: create ${expectedPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  assert.ok(modelsList({kitRoot: kitDir, repo: null, env: envMissing}).output.startsWith(`no host model settings: create ${expectedPath}`));
});

const HOST_FIXTURE = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');
// A host folder holding `text` as the host file, removed when the test ends.
function hostFolder(t, text) {
  const xdg = mkdtempSync(join(tmpdir(), 'govkit-host-'));
  t.after(() => rmSync(xdg, {recursive: true, force: true}));
  const path = join(xdg, 'govkit', 'model-roles.yaml');
  mkdirSync(join(xdg, 'govkit'), {recursive: true});
  const write = next => writeFileSync(path, next);
  write(text);
  return {path, write, env: {XDG_CONFIG_HOME: xdg}};
}
const literal = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test('models names the host file, and every role and slot with that file as its source', () => {
  const env = {XDG_CONFIG_HOME: TEST_HOST_CONFIG}, path = join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml');
  const out = modelsList({kitRoot: kitDir, repo: null, env}).output;
  assert.ok(out.includes(`Host file: ${path}`), out);
  for (const name of [...Object.keys(kitRoles(kitDir)), ...SLOTS]) assert.match(out, new RegExp(`^- ${literal(name)}: .*\\[from .*${literal(path)}`, 'm'), name);
});

test('a missing slot refuses with the keys to add in block form', t => {
  const host = hostFolder(t, HOST_FIXTURE.replace('  workers: kit\n', ''));
  const resolve = () => resolveModels({kitRoot: kitDir, repo: null, env: host.env});
  assert.throws(resolve, new RegExp(`${literal(host.path)} names no model for strong-executor: add providers\\.<provider>\\.workers\\.strong-executor\\.model and \\.thinking, one key to a line, or select a provider for strong-executor under active_providers`));
  host.write(HOST_FIXTURE.replace('  planners: kit\n', ''));
  assert.throws(resolve, /names no model for low\.planner: add providers\.<provider>\.tiers\.low\.planner\.model and \.thinking, one key to a line, or select a provider for it under active_providers/);
  host.write(HOST_FIXTURE.split('roles:')[0]);
  const noLive = /names no model for live-check: add roles\.live-check\.default\.provider, \.model and \.thinking/;
  assert.throws(resolve, noLive);
  assert.match(modelsList({kitRoot: kitDir, repo: null, env: host.env}).output, noLive);
});

test('models prints a refusal line, not undefined, for a slot nothing resolves', t => {
  const host = hostFolder(t, HOST_FIXTURE.replace('  workers: kit\n', '  strong-executor: kit\n'));
  const out = modelsList({kitRoot: kitDir, repo: null, env: host.env}).output;
  assert.doesNotMatch(out, /undefined/);
  assert.ok(out.includes(`- executor: ${host.path} names no model for executor: add providers.<provider>.workers.executor.model and .thinking, one key to a line, or select a provider for executor under active_providers`), out);
});

test('a delivery-reviewers selection lacking a tier reviewer is refused', () => {
  const tier = name => `      ${name}:\n        reviewer:\n          model: m\n          thinking: low\n`;
  const yaml = `providers:\n  partial:\n    provider: p\n    tiers:\n${tier('low')}${tier('medium')}active_providers:\n  delivery-reviewers: partial\n`;
  assert.throws(() => parseConfig(yaml), /active_providers\.delivery-reviewers selects partial, missing slot high\.reviewer/);
});
