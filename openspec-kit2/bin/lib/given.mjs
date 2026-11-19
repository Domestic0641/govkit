// The record of which rules a session was given and still holds (design D10; S §8b), read from the harness's own session record.
// This is W2's rule (lighter-design-tooling, design D10, evidence/held-rules.mjs), moved into K:
// - a rule was given in full when a user message or a tool result holds its card heading "## Rule `<id>` · " followed by text,
//   so output the shell tool cut before the heading is not counted;
// - it is held when that message is at or after the entry the session's latest compaction kept (`firstKeptEntryId`), or when
//   the session has no compaction; otherwise it is not held. A kept entry the file does not hold makes every earlier print not held;
// - the seventeen static items are never reported: they are in AGENTS.md, whose headings have the same form.
// Entries are read in file order, as W2's script reads them. Names no harness.
import {readFileSync, existsSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';
import {staticItems} from './render.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');

// The rule ids printed in full in a text: a heading line with the "· " form and a non-empty line after it before the next heading.
export function printedIn(text) {
  const out = [], lines = String(text).split('\n');
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^## Rule `([^`]+)` · /); if (!m) continue;
    let j = i + 1; while (j < lines.length && lines[j].trim() === '') j++;
    if (j < lines.length && !/^#{1,2} /.test(lines[j])) out.push(m[1]);
  }
  return out;
}
export const staticIds = (root = KIT) => new Set(staticItems(load(root)).map(x => x.id));

// entries: the session record's lines, parsed, in file order. Returns {compactions, rules: {id: 'held' | 'not held'}}.
export function given(entries, skip = staticIds()) {
  const index = new Map(entries.map((e, i) => [e.id, i])), last = new Map(), compactions = [];
  let keptIndex = -1, compacted = false;
  entries.forEach((e, i) => {
    if (e.type === 'compaction') { compacted = true; keptIndex = index.get(e.firstKeptEntryId) ?? Infinity; compactions.push({entry: e.id, firstKeptEntryId: e.firstKeptEntryId, keptIndex}); return; }
    // W3 design D6: the kit's own custom message `osgk.rules` counts like a user message or a tool result
    if (e.type === 'custom_message' && e.customType === 'osgk.rules') { for (const id of printedIn(textOf(e.content))) if (!skip.has(id)) last.set(id, i); return; }
    if (e.type !== 'message' || (e.message?.role !== 'user' && e.message?.role !== 'toolResult')) return;
    for (const id of printedIn(textOf(e.message.content))) if (!skip.has(id)) last.set(id, i);
  });
  const rules = {};
  for (const [id, at] of [...last].sort((a, b) => a[0].localeCompare(b[0]))) rules[id] = !compacted || at >= keptIndex ? 'held' : 'not held';
  return {compactions, rules};
}
// From a session file; with no readable file every rule is not held, and none was given.
export function givenFromFile(file, skip) {
  if (!file || !existsSync(file)) return {file: null, compactions: [], rules: {}, note: 'no readable session record: every rule is not held'};
  const entries = readFileSync(file, 'utf8').split('\n').filter(l => l.trim()).flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } });
  return {file, ...given(entries, skip)};
}
export const isHeld = (result, id) => result.rules[id] === 'held';
// The record's entries in file order, or null when there is no readable record (for a route's card check, D10).
export function recordEntries(file) {
  if (!file || !existsSync(file)) return null;
  try { return readFileSync(file, 'utf8').split('\n').filter(l => l.trim()).flatMap(l => { try { return [JSON.parse(l)]; } catch { return []; } }); } catch { return null; }
}
