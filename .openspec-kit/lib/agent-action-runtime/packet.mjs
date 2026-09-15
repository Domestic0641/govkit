import { createHash } from 'node:crypto';
import { appendFile, lstat, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { runtimeRoot, bindingKey } from './session.mjs';
import { atomicPrivateWrite, containedPrivatePath, existingContainedPrivatePath, privateDirectory, privateFile } from './safe-files.mjs';
import { parseReadableYaml } from './yaml.mjs';
const AUDIT_EVENTS = new Set(['input-consumed']);
const FRAME_PACKET_CONTRACT = Object.freeze({ id: 'governance.confirm-frame', contextSchema: 'osgk-agent-context/v1', completionMarker: 'OSGK_CONFIRM_FRAME_PACKET_COMPLETE' });

export function packetText(context) { return `${JSON.stringify(context, null, 2)}\n${context.completionMarker}\n`; }
export async function preservePacket(binding, context, env = process.env) {
  const text = packetText(context); const identity = createHash('sha256').update(text).digest('hex');
  const directory = join(runtimeRoot(env), 'packets', bindingKey(binding)); await privateDirectory(directory);
  const path = join(directory, `${identity}.packet`);
  try { await lstat(path); await privateFile(path); if (await readFile(path, 'utf8') !== text) throw Object.assign(new Error('packet-content-conflict'), { code: 'packet-content-conflict' }); }
  catch (error) { if (error.code !== 'ENOENT') throw error; await atomicPrivateWrite(directory, path, text); }
  return { identity, path, bytes: Buffer.byteLength(text), text };
}
export function deliverPacket(packet, context) {
  return { mode: 'file', action: context.action, packet: packet.identity, path: packet.path, bytes: packet.bytes, sha256: packet.identity, manifest: context.order, expectedMarker: context.completionMarker, instruction: 'Read this exact private packet file completely before judgment; submission verifies it mechanically.' };
}
export async function verifyPacket(descriptor, binding, env = process.env, contract = FRAME_PACKET_CONTRACT) {
  if (!descriptor || typeof descriptor !== 'object' || !/^[a-f0-9]{64}$/u.test(descriptor.packet ?? '') || descriptor.sha256 !== descriptor.packet) throw Object.assign(new Error('packet-descriptor-invalid'), { code: 'packet-descriptor-invalid' });
  const expectedRoot = join(runtimeRoot(env), 'packets', bindingKey(binding)); const expected = resolve(expectedRoot, `${descriptor.packet}.packet`);
  if (resolve(descriptor.path) !== expected) throw Object.assign(new Error('foreign-or-unissued-packet'), { code: 'foreign-or-unissued-packet' });
  await existingContainedPrivatePath(expectedRoot, descriptor.path); await privateFile(descriptor.path);
  const text = await readFile(descriptor.path, 'utf8'); const sha256 = createHash('sha256').update(text).digest('hex');
  if (Buffer.byteLength(text) !== descriptor.bytes || sha256 !== descriptor.sha256 || sha256 !== descriptor.packet || !text.endsWith(`${descriptor.expectedMarker}\n`)) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  let packet; try { packet = JSON.parse(text.slice(0, text.lastIndexOf(`\n${descriptor.expectedMarker}`))); } catch { throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' }); }
  if (!contract || descriptor.action !== contract.id || packet.schema !== contract.contextSchema || packet.action !== contract.id || descriptor.expectedMarker !== contract.completionMarker || JSON.stringify(packet.order) !== JSON.stringify(descriptor.manifest) || packet.completionMarker !== descriptor.expectedMarker) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  return packet;
}
export async function auditEvent(binding, event, env = process.env) {
  if (!AUDIT_EVENTS.has(event.event) || typeof event.correlation !== 'string' || !event.correlation) throw Object.assign(new Error('audit-event-invalid'), { code: 'audit-event-invalid' });
  if (typeof event.source !== 'string' || event.source === 'stdin') return null;
  let enabled;
  if (env.OSGK_CONFIRM_FRAME_AUDIT === '1') enabled = true;
  else if (env.OSGK_CONFIRM_FRAME_AUDIT === '0') enabled = false;
  else if (env.OSGK_CONFIRM_FRAME_AUDIT !== undefined) throw Object.assign(new Error('audit-override-invalid'), { code: 'audit-override-invalid' });
  else if (event.projectRoot) {
    try { const config = parseReadableYaml(await readFile(join(event.projectRoot, '.osgk', 'config.yaml'), 'utf8')); enabled = config.confirmFrameAudit === true; }
    catch (error) { if (error.code === 'ENOENT') enabled = false; else throw Object.assign(new Error('audit-config-invalid'), { code: 'audit-config-invalid' }); }
  }
  if (!enabled) return null;
  const { projectRoot, ...safeEvent } = event;
  const directory = join(runtimeRoot(env), 'audit'); await privateDirectory(directory); const path = await containedPrivatePath(directory, join(directory, `${bindingKey(binding)}.jsonl`));
  try { await privateFile(path); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await appendFile(path, `${JSON.stringify({ at: new Date().toISOString(), ...safeEvent })}\n`, { mode: 0o600 }); return path;
}
