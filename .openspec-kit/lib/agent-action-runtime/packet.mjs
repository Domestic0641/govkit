import { createHash } from 'node:crypto';
import { lstat, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { runtimeRoot, bindingKey } from './session.mjs';
import { atomicPrivateWrite, existingContainedPrivatePath, privateDirectory, privateFile } from './safe-files.mjs';
import { fenced, mappedObservations, mappedRules, resolveInstructionTemplate } from './template.mjs';
const FRAME_PACKET_CONTRACT = Object.freeze({ id: 'governance.confirm-frame', contextSchema: 'osgk-agent-context/v1', completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE' });

export function packetText(context) {
  if (context.action !== 'governance.confirm-frame' || !Array.isArray(context.sections)) return `${JSON.stringify(context, null, 2)}\n${context.completionMarker}\n`;
  const byId = new Map(context.sections.map((section) => [section.id, section.value]));
  const metadata = { schema: context.schema, action: context.action, order: context.order, qualificationDigest: context.qualificationDigest, contextDigest: context.contextDigest, completionMarker: context.completionMarker, priorRevision: byId.get('prior-record')?.revision ?? null };
  const procedure = byId.get('procedure') ?? [];
  const rules = byId.get('canonical-rules') ?? [];
  if (context.instructionContract?.templates?.stage2) {
    const contract = context.instructionContract; const observations = byId.get('observations') ?? [];
    const rendered = resolveInstructionTemplate(contract.templates.stage2, {
      'owner-message-guidance': contract.procedures?.stage2?.text ?? 'Interpret the newest owner message already present in the conversation.',
      'target-evidence': mappedObservations(observations, contract.factMappings, 'target-evidence', contract.presentations),
      'target-rules': mappedRules(rules, contract.ruleMappings, 'target-rules'),
      'action-evidence': mappedObservations(observations, contract.factMappings, 'action-evidence', contract.presentations),
      'action-rules': mappedRules(rules, contract.ruleMappings, 'action-rules'),
      'authority-context': mappedObservations(observations, contract.factMappings, 'authority-context', contract.presentations),
      'authority-rules': mappedRules(rules, contract.ruleMappings, 'authority-rules'),
      'reconciliation-guidance': `${procedure.map((item, index) => `${index + 1}. ${item}`).join('\n')}\n\nPrevious accepted record:\n\n${fenced(byId.get('prior-record'))}`,
      'output-contract': fenced(byId.get('submission')),
      'technical-appendix': `<!-- OSGK_PACKET_METADATA_BEGIN -->\n${fenced(metadata)}\n<!-- OSGK_PACKET_METADATA_END -->\n\nAction contract:\n\n${fenced(byId.get('action'))}\n\nRaw observations:\n\n${fenced(observations)}`,
      'completion-marker': context.completionMarker,
    });
    for (const rule of rules) if (rendered.split(rule.text).length !== 2) throw new Error('canonical-rule-insertion-invalid');
    return rendered;
  }
  const lines = ['# Governed-frame Stage 2 requalification', '', 'Read this complete file, then submit one section decision for target, current action, and authority.', '', '<!-- OSGK_PACKET_METADATA_BEGIN -->', fenced(metadata), '<!-- OSGK_PACKET_METADATA_END -->', '', '## Procedure', '', ...procedure.map((item) => `- ${item}`), '', '## Action contract', '', fenced(byId.get('action')), '', '## Prior accepted record', '', fenced(byId.get('prior-record')), '', '## Current observations', '', fenced(byId.get('observations')), '', '## Applicable governing instructions', ''];
  for (const rule of rules) lines.push(`### ${rule.id}`, '', `Source: \`${rule.path}\` · applicability: \`${rule.applicability}\` · SHA-256: \`${rule.sha256}\``, '', rule.text, '');
  lines.push('## Submission contract', '', fenced(byId.get('submission')), '', context.completionMarker, '');
  return lines.join('\n');
}
export async function preservePacket(binding, context, env = process.env) {
  const text = packetText(context); const identity = createHash('sha256').update(text).digest('hex');
  const directory = join(runtimeRoot(env), 'packets', bindingKey(binding)); await privateDirectory(directory);
  const path = join(directory, `${identity}.packet`);
  try { await lstat(path); await privateFile(path); if (await readFile(path, 'utf8') !== text) throw Object.assign(new Error('packet-content-conflict'), { code: 'packet-content-conflict' }); }
  catch (error) { if (error.code !== 'ENOENT') throw error; await atomicPrivateWrite(directory, path, text); }
  return { identity, path, bytes: Buffer.byteLength(text), text };
}
export function deliverPacket(packet, context) {
  if (context.action !== FRAME_PACKET_CONTRACT.id) return { mode: 'file', action: context.action, packet: packet.identity, path: packet.path, bytes: packet.bytes, sha256: packet.identity, manifest: context.order, expectedMarker: context.completionMarker, instruction: 'Read this exact private packet file completely before judgment; submission verifies it mechanically.' };
  return { mode: 'file', action: context.action, request: packet.identity, path: packet.path, bytes: packet.bytes, sha256: packet.identity, instruction: 'Read this exact private packet file completely, then submit its opaque request reference with the semantic judgment.' };
}
export async function verifyRequest(request, binding, env = process.env, contract = FRAME_PACKET_CONTRACT) {
  if (!/^[a-f0-9]{64}$/u.test(request ?? '')) throw Object.assign(new Error('request-reference-invalid'), { code: 'request-reference-invalid' });
  const root = join(runtimeRoot(env), 'packets', bindingKey(binding)); const path = resolve(root, `${request}.packet`);
  try { await existingContainedPrivatePath(root, path); await privateFile(path); }
  catch (error) { if (error.code === 'ENOENT') throw Object.assign(new Error('request-unissued'), { code: 'request-unissued' }); throw error; }
  const text = await readFile(path, 'utf8'); const sha256 = createHash('sha256').update(text).digest('hex');
  if (sha256 !== request || !text.endsWith(`${contract.completionMarker}\n`)) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  const match = /<!-- OSGK_PACKET_METADATA_BEGIN -->\n```json\n([\s\S]*?)\n```\n<!-- OSGK_PACKET_METADATA_END -->/u.exec(text);
  if (!match) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  const metadata = JSON.parse(match[1]);
  if (metadata.action !== contract.id || metadata.completionMarker !== contract.completionMarker) throw Object.assign(new Error('request-integrity-mismatch'), { code: 'request-integrity-mismatch' });
  return { ...metadata, sections: [{ id: 'prior-record', value: metadata.priorRevision === null ? null : { revision: metadata.priorRevision } }] };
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
      packet = { ...metadata, sections: [{ id: 'prior-record', value: metadata.priorRevision === null ? null : { revision: metadata.priorRevision } }] };
    } else packet = JSON.parse(text.slice(0, text.lastIndexOf(`\n${descriptor.expectedMarker}`)));
  } catch { throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' }); }
  if (!contract || descriptor.action !== contract.id || packet.schema !== contract.contextSchema || packet.action !== contract.id || descriptor.expectedMarker !== contract.completionMarker || JSON.stringify(packet.order) !== JSON.stringify(descriptor.manifest) || packet.completionMarker !== descriptor.expectedMarker) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  return packet;
}
