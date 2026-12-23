// Prints one action of the kit as the card an agent will see, or the static text.
// Usage: node govkit/bin/render.mjs <action> [--stage intent|open | --view intent|expanded] [--standards <id>,<id>]
//        node govkit/bin/render.mjs --static
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './lib/framework.mjs';
import {renderCard, renderStatic} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), VALUE = ['--standards', '--stage', '--view'], value = flag => { const i = args.indexOf(flag); return i >= 0 ? (args[i + 1] ?? '') : ''; };
const staticOnly = args.includes('--static'), stage = value('--stage') || undefined, view = value('--view') || undefined;
const action = args.find((x, i) => !x.startsWith('--') && !VALUE.includes(args[i - 1]));
if ((!action && !staticOnly) || (stage && !['intent', 'open'].includes(stage)) ||
    (args.includes('--view') && (!['intent', 'expanded'].includes(view) || stage || staticOnly || action !== 'planning'))) {
  console.error('usage: node govkit/bin/render.mjs <action> [--stage intent|open | --view intent|expanded] [--standards <id>,<id>] | --static'); process.exit(2);
}
try {
  const doc = load(root);
  process.stdout.write(staticOnly ? renderStatic(doc) : renderCard(doc, action, root, {stage, planning: view ? {view} : undefined, standards: value('--standards').split(',').filter(Boolean)}));
} catch (e) { console.error(e.message); process.exit(1); }
