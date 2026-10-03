import { profileFor, classifyResult, renderFamilyAction } from './governance-family.mjs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { observeFrameFacts, observationValue } from './facts.mjs';
import { validateWorkingStateInput, validateWorkingResult } from './contracts.mjs';
import { withWorkingSession, verifyWorkingObservation, branchContextChanged, STALE } from './working-session.mjs';
import { qualifyTarget, classifyPlacement, selectedTargetEvidenceFromCatalog, selectedTargetEvidence } from './targets.mjs';
import { resolveRoute } from './routes.mjs';
import { renderFacts } from './template.mjs';
import { writeSnapshot } from './snapshot.mjs';
import { loadAction } from './action.mjs';

const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
function fail(code, detail) { throw Object.assign(new Error(code), { code, ...(detail ? { detail } : {}) }); }
function binding(facts) {
  const current = observationValue(facts, 'session.binding');
  if (!current?.codexThread || !current?.paseoAgent) fail('unsupported-session-binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, ...current };
}
function core(facts) {
  return {
    repository: observationValue(facts, 'repository.identity'),
    worktree: observationValue(facts, 'worktree.identity'),
    branch: observationValue(facts, 'git.branch'),
  };
}
function selectProcedure(definition, state) { return { ...profileFor(definition, state), definition }; }
async function sourceIdentity(root, selected) {
  const paths = [
    '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml',
    '.openspec-kit/config/agent-actions/facts.yaml',
    '.openspec-kit/config/agent-actions/schemas/governed-frame.schema.json',
    '.openspec-kit/config/agent-actions/schemas/working-state.schema.json',
    '.openspec-kit/config/agent-actions/schemas/working-state-input.schema.json',
    '.openspec-kit/config/agent-actions/schemas/working-state-record.schema.json',
    '.openspec-kit/config/agent-actions/schemas/working-confirmation-result.schema.json',
    '.openspec-kit/lib/agent-action-runtime/facts.mjs',
    '.openspec-kit/lib/agent-action-runtime/action.mjs',
    '.openspec-kit/lib/agent-action-runtime/interfaces.mjs',
    '.openspec-kit/lib/agent-action-runtime/contracts.mjs',
    '.openspec-kit/lib/agent-action-runtime/working-confirm.mjs',
    '.openspec-kit/lib/agent-action-runtime/working-session.mjs',
    '.openspec-kit/lib/agent-action-runtime/safe-files.mjs',
    '.openspec-kit/lib/agent-action-runtime/template.mjs',
    '.openspec-kit/lib/agent-action-runtime/governance-family.mjs',
    '.openspec-kit/standards/governed-routing.md',
    '.openspec-kit/standards/workflow-rules.md',
    ...Object.values(selected.definition.actions).map(action => action.path),
    ...(selected.facts.includes('target.catalog') ? [
      '.openspec-kit/lib/agent-action-runtime/targets.mjs',
      '.openspec-kit/lib/agent-action-runtime/routes.mjs',
    ] : []),
  ];
  const digest = createHash('sha256');
  for (const path of paths) digest.update(path).update(await readFile(join(root, path))).update('\0');
  return digest.digest('hex');
}
function visibleFacts(facts, selected) {
  const visible = selected.definition.actions[selected.action].visibleFacts;
  return facts.filter(fact => visible.includes(fact.definition));
}

function stateLabel(result, route) {
  const frame = result.state?.frame;
  const heading = result.status === 'established' ? 'Current governance state established.'
    : result.status === 'reassessment-required' ? `Branch context changed: ${result.recovery.previousBranch ?? 'detached HEAD'} → ${result.recovery.currentBranch ?? 'detached HEAD'}. Recorded state is comparison only.`
    : result.status === 'cleared' ? 'Current working state cleared.' : '';
  const state = result.state ? `Working mode: ${result.state.workingMode.toUpperCase()}` : 'No working state is established.';
  const meaning = frame ? `\nTarget: ${frame.target.kind} / ${frame.target.identity}\nAuthorized entry: ${frame.authority.authorizedEntry ?? 'none — discussion/inspection only'}\nAuthority evidence: ${frame.authority.provenance.join('\n')}\n${route ? `Selected entry skill: ${route.path}\n` : ''}` : '';
  return `${heading ? heading + '\n' : ''}${state}${meaning}`;
}
async function render(root, result, facts, selected, presentations) {
  const definition = selected.definition;
  const body = await renderFamilyAction(root, definition, classifyResult(result));
  const visible = result.status !== 'reassessment-required' ? visibleFacts(facts, selected) : [];
  const factText = visible.length ? `\n## Facts\n\n${selected.factPurpose}\n\n${renderFacts(visible, [], presentations)}` : '';
  return `${stateLabel(result)}\n\n${body}${factText}\n`;
}

function observation(bound, record, currentCore, facts, selected, identity) {
  return {
    schema: 'osgk-working-observation/v1', binding: bound,
    generation: record?.generation ?? 0, absent: !record, core: currentCore,
    facts, procedure: selected.letter, sourceIdentity: identity,
  };
}
async function establishmentText(root, state, placement, route, definition) {
  const warning = placement?.status === 'mismatch' ? `current branch ${placement.currentBranch ?? 'detached'}, required ${placement.requiredBranch}`
    : placement?.status === 'unknown-default' ? 'default branch placement is unknown' : '';
  const result = { status: 'established', state };
  const body = await renderFamilyAction(root, definition, classifyResult(result), { placement: warning });
  return `${stateLabel(result, route)}\n\n${body}`;
}

async function recoveryFix(root, definition, error, outcome) {
  const diagnostic = `Diagnostic: ${error.code ?? error.message}.${error.detail ? ` ${error.detail}` : ''} Known outcome: ${outcome}.`;
  try {
    const instructions = await renderFamilyAction(root, definition, `failure-${outcome}`);
    const specific = definition.failureFixes[error.code];
    return `${diagnostic}\n${specific ? specific + '\n\n' : ''}${instructions}`;
  } catch {
    // Only unavailable declared sources require an implementation-owned bootstrap.
    return `${diagnostic} Declared action sources are unavailable. Stop dependent work.`;
  }
}

export async function runWorking(args, root, input) {
  const operation = args[0] ?? 'retrieve';
  let definition, catalog;
  try { ({ action: definition, catalog } = await loadAction(root)); }
  catch (error) {
    if (!error.code && /^[a-z]+(?:-[a-z]+)*$/u.test(error.message)) error.code = error.message;
    error.fix ??= 'The action sources are invalid or unavailable. Stop dependent work and report this diagnostic; no session state or observation note was changed.';
    throw error;
  }
  const declaration = definition.operations?.[operation];
  if (!declaration) { const error = Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' }); error.fix = await recoveryFix(root, definition, error, 'unchanged'); throw error; }
  const requiredEffects = operation === 'snapshot' ? ['session-read', 'checkpoint-projection-write'] : ['session-read', 'observation-note-write', ...(['reset', 'establish'].includes(operation) ? ['session-compare-and-swap'] : [])];
  if (requiredEffects.some(effect => !definition.permittedEffects.includes(effect) || !declaration.effects.includes(effect))) { const error = Object.assign(new Error('working-effect-undeclared'), { code: 'working-effect-undeclared' }); error.fix = await recoveryFix(root, definition, error, 'unchanged'); throw error; }
  const coreIds = definition.operations.retrieve.facts;
  let facts, bound, currentCore;
  try {
    facts = await observeFrameFacts(root, process.env, {}, coreIds);
    bound = binding(facts);
    currentCore = core(facts);
  } catch (error) {
    error.detail ??= 'No session operation was entered.';
    error.fix = await recoveryFix(root, definition, error, 'uncertain');
    throw error;
  }
  let persisted = null;
  let writeAttempted = false;
  let entered = false;
  try { return await withWorkingSession({ binding: bound, run: async io => {
    entered = true;
    let record = io.record;
    const recovery = branchContextChanged(record, currentCore);
    if (record && !same(record.core, currentCore) && !recovery) fail('working-core-mismatch', 'The recorded repository/worktree does not match this verified session.');
    if (operation === 'snapshot') {
      if (recovery) fail('working-context-reassessment-required', 'Recorded branch context differs from current branch context; snapshot was not written.');
      if (record?.state?.workingMode !== 'governed') fail('accepted-frame-unavailable', 'Snapshot requires current GOVERNED state and an authorized workflow checkpoint.');
      const path = await writeSnapshot(root, { schema: 'osgk-governed-frame-snapshot/v3', frame: record.state.frame });
      return { schema: 'osgk-frame-snapshot-result/v1', path, sha256: createHash('sha256').update(await readFile(path)).digest('hex') };
    }
    let status = recovery ? 'reassessment-required' : 'observed';
    let placement;
    let route;
    if (operation === 'reset' || operation === 'establish') {
      const priorObservation = await io.readNote();
      verifyWorkingObservation(priorObservation, record, currentCore, definition);
      const priorSelected = selectProcedure(definition, recovery ? null : record?.state ?? null);
      if (priorObservation.sourceIdentity !== await sourceIdentity(root, priorSelected)) fail('working-source-context-changed', STALE);
      if (operation === 'establish') {
        if (recovery) fail('working-context-reassessment-required', 'Recorded branch context differs from current branch context; establishment was not attempted.');
        if (record?.state !== null && record) fail('establish-requires-empty-state', STALE);
        const state = validateWorkingStateInput(await input('--state'));
        if (state.workingMode === 'governed') {
          const catalog = observationValue(priorObservation.facts, 'target.catalog');
          if (!catalog) fail('target-catalog-unavailable', STALE);
          const qualification = qualifyTarget(state.frame.target, catalog, state.frame.authority.authorizedEntry);
          const frozen = selectedTargetEvidenceFromCatalog(state.frame.target, catalog);
          const fresh = await selectedTargetEvidence(root, state.frame.target);
          if (!same(frozen, fresh)) fail('selected-target-source-changed', STALE);
          if (state.frame.authority.authorizedEntry !== null) route = await resolveRoute(root, state.frame.authority.authorizedEntry);
          placement = classifyPlacement(state.frame.target, catalog, currentCore.branch, qualification);
        }
        const freshCoreFacts = await observeFrameFacts(root, process.env, {}, coreIds);
        if (!same(core(freshCoreFacts), currentCore) || !same(binding(freshCoreFacts), bound)) fail('stale-working-observation', STALE);
        record = { schema: 'osgk-working-state-record/v1', binding: bound, core: currentCore, generation: (record?.generation ?? 0) + 1, state };
        writeAttempted = true;
        await io.writeRecord(record);
        persisted = record.state === null ? 'cleared' : 'established';
        status = 'established';
      } else if (record?.state || recovery) {
        const freshCoreFacts = await observeFrameFacts(root, process.env, {}, coreIds);
        if (!same(core(freshCoreFacts), currentCore) || !same(binding(freshCoreFacts), bound)) fail('stale-working-observation', STALE);
        record = { ...record, core: currentCore, state: null, generation: record.generation + 1 };
        writeAttempted = true;
        await io.writeRecord(record);
        persisted = record.state === null ? 'cleared' : 'established';
        status = 'cleared';
      } else status = 'no-op';
    } else if (operation !== 'retrieve') fail('unsupported-confirm-frame-operation');
    try {
      const selected = selectProcedure(definition, status === 'reassessment-required' ? null : record?.state ?? null);
      const selectedFacts = selected.facts.length === coreIds.length && selected.facts.every((id, index) => id === coreIds[index])
        ? facts : await observeFrameFacts(root, process.env, {}, selected.facts);
      await io.writeNote(observation(bound, record, currentCore, selectedFacts, selected, await sourceIdentity(root, selected)));
      const result = {
        schema: 'osgk-working-confirmation-result/v1', status, state: record?.state ?? null, procedure: selected.letter,
        effects: ['sole private observation note replaced', ...(status === 'established' || status === 'cleared' ? ['accepted current state written'] : ['zero accepted-state/frame/provenance/project writes'])],
        ...(placement ? { placement } : {}),
        ...(status === 'reassessment-required' ? { recovery: { previousBranch: record.core.branch, currentBranch: currentCore.branch } } : {}),
      };
      const renderedAgent = status === 'established' ? await establishmentText(root, record.state, placement, route, definition) : await render(root, result, selectedFacts, selected, Object.fromEntries(catalog.facts.map(({ id, label, presenter, limitation, source, freshness }) => [id, { label, presenter, limitation, source, freshness }])));
      // Established JSON carries the same initial handoff as agent-facing output.
      // Continuation JSON stays compact; no handoff is persisted in session state.
      Object.defineProperty(result, 'renderedAgent', { value: renderedAgent, enumerable: ['established', 'reassessment-required'].includes(status) });
      validateWorkingResult(result);
      return result;
    } catch (error) {
      if (status === 'established' || status === 'cleared') {
        fail('working-state-persisted-context-unavailable', `Actual current state: ${JSON.stringify(record.state)}. Continuation context is unavailable (${error.code ?? error.message}).`);
      }
      throw error;
    }
  } }); } catch (error) {
    const incompatible = !entered && ['unsupported-private-schema','malformed-session-state','observation-note-invalid','wrong-session','working-core-invalid','unsafe-session-directory','unsafe-file','unsafe-directory','unsafe-file-path','unsafe-directory-path'].includes(error.code);
    const outcome = persisted ?? (incompatible ? 'incompatible' : entered && !writeAttempted ? 'unchanged' : 'uncertain');
    error.fix = await recoveryFix(root, definition, error, outcome);
    throw error;
  }
}
