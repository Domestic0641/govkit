// Prints one sha256 over every rule's and topic's Statement, every rule's Intent (or Summary) text and
// every rule's Applies value, in catalogue order. Writes nothing. Usage: node text-digest.mjs [K-dir]
import {createHash} from 'node:crypto';
import {resolve, dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const K = resolve(process.argv[2] ?? join(here, '../../../../openspec-kit2'));
const {load} = await import(pathToFileURL(join(K, 'bin/lib/framework.mjs')).href);
const doc = load(K);
const h = createHash('sha256');
const add = (tag, id, s) => h.update(`${tag}\t${id}\t${String(s ?? '')}\n\0`);
for (const t of doc.topics) add('topic.statement', t.id, t.fields.Statement);
for (const r of doc.rules) {
  add('rule.statement', r.id, r.fields.Statement);
  add('rule.summary', r.id, r.fields.Summary ?? r.fields.Intent);   // Intent before task 3.1, Summary after
  add('rule.applies', r.id, r.fields.Applies);
}
console.log(h.digest('hex'));
