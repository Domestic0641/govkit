import { execFileSync, spawnSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from './yaml.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';

function git(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim(); }
function gitLines(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).replace(/\r?\n$/u, '').split(/\r?\n/u).filter(Boolean); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
const validators = {
    'repository.identity': (value) => typeof value === 'string' && value.startsWith('/'),
    'worktree.identity': (value) => typeof value === 'string' && value.startsWith('/'),
    'git.branch': (value) => value === null || typeof value === 'string',
    'git.head': (value) => typeof value === 'string' && /^[a-f0-9]{40}$/u.test(value),
    'git.changes': (value) => Array.isArray(value) && value.every((line) => typeof line === 'string' && line.length >= 3),
    'runtime.codex-paseo': (value) => object(value) && ['supported','unsupported'].includes(value.status),
    'session.binding': (value) => object(value) && ['repository','worktree','codexThread','paseoAgent'].every((key) => key in value),
    'checkpoint.frame': (value) => object(value) && ['fact','absent','error'].includes(value.status) && (value.status === 'fact' ? typeof value.value === 'string' : value.value === null),
    'openspec.runtime': (value) => value === null || object(value), 'openspec.health': (value) => value === null || object(value),
    'openspec.schema': (value) => object(value), 'change.identity': (value) => object(value),
    'plan.artifacts': (value) => value === null || Array.isArray(value), 'plan.progress': (value) => value === null || object(value),
  };
const always = () => true;
const openspecTarget = ({ change }) => Boolean(change);
const openspecChange = ({ change }) => Boolean(change);
const applicabilityHandlers = { always, 'openspec-target': openspecTarget, 'openspec-change': openspecChange };
const freshnessHandlers = { 'session-binding': ({ bindingChanged }) => !bindingChanged, 'every-confirmation': () => false, 'head-bound': ({ headChanged }) => !headChanged, invocation: () => false };
const failureHandlers = Object.fromEntries(['unknown','blocker','unsupported','qualified-absence','conflict'].map((id) => [id, (diagnostic = null) => ({ kind: id, diagnostic })]));

function baseProject(id) { return (context) => context[id][0]; }
function targetProject(id) { return ({ observed, change }) => ({
  'openspec.runtime': observed.preflight.value ? { executable: observed.preflight.value.executable, version: observed.preflight.value.version } : null,
  'openspec.health': observed.preflight.value?.doctor ?? null,
  'openspec.schema': { identity: observed.status.value?.schemaName ?? observed.preflight.value?.schema?.name ?? null, source: observed.preflight.value?.schema?.source ?? null, preflight: observed.preflight.value?.schema?.name ?? null, status: observed.status.value?.schemaName ?? null, apply: observed.apply.value?.schemaName ?? null },
  'change.identity': { requested: change, identity: observed.status.value?.changeName ?? null, root: observed.status.value?.changeRoot ?? null, status: observed.status.value?.changeName ?? null, apply: observed.apply.value?.changeName ?? null },
  'plan.artifacts': observed.status.value?.artifacts ?? null,
  'plan.progress': observed.apply.value?.progress ?? null,
}[id]); }
function entry(id, supplier, applicability, projection) {
  return { id, supplier, collector: projection === 'base' ? '.openspec-kit/lib/agent-action-runtime/facts.mjs#observeFrameFacts' : '.openspec-kit/lib/governance-qualification/suppliers.mjs#observeProduction', selector: applicabilityHandlers[applicability], projector: projection === 'base' ? baseProject(id) : targetProject(id), validator: validators[id], provenance: ({ definition }) => ({ supplier: definition.supplier, source: definition.source, limitation: definition.limitation }), failure: failureHandlers, freshness: freshnessHandlers, applicability: applicabilityHandlers };
}
export const factRegistry = new Map([
  entry('repository.identity','git','always','base'), entry('worktree.identity','git','always','base'), entry('git.branch','git','always','base'), entry('git.head','git','always','base'), entry('git.changes','git','always','base'), entry('runtime.codex-paseo','environment','always','base'), entry('session.binding','caller','always','base'), entry('checkpoint.frame','git','always','base'),
  entry('openspec.runtime','osgk-preflight','openspec-target','target'), entry('openspec.health','osgk-preflight','openspec-target','target'), entry('openspec.schema','osgk-preflight','openspec-target','target'), entry('change.identity','openspec','openspec-change','target'), entry('plan.artifacts','openspec-status','openspec-change','target'), entry('plan.progress','openspec-apply','openspec-change','target'),
].map((item) => [item.id, item]));

export function validateFactDefinition(definition) {
  const registered = factRegistry.get(definition.id);
  if (!registered || definition.implementation !== definition.id || registered.supplier !== definition.supplier || !registered.applicability[definition.applicability] || !registered.freshness[definition.freshness] || !registered.failure[definition.failure]) throw Object.assign(new Error(`fact-implementation-invalid:${definition.id}`), { code: 'fact-implementation-invalid', fact: definition.id });
  return registered;
}
export function validateFactValue(id, value) {
  const valid = factRegistry.get(id)?.validator;
  if (!valid || !valid(value)) throw Object.assign(new Error(`fact-value-invalid:${id}`), { code: 'fact-value-invalid', fact: id });
  return value;
}
export async function observeFrameFacts(root = process.cwd(), env = process.env) {
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const repository = git(root, ['rev-parse','--show-toplevel']);
  const worktree = await realpath(repository);
  const head = git(root, ['rev-parse','HEAD']);
  const branch = git(root, ['branch','--show-current']);
  const changes = gitLines(root, ['status','--porcelain=v1','--untracked-files=all']);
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

export async function observeTargetFacts(root, change) {
  if (!change) return [];
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8')); const observed = observeProduction(change, root); const observedAt = new Date().toISOString();
  return catalog.facts.filter((definition) => definition.applicability !== 'always' && validateFactDefinition(definition).selector({ change })).map((definition) => {
    const registered = validateFactDefinition(definition); const value = registered.projector({ observed, change });
    validateFactValue(definition.id, value); return { schema: 'osgk-observation/v1', definition: definition.id, value, ...registered.provenance({ definition }), freshness: definition.freshness, failure: definition.failure, applicability: definition.applicability, observedAt, dependencies: { change }, limitation: definition.limitation };
  });
}

export function factExecutionTrace(definition) {
  const registered = validateFactDefinition(definition);
  const registry = '.openspec-kit/lib/agent-action-runtime/facts.mjs#factRegistry';
  return { implementation: definition.implementation, collector: registered.collector, selector: `${registry}.${definition.id}.selector:${definition.applicability}`, projector: `${registry}.${definition.id}.projector`, validator: `${registry}.${definition.id}.validator`, provenance: `${registry}.${definition.id}.provenance`, failure: `${registry}.${definition.id}.failure:${definition.failure}`, freshness: `${registry}.${definition.id}.freshness:${definition.freshness}`, applicability: `${registry}.${definition.id}.applicability:${definition.applicability}` };
}
