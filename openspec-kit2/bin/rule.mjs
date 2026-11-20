// Prints the Statement of each rule or preamble topic named, in full (helper `rule`, design D3). Writes nothing and records nothing.
// Usage: node bin/rule.mjs <id>… [--framework <path>]
// Step 0 (W3 design D3): output piped to another program or sent to a file is refused output-cut, as an action command's is; its text is
// rule text, the instructions a card carries. Exit 1, one line.
// Exit codes: 0 every id printed, or help asked (`help`, `--help`); 2 no id given (usage and the command's Definition are printed) or an unknown id (nothing on
// standard output, one line on standard error: code, recovery class, the id and the fix).
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeSync} from 'node:fs';
import {outputTarget, outputCutLine, samePlace} from './lib/output-check.mjs';
import {parse, paragraphs} from './lib/framework.mjs';
import {asCommand} from './lib/contract.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), fi = args.indexOf('--framework');
const frameworkPath = fi >= 0 ? args[fi + 1] : join(root, 'framework.md');
const ids = args.filter((x, i) => !x.startsWith('--') && args[i - 1] !== '--framework');
if (args.includes('--help') && !ids.length) ids.push('help');
if (args.length) {
  const t = outputTarget();
  if (!t.ok) {
    const line = outputCutLine(t.where, ['rule', ...args]) + '\n';
    try { writeSync(1, line); } catch {}
    if (!samePlace(1, 2)) try { writeSync(2, line); } catch {}
    process.exit(1);
  }
}
const USAGE = 'usage: node bin/rule.mjs <id>… [--framework <path>]   (osgk rule <id>…)';
const SHOWN = asCommand(USAGE, 'node bin/rule.mjs');
try {
  const doc = parse(readFileSync(frameworkPath, 'utf8'));
  const asked = ids.length === 1 && (ids[0] === 'help' || args.includes('--help'));
  if (!ids.length || asked) {
    // The part of the entry a card does not show: the Definition without the "Not built yet" paragraph (F's opening, on commands).
    const def = paragraphs(doc.commands.find(c => c.id === 'rule')?.fields.Definition).filter(p => !/^\*\*Not built yet\.\*\*/.test(p));
    console.log(SHOWN + '\n\n' + def.join('\n\n'));
    process.exit(asked ? 0 : 2);
  }
  const find = id => doc.topics.find(t => t.id === id) ?? doc.rules.find(r => r.id === id);
  const unknown = ids.find(id => !find(id));
  if (unknown !== undefined) { console.error(`unknown-rule-id (retry-safe): "${unknown}" names no rule or topic; name a rule or topic id of framework.md`); process.exit(2); }
  process.stdout.write(ids.map(id => { const x = find(id); return `## Rule \`${id}\` · ${x.title}\n\n${x.fields.Statement}\n`; }).join('\n'));
} catch (e) { console.error(e.message); process.exit(1); }
