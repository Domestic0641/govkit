#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import process from 'node:process';
import { assembleContext } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { frameActionContract, readStructuredInput, writeAgentCliSuccess, writeCliFailure, writeCliSuccess } from '../lib/agent-action-runtime/interfaces.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';
import { deliverPacket, preservePacket, verifyRequest, inspectRequest } from '../lib/agent-action-runtime/packet.mjs';
import { buildInheritanceCheck, renderInheritanceCheck, validateInheritanceDecision } from '../lib/agent-action-runtime/inheritance.mjs';

function payloadDigest(value) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }
function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` }); return args[index + 1]; }
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}

async function runCore(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0]; const baseObservations = await observeFrameFacts(root); const currentBinding = binding(baseObservations); const change = args.includes('--change') ? value(args, '--change') : null; const observedTargetFacts = await observeTargetFacts(root, change); const targetFacts = observedTargetFacts.map(({ definition }) => definition); const observations = [...baseObservations, ...observedTargetFacts];
  const ruleApplicability = {};
  for (const [option, condition] of [['--owner-override','owner-override-triggered'],['--substantial-communication','substantial-communication-triggered']]) {
    if (args.includes(option)) ruleApplicability[condition] = value(args, option);
  }
  if (operation === 'inspect') return inspectRequest(value(args, '--request'), currentBinding);
  const structuredInput = async (name) => {
    const input = await readStructuredInput({ args, name, readFile });
    return input.value;
  };
  const stage2 = async (session, reason) => {
    const context = await assembleContext({ root, priorRecord: session.record, observations, targetFacts, ruleApplicability });
    const packet = await preservePacket(currentBinding, context); const delivery = deliverPacket(packet, context);
    return { schema: 'osgk-frame-confirmation-retrieval/v1', stage: 2, reason, session: { status: session.status, diagnostic: session.diagnostic, revision: session.record?.revision ?? 0 }, delivery };
  };
  if (operation === 'retrieve') {
    const session = await retrieveSession(currentBinding);
    if (!session.record) return stage2(session, session.status === 'unusable' ? 'accepted-record-unusable' : 'accepted-observation-baseline-unavailable');
    const currentContext = await assembleContext({ root, priorRecord: session.record, observations, targetFacts, ruleApplicability });
    const check = buildInheritanceCheck({ priorRecord: session.record, observations, binding: currentBinding, sessionStatus: session.status, qualificationDigest: currentContext.qualificationDigest, instructionContract: currentContext.instructionContract });
    if (check.blockers.length) return stage2(session, check.blockers.join(','));
    return { ...check, renderedAgent: renderInheritanceCheck(check, currentContext.instructionContract) };
  }
  if (operation === 'decide') {
    const decision = validateInheritanceDecision(await structuredInput('--decision')); const prior = await retrieveSession(currentBinding);
    if (prior.record?.semanticResult.source === 'stage-1-inheritance' && prior.record.semanticResult.contextDigest === decision.request) {
      if (prior.record.submissionDigest !== payloadDigest(decision)) throw Object.assign(new Error('changed-inheritance-replay'), { code: 'changed-inheritance-replay' });
      return { schema: 'osgk-frame-inheritance-result/v1', stage: 1, decision: 'inherit', acceptedRevision: prior.record.revision, historical: true, presentReliance: 'Fresh Stage 1 retrieval required for current reliance.', update: { status: 'exact-retry', revision: prior.record.revision, path: prior.path }, recordDigest: decision.request, rendered: frameActionContract.render.confirmation({ result: prior.record.semanticResult, observations: prior.record.observations }) };
    }
    if (!prior.record) throw Object.assign(new Error('stale-inheritance-decision'), { code: 'stale-inheritance-decision' });
    const currentContext = await assembleContext({ root, priorRecord: prior.record, observations, targetFacts, ruleApplicability });
    const check = buildInheritanceCheck({ priorRecord: prior.record, observations, binding: currentBinding, sessionStatus: prior.status, qualificationDigest: currentContext.qualificationDigest, instructionContract: currentContext.instructionContract });
    if (check.compactDigest !== decision.request) throw Object.assign(new Error('stale-inheritance-decision'), { code: 'stale-inheritance-decision' });
    if (decision.decision === 'operate') return { schema: 'osgk-frame-operation-result/v1', decision: 'operate', request: decision.request, rationale: decision.rationale, frameRevision: prior.record.revision, developmentStateChanged: false };
    if (decision.decision === 'requalify' || !check.inheritanceAvailable) return stage2(prior, decision.decision === 'requalify' ? 'agent-requested-requalification' : check.blockers.join(','));
    const semanticResult = frameActionContract.validateResult({ schema: 'osgk-frame-confirmation-result/v1', outcome: 'inherited', source: 'stage-1-inheritance', sourceRevision: prior.record.revision, contextDigest: decision.request, resultingFrame: prior.record.frame, contradictions: [] });
    const record = { ...prior.record, submissionDigest: payloadDigest(decision), revision: prior.record.revision + 1, observations, semanticResult, qualificationDigest: currentContext.qualificationDigest };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision: prior.record.revision, record });
    return { schema: 'osgk-frame-inheritance-result/v1', stage: 1, decision: 'inherit', acceptedRevision: update.revision, recovery: `Recover accepted revision ${update.revision}; do not repeat the decision.`, update: { status: update.status, revision: update.revision, path: update.path }, recordDigest: check.compactDigest, rendered: frameActionContract.render.confirmation({ result: update.record.semanticResult, observations: update.record.observations }) };
  }
  if (operation === 'submit') {
    const judgment = await structuredInput('--judgment');
    if (judgment?.outcome === 'operate') {
      if (JSON.stringify(Object.keys(judgment).sort()) !== JSON.stringify(['outcome','rationale','request']) || typeof judgment.rationale !== 'string' || !judgment.rationale) throw Object.assign(new Error('operation-result-invalid'), { code: 'operation-result-invalid' });
      const issuedPacket = await verifyRequest(judgment.request, currentBinding, process.env, frameActionContract); const current = await retrieveSession(currentBinding);
      const currentContext = await assembleContext({ root, priorRecord: current.record, observations, targetFacts, ruleApplicability });
      if (issuedPacket.contextDigest !== currentContext.contextDigest || issuedPacket.priorRevision !== (current.record?.revision ?? null)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
      return { schema: 'osgk-frame-operation-result/v1', decision: 'operate', request: judgment.request, rationale: judgment.rationale, frameRevision: current.record?.revision ?? 0, developmentStateChanged: false };
    }
    frameActionContract.validateInput(judgment);
    const issuedPacket = await verifyRequest(judgment.request, currentBinding, process.env, frameActionContract);
    const expectedRevision = issuedPacket.priorRevision ?? 0; const prior = await retrieveSession(currentBinding);
    const sectionNames = ['target','currentAction','authority']; const decisions = judgment.sections ?? [];
    if (decisions.length !== sectionNames.length || new Set(decisions.map(({ section }) => section)).size !== sectionNames.length || decisions.some(({ section, decision, rationale, ownerDecision, value: replacement }) => !sectionNames.includes(section) || !['retain','replace','unresolved'].includes(decision) || (decision === 'retain' && (!rationale || !prior.record?.frame?.[section])) || (decision === 'replace' && replacement === undefined) || (decision === 'unresolved' && (!rationale || !ownerDecision)))) throw Object.assign(new Error('section-decisions-incomplete'), { code: 'section-decisions-incomplete' });
    if (decisions.some(({ decision }) => decision === 'unresolved')) {
      if (judgment.outcome !== 'unresolved') throw Object.assign(new Error('unresolved-outcome-required'), { code: 'unresolved-outcome-required' });
      if ((prior.record?.revision ?? 0) !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
      const currentContext = await assembleContext({ root, priorRecord: prior.record, observations, targetFacts, ruleApplicability });
      if (issuedPacket.contextDigest !== currentContext.contextDigest || issuedPacket.priorRevision !== (prior.record?.revision ?? null)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
      const unresolved = decisions.filter(({ decision }) => decision === 'unresolved').map(({ section, rationale, ownerDecision }) => ({ section, reason: rationale, ownerDecision }));
      const response = { schema: 'osgk-frame-confirmation-submission/v1', status: 'unresolved', admitted: false, acceptedRevision: prior.record?.revision ?? 0, unresolved, permittedContinuation: 'Read-only work that does not rely on the unresolved meaning.' };
      response.rendered = frameActionContract.render.unresolved({ acceptedRevision: response.acceptedRevision, unresolved, permittedContinuation: response.permittedContinuation, observations, historicalRecord: prior.record });
      return response;
    }
    if (judgment.outcome === 'unresolved') throw Object.assign(new Error('unresolved-sections-required'), { code: 'unresolved-sections-required' });
    const resultingFrame = { schema: 'osgk-governed-frame/v2', ...Object.fromEntries(decisions.map(({ section, decision, value: replacement }) => [section, decision === 'retain' ? prior.record.frame[section] : replacement])) };
    if (!judgment.rationale || !resultingFrame) throw Object.assign(new Error('judgment-incomplete'), { code: 'judgment-incomplete' });
    const result = frameActionContract.validateResult({ schema: 'osgk-frame-confirmation-result/v1', outcome: judgment.outcome, source: 'agent-judgment', sourceRevision: expectedRevision, contextDigest: issuedPacket.contextDigest, resultingFrame, contradictions: judgment.contradictions ?? [] });
    if (!judgment.compatibility && !prior.record?.compatibility) throw Object.assign(new Error('compatibility-reconsideration-required'), { code: 'compatibility-reconsideration-required' });
    const projectedScope = resultingFrame.authority.scope.length ? resultingFrame.authority.scope.join('; ') : 'None';
    const compatibility = { ...(judgment.compatibility ?? prior.record.compatibility), approvedScope: projectedScope, authorizedSequence: resultingFrame.authority.authorizedSequence }; const sessionStatus = judgment.sessionStatus ?? prior.record?.sessionStatus;
    if (!sessionStatus) throw Object.assign(new Error('session-status-reconsideration-required'), { code: 'session-status-reconsideration-required' });
    const replay = prior.record?.submissionDigest === payloadDigest(judgment) && prior.record?.revision === expectedRevision + 1 && JSON.stringify(prior.record.semanticResult) === JSON.stringify(result) && JSON.stringify(prior.record.compatibility) === JSON.stringify(compatibility) && JSON.stringify(prior.record.sessionStatus) === JSON.stringify(sessionStatus);
    if (replay) {
      const renderedHistorical = frameActionContract.render.confirmation({ result: prior.record.semanticResult, observations: prior.record.observations });
      return { acceptedRevision: prior.record.revision, historical: true, presentReliance: 'Fresh qualification required.', recovery: `Retrieve accepted revision ${prior.record.revision} from ${prior.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: 'exact-retry', revision: prior.record.revision, path: prior.path }, record: prior.record, renderedHistorical };
    }
    if ((prior.record?.revision ?? 0) !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
    const context = await assembleContext({ root, priorRecord: (prior.record?.revision ?? 0) === expectedRevision ? prior.record : null, observations, targetFacts, ruleApplicability });
    if (issuedPacket.contextDigest !== result.contextDigest || result.contextDigest !== context.contextDigest || issuedPacket.priorRevision !== (expectedRevision || null)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
    const record = { schema: 'osgk-governed-frame-record/v1', submissionDigest: payloadDigest(judgment), revision: expectedRevision + 1, binding: currentBinding, frame: result.resultingFrame, compatibility, observations, qualificationDigest: context.qualificationDigest, semanticResult: result, sessionStatus };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record });
    const rendered = frameActionContract.render.confirmation({ result: update.record.semanticResult, observations: update.record.observations });
    const response = { acceptedRevision: update.revision, recovery: `Retrieve accepted revision ${update.revision} from ${update.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: update.status, revision: update.revision, path: update.path }, record: update.record, rendered };
    return response;
  }
  if (operation === 'recover') { const requested = Number(value(args, '--revision')); const session = await retrieveSession(currentBinding); if (session.record?.revision !== requested) throw Object.assign(new Error('accepted-revision-unavailable'), { code: 'accepted-revision-unavailable' }); return { acceptedRevision: requested, historical: true, presentReliance: 'Fresh qualification required.', record: session.record, renderedHistorical: frameActionContract.render.confirmation({ result: session.record.semanticResult, observations: session.record.observations }), currentObservations: observations }; }
  if (operation === 'render-header') { const source = await structuredInput('--result'); return { rendered: frameActionContract.render.confirmation({ result: source, observations }) }; }
  if (operation === 'render-footer') { const frame = await structuredInput('--frame'); const disposition = await structuredInput('--disposition'); return { rendered: frameActionContract.render.controlReturn({ frame, observations, disposition }) }; }
  if (operation === 'write-snapshot') {
    return { path: await writeSnapshot(root, await structuredInput('--snapshot')) };
  }
  throw Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' });
}

export async function run(args = process.argv.slice(2), root = process.cwd()) {
  try { return await runCore(args, root); }
  catch (error) {
    throw error;
  }
}

if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((result) => process.argv.includes('--json') ? writeCliSuccess(result) : writeAgentCliSuccess(result)).catch((error) => { writeCliFailure(error); process.exitCode = 1; });
