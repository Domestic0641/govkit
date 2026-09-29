import { createHash } from 'node:crypto';
import { lstat, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { runtimeRoot, bindingKey } from './session.mjs';
import { atomicPrivateWrite, existingContainedPrivatePath, privateDirectory, privateFile } from './safe-files.mjs';
import { fenced, renderFacts, renderRules, resolveInstructionTemplate, submissionCommand } from './template.mjs';
import { formatFrame } from './render.mjs';
const FRAME_PACKET_CONTRACT = Object.freeze({ id: 'governance.confirm-frame', contextSchema: 'osgk-agent-context/v1', completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE' });

export function retrievalInstruction(template, result, observations) {
  const headings = [...template.matchAll(/^## (.+)$/gmu)].map((match) => match[1]);
  if (JSON.stringify(headings) !== JSON.stringify(['Procedure', 'Facts', 'Rules'])) throw new Error('retrieve-procedure-structure-invalid');
  const candidate = result.result === 'candidate'
    ? `Candidate frame (not yet current-request authority):\n\n${formatFrame(result.frame, { candidate: true }).join('\n')}${result.unfinishedPacket ? '\n\nAn unfinished qualification exists; it grants no authority.' : ''}`
    : `No usable candidate frame. Reason: ${result.reason ?? result.result}. Branch hint: ${result.candidate ?? 'none'} (evidence only).`;
  return resolveInstructionTemplate({ text: template, anchors: ['amend-command', 'candidate', 'facts'] }, {
    'amend-command': result.amendCommand ?? 'Unavailable until a frame is qualified; use requalify when governed BUILD/CHANGE needs one.',
    candidate,
    facts: renderFacts(observations),
  });
}

export function packetText(context, request = 'REQUEST') {
  if (context.action !== 'governance.confirm-frame' || !Array.isArray(context.sections)) return `${JSON.stringify(context, null, 2)}\n${context.completionMarker}\n`;
  const byId = new Map(context.sections.map((section) => [section.id, section.value]));
  const contract = context.instructionContract;
  if (!contract?.procedures?.stage2) throw new Error('instruction-contract-missing');
  const previous = byId.get('prior-record')?.observations ?? [];
  const observations = byId.get('observations') ?? [];
  return resolveInstructionTemplate(contract.procedures.stage2, {
    submission: `Submit one semantic JSON object using \`${submissionCommand('submit', contract.applicability)}\` or standard input:\n\n${fenced({ outcome: 'qualified', target: { kind: 'change', identity: 'example-change' }, authority: { authorizedEntry: 'osgk-change-review', provenance: ['Current owner direction.'] } })}\n\nUse null authorizedEntry for discussion without lifecycle entry. For an accepted operation use ${JSON.stringify({ outcome: 'operate' })}. For unresolved meaning use ${JSON.stringify({ outcome: 'unresolved', reason: 'The specific missing meaning.', question: 'The exact owner decision, if needed.' })}. Do not copy request, schema, revision, route, or packet fields into the judgment. Unknown fields are refused.`,
    'accepted-frame': fenced(byId.get('prior-record')?.frame ?? null),
    'target-candidate': `${context.candidateHint ? `Optional hint: \`${context.candidateHint}\`.` : 'No target hint supplied.'} Interpret the newest owner request already in the conversation. The hint and branch never override it.\n\n${renderFacts(observations, previous, contract.presentations, ['target.catalog'])}`,
    facts: renderFacts(observations, previous, contract.presentations, contract.stages.stage2.facts),
    rules: renderRules(contract, { stage: 'stage2' }),
    'completion-marker': context.completionMarker,
  });
}

export async function preservePacket(binding, context, env = process.env) {
  const priorGeneration = context.sections?.find((section) => section.id === 'prior-record')?.value?.generation ?? 0;
  const metadata = { schema: context.schema, action: context.action, candidateHint: context.candidateHint, order: context.order, qualificationDigest: context.qualificationDigest, contextDigest: context.contextDigest, completionMarker: context.completionMarker, priorGeneration, contextHash: createHash('sha256').update(JSON.stringify(context)).digest('hex') };
  const canonicalBody = packetText(context);
  const identity = context.action === FRAME_PACKET_CONTRACT.id
    ? createHash('sha256').update(canonicalBody).update(JSON.stringify(metadata)).digest('hex')
    : createHash('sha256').update(canonicalBody).digest('hex');
  const body = packetText(context, identity);
  const text = context.action === FRAME_PACKET_CONTRACT.id ? `${body}\n<!-- OSGK_PACKET_METADATA_BEGIN -->\n${fenced(metadata)}\n<!-- OSGK_PACKET_METADATA_END -->\n${fenced(context)}\n${context.completionMarker}\n` : body;
  const directory = join(runtimeRoot(env), 'packets', bindingKey(binding)); await privateDirectory(directory);
  const path = join(directory, `${identity}.packet`);
  try { await lstat(path); await privateFile(path); if (await readFile(path, 'utf8') !== text) throw Object.assign(new Error('packet-content-conflict'), { code: 'packet-content-conflict' }); }
  catch (error) { if (error.code !== 'ENOENT') throw error; await atomicPrivateWrite(directory, path, text); }
  let instructionPath = path;
  if (context.action === FRAME_PACKET_CONTRACT.id) {
    instructionPath = join(directory, `${identity}.md`);
    try { await lstat(instructionPath); await privateFile(instructionPath); if (await readFile(instructionPath, 'utf8') !== body) throw new Error('packet-content-conflict'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; await atomicPrivateWrite(directory, instructionPath, body); }
  }
  return { identity, path, instructionPath, body, bytes: Buffer.byteLength(text), text };
}
export function deliverPacket(packet, context) {
  if (context.action !== FRAME_PACKET_CONTRACT.id) return { mode: 'file', action: context.action, packet: packet.identity, path: packet.path, bytes: packet.bytes, sha256: packet.identity, manifest: context.order, expectedMarker: context.completionMarker, instruction: 'Read this exact private packet file completely before judgment; submission verifies it mechanically.' };
  return { mode: 'file', action: context.action, request: packet.identity, path: packet.instructionPath, diagnosticPath: packet.path, bytes: Buffer.byteLength(packet.body), sha256: createHash('sha256').update(packet.body).digest('hex'), instruction: 'Read the complete instruction file, then submit semantic judgment for the current private packet. The diagnostic file preserves verification context.' };
}
export async function verifyRequest(request, binding, env = process.env, contract = FRAME_PACKET_CONTRACT, descriptor = null) {
  if (!/^[a-f0-9]{64}$/u.test(request ?? '')) throw Object.assign(new Error('request-reference-invalid'), { code: 'request-reference-invalid' });
  const root = join(runtimeRoot(env), 'packets', bindingKey(binding)); const path = resolve(root, `${request}.packet`);
  try { await existingContainedPrivatePath(root, path); await privateFile(path); }
  catch (error) { if (error.code === 'ENOENT') throw Object.assign(new Error('request-unissued'), { code: 'request-unissued' }); throw error; }
  const text = await readFile(path, 'utf8');
  if (descriptor && (resolve(descriptor.path) !== path || resolve(descriptor.instructionPath) !== resolve(root, `${request}.md`) || descriptor.bytes !== Buffer.byteLength(text) || descriptor.sha256 !== request || descriptor.identity !== request)) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  if (!text.endsWith(`${contract.completionMarker}\n`)) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  const match = /<!-- OSGK_PACKET_METADATA_BEGIN -->\n```json\n([\s\S]*?)\n```\n<!-- OSGK_PACKET_METADATA_END -->/u.exec(text);
  if (!match) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  const metadata = JSON.parse(match[1]);
  const contextStart = text.indexOf('<!-- OSGK_PACKET_METADATA_END -->\n') + '<!-- OSGK_PACKET_METADATA_END -->\n'.length;
  const contextText = text.slice(contextStart, text.lastIndexOf(`\n${contract.completionMarker}\n`));
  const contextMatch = /^(`{3,})json\n([\s\S]*?)\n\1$/u.exec(contextText);
  if (!contextMatch || createHash('sha256').update(JSON.stringify(JSON.parse(contextMatch[2]))).digest('hex') !== metadata.contextHash) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  const instructionPath = resolve(root, `${request}.md`);
  await existingContainedPrivatePath(root, instructionPath); await privateFile(instructionPath);
  const body = text.slice(0, text.indexOf('\n<!-- OSGK_PACKET_METADATA_BEGIN -->'));
  if (createHash('sha256').update(body.replaceAll(request, 'REQUEST')).update(JSON.stringify(metadata)).digest('hex') !== request) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  if (await readFile(instructionPath, 'utf8') !== body) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  if (metadata.action !== contract.id || metadata.completionMarker !== contract.completionMarker) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  return { ...metadata, sections: [{ id: 'prior-record', value: { generation: metadata.priorGeneration } }] };
}
export async function verifyPacket(descriptor, binding, env = process.env, contract = FRAME_PACKET_CONTRACT) {
  if (!descriptor || typeof descriptor !== 'object' || !/^[a-f0-9]{64}$/u.test(descriptor.packet ?? '') || descriptor.sha256 !== descriptor.packet) throw Object.assign(new Error('packet-descriptor-invalid'), { code: 'packet-descriptor-invalid' });
  const expectedRoot = join(runtimeRoot(env), 'packets', bindingKey(binding)); const expected = resolve(expectedRoot, `${descriptor.packet}.packet`);
  if (resolve(descriptor.path) !== expected) throw Object.assign(new Error('foreign-or-unissued-packet'), { code: 'foreign-or-unissued-packet' });
  await existingContainedPrivatePath(expectedRoot, descriptor.path); await privateFile(descriptor.path);
  const text = await readFile(descriptor.path, 'utf8'); const sha256 = createHash('sha256').update(text).digest('hex');
  if (Buffer.byteLength(text) !== descriptor.bytes || sha256 !== descriptor.sha256 || sha256 !== descriptor.packet || !text.endsWith(`${descriptor.expectedMarker}\n`)) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  let packet;
  try {
    const match = /<!-- OSGK_PACKET_METADATA_BEGIN -->\n```json\n([\s\S]*?)\n```\n<!-- OSGK_PACKET_METADATA_END -->/u.exec(text);
    if (match) {
      const metadata = JSON.parse(match[1]);
      packet = { ...metadata, sections: [{ id: 'prior-record', value: { generation: metadata.priorGeneration } }] };
    } else packet = JSON.parse(text.slice(0, text.lastIndexOf(`\n${descriptor.expectedMarker}`)));
  } catch { throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' }); }
  if (!contract || descriptor.action !== contract.id || packet.schema !== contract.contextSchema || packet.action !== contract.id || descriptor.expectedMarker !== contract.completionMarker || JSON.stringify(packet.order) !== JSON.stringify(descriptor.manifest) || packet.completionMarker !== descriptor.expectedMarker) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  return packet;
}

export async function inspectRequest(request, binding, env = process.env) {
  const metadata = await verifyRequest(request, binding, env);
  const path = join(runtimeRoot(env), 'packets', bindingKey(binding), `${request}.packet`);
  return { metadata, diagnosticPath: path, diagnostic: await readFile(path, 'utf8') };
}
