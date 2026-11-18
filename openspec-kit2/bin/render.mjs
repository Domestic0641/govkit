// Prints one action of framework.md as the card an agent works from, or its parse as data for other tools.
// Usage: node bin/render.mjs --static   (the static rule text)
//        node bin/render.mjs <action> [--json] [--given <id>,<id>…] [--full] [--as-built] [--framework <path>]
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parse} from './lib/framework.mjs';
import {renderCard, renderStatic, actionData} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), fi = args.indexOf('--framework');
const frameworkPath = fi >= 0 ? args[fi + 1] : join(root, 'framework.md');
const gi = args.indexOf('--given');
const staticOnly = args.includes('--static');
const action = args.find((x, i) => !x.startsWith('--') && args[i - 1] !== '--framework' && args[i - 1] !== '--given');
if (!action && !staticOnly) { console.error('usage: node bin/render.mjs <action> [--json] [--given <id>,<id>…] [--full] [--as-built] [--framework <path>]'); process.exit(2); }
try {
  const doc = parse(readFileSync(frameworkPath, 'utf8'));
  if (staticOnly) process.stdout.write(renderStatic(doc));
  else if (args.includes('--json')) console.log(JSON.stringify(actionData(doc, action), null, 2));
  else process.stdout.write(renderCard(doc, action, join(dirname(frameworkPath), 'templates'), {given: gi >= 0 ? args[gi + 1].split(',').filter(Boolean) : [], full: args.includes('--full'), asBuilt: args.includes('--as-built')}));
} catch (e) { console.error(e.message); process.exit(1); }
