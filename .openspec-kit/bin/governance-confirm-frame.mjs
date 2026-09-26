#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile, lstat } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';
import { assembleContext, loadAction } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { frameActionContract, readStructuredInput, writeAgentCliSuccess, writeActionCliFailure, writeCliSuccess } from '../lib/agent-action-runtime/interfaces.mjs';
import { deliverPacket, preservePacket, preserveStageOneInstruction, verifyRequest, inspectRequest } from '../lib/agent-action-runtime/packet.mjs';
import { buildInheritanceCheck, renderInheritanceCheck, validateInheritanceDecision } from '../lib/agent-action-runtime/inheritance.mjs';
import { resolveRoute } from '../lib/agent-action-runtime/routes.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';

function coded(code) { return Object.assign(new Error(code), { code }); }
function digest(value) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }
function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw coded(`missing-${name.slice(2)}`); return args[index + 1]; }
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}
function compact(observations) {
  return observations.map(({ definition, definitionDigest, value: observedValue, dependencies, failureResult }) => ({ schema: 'osgk-observation/v2', definition, definitionDigest, value: observedValue, dependencies, ...(failureResult ? { failureResult } : {}) }));
}
function result(record, sourceRevision, contextDigest, outcome = record.lastAccepted.outcome) {
  return frameActionContract.validateResult({ schema: 'osgk-frame-confirmation-result/v2', outcome, sourceRevision, contextDigest, frame: record.frame, route: record.lastAccepted.route });
}
function historical(record, path, observations) {
  return { schema: 'osgk-frame-confirmation-submission/v2', historical: true, acceptedRevision: record.revision, presentReliance: 'Fresh retrieval required for current reliance.', update: { status: 'exact-retry', revision: record.revision, path }, renderedHistorical: frameActionContract.render.confirmation({ result: result(record, record.revision - 1, record.lastAccepted.request), observations }) };
}

async function runCore(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0];
  const baseObservations = await observeFrameFacts(root);
  const currentBinding = binding(baseObservations);
  if (operation === 'inspect') return inspectRequest(value(args, '--request'), currentBinding);
  const session = await retrieveSession(currentBinding);
  if (session.status === 'unsupported') throw coded('unsupported-session-binding');
  if (operation === 'snapshot') {
    const definition = (await loadAction(root)).action;
    if (!definition.operations.snapshot?.effects.includes('checkpoint-projection-write')) throw coded('snapshot-effect-undeclared');
    if (!session.record?.frame) throw Object.assign(coded('accepted-frame-unavailable'), { fix: './osgk governance.confirm-frame retrieve' });
    const path = await writeSnapshot(root, { schema: 'osgk-governed-frame-snapshot/v1', frame: session.record.frame });
    const sha256 = createHash('sha256').update(await readFile(path)).digest('hex');
    return { schema: 'osgk-frame-snapshot-result/v1', path, sha256, acceptedRevision: session.record.revision };
  }
  const structuredInput = async (name) => (await readStructuredInput({ args, name, readFile })).value;
  const submittedJudgment = operation === 'submit' ? frameActionContract.validateInput(await structuredInput('--judgment')) : null;
  const issuedRequest = submittedJudgment ? await verifyRequest(submittedJudgment.request, currentBinding, process.env, frameActionContract) : null;
  const hint = args.includes('--change') ? value(args, '--change') : null;
  const acceptedTarget = session.record?.frame?.target?.identity ?? null;
  if (issuedRequest && hint && hint !== issuedRequest.targetSelection) throw coded('target-hint-conflicts-with-request');
  if (operation === 'decide' && hint && acceptedTarget && hint !== acceptedTarget) throw coded('target-hint-conflicts-with-session');
  const branch = observationValue(baseObservations, 'git.branch');
  const branchCandidate = !session.record && typeof branch === 'string' && branch.startsWith('change/') ? branch.slice('change/'.length) : null;
  const candidatePath = branchCandidate && /^[a-z0-9][a-z0-9-]*$/u.test(branchCandidate) ? join(root, 'openspec', 'changes', branchCandidate) : null;
  const candidateExists = candidatePath ? await lstat(candidatePath).then((info) => info.isDirectory(), () => false) : false;
  const target = hint ?? issuedRequest?.targetSelection ?? acceptedTarget ?? (candidateExists ? branchCandidate : null);
  const retarget = operation === 'retrieve' && hint && acceptedTarget && hint !== acceptedTarget;
  const changePath = target && /^[a-z0-9][a-z0-9-]*$/u.test(target) ? join(root, 'openspec', 'changes', target) : null;
  const changeExists = changePath ? await lstat(changePath).then((info) => info.isDirectory(), () => false) : false;
  const observedTargetFacts = changeExists ? await observeTargetFacts(root, target) : [];
  const targetFacts = observedTargetFacts.map(({ definition }) => definition);
  const observations = [...baseObservations, ...observedTargetFacts];
  const contextFor = (record) => assembleContext({ root, priorRecord: record, observations, targetFacts, targetSelection: target });
  const stage2 = async (reason) => {
    const context = await contextFor(session.record);
    const packet = await preservePacket(currentBinding, context);
    return { schema: 'osgk-frame-confirmation-retrieval/v2', stage: 2, reason, candidate: target ? `${target} (from branch ${branch})` : `none (branch ${branch ?? 'unavailable'})`, session: { status: session.status, diagnostic: session.diagnostic, revision: session.record?.revision ?? 0 }, delivery: deliverPacket(packet, context) };
  };
  if (operation === 'retrieve') {
    if (!session.record) return stage2(session.status === 'unusable' ? 'accepted-record-unusable' : 'accepted-observation-baseline-unavailable');
    if (retarget) return stage2('explicit-target-change');
    const context = await contextFor(session.record);
    const check = buildInheritanceCheck({ priorRecord: session.record, observations, binding: currentBinding, sessionStatus: session.status, qualificationDigest: context.qualificationDigest, instructionContract: context.instructionContract });
    if (check.blockers.length) return stage2(check.blockers.join(','));
    const body = renderInheritanceCheck(check, context.instructionContract);
    const delivery = await preserveStageOneInstruction(currentBinding, body);
    return { ...check, delivery, renderedAgent: `Stage 1 instruction (also saved at \`${delivery.path}\`; ${delivery.bytes} bytes; SHA-256 \`${delivery.sha256}\`). Read through \`OSGK_CONFIRM_FRAME_PACKET_COMPLETE\`.\n\n${body}` };
  }
  if (operation === 'decide') {
    const decision = validateInheritanceDecision(await structuredInput('--decision'));
    if (session.record?.lastAccepted.request === decision.request) {
      if (session.record.lastAccepted.payloadDigest !== digest(decision)) throw coded('changed-inheritance-replay');
      return historical(session.record, session.path, observations);
    }
    if (!session.record) throw coded('stale-inheritance-decision');
    const context = await contextFor(session.record);
    const check = buildInheritanceCheck({ priorRecord: session.record, observations, binding: currentBinding, sessionStatus: session.status, qualificationDigest: context.qualificationDigest, instructionContract: context.instructionContract });
    if (check.request !== decision.request) throw coded('stale-inheritance-decision');
    if (decision.decision === 'operate') return { schema: 'osgk-frame-operation-result/v2', decision: 'operate', request: decision.request, frameRevision: session.record.revision, developmentStateChanged: false };
    if (decision.decision === 'requalify' || !check.inheritanceAvailable) return stage2(decision.reason ?? check.blockers.join(','));
    const entry = await resolveRoute(root, decision.route);
    const record = { ...session.record, revision: session.record.revision + 1, observations: compact(observations), qualificationDigest: context.qualificationDigest, lastAccepted: { request: decision.request, payloadDigest: digest(decision), outcome: 'inherited', route: decision.route } };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision: session.record.revision, record });
    const confirmation = result(update.record, session.record.revision, decision.request);
    return { schema: 'osgk-frame-inheritance-result/v2', stage: 1, decision: 'inherit', acceptedRevision: update.revision, recovery: `Recover accepted revision ${update.revision}; obtain fresh confirmation before current reliance.`, update: { status: update.status, revision: update.revision, path: update.path }, rendered: frameActionContract.render.confirmation({ result: confirmation, observations, entry }), route: decision.route, entry };
  }
  if (operation === 'submit') {
    const judgment = submittedJudgment;
    const issued = issuedRequest;
    if (session.record?.lastAccepted.request === judgment.request) {
      if (session.record.lastAccepted.payloadDigest !== digest(judgment)) throw coded('changed-confirmation-replay');
      return historical(session.record, session.path, observations);
    }
    const expectedRevision = issued.priorRevision ?? 0;
    if ((session.record?.revision ?? 0) !== expectedRevision) throw coded('confirmation-source-revision-mismatch');
    const context = await contextFor(session.record);
    if (issued.contextDigest !== context.contextDigest || issued.priorRevision !== (session.record?.revision ?? null)) throw coded('confirmation-context-changed');
    if (judgment.outcome === 'operate') return { schema: 'osgk-frame-operation-result/v2', decision: 'operate', request: judgment.request, frameRevision: expectedRevision, developmentStateChanged: false };
    if (judgment.outcome === 'unresolved') {
      const response = { schema: 'osgk-frame-confirmation-submission/v2', status: 'unresolved', acceptedRevision: expectedRevision, reason: judgment.reason, ...(judgment.question ? { question: judgment.question } : {}) };
      response.rendered = frameActionContract.render.unresolved({ acceptedRevision: expectedRevision, reason: judgment.reason, question: judgment.question, observations, historicalRecord: session.record });
      return response;
    }
    if (target && judgment.frame.target.identity !== target) {
      const error = coded('frame-target-conflicts-with-request');
      error.fix = `./osgk governance.confirm-frame retrieve --change '${judgment.frame.target.identity.replaceAll("'", "'\\''")}'`;
      throw error;
    }
    if (!target) {
      const selectedPath = /^[a-z0-9][a-z0-9-]*$/u.test(judgment.frame.target.identity) ? join(root, 'openspec', 'changes', judgment.frame.target.identity) : null;
      if (selectedPath && await lstat(selectedPath).then((info) => info.isDirectory(), () => false)) throw coded('frame-target-requires-fresh-request');
    }
    const entry = await resolveRoute(root, judgment.route);
    const record = { schema: 'osgk-governed-frame-record/v2', revision: expectedRevision + 1, binding: currentBinding, frame: judgment.frame, observations: compact(observations), qualificationDigest: context.qualificationDigest, lastAccepted: { request: judgment.request, payloadDigest: digest(judgment), outcome: 'qualified', route: judgment.route } };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record });
    const confirmation = result(update.record, expectedRevision, issued.contextDigest);
    return { schema: 'osgk-frame-confirmation-submission/v2', acceptedRevision: update.revision, recovery: `Recover accepted revision ${update.revision}; obtain fresh confirmation before current reliance.`, update: { status: update.status, revision: update.revision, path: update.path }, rendered: frameActionContract.render.confirmation({ result: confirmation, observations, entry }), route: judgment.route, entry };
  }
  if (operation === 'recover') {
    const requested = Number(value(args, '--revision'));
    if (session.record?.revision !== requested) throw coded('accepted-revision-unavailable');
    return historical(session.record, session.path, observations);
  }
  if (operation === 'render-header') return { rendered: frameActionContract.render.confirmation({ result: await structuredInput('--result'), observations }) };
  if (operation === 'render-footer') return { rendered: frameActionContract.render.controlReturn({ frame: await structuredInput('--frame'), observations, disposition: await structuredInput('--disposition') }) };
  throw coded('unsupported-confirm-frame-operation');
}

export async function run(args = process.argv.slice(2), root = process.cwd()) { return runCore(args, root); }
if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((output) => process.argv.includes('--json') ? writeCliSuccess(output) : writeAgentCliSuccess(output)).catch(async (error) => { await writeActionCliFailure(error, process.cwd(), 'governance.confirm-frame'); process.exitCode = 1; });
