// Prints one action of the kit as the card an agent will see, or the static text.
// Usage: node govkit/bin/render.mjs <action> [--stage intent|open | --view intent|expanded [--delta]] [--standards <id>,<id>] [--whole [--given <id>,<id>]]
//        node govkit/bin/render.mjs --static
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './lib/framework.mjs';
import {renderCard, renderStatic} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), VALUE = ['--given', '--standards', '--stage', '--view'], value = flag => { const i = args.indexOf(flag); return i >= 0 ? (args[i + 1] ?? '') : ''; };
const list = flag => value(flag).split(',').filter(Boolean);
const staticOnly = args.includes('--static'), stage = value('--stage') || undefined;
const view = value('--view') || undefined, delta = args.includes('--delta'), planning = view ? {view, delta} : undefined;
const action = args.find((x, i) => !x.startsWith('--') && !VALUE.includes(args[i - 1]));
if ((!action && !staticOnly) || (stage && !['intent', 'open'].includes(stage)) ||
    ((args.includes('--view') || delta) && (!['intent', 'expanded'].includes(view) || stage || staticOnly || action !== 'planning' || (delta && view !== 'expanded')))) {
  console.error('usage: node govkit/bin/render.mjs <action> [--stage intent|open | --view intent|expanded [--delta]] [--standards <id>,<id>] [--whole [--given <id>,<id>]] | --static'); process.exit(2);
}
try {
  const doc = load(root);
  process.stdout.write(staticOnly ? renderStatic(doc) : renderCard(doc, action, root, {whole: args.includes('--whole'), stage, planning, given: list('--given'), standards: list('--standards')}));
} catch (e) { console.error(e.message); process.exit(1); }
