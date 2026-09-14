#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { realpath } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { assembleContext } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observeTargetFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { renderConfirmationHeader, renderControlReturnFooter } from '../lib/agent-action-runtime/render.mjs';
import { validateResult } from '../lib/agent-action-runtime/contracts.mjs';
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

async function runCore(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0]; const baseObservations = await observeFrameFacts(root); const currentBinding = binding(baseObservations); const change = args.includes('--change') ? value(args, '--change') : null; const targetFacts = change ? ['openspec.runtime','openspec.health','openspec.schema','change.identity','plan.artifacts','plan.progress'] : []; const observations = [...baseObservations, ...await observeTargetFacts(root, change)];
  if (operation === 'retrieve') {
    const session = await retrieveSession(currentBinding); const context = await assembleContext({ root, priorRecord: session.record, observations, targetFacts }); const packet = await preservePacket(currentBinding, context); const delivery = deliverPacket(packet, context);
    const previousHead = session.record?.observations?.find(({ definition }) => definition === 'git.head')?.value;
    const currentHead = observationValue(observations, 'git.head');
    const changed = session.record && previousHead !== currentHead;
    const response = { schema: 'osgk-frame-confirmation-retrieval/v1', session: { status: changed ? 'changed-git-binding' : session.status, diagnostic: changed ? 'observed HEAD changed; semantic requalification or reconstruction required' : session.diagnostic, revision: session.record?.revision ?? 0 }, delivery };
    await auditEvent(currentBinding, { event: 'retrieval', projectRoot: root, packet: packet.identity, mode: delivery.mode, revision: response.session.revision }); return response;
  }
  if (operation === 'submit') {
    const judgment = await inputDocument(args, '--judgment'); const expectedRevision = Number(value(args, '--expected-revision')); const issuedPacket = await verifyPacket(judgment.packet, currentBinding); await auditEvent(currentBinding, { event: 'packet-verified', projectRoot: root, packet: judgment.packet.packet });
    const prior = await retrieveSession(currentBinding);
    if (judgment.classification === 'operate') return { schema: 'osgk-frame-confirmation-submission/v1', status: 'operate-exit', acceptedRevision: null };
    const sectionNames = ['target','currentAction','authority','relationships','validity']; const decisions = judgment.sections ?? [];
    if (decisions.length !== sectionNames.length || new Set(decisions.map(({ section }) => section)).size !== sectionNames.length || decisions.some(({ section, decision, rationale, value: replacement }) => !sectionNames.includes(section) || !['retain','replace','unresolved'].includes(decision) || (decision === 'retain' && (!rationale || !prior.record?.frame?.[section])) || (decision === 'replace' && replacement === undefined))) throw Object.assign(new Error('section-decisions-incomplete'), { code: 'section-decisions-incomplete' });
    if (decisions.some(({ decision }) => decision === 'unresolved')) {
      const unresolved = decisions.filter(({ decision }) => decision === 'unresolved').map(({ section, rationale }) => ({ section, reason: rationale, ownerDecision: `Clarify the current ${section} before consequential work.` }));
      return { schema: 'osgk-frame-confirmation-submission/v1', status: 'unresolved', admitted: false, acceptedRevision: prior.record?.revision ?? 0, unresolved, permittedContinuation: 'Read-only work that does not rely on the unresolved meaning.' };
    }
    const resultingFrame = { schema: 'osgk-governed-frame/v1', ...Object.fromEntries(decisions.map(({ section, decision, value: replacement }) => [section, decision === 'retain' ? prior.record.frame[section] : replacement])) };
    if (!judgment.rationale || !resultingFrame) throw Object.assign(new Error('judgment-incomplete'), { code: 'judgment-incomplete' });
    const result = validateResult({ schema: 'osgk-frame-confirmation-result/v1', outcome: judgment.outcome, source: 'agent-judgment', sourceRevision: judgment.sourceRevision, contextDigest: judgment.contextDigest, resultingFrame, contradictions: judgment.contradictions ?? [] });
    if (result.sourceRevision !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
    const compatibility = judgment.compatibility ?? prior.record?.compatibility; const sessionStatus = judgment.sessionStatus;
    const replay = prior.record?.revision === expectedRevision + 1 && JSON.stringify(prior.record.semanticResult) === JSON.stringify(result) && JSON.stringify(prior.record.compatibility) === JSON.stringify(compatibility) && JSON.stringify(prior.record.sessionStatus) === JSON.stringify(sessionStatus);
    if (replay) {
      const rendered = renderConfirmationHeader({ result: prior.record.semanticResult, observations: prior.record.observations });
      await auditEvent(currentBinding, { event: 'retry', projectRoot: root, acceptedRevision: prior.record.revision });
      return { acceptedRevision: prior.record.revision, recovery: `Retrieve accepted revision ${prior.record.revision} from ${prior.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: 'exact-retry', revision: prior.record.revision, path: prior.path }, record: prior.record, rendered };
    }
    const context = await assembleContext({ root, priorRecord: (prior.record?.revision ?? 0) === expectedRevision ? prior.record : null, observations, targetFacts });
    if (issuedPacket.contextDigest !== result.contextDigest || result.contextDigest !== context.contextDigest || issuedPacket.sections?.find(({ id }) => id === 'prior-record')?.value?.revision !== (expectedRevision || undefined)) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
    const record = { schema: 'osgk-governed-frame-record/v1', revision: expectedRevision + 1, binding: currentBinding, frame: result.resultingFrame, compatibility: { ...compatibility, authorizedSequence: result.resultingFrame.authority.sequence }, observations, semanticResult: result, sessionStatus };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record });
    const rendered = renderConfirmationHeader({ result: update.record.semanticResult, observations: update.record.observations });
    const response = { acceptedRevision: update.revision, recovery: `Retrieve accepted revision ${update.revision} from ${update.path}; do not apply the judgment again.`, schema: 'osgk-frame-confirmation-submission/v1', update: { status: update.status, revision: update.revision, path: update.path }, record: update.record, rendered };
    await auditEvent(currentBinding, { event: 'submission', projectRoot: root, outcome: judgment.outcome, rationale: judgment.rationale, sections: judgment.sections, acceptedRevision: update.revision, status: update.status, rendered }); return response;
  }
  if (operation === 'recover') { const requested = Number(value(args, '--revision')); const session = await retrieveSession(currentBinding); if (session.record?.revision !== requested) throw Object.assign(new Error('accepted-revision-unavailable'), { code: 'accepted-revision-unavailable' }); const response = { acceptedRevision: requested, record: session.record, rendered: renderConfirmationHeader({ result: session.record.semanticResult, observations: session.record.observations }) }; await auditEvent(currentBinding, { event: 'recovery', projectRoot: root, acceptedRevision: requested }); return response; }
  if (operation === 'render-header') { const response = { rendered: renderConfirmationHeader({ result: await jsonFile(args, '--result'), observations }) }; await auditEvent(currentBinding, { event: 'render-header', projectRoot: root }); return response; }
  if (operation === 'render-footer') { const response = { rendered: renderControlReturnFooter({ frame: await jsonFile(args, '--frame'), observations, disposition: await jsonFile(args, '--disposition') }) }; await auditEvent(currentBinding, { event: 'render-footer', projectRoot: root }); return response; }
  if (operation === 'write-snapshot') return { path: await writeSnapshot(root, await jsonFile(args, '--snapshot')) };
  throw Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' });
}

export async function run(args = process.argv.slice(2), root = process.cwd()) {
  try { return await runCore(args, root); }
  catch (error) {
    try { const observations = await observeFrameFacts(root); await auditEvent(binding(observations), { event: 'error', projectRoot: root, operation: args[0] ?? null, code: error.code ?? error.message }); } catch {}
    throw error;
  }
}

if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => { process.stderr.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); process.exitCode = 1; });
