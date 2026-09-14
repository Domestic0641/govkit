import { execFileSync } from 'node:child_process';
import { readFile, realpath } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { parseReadableYaml } from './yaml.mjs';
import { observeProduction } from '../governance-qualification/suppliers.mjs';

function git(root, args) { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim(); }
export async function observeFrameFacts(root = process.cwd(), env = process.env) {
  const catalog = parseReadableYaml(await readFile(resolve(root, '.openspec-kit/config/agent-actions/facts.yaml'), 'utf8'));
  const definitions = new Map(catalog.facts.map((definition) => [definition.id, definition]));
  const repository = git(root, ['rev-parse','--show-toplevel']);
  const worktree = await realpath(repository);
  const head = git(root, ['rev-parse','HEAD']);
  const branch = git(root, ['branch','--show-current']);
  const changes = git(root, ['status','--porcelain=v1','--untracked-files=all']).split('\n').filter(Boolean);
  let checkpoint = { status: 'absent', value: null };
  try {
    const raw = execFileSync('git', ['-C', root, 'show', `${head}:.osgk/governed-frame.yaml`], { encoding: 'utf8', stdio: ['ignore','pipe','ignore'] });
    checkpoint = { status: 'fact', value: raw };
  } catch {}
  const codexThread = env.CODEX_THREAD_ID ?? env.CODEX_THREAD ?? null;
  const paseoAgent = env.PASEO_AGENT_ID ?? env.PASEO_AGENT ?? null;
  const runtime = codexThread && paseoAgent ? { status: 'supported', codexThread, paseoAgent } : { status: 'unsupported', codexThread, paseoAgent };
  const observedAt = new Date().toISOString();
  const make = (definition, value, dependencies) => {
    const contract = definitions.get(definition); if (!contract) throw new Error('unknown-fact-definition');
    return { schema: 'osgk-observation/v1', definition, value, supplier: contract.supplier, source: contract.source, freshness: contract.freshness, observedAt, dependencies, limitation: contract.limitation };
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
    return { schema: 'osgk-observation/v1', definition: id, value, supplier: definition.supplier, source: definition.source, freshness: definition.freshness, observedAt, dependencies: { change }, limitation: definition.limitation };
  });
}
