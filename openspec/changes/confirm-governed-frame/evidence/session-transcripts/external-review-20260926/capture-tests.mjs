#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const outputPath = process.argv[2];
if (!outputPath) throw new Error('usage: node capture-tests.mjs <output-jsonl.gz>');
const commands = [
  ['node', '--test', 'tests/agent-action-runtime.test.mjs', 'tests/confirm-frame-eval.test.mjs'],
  ['node', '--test', 'tests/documentation-target-review.test.mjs', 'tests/osgk-updater.test.mjs', 'tests/distribution-boundary.test.mjs'],
  ['openspec', 'validate', 'confirm-governed-frame', '--strict'],
  ['node', 'scripts/test-inventory.mjs', '--check'],
  ['node', '.openspec-kit/bin/generate-agent-action-catalog.mjs', '--check'],
];
const rows = [];
const now = () => new Date().toISOString();
for (const [index, argv] of commands.entries()) {
  const started = process.hrtime.bigint();
  rows.push({ sequence: rows.length + 1, timestamp: now(), case: index + 1, event: 'start', argv });
  const child = spawn(argv[0], argv.slice(1), { cwd: process.cwd(), stdio: ['ignore', 'pipe', 'pipe'] });
  for (const stream of ['stdout', 'stderr']) child[stream].on('data', (chunk) => rows.push({ sequence: rows.length + 1, timestamp: now(), case: index + 1, event: stream, elapsedMs: Number(process.hrtime.bigint() - started) / 1e6, text: chunk.toString('utf8') }));
  const result = await new Promise((resolve) => {
    child.on('error', (error) => resolve({ error: error.message }));
    child.on('close', (code, signal) => resolve({ code, signal }));
  });
  rows.push({ sequence: rows.length + 1, timestamp: now(), case: index + 1, event: 'terminal', elapsedMs: Number(process.hrtime.bigint() - started) / 1e6, ...result });
  if (result.code !== 0) break;
}
let text = rows.map((row) => JSON.stringify(row)).join('\n') + '\n';
text = text.replaceAll('/home/ubuntu', '<HOME>');
text = text.replace(/\/tmp\/[A-Za-z0-9._/-]+/g, '<PRIVATE-TMP-PATH>');
if (/\/home\/ubuntu|\/tmp\/|sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9_]{20,}/i.test(text)) throw new Error('test-log-redaction-failed');
for (const line of text.trimEnd().split('\n')) JSON.parse(line);
const bytes = gzipSync(Buffer.from(text));
await writeFile(outputPath, bytes, { flag: 'wx', mode: 0o644 });
process.stdout.write(JSON.stringify({ cases: commands.length, completed: rows.filter((row) => row.event === 'terminal').length, passed: rows.filter((row) => row.event === 'terminal' && row.code === 0).length, firstTimestamp: rows[0].timestamp, lastTimestamp: rows.at(-1).timestamp, records: rows.length, exportBytes: bytes.length, exportSha256: createHash('sha256').update(bytes).digest('hex') }) + '\n');
