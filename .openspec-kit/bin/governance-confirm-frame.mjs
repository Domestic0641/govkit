#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';
import { assembleContext, loadAction } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { retrieveSession, updateSession } from '../lib/agent-action-runtime/session.mjs';
import { frameActionContract, readStructuredInput, writeAgentCliSuccess, writeActionCliFailure, writeCliSuccess } from '../lib/agent-action-runtime/interfaces.mjs';
import { deliverPacket, preservePacket, verifyRequest, inspectRequest, retrievalInstruction } from '../lib/agent-action-runtime/packet.mjs';
import { resolveRoute } from '../lib/agent-action-runtime/routes.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';
import { parseReadableYaml } from '../lib/agent-action-runtime/yaml.mjs';
import { validateFrame, validatePublicSchemaValue } from '../lib/agent-action-runtime/contracts.mjs';
import { qualifyTarget, classifyPlacement } from '../lib/agent-action-runtime/targets.mjs';

function coded(code) { return Object.assign(new Error(code), { code }); }
function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw coded(`missing-${name.slice(2)}`); return args[index + 1]; }
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}
function core(observations) { return { repository: observationValue(observations, 'repository.identity'), worktree: observationValue(observations, 'worktree.identity'), branch: observationValue(observations, 'git.branch') }; }
function same(left, right) { return JSON.stringify(left) === JSON.stringify(right); }
function contextRecord(record) { return record?.frame ? { ...record, currentPacket: null } : null; }
const CORE_FACTS = ['repository.identity','worktree.identity','git.branch','runtime.codex-paseo','session.binding'];
const AMEND_FACTS = [...CORE_FACTS, 'target.catalog'];

async function runCore(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0] ?? 'retrieve';
  const definition = parseReadableYaml(await readFile(join(root, '.openspec-kit/config/agent-actions/governance.confirm-frame.yaml'), 'utf8'));
  if (definition.retrieveProcedure !== '.openspec-kit/config/agent-actions/procedures/confirm-frame-retrieve.md') throw coded('retrieve-procedure-invalid');
  if (!same(definition.operations.retrieve?.facts, CORE_FACTS) || !same(definition.operations['amend-authority']?.facts, AMEND_FACTS)) throw coded('core-fact-selection-invalid');
  const structuredInput = async (name) => (await readStructuredInput({ args, name, readFile })).value;
  if (operation === 'render-header' || operation === 'render-footer') {
    const input = await structuredInput(operation === 'render-header' ? '--result' : '--frame');
    const frame = operation === 'render-header' ? input.frame : input;
    validateFrame(frame);
    if (frame.authority.authorizedEntry !== null) await resolveRoute(root, frame.authority.authorizedEntry);
    return operation === 'render-header'
      ? { rendered: frameActionContract.render.confirmation({ result: input }) }
      : { rendered: frameActionContract.render.controlReturn({ frame, disposition: await structuredInput('--disposition') }) };
  }
  const selected = definition.operations[operation]?.facts;
  if (!selected) throw coded('unsupported-confirm-frame-operation');
  const observations = await observeFrameFacts(root, process.env, {}, selected);
  const currentBinding = binding(observations);
  if (operation === 'inspect') return inspectRequest(value(args, '--request'), currentBinding);
  const session = await retrieveSession(currentBinding);
  if (session.status === 'unsupported') throw coded('unsupported-session-binding');
  const currentCore = core(observations);
  const usable = session.record && same(session.record.core, currentCore);
  if (operation === 'retrieve') {
    const reason = !session.record ? session.status : !usable ? 'core-context-mismatch' : null;
    let result;
    if (reason) result = { schema: 'osgk-frame-retrieval/v5', result: 'requalify', reason, candidate: currentCore.branch?.startsWith('change/') ? currentCore.branch.slice(7) : null };
    else {
      if (session.record.frame && session.record.frame.authority.authorizedEntry !== null) await resolveRoute(root, session.record.frame.authority.authorizedEntry);
      result = { schema: 'osgk-frame-retrieval/v5', result: session.record.frame ? 'candidate' : 'unfinished', ...(session.record.frame ? { frame: session.record.frame } : {}), ...(session.record.currentPacket ? { unfinishedPacket: true } : {}), generation: session.record.generation, amendCommand: session.record.frame ? `./osgk governance.confirm-frame amend-authority --if-generation ${session.record.generation} --amendment -` : null };
    }
    const template = await readFile(join(root, definition.retrieveProcedure), 'utf8');
    Object.defineProperty(result, 'renderedAgent', { value: retrievalInstruction(template, result, observations) });
    return result;
  }
  if (operation === 'snapshot') {
    const action = (await loadAction(root)).action;
    if (!action.operations.snapshot?.effects.includes('checkpoint-projection-write')) throw coded('snapshot-effect-undeclared');
    if (!usable || !session.record.frame) throw Object.assign(coded('accepted-frame-unavailable'), { fix: './osgk governance.confirm-frame requalify' });
    if (session.record.frame.authority.authorizedEntry !== null) await resolveRoute(root, session.record.frame.authority.authorizedEntry);
    const path = await writeSnapshot(root, { schema: 'osgk-governed-frame-snapshot/v3', frame: session.record.frame });
    return { schema: 'osgk-frame-snapshot-result/v1', path, sha256: createHash('sha256').update(await readFile(path)).digest('hex') };
  }
  if (operation === 'amend-authority') {
    const generation = Number(value(args, '--if-generation'));
    if (!Number.isSafeInteger(generation) || generation < 1) throw coded('generation-invalid');
    const authority = await structuredInput('--amendment');
    const schema = JSON.parse(await readFile(join(root, '.openspec-kit/config/agent-actions/schemas/authority-amendment.schema.json'), 'utf8'));
    validatePublicSchemaValue(authority, schema);
    const updated = await updateSession({ binding: currentBinding, update: async (prior) => {
      if (!prior || !prior.frame || !same(prior.core, currentCore)) throw coded('authority-amendment-requires-requalification');
      if (prior.generation !== generation) throw coded('stale-frame-generation');
      const fresh = await observeFrameFacts(root, process.env, {}, definition.operations['amend-authority'].facts);
      if (!same(core(fresh), currentCore)) throw coded('confirmation-context-changed');
      const frame = validateFrame({ ...prior.frame, authority });
      const catalog = observationValue(fresh, 'target.catalog');
      const qualification = qualifyTarget(frame.target, catalog, frame.authority.authorizedEntry);
      if (frame.authority.authorizedEntry !== null) await resolveRoute(root, frame.authority.authorizedEntry);
      return { record: { ...prior, frame, generation: generation + 1, currentPacket: null }, placement: classifyPlacement(frame.target, catalog, currentCore.branch, qualification) };
    }});
    return { schema: 'osgk-authority-amendment-result/v4', status: 'updated', frame: updated.record.frame, placement: updated.placement };
  }
  const hint = args.includes('--change') ? value(args, '--change') : null;
  const branch = observationValue(observations, 'git.branch');
  const target = hint ?? session.record?.frame?.target?.identity ?? (typeof branch === 'string' && branch.startsWith('change/') ? branch.slice(7) : null);
  const contextFor = async (record, candidateHint = target) => assembleContext({ root, priorRecord: contextRecord(record), observations, targetFacts: [], candidateHint });
  if (operation === 'requalify') {
    if (!definition.operations.requalify.effects.includes('qualification-packet-write')) throw coded('qualification-packet-effect-undeclared');
    const updated = await updateSession({ binding: currentBinding, update: async (prior) => {
      if (prior && !same(prior.core, currentCore)) throw coded('confirmation-context-changed');
      const fresh = await observeFrameFacts(root, process.env, {}, definition.operations.requalify.facts);
      if (!same(core(fresh), currentCore)) throw coded('confirmation-context-changed');
      const context = await contextFor(prior);
      const packet = await preservePacket(currentBinding, context);
      const currentPacket = { identity: packet.identity, path: packet.path, instructionPath: packet.instructionPath, bytes: packet.bytes, sha256: packet.identity, candidateHint: target, generation: prior?.generation ?? 0, contextDigest: context.contextDigest };
      return { record: { schema: 'osgk-governed-frame-record/v6', generation: prior?.generation ?? 0, binding: currentBinding, frame: prior?.frame ?? null, core: currentCore, currentPacket }, delivery: deliverPacket(packet, context) };
    }});
    return { schema: 'osgk-frame-confirmation-retrieval/v3', stage: 2, reason: args.includes('--reason') ? value(args, '--reason') : 'semantic-requalification', candidate: target ? `${target} (from branch ${branch})` : `none (branch ${branch ?? 'unavailable'})`, delivery: updated.delivery };
  }
  if (operation === 'submit') {
    const judgment = frameActionContract.validateInput(await structuredInput('--judgment'));
    const updated = await updateSession({ binding: currentBinding, update: async (prior) => {
      if (!prior?.currentPacket || !same(prior.core, currentCore)) throw coded('current-qualification-unavailable');
      const packet = prior.currentPacket;
      const issued = await verifyRequest(packet.identity, currentBinding, process.env, frameActionContract, packet);
      if (packet.generation !== prior.generation || issued.priorGeneration !== prior.generation || issued.candidateHint !== packet.candidateHint || issued.contextDigest !== packet.contextDigest) throw coded('confirmation-context-changed');
      const context = await contextFor(prior, packet.candidateHint);
      if (context.contextDigest !== packet.contextDigest) throw coded('confirmation-context-changed');
      const fresh = await observeFrameFacts(root, process.env, {}, definition.operations.submit.facts);
      if (!same(core(fresh), currentCore)) throw coded('confirmation-context-changed');
      const priorCheckpoint = observations.find(({ definition: id }) => id === 'checkpoint.frame');
      const nextCheckpoint = fresh.find(({ definition: id }) => id === 'checkpoint.frame');
      if (!same(priorCheckpoint?.value, nextCheckpoint?.value) || !same(priorCheckpoint?.dependencies, nextCheckpoint?.dependencies)) throw coded('confirmation-context-changed');
      if (judgment.outcome !== 'qualified') return { record: { ...prior, currentPacket: null }, decision: judgment.outcome };
      const frame = validateFrame({ schema: 'osgk-governed-frame/v5', target: judgment.target, authority: judgment.authority });
      const catalog = observationValue(fresh, 'target.catalog');
      const qualification = qualifyTarget(frame.target, catalog, frame.authority.authorizedEntry);
      if (frame.authority.authorizedEntry !== null) await resolveRoute(root, frame.authority.authorizedEntry);
      return { record: { ...prior, frame, generation: prior.generation + 1, currentPacket: null }, decision: 'qualified', placement: classifyPlacement(frame.target, catalog, currentCore.branch, qualification) };
    }});
    if (updated.decision === 'operate') return { schema: 'osgk-frame-operation-result/v3', decision: 'operate', developmentStateChanged: false };
    if (updated.decision === 'unresolved') return { schema: 'osgk-frame-confirmation-submission/v6', status: 'unresolved', reason: judgment.reason, ...(judgment.question ? { question: judgment.question } : {}), rendered: frameActionContract.render.unresolved({ reason: judgment.reason, question: judgment.question, historicalRecord: updated.record }) };
    const confirmation = frameActionContract.validateResult({ schema: 'osgk-frame-confirmation-result/v6', outcome: 'qualified', frame: updated.record.frame });
    const placementNote = updated.placement.status === 'mismatch' ? `\n\nPlacement mismatch: current branch ${updated.placement.currentBranch ?? 'detached'}, required ${updated.placement.requiredBranch}. Stop lifecycle mutation here; use only an already qualified handoff.` : updated.placement.status === 'unknown-default' ? '\n\nDefault/main placement is unknown here. Resolve it before roadmap mutation.' : '';
    return { schema: 'osgk-frame-confirmation-submission/v6', rendered: `${frameActionContract.render.confirmation({ result: confirmation })}${placementNote}`, frame: updated.record.frame, placement: updated.placement };
  }
  throw coded('unsupported-confirm-frame-operation');
}
export async function run(args = process.argv.slice(2), root = process.cwd()) { return runCore(args, root); }
if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((output) => process.argv.includes('--json') ? writeCliSuccess(output) : writeAgentCliSuccess(output)).catch(async (error) => { await writeActionCliFailure(error, process.cwd(), 'governance.confirm-frame'); process.exitCode = 1; });
