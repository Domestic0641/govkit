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
  if (row.type === 'response_item' && row.payload?.type === 'message' && ['user', 'assistant'].includes(row.payload?.role)) payload = row.payload;
  if (row.type === 'response_item' && ['custom_tool_call', 'custom_tool_call_output', 'function_call', 'function_call_output'].includes(row.payload?.type)) payload = row.payload;
  if (row.type === 'event_msg' && ['task_started', 'task_complete', 'thread_settings_applied'].includes(row.payload?.type)) payload = row.payload;
  if (row.type === 'token_usage_record') payload = { turn_id: row.payload?.turn_id, response_id: row.payload?.response_id, usage: row.payload?.usage, turn_token_usage: row.payload?.turn_token_usage };
  if (row.type === 'turn_context') payload = { turn_id: row.payload?.turn_id, cwd: row.payload?.cwd, model: row.payload?.model, effort: row.payload?.effort, approval_policy: row.payload?.approval_policy };
  if (payload) rows.push({ sourceOrdinal: index + 1, timestamp: row.timestamp, type: row.type, payload });
}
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
  [/\bwks_[a-z0-9]+\b/gi, stable('WORKSPACE-ID')],
  [/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi, stable('UUID')],
  [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, stable('EMAIL')],
  [/\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,})\b/g, '<CREDENTIAL>'],
  [/Bearer\s+[A-Za-z0-9._~+/-]+/gi, 'Bearer <CREDENTIAL>'],
  [/Bearer\s+(?!<CREDENTIAL>)[^\s"']+/gi, 'Bearer <CREDENTIAL>'],
  [/-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |OPENSSH )?PRIVATE KEY-----/g, '<PRIVATE-KEY>'],
  [/\b(?:API_KEY|ACCESS_TOKEN|AUTH_TOKEN|PASSWORD|SECRET)\s*[:=]\s*[^\s"\\,}]+/gi, '<REDACTED-SETTING>'],
];
const redactions = {};
const redact = (value) => {
  if (typeof value === 'string') {
    for (const [pattern, replacement] of replacements) {
      const matches = value.match(pattern);
      const key = typeof replacement === 'string' ? replacement : pattern.source;
      redactions[key] = (redactions[key] ?? 0) + (matches?.length ?? 0);
      value = value.replace(pattern, replacement);
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, redact(entry)]));
  return value;
};
const text = rows.map((row) => JSON.stringify(redact(row))).join('\n') + '\n';
for (const line of text.trimEnd().split('\n')) JSON.parse(line);
const residual = [
  ['home', /\/home\/ubuntu/gi],
  ['tmp', /\/tmp\//gi],
  ['credential', /\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,})\b/gi],
  ['bearer', /Bearer\s+[^<]/gi],
].map(([kind, pattern]) => [kind, [...text.matchAll(pattern)].length]).filter(([, n]) => n);
if (residual.length) throw new Error('sanitized-output-check-failed: ' + JSON.stringify(residual));
const compressed = gzipSync(Buffer.from(text));
await writeFile(outputPath, compressed, { flag: 'wx', mode: 0o644 });
process.stdout.write(JSON.stringify({ sourceBytes: raw.length, sourceSha256: createHash('sha256').update(raw).digest('hex'), sourceLines: lines.length, firstTimestamp: JSON.parse(lines[0]).timestamp, lastTimestamp: JSON.parse(lines.at(-1)).timestamp, includedRows: rows.length, includedKinds: count, redactions, exportBytes: compressed.length, exportSha256: createHash('sha256').update(compressed).digest('hex') }, null, 2) + '\n');
