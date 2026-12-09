import test, {after} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {writeFileSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
import {sessionOf} from '../../govkit/bin/lib/inputs.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {hand} from '../../govkit/bin/lib/hand.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {KIT as kitRoot, inRepo, git, ctx, seed, firstLook, itemBody, writeItem, fill, intentDir, route} from './fixtures.mjs';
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

test('config.mjs accepts provider in models and profiles, alone or with model/thinking, and rejects empty provider', () => {
  const c = parseConfig('profiles:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\nmodels:\n  worker:\n    provider: antigravity\n');
  assert.deepEqual(c.profiles.executor, {provider: 'antigravity', model: 'gemini-4-neon'});
  assert.deepEqual(c.models.worker, {provider: 'antigravity'});
  assert.throws(() => parseConfig('profiles:\n  executor:\n    provider: ""\n'), /profiles\.executor\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    provider: "   "\n'), /models\.worker\.provider is not a non-empty string/);
  assert.throws(() => parseConfig('models:\n  worker:\n    colour: blue\n'), /a role has provider, model, thinking/);
});

test('CLI accepts --provider on models set and hand, and lists --provider in help', () => inRepo(repo => {
  const help = execFileSync(process.execPath, [CLI, 'help', 'models'], {encoding: 'utf8'});
  assert.match(help, /--provider <name>/);
  const handHelp = execFileSync(process.execPath, [CLI, 'help', 'hand'], {encoding: 'utf8'});
  assert.match(handHelp, /--provider <name>/);
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const set = spawnSync(process.execPath, [CLI, 'models', 'set', 'p1', 'worker', '--provider', 'antigravity', '--model', 'gemini-4-neon', '--owner', 'use agy'], {cwd: repo, encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
  assert.equal(set.status, 0, set.stderr);
  assert.match(set.stdout, /provider antigravity, model gemini-4-neon/);
  const list = spawnSync(process.execPath, [CLI, 'models', 'p1'], {cwd: repo, encoding: 'utf8', env: {...process.env, GOVKIT_LAUNCHER: 'none'}});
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
  firstLook(ctx(repo), 'p0', ['risk', 'low', 'openness', 'low', 'reach', 'low']);
  route(ctx(repo), {action: 'planning', name: 'p0', route: 'intent approved', check: true});
  route(ctx(repo), {action: 'planning', name: 'p0', route: 'intent approved', owner: 'yes'});

  // Start planning for p1 and give first look
  start(ctx(repo), {action: 'planning', name: 'p1'});
  firstLook(ctx(repo), 'p1', ['risk', 'low', 'openness', 'low', 'reach', 'low']);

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
  writeFileSync(join(repo, 'govkit.yaml'), 'publication: manual\nprofiles:\n  normal-planner:\n    provider: antigravity\n    model: gemini-4-neon\n    thinking: medium\n');
  git(repo, 'add', 'govkit.yaml'); git(repo, 'commit', '-q', '-m', 'configure antigravity planner');
  start(ctx(repo), {action: 'planning', name: 'p1'});
  const dir = intentDir(repo);
  draft(ctx(repo), {name: 'p1', kind: 'item', id: 'alpha'});
  writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  firstLook(ctx(repo), 'p1', ['risk', 'middle', 'openness', 'low', 'reach', 'low']);
  const out = route({...ctx(repo), launcher: fake({}).l}, {action: 'planning', name: 'p1', route: 'intent approved', check: true}).output;
  assert.match(out, /Planner: when you say yes, it starts on the normal-planner \(antigravity · gemini-4-neon · medium\), picked by/);
}));
