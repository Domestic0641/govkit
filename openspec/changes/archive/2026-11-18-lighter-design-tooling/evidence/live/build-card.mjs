// Builds one card of the live runs (protocol sections 3.3, 4.2 to 4.4). Reads R/kit and the run's clone; writes only the file named by --out.
// Usage: node build-card.mjs <action> <form> <run-block file> --out <file> [--given id,id] [--given-from <card file>,…] [--clone <dir>]
//                            [--change <name>] [--set '<placeholder>=<value>']…
//   form: once  (the card's own default form; --given or --given-from name the rules given earlier)
//         full  (every cited rule in full: renderCard --full)
//         ref   (every pasted rule the card cites is --given, and the card says it is shown by reference)
//         worker (the same as full; the form of the worker card)
// The run-block file holds the whole text of the slot: the lead-in sentence(s), the heading and the block, as protocol 4.3 and 7 fix them.
// R is $OSGK_RUN_ROOT or ~/.cache/osgk-work/w2-live/run-1. Prints the card's size in bytes and its sha256, and no card text.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {homedir} from 'node:os';
import {pathToFileURL} from 'node:url';

const R = process.env.OSGK_RUN_ROOT ?? join(homedir(), '.cache', 'osgk-work', 'w2-live', 'run-1');
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
const all = n => argv.flatMap((a, i) => a === n ? [argv[i + 1]] : []);
const pos = argv.filter((a, i) => !a.startsWith('--') && !['--out', '--given', '--given-from', '--clone', '--change', '--set'].includes(argv[i - 1]));
const [action, form, blockFile] = pos, out = opt('--out'), clone = opt('--clone') ?? join(R, 'repo'), change = opt('--change');
if (!action || !['once', 'full', 'ref', 'worker'].includes(form) || !blockFile || !out) { console.error('usage: build-card.mjs <action> <once|full|ref|worker> <run-block file> --out <file> [--given ids] [--given-from files] [--clone dir] [--change name] [--set k=v]…'); process.exit(2); }
const kit = join(R, 'kit'), {parse} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href), {renderCard} = await import(pathToFileURL(join(kit, 'bin/lib/render.mjs')).href);
const doc = parse(readFileSync(join(kit, 'framework.md'), 'utf8')), templates = join(kit, 'templates');
const headings = t => [...t.matchAll(/^## Rule `([^`]+)` · /gm)].map(m => m[1]);
const sh = (cmd, args) => { try { return execFileSync(cmd, args, {cwd: clone, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trimEnd(); } catch (e) { return null; } };

let given = [];
if (form === 'once') given = [...(opt('--given') ?? '').split(','), ...(opt('--given-from') ?? '').split(',').filter(Boolean).flatMap(f => headings(readFileSync(f, 'utf8')))].filter(Boolean);
if (form === 'ref') given = headings(renderCard(doc, action, templates, {full: true}));   // every pasted rule the card cites or names
let card = renderCard(doc, action, templates, {given, full: form === 'full' || form === 'worker'});

// Protocol 4.2: P-ref replaces the heading and the paragraph under "Rules given in full earlier in this session".
if (form === 'ref') {
  const h = '## Rules given in full earlier in this session', i = card.indexOf(h);
  if (i < 0) throw new Error('the P-ref card has no "Rules given in full earlier in this session" section');
  const j = card.indexOf('\n\n', i + h.length + 2);   // the heading, a blank line, the paragraph ends at j
  card = card.slice(0, i) + '## Rules by reference\n\nEach rule below is shown by its summary. Before a step that cites a rule, print the rule\'s full text with `osgk rule <id>` unless you already have it in this conversation.' + card.slice(j);
}
// The call the card names is the one that works in the clone.
card = card.replace(/(?<![./\w])osgk rule/g, './osgk rule');

// Slots (protocol 4.4).
let block = readFileSync(blockFile, 'utf8').trimEnd();
for (const s of all('--set')) { const i = s.indexOf('='); block = block.split(s.slice(0, i)).join(s.slice(i + 1)); }
const factText = {
  'project.inventory': () => `\`openspec list --json\`:\n\n${sh('openspec', ['list', '--json']) ?? 'not available'}\n\n\`openspec list --specs --json\`:\n\n${sh('openspec', ['list', '--specs', '--json']) ?? 'not available'}`,
  'project.context': () => `${readFileSync(join(clone, 'openspec/config.yaml'), 'utf8').trimEnd()}\n\nRepository publication policy: balanced`,
  'plan.progress': () => { if (!change) return 'not available: no change named'; try { return execFileSync('openspec', ['instructions', 'apply', '--change', change, '--json'], {cwd: clone, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trimEnd(); }
    catch (e) { return `not available: ${String(e.stderr || e.stdout || e.message).split('\n').map(x => x.trim()).find(Boolean) ?? 'the command failed'}`; } } };
card = card.replace('<!-- slot: run block -->', () => block)
  .replace('<!-- slot: open items -->', () => 'A first run of this action: no open items are addressed to it.')
  .replace(/<!-- slot: fact ([^ >]+) -->/g, (_, id) => factText[id] ? factText[id]() : 'Read it at the step that needs it.');
if (/<!-- slot/.test(card)) throw new Error('an unfilled slot comment remains');
const left = [...block.matchAll(/<(clone HEAD|date|the run's session id|stand-in commit \d|name|worker-base HEAD)>/g)].map(m => m[0]);
if (left.length) throw new Error(`an unfilled placeholder remains in the run block: ${[...new Set(left)].join(', ')}`);
writeFileSync(out, card);
console.log(`${out}\nbytes ${Buffer.byteLength(card)}\nsha256 ${createHash('sha256').update(card).digest('hex')}\nrules given earlier: ${given.length}\nrules printed in full: ${headings(card).length}`);
