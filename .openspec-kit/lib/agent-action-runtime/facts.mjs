import { execFileSync, spawnSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from './yaml.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';

function git(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim(); }
function gitLines(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).replace(/\r?\n$/u, '').split(/\r?\n/u).filter(Boolean); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function text(value) { return typeof value === 'string' && value.length > 0; }
function integer(value) { return Number.isInteger(value) && value >= 0; }
const validators = {
    'repository.identity': (value) => typeof value === 'string' && value.startsWith('/'),
    'worktree.identity': (value) => typeof value === 'string' && value.startsWith('/'),
    'git.branch': (value) => value === null || text(value),
    'git.head': (value) => typeof value === 'string' && /^[a-f0-9]{40}$/u.test(value),
    'git.changes': (value) => Array.isArray(value) && value.every((line) => typeof line === 'string' && line.length >= 3),
    'runtime.codex-paseo': (value) => object(value) && ['supported','unsupported'].includes(value.status) && ['codexThread','paseoAgent'].every((key) => value[key] === null || text(value[key])),
    'session.binding': (value) => object(value) && text(value.repository) && text(value.worktree) && ['codexThread','paseoAgent'].every((key) => value[key] === null || text(value[key])),
    'checkpoint.frame': (value) => object(value) && ['fact','absent','error'].includes(value.status) && (value.status === 'fact' ? typeof value.value === 'string' : value.value === null) && (value.status !== 'error' || text(value.diagnostic)),
    'openspec.runtime': (value) => object(value) && text(value.executable) && text(value.version) && text(value.requiredVersion) && ['ready','unsupported'].includes(value.status) && typeof value.compatible === 'boolean',
    'openspec.health': (value) => object(value) && typeof value.healthy === 'boolean' && Array.isArray(value.status),
    'openspec.schema': (value) => object(value) && ['identity','source','preflight','status','apply'].every((key) => text(value[key])) && value.identity === value.preflight && value.identity === value.status && value.identity === value.apply,
    'change.identity': (value) => object(value) && ['requested','identity','root','status','apply'].every((key) => text(value[key])) && value.root.startsWith('/') && value.requested === value.identity && value.identity === value.status && value.identity === value.apply,
    'plan.artifacts': (value) => Array.isArray(value) && value.every((item) => object(item) && text(item.id) && text(item.outputPath) && text(item.status) && Array.isArray(item.requires) && item.requires.every((required) => text(required))),
    'plan.progress': (value) => object(value) && integer(value.total) && integer(value.complete) && integer(value.remaining) && text(value.state) && value.total === value.complete + value.remaining,
  };
const always = () => true;
const openspecTarget = ({ change }) => Boolean(change);
const openspecChange = ({ change }) => Boolean(change);
const applicabilityHandlers = { always, 'openspec-target': openspecTarget, 'openspec-change': openspecChange };
const freshnessHandlers = { 'session-binding': ({ bindingChanged }) => !bindingChanged, 'every-confirmation': () => false, 'head-bound': ({ headChanged }) => !headChanged, invocation: () => false };
const failureHandlers = Object.fromEntries(['unknown','blocker','unsupported','qualified-absence','conflict'].map((id) => [id, (diagnostic = null) => ({ kind: id, diagnostic })]));
const provenanceContracts = {
  'repository.identity': ['git rev-parse --show-toplevel', 'Identifies a repository; it does not establish authority or readiness.'],
  'worktree.identity': ['realpath(repository root)', 'Identifies the canonical worktree only.'],
  'git.branch': ['git branch --show-current', 'Branch identity does not activate a phase.'],
  'git.head': ['git rev-parse HEAD', 'Observed HEAD is distinct from the trusted checkpoint.'],
  'git.changes': ['git status --porcelain=v1 --untracked-files=all', 'Dirt requires semantic attribution; presence alone proves no authority.'],
  'runtime.codex-paseo': ['CODEX_THREAD_ID and PASEO_AGENT_ID', 'Environment bindings identify only the supported development adapter.'],
  'session.binding': ['current user, repository, worktree, Codex thread, Paseo agent', 'A matching binding permits lookup, not inheritance or authority.'],
  'checkpoint.frame': ['git show observed HEAD root governed-frame snapshot', 'File presence associates committed content only; it authenticates no governed event.'],
  'openspec.runtime': ['OpenSpec compatibility preflight', 'Runtime identity does not establish plan quality.'],
  'openspec.health': ['OpenSpec Doctor', 'Health does not establish readiness.'],
  'openspec.schema': ['OpenSpec schema diagnostics', 'Schema identity does not establish plan quality.'],
  'change.identity': ['Status and Apply Instructions', 'Identity agreement grants no authority.'],
  'plan.artifacts': ['Status artifact inventory', 'Artifact presence is structural only.'],
  'plan.progress': ['Apply task progress', 'Task state is not proof review or acceptance.'],
};

function baseProject(id) { return (context) => context[id][0]; }
function targetProject(id) { return ({ observed, change }) => ({
  'openspec.runtime': observed.preflight.value ? { executable: observed.preflight.value.executable, version: observed.preflight.value.version, requiredVersion: observed.preflight.value.requiredVersion, status: observed.preflight.value.status, compatible: observed.preflight.value.ok === true } : null,
  'openspec.health': observed.preflight.value?.doctor ?? null,
  'openspec.schema': { identity: observed.status.value?.schemaName ?? observed.preflight.value?.schema?.name ?? null, source: observed.preflight.value?.schema?.source ?? null, preflight: observed.preflight.value?.schema?.name ?? null, status: observed.status.value?.schemaName ?? null, apply: observed.apply.value?.schemaName ?? null },
  'change.identity': { requested: change, identity: observed.status.value?.changeName ?? null, root: observed.status.value?.changeRoot ?? null, status: observed.status.value?.changeName ?? null, apply: observed.apply.value?.changeName ?? null },
  'plan.artifacts': observed.status.value?.artifacts ?? null,
  'plan.progress': observed.apply.value?.progress ? { ...observed.apply.value.progress, state: observed.apply.value.state } : null,
}[id]); }
function entry(id, supplier, valueContract, freshness, failure, applicability, projection) {
  const collector = projection === 'base' ? '.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts' : '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction';
  const [source, limitation] = provenanceContracts[id];
  return { id, supplier, source, limitation, valueContract, freshnessClass: freshness, failureClass: failure, applicabilityClass: applicability, collector, selector: applicabilityHandlers[applicability], projector: projection === 'base' ? baseProject(id) : targetProject(id), validator: validators[id], provenance: () => ({ supplier, source, limitation }), failureHandler: failureHandlers[failure], freshnessHandler: freshnessHandlers[freshness] };
}
export const factRegistry = new Map([
  entry('repository.identity','git','absolute repository-root path string','session-binding','unknown','always','base'),
  entry('worktree.identity','git','canonical absolute worktree path string','session-binding','blocker','always','base'),
  entry('git.branch','git','branch-name string or null for detached HEAD','every-confirmation','unknown','always','base'),
  entry('git.head','git','40-character lowercase hexadecimal commit ID','every-confirmation','blocker','always','base'),
  entry('git.changes','git','array of Git porcelain-v1 status lines','every-confirmation','blocker','always','base'),
  entry('runtime.codex-paseo','environment','status plus nullable Codex-thread and Paseo-agent identifiers','every-confirmation','unsupported','always','base'),
  entry('session.binding','caller','repository/worktree and nullable Codex-thread/Paseo-agent object','every-confirmation','blocker','always','base'),
  entry('checkpoint.frame','git','qualified absent status or committed UTF-8 snapshot content','head-bound','qualified-absence','always','base'),
  entry('openspec.runtime','osgk-preflight','structured OpenSpec version and compatibility status','invocation','unknown','openspec-target','target'),
  entry('openspec.health','osgk-preflight','structured Doctor health status','invocation','blocker','openspec-target','target'),
  entry('openspec.schema','osgk-preflight','selected schema identity and source','invocation','conflict','openspec-target','target'),
  entry('change.identity','openspec','matching selected change identity and root','invocation','conflict','openspec-change','target'),
  entry('plan.artifacts','openspec-status','ordered structured artifact inventory','invocation','unknown','openspec-change','target'),
  entry('plan.progress','openspec-apply','structured total complete remaining tasks and state','invocation','unknown','openspec-change','target'),
].map((item) => [item.id, item]));

export const supplierImplementations = Object.freeze(Object.fromEntries([...new Set([...factRegistry.values()].map(({ supplier }) => supplier))].map((supplier) => [supplier, [...factRegistry.values()].find((entry) => entry.supplier === supplier).collector])));

export function validateFactDefinition(definition, registry = factRegistry) {
  const registered = registry.get(definition.id);
  if (!registered || definition.implementation !== definition.id || registered.supplier !== definition.supplier || registered.source !== definition.source || registered.limitation !== definition.limitation || registered.valueContract !== definition.valueContract || registered.applicabilityClass !== definition.applicability || registered.freshnessClass !== definition.freshness || registered.failureClass !== definition.failure) throw Object.assign(new Error(`fact-implementation-invalid:${definition.id}`), { code: 'fact-implementation-invalid', fact: definition.id });
  return registered;
}
export function validateFactValue(id, value, registry = factRegistry) {
  const valid = registry.get(id)?.validator;
  if (!valid || !valid(value)) throw Object.assign(new Error(`fact-value-invalid:${id}`), { code: 'fact-value-invalid', fact: id });
  return value;
}
export function factValueIsFresh(id, previousDependencies, currentDependencies, registry = factRegistry) {
  const registered = registry.get(id);
  if (!registered) throw Object.assign(new Error(`fact-value-invalid:${id}`), { code: 'fact-value-invalid', fact: id });
  return registered.freshnessHandler({
    bindingChanged: JSON.stringify(previousDependencies) !== JSON.stringify(currentDependencies),
    headChanged: previousDependencies?.head !== currentDependencies?.head,
  });
}

export async function collectRegisteredFacts({ definitions, ids, context = {}, registry = factRegistry }) {
  return Promise.all(ids.map(async (id) => {
    const definition = definitions.get(id); const registered = validateFactDefinition(definition, registry);
    if (!registered.selector(context) || typeof registered.collect !== 'function') throw new Error(`fact-collector-missing:${id}`);
    const value = await registered.collect(context); validateFactValue(id, value, registry);
    return {
      schema: 'osgk-observation/v1', definition: id, value,
      ...registered.provenance({ definition }),
      freshness: definition.freshness, failure: definition.failure,
      applicability: definition.applicability, observedAt: new Date().toISOString(),
      dependencies: context.dependencies ?? {},
    };
  }));
}
export async function observeFrameFacts(root = process.cwd(), env = process.env, collectors = {}) {
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const collect = async (id, fallback) => {
    try { return await (collectors[id] ?? fallback)(); }
    catch (cause) {
      const registered = factRegistry.get(id); const error = Object.assign(new Error(`fact-supplier-failed:${id}`), { code: 'fact-supplier-failed', fact: id, cause });
      error.failureResult = registered.failureHandler([{ supplier: registered.supplier, diagnostic: cause.code ?? cause.message }]);
      throw error;
    }
  };
  const repository = await collect('repository.identity', () => git(root, ['rev-parse','--show-toplevel']));
  const worktree = await collect('worktree.identity', () => realpath(repository));
  const head = await collect('git.head', () => git(root, ['rev-parse','HEAD']));
  const branch = await collect('git.branch', () => git(root, ['branch','--show-current']));
  const changes = await collect('git.changes', () => gitLines(root, ['status','--porcelain=v1','--untracked-files=all']));
  let checkpoint = { status: 'absent', value: null };
  const snapshotRead = spawnSync('git', ['-C', root, 'show', `${head}:.osgk/governed-frame.yaml`], { encoding: 'utf8' });
  if (snapshotRead.status === 0) checkpoint = { status: 'fact', value: snapshotRead.stdout };
  else if (/does not exist|exists on disk, but not in|path .* not in/u.test(snapshotRead.stderr)) checkpoint = { status: 'absent', value: null };
  else checkpoint = { status: 'error', value: null, diagnostic: snapshotRead.stderr.trim() || `git show exited ${snapshotRead.status}` };
  const codexThread = env.CODEX_THREAD_ID ?? env.CODEX_THREAD ?? null;
  const paseoAgent = env.PASEO_AGENT_ID ?? env.PASEO_AGENT ?? null;
  const runtime = codexThread && paseoAgent ? { status: 'supported', codexThread, paseoAgent } : { status: 'unsupported', codexThread, paseoAgent };
  const observedAt = new Date().toISOString();
  const make = (definition, value, dependencies) => {
    const contract = definitions.get(definition); if (!contract) throw new Error('unknown-fact-definition');
    const registered = validateFactDefinition(contract); validateFactValue(definition, value); const provenance = registered.provenance({ definition: contract }); return { schema: 'osgk-observation/v1', definition, value, ...provenance, freshness: contract.freshness, failure: contract.failure, applicability: contract.applicability, observedAt, dependencies };
  };
  const supplied = {
    'repository.identity': [repository, { repository }],
    'worktree.identity': [worktree, { repository, worktree }],
    'git.branch': [branch || null, { worktree }],
    'git.head': [head, { worktree }],
    'git.changes': [changes, { worktree, head }],
    'runtime.codex-paseo': [runtime, { worktree }],
    'session.binding': [{ repository, worktree, codexThread, paseoAgent }, { repository, worktree }],
    'checkpoint.frame': [checkpoint, { repository, head }],
  };
  return catalog.baseSelection.map((id) => {
    const definition = definitions.get(id); const registered = validateFactDefinition(definition);
    if (!registered.selector({ change: null }) || !supplied[id]) throw new Error(`base-fact-supplier-missing:${id}`);
    return make(id, registered.projector(supplied), supplied[id][1]);
  });
}

export function observationValue(observations, id) { return observations.find(({ definition }) => definition === id)?.value; }

export async function observeTargetFacts(root, change, productionObserver = observeProduction) {
  if (!change) return [];
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8')); const observed = productionObserver(change, root); const observedAt = new Date().toISOString();
  return catalog.facts.filter((definition) => definition.applicability !== 'always' && validateFactDefinition(definition).selector({ change })).map((definition) => {
    const registered = validateFactDefinition(definition); const value = registered.projector({ observed, change });
    const supplierResults = { 'osgk-preflight': [observed.preflight], openspec: [observed.status, observed.apply], 'openspec-status': [observed.status], 'openspec-apply': [observed.apply] };
    const failed = (supplierResults[definition.supplier] ?? []).filter((result) => result && result.status !== 0);
    let failureResult = failed.length ? registered.failureHandler(failed.map(({ supplier, status, raw }) => ({ supplier, status, diagnostic: raw })).slice(0, 3)) : null;
    if (!failureResult) {
      try { validateFactValue(definition.id, value); }
      catch (error) { failureResult = registered.failureHandler([{ supplier: definition.supplier, status: 0, diagnostic: error.code ?? error.message }]); }
    }
    return { schema: 'osgk-observation/v1', definition: definition.id, value: failureResult ? null : value, ...registered.provenance({ definition }), freshness: definition.freshness, failure: definition.failure, applicability: definition.applicability, observedAt, dependencies: { change }, limitation: definition.limitation, ...(failureResult ? { failureResult } : {}) };
  });
}

export function factExecutionTrace(definition) {
  const registered = validateFactDefinition(definition);
  const registry = '.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry';
  return { implementation: definition.implementation, collector: registered.collector, selector: `${registry}.${definition.id}.selector:${registered.applicabilityClass}`, projector: `${registry}.${definition.id}.projector`, validator: `${registry}.${definition.id}.validator`, provenance: `${registry}.${definition.id}.provenance`, failure: `${registry}.${definition.id}.failureHandler:${registered.failureClass}`, freshness: `${registry}.${definition.id}.freshnessHandler:${registered.freshnessClass}`, applicability: `${registry}.${definition.id}.selector:${registered.applicabilityClass}` };
}
