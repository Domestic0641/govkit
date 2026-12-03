// A synthetic Pi session record for the owner-message checks (C7a D20): one JSON line per entry, each the child of the one before,
// in the format `readEntries` and `currentBranch` read. A test-only library; importing it runs nothing.
// items: {user: text} · {assistant: text} · {call: id, command} (a bash tool call) · {result: id, text} (its tool result)
//   {call, tool: 'read'|'write'|'edit', path} is a file tool call (arguments.path).
// For measuring (command measure), each item may also carry `at` (an ISO time, the entry's timestamp), and:
//   {assistant, usage: {input, output, cacheRead, cacheWrite, cost}, model, ms} · {result, text, ms} (the tool's duration)
//   {compaction: tokensBefore} · {label: {mode, target, action} | null, reference, profile, startedBy} (an osgk.session entry)
import {mkdirSync, writeFileSync, readFileSync, appendFileSync} from 'node:fs';
import {dirname} from 'node:path';

const entryOf = (it, parentId, id) => {
  const at = it.at ? {timestamp: it.at} : {};
  const m = (message) => ({type: 'message', id, parentId, ...at, message});
  if ('user' in it) return m({role: 'user', content: [{type: 'text', text: it.user}]});
  if ('assistant' in it) {
    const u = it.usage;
    return m({role: 'assistant', content: [{type: 'text', text: it.assistant}],
      ...(it.model ? {model: it.model} : {}), ...(it.ms !== undefined ? {durationMs: it.ms} : {}),
      ...(u ? {usage: {input: u.input ?? 0, output: u.output ?? 0, cacheRead: u.cacheRead ?? 0, cacheWrite: u.cacheWrite ?? 0, cost: {total: u.cost ?? 0}}} : {})});
  }
  if ('call' in it) return m({role: 'assistant', content: [{type: 'toolCall', id: it.call, name: it.tool ?? 'bash', arguments: it.path !== undefined ? {path: it.path} : {command: it.command}}]});
  if ('result' in it) return m({role: 'toolResult', toolCallId: it.result, toolName: 'bash', content: [{type: 'text', text: it.text}], ...(it.ms !== undefined ? {durationMs: it.ms} : {})});
  if ('compaction' in it) return {type: 'compaction', id, parentId, ...at, summary: 'summary', firstKeptEntryId: parentId, tokensBefore: it.compaction};
  if ('label' in it) return {type: 'custom', customType: 'osgk.session', id, parentId, ...at,
    data: {schema: 'osgk-session/v1', reference: it.reference, label: it.label, profile: it.profile ?? null, startedBy: it.startedBy ?? null}};
  throw new Error(`session-record: unknown item ${JSON.stringify(it)}`);
};
export function writeRecord(file, items, {cwd = '/proj', id = 'rec-1'} = {}) {
  mkdirSync(dirname(file), {recursive: true});
  const lines = [{type: 'session', version: 3, id, timestamp: '2026-11-25T00:00:00.000Z', cwd}];
  let parent = null, n = 0;
  for (const it of items) { const e = entryOf(it, parent, `r${++n}`); lines.push(e); parent = e.id; }
  writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  return file;
}
// Appends items to an existing record, each the child of the entry before (the last line's id).
export function appendRecord(file, items) {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n');
  let parent = JSON.parse(lines.at(-1)).id ?? null, n = lines.length;
  for (const it of items) { const e = entryOf(it, parent, `a${++n}`); appendFileSync(file, JSON.stringify(e) + '\n'); parent = e.id; }
}
