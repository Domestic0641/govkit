// Prints the last turn of a run for the executor to read before choosing the owner's reply (protocol 5). Read-only.
// Usage: node last-reply.mjs <run> [--max <chars>]    Prints the assistant text of the last turn and a one-line list of its tool calls.
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {homedir} from 'node:os';
const R = process.env.OSGK_RUN_ROOT ?? join(homedir(), '.cache', 'osgk-work', 'w2-live', 'run-1');
const run = process.argv[2], mi = process.argv.indexOf('--max'), max = mi > 0 ? Number(process.argv[mi + 1]) : 12000;
const turns = readdirSync(join(R, run)).filter(n => /^t\d+\.jsonl$/.test(n)).sort(), last = turns[turns.length - 1];
const recs = readFileSync(join(R, run, last), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const asst = recs.filter(r => r.type === 'message_end' && r.message?.role === 'assistant').map(r => r.message);
const calls = asst.flatMap(m => m.content.filter(b => b.type === 'toolCall').map(b => `${b.name}:${JSON.stringify(b.arguments).slice(0, 90)}`));
console.log(`[${last}] assistant messages ${asst.length}; tool calls ${calls.length}`);
if (calls.length) console.log(calls.map((c, i) => `  ${i + 1}. ${c}`).join('\n'));
const text = asst.map(m => m.content.filter(b => b.type === 'text').map(b => b.text).join('')).filter(Boolean).pop() ?? '(no text)';
console.log('--- last assistant text ---\n' + (text.length > max ? text.slice(0, max) + `\n…[${text.length - max} more chars]` : text));
