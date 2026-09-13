import { createHash } from 'node:crypto';
import { appendFile, chmod, mkdir, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { runtimeRoot, bindingKey } from './session.mjs';

// The observed Codex-through-Paseo tool boundary was 1,000 tokens. 3,000
// encoded bytes leaves room for the surrounding result envelope.
export const DEFAULT_DIRECT_BUDGET = 3_000;
export function packetText(context) { return `${JSON.stringify(context, null, 2)}\n${context.completionMarker}\n`; }
export async function preservePacket(binding, context, env = process.env) {
  const text = packetText(context); const identity = createHash('sha256').update(text).digest('hex');
  const directory = join(runtimeRoot(env), 'packets', bindingKey(binding)); await mkdir(directory, { recursive: true, mode: 0o700 }); await chmod(directory, 0o700);
  const path = join(directory, `${identity}.packet`); const temporary = `${path}.${process.pid}.tmp`;
  try { await writeFile(temporary, text, { mode: 0o600, flag: 'wx' }); await rename(temporary, path); } catch (error) { if (error.code !== 'EEXIST') throw error; }
  return { identity, path, bytes: Buffer.byteLength(text), text };
}
export function deliverPacket(packet, context, budget = DEFAULT_DIRECT_BUDGET) {
  const recovery = { packet: packet.identity, path: packet.path, instruction: 'If any declared section or completion marker is missing, read this exact file before judgment.' };
  if (packet.bytes <= budget) return { mode: 'direct', recovery, manifest: context.order, expectedMarker: context.completionMarker, content: packet.text };
  return { mode: 'file', recovery, manifest: context.order, expectedMarker: context.completionMarker, boundedRead: 'Read the exact private packet file completely and verify its final marker before submission.' };
}
export async function auditEvent(binding, event, env = process.env) {
  if (env.OSGK_CONFIRM_FRAME_AUDIT !== '1') return null;
  const path = join(runtimeRoot(env), 'audit', `${bindingKey(binding)}.jsonl`); await mkdir(dirname(path), { recursive: true, mode: 0o700 }); await appendFile(path, `${JSON.stringify({ at: new Date().toISOString(), ...event })}\n`, { mode: 0o600 }); await chmod(path, 0o600); return path;
}
