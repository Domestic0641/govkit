// Makes calls.txt from a Pi session file: every tool call after a given owner message (from the first with --from ""), in
// order, each with its number, tool, input and the first 20 lines of its result. Copied from C3a's apparatus. Writes nothing.
// Usage: node show.mjs <session.jsonl> --from "<the start of the owner message>"
import {readFileSync} from 'node:fs';
const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
export function calls(entries, from) {
  const i = entries.findIndex(e => e.type === 'message' && e.message?.role === 'user' && textOf(e.message.content).startsWith(from));
  if (i < 0) return {found: false, lines: [`no owner message starts with ${JSON.stringify(from.slice(0, 60))}`]};
  const results = new Map(), out = [];
  for (const e of entries.slice(i)) if (e.type === 'message' && e.message?.role === 'toolResult') results.set(e.message.toolCallId, e.message);
  let n = 0;
  for (const e of entries.slice(i)) {
    if (e.type !== 'message') continue;
    const m = e.message;
    if (m.role === 'user') out.push(`--- owner: ${textOf(m.content).split('\n')[0].slice(0, 100)}`);
    if (m.role !== 'assistant') continue;
    for (const b of m.content ?? []) {
      if (b.type === 'text' && b.text.trim()) out.push(`    text: ${b.text.trim().split('\n').slice(0, 6).join(' / ').slice(0, 400)}`);
      if (b.type !== 'toolCall') continue;
      const r = results.get(b.id);
      out.push(`#${++n} ${b.name} ${JSON.stringify(b.arguments)}`);
      out.push(...(r ? textOf(r.content).split('\n').slice(0, 20).map(l => `    | ${l}`) : ['    | (no result)']), ...(r?.isError ? ['    | (error)'] : []));
    }
  }
  return {found: true, count: n, lines: out};
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const [file] = process.argv.slice(2), fi = process.argv.indexOf('--from');
  if (!file || fi < 0) { console.error('usage: node show.mjs <session.jsonl> --from "<start of owner message>"'); process.exit(2); }
  const entries = readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  console.log(calls(entries, process.argv[fi + 1]).lines.join('\n'));
}
