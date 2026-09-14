#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { realpath } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { randomUUID } from 'node:crypto';
import { assembleContext } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { renderConfirmationHeader, renderControlReturnFooter, renderUnresolvedHeader } from '../lib/agent-action-runtime/render.mjs';
import { validateJudgment, validateResult } from '../lib/agent-action-runtime/contracts.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';
import { auditEvent, deliverPacket, preservePacket, verifyPacket } from '../lib/agent-action-runtime/packet.mjs';

function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` }); return args[index + 1]; }
async function jsonFile(args, name) { return JSON.parse(await readFile(value(args, name), 'utf8')); }
async function inputDocument(args, name) {
  const index = args.indexOf(name);
  if (index >= 0 && args[index + 1]) return JSON.parse(await readFile(args[index + 1], 'utf8'));
  let text = ''; for await (const chunk of process.stdin) text += chunk;
  if (!text.trim()) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` });
  return JSON.parse(text);
}
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}

export async function recordAcceptedAudit({ response, currentBinding, correlation, root, judgment, update, rendered, writer = auditEvent }) {
  try {
    await writer(currentBinding, { event: 'accepted-result', correlation, projectRoot: root, packet: judgment.packet.packet, outcome: judgment.outcome, rationale: judgment.rationale, sections: judgment.sections, acceptedRevision: update.revision, status: update.status, rendered });
    await writer(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation: 'submit', status: 'accepted', acceptedRevision: update.revision });
  } catch (error) {
    response.audit = { status: 'failed-after-acceptance', code: error.code ?? error.message, acceptedRevision: update.revision };
  }
  return response;
}

export async function recordSnapshotAudit({ response, currentBinding, correlation, root, writer = auditEvent }) {
  try {
    await writer(currentBinding, { event: 'snapshot-written', correlation, projectRoot: root, path: response.path });
    await writer(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation: 'write-snapshot', status: 'written', path: response.path });
  } catch (error) {
    response.audit = { status: 'failed-after-snapshot', code: error.code ?? error.message, path: response.path };
  }
  return response;
}

async function runCore(args = process.argv.slice(2), root = process.cwd(), correlation = randomUUID()) {
  const operation = args[0]; const baseObservations = await observeFrameFacts(root); const currentBinding = binding(baseObservations); const change = args.includes('--change') ? value(args, '--change') : null; const observedTargetFacts = await observeTargetFacts(root, change); const targetFacts = observedTargetFacts.map(({ definition }) => definition); const observations = [...baseObservations, ...observedTargetFacts];
  if (operation === 'retrieve') {
    const session = await retrieveSession(currentBinding); const context = await assembleContext({ root, priorRecord: session.record, observations, targetFacts }); const packet = await preservePacket(currentBinding, context); const delivery = deliverPacket(packet, context);
    const previousHead = session.record?.observations?.find(({ definition }) => definition === 'git.head')?.value;
    const currentHead = observationValue(observations, 'git.head');
    const changed = session.record && previousHead !== currentHead;
    const response = { schema: 'osgk-frame-confirmation-retrieval/v1', session: { status: changed ? 'changed-git-binding' : session.status, diagnostic: changed ? 'observed HEAD changed; semantic requalification or reconstruction required' : session.diagnostic, revision: session.record?.revision ?? 0 }, delivery };
    await auditEvent(currentBinding, { event: 'packet-created', correlation, projectRoot: root, packet: packet.identity, bytes: packet.bytes, manifest: context.order });
    await auditEvent(currentBinding, { event: 'retrieval', correlation, projectRoot: root, packet: packet.identity, mode: delivery.mode, revision: response.session.revision });
    await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'retrieved' }); return response;
  }
  if (operation === 'submit') {
    const judgment = await inputDocument(args, '--judgment'); const expectedRevision = Number(value(args, '--expected-revision'));
    await auditEvent(currentBinding, { event: 'judgment-attempt', correlation, projectRoot: root, packet: judgment.packet?.packet ?? null, sourceRevision: judgment.sourceRevision ?? null, classification: judgment.classification ?? null, rationale: judgment.rationale ?? null });
    validateJudgment(judgment);
    const issuedPacket = await verifyPacket(judgment.packet, currentBinding); await auditEvent(currentBinding, { event: 'packet-verified', correlation, projectRoot: root, packet: judgment.packet.packet });
    const prior = await retrieveSession(currentBinding);
    const sectionNames = ['target','currentAction','authority','relationships','validity']; const decisions = judgment.sections ?? [];
    if (decisions.length !== sectionNames.length || new Set(decisions.map(({ section }) => section)).size !== sectionNames.length || decisions.some(({ section, decision, rationale, ownerDecision, value: replacement }) => !sectionNames.includes(section) || !['retain','replace','unresolved'].includes(decision) || (decision === 'retain' && (!rationale || !prior.record?.frame?.[section])) || (decision === 'replace' && replacement === undefined) || (decision === 'unresolved' && (!rationale || !ownerDecision)))) throw Object.assign(new Error('section-decisions-incomplete'), { code: 'section-decisions-incomplete' });
    if (decisions.some(({ decision }) => decision === 'unresolved')) {
      if (judgment.outcome !== 'unresolved') throw Object.assign(new Error('unresolved-outcome-required'), { code: 'unresolved-outcome-required' });
      if (judgment.sourceRevision !== expectedRevision || (prior.record?.revision ?? 0) !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
      const currentContext = await assembleContext({ root, priorRecord: prior.record, observations, targetFacts });
      if (issuedPacket.contextDigest !== judgment.contextDigest || judgment.contextDigest !== currentContext.contextDigest || issuedPacket.sections?.find(({ id }) => id === 'prior-record')?.value?.revision !== (expectedRevision || undefined)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
      const unresolved = decisions.filter(({ decision }) => decision === 'unresolved').map(({ section, rationale, ownerDecision }) => ({ section, reason: rationale, ownerDecision }));
      const response = { schema: 'osgk-frame-confirmation-submission/v1', status: 'unresolved', admitted: false, acceptedRevision: prior.record?.revision ?? 0, unresolved, permittedContinuation: 'Read-only work that does not rely on the unresolved meaning.' };
      response.rendered = renderUnresolvedHeader({ acceptedRevision: response.acceptedRevision, unresolved, permittedContinuation: response.permittedContinuation, observations, historicalRecord: prior.record });
      await auditEvent(currentBinding, { event: 'unresolved-result', correlation, projectRoot: root, acceptedRevision: response.acceptedRevision, unresolved });
      await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'unresolved' }); return response;
    }
    if (judgment.outcome === 'unresolved') throw Object.assign(new Error('unresolved-sections-required'), { code: 'unresolved-sections-required' });
    const resultingFrame = { schema: 'osgk-governed-frame/v1', ...Object.fromEntries(decisions.map(({ section, decision, value: replacement }) => [section, decision === 'retain' ? prior.record.frame[section] : replacement])) };
    if (!judgment.rationale || !resultingFrame) throw Object.assign(new Error('judgment-incomplete'), { code: 'judgment-incomplete' });
    const result = validateResult({ schema: 'osgk-frame-confirmation-result/v1', outcome: judgment.outcome, source: 'agent-judgment', sourceRevision: judgment.sourceRevision, contextDigest: judgment.contextDigest, resultingFrame, contradictions: judgment.contradictions ?? [] });
    if (result.sourceRevision !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
    if (!judgment.compatibility) throw Object.assign(new Error('compatibility-reconsideration-required'), { code: 'compatibility-reconsideration-required' });
    const compatibility = { ...judgment.compatibility, approvedScope: resultingFrame.authority.scope.join('; '), authorizedSequence: resultingFrame.authority.sequence }; const sessionStatus = judgment.sessionStatus;
    const replay = prior.record?.revision === expectedRevision + 1 && JSON.stringify(prior.record.semanticResult) === JSON.stringify(result) && JSON.stringify(prior.record.compatibility) === JSON.stringify(compatibility) && JSON.stringify(prior.record.sessionStatus) === JSON.stringify(sessionStatus);
    if (replay) {
      const renderedHistorical = renderConfirmationHeader({ result: prior.record.semanticResult, observations: prior.record.observations });
      await auditEvent(currentBinding, { event: 'retry', correlation, projectRoot: root, acceptedRevision: prior.record.revision, historical: true });
      await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'historical-retry' });
      return { acceptedRevision: prior.record.revision, historical: true, presentReliance: 'Fresh qualification required.', recovery: `Retrieve accepted revision ${prior.record.revision} from ${prior.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: 'exact-retry', revision: prior.record.revision, path: prior.path }, record: prior.record, renderedHistorical };
    }
    const context = await assembleContext({ root, priorRecord: (prior.record?.revision ?? 0) === expectedRevision ? prior.record : null, observations, targetFacts });
    if (issuedPacket.contextDigest !== result.contextDigest || result.contextDigest !== context.contextDigest || issuedPacket.sections?.find(({ id }) => id === 'prior-record')?.value?.revision !== (expectedRevision || undefined)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
    const record = { schema: 'osgk-governed-frame-record/v1', revision: expectedRevision + 1, binding: currentBinding, frame: result.resultingFrame, compatibility, observations, semanticResult: result, sessionStatus };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record });
    const rendered = renderConfirmationHeader({ result: update.record.semanticResult, observations: update.record.observations });
    const response = { acceptedRevision: update.revision, recovery: `Retrieve accepted revision ${update.revision} from ${update.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: update.status, revision: update.revision, path: update.path }, record: update.record, rendered };
    return recordAcceptedAudit({ response, currentBinding, correlation, root, judgment, update, rendered });
  }
  if (operation === 'recover') { const requested = Number(value(args, '--revision')); const session = await retrieveSession(currentBinding); if (session.record?.revision !== requested) throw Object.assign(new Error('accepted-revision-unavailable'), { code: 'accepted-revision-unavailable' }); const response = { acceptedRevision: requested, historical: true, presentReliance: 'Fresh qualification required.', record: session.record, renderedHistorical: renderConfirmationHeader({ result: session.record.semanticResult, observations: session.record.observations }), currentObservations: observations }; await auditEvent(currentBinding, { event: 'recovery', correlation, projectRoot: root, acceptedRevision: requested, historical: true }); await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'historical-recovery' }); return response; }
  if (operation === 'render-header') { const source = await jsonFile(args, '--result'); const response = { rendered: renderConfirmationHeader({ result: source, observations }) }; await auditEvent(currentBinding, { event: 'render-header', correlation, projectRoot: root, input: { resultSource: source.source, sourceRevision: source.sourceRevision }, output: response.rendered }); await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'rendered' }); return response; }
  if (operation === 'render-footer') { const frame = await jsonFile(args, '--frame'); const disposition = await jsonFile(args, '--disposition'); const response = { rendered: renderControlReturnFooter({ frame, observations, disposition }) }; await auditEvent(currentBinding, { event: 'render-footer', correlation, projectRoot: root, input: { target: frame.target, disposition }, output: response.rendered }); await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation, status: 'rendered' }); return response; }
  if (operation === 'write-snapshot') {
    const response = { path: await writeSnapshot(root, await jsonFile(args, '--snapshot')) };
    return recordSnapshotAudit({ response, currentBinding, correlation, root });
  }
  throw Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' });
}

export async function run(args = process.argv.slice(2), root = process.cwd()) {
  const correlation = randomUUID();
  try { return await runCore(args, root, correlation); }
  catch (error) {
    try { const observations = await observeFrameFacts(root); const currentBinding = binding(observations); await auditEvent(currentBinding, { event: 'validation-rejected', correlation, projectRoot: root, operation: args[0] ?? null, code: error.code ?? error.message }); await auditEvent(currentBinding, { event: 'command-exit', correlation, projectRoot: root, operation: args[0] ?? null, status: 'failed', code: error.code ?? error.message }); } catch {}
    throw error;
  }
}

if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => { process.stderr.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); process.exitCode = 1; });
