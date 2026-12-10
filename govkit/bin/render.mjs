// Prints one action of the kit as the card an agent will see, or the static text.
// Usage: node govkit/bin/render.mjs <action> [--stage intent|open | --phase 1|2 [--way <way>]] [--standards <id>,<id>] [--whole [--given <id>,<id>]]
//        node govkit/bin/render.mjs --static
// The card is the agent's form: the steps of the stage, one line per record, rule and standard. `--whole` prints the old form
// (every template, rule and standard in full), which is what a worker's packet carries.
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './lib/framework.mjs';
import {renderCard, renderStatic} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), VALUE = ['--given', '--standards', '--stage', '--phase', '--way'], value = flag => { const i = args.indexOf(flag); return i >= 0 ? (args[i + 1] ?? '') : ''; };
const list = flag => value(flag).split(',').filter(Boolean);
const staticOnly = args.includes('--static'), stage = value('--stage') || undefined;
const phase = value('--phase'), way = value('--way'), planning = phase ? {phase, way} : undefined;
const action = args.find((x, i) => !x.startsWith('--') && !VALUE.includes(args[i - 1]));
if ((!action && !staticOnly) || (stage && !['intent', 'open'].includes(stage)) ||
    ((args.includes('--phase') || args.includes('--way')) && (!phase || stage || staticOnly || action !== 'planning' || (args.includes('--way') && phase !== '2')))) { console.error('usage: node govkit/bin/render.mjs <action> [--stage intent|open | --phase 1|2 [--way <way>]] [--standards <id>,<id>] [--whole [--given <id>,<id>]] | --static'); process.exit(2); }
try {
  const doc = load(root);
  process.stdout.write(staticOnly ? renderStatic(doc) : renderCard(doc, action, root, {whole: args.includes('--whole'), stage, planning, given: list('--given'), standards: list('--standards')}));
} catch (e) { console.error(e.message); process.exit(1); }
