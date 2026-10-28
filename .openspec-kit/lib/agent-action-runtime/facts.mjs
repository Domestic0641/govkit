import { execFileSync, spawnSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isAbsoluteIdentity } from './paths.mjs';
import process from 'node:process';
import { createHash } from 'node:crypto';
import { parseReadableYaml } from './yaml.mjs';
import { nativeContext } from './session.mjs';
import { targetCatalog, selectedTargetEvidence, branchTarget } from './targets.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';
import { splitLines, stripFinalNewline } from '../line-endings.mjs';

function git(root, args) { return stripFinalNewline(execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' })); }
function gitLines(root, args) { return splitLines(stripFinalNewline(execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }))).filter(Boolean); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function text(value) { return typeof value === 'string' && value.length > 0; }
function integer(value) { return Number.isInteger(value) && value >= 0; }
const validators = {
    'repository.identity': isAbsoluteIdentity,
    'worktree.identity': isAbsoluteIdentity,
    'git.branch': (value) => value === null || text(value),
    'git.branch-target': (value) => value === null || object(value) && value.kind === 'change' && text(value.identity),
    'git.head': (value) => typeof value === 'string' && /^[a-f0-9]{40}$/u.test(value),
    'git.changes': (value) => Array.isArray(value) && value.every((line) => typeof line === 'string' && line.length >= 3),
    'runtime.pi-paseo': (value) => object(value) && ['supported','unsupported'].includes(value.status) && ['sessionId','toolCallId'].every((key) => value[key] === null || text(value[key])),
    'session.binding': (value) => object(value) && text(value.repository) && text(value.worktree) && ['sessionId','toolCallId'].every((key) => value[key] === null || text(value[key])),
    'target.selected': (value) => object(value) && ['roadmap','improvement','change'].includes(value.kind) && text(value.identity) && typeof value.existing === 'boolean' && typeof value.archived === 'boolean' && value.localOnly === true && (value.defaultBranch === null || text(value.defaultBranch)) && ['active','archives'].every(key => Array.isArray(value[key]) && value[key].every(row => object(row) && text(row.source) && text(row.path) && text(row.worktreeRoot) && (row.observedBranch === null || text(row.observedBranch)) && /^[a-f0-9]{64}$/u.test(row.markerSha256))),
    'target.catalog': (value) => object(value) && value.schema === 'osgk-target-catalog/v1'
      && Array.isArray(value.candidates) && value.candidates.every(item => object(item)
        && ['roadmap', 'improvement', 'change'].includes(item.kind) && text(item.identity)
        && item.existing === true && ['active', 'archived', 'branch-only'].includes(item.status)
        && text(item.path) && text(item.source) && Array.isArray(item.sources)
        && item.sources.every(source => object(source) && text(source.path) && text(source.source)
          && ['active', 'archived', 'branch-only'].includes(source.status)
          && (source.worktreeRoot === undefined || text(source.worktreeRoot)
            && (source.observedBranch === null || text(source.observedBranch))))
        && (item.kind !== 'change' || text(item.branch) && typeof item.branchExists === 'boolean'
          && (item.worktree === null || text(item.worktree))))
      && (value.defaultBranch === null || text(value.defaultBranch))
      && (value.defaultWorktree === null || text(value.defaultWorktree))
      && object(value.coverage) && typeof value.coverage.complete === 'boolean'
      && text(value.coverage.limitation) && Array.isArray(value.coverage.sources)
      && value.coverage.sources.every(source => object(source) && text(source.source)
        && ['absent', 'inspected', 'partial', 'unavailable'].includes(source.status)
        && (source.diagnostic === null || text(source.diagnostic))),
    'openspec.runtime': (value) => object(value) && text(value.executable) && text(value.version) && text(value.requiredVersion) && ['ready','unsupported'].includes(value.status) && typeof value.compatible === 'boolean',
    'openspec.health': (value) => object(value) && typeof value.healthy === 'boolean' && Array.isArray(value.status),
    'openspec.schema': (value) => object(value) && ['identity','source','preflight','status','apply'].every((key) => text(value[key])) && value.identity === value.preflight && value.identity === value.status && value.identity === value.apply,
    'change.identity': (value) => object(value) && ['requested','identity','root','status','apply'].every((key) => text(value[key])) && isAbsoluteIdentity(value.root) && value.requested === value.identity && value.identity === value.status && value.identity === value.apply,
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
  'repository.identity': ['git rev-parse --show-toplevel', 'Identifies the local filesystem root, not a remote or global repository identity; grants no authority.'],
  'worktree.identity': ['realpath(repository root)', 'Identifies the canonical worktree only.'],
  'git.branch': ['git branch --show-current', 'Branch identity does not activate a phase.'],
  'git.branch-target': ['named openspec/changes/<name>/.openspec.yaml path checks for the current change branch', 'Evidence only; it does not select the target.'],
  'git.head': ['git rev-parse HEAD', 'Observed HEAD is distinct from the trusted checkpoint.'],
  'git.changes': ['git status --porcelain=v1 --untracked-files=all', 'Dirt requires semantic attribution; presence alone proves no authority.'],
  'runtime.pi-paseo': ['project-trusted pinned Pi bash context and separately observed Paseo identity', 'Native identity permits correlation only; no support or authority is inferred from environment IDs.'],
  'session.binding': ['repository, worktree and qualified native Pi session/call metadata', 'A matching binding permits lookup, not inheritance or authority.'],
  'target.selected': ['named kind/identity markers and archives in present qualified same-repository worktrees', 'Local evidence only; unseen archives remain unknown and receiving workflow admission is separate.'],
  'target.catalog': ['current checkout and present qualified same-repository registered worktree target inventory', 'Candidate identities and placement are evidence, not owner meaning or workflow readiness.'],
  'openspec.runtime': ['OpenSpec compatibility preflight', 'Runtime identity does not establish plan quality.'],
  'openspec.health': ['OpenSpec Doctor', 'Health does not establish readiness.'],
  'openspec.schema': ['OpenSpec schema diagnostics', 'Schema identity does not establish plan quality.'],
  'change.identity': ['Status and Apply Instructions', 'Identity agreement grants no authority.'],
  'plan.artifacts': ['Status artifact inventory', 'Artifact presence is structural only.'],
  'plan.progress': ['Apply task progress', 'Task state is not proof review or acceptance.'],
};

function baseProject(id) { return (context) => id === 'git.branch-target' ? context[id][0]() : context[id][0]; }
function targetProject(id) { return ({ observed, change }) => {
  if (id === 'openspec.runtime') return observed.preflight?.value ? { executable: observed.preflight.value.executable, version: observed.preflight.value.version, requiredVersion: observed.preflight.value.requiredVersion, status: observed.preflight.value.status, compatible: observed.preflight.value.ok === true } : null;
  if (id === 'openspec.health') return observed.preflight?.value?.doctor ?? null;
  if (id === 'openspec.schema') return { identity: observed.status?.value?.schemaName ?? observed.preflight?.value?.schema?.name ?? null, source: observed.preflight?.value?.schema?.source ?? null, preflight: observed.preflight?.value?.schema?.name ?? null, status: observed.status?.value?.schemaName ?? null, apply: observed.apply?.value?.schemaName ?? null };
  if (id === 'change.identity') return { requested: change, identity: observed.status?.value?.changeName ?? null, root: observed.status?.value?.changeRoot ?? null, status: observed.status?.value?.changeName ?? null, apply: observed.apply?.value?.changeName ?? null };
  if (id === 'plan.artifacts') return observed.status?.value?.artifacts ?? null;
  if (id === 'plan.progress') return observed.apply?.value?.progress ? { ...observed.apply.value.progress, state: observed.apply.value.state } : null;
  return null;
}; }
const targetOperations = Object.freeze({
  'openspec.runtime': ['preflight'],
  'openspec.health': ['preflight'],
  'openspec.schema': ['preflight','status','apply'],
  'change.identity': ['status','apply'],
  'plan.artifacts': ['status'],
  'plan.progress': ['apply'],
});
function entry(id, supplier, valueContract, freshness, failure, applicability, projection) {
  const collector = '.openspec-kit/lib/agent-action-runtime/facts.mjs#collectSelectedFacts';
  const [source, limitation] = provenanceContracts[id];
  const projector = projection === 'base' ? baseProject(id) : targetProject(id);
  return { id, supplier, source, limitation, valueContract, freshnessClass: freshness, failureClass: failure, applicabilityClass: applicability, collector, selector: applicabilityHandlers[applicability], projector, collect: async (context) => projector(context), validator: validators[id], provenance: () => ({ supplier, source, limitation }), failureHandler: failureHandlers[failure], freshnessHandler: freshnessHandlers[freshness] };
}
export const factRegistry = new Map([
  entry('repository.identity','git','absolute repository-root path string','session-binding','unknown','always','base'),
  entry('worktree.identity','git','canonical absolute worktree path string','session-binding','blocker','always','base'),
  entry('git.branch','git','branch-name string or null for detached HEAD','every-confirmation','unknown','always','base'),
  entry('git.branch-target','git','change target object for the current change branch or null','every-confirmation','unknown','always','base'),
  entry('git.head','git','40-character lowercase hexadecimal commit ID','every-confirmation','blocker','always','base'),
  entry('git.changes','git','array of Git porcelain-v1 status lines','every-confirmation','blocker','always','base'),
  entry('runtime.pi-paseo','environment','qualified Pi adapter status and nullable native session/call identities','every-confirmation','unsupported','always','base'),
  entry('session.binding','caller','repository/worktree and nullable native Pi session/call object','every-confirmation','blocker','always','base'),
  entry('target.selected','git','named local target sources and default-branch placement','invocation','blocker','always','base'),
  entry('target.catalog','git','compact governed target and placement inventory','invocation','blocker','always','base'),
  entry('openspec.runtime','osgk-preflight','structured OpenSpec version and compatibility status','invocation','unknown','openspec-target','target'),
  entry('openspec.health','osgk-preflight','structured Doctor health status','invocation','blocker','openspec-target','target'),
  entry('openspec.schema','osgk-preflight','selected schema identity and source','invocation','conflict','openspec-target','target'),
  entry('change.identity','openspec','matching selected change identity and root','invocation','conflict','openspec-change','target'),
  entry('plan.artifacts','openspec-status','ordered structured artifact inventory','invocation','unknown','openspec-change','target'),
  entry('plan.progress','openspec-apply','structured total complete remaining tasks and state','invocation','unknown','openspec-change','target'),
].map((item) => [item.id, item]));

export const supplierImplementations = Object.freeze({
  git: '.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts',
  environment: '.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts',
  caller: '.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts',
  'osgk-preflight': '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction',
  openspec: '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction',
  'openspec-status': '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction',
  'openspec-apply': '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction',
});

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
    let value; let failureResult = null;
    try { value = await registered.collect(context); validateFactValue(id, value, registry); }
    catch (error) {
      if (!context.captureFailures) throw error;
      value = null; failureResult = registered.failureHandler([{ supplier: registered.supplier, diagnostic: error.code ?? error.message }]);
    }
    return {
      schema: 'osgk-observation/v1', definition: id, value,
      definitionDigest: createHash('sha256').update(JSON.stringify({ implementation: definition.implementation, valueContract: definition.valueContract, supplier: definition.supplier, source: definition.source, freshness: definition.freshness, failure: definition.failure, applicability: definition.applicability, limitation: definition.limitation })).digest('hex'),
      ...registered.provenance({ definition }),
      freshness: definition.freshness, failure: definition.failure,
      applicability: definition.applicability, observedAt: new Date().toISOString(),
      dependencies: context.dependenciesById?.[id] ?? context.dependencies ?? {},
      ...(failureResult ? { failureResult } : {}),
    };
  }));
}
const baseFactIds = new Set(['repository.identity','worktree.identity','git.branch','git.branch-target','git.head','git.changes','runtime.pi-paseo','session.binding','target.catalog','target.selected']);
const targetFactIds = new Set(['openspec.runtime','openspec.health','openspec.schema','change.identity','plan.artifacts','plan.progress']);

async function collectBaseSources(root, env, collectors, ids, context = {}) {
  const cache = context.sourceCache ?? new Map();
  const collect = async (id, fallback) => {
    try { if (!cache.has(id)) cache.set(id, Promise.resolve().then(() => (collectors[id] ?? fallback)())); return await cache.get(id); }
    catch (cause) {
      const registered = factRegistry.get(id); const error = Object.assign(new Error(`fact-supplier-failed:${id}`), { code: 'fact-supplier-failed', fact: id, cause });
      error.failureResult = registered.failureHandler([{ supplier: registered.supplier, diagnostic: cause.code ?? cause.message }]);
      throw error;
    }
  };
  let repositoryPromise; let worktreePromise; let headPromise;
  const repository = () => repositoryPromise ??= collect('repository.identity', () => git(root, ['rev-parse','--show-toplevel']));
  const worktree = () => worktreePromise ??= collect('worktree.identity', async () => realpath(await repository()));
  const head = () => headPromise ??= collect('git.head', () => git(root, ['rev-parse','HEAD']));
  const native = context.native ?? await nativeContext(root,env);
  const sessionId = native.verified ? native.sessionId : null;
  const toolCallId = native.verified ? native.toolCallId : null;
  const runtime = { status: native.verified ? 'supported' : 'unsupported', sessionId, toolCallId };
  const supplied = {};
  for (const id of ids.filter((item) => baseFactIds.has(item))) {
    if (id === 'repository.identity') { const value = await repository(); supplied[id] = [value, { repository: value }]; }
    if (id === 'worktree.identity') { const repositoryValue = await repository(); const value = await worktree(); supplied[id] = [value, { repository: repositoryValue, worktree: value }]; }
    if (id === 'git.branch') supplied[id] = [(await collect(id, () => git(root, ['branch','--show-current']))) || null, { worktree: root }];
    if (id === 'git.branch-target') {
      const branch = (await collect('git.branch', () => git(root, ['branch','--show-current']))) || null;
      // Defer this optional observation to registered collection so failure renders unknown.
      supplied[id] = [() => collect(id, () => branchTarget(root, branch)), { worktree: root, branch }];
    }
    if (id === 'git.head') supplied[id] = [await head(), { worktree: root }];
    if (id === 'git.changes') { const headValue = await head(); supplied[id] = [await collect(id, () => gitLines(root, ['status','--porcelain=v1','--untracked-files=all'])), { worktree: root, head: headValue }]; }
    if (id === 'runtime.pi-paseo') supplied[id] = [runtime, { worktree: root }];
    if (id === 'session.binding') { const repositoryValue = await repository(); const worktreeValue = await worktree(); supplied[id] = [{ repository: repositoryValue, worktree: worktreeValue, sessionId, toolCallId }, { repository: repositoryValue, worktree: worktreeValue }]; }
    if (id === 'target.selected') supplied[id] = [await collect(id, () => selectedTargetEvidence(root, context.selectedTarget)), { repository: await repository(), worktree: await worktree(), target: context.selectedTarget }];
    if (id === 'target.catalog') supplied[id] = [await collect(id, () => targetCatalog(root)), { repository: await repository(), worktree: await worktree() }];
  }
  return supplied;
}

export async function collectSelectedFacts({ root = process.cwd(), ids, env = process.env, collectors = {}, productionObserver = observeProduction, change = null, definitions, registry = factRegistry, context = {} }) {
  if (!definitions) {
    const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
    definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  }
  const supplied = ids.some((id) => baseFactIds.has(id)) ? await collectBaseSources(root, env, collectors, ids, context) : {};
  const operations = [...new Set(ids.filter((id) => targetFactIds.has(id)).flatMap((id) => targetOperations[id] ?? []))];
  const observed = operations.length ? await productionObserver(change, root, operations) : context.observed;
  const dependenciesById = Object.fromEntries(Object.entries(supplied).map(([id, pair]) => [id, pair[1]]));
  return collectRegisteredFacts({ definitions, ids, registry, context: { ...context, ...supplied, observed, change, dependenciesById: { ...dependenciesById, ...context.dependenciesById }, dependencies: context.dependencies ?? (change ? { change } : {}), captureFailures: context.captureFailures ?? true } });
}

export async function observeFrameFacts(root = process.cwd(), env = process.env, collectors = {}, ids = null) {
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const selected = ids ?? catalog.baseSelection;
  if (selected.some((id) => !catalog.baseSelection.includes(id))) throw new Error('unknown-or-inapplicable-fact');
  return collectSelectedFacts({ root, ids: selected, env, collectors, definitions });
}

export function observationValue(observations, id) { return observations.find(({ definition }) => definition === id)?.value; }

export async function observeTargetFacts(root, change, productionObserver = observeProduction) {
  if (!change) return [];
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const ids = catalog.facts.filter((definition) => definition.applicability !== 'always' && validateFactDefinition(definition).selector({ change })).map(({ id }) => id);
  return collectSelectedFacts({ root, ids, change, productionObserver, definitions });
}

export function factExecutionTrace(definition) {
  const registered = validateFactDefinition(definition);
  const registry = '.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry';
  return { implementation: definition.implementation, collector: registered.collector, selector: `${registry}.${definition.id}.selector:${registered.applicabilityClass}`, projector: `${registry}.${definition.id}.projector`, validator: `${registry}.${definition.id}.validator`, provenance: `${registry}.${definition.id}.provenance`, failure: `${registry}.${definition.id}.failureHandler:${registered.failureClass}`, freshness: `${registry}.${definition.id}.freshnessHandler:${registered.freshnessClass}`, applicability: `${registry}.${definition.id}.selector:${registered.applicabilityClass}` };
}

export function createObservationContext(root, options={}) {
  const facts=new Map(),sourceCache=new Map(),rechecks=[];
  const collect=ids=>collectSelectedFacts({root,...options,ids,context:{sourceCache,native:options.native,selectedTarget:options.selectedTarget}});
  return {
    get:id=>facts.get(id),
    values:()=>[...facts.values()],
    rechecks,
    async ensure(ids) {
      const missing=[...new Set(ids)].filter(id=>!facts.has(id));
      for(const fact of missing.length?await collect(missing):[])facts.set(fact.definition,fact);
      return ids.map(id=>facts.get(id));
    },
    async recheck(ids,reason) {
      const current=await collectSelectedFacts({root,...options,ids,context:{sourceCache:new Map(),native:options.native,selectedTarget:options.selectedTarget}});
      const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
      const comparisons=current.map(after=>{const before=facts.get(after.definition);return {definition:after.definition,reason,before:hash(before?.value),after:hash(after.value),beforeObservedAt:before?.observedAt,afterObservedAt:after.observedAt};});
      rechecks.push(...comparisons);
      if(current.some(after=>after.failureResult||comparisons.find(c=>c.definition===after.definition).before!==hash(after.value)))throw Object.assign(new Error('current-facts-changed'),{code:'current-facts-changed',rechecks:[...rechecks]});
      return current;
    },
  };
}
