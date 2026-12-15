// Model choices (models.mjs): the order of the levels, the refusals, `govkit models` and `govkit models set`.
// In-process calls on a scratch repository and a scratch host folder, both removed even on failure. No launcher is started.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {resolveModels, resolveProfiles, pickProfile, placeSession, intakeProfile, hostFile, modelsList, modelsSet, readingLimitLine} from '../../govkit/bin/lib/models.mjs';
import {resolveRole} from '../../govkit/bin/lib/launch.mjs';
import {parseConfig, readConfig, readDefaultConfig, IN_PLACE_DEFAULT} from '../../govkit/bin/lib/config.mjs';
import {readRecord} from '../../govkit/bin/lib/store.mjs';
import {git, inRepo, ctx, refused, kitRoot, toMeaning} from './fixtures.mjs';
import {ratingsOf, phaseOneRatingWords, standing, standingText} from '../../govkit/bin/lib/models.mjs';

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
const KIT_WORKER = ['claude-bridge/claude-sonnet-5-5', 'kit', 'medium', 'kit'];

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
  const c = {...ctx(repo), env}, r = modelsSet(c, {plan: 'p1', role: 'plan-reviewer', model: 'claude-bridge/claude-opus-5-5', thinking: 'high', owner: 'yes: "use opus" # for p1'});
  assert.match(r.output, /plan-reviewer.*model claude-bridge\/claude-opus-5-5, thinking high/);
  const log = git(repo, 'log', '-1', '--format=%B', 'records');
  assert.match(log, /Owner: yes: "use opus" # for p1/);
  assert.equal(git(repo, 'rev-list', '--count', 'records').trim(), '1', 'one commit');
  const file = readRecord(repo, 'models/p1.yaml');
  assert.match(file, /plan-reviewer:/); assert.match(file, /owner: "yes: \\"use opus\\" # for p1"/);
  const listed = modelsList(c, {plan: 'p1'}).output;
  assert.match(listed, /- plan-reviewer: pi \(kit\) · claude-bridge\/claude-opus-5-5 \(change\) · high \(change\) · .*covers plan-review/);
  assert.match(listed, /- worker: pi \(kit\) · claude-bridge\/claude-sonnet-5-5 \(kit\) · medium \(kit\) · profile executor: .*covers research, tasks/);
  assert.match(listed, /- planner: .*covers planning/);
  assert.match(listed, /- live-check: .*no hand-over the kit starts runs on it/);
  assert.match(modelsList(c).output, /- plan-reviewer: pi \(kit\) · claude-bridge\/claude-fable-5-2 \(kit\)/, 'without the plan, the change\'s choice is not shown');
  // a second role is added, the first kept; the same role again is replaced whole, with its new words
  modelsSet(c, {plan: 'p1', role: 'worker', model: 'm1', owner: 'second'});
  modelsSet(c, {plan: 'p1', role: 'plan-reviewer', thinking: 'low', owner: 'third'});
  const now = resolveModels({kitRoot, repo, env, plan: 'p1'});
  assert.deepEqual([now.worker.model, now.worker.modelLevel, now['plan-reviewer'].model, now['plan-reviewer'].thinking, now['plan-reviewer'].thinkingLevel], ['m1', 'change', 'claude-bridge/claude-fable-5-2', 'low', 'change']);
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

// ---- profiles
test('profile: all nine combinations of openness and reach pick the planner, the plan reviewer and the delivery reviewer\'s profile', () => {
  const L = ['low', 'middle', 'high'], got = [];
  for (const o of L) for (const r of L) {
    const k = {risk: 'low', openness: o, reach: r};
    got.push([o, r, ...['planner', 'plan-reviewer', 'delivery-reviewer'].map(role => pickProfile(role, {ratings: k}).profile)].join(' '));
  }
  assert.deepEqual(got, [
    'low low normal-planner strong-planner strong-planner', 'low middle normal-planner strong-planner strong-planner', 'low high strong-planner strong-architect strong-planner',
    'middle low normal-planner strong-planner strong-planner', 'middle middle strong-planner strong-architect strong-planner', 'middle high strong-planner strong-architect strong-planner',
    'high low strong-planner strong-architect strong-planner', 'high middle strong-planner strong-architect strong-planner', 'high high strong-architect strong-architect strong-architect']);
  assert.equal(pickProfile('planner', {ratings: {risk: 'high', openness: 'low', reach: 'low'}}).profile, 'normal-planner', 'risk does not move the planner');
  assert.deepEqual(['planner', 'plan-reviewer', 'delivery-reviewer', 'worker', 'live-check'].map(r => pickProfile(r)?.profile ?? null), ['strong-planner', 'strong-architect', 'strong-planner', 'executor', null], 'no ratings: each role\'s own profile');
  assert.equal(pickProfile('worker', {taskProfile: {name: 'normal-planner', reason: 'judgment'}}).profile, 'normal-planner');
  assert.throws(() => pickProfile('worker', {taskProfile: {name: 'mighty', reason: 'x'}}), /not a profile/);
});

test('profile: profiles are read from the kit, the host and the project, the narrowest winning for the model and the effort separately; none can be added', () => scratch(({repo, host, env}) => {
  const at = o => { const r = resolveProfiles({kitRoot, ...o})['strong-planner']; return [r.model, r.modelLevel, r.thinking, r.thinkingLevel]; };
  assert.deepEqual(at({repo, env}), ['claude-bridge/claude-opus-5-5', 'kit', 'medium', 'kit']);
  host('version: 1\nprofiles:\n  strong-planner:\n    model: host-m\n    thinking: high\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'high', 'host']);
  project(repo, 'profiles:\n  strong-planner:\n    thinking: low\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'low', 'project']);
  assert.equal(resolveModels({kitRoot, repo, env, ratings: {risk: 'low', openness: 'middle', reach: 'high'}}).planner.model, 'host-m', 'the role takes its picked profile\'s settings');
  host('version: 1\nprofiles:\n  mighty:\n    model: m\n');
  assert.throws(() => resolveProfiles({kitRoot, repo, env}), /not a profile.*does not add one/);
}));

test('profile: govkit.yaml takes intake and a profiles block; an unknown profile, an empty profile and an executor for intake are refused', () => {
  assert.equal(parseConfig('intake: normal-architect\n').intake, 'normal-architect');
  assert.deepEqual(parseConfig('profiles:\n  executor:\n    thinking: high\n').profiles, {executor: {thinking: 'high'}});
  assert.throws(() => parseConfig('intake: executor\n'), /intake is "executor", an executor profile/);
  assert.throws(() => parseConfig('intake: mighty\n'), /intake is "mighty"/);
  assert.throws(() => parseConfig('profiles:\n  mighty:\n    model: m\n'), /profiles\.mighty is not a profile/);
  assert.throws(() => parseConfig('profiles:\n  executor: {}\n'), /line 2.*block form/);
  assert.throws(() => parseConfig('profiles:\n  executor:\n    other: x\n'), /profiles\.executor\.other is not a setting/);
});

test('profile: intake is the project\'s profile, else the strong planner', () => scratch(({repo}) => {
  assert.equal(intakeProfile(repo), 'strong-planner');
  project(repo, 'intake: normal-architect\n');
  assert.equal(intakeProfile(repo), 'normal-architect');
}));

test('profile: a session counts as at least a profile by its model and effort; an unnamed model is weaker; nothing read is "cannot tell"', () => {
  const P = resolveProfiles({kitRoot, env: {}}), at = (model, thinking) => placeSession({model, thinking}, P);
  const opus = 'claude-bridge/claude-opus-5-5', fable = 'claude-bridge/claude-fable-5-2', haiku = 'claude-bridge/claude-haiku-5-5';
  assert.equal(at(opus, 'low').atLeast, 'normal-planner');
  assert.equal(at(opus, 'medium').atLeast, 'strong-planner');
  assert.equal(at(opus, 'max').atLeast, 'strong-planner', 'a higher effort of the same model is at least that profile');
  assert.equal(at(fable, 'low').atLeast, 'normal-architect');
  assert.equal(at(fable, 'high').atLeast, 'strong-architect');
  assert.equal(at(haiku, 'minimal').atLeast, null, 'a profile\'s model at a lower effort than any of its profiles is at least none');
  assert.deepEqual(at('some/other-model', 'max'), {state: 'read', atLeast: null});
  assert.equal(at(opus, null).state, 'cannot-tell');
  assert.equal(placeSession(null, P).state, 'cannot-tell');
});

test('provider: configurable across profiles, host, project, change and hand-over, defaulting to pi, and matched with model in placeSession', () => scratch(({repo, host, env}) => {
  // Default provider is pi across profiles and roles
  const baseP = resolveProfiles({kitRoot, repo, env});
  assert.equal(baseP.executor.provider, 'pi');
  assert.equal(baseP.executor.providerLevel, 'kit');

  // Host profile sets provider: antigravity and model: gemini-4-neon; project overrides strong-planner
  host('profiles:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\n  strong-planner:\n    provider: antigravity\n    model: claude-opus-5-5\n');
  project(repo, 'profiles:\n  strong-planner:\n    model: gemini-4-hydrogen\n');
  const P = resolveProfiles({kitRoot, repo, env});
  assert.deepEqual([P.executor.provider, P.executor.providerLevel, P.executor.model], ['antigravity', 'host', 'gemini-4-neon']);
  assert.deepEqual([P['strong-planner'].provider, P['strong-planner'].providerLevel, P['strong-planner'].model, P['strong-planner'].modelLevel], ['antigravity', 'host', 'gemini-4-hydrogen', 'project']);

  // Role resolution inherits profile provider, overridden by host/project/change/hand-over
  const r1 = resolveModels({kitRoot, repo, env});
  assert.deepEqual([r1.worker.provider, r1.worker.providerLevel, r1.worker.model], ['antigravity', 'host', 'gemini-4-neon']);

  // Change choice via modelsSet with provider
  const c = {...ctx(repo), env};
  const setRes = modelsSet(c, {plan: 'p1', role: 'worker', provider: 'antigravity', model: 'gemini-4-carbon', thinking: 'high', owner: 'use agy'});
  assert.match(setRes.output, /provider antigravity, model gemini-4-carbon, thinking high/);
  const r2 = resolveModels({kitRoot, repo, env, plan: 'p1'});
  assert.deepEqual([r2.worker.provider, r2.worker.providerLevel, r2.worker.model, r2.worker.thinking], ['antigravity', 'change', 'gemini-4-carbon', 'high']);
  const listed = modelsList(c, {plan: 'p1'}).output;
  assert.match(listed, /- worker: antigravity \(change\) · gemini-4-carbon \(change\) · high \(change\) · profile executor: decided by your provider at the change level and your model at the change level and your thinking at the change level; the profile it would pick is executor/);

  // Hand-over overrides provider independently
  const r3 = resolveModels({kitRoot, repo, env, plan: 'p1', handOver: {workflow: 'worker', provider: 'pi'}});
  assert.deepEqual([r3.worker.provider, r3.worker.providerLevel, r3.worker.model], ['pi', 'hand-over', 'gemini-4-carbon']);

  // placeSession requires both provider and model to match (same model ID on different providers does not collide)
  const mixedP = {...P, 'normal-planner': {provider: 'pi', model: 'claude-opus-5-5', thinking: 'low'}, 'strong-planner': {provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'medium'}};
  assert.equal(placeSession({provider: 'antigravity', model: 'claude-opus-5-5', thinking: 'medium'}, mixedP).atLeast, 'strong-planner');
  assert.equal(placeSession({provider: 'pi', model: 'claude-opus-5-5', thinking: 'medium'}, mixedP).atLeast, 'normal-planner', 'pi session does not match antigravity strong-planner');
  assert.equal(placeSession({provider: 'pi', model: 'gemini-4-neon', thinking: 'medium'}, P).atLeast, null, 'wrong provider counts as no profile');
  assert.equal(placeSession({provider: 'antigravity', model: 'gemini-4-neon', thinking: 'medium'}, P).atLeast, 'executor');
}));

test('profile: models <plan> ends with the session\'s line: its model and effort, the profile it counts as, and the profile called for', () => scratch(({repo, env}) => {
  const e = {...env, PI_PROVIDER: 'claude-bridge', PI_MODEL: 'claude-fable-5-2', PI_REASONING_LEVEL: 'medium'};
  const out = modelsList({...ctx(repo, e), env: e}, {plan: 'p1'}).output.trimEnd().split('\n').at(-1);
  assert.match(out, /^Session: claude-bridge\/claude-fable-5-2 · medium, which counts as at least the strong-architect; the work calls for the strong-planner \(no ratings yet: .*\): stronger\.$/);
}));

test('at the meaning stage ratingsOf and models set read the drafts in the change\'s folder', () => inRepo(repo => {
  const wt = toMeaning(repo);
  assert.deepEqual(ratingsOf(repo, 'p1'), ratingsOf(wt, 'p1'));
  assert.equal(ratingsOf(wt, 'p1')?.risk, 'middle');
  assert.match(modelsSet(ctx(wt), {plan: 'p1', role: 'worker', model: 'm', owner: 'ok'}).output, /m/);
}));

// ---- the reading limit: a project setting, printed on the planning card's Profile block
test('reading limit: the default is three; a set whole number is read, zero included; a bad value or key is refused', () => {
  assert.deepEqual(parseConfig('').planning, {readLimit: 3, from: 'default'}, 'no govkit.yaml: the default');
  assert.deepEqual(parseConfig('publication: manual\n').planning, {readLimit: 3, from: 'default'}, 'a file without the key: the default');
  assert.deepEqual(parseConfig('planning:\n  read_limit: 5\n').planning, {readLimit: 5, from: 'govkit.yaml'}, 'a set value');
  assert.deepEqual(parseConfig('planning:\n  read_limit: 0\n').planning, {readLimit: 0, from: 'govkit.yaml'}, 'zero is a whole number at least zero');
  for (const bad of ['planning:\n  read_limit: -1\n', 'planning:\n  read_limit: two\n', 'planning:\n  read_limit: 1.5\n', 'planning:\n  read_limit: "3"\n'])
    assert.throws(() => parseConfig(bad), /planning\.read_limit is not a whole number, at least 0/, bad);
  assert.throws(() => parseConfig('planning:\n  reads: 2\n'), /planning\.reads is not a setting; planning has read_limit/, 'a typo in the key is refused, not ignored');
  assert.throws(() => parseConfig('planning: 3\n'), /planning is not a mapping/);
});

test('reading limit: the planning card\'s Profile block prints the number and where it came from', () => scratch(({repo}) => {
  assert.equal(readingLimitLine(null), 'A planning session reads at most 3 files itself before research (the default).');
  assert.equal(readingLimitLine(repo), 'A planning session reads at most 3 files itself before research (the default).');
  project(repo, 'planning:\n  read_limit: 1\n');
  assert.equal(readingLimitLine(repo), 'A planning session reads at most 1 file itself before research (set in govkit.yaml, planning.read_limit).');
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
    return [pickProfile('planner', {ratings}).profile, standing(ctx(undefined), ratings).called];
  };
  assert.deepEqual(calls({phaseOneRatings: {risk: low}}), ['strong-planner', 'strong-planner']);
  assert.deepEqual(calls({firstLook, phaseOneRatings}), ['strong-architect', 'strong-architect']);
  assert.deepEqual(calls({firstLook}), ['normal-planner', 'normal-planner']);
});

import {cheaperPlannerPrompt} from '../../govkit/bin/lib/action-core.mjs';
test('model change guidance identifies the Paseo agent and host fallback', () => scratch(({repo, env}) => {
  const e = {...env, PI_PROVIDER: 'pi', PI_MODEL: 'unknown', PI_REASONING_LEVEL: 'low'};
  const weaker = standingText({...ctx(repo, e), env: e}, 'p1', null);
  for (const out of [weaker, cheaperPlannerPrompt('executor', 'model', 'p1')]) {
    assert.match(out, /Paseo agent ID, not the printed session ID/);
    assert.match(out, /host without a model-change tool, tell the owner how to change it/);
  }
}));
