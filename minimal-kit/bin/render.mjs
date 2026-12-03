// Prints one action of the kit as the card an agent works from, or the static text.
// Usage: node minimal-kit/bin/render.mjs <action> [--given <id>,<id>] [--standards <id>,<id>]
//        node minimal-kit/bin/render.mjs --static
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './lib/framework.mjs';
import {renderCard, renderStatic} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), list = flag => { const i = args.indexOf(flag); return i >= 0 ? (args[i + 1] ?? '').split(',').filter(Boolean) : []; };
const staticOnly = args.includes('--static');
const action = args.find((x, i) => !x.startsWith('--') && !['--given', '--standards'].includes(args[i - 1]));
if (!action && !staticOnly) { console.error('usage: node minimal-kit/bin/render.mjs <action> [--given <id>,<id>] [--standards <id>,<id>] | --static'); process.exit(2); }
try {
  const doc = load(root);
  process.stdout.write(staticOnly ? renderStatic(doc) : renderCard(doc, action, root, {given: list('--given'), standards: list('--standards')}));
} catch (e) { console.error(e.message); process.exit(1); }
