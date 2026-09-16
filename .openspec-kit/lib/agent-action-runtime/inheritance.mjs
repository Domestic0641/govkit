import { createHash } from 'node:crypto';
import { factValueIsFresh } from './facts.mjs';
import { fenced, resolveInstructionTemplate } from './template.mjs';

function digest(value) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }
function stableObservation({ observedAt, ...observation }) { return observation; }
function same(left, right) { return JSON.stringify(left) === JSON.stringify(right); }
function failureKind(observation) { return observation?.failureResult?.kind ?? null; }
function compactFact(observation) { return observation?.failureResult ? { failure: observation.failureResult } : { value: observation?.value ?? null }; }
function factPairs(priorRecord, observations, selected = []) {
  return selected.map((definition) => {
    const previous = priorRecord?.observations?.find((item) => item.definition === definition);
    const current = observations.find((item) => item.definition === definition);
    return { definition, previous: compactFact(previous), current: compactFact(current), limitation: current?.limitation ?? previous?.limitation ?? 'No declared limitation available.' };
  });
}
function renderFactPairs(pairs, mappings, anchor) {
  const selected = mappings.filter((mapping) => mapping.anchor === anchor).map((mapping) => pairs.find((pair) => pair.definition === mapping.id)).filter(Boolean);
  return selected.length ? selected.map((pair) => `### \`${pair.definition}\`\n\n${fenced({ previous: pair.previous, current: pair.current })}\n\nUse: ${pair.limitation}`).join('\n\n') : '_No applicable selected facts._';
}

export function observationSetDigest(observations) {
  return digest([...observations].map(stableObservation).sort((left, right) => left.definition.localeCompare(right.definition)));
}

export function bindingDigest(binding) { return digest(binding); }
function sha(value) { return typeof value === 'string' && /^[a-f0-9]{64}$/u.test(value); }
export function validateInheritanceDecision(value) {
  const keys = Object.keys(value ?? {}).sort(); const expected = ['bindingDigest','compactDigest','decision','observationSetDigest','rationale','sourceRevision'].sort();
  if (JSON.stringify(keys) !== JSON.stringify(expected) || !['inherit','requalify'].includes(value.decision) || !Number.isInteger(value.sourceRevision) || value.sourceRevision < 1 || !sha(value.compactDigest) || !sha(value.observationSetDigest) || !sha(value.bindingDigest) || typeof value.rationale !== 'string' || !value.rationale) throw Object.assign(new Error('inheritance-decision-invalid'), { code: 'inheritance-decision-invalid' });
  return value;
}
export function validateInheritanceCheck(value) {
  if (value?.schema !== 'osgk-frame-inheritance-check/v1' || value.stage !== 1 || !Number.isInteger(value.acceptedRevision) || value.acceptedRevision < 1 || !sha(value.acceptedFrameDigest) || !sha(value.bindingDigest) || !sha(value.qualificationDigest) || !sha(value.observationSetDigest) || !sha(value.unchangedDigest) || !sha(value.compactDigest) || !value.previousFrame || !Array.isArray(value.keyFacts) || !Array.isArray(value.deltas) || !Array.isArray(value.blockers) || !Number.isInteger(value.unchangedCount) || typeof value.inheritanceAvailable !== 'boolean') throw Object.assign(new Error('inheritance-check-invalid'), { code: 'inheritance-check-invalid' });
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
    keyFacts: factPairs(priorRecord, observations, instructionContract?.stage1Facts),
    ...comparison,
    inheritanceAvailable: blockers.length === 0,
    blockers,
    decision: { choices: ['inherit','requalify'], command: 'osgk governance.confirm-frame decide --decision <file-or-stdin>' },
  };
  check.compactDigest = digest(check);
  return validateInheritanceCheck(check);
}

function display(value) { return typeof value === 'string' ? value : `\`${JSON.stringify(value)}\``; }
export function renderInheritanceCheck(check, instructionContract) {
  if (instructionContract?.templates?.stage1) {
    const deltas = check.deltas.length ? check.deltas.map((delta) => `### \`${delta.definition}\` — ${delta.kind}\n\n${fenced(Object.fromEntries(Object.entries(delta).filter(([key]) => !['definition','kind'].includes(key))))}`).join('\n\n') : '_No mechanical observation deltas._';
    return resolveInstructionTemplate(instructionContract.templates.stage1, {
      'previous-frame': `## Complete previous frame\n\n${fenced(check.previousFrame)}`,
      'inheritance-evidence': `## Compact prior/current factual basis\n\n${renderFactPairs(check.keyFacts, instructionContract.factMappings, 'target-evidence')}\n\n${renderFactPairs(check.keyFacts, instructionContract.factMappings, 'action-evidence')}\n\n${renderFactPairs(check.keyFacts, instructionContract.factMappings, 'authority-context')}`,
      deltas: `## Deltas\n\n${deltas}`,
      'inheritance-guidance': '## Fact-use guidance\n\nEach fact states its limitation. Facts may support applicability, identity, freshness, or contradiction checks; no fact grants permission or decides semantic inheritance.',
      'output-contract': `## Exact output\n\nReturn a structured decision containing \`decision\`, \`sourceRevision\`, \`compactDigest\`, \`observationSetDigest\`, \`bindingDigest\`, and a nonempty \`rationale\`.\n\nNext command: \`${check.decision.command}\``,
      'technical-appendix': `## Technical verification\n\n- Accepted revision: \`${check.acceptedRevision}\`\n- Accepted frame: \`${check.acceptedFrameDigest}\`\n- Binding: ${check.bindingStatus} (\`${check.bindingDigest}\`)\n- Qualification: \`${check.qualificationDigest}\`\n- Observation set: \`${check.observationSetDigest}\`\n- Unchanged: ${check.unchangedCount} (\`${check.unchangedDigest}\`)\n- Compact packet: \`${check.compactDigest}\``,
    });
  }
  const lines = [
    '# Governed-frame inheritance check', '',
    `- Accepted revision: \`${check.acceptedRevision}\``,
    `- Inheritance available: **${check.inheritanceAvailable ? 'yes' : 'no'}**`,
    `- Binding: ${check.bindingStatus} (\`${check.bindingDigest}\`)`,
    `- Qualification identity: \`${check.qualificationDigest}\``,
    `- Changed observations: ${check.deltas.length}`,
    `- Checked and unchanged: ${check.unchangedCount} (\`${check.unchangedDigest}\`)`,
    `- Observation set: \`${check.observationSetDigest}\``,
    `- Compact packet: \`${check.compactDigest}\``, '',
  ];
  if (check.blockers.length) lines.push('## Mechanical blockers', '', ...check.blockers.map((item) => `- ${item}`), '');
  if (check.deltas.length) {
    lines.push('## Changed observations', '');
    for (const delta of check.deltas) {
      lines.push(`### \`${delta.definition}\` — ${delta.kind}`, '');
      for (const [key, value] of Object.entries(delta)) if (!['definition','kind'].includes(key)) lines.push(`- ${key}: ${display(value)}`);
      lines.push('');
    }
  }
  lines.push('## Decision', '', check.inheritanceAvailable ? 'Return exactly one decision: `inherit` or `requalify`.' : 'Inheritance is unavailable. Return `requalify` to obtain full Stage 2 instructions.', '', `Next command: \`${check.decision.command}\``);
  return `${lines.join('\n')}\n`;
}
