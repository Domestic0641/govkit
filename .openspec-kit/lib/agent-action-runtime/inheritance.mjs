import { createHash } from 'node:crypto';
import { factValueIsFresh } from './facts.mjs';
import { validateInheritanceInput } from './contracts.mjs';
import { fenced, renderFacts, renderRules, resolveInstructionTemplate, submissionCommand } from './template.mjs';

function digest(value) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }
function stableObservation({ observedAt, ...observation }) { return observation; }
function same(left, right) { return JSON.stringify(left) === JSON.stringify(right); }
function failureKind(observation) { return observation?.failureResult?.kind ?? null; }
function factPairs(priorRecord, observations, selected = []) {
  const stable = (item) => item ? stableObservation(item) : null;
  return selected.map((definition) => ({ definition,
    previous: stable(priorRecord?.observations?.find((item) => item.definition === definition)),
    current: stable(observations.find((item) => item.definition === definition)),
  }));
}

export function observationSetDigest(observations) {
  return digest([...observations].map(stableObservation).sort((left, right) => left.definition.localeCompare(right.definition)));
}

export function bindingDigest(binding) { return digest(binding); }
function sha(value) { return typeof value === 'string' && /^[a-f0-9]{64}$/u.test(value); }
export function validateInheritanceDecision(value) {
  return validateInheritanceInput(value);
}
export function validateInheritanceCheck(value) {
  if (value?.schema !== 'osgk-frame-inheritance-check/v1' || value.stage !== 1 || !Number.isInteger(value.acceptedRevision) || value.acceptedRevision < 1 || !sha(value.acceptedFrameDigest) || !sha(value.bindingDigest) || !sha(value.qualificationDigest) || !sha(value.observationSetDigest) || !sha(value.unchangedDigest) || !sha(value.request) || !value.previousFrame || !Array.isArray(value.keyFacts) || !Array.isArray(value.deltas) || !Array.isArray(value.blockers) || !Number.isInteger(value.unchangedCount) || typeof value.inheritanceAvailable !== 'boolean') throw Object.assign(new Error('inheritance-check-invalid'), { code: 'inheritance-check-invalid' });
  return value;
}

export function compareObservationBaseline(previous, current) {
  const before = new Map(previous.map((item) => [item.definition, item]));
  const after = new Map(current.map((item) => [item.definition, item]));
  const deltas = [];
  const unchanged = [];
  for (const id of [...new Set([...before.keys(), ...after.keys()])].sort()) {
    const prior = before.get(id); const next = after.get(id);
    if (!prior) { deltas.push({ definition: id, kind: 'added', current: stableObservation(next) }); continue; }
    if (!next) { deltas.push({ definition: id, kind: 'removed', previous: stableObservation(prior) }); continue; }
    if (prior.definitionDigest !== next.definitionDigest) { deltas.push({ definition: id, kind: 'definition-changed', previousDefinition: prior.definitionDigest, currentDefinition: next.definitionDigest }); continue; }
    const priorFailure = failureKind(prior); const nextFailure = failureKind(next);
    if (!priorFailure && nextFailure) { deltas.push({ definition: id, kind: 'newly-unavailable', previous: prior.value, currentFailure: next.failureResult }); continue; }
    if (priorFailure && !nextFailure) { deltas.push({ definition: id, kind: 'newly-available', previousFailure: prior.failureResult, current: next.value }); continue; }
    if (priorFailure !== nextFailure || !same(prior.failureResult, next.failureResult)) { deltas.push({ definition: id, kind: 'failure-changed', previousFailure: prior.failureResult, currentFailure: next.failureResult }); continue; }
    if (!same(prior.value, next.value)) { deltas.push({ definition: id, kind: 'changed', previous: prior.value, current: next.value }); continue; }
    const dependenciesChanged = !same(prior.dependencies, next.dependencies);
    if (dependenciesChanged && !factValueIsFresh(id, prior.dependencies, next.dependencies)) { deltas.push({ definition: id, kind: 'stale', previousDependencies: prior.dependencies, currentDependencies: next.dependencies }); continue; }
    unchanged.push(stableObservation(next));
  }
  return { deltas, unchangedCount: unchanged.length, unchangedDigest: digest(unchanged) };
}

export function buildInheritanceCheck({ priorRecord, observations, binding, sessionStatus, qualificationDigest, instructionContract, action = 'governance.confirm-frame' }) {
  const blockers = [];
  if (!priorRecord) blockers.push('accepted-observation-baseline-unavailable');
  if (priorRecord && JSON.stringify(priorRecord.binding) !== JSON.stringify(binding)) blockers.push('session-binding-mismatch');
  if (priorRecord?.observations?.some((item) => !item.definitionDigest)) blockers.push('observation-definition-baseline-unverifiable');
  if (priorRecord && (!priorRecord.qualificationDigest || priorRecord.qualificationDigest !== qualificationDigest)) blockers.push('qualification-identity-mismatch');
  if (sessionStatus === 'unusable') blockers.push('accepted-record-unusable');
  const targetIdentity = observations.find(({ definition }) => definition === 'change.identity');
  if (targetIdentity?.failureResult?.kind === 'conflict') blockers.push('mechanical-target-identity-conflict');
  if (instructionContract && blockers.some((blocker) => !instructionContract.automaticConditions.includes(blocker))) throw new Error('undeclared-automatic-condition');
  const comparison = priorRecord && !blockers.length ? compareObservationBaseline(priorRecord.observations, observations) : { deltas: [], unchangedCount: 0, unchangedDigest: digest([]) };
  const check = {
    schema: 'osgk-frame-inheritance-check/v1', stage: 1, action,
    acceptedRevision: priorRecord?.revision ?? 0,
    acceptedFrameDigest: priorRecord ? digest(priorRecord.frame) : null,
    bindingDigest: bindingDigest(binding), bindingStatus: blockers.includes('session-binding-mismatch') ? 'mismatch' : 'matched',
    qualificationDigest, observationSetDigest: observationSetDigest(observations),
    previousFrame: priorRecord?.frame ?? null,
    keyFacts: factPairs(priorRecord, observations, [...new Set([...(instructionContract?.stage1Facts ?? []), ...comparison.deltas.map((item) => item.definition)])]),
    ...comparison,
    inheritanceAvailable: blockers.length === 0,
    blockers,
    decision: { request: null, choices: ['inherit','requalify','operate'], command: submissionCommand('decide', instructionContract?.applicability) },
  };
  check.request = digest(check);
  check.decision.request = check.request;
  return validateInheritanceCheck(check);
}

export function renderInheritanceCheck(check, instructionContract) {
  if (!instructionContract?.procedures?.stage1) throw new Error('instruction-contract-missing');
  return resolveInstructionTemplate(instructionContract.procedures.stage1, {
    submission: `Issued request: \`${check.request}\`\n\nSubmit one JSON object with \`${submissionCommand('decide', instructionContract.applicability)}\` or standard input:\n\n${fenced({ request: check.request, decision: 'inherit', route: 'osgk-change-execute' })}\n\nIf target or authority changed, use ${JSON.stringify({ request: check.request, decision: 'requalify', reason: 'The exact changed meaning.' })}. For a pure accepted operation use ${JSON.stringify({ request: check.request, decision: 'operate' })}. Choose an actual qualified route; the example does not select one for you.`,
    'accepted-frame': fenced(check.previousFrame),
    facts: renderFacts(check.keyFacts.map((pair) => pair.current).filter(Boolean), check.keyFacts.map((pair) => pair.previous).filter(Boolean), instructionContract.presentations, check.keyFacts.map((pair) => pair.definition), check.deltas),
    rules: renderRules(instructionContract, { stage: 'stage1' }),
    'completion-marker': 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE',
  });
}
