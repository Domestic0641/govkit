// Model choices (models.mjs, models-core.mjs, profiles.mjs): difficulty tiers, worker slots, host and project precedence, refusals, `govkit models` and `planning.read_limit`.
// In-process calls on a scratch repository and a scratch host folder, both removed even on failure. No launcher is started.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, writeFileSync, mkdtempSync, mkdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SLOTS, pickTier, pickSlot} from '../../govkit/bin/lib/profiles.mjs';
import {PROVIDER_GROUPS, providersOf, activeProvidersOf, matrixSlotsOf, applyActiveProvider, formatActiveProviders} from '../../govkit/bin/lib/models-core.mjs';
import {parse, choice, slotsOf, placeSession, exceedsWorkerCeiling, exceptionCovers} from '../../govkit/bin/lib/models-core.mjs';
import {phaseOneRatingWords, standing, modelsList, modelsProvider, containedPlaceOf, hostFile} from '../../govkit/bin/lib/models.mjs';
import {parseConfig} from '../../govkit/bin/lib/config.mjs';
import {ctx, kitRoot, TEST_HOST_CONFIG} from './fixtures.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

test('all nine combinations of openness and reach pick the tier and role slots; unrated defaults to low', () => {
  const L = ['low', 'middle', 'high'], got = [];
  for (const o of L) for (const r of L) {
    const k = {risk: 'low', openness: o, reach: r};
    got.push([o, r, pickTier(k).tier, ...['planner', 'plan-reviewer', 'delivery-reviewer'].map(role => pickSlot(role, {ratings: k}).slot)].join(' '));
  }
  assert.deepEqual(got, [
    'low low low low.planner low.reviewer low.reviewer',
    'low middle medium medium.planner medium.reviewer medium.reviewer',
    'low high high high.planner high.reviewer high.reviewer',
    'middle low medium medium.planner medium.reviewer medium.reviewer',
    'middle middle medium medium.planner medium.reviewer medium.reviewer',
    'middle high high high.planner high.reviewer high.reviewer',
    'high low high high.planner high.reviewer high.reviewer',
    'high middle high high.planner high.reviewer high.reviewer',
    'high high high high.planner high.reviewer high.reviewer',
  ]);
  assert.equal(pickSlot('planner', {ratings: {risk: 'high', openness: 'low', reach: 'low'}}).slot, 'low.planner', 'risk does not move the tier');
  assert.deepEqual(
    ['planner', 'plan-reviewer', 'delivery-reviewer', 'worker', 'live-check'].map(r => pickSlot(r)?.slot ?? null),
    ['low.planner', 'low.reviewer', 'low.reviewer', 'strong-executor', null],
    'unrated defaults to low tier and strong-executor',
  );
  assert.equal(pickTier(null).tier, 'low');
  assert.deepEqual(pickSlot('worker', {unit: 'research'}), {slot: 'executor', why: 'a research hand-over runs on the executor'});
  assert.equal(pickSlot('worker', {unit: 'tasks'}).slot, 'strong-executor');
  assert.equal(pickSlot('worker', {unit: 'research', taskProfile: {name: 'executor'}}).slot, 'executor');
  assert.equal(pickSlot('worker', {unit: 'research', taskProfile: {name: 'strong-executor'}}).slot, 'executor');
  assert.equal(pickSlot('worker', {unit: 'research', taskProfile: {name: 'strong-executor', reason: 'deep audit'}}).slot, 'strong-executor');
  assert.throws(() => pickSlot('worker', {taskProfile: {name: 'researcher'}}), /not a slot/);
  assert.equal(pickSlot('worker', {taskProfile: {name: 'strong-executor', reason: 'judgment'}}).slot, 'strong-executor');
  assert.equal(pickSlot('worker', {taskProfile: {name: 'medium.planner', reason: 'judgment'}}).slot, 'medium.planner');
  assert.throws(() => pickSlot('worker', {taskProfile: {name: 'strong-planner', reason: 'legacy'}}), /not a slot/);
});

test('govkit/config/model-roles.yaml defines roles only and starter-model-roles.yaml defines the eight slots and live-check', () => {
  const doc = parse(readFileSync(join(ROOT, 'govkit', 'config', 'model-roles.yaml'), 'utf8'), 'model-roles.yaml');
  assert.equal('tiers' in doc, false);
  assert.equal('workers' in doc, false);
  assert.equal(doc.roles.planner.default.profile, 'low.planner');
  assert.equal(doc.roles['plan-reviewer'].default.profile, 'low.reviewer');
  assert.equal(doc.roles['delivery-reviewer'].default.profile, 'low.reviewer');
  assert.equal(doc.roles.worker.default.profile, 'strong-executor');
  assert.equal('default' in doc.roles['live-check'], false);

  const starter = parse(readFileSync(join(ROOT, 'govkit', 'config', 'starter-model-roles.yaml'), 'utf8'), 'starter-model-roles.yaml');
  const slots = slotsOf(starter.providers.kit, 'starter-model-roles.yaml', {all: true});
  assert.deepEqual(Object.keys(slots).sort(), [...SLOTS].sort());
  assert.ok(starter.roles['live-check'].default.model);
});

test('slotsOf validates tiers/workers and rejects removed slots', () => {
  assert.throws(() => slotsOf({tiers: {ultra: {planner: {model: 'm'}}}}, 'host'), /not a tier/);
  assert.throws(() => slotsOf({tiers: {low: {coder: {model: 'm'}}}}, 'host'), /not a tier role/);
  assert.throws(() => slotsOf({workers: {boss: {model: 'm'}}}, 'host'), /not a worker/);
  assert.throws(() => slotsOf({tiers: {}, workers: {}}, 'kit', {all: true}), /missing/);
  assert.throws(() => slotsOf({workers: {researcher: {model: 'm1'}}}, 'host.yaml'), /host\.yaml.*workers\.researcher/);
  assert.throws(() => slotsOf({workers: {'cheap-executor': {model: 'm1'}}}, 'host.yaml'), /host\.yaml.*workers\.cheap-executor/);
  assert.throws(() => choice({profile: 'strong-planner', model: 'm'}, 'c', ['model', 'profile']), /the slots are/);
  assert.deepEqual(choice({profile: 'medium.planner', model: 'm'}, 'c', ['model', 'profile']), {model: 'm'});
});

test('placeSession performs direct single-slot comparison and handles unreadable sessions', () => {
  const target = {provider: 'pi', model: 'claude-opus-5-5', thinking: 'medium'};
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'medium'}, target), {state: 'enough'});
  assert.deepEqual(placeSession({model: 'claude-opus-5-5', thinking: 'medium'}, target), {state: 'weaker'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'high'}, target), {state: 'stronger'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'low'}, target), {state: 'weaker'});
  assert.deepEqual(placeSession({provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'max'}, target), {state: 'weaker'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-fable-5-2', thinking: 'max'}, target), {state: 'weaker'});
  assert.equal(placeSession(null, target).state, 'cannot-tell');
  assert.equal(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: null}, target).state, 'cannot-tell');
});

// ---- the planning read-volume budget
test('planning read budget accepts non-negative integers and rejects invalid values', () => {
  assert.equal(parseConfig('planning:\n  read_budget_lines: 0\n').planning.readBudgetLines, 0);
  for (const bad of ['-1', 'two', '1.5', '"3"'])
    assert.throws(() => parseConfig(`planning:\n  read_budget_lines: ${bad}\n`), /planning\.read_budget_lines is not a whole number/);
});

test('model and standing use the finished Phase 1 ratings', () => {
  const low = {rating: 'low', reason: 'one part'}, high = {rating: 'high', reason: 'several parts'};
  const phaseOneRatings = {risk: low, openness: high, reach: high};
  const calls = record => {
    const ratings = phaseOneRatingWords(record);
    return [pickSlot('planner', {ratings}).slot, standing(ctx(undefined), ratings).called];
  };
  assert.deepEqual(calls({phaseOneRatings: {risk: low}}), ['low.planner', 'low.planner']);
  assert.deepEqual(calls({phaseOneRatings}), ['high.planner', 'high.planner']);
});

test('worker ceilings use the strong-executor ceiling, with no implicit pi provider', () => {
  const slots = {
    executor: {provider: 'a', model: 'exec', thinking: 'low'},
    'strong-executor': {provider: 'b', model: 'strong', thinking: 'medium'},
  };
  const exec = slots.executor, strong = slots['strong-executor'];
  assert.equal(exceedsWorkerCeiling(exec, slots), false);
  assert.equal(exceedsWorkerCeiling(strong, slots), false);
  assert.equal(exceedsWorkerCeiling({...strong, thinking: 'max'}, slots), true);
  assert.equal(exceedsWorkerCeiling({...strong, provider: 'a'}, slots), true);
  assert.equal(exceedsWorkerCeiling({...strong, model: 'exec'}, slots), true);
  assert.equal(exceedsWorkerCeiling({...exec, thinking: 'medium'}, slots), true);
  assert.equal(exceedsWorkerCeiling({...strong, thinking: 'unknown'}, slots), true);
  assert.equal(exceedsWorkerCeiling(null, slots), true);
  assert.equal(exceedsWorkerCeiling({model: 'exec', thinking: 'low'}, {executor: {provider: 'pi', model: 'exec', thinking: 'low'}}), true);
  assert.equal(exceptionCovers([{task: 1, provider: 'pi', model: 'm', effort: 'high'}], {task: 1, model: 'm', effort: 'high'}), false);
  assert.equal(exceptionCovers([{task: 1, provider: 'pi', model: 'm', effort: 'high'}], {task: 1, provider: 'pi', model: 'm', effort: 'high'}), true);
});


test('provider matrix resolves groups and profile overrides without copying executor to researcher', () => {
  const providers = providersOf({alpha: {provider: 'pi', tiers: {low: {planner: {model: 'p', thinking: 'low'}, reviewer: {model: 'r', thinking: 'high'}}}, workers: {executor: {model: 'e', thinking: 'medium'}, 'strong-executor': {model: 's', thinking: 'high'}}}, beta: {workers: {executor: {model: 'b', thinking: 'low'}}}}, 'host.yaml');
  const active = activeProvidersOf({workers: 'alpha', executor: 'beta', 'low.planner': 'alpha'}, providers, 'host.yaml');
  const slots = matrixSlotsOf(providers, active, 'host.yaml');
  assert.deepEqual(slots.executor, {provider: 'beta', model: 'b', thinking: 'low'});
  assert.equal('researcher' in slots, false);
  assert.deepEqual(slots['low.planner'], {provider: 'pi', model: 'p', thinking: 'low'});
  assert.deepEqual(slots['strong-executor'], {provider: 'pi', model: 's', thinking: 'high'});
  assert.deepEqual(PROVIDER_GROUPS.workers, ['executor', 'strong-executor']);
  assert.match(formatActiveProviders(active), /workers.*alpha/);
  assert.throws(() => providersOf({alpha: {workers: {researcher: {model: 'r', thinking: 'low'}}}}, 'host.yaml'), /host\.yaml.*workers\.researcher/);
});

test('provider matrix tier shorthand fills both roles and separate roles remain independent', () => {
  const slots = providersOf({alpha: {provider: 'pi', tiers: {
    low: {model: 'shared', thinking: 'medium'},
    high: {planner: {model: 'p', thinking: 'low'}, reviewer: {model: 'r', thinking: 'high'}},
  }}}, 'host.yaml').alpha;
  assert.deepEqual(slots['low.planner'], {provider: 'pi', model: 'shared', thinking: 'medium'});
  assert.deepEqual(slots['low.reviewer'], {provider: 'pi', model: 'shared', thinking: 'medium'});
  assert.deepEqual(slots['high.planner'], {provider: 'pi', model: 'p', thinking: 'low'});
  assert.deepEqual(slots['high.reviewer'], {provider: 'pi', model: 'r', thinking: 'high'});
});

test('provider matrix refuses mixed tier forms and incomplete shorthand', () => {
  for (const tier of [
    {model: 'm', thinking: 'low', planner: {model: 'p', thinking: 'high'}},
    {reviewer: {model: 'r', thinking: 'high'}, thinking: 'low'},
  ]) assert.throws(() => providersOf({alpha: {tiers: {medium: tier}}}, 'host.yaml'), /host\.yaml.*providers\.alpha.*medium.*mix/i);
  for (const tier of [{model: 'm'}, {thinking: 'low'}])
    assert.throws(() => providersOf({alpha: {tiers: {medium: tier}}}, 'host.yaml'), /host\.yaml.*providers\.alpha.*medium.*requires/);
});

test('provider matrix rejects reserved names, partial and row-level provider settings', () => {
  assert.throws(() => providersOf({default: {}}, 'host.yaml'), /host\.yaml.*default/);
  for (const row of [{model: 'm'}, {thinking: 'low'}, {model: 'm', thinking: 'low', provider: 'pi'}])
    assert.throws(() => providersOf({a: {workers: {executor: row}}}, 'host.yaml'), /host\.yaml.*providers\.a.*executor/);
});

test('provider matrix refusals identify invalid selections and missing slots', () => {
  const providers = providersOf({a: {workers: {executor: {model: 'm', thinking: 'low'}}}}, 'host.yaml');
  assert.throws(() => activeProvidersOf({workers: 'missing'}, providers, 'host.yaml'), /host\.yaml.*workers.*missing/);
  assert.throws(() => activeProvidersOf({unknown: 'a'}, providers, 'host.yaml'), /host\.yaml.*unknown/);
  assert.throws(() => matrixSlotsOf(providers, {workers: 'a'}, 'host.yaml'), /host\.yaml.*workers.*a.*strong-executor/);
});

test('provider selection sets, clears one, clears all and refuses invalid choices', () => {
  const doc = {providers: {a: {workers: {executor: {model: 'm', thinking: 'low'}, 'strong-executor': {model: 's', thinking: 'high'}}}}};
  const set = applyActiveProvider(doc, 'workers', 'a', 'host.yaml');
  assert.deepEqual(set.active_providers, {workers: 'a'});
  assert.equal(doc.active_providers, undefined);
  assert.equal('active_providers' in applyActiveProvider(set, 'workers', 'default', 'host.yaml'), false);
  assert.equal('active_providers' in applyActiveProvider(set, 'default', undefined, 'host.yaml'), false);
  assert.throws(() => applyActiveProvider(doc, 'workers', 'missing', 'host.yaml'), /missing/);
  assert.throws(() => applyActiveProvider(doc, 'unknown', 'a', 'host.yaml'), /unknown/);
});

test('the host file: XDG_CONFIG_HOME when absolute, else HOME, else USERPROFILE; with none there is none', () => {
  assert.equal(hostFile({XDG_CONFIG_HOME: '/x', HOME: '/h'}), '/x/govkit/model-roles.yaml');
  assert.equal(hostFile({XDG_CONFIG_HOME: 'relative', HOME: '/h'}), '/h/.config/govkit/model-roles.yaml');
  assert.equal(hostFile({HOME: '/h'}), '/h/.config/govkit/model-roles.yaml');
  assert.equal(hostFile({USERPROFILE: '/u'}), '/u/.config/govkit/model-roles.yaml');
  assert.equal(hostFile({}), null);
});

test('V5: contained_place accepts required or warn, defaults to warn, refuses other values, and survives models provider', t => {
  const xdg = mkdtempSync(join(tmpdir(), 'models-contained-'));
  t.after(() => rmSync(xdg, {recursive: true, force: true}));
  const dir = join(xdg, 'govkit');
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'model-roles.yaml');
  const base = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');
  const env = {XDG_CONFIG_HOME: xdg};

  // Default when omitted -> warn
  writeFileSync(file, base);
  assert.equal(containedPlaceOf(env, kitRoot), 'warn');

  // Explicit warn
  writeFileSync(file, `contained_place: warn\n${base}`);
  assert.equal(containedPlaceOf(env, kitRoot), 'warn');

  // Explicit required
  writeFileSync(file, `contained_place: required\n${base}`);
  assert.equal(containedPlaceOf(env, kitRoot), 'required');

  // Kept when `govkit models provider` writes the file
  modelsProvider({kitRoot, env}, {target: 'workers', provider: 'kit'});
  assert.match(readFileSync(file, 'utf8'), /^contained_place: "?required"?$/m);
  assert.equal(containedPlaceOf(env, kitRoot), 'required');

  // Invalid values refused naming the key
  for (const bad of ['strict', 'true', 'false', 'yes', '""']) {
    writeFileSync(file, `contained_place: ${bad}\n${base}`);
    assert.throws(() => containedPlaceOf(env, kitRoot), /contained_place/);
  }

  // Missing host file throws, never downgrades to warn
  rmSync(file);
  assert.throws(() => containedPlaceOf(env, kitRoot), /no host model settings/);
});

test('models <plan> ends with the session\'s line: its model and effort, matched slots, and the slot called for', () => {
  const env = {XDG_CONFIG_HOME: TEST_HOST_CONFIG, PI_PROVIDER: 'pi', PI_MODEL: 'claude-bridge/claude-opus-5-5', PI_REASONING_LEVEL: 'medium'};
  const out = modelsList({kitRoot, repo: null, env}, {plan: 'p1'}).output.trimEnd().split('\n').at(-1);
  assert.match(out, /^Session: claude-bridge\/claude-opus-5-5 · medium \(matches low\.reviewer, medium\.planner\); the work calls for low\.planner \(no ratings yet: .*\): stronger\.$/);
});
