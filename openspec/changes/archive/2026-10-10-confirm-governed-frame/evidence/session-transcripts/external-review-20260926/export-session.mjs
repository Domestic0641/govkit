#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const [sourcePath, outputPath] = process.argv.slice(2);
if (!sourcePath || !outputPath) throw new Error('usage: node export-session.mjs <raw-jsonl> <sanitized-jsonl.gz>');
const raw = await readFile(sourcePath);
const lines = raw.toString('utf8').split('\n').filter(Boolean);
const count = {};
const rows = [];
for (const [index, line] of lines.entries()) {
  const row = JSON.parse(line);
  const kind = row.type === 'response_item' ? `${row.type}/${row.payload?.type}` : row.type === 'event_msg' ? `${row.type}/${row.payload?.type}` : row.type;
  count[kind] = (count[kind] ?? 0) + 1;
  let payload = null;
  if (row.type === 'response_item' && ['message', 'custom_tool_call', 'custom_tool_call_output', 'function_call', 'function_call_output'].includes(row.payload?.type)) payload = row.payload;
  if (row.type === 'event_msg' && ['task_started', 'task_complete', 'thread_settings_applied'].includes(row.payload?.type)) payload = row.payload;
  if (row.type === 'token_usage_record') payload = { turn_id: row.payload?.turn_id, response_id: row.payload?.response_id, usage: row.payload?.usage, turn_token_usage: row.payload?.turn_token_usage };
  if (row.type === 'turn_context') payload = { turn_id: row.payload?.turn_id, cwd: row.payload?.cwd, model: row.payload?.model, effort: row.payload?.effort, approval_policy: row.payload?.approval_policy };
  if (payload) rows.push({ sourceOrdinal: index + 1, timestamp: row.timestamp, type: row.type, payload });
}
let text = rows.map((row) => JSON.stringify(row)).join('\n') + '\n';
const stable = (label) => {
  const values = new Map();
  return (value) => {
    if (!values.has(value)) values.set(value, '<' + label + '-' + String(values.size + 1).padStart(4, '0') + '>');
    return values.get(value);
  };
};
const replacements = [
  [/\/home\/ubuntu(?=\/|\b)/g, '<HOME>'],
  [/\/tmp\/[A-Za-z0-9._/-]+/g, stable('PRIVATE-TMP-PATH')],
  [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, stable('UUID')],
  [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, stable('EMAIL')],
  [/\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,})\b/g, '<CREDENTIAL>'],
  [/Bearer\s+[A-Za-z0-9._~+/-]+/gi, 'Bearer <CREDENTIAL>'],
  [/-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |OPENSSH )?PRIVATE KEY-----/g, '<PRIVATE-KEY>'],
  [/\b(?:API_KEY|ACCESS_TOKEN|AUTH_TOKEN|PASSWORD|SECRET)\s*[:=]\s*[^\s"\\,}]+/gi, '<REDACTED-SETTING>'],
];
const redactions = {};
for (const [pattern, replacement] of replacements) {
  const matches = text.match(pattern);
  const key = typeof replacement === 'string' ? replacement : pattern.source;
  redactions[key] = (redactions[key] ?? 0) + (matches?.length ?? 0);
  text = text.replace(pattern, replacement);
}
for (const line of text.trimEnd().split('\n')) JSON.parse(line);
if (/\/home\/ubuntu|\/tmp\/|\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,})\b|Bearer\s+[^<]/i.test(text)) throw new Error('sanitized-output-check-failed');
const compressed = gzipSync(Buffer.from(text));
await writeFile(outputPath, compressed, { flag: 'wx', mode: 0o644 });
process.stdout.write(JSON.stringify({ sourceBytes: raw.length, sourceSha256: createHash('sha256').update(raw).digest('hex'), sourceLines: lines.length, firstTimestamp: JSON.parse(lines[0]).timestamp, lastTimestamp: JSON.parse(lines.at(-1)).timestamp, includedRows: rows.length, includedKinds: count, redactions, exportBytes: compressed.length, exportSha256: createHash('sha256').update(compressed).digest('hex') }, null, 2) + '\n');
