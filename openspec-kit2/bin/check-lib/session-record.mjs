// A synthetic Pi session record for the owner-message checks (C7a D20): one JSON line per entry, each the child of the one before,
// in the format `readEntries` and `currentBranch` read. A test-only library; importing it runs nothing.
// items: {user: text} · {assistant: text} · {call: id, command} (a bash tool call) · {result: id, text} (its tool result)
import {mkdirSync, writeFileSync, readFileSync, appendFileSync} from 'node:fs';
import {dirname} from 'node:path';

const entryOf = (it, parentId, id) => {
  const m = (message) => ({type: 'message', id, parentId, message});
  if ('user' in it) return m({role: 'user', content: [{type: 'text', text: it.user}]});
  if ('assistant' in it) return m({role: 'assistant', content: [{type: 'text', text: it.assistant}]});
  if ('call' in it) return m({role: 'assistant', content: [{type: 'toolCall', id: it.call, name: 'bash', arguments: {command: it.command}}]});
  if ('result' in it) return m({role: 'toolResult', toolCallId: it.result, toolName: 'bash', content: [{type: 'text', text: it.text}]});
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
