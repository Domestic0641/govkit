#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile, lstat } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';
import { assembleContext, loadAction } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { frameActionContract, readStructuredInput, writeAgentCliSuccess, writeActionCliFailure, writeCliSuccess } from '../lib/agent-action-runtime/interfaces.mjs';
import { deliverPacket, preservePacket, verifyRequest, inspectRequest } from '../lib/agent-action-runtime/packet.mjs';
import { resolveRoute } from '../lib/agent-action-runtime/routes.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';
import { parseReadableYaml } from '../lib/agent-action-runtime/yaml.mjs';
import { validateFrame, validatePublicSchemaValue } from '../lib/agent-action-runtime/contracts.mjs';

function coded(code) { return Object.assign(new Error(code), { code }); }
function digest(value) { return createHash('sha256').update(JSON.stringify(value)).digest('hex'); }
function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw coded(`missing-${name.slice(2)}`); return args[index + 1]; }
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}
function core(observations) { return { repository: observationValue(observations, 'repository.identity'), worktree: observationValue(observations, 'worktree.identity'), branch: observationValue(observations, 'git.branch') }; }
function same(left, right) { return JSON.stringify(left) === JSON.stringify(right); }
function mutation(operation, predecessorRevision, contractRevision, payload) { return { operation, predecessorRevision, contractRevision, payloadDigest: digest({ operation, predecessorRevision, contractRevision, payload }) }; }
function result(record, sourceRevision, contextDigest, route) { return frameActionContract.validateResult({ schema: 'osgk-frame-confirmation-result/v3', outcome: 'qualified', sourceRevision, contextDigest, frame: record.frame, route }); }
const CORE_FACTS = ['repository.identity','worktree.identity','git.branch','runtime.codex-paseo','session.binding'];

async function runCore(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0];
  const definition = parseReadableYaml(await readFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), 'utf8'));
  if (definition.retrieveProcedure !== '.openspec-kit/config/agent-actions/procedures/confirm-frame-retrieve.md') throw coded('retrieve-procedure-invalid');
  if (!same(definition.operations.retrieve?.facts, CORE_FACTS) || !same(definition.operations['amend-authority']?.facts, CORE_FACTS)) throw coded('core-fact-selection-invalid');
  const selected = definition.operations[operation]?.facts ?? (['submit','requalify','render-header','render-footer'].includes(operation) ? definition.facts : definition.operations.retrieve.facts);
  const baseObservations = await observeFrameFacts(root, process.env, {}, selected.filter((id) => !['openspec.runtime','openspec.health','openspec.schema','change.identity','plan.artifacts','plan.progress'].includes(id)));
  const currentBinding = binding(baseObservations);
  if (operation === 'inspect') return inspectRequest(value(args, '--request'), currentBinding);
  const session = await retrieveSession(currentBinding);
  if (session.status === 'unsupported') throw coded('unsupported-session-binding');
  const currentCore = core(baseObservations);
  const usable = session.record && session.record.contractRevision === definition.contractRevision && same(session.record.core, currentCore);
  if (operation === 'retrieve') {
    const hint = args.includes('--change') ? value(args, '--change') : null;
    const reason = !session.record ? session.status : session.record.contractRevision !== definition.contractRevision ? 'contract-revision-mismatch' : !same(session.record.core, currentCore) ? 'core-context-mismatch' : hint && hint !== session.record.frame.target.identity ? 'target-hint-conflicts-with-session' : null;
    if (reason) return { schema: 'osgk-frame-retrieval/v3', result: 'requalify', reason, acceptedRevision: session.record?.revision ?? 0, contractRevision: definition.contractRevision, candidate: currentCore.branch?.startsWith('change/') ? currentCore.branch.slice(7) : null, next: './osgk governance.confirm-frame requalify' + (hint ? ` --change '${hint.replaceAll("'", "'\\''")}'` : ''), instruction: 'For governed build or change work, including a question during unfinished governed work, requalify before relying on a frame. A standalone read-only explanation may proceed without requalification only if its first non-empty paragraph says "Frame: unconfirmed" and it claims no governed phase or authority and makes no change. A pure accepted operation follows its own contract. A committed frame is historical evidence for reconstruction, not current permission. If active work or this branch changes the confirmation action, runtime, procedures, frame or routing standards, or Governance, use the known reliable source directly; candidate CLI output is experimental observation only until reviewed delivery, applicable Human Acceptance, and an explicit scoped restoration decision.' };
    const instruction = await readFile(join(root, definition.retrieveProcedure), 'utf8');
    return { schema: 'osgk-frame-retrieval/v3', result: 'core-passed', acceptedRevision: session.record.revision, contractRevision: definition.contractRevision, frame: session.record.frame, ...(session.record.basis ? { basis: session.record.basis } : {}), instruction };
  }
  if (operation === 'snapshot') {
    const definition = (await loadAction(root)).action;
    if (!definition.operations.snapshot?.effects.includes('checkpoint-projection-write')) throw coded('snapshot-effect-undeclared');
    if (!session.record?.frame) throw Object.assign(coded('accepted-frame-unavailable'), { fix: './osgk governance.confirm-frame retrieve' });
    const path = await writeSnapshot(root, { schema: 'osgk-governed-frame-snapshot/v1', frame: session.record.frame });
    const sha256 = createHash('sha256').update(await readFile(path)).digest('hex');
    return { schema: 'osgk-frame-snapshot-result/v1', path, sha256, acceptedRevision: session.record.revision };
  }
  const structuredInput = async (name) => (await readStructuredInput({ args, name, readFile })).value;
  if (operation === 'amend-authority') {
    const amendment = await structuredInput('--amendment');
    const schema = JSON.parse(await readFile(join(root, '.openspec-kit/config/agent-actions/schemas/authority-amendment.schema.json'), 'utf8'));
    validatePublicSchemaValue(amendment, schema);
    if (!usable) throw Object.assign(coded('authority-amendment-requires-requalification'), { fix: './osgk governance.confirm-frame requalify' });
    validateFrame({ ...session.record.frame, authority: amendment.authority });
    const nextMutation = mutation('amend-authority', amendment.expectedRevision, amendment.expectedContractRevision, amendment);
    if (amendment.expectedContractRevision !== definition.contractRevision) throw coded('stale-contract-revision');
    if (amendment.expectedRevision !== session.record.revision && !(session.record.revision === amendment.expectedRevision + 1 && same(session.record.lastMutation, nextMutation))) throw coded('stale-session-revision');
    const record = { ...session.record, revision: amendment.expectedRevision + 1, frame: { ...session.record.frame, authority: amendment.authority }, lastMutation: nextMutation };
    const beforeWrite = async () => {
      const fresh = await observeFrameFacts(root, process.env, {}, definition.operations['amend-authority'].facts);
      if (!same(core(fresh), currentCore)) throw coded('confirmation-context-changed');
      const installed = parseReadableYaml(await readFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), 'utf8'));
      if (installed.contractRevision !== amendment.expectedContractRevision) throw coded('stale-contract-revision');
    };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision: amendment.expectedRevision, record, beforeWrite });
    return { schema: 'osgk-authority-amendment-result/v1', status: update.status, acceptedRevision: update.revision, contractRevision: definition.contractRevision, frame: update.record.frame, recovery: 'Retrieve again before current reliance.' };
  }
  const submittedJudgment = operation === 'submit' ? frameActionContract.validateInput(await structuredInput('--judgment')) : null;
  const issuedRequest = submittedJudgment ? await verifyRequest(submittedJudgment.request, currentBinding, process.env, frameActionContract) : null;
  const hint = args.includes('--change') ? value(args, '--change') : null;
  const acceptedTarget = session.record?.frame?.target?.identity ?? null;
  if (issuedRequest && hint && hint !== issuedRequest.targetSelection) throw coded('target-hint-conflicts-with-request');
  const branch = observationValue(baseObservations, 'git.branch');
  const branchCandidate = !session.record && typeof branch === 'string' && branch.startsWith('change/') ? branch.slice('change/'.length) : null;
  const candidatePath = branchCandidate && /^[a-z0-9][a-z0-9-]*$/u.test(branchCandidate) ? join(root, 'openspec', 'changes', branchCandidate) : null;
  const candidateExists = candidatePath ? await lstat(candidatePath).then((info) => info.isDirectory(), () => false) : false;
  const target = hint ?? issuedRequest?.targetSelection ?? acceptedTarget ?? (candidateExists ? branchCandidate : null);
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
  if (operation === 'requalify') {
    if (!definition.operations.requalify.effects.includes('qualification-packet-write')) throw coded('qualification-packet-effect-undeclared');
    return stage2(args.includes('--reason') ? value(args, '--reason') : (!session.record ? session.status : usable ? 'agent-requested-semantic-requalification' : 'core-or-contract-mismatch'));
  }
  if (operation === 'submit') {
    const judgment = submittedJudgment;
    const issued = issuedRequest;
    const expectedRevision = issued.priorRevision ?? 0;
    const nextMutation = mutation('submit', expectedRevision, definition.contractRevision, judgment);
    if (session.record?.revision === expectedRevision + 1) {
      if (!same(session.record.lastMutation, nextMutation)) throw coded('changed-confirmation-replay');
      return { schema: 'osgk-frame-confirmation-submission/v3', historical: true, acceptedRevision: session.record.revision, frame: session.record.frame, recovery: 'Exact retry of the accepted submission; retrieve again before current reliance.' };
    }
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
      error.fix = `./osgk governance.confirm-frame requalify --change '${judgment.frame.target.identity.replaceAll("'", "'\\''")}'`;
      throw error;
    }
    if (!target) {
      const selectedPath = /^[a-z0-9][a-z0-9-]*$/u.test(judgment.frame.target.identity) ? join(root, 'openspec', 'changes', judgment.frame.target.identity) : null;
      if (selectedPath && await lstat(selectedPath).then((info) => info.isDirectory(), () => false)) throw coded('frame-target-requires-fresh-request');
    }
    const entry = await resolveRoute(root, judgment.route);
    const record = { schema: 'osgk-governed-frame-record/v3', revision: expectedRevision + 1, contractRevision: definition.contractRevision, binding: currentBinding, frame: judgment.frame, core: currentCore, lastMutation: nextMutation };
    const beforeWrite = async () => {
      const fresh = await observeFrameFacts(root, process.env, {}, definition.operations.retrieve.facts);
      if (!same(core(fresh), currentCore)) throw coded('confirmation-context-changed');
      const installed = parseReadableYaml(await readFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), 'utf8'));
      if (installed.contractRevision !== definition.contractRevision) throw coded('stale-contract-revision');
    };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record, beforeWrite });
    const confirmation = result(update.record, expectedRevision, issued.contextDigest, judgment.route);
    return { schema: 'osgk-frame-confirmation-submission/v3', acceptedRevision: update.revision, contractRevision: definition.contractRevision, recovery: `Recover accepted revision ${update.revision}; obtain fresh confirmation before current reliance.`, update: { status: update.status, revision: update.revision, path: update.path }, rendered: frameActionContract.render.confirmation({ result: confirmation, observations, entry }), route: judgment.route, entry };
  }
  if (operation === 'recover') {
    const requested = Number(value(args, '--revision'));
    if (session.record?.revision !== requested) throw coded('accepted-revision-unavailable');
    return { schema: 'osgk-frame-recovery/v3', acceptedRevision: requested, frame: session.record.frame, presentReliance: 'Fresh retrieval required for current reliance.' };
  }
  if (operation === 'render-header') return { rendered: frameActionContract.render.confirmation({ result: await structuredInput('--result'), observations }) };
  if (operation === 'render-footer') return { rendered: frameActionContract.render.controlReturn({ frame: await structuredInput('--frame'), observations, disposition: await structuredInput('--disposition') }) };
  throw coded('unsupported-confirm-frame-operation');
}

export async function run(args = process.argv.slice(2), root = process.cwd()) { return runCore(args, root); }
if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((output) => process.argv.includes('--json') ? writeCliSuccess(output) : writeAgentCliSuccess(output)).catch(async (error) => { await writeActionCliFailure(error, process.cwd(), 'governance.confirm-frame'); process.exitCode = 1; });
