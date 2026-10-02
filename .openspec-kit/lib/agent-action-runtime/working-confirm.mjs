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
function fail(code, fix) { throw Object.assign(new Error(code), { code, ...(fix ? { fix } : {}) }); }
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
function section(text, title) {
  const lines = text.split('\n');
  const start = lines.findIndex(line => /^#{1,6} /u.test(line) && line.replace(/^#+ /u, '') === title);
  if (start < 0) fail('canonical-rule-section-missing');
  const depth = lines[start].match(/^#+/u)[0].length;
  let end = start + 1;
  while (end < lines.length && !new RegExp(`^#{1,${depth}} `, 'u').test(lines[end])) end++;
  return lines.slice(start, end).join('\n');
}
function selectProcedure(definition, state) {
  const selector = state?.workingMode ?? 'none';
  const selected = Object.entries(definition.procedures).find(([, value]) => value.workingMode === selector);
  if (!selected) fail('working-procedure-selection-invalid');
  return { letter: selected[0], ...selected[1] };
}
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
    selected.path,
    ...(selected.facts.includes('target.catalog') ? [
      '.openspec-kit/lib/agent-action-runtime/targets.mjs',
      '.openspec-kit/lib/agent-action-runtime/routes.mjs',
    ] : []),
  ];
  const digest = createHash('sha256');
  for (const path of paths) digest.update(path).update(await readFile(join(root, path))).update('\0');
  const body = await readFile(join(root, selected.path), 'utf8');
  const rules = await readFile(join(root, '.openspec-kit/standards/governed-routing.md'), 'utf8');
  const titles = [...new Set([...body.matchAll(/\[([^\]]+)\]\(\.\.\/\.\.\/\.\.\/standards\/governed-routing\.md#[^)]+\)/gu)].map(match => match[1]))];
  const shared = await readFile(join(root, '.openspec-kit/standards/workflow-rules.md'), 'utf8');
  for (const title of ['Questions during confirmation', 'Continuation reminder', 'Continue or stop']) digest.update(title).update(section(shared, title)).update('\0');
  for (const title of ['Confirmation procedure introduction', 'Reassess changed branch context', ...(selected.workingMode === 'none' ? ['Working after confirmation'] : ['Finish confirmation', `${selected.workingMode.toUpperCase()} instructions`]), ...titles]) digest.update(title).update(section(rules, title)).update('\0');
  return digest.digest('hex');
}
function visibleFacts(facts, selected) {
  return selected.workingMode === 'none'
    ? facts.filter(fact => !['runtime.codex-paseo', 'session.binding'].includes(fact.definition))
    : [];
}
async function render(root, result, facts, selected, presentations) {
  const rules = await readFile(join(root, '.openspec-kit/standards/governed-routing.md'), 'utf8');
  const shared = await readFile(join(root, '.openspec-kit/standards/workflow-rules.md'), 'utf8');
  const body = await readFile(join(root, selected.path), 'utf8');
  const referenced = [...new Set([...body.matchAll(/\[([^\]]+)\]\(\.\.\/\.\.\/\.\.\/standards\/governed-routing\.md#[^)]+\)/gu)].map(match => match[1]))];
  const slices = referenced.map(title => section(rules, title));
  const uniqueSlices = slices.filter((slice, index) => !slices.some((parent, other) => other !== index && parent.length > slice.length && parent.includes(slice)));
  const frame = result.state?.frame;
  const stored = frame ? `\nTarget: ${frame.target.kind}/${frame.target.identity}\nAuthorized workflow: ${frame.authority.authorizedEntry ?? 'none — discussion/inspection only'}` : '';
  const recovery = result.status === 'reassessment-required';
  const stateText = recovery
    ? `Branch context changed: ${result.recovery.previousBranch ?? 'detached HEAD'} → ${result.recovery.currentBranch ?? 'detached HEAD'}.\nRecorded working mode: ${result.state?.workingMode.toUpperCase() ?? 'none'}${stored}\nRecorded state is preserved for comparison; reassessment is required before work continues.`
    : result.status === 'cleared'
      ? 'Current working state cleared. No working state is established.'
      : result.state ? `Current working mode: ${result.state.workingMode.toUpperCase()}${stored}`
        : 'No working state is established.';
  const intro = section(rules, 'Confirmation procedure introduction').replace(/^## [^\n]+\n+/u, '').trim();
  const recoveryInstructions = recovery ? `${section(rules, 'Reassess changed branch context').replace(/^## /u, '### ')}\n\n` : '';
  const visible = visibleFacts(facts, selected);
  const factText = visible.length ? `\n\n## Facts\n\n${selected.factPurpose}\n\n${renderFacts(visible, [], presentations)}` : '';
  const instructions = result.state && !recovery ? `\n\n${modeInstructions(rules, shared, result.state.workingMode)}` : '';
  // Nest selected canonical rule sections beneath Rules, not above continuation.
  const ruleText = uniqueSlices.map(slice => {
    const depth = slice.match(/^#+/u)[0].length;
    return slice.replace(/^(#{2,6}) /gmu, (_match, hashes) => `${'#'.repeat(Math.min(6, hashes.length + 3 - depth))} `);
  }).join('\n\n');
  return `# Confirm current working state\n\n${stateText}\n\n## Procedure\n\n${intro}\n\n${recoveryInstructions}${body}${factText}\n\n## Rules\n\n${ruleText}${instructions}\n`;
}
function modeInstructions(rules, shared, mode) {
  return `## After confirmation\n\n${section(rules, 'Finish confirmation').trim()}\n\n${section(rules, `${mode.toUpperCase()} instructions`).trim()}\n\n${section(shared, 'Continuation reminder').replace(/^## /u, '### ').trim()}`;
}

function observation(bound, record, currentCore, facts, selected, identity) {
  return {
    schema: 'osgk-working-observation/v1', binding: bound,
    generation: record?.generation ?? 0, absent: !record, core: currentCore,
    facts, procedure: selected.letter, sourceIdentity: identity,
  };
}
async function establishmentText(root, state, placement, route) {
  const rules = await readFile(join(root, '.openspec-kit/standards/governed-routing.md'), 'utf8');
  const shared = await readFile(join(root, '.openspec-kit/standards/workflow-rules.md'), 'utf8');
  const governed = state.frame;
  const meaning = governed
    ? `Target: ${governed.target.kind} / ${governed.target.identity}\n${route
      ? `Authorized workflow: ${route.displayName} (${route.route})\nPurpose: ${route.purpose}\n\nInitial next action: ${route.instruction}\nThe skill checks readiness and permissions. Reconsider the frame only if it identifies a contradiction.`
      : `Authorized workflow: none — discussion/inspection only\n\nInitial next action: do not enter a lifecycle workflow. Continue only the requested discussion or inspection of this target.`}`
    : '';
  const warning = placement?.status === 'mismatch'
    ? `\nPlacement mismatch: current branch ${placement.currentBranch ?? 'detached'}, required ${placement.requiredBranch}. Stop lifecycle mutation here; use only an already qualified handoff.`
    : placement?.status === 'unknown-default' ? '\nDefault branch placement is unknown; resolve it before roadmap mutation.' : '';
  return `Current governance state established.\nWorking mode: ${state.workingMode.toUpperCase()}\n${meaning}${warning}\n\nFollow these instructions now.\n\n${modeInstructions(rules, shared, state.workingMode)}\n`;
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
  if (!declaration) fail('unsupported-confirm-frame-operation');
  const requiredEffects = operation === 'snapshot' ? ['session-read', 'checkpoint-projection-write'] : ['session-read', 'observation-note-write', ...(['reset', 'establish'].includes(operation) ? ['session-compare-and-swap'] : [])];
  if (requiredEffects.some(effect => !definition.permittedEffects.includes(effect) || !declaration.effects.includes(effect))) fail('working-effect-undeclared');
  const coreIds = definition.operations.retrieve.facts;
  const facts = await observeFrameFacts(root, process.env, {}, coreIds);
  const bound = binding(facts);
  const currentCore = core(facts);
  return withWorkingSession({ binding: bound, run: async io => {
    let record = io.record;
    const recovery = branchContextChanged(record, currentCore);
    if (record && !same(record.core, currentCore) && !recovery) fail('working-core-mismatch', 'Stop dependent work: the recorded repository/worktree does not match this verified session. Restore qualified placement or use the supported fresh-session recovery.');
    if (operation === 'snapshot') {
      if (recovery) fail('working-context-reassessment-required', 'Recorded state is preserved. Run ./osgk governance.confirm-frame and complete branch reassessment before snapshotting.');
      if (record?.state?.workingMode !== 'governed') fail('accepted-frame-unavailable', 'Snapshot requires current GOVERNED state and an authorized workflow checkpoint.');
      const path = await writeSnapshot(root, { schema: 'osgk-governed-frame-snapshot/v3', frame: record.state.frame });
      return { schema: 'osgk-frame-snapshot-result/v1', path, sha256: createHash('sha256').update(await readFile(path)).digest('hex') };
    }
    let status = recovery ? 'reassessment-required' : 'observed';
    let placement;
    let route;
    if (operation === 'reset' || operation === 'establish') {
      const priorObservation = await io.readNote();
      verifyWorkingObservation(priorObservation, record, currentCore);
      const priorSelected = selectProcedure(definition, recovery ? null : record?.state ?? null);
      if (priorObservation.sourceIdentity !== await sourceIdentity(root, priorSelected)) fail('working-source-context-changed', STALE);
      if (operation === 'establish') {
        if (recovery) fail('working-context-reassessment-required', 'Recorded state is preserved. Complete the returned reassessment and guarded reset before establishment.');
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
        await io.writeRecord(record);
        status = 'established';
      } else if (record?.state || recovery) {
        const freshCoreFacts = await observeFrameFacts(root, process.env, {}, coreIds);
        if (!same(core(freshCoreFacts), currentCore) || !same(binding(freshCoreFacts), bound)) fail('stale-working-observation', STALE);
        record = { ...record, core: currentCore, state: null, generation: record.generation + 1 };
        await io.writeRecord(record);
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
      const renderedAgent = status === 'established' ? await establishmentText(root, record.state, placement, route) : await render(root, result, selectedFacts, selected, Object.fromEntries(catalog.facts.map(({ id, label, presenter, limitation, source, freshness }) => [id, { label, presenter, limitation, source, freshness }])));
      // Established JSON carries the same initial handoff as agent-facing output.
      // Continuation JSON stays compact; no handoff is persisted in session state.
      Object.defineProperty(result, 'renderedAgent', { value: renderedAgent, enumerable: ['established', 'reassessment-required'].includes(status) });
      validateWorkingResult(result);
      return result;
    } catch (error) {
      if (status === 'established' || status === 'cleared') {
        fail('working-state-persisted-context-unavailable', `Actual current state: ${JSON.stringify(record.state)}. Continuation context or result is unavailable (${error.code ?? error.message}). Stop dependent transitions. Run ./osgk governance.confirm-frame to observe actual state and refresh its sole note; do not replay establishment or roll back.`);
      }
      throw error;
    }
  } });
}
