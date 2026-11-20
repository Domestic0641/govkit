// Sizes of the four cards as one session receives them in order: a rule given in full on an earlier card is one line later.
import {pathToFileURL} from 'node:url'; import {join, resolve} from 'node:path';
const kit = resolve(process.argv[2]);
const {load} = await import(pathToFileURL(join(kit, 'bin/lib/framework.mjs')).href), {renderCard} = await import(pathToFileURL(join(kit, 'bin/lib/render.mjs')).href);
const doc = load(kit), given = new Set(); let total = 0;
for (const id of ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose']) {
  const card = renderCard(doc, id, join(kit, 'templates'), {given: [...given]}), b = Buffer.byteLength(card);
  for (const m of card.matchAll(/^## Rule `([^`]+)` · /gm)) given.add(m[1]);
  total += b; console.log(id, b, `parts ${Math.ceil(b / 38800)}`); }
console.log('total', total);
