import { execFileSync, spawnSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from './yaml.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';

function git(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim(); }
function gitLines(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).replace(/\r?\n$/u, '').split(/\r?\n/u).filter(Boolean); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
export function validateFactValue(id, value) {
  const valid = {
    'repository.identity': () => typeof value === 'string' && value.startsWith('/'),
    'worktree.identity': () => typeof value === 'string' && value.startsWith('/'),
    'git.branch': () => value === null || typeof value === 'string',
    'git.head': () => typeof value === 'string' && /^[a-f0-9]{40}$/u.test(value),
    'git.changes': () => Array.isArray(value) && value.every((line) => typeof line === 'string' && line.length >= 3),
    'runtime.codex-paseo': () => object(value) && ['supported','unsupported'].includes(value.status),
    'session.binding': () => object(value) && ['repository','worktree','codexThread','paseoAgent'].every((key) => key in value),
    'checkpoint.frame': () => object(value) && ['fact','absent','error'].includes(value.status) && (value.status === 'fact' ? typeof value.value === 'string' : value.value === null),
    'openspec.runtime': () => value === null || object(value), 'openspec.health': () => value === null || object(value),
    'openspec.schema': () => object(value), 'change.identity': () => object(value),
    'plan.artifacts': () => value === null || Array.isArray(value), 'plan.progress': () => value === null || object(value),
  }[id];
  if (!valid || !valid()) throw Object.assign(new Error(`fact-value-invalid:${id}`), { code: 'fact-value-invalid', fact: id });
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
    validateFactValue(definition, value); return { schema: 'osgk-observation/v1', definition, value, supplier: contract.supplier, source: contract.source, freshness: contract.freshness, observedAt, dependencies, limitation: contract.limitation };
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
    if (definitions.get(id)?.applicability !== 'always' || !supplied[id]) throw new Error(`base-fact-supplier-missing:${id}`);
    return make(id, ...supplied[id]);
  });
}

export function observationValue(observations, id) { return observations.find(({ definition }) => definition === id)?.value; }

export async function observeTargetFacts(root, change) {
  if (!change) return [];
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8')); const definitions = new Map(catalog.facts.map((item) => [item.id, item]));
  const observed = observeProduction(change, root); const values = {
    'openspec.runtime': observed.preflight.value ? { executable: observed.preflight.value.executable, version: observed.preflight.value.version } : null,
    'openspec.health': observed.preflight.value?.doctor ?? null,
    'openspec.schema': { preflight: observed.preflight.value?.schema?.name ?? null, status: observed.status.value?.schemaName ?? null, apply: observed.apply.value?.schemaName ?? null },
    'change.identity': { requested: change, status: observed.status.value?.changeName ?? null, apply: observed.apply.value?.changeName ?? null },
    'plan.artifacts': observed.status.value?.artifacts ?? null,
    'plan.progress': observed.apply.value?.progress ?? null,
  }; const observedAt = new Date().toISOString();
  return catalog.facts.filter(({ applicability }) => ['openspec-target','openspec-change'].includes(applicability)).map(({ id: id }) => {
    const definition = definitions.get(id); if (!(id in values)) throw new Error(`target-fact-supplier-missing:${id}`); const value = values[id];
    validateFactValue(id, value); return { schema: 'osgk-observation/v1', definition: id, value, supplier: definition.supplier, source: definition.source, freshness: definition.freshness, observedAt, dependencies: { change }, limitation: definition.limitation };
  });
}
