#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { realpath } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import process from 'node:process';
import { assembleContext } from '../lib/agent-action-runtime/action.mjs';
import { observeFrameFacts, observationValue } from '../lib/agent-action-runtime/facts.mjs';
import { compareAndSwapSession, retrieveSession } from '../lib/agent-action-runtime/session.mjs';
import { renderConfirmationHeader, renderControlReturnFooter } from '../lib/agent-action-runtime/render.mjs';
import { validateResult } from '../lib/agent-action-runtime/contracts.mjs';
import { writeSnapshot } from '../lib/agent-action-runtime/snapshot.mjs';

function value(args, name) { const index = args.indexOf(name); if (index < 0 || !args[index + 1]) throw Object.assign(new Error(`missing-${name.slice(2)}`), { code: `missing-${name.slice(2)}` }); return args[index + 1]; }
async function jsonFile(args, name) { return JSON.parse(await readFile(value(args, name), 'utf8')); }
function binding(observations) {
  const current = observationValue(observations, 'session.binding');
  return { user: process.getuid ? String(process.getuid()) : process.env.USER, repository: current.repository, worktree: current.worktree, codexThread: current.codexThread, paseoAgent: current.paseoAgent };
}

export async function run(args = process.argv.slice(2), root = process.cwd()) {
  const operation = args[0]; const observations = await observeFrameFacts(root); const currentBinding = binding(observations);
  if (operation === 'retrieve') {
    const session = await retrieveSession(currentBinding); const context = await assembleContext({ root, priorRecord: session.record, observations });
    const previousHead = session.record?.observations?.find(({ definition }) => definition === 'git.head')?.value;
    const currentHead = observationValue(observations, 'git.head');
    const changed = session.record && previousHead !== currentHead;
    return { schema: 'osgk-frame-confirmation-retrieval/v1', session: { status: changed ? 'changed-git-binding' : session.status, diagnostic: changed ? 'observed HEAD changed; semantic requalification or reconstruction required' : session.diagnostic, revision: session.record?.revision ?? 0 }, binding: currentBinding, observations, context };
  }
  if (operation === 'submit') {
    const result = validateResult(await jsonFile(args, '--result')); const expectedRevision = Number(value(args, '--expected-revision'));
    const prior = await retrieveSession(currentBinding);
    if (result.sourceRevision !== expectedRevision) throw Object.assign(new Error('confirmation-source-revision-mismatch'), { code: 'confirmation-source-revision-mismatch' });
    const context = await assembleContext({ root, priorRecord: (prior.record?.revision ?? 0) === expectedRevision ? prior.record : null, observations });
    if (result.contextDigest !== context.contextDigest) throw Object.assign(new Error('confirmation-context-changed'), { code: 'confirmation-context-changed' });
    const compatibility = await jsonFile(args, '--compatibility'); const sessionStatus = await jsonFile(args, '--session-status');
    const record = { schema: 'osgk-governed-frame-record/v1', revision: expectedRevision + 1, binding: currentBinding, frame: result.resultingFrame, compatibility: { ...compatibility, authorizedSequence: result.resultingFrame.authority.sequence }, observations, semanticResult: result, sessionStatus };
    const update = await compareAndSwapSession({ binding: currentBinding, expectedRevision, record });
    return { schema: 'osgk-frame-confirmation-submission/v1', update: { status: update.status, revision: update.revision, path: update.path }, record: update.record };
  }
  if (operation === 'render-header') return { rendered: renderConfirmationHeader({ result: await jsonFile(args, '--result'), observations }) };
  if (operation === 'render-footer') return { rendered: renderControlReturnFooter({ frame: await jsonFile(args, '--frame'), observations, disposition: await jsonFile(args, '--disposition') }) };
  if (operation === 'write-snapshot') return { path: await writeSnapshot(root, await jsonFile(args, '--snapshot')) };
  throw Object.assign(new Error('unsupported-confirm-frame-operation'), { code: 'unsupported-confirm-frame-operation' });
}

if (process.argv[1] && process.argv[1].endsWith('governance-confirm-frame.mjs')) run().then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => { process.stderr.write(`${JSON.stringify({ status: 'failed', code: error.code ?? error.message })}\n`); process.exitCode = 1; });
