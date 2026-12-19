// Model choices (models.mjs, models-core.mjs, profiles.mjs): difficulty tiers, worker slots, five-level precedence, refusals, `govkit models`, `govkit models set`, `planning.read_limit`, and `in_place`.
// In-process calls on a scratch repository and a scratch host folder, both removed even on failure. No launcher is started.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {TIERS, TIER_ROLES, WORKERS, TASK_WORKERS, SLOTS, TASK_SLOTS, EFFORTS, tierRank, pickTier, pickSlot, ratingWords} from '../../govkit/bin/lib/profiles.mjs';
import {PROVIDER_GROUPS, providersOf, activeProvidersOf, matrixSlotsOf, applyActiveProvider, formatActiveProviders} from '../../govkit/bin/lib/model-matrix-core.mjs';
import {parse, choice, slotsOf, mergeSlots, resolveSlotsFrom, placeSession, coversChoice, escalateProfile, exceedsWorkerCeiling, standingLine} from '../../govkit/bin/lib/models-core.mjs';
import {resolveModels, resolveProfiles, hostFile, modelsList, modelsSet, readingLimitLine, ratingsOf, phaseOneRatingWords, standing, standingText} from '../../govkit/bin/lib/models.mjs';
import {resolveRole} from '../../govkit/bin/lib/launch.mjs';
import {parseConfig, readConfig, readDefaultConfig, IN_PLACE_DEFAULT} from '../../govkit/bin/lib/config.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {effectiveReadBudget, parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';
import {cheaperPlannerPrompt} from '../../govkit/bin/lib/action-core.mjs';
import {git, inRepo, ctx, refused, kitRoot, toMeaning} from './fixtures.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

// Runs fn({repo, host, env}): a scratch repository on main and a scratch host folder, `env` pointing at it. `host(text)` writes the host file.
function scratch(fn) {
  return inRepo(repo => {
    const dir = mkdtempSync(join(tmpdir(), 'govkit-host-'));
    try {
      const env = {XDG_CONFIG_HOME: dir};
      const host = text => { mkdirSync(join(dir, 'govkit'), {recursive: true}); writeFileSync(join(dir, 'govkit', 'model-roles.yaml'), text); };
      git(repo, 'branch', 'change/p1');   // the open plan p1 that the tests choose models for
      return fn({repo, host, env});
    } finally { rmSync(dir, {recursive: true, force: true}); }
  }, 'govkit-models-test-');
}
const project = (repo, yaml) => { writeFileSync(join(repo, 'govkit.yaml'), yaml); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'project models'); };
const worker = o => { const r = resolveModels({kitRoot, ...o}).worker; return [r.model, r.modelLevel, r.thinking, r.thinkingLevel]; };
const KIT_WORKER = ['claude-bridge/claude-haiku-5-5', 'kit', 'medium', 'kit'];

test('all nine combinations of openness and reach pick the tier and role slots; unrated defaults to low', () => {
  const L = ['low', 'middle', 'high'], got = [];
  for (const o of L) for (const r of L) {
    const k = {risk: 'low', openness: o, reach: r};
    got.push([o, r, pickTier(k).tier, ...['planner', 'plan-reviewer', 'delivery-reviewer'].map(role => pickSlot(role, {ratings: k}).slot)].join(' '));
  }
  assert.deepEqual(got, [
    'low low low low.planner low.reviewer low.planner',
    'low middle medium medium.planner medium.reviewer medium.planner',
    'low high high high.planner high.reviewer high.planner',
    'middle low medium medium.planner medium.reviewer medium.planner',
    'middle middle medium medium.planner medium.reviewer medium.planner',
    'middle high high high.planner high.reviewer high.planner',
    'high low high high.planner high.reviewer high.planner',
    'high middle high high.planner high.reviewer high.planner',
    'high high high high.planner high.reviewer high.planner',
  ]);
  assert.equal(pickSlot('planner', {ratings: {risk: 'high', openness: 'low', reach: 'low'}}).slot, 'low.planner', 'risk does not move the tier');
  assert.deepEqual(
    ['planner', 'plan-reviewer', 'delivery-reviewer', 'worker', 'live-check'].map(r => pickSlot(r)?.slot ?? null),
    ['low.planner', 'low.reviewer', 'low.planner', 'executor', null],
    'unrated defaults to low tier and executor',
  );
  assert.equal(pickTier(null).tier, 'low');
  assert.deepEqual(pickSlot('worker', {unit: 'research'}), {slot: 'researcher', why: 'a research hand-over runs on the researcher'});
  assert.equal(pickSlot('worker', {unit: 'tasks'}).slot, 'executor');
  assert.equal(pickSlot('worker', {unit: 'research', taskProfile: {name: 'executor'}}).slot, 'executor');
  assert.throws(() => pickSlot('worker', {taskProfile: {name: 'researcher'}}), /not a slot/);
  assert.equal(pickSlot('worker', {taskProfile: {name: 'strong-executor', reason: 'judgment'}}).slot, 'strong-executor');
  assert.equal(pickSlot('worker', {taskProfile: {name: 'medium.planner', reason: 'judgment'}}).slot, 'medium.planner');
  assert.throws(() => pickSlot('worker', {taskProfile: {name: 'strong-planner', reason: 'legacy'}}), /not a slot/);
});

test('research resolution picks the researcher profile and its configured settings', () => scratch(({repo, host, env}) => {
  host('workers:\n  researcher:\n    model: research-model\n    thinking: high\n');
  const research = resolveModels({kitRoot, repo, env, unit: 'research'}).worker;
  assert.deepEqual([research.profile, research.model, research.modelLevel, research.thinking], ['researcher', 'research-model', 'host', 'high']);
  assert.equal(resolveModels({kitRoot, repo, env, unit: 'tasks'}).worker.profile, 'executor');
  assert.equal(resolveModels({kitRoot, repo, env, unit: 'research', taskProfile: {name: 'executor'}}).worker.profile, 'executor');
}));

test('models listing shows the researcher profile and research default', () => {
  const output = modelsList({kitRoot, repo: null, env: {}}).output;
  assert.match(output, /Research default profile: researcher\./);
  assert.match(output, /Tiers and worker profiles:[\s\S]*\n- researcher: /);
});

test('tiers, workers, slots, and tierRank invariants', () => {
  assert.deepEqual(TIERS, ['low', 'medium', 'high']);
  assert.deepEqual(TIER_ROLES, ['planner', 'reviewer']);
  assert.deepEqual(TASK_WORKERS, ['executor', 'strong-executor']);
  assert.deepEqual(WORKERS, ['executor', 'strong-executor', 'researcher']);
  assert.equal(SLOTS.length, 9);
  assert.deepEqual(TASK_SLOTS, SLOTS.filter(s => s !== 'researcher'));
  assert.equal(EFFORTS.includes('medium'), true);
  assert.deepEqual([tierRank('low'), tierRank('low.planner'), tierRank('low.reviewer'), tierRank('medium.planner'), tierRank('high.reviewer'), tierRank('executor')], [0, 0, 0, 1, 2, -1]);
  assert.equal(ratingWords(null), null);
});

test('govkit/config/model-roles.yaml defines the nine slots and low-tier defaults', () => {
  const doc = parse(readFileSync(join(ROOT, 'govkit', 'config', 'model-roles.yaml'), 'utf8'), 'model-roles.yaml');
  const slots = slotsOf(doc, 'model-roles.yaml', {all: true});
  assert.deepEqual(Object.keys(slots).sort(), [...SLOTS].sort());
  assert.deepEqual(slots.executor, {model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'});
  assert.deepEqual(slots['strong-executor'], {model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'});
  assert.deepEqual(slots.researcher, slots['strong-executor']);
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
  assert.deepEqual(slotsOf({workers: {'cheap-executor': {model: 'm1'}}}, 'host'), {executor: {model: 'm1'}});
  assert.deepEqual(
    slotsOf({workers: {'cheap-executor': {model: 'm1'}, executor: {model: 'm2'}}}, 'host'),
    {executor: {model: 'm1'}, 'strong-executor': {model: 'm2'}},
  );
  for (const workers of [
    {'cheap-executor': {model: 'old'}, researcher: {model: 'research'}},
    {'cheap-executor': {model: 'old'}, executor: {model: 'previous'}, researcher: {model: 'research'}},
    {'cheap-executor': {model: 'old'}, 'strong-executor': {model: 'strong'}, researcher: {model: 'research'}},
    {executor: {model: 'exec'}, researcher: {model: 'research'}},
  ]) assert.deepEqual(slotsOf({workers}, 'host').researcher, {model: 'research'});
  assert.throws(() => slotsOf({workers: {'cheap-executor': {model: 'old'}, researcher: {}}}, 'host'), /names none/);
  assert.throws(() => slotsOf({tiers: {}, other: 1}, 'host: profile_sets.alt', {only: true}), /other/);
  assert.throws(() => choice({profile: 'strong-planner', model: 'm'}, 'c', ['model', 'profile']), /the slots are/);
  assert.deepEqual(choice({profile: 'medium.planner', model: 'm'}, 'c', ['model', 'profile']), {model: 'm'});

  const kit = slotsOf(parse(readFileSync(join(ROOT, 'govkit', 'config', 'model-roles.yaml'), 'utf8'), 'kit'), 'kit', {all: true});
  const setA = slotsOf({tiers: {medium: {planner: {provider: 'antigravity', model: 'gemini-4-hydrogen'}}}, workers: {executor: {thinking: 'low'}}}, 'setA', {only: true});
  const hostTop = slotsOf({tiers: {medium: {planner: {thinking: 'high'}}}}, 'host');
  const host = mergeSlots(setA, hostTop);
  const projectLayer = slotsOf({tiers: {medium: {planner: {model: 'gemini-4-carbon'}}}}, 'project');
  const resolved = resolveSlotsFrom(kit, host, projectLayer);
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

test('coversChoice uses tierRank and escalateProfile only escalates executor', () => {
  assert.equal(coversChoice({profile: 'low.planner'}, 'low.planner'), true);
  assert.equal(coversChoice({profile: 'low.planner'}, 'medium.planner'), false);
  assert.equal(coversChoice({profile: 'medium.planner'}, 'low.planner'), true);
  assert.equal(coversChoice({profile: 'high.planner'}, 'medium.planner'), true);
  assert.equal(coversChoice({profile: 'executor'}, 'low.planner'), false);
  assert.equal(coversChoice(null, 'low.planner'), false);
  assert.equal(escalateProfile('executor'), 'strong-executor');
  assert.equal(escalateProfile('strong-executor'), null);
  assert.equal(escalateProfile('researcher'), null);
  assert.equal(escalateProfile('cheap-executor'), null);
  assert.equal(escalateProfile('low.planner'), null);
  assert.match(standingLine({state: 'enough', called: 'low.planner', calledWhy: 'unrated', session: {model: 'm', thinking: 'low'}}), /matching/);
  assert.match(standingLine({state: 'cannot-tell', called: 'low.planner', why: 'unreadable', session: null}), /Nothing is stopped/);
});

test('the narrowest level wins, for the model and the effort each', () => scratch(({repo, host, env}) => {
  assert.deepEqual(worker({repo, env}), KIT_WORKER, 'nothing chosen: the kit defaults');
  host('version: 1\nroles:\n  worker:\n    default:\n      model: host-model\n      thinking: high\n');
  assert.deepEqual(worker({repo, env}), ['host-model', 'host', 'high', 'host']);
  project(repo, 'models:\n  worker:\n    model: project-model\n');
  assert.deepEqual(worker({repo, env}), ['project-model', 'project', 'high', 'host'], 'the project names the model only: the effort stays the host\'s');
  modelsSet(ctx(repo), {plan: 'p1', role: 'worker', thinking: 'low', owner: 'cheaper for p1'});
  assert.deepEqual(worker({repo, env, plan: 'p1'}), ['project-model', 'project', 'low', 'change']);
  assert.deepEqual(worker({repo, env, plan: 'p2'}), ['project-model', 'project', 'high', 'host'], 'another plan does not see the choice');
  assert.deepEqual(worker({repo, env, plan: 'p1', handOver: {workflow: 'worker', model: 'one-off'}}), ['one-off', 'hand-over', 'low', 'change']);
  assert.deepEqual(worker({repo, env, plan: 'p1', handOver: {workflow: 'stage-1-plan-review', model: 'one-off'}}), ['project-model', 'project', 'low', 'change'], 'a hand-over choice is for its own role only');
  assert.equal(resolveRole(kitRoot, 'worker', {repo, env, plan: 'p1', choice: {thinking: 'xhigh'}}).thinkingLevel, 'hand-over');
  assert.equal(resolveModels({kitRoot, repo, env}).planner.model, 'claude-bridge/claude-opus-5-5', 'other roles are untouched');
}));

test('the host file: XDG_CONFIG_HOME when absolute, else HOME; neither means no host choice; an absent file is no choice', () => scratch(({repo, env}) => {
  assert.equal(hostFile({XDG_CONFIG_HOME: '/x', HOME: '/h'}), '/x/govkit/model-roles.yaml');
  assert.equal(hostFile({XDG_CONFIG_HOME: 'relative', HOME: '/h'}), '/h/.config/govkit/model-roles.yaml');
  assert.equal(hostFile({HOME: '/h'}), '/h/.config/govkit/model-roles.yaml');
  assert.equal(hostFile({}), null);
  assert.deepEqual(worker({repo, env}), KIT_WORKER, 'no file');
  assert.deepEqual(worker({repo, env: {}}), KIT_WORKER, 'no variable');
}));

test('a host file, setting or change file that cannot be read is refused, naming the place and the fault', () => scratch(({repo, host, env}) => {
  const bad = (re, o = {}) => assert.throws(() => resolveModels({kitRoot, repo, env, ...o}), re);
  host('roles:\n  worker:\n    default: {model: x}\n');
  bad(/model-roles\.yaml.*inline \{…\} value.*block form/);
  host('roles:\n  worker:\n    first-line:\n      model: x\n');
  bad(/model-roles\.yaml.*roles\.worker\.first-line is not allowed/);
  host('roles:\n  worker:\n    default:\n      role: planner\n');
  bad(/model-roles\.yaml.*default\.role is not allowed/);
  host('roles:\n  worker:\n    default:\n      model: x\n      colour: y\n');
  bad(/model-roles\.yaml.*colour is not a setting/);
  host('roles:\n  worker:\n    default:\n      provider: ""\n');
  bad(/model-roles\.yaml.*provider is not a non-empty string/);
  host('roles:\n  nobody:\n    default:\n      model: x\n');
  bad(/model-roles\.yaml.*role "nobody", which the kit lacks/);
  host('roles:\n  worker:\n    default:\n');
  bad(/roles\.worker\.default is not a mapping|names none of provider, model, thinking/);
  host('roles:\n  worker:\n    default:\n      thinking: 3\n');
  bad(/thinking is not a non-empty string/);
  host('');
  project(repo, 'models:\n  worker: {model: x}\n');
  bad(/govkit\.yaml.*malformed.*inline \{…\} value/);
  project(repo, 'models:\n  worker:\n    colour: red\n');
  bad(/govkit\.yaml.*models\.worker\.colour is not a setting/);
  project(repo, 'models:\n  worker:\n    model: ""\n');
  bad(/models\.worker\.model is not a non-empty string/);
  project(repo, 'models:\n  nobody:\n    model: x\n');
  bad(/govkit\.yaml.*role "nobody", which the kit lacks/);
  project(repo, 'publication: manual\n');
  assert.throws(() => parseConfig('models:\n  worker: 3\n'), /models\.worker is not a mapping/);
  assert.throws(() => resolveModels({kitRoot, repo, env, handOver: {workflow: 'worker', model: ''}}), /--model is not a non-empty string/);
  assert.throws(() => resolveModels({kitRoot, repo, env, handOver: {workflow: 'no-such-flow', model: 'x'}}), /no-such-flow/);
  // the change's file, written by hand on the records branch
  modelsSet(ctx(repo), {plan: 'p1', role: 'worker', model: 'm', owner: 'ok'});
  const tip = git(repo, 'rev-parse', 'records').trim(), file = readRecord(repo, 'models/p1.yaml');
  for (const [text, re] of [[file.replace('model:', 'colour:'), /models\/p1\.yaml.*worker\.colour is not a setting/], [file.replace('worker:', 'nobody:'), /models\/p1\.yaml.*role "nobody", which the kit lacks/], ['worker: {model: x}\n', /models\/p1\.yaml.*inline/]]) {
    git(repo, 'update-ref', 'refs/heads/records', tip);
    writeRaw(repo, text);
    bad(re, {plan: 'p1'});
  }
}));
// Replaces models/p1.yaml at the tip of the records branch with `text`, as a hand edit would.
function writeRaw(repo, text) {
  const idx = join(repo, '.git', 'raw-index'), env = {GIT_INDEX_FILE: idx}, run = (args, input) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: {...process.env, ...env}, input});
  run(['read-tree', 'records']);
  const blob = run(['hash-object', '-w', '--stdin'], text).trim();
  run(['update-index', '--add', '--cacheinfo', `100644,${blob},models/p1.yaml`]);
  const tree = run(['write-tree']).trim(), commit = run(['commit-tree', tree, '-p', 'records', '-m', 'hand edit']).trim();
  run(['update-ref', 'refs/heads/records', commit]);
  rmSync(idx, {force: true});
}

test('models set commits the choice with the owner\'s words; the listing shows it as the change\'s', () => scratch(({repo, env}) => {
  const c = {...ctx(repo), env}, r = modelsSet(c, {plan: 'p1', role: 'plan-reviewer', model: 'claude-bridge/claude-fable-5-2', thinking: 'high', owner: 'yes: "use fable" # for p1'});
  assert.match(r.output, /plan-reviewer.*model claude-bridge\/claude-fable-5-2, thinking high/);
  const log = git(repo, 'log', '-1', '--format=%B', 'records');
  assert.match(log, /Owner: yes: "use fable" # for p1/);
  assert.equal(git(repo, 'rev-list', '--count', 'records').trim(), '1', 'one commit');
  const file = readRecord(repo, 'models/p1.yaml');
  assert.match(file, /plan-reviewer:/); assert.match(file, /owner: "yes: \\"use fable\\" # for p1"/);
  const listed = modelsList(c, {plan: 'p1'}).output;
  assert.match(listed, /- plan-reviewer: pi \(kit\) · claude-bridge\/claude-fable-5-2 \(change\) · high \(change\) · .*covers plan-review/);
  assert.match(listed, /- worker: pi \(kit\) · claude-bridge\/claude-haiku-5-5 \(kit\) · medium \(kit\) · slot executor: .*covers research, tasks/);
  assert.match(listed, /- planner: .*covers planning/);
  assert.match(listed, /- live-check: .*no hand-over the kit starts runs on it/);
  assert.match(modelsList(c).output, /- plan-reviewer: pi \(kit\) · claude-bridge\/claude-opus-5-5 \(kit\)/, 'without the plan, the change\'s choice is not shown');
  // a second role is added, the first kept; the same role again is replaced whole, with its new words
  modelsSet(c, {plan: 'p1', role: 'worker', model: 'm1', owner: 'second'});
  modelsSet(c, {plan: 'p1', role: 'plan-reviewer', thinking: 'low', owner: 'third'});
  const now = resolveModels({kitRoot, repo, env, plan: 'p1'});
  assert.deepEqual([now.worker.model, now.worker.modelLevel, now['plan-reviewer'].model, now['plan-reviewer'].thinking, now['plan-reviewer'].thinkingLevel], ['m1', 'change', 'claude-bridge/claude-opus-5-5', 'low', 'change']);
  assert.match(readRecord(repo, 'models/p1.yaml'), /owner: "second"/);
}));

test('models set without words, without a choice, or for an unknown role commits nothing', () => scratch(({repo, env}) => {
  const c = {...ctx(repo), env}, noCommit = () => assert.equal(hasRecords(repo), false);
  const set = o => () => modelsSet(c, {plan: 'p1', role: 'worker', model: 'm', owner: 'ok', ...o});
  refused('no-owner-words', set({owner: undefined})); refused('no-owner-words', set({owner: '  '}));
  refused('no-choice', set({model: undefined})); refused('no-choice', set({model: ''}));
  refused('no-such-role', set({role: 'wroker'}), 'retry-safe'); refused('bad-name', set({plan: 'Bad Name'}));
  assert.throws(set({role: 'wroker'}), /did you mean worker/);
  refused('no-such-plan', set({plan: 'p9'}), 'retry-safe'); assert.throws(set({plan: 'p9'}), /neither an open plan nor a drafted one/);
  noCommit();
}));
function hasRecords(repo) { try { execFileSync('git', ['-C', repo, 'rev-parse', '--verify', '-q', 'refs/heads/records'], {stdio: 'ignore'}); return true; } catch { return false; } }

test('slots are read from the kit, the host and the project, the narrowest winning for the model and the effort separately; none can be added', () => scratch(({repo, host, env}) => {
  const at = o => { const r = resolveProfiles({kitRoot, ...o})['medium.planner']; return [r.model, r.modelLevel, r.thinking, r.thinkingLevel]; };
  assert.deepEqual(at({repo, env}), ['claude-bridge/claude-opus-5-5', 'kit', 'medium', 'kit']);
  host('version: 1\ntiers:\n  medium:\n    planner:\n      model: host-m\n      thinking: high\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'high', 'host']);
  project(repo, 'tiers:\n  medium:\n    planner:\n      thinking: low\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'low', 'project']);
  assert.equal(resolveModels({kitRoot, repo, env, ratings: {risk: 'low', openness: 'middle', reach: 'middle'}}).planner.model, 'host-m', 'the role takes its picked slot\'s settings');
  host('version: 1\ntiers:\n  mighty:\n    planner:\n      model: m\n');
  assert.throws(() => resolveProfiles({kitRoot, repo, env}), /not a tier/);
}));

test('provider: configurable across slots, host, project, change and hand-over, defaulting to pi, and matched with model in placeSession', () => scratch(({repo, host, env}) => {
  const baseP = resolveProfiles({kitRoot, repo, env});
  assert.equal(baseP.executor.provider, 'pi');
  assert.equal(baseP.executor.providerLevel, 'kit');

  host('workers:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\ntiers:\n  medium:\n    planner:\n      provider: antigravity\n      model: claude-opus-5-5\n');
  project(repo, 'tiers:\n  medium:\n    planner:\n      model: gemini-4-hydrogen\n');
  const P = resolveProfiles({kitRoot, repo, env});
  assert.deepEqual([P.executor.provider, P.executor.providerLevel, P.executor.model], ['antigravity', 'host', 'gemini-4-neon']);
  assert.deepEqual([P['medium.planner'].provider, P['medium.planner'].providerLevel, P['medium.planner'].model, P['medium.planner'].modelLevel], ['antigravity', 'host', 'gemini-4-hydrogen', 'project']);

  const r1 = resolveModels({kitRoot, repo, env});
  assert.deepEqual([r1.worker.provider, r1.worker.providerLevel, r1.worker.model], ['antigravity', 'host', 'gemini-4-neon']);

  const c = {...ctx(repo), env};
  const setRes = modelsSet(c, {plan: 'p1', role: 'worker', provider: 'antigravity', model: 'gemini-4-carbon', thinking: 'high', owner: 'use agy'});
  assert.match(setRes.output, /provider antigravity, model gemini-4-carbon, thinking high/);
  const r2 = resolveModels({kitRoot, repo, env, plan: 'p1'});
  assert.deepEqual([r2.worker.provider, r2.worker.providerLevel, r2.worker.model, r2.worker.thinking], ['antigravity', 'change', 'gemini-4-carbon', 'high']);
  const listed = modelsList(c, {plan: 'p1'}).output;
  assert.match(listed, /- worker: antigravity \(change\) · gemini-4-carbon \(change\) · high \(change\) · slot executor: decided by your provider at the change level and your model at the change level and your thinking at the change level; the slot it would pick is executor/);

  const r3 = resolveModels({kitRoot, repo, env, plan: 'p1', handOver: {workflow: 'worker', provider: 'pi'}});
  assert.deepEqual([r3.worker.provider, r3.worker.providerLevel, r3.worker.model], ['pi', 'hand-over', 'gemini-4-carbon']);

  const target = {provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'medium'};
  assert.equal(placeSession({provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'medium'}, target).state, 'enough');
  assert.equal(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'medium'}, target).state, 'weaker', 'pi session does not match antigravity slot');
  assert.equal(placeSession({provider: 'pi', model: 'gemini-4-neon', thinking: 'medium'}, P.executor).state, 'weaker', 'wrong provider is weaker');
  assert.equal(placeSession({provider: 'antigravity', model: 'gemini-4-neon', thinking: 'medium'}, P.executor).state, 'enough');
}));

test('models <plan> ends with the session\'s line: its model and effort, matched slots, and the slot called for', () => scratch(({repo, env}) => {
  const e = {...env, PI_PROVIDER: 'pi', PI_MODEL: 'claude-bridge/claude-opus-5-5', PI_REASONING_LEVEL: 'medium'};
  const out = modelsList({...ctx(repo, e), env: e}, {plan: 'p1'}).output.trimEnd().split('\n').at(-1);
  assert.match(out, /^Session: claude-bridge\/claude-opus-5-5 · medium \(matches low\.reviewer, medium\.planner\); the work calls for low\.planner \(no ratings yet: .*\): stronger\.$/);
}));

test('at the meaning stage ratingsOf and models set read the drafts in the change\'s folder', () => inRepo(repo => {
  const wt = toMeaning(repo);
  assert.deepEqual(ratingsOf(repo, 'p1'), ratingsOf(wt, 'p1'));
  assert.equal(ratingsOf(wt, 'p1')?.risk, 'middle');
  assert.match(modelsSet(ctx(wt), {plan: 'p1', role: 'worker', model: 'm', owner: 'ok'}).output, /m/);
}));

// ---- the planning read-volume budget
test('planning read budget accepts non-negative integers and rejects invalid values', () => {
  assert.equal(parseConfig('planning:\n  read_budget_lines: 0\n').planning.readBudgetLines, 0);
  for (const bad of ['-1', 'two', '1.5', '"3"'])
    assert.throws(() => parseConfig(`planning:\n  read_budget_lines: ${bad}\n`), /planning\.read_budget_lines is not a whole number/);
});

test('planning read budget agrees with the gate default and project override', () => scratch(({repo}) => {
  const gates = parseGatesConfig(readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8'));
  const number = line => Number(line.match(/\d+/)?.[0]);
  const defaultBudget = effectiveReadBudget(gates, parseConfig(''));
  assert.equal(number(readingLimitLine(null)), defaultBudget.maxLines);
  assert.equal(number(readingLimitLine(repo)), defaultBudget.maxLines);
  project(repo, 'planning:\n  read_budget_lines: 123\n');
  const overridden = effectiveReadBudget(gates, readConfig(repo, 'HEAD'));
  assert.equal(overridden.maxLines, 123);
  assert.equal(number(readingLimitLine(repo)), overridden.maxLines);
}));

// ---- the files safe to edit in place: a project setting, read as it stands on the default branch
test('files safe to edit in place: the default is the read-me, the settings file and the text documents in docs/; a set list is read; a list that is not of one-line patterns is refused', () => {
  assert.deepEqual(IN_PLACE_DEFAULT, ['README.md', 'govkit.yaml', 'docs/**/*.md', 'docs/**/*.txt']);
  assert.deepEqual(parseConfig('').inPlace, {patterns: IN_PLACE_DEFAULT, from: 'default'}, 'no govkit.yaml: the default');
  assert.deepEqual(parseConfig('publication: manual\n').inPlace, {patterns: IN_PLACE_DEFAULT, from: 'default'}, 'a file without the key: the default');
  assert.deepEqual(parseConfig('in_place:\n  - README.md\n  - notes/*.txt\n').inPlace, {patterns: ['README.md', 'notes/*.txt'], from: 'govkit.yaml'});
  assert.deepEqual(parseConfig('in_place: []\n').inPlace, {patterns: [], from: 'govkit.yaml'}, 'an empty list: nothing is done in place');
  for (const bad of ['in_place: README.md\n', 'in_place:\n  - 3\n', 'in_place:\n  - ""\n', 'in_place:\n  a: b\n'])
    assert.throws(() => parseConfig(bad), /in_place is not a list of one-line patterns/, bad);
});

test('files safe to edit in place: read from the default branch, not from a change\'s own branch', () => scratch(({repo}) => {
  project(repo, 'in_place:\n  - README.md\n');
  const wt = join(repo, '.wide'); git(repo, 'worktree', 'add', '-q', '-b', 'change/wide', wt);   // the change's own worktree; the primary checkout stays on the default branch
  writeFileSync(join(wt, 'govkit.yaml'), 'in_place:\n  - "**"\n'); git(wt, 'commit', '-q', '-am', 'widen');
  assert.deepEqual(readConfig(wt, 'HEAD').inPlace.patterns, ['**'], 'the branch says more');
  assert.deepEqual(readDefaultConfig(wt).inPlace.patterns, ['README.md'], 'read from the change\'s worktree too');
  assert.deepEqual(readDefaultConfig(repo).inPlace.patterns, ['README.md'], 'the default branch stands');
}));

test('model and standing use the finished Phase 1 ratings, with legacy read compatibility', () => {
  const low = {rating: 'low', reason: 'one part'}, high = {rating: 'high', reason: 'several parts'};
  const phaseOneRatings = {risk: low, openness: high, reach: high};
  const firstLook = {risk: low, openness: low, reach: low};
  const calls = record => {
    const ratings = phaseOneRatingWords(record);
    return [pickSlot('planner', {ratings}).slot, standing(ctx(undefined), ratings).called];
  };
  assert.deepEqual(calls({phaseOneRatings: {risk: low}}), ['low.planner', 'low.planner']);
  assert.deepEqual(calls({firstLook, phaseOneRatings}), ['high.planner', 'high.planner']);
  assert.deepEqual(calls({firstLook}), ['low.planner', 'low.planner']);
});

test('model change guidance identifies the Paseo agent and host fallback', () => scratch(({repo, env}) => {
  const e = {...env, PI_PROVIDER: 'pi', PI_MODEL: 'unknown', PI_REASONING_LEVEL: 'low'};
  const weaker = standingText({...ctx(repo, e), env: e}, 'p1', null);
  for (const out of [weaker, cheaperPlannerPrompt('executor', 'model', 'p1')]) {
    assert.match(out, /Paseo agent ID, not the printed session ID/);
    assert.match(out, /host without a model-change tool, tell the owner how to change it/);
  }
}));

test('worker ceilings use the unit-specific provider, model and effort allowlist', () => {
  const slots = {
    executor: {provider: 'a', model: 'exec', thinking: 'low'},
    'strong-executor': {provider: 'b', model: 'strong', thinking: 'medium'},
    researcher: {provider: 'c', model: 'research', thinking: 'high'},
  };
  const exec = slots.executor, strong = slots['strong-executor'], research = slots.researcher;
  assert.equal(exceedsWorkerCeiling(exec, slots), false);
  assert.equal(exceedsWorkerCeiling(strong, slots, {unit: 'tasks'}), false);
  assert.equal(exceedsWorkerCeiling(research, slots, {unit: 'tasks'}), true);
  assert.equal(exceedsWorkerCeiling(exec, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling(strong, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling(research, slots, {unit: 'research'}), false);
  assert.equal(exceedsWorkerCeiling({...research, thinking: 'low'}, slots, {unit: 'research'}), false);
  assert.equal(exceedsWorkerCeiling({...research, thinking: 'max'}, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling({...research, provider: 'a'}, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling({...research, model: 'exec'}, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling({...exec, thinking: 'medium'}, slots), true);
  assert.equal(exceedsWorkerCeiling({...research, thinking: 'unknown'}, slots, {unit: 'research'}), true);
  assert.equal(exceedsWorkerCeiling(null, slots, {unit: 'research'}), true);
});


test('provider matrix resolves groups, profile overrides, aliases and researcher fallback', () => {
  const providers = providersOf({alpha: {provider: 'pi', tiers: {low: {planner: {model: 'p', thinking: 'low'}, reviewer: {model: 'r', thinking: 'high'}}}, workers: {executor: {model: 'e', thinking: 'medium'}, 'strong-executor': {model: 's', thinking: 'high'}}}, beta: {workers: {executor: {model: 'b', thinking: 'low'}}}}, 'host.yaml');
  const active = activeProvidersOf({workers: 'alpha', executor: 'beta', 'low.planner': 'alpha'}, providers, 'host.yaml');
  const slots = matrixSlotsOf(providers, active, 'host.yaml');
  assert.deepEqual(slots.executor, {provider: 'beta', model: 'b', thinking: 'low'});
  assert.deepEqual(slots.researcher, {provider: 'pi', model: 'e', thinking: 'medium'});
  assert.deepEqual(slots['low.planner'], {provider: 'pi', model: 'p', thinking: 'low'});
  assert.deepEqual(slots['strong-executor'], {provider: 'pi', model: 's', thinking: 'high'});
  assert.deepEqual(PROVIDER_GROUPS.workers, ['executor', 'strong-executor', 'researcher']);
  assert.match(formatActiveProviders(active), /workers.*alpha/);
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
