#!/usr/bin/env node
import { readdir, readFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import process from 'node:process';

let context = {};
try {
  const args = parseArgs(process.argv.slice(2));
  const threadId = args.threadId ?? process.env.CODEX_THREAD_ID;
  const codexHome = resolve(args.codexHome ?? process.env.CODEX_HOME ?? '');
  context = { harness: 'codex' };
  if (!threadId) fail('missing_thread_id', { message: 'CODEX_THREAD_ID or --thread-id is required.' });
  if (!args.codexHome && !process.env.CODEX_HOME) fail('missing_codex_home', { message: 'CODEX_HOME or --codex-home is required.' });

  const sessionsRoot = resolve(args.sessionsRoot ?? join(codexHome, 'sessions'));
  const matches = (await findFiles(sessionsRoot))
    .filter(path => basename(path).endsWith(`-${threadId}.jsonl`));
  if (matches.length === 0) fail('session_not_found', { message: 'No rollout record matches the active thread.' });
  if (matches.length !== 1) fail('ambiguous_session', { matches: matches.length, message: 'More than one rollout record matches the active thread.' });

  const rows = await parseJsonLines(matches[0]);
  const contexts = rows.flatMap((row, index) => {
    if (row?.type !== 'turn_context') return [];
    const model = row.payload?.model;
    const reasoningEffort = row.payload?.effort ?? row.payload?.collaboration_mode?.settings?.reasoning_effort;
    if (typeof model !== 'string' || model.length === 0 || typeof reasoningEffort !== 'string' || reasoningEffort.length === 0 || typeof row.timestamp !== 'string') {
      fail('missing_context_fields', { line: index + 1, message: 'A turn_context record lacks model, reasoning effort, or timestamp.' });
    }
    return [{ timestamp: row.timestamp, model, reasoningEffort }];
  });
  if (contexts.length === 0) fail('unsupported_record_shape', { message: 'The rollout record has no supported turn_context entries.' });

  const latestTimestamp = contexts.at(-1).timestamp;
  const latest = contexts.filter(entry => entry.timestamp === latestTimestamp);
  const latestKeys = new Set(latest.map(entry => `${entry.model}\0${entry.reasoningEffort}`));
  if (latestKeys.size !== 1) fail('ambiguous_current_context', { message: 'The latest turn context contains conflicting configurations.' });

  const transitions = [];
  for (const entry of contexts) {
    const previous = transitions.at(-1);
    if (!previous || previous.model !== entry.model || previous.reasoningEffort !== entry.reasoningEffort) transitions.push(entry);
  }
  const current = contexts.at(-1);
  succeed({
    harness: 'codex',
    source: 'codex-rollout-turn-context',
    complete: true,
    current,
    transitions
  });
} catch (error) {
  if (error?.osgkReported) process.exitCode = 1;
  else {
    reportFailure('config_helper_error', { message: error instanceof Error ? error.message : String(error) });
    process.exitCode = 1;
  }
}

function parseArgs(values) {
  const parsed = {};
  for (let index = 0; index < values.length; index += 1) {
    const token = values[index];
    const key = { '--codex-home': 'codexHome', '--sessions-root': 'sessionsRoot', '--thread-id': 'threadId' }[token];
    if (!key || index + 1 >= values.length) fail('unknown_argument', { token });
    parsed[key] = values[++index];
  }
  return parsed;
}

async function findFiles(directory) {
  let entries;
  try { entries = await readdir(directory, { withFileTypes: true }); }
  catch { fail('sessions_unavailable', { message: 'The Codex sessions root is unavailable.' }); }
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await findFiles(path));
    else if (entry.isFile() && entry.name.endsWith('.jsonl')) files.push(path);
  }
  return files;
}

async function parseJsonLines(path) {
  let text;
  try { text = await readFile(path, 'utf8'); }
  catch { fail('session_unreadable', { message: 'The matching rollout record cannot be read.' }); }
  if (!text.trim()) fail('unsupported_record_shape', { message: 'The rollout record is empty.' });
  return text.trimEnd().split('\n').map((line, index) => {
    try { return JSON.parse(line); }
    catch { fail('malformed_jsonl', { line: index + 1, message: 'The rollout record contains invalid JSON.' }); }
  });
}

function succeed(details) {
  process.stdout.write(`${JSON.stringify({ ok: true, ...details }, null, 2)}\n`);
}

function fail(code, details) {
  const error = new Error(code);
  error.osgkReported = true;
  reportFailure(code, details);
  throw error;
}

function reportFailure(code, details) {
  process.stderr.write(`${JSON.stringify({
    ok: false,
    code,
    ...context,
    ...details,
    remediation: 'Expose one authoritative Codex thread rollout record, or record Producer as unavailable/selected-only without inference.'
  }, null, 2)}\n`);
}
