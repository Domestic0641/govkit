// Model choices (models.mjs, models-core.mjs, profiles.mjs): difficulty tiers, worker slots, host and project precedence, refusals, `govkit models` and `planning.read_limit`.
// In-process calls on a scratch repository and a scratch host folder, both removed even on failure. No launcher is started.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {resolveModels, resolveProfiles, modelsList, ratingsOf} from '../../govkit/bin/lib/models.mjs';
import {parseConfig, readConfig} from '../../govkit/bin/lib/config.mjs';
import {defaultResolution} from '../../govkit/bin/lib/git-store.mjs';
import {effectiveReadBudget, parseGatesConfig} from '../../govkit/bin/lib/gates-core.mjs';
import {git, inRepo, ctx, kitRoot, toMeaning, TEST_HOST_CONFIG} from './fixtures.mjs';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const HOST_FIXTURE = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');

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

test('resolution takes models only from host and project, for the model and the effort each', () => scratch(({repo, host, env}) => {
  host(HOST_FIXTURE);
  assert.deepEqual(worker({repo, env}), ['claude-bridge/claude-sonnet-5-5', 'host', 'medium', 'host'], 'host defaults');
  host(HOST_FIXTURE + '  worker:\n    default:\n      model: host-model\n      thinking: high\n');
  assert.deepEqual(worker({repo, env}), ['host-model', 'host', 'high', 'host']);
  project(repo, 'models:\n  worker:\n    model: project-model\n');
  assert.deepEqual(worker({repo, env}), ['project-model', 'project', 'high', 'host'], 'the project names the model only: the effort stays the host\'s');
  assert.equal(resolveModels({kitRoot, repo, env}).planner.model, 'claude-bridge/claude-opus-5-5', 'other roles are untouched');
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
}));

test('slots are read from the host and the project, the narrowest winning for the model and the effort separately', () => scratch(({repo, host, env}) => {
  const at = o => { const r = resolveProfiles({kitRoot, ...o})['medium.planner']; return [r.model, r.modelLevel, r.thinking, r.thinkingLevel]; };
  host(HOST_FIXTURE);
  assert.deepEqual(at({repo, env}), ['claude-bridge/claude-opus-5-5', 'host', 'medium', 'host']);
  host(HOST_FIXTURE + 'tiers:\n  medium:\n    planner:\n      model: host-m\n      thinking: high\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'high', 'host']);
  project(repo, 'tiers:\n  medium:\n    planner:\n      thinking: low\n');
  assert.deepEqual(at({repo, env}), ['host-m', 'host', 'low', 'project']);
  assert.equal(resolveModels({kitRoot, repo, env, ratings: {risk: 'low', openness: 'middle', reach: 'middle'}}).planner.model, 'host-m', 'the role takes its picked slot\'s settings');
}));

test('provider: configurable across slots, host and project', () => scratch(({repo, host, env}) => {
  host(HOST_FIXTURE);
  const baseP = resolveProfiles({kitRoot, repo, env});
  assert.equal(baseP.executor.provider, 'pi');
  assert.equal(baseP.executor.providerLevel, 'host');

  host(HOST_FIXTURE + 'workers:\n  executor:\n    provider: antigravity\n    model: gemini-4-neon\ntiers:\n  medium:\n    planner:\n      provider: antigravity\n      model: claude-opus-5-5\n');
  project(repo, 'tiers:\n  medium:\n    planner:\n      model: gemini-4-hydrogen\n');
  const P = resolveProfiles({kitRoot, repo, env});
  assert.deepEqual([P.executor.provider, P.executor.providerLevel, P.executor.model], ['antigravity', 'host', 'gemini-4-neon']);
  assert.deepEqual([P['medium.planner'].provider, P['medium.planner'].providerLevel, P['medium.planner'].model, P['medium.planner'].modelLevel], ['antigravity', 'host', 'gemini-4-hydrogen', 'project']);

  const r1 = resolveModels({kitRoot, repo, env});
  assert.deepEqual([r1.worker.provider, r1.worker.providerLevel, r1.worker.model], ['pi', 'host', 'claude-bridge/claude-sonnet-5-5']);

  project(repo, 'models:\n  worker:\n    provider: antigravity\n    model: gemini-4-carbon\n    thinking: high\n');
  const c = {...ctx(repo), env};
  const r2 = resolveModels({kitRoot, repo, env, plan: 'p1'});
  assert.deepEqual([r2.worker.provider, r2.worker.providerLevel, r2.worker.model, r2.worker.thinking], ['antigravity', 'project', 'gemini-4-carbon', 'high']);
  const listed = modelsList(c, {plan: 'p1'}).output;
  assert.match(listed, /- worker: antigravity \(project\) · gemini-4-carbon \(project\) · high \(project\) .*slot strong-executor: decided by your provider at the project level and your model at the project level and your thinking at the project level; the slot it would pick is strong-executor/);
}));

test('at the meaning stage ratingsOf reads the drafts in the change\'s folder', () => inRepo(repo => {
  const wt = toMeaning(repo);
  assert.deepEqual(ratingsOf(repo, 'p1'), ratingsOf(wt, 'p1'));
  assert.equal(ratingsOf(wt, 'p1')?.risk, 'middle');
}));

test('planning read budget agrees with the gate default and project override', () => scratch(({repo}) => {
  const gates = parseGatesConfig(readFileSync(join(ROOT, 'govkit/config/gates.yaml'), 'utf8'));
  const defaultBudget = effectiveReadBudget(gates, parseConfig(''));
  assert.equal(defaultBudget.from, 'gates');
  project(repo, 'planning:\n  read_budget_lines: 123\n');
  const overridden = effectiveReadBudget(gates, readConfig(repo, 'HEAD'));
  assert.equal(overridden.maxLines, 123);
  assert.equal(overridden.from, 'project');
}));

// ---- the project's settings are read as they stand on the default branch
test('settings are read from the default branch, not from a change\'s own branch', () => scratch(({repo}) => {
  project(repo, 'publication: manual\n');
  const wt = join(repo, '.wide'); git(repo, 'worktree', 'add', '-q', '-b', 'change/wide', wt);   // the change's own worktree; the primary checkout stays on the default branch
  writeFileSync(join(wt, 'govkit.yaml'), 'publication: always\n'); git(wt, 'commit', '-q', '-am', 'widen');
  assert.equal(readConfig(wt, 'HEAD').publication, 'always', 'the branch says more');
  assert.equal(readConfig(wt, defaultResolution(wt).ref).publication, 'manual', 'read from the change\'s worktree too');
  assert.equal(readConfig(repo, defaultResolution(repo).ref).publication, 'manual', 'the default branch stands');
}));
