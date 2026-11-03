// Prints one action of framework.md as the card an agent works from, or its parse as data for other tools.
// Usage: node bin/render.mjs <action> [--json] [--framework <path>]
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {parse} from './lib/framework.mjs';
import {renderCard, actionData} from './lib/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), fi = args.indexOf('--framework');
const frameworkPath = fi >= 0 ? args[fi + 1] : join(root, 'framework.md');
const action = args.find((x, i) => !x.startsWith('--') && args[i - 1] !== '--framework');
if (!action) { console.error('usage: node bin/render.mjs <action> [--json] [--framework <path>]'); process.exit(2); }
try {
  const doc = parse(readFileSync(frameworkPath, 'utf8'));
  if (args.includes('--json')) console.log(JSON.stringify(actionData(doc, action), null, 2));
  else process.stdout.write(renderCard(doc, action, join(dirname(frameworkPath), 'templates')));
} catch (e) { console.error(e.message); process.exit(1); }
