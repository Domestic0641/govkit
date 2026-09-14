import { createHash } from 'node:crypto';
import { appendFile, chmod, mkdir, rename, writeFile, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { runtimeRoot, bindingKey } from './session.mjs';

// The observed Codex-through-Paseo tool boundary was 1,000 tokens. 3,000
// encoded bytes leaves room for the surrounding result envelope.
export function packetText(context) { return `${JSON.stringify(context, null, 2)}\n${context.completionMarker}\n`; }
export async function preservePacket(binding, context, env = process.env) {
  const text = packetText(context); const identity = createHash('sha256').update(text).digest('hex');
  const directory = join(runtimeRoot(env), 'packets', bindingKey(binding)); await mkdir(directory, { recursive: true, mode: 0o700 }); await chmod(directory, 0o700);
  const path = join(directory, `${identity}.packet`); const temporary = `${path}.${process.pid}.tmp`;
  try { await writeFile(temporary, text, { mode: 0o600, flag: 'wx' }); await rename(temporary, path); } catch (error) { if (error.code !== 'EEXIST') throw error; }
  return { identity, path, bytes: Buffer.byteLength(text), text };
}
export function deliverPacket(packet, context) {
  return { mode: 'file', packet: packet.identity, path: packet.path, bytes: packet.bytes, sha256: packet.identity, manifest: context.order, expectedMarker: context.completionMarker, instruction: 'Read this exact private packet file completely before judgment; submission verifies it mechanically.' };
}
export async function verifyPacket(descriptor) {
  const text = await readFile(descriptor.path, 'utf8'); const sha256 = createHash('sha256').update(text).digest('hex');
  if (Buffer.byteLength(text) !== descriptor.bytes || sha256 !== descriptor.sha256 || sha256 !== descriptor.packet || !text.endsWith(`${descriptor.expectedMarker}\n`)) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  let packet; try { packet = JSON.parse(text.slice(0, text.lastIndexOf(`\n${descriptor.expectedMarker}`))); } catch { throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' }); }
  if (JSON.stringify(packet.order) !== JSON.stringify(descriptor.manifest) || packet.completionMarker !== descriptor.expectedMarker) throw Object.assign(new Error('packet-integrity-mismatch'), { code: 'packet-integrity-mismatch' });
  return text;
}
export async function auditEvent(binding, event, env = process.env) {
  let enabled = env.OSGK_CONFIRM_FRAME_AUDIT === '1';
  if (!enabled && event.projectRoot) try { enabled = /(?:^|\n)confirmFrameAudit:\s*true(?:\n|$)/u.test(await readFile(join(event.projectRoot, '.osgk', 'config.yaml'), 'utf8')); } catch {}
  if (!enabled) return null;
  const { projectRoot, ...safeEvent } = event;
  const path = join(runtimeRoot(env), 'audit', `${bindingKey(binding)}.jsonl`); await mkdir(dirname(path), { recursive: true, mode: 0o700 }); await appendFile(path, `${JSON.stringify({ at: new Date().toISOString(), ...safeEvent })}\n`, { mode: 0o600 }); await chmod(path, 0o600); return path;
}
