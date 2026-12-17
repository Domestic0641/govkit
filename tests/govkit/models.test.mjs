// Pure unit tests for difficulty tiers, worker slots, schema validation/merging, placeSession, and coversChoice.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {TIERS, TIER_ROLES, WORKERS, SLOTS, EFFORTS, tierRank, pickTier, pickSlot, ratingWords} from '../../govkit/bin/lib/profiles.mjs';
import {parse, choice, slotsOf, mergeSlots, resolveSlotsFrom, placeSession, coversChoice, escalateProfile, standingLine} from '../../govkit/bin/lib/models-core.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

test('all nine combinations of openness and reach pick the tier and role slots; unrated defaults to low', () => {
  const L = ['low', 'middle', 'high'], got = [];
  for (const o of L) for (const r of L) {
    const k = {risk: 'low', openness: o, reach: r};
    got.push([o, r, pickTier(k).tier, ...['planner', 'plan-reviewer', 'delivery-reviewer'].map(role => pickSlot(role, {ratings: k}).slot)].join(' '));
  }
  assert.deepEqual(got, [
    'low low low low.planner low.reviewer low.planner',
    'low middle low low.planner low.reviewer low.planner',
    'low high medium medium.planner medium.reviewer medium.planner',
    'middle low low low.planner low.reviewer low.planner',
    'middle middle medium medium.planner medium.reviewer medium.planner',
    'middle high medium medium.planner medium.reviewer medium.planner',
    'high low medium medium.planner medium.reviewer medium.planner',
    'high middle medium medium.planner medium.reviewer medium.planner',
    'high high high high.planner high.reviewer high.planner',
  ]);
  assert.equal(pickSlot('planner', {ratings: {risk: 'high', openness: 'low', reach: 'low'}}).slot, 'low.planner', 'risk does not move the tier');
  assert.deepEqual(
    ['planner', 'plan-reviewer', 'delivery-reviewer', 'worker', 'live-check'].map(r => pickSlot(r)?.slot ?? null),
    ['low.planner', 'low.reviewer', 'low.planner', 'executor', null],
    'unrated defaults to low tier and executor',
  );
  assert.equal(pickTier(null).tier, 'low');
  assert.equal(pickSlot('worker', {taskProfile: {name: 'cheap-executor', reason: 'mechanical'}}).slot, 'cheap-executor');
  assert.equal(pickSlot('worker', {taskProfile: {name: 'medium.planner', reason: 'judgment'}}).slot, 'medium.planner');
  assert.throws(() => pickSlot('worker', {taskProfile: {name: 'strong-planner', reason: 'legacy'}}), /not a slot/);
});

test('tiers, workers, slots, and tierRank invariants', () => {
  assert.deepEqual(TIERS, ['low', 'medium', 'high']);
  assert.deepEqual(TIER_ROLES, ['planner', 'reviewer']);
  assert.deepEqual(WORKERS, ['cheap-executor', 'executor']);
  assert.equal(SLOTS.length, 8);
  assert.equal(EFFORTS.includes('medium'), true);
  assert.deepEqual([tierRank('low'), tierRank('low.planner'), tierRank('low.reviewer'), tierRank('medium.planner'), tierRank('high.reviewer'), tierRank('executor')], [0, 0, 0, 1, 2, -1]);
  assert.equal(ratingWords(null), null);
});

test('govkit/config/model-roles.yaml defines the eight slots and low-tier defaults', () => {
  const doc = parse(readFileSync(join(ROOT, 'govkit', 'config', 'model-roles.yaml'), 'utf8'), 'model-roles.yaml');
  const slots = slotsOf(doc, 'model-roles.yaml', {all: true});
  assert.deepEqual(Object.keys(slots).sort(), [...SLOTS].sort());
  assert.deepEqual(slots['cheap-executor'], {model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'});
  assert.deepEqual(slots.executor, {model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'});
  assert.deepEqual(slots['low.planner'], {model: 'claude-bridge/claude-opus-5-5', thinking: 'low'});
  assert.deepEqual(slots['low.reviewer'], {model: 'claude-bridge/claude-opus-5-5', thinking: 'medium'});
  assert.deepEqual(slots['medium.planner'], {model: 'claude-bridge/claude-opus-5-5', thinking: 'medium'});
  assert.deepEqual(slots['medium.reviewer'], {model: 'claude-bridge/claude-fable-5-2', thinking: 'low'});
  assert.deepEqual(slots['high.planner'], {model: 'claude-bridge/claude-fable-5-2', thinking: 'low'});
  assert.deepEqual(slots['high.reviewer'], {model: 'claude-bridge/claude-fable-5-2', thinking: 'medium'});
  assert.equal(doc.roles.planner.default.profile, 'low.planner');
  assert.equal(doc.roles['plan-reviewer'].default.profile, 'low.reviewer');
  assert.equal(doc.roles['delivery-reviewer'].default.profile, 'low.planner');
  assert.equal(doc.roles.worker.default.profile, 'executor');
  assert.equal(doc.roles['live-check'].default.model, 'openrouter/~deepseek/deepseek-flash-latest');
});

test('slotsOf validates tiers/workers, rejects legacy profiles, and merges kit -> host -> project per field', () => {
  assert.throws(() => slotsOf({profiles: {executor: {model: 'm'}}}, 'host'), /legacy "profiles"/);
  assert.throws(() => slotsOf({profiles: {}}, 'host: profile_sets.alt', {only: true}), /legacy "profiles"/);
  assert.throws(() => slotsOf({tiers: {ultra: {planner: {model: 'm'}}}}, 'host'), /not a tier/);
  assert.throws(() => slotsOf({tiers: {low: {coder: {model: 'm'}}}}, 'host'), /not a tier role/);
  assert.throws(() => slotsOf({workers: {boss: {model: 'm'}}}, 'host'), /not a worker/);
  assert.throws(() => slotsOf({tiers: {}, workers: {}}, 'kit', {all: true}), /missing/);
  assert.throws(() => slotsOf({tiers: {}, other: 1}, 'host: profile_sets.alt', {only: true}), /other/);
  assert.throws(() => choice({profile: 'strong-planner', model: 'm'}, 'c', ['model', 'profile']), /the slots are/);
  assert.deepEqual(choice({profile: 'medium.planner', model: 'm'}, 'c', ['model', 'profile']), {model: 'm'});

  const kit = slotsOf(parse(readFileSync(join(ROOT, 'govkit', 'config', 'model-roles.yaml'), 'utf8'), 'kit'), 'kit', {all: true});
  const setA = slotsOf({tiers: {medium: {planner: {provider: 'antigravity', model: 'gemini-4-hydrogen'}}}, workers: {executor: {thinking: 'low'}}}, 'setA', {only: true});
  const hostTop = slotsOf({tiers: {medium: {planner: {thinking: 'high'}}}}, 'host');
  const host = mergeSlots(setA, hostTop);
  const project = slotsOf({tiers: {medium: {planner: {model: 'gemini-4-carbon'}}}}, 'project');
  const resolved = resolveSlotsFrom(kit, host, project);
  assert.deepEqual(resolved['medium.planner'], {
    name: 'medium.planner',
    provider: 'antigravity', model: 'gemini-4-carbon', thinking: 'high',
    providerLevel: 'host', modelLevel: 'project', thinkingLevel: 'host',
  });
  assert.equal(resolved.executor.provider, 'pi');
  assert.equal(resolved.executor.providerLevel, 'kit');
  assert.equal(resolved.executor.thinking, 'low');
  assert.equal(resolved.executor.thinkingLevel, 'host');
});

test('placeSession performs direct single-slot comparison and handles unreadable sessions', () => {
  const target = {provider: 'pi', model: 'claude-opus-5-5', thinking: 'medium'};
  assert.deepEqual(placeSession({model: 'claude-opus-5-5', thinking: 'medium'}, target), {state: 'enough'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'high'}, target), {state: 'stronger'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'low'}, target), {state: 'weaker'});
  assert.deepEqual(placeSession({provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'max'}, target), {state: 'weaker'});
  assert.deepEqual(placeSession({provider: 'pi', model: 'claude-fable-5-2', thinking: 'max'}, target), {state: 'weaker'});
  assert.equal(placeSession(null, target).state, 'cannot-tell');
  assert.equal(placeSession({model: 'claude-opus-5-5', thinking: null}, target).state, 'cannot-tell');
});

test('coversChoice uses tierRank and escalateProfile only escalates cheap-executor', () => {
  assert.equal(coversChoice({profile: 'low.planner'}, 'low.planner'), true);
  assert.equal(coversChoice({profile: 'low.planner'}, 'medium.planner'), false);
  assert.equal(coversChoice({profile: 'medium.planner'}, 'low.planner'), true);
  assert.equal(coversChoice({profile: 'high.planner'}, 'medium.planner'), true);
  assert.equal(coversChoice({profile: 'executor'}, 'low.planner'), false);
  assert.equal(coversChoice(null, 'low.planner'), false);
  assert.equal(escalateProfile('cheap-executor'), 'executor');
  assert.equal(escalateProfile('executor'), null);
  assert.equal(escalateProfile('low.planner'), null);
  assert.match(standingLine({state: 'enough', called: 'low.planner', calledWhy: 'unrated', session: {model: 'm', thinking: 'low'}}), /matching/);
  assert.match(standingLine({state: 'cannot-tell', called: 'low.planner', why: 'unreadable', session: null}), /Nothing is stopped/);
});
