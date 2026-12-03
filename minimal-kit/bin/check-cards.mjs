#!/usr/bin/env node
// Loads the kit's files as one framework document and runs the schema checks on it. Prints each message; exits 1 if there is any.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load, check} from './lib/framework.mjs';
const root = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..');
const doc = load(root), out = check(doc);
for (const m of out) console.log(m);
console.log(`${doc.actions.length} actions, ${doc.rules.length} rules, ${doc.information.length} records, ${doc.topics.length} topics, ${doc.profiles.length} profiles: ${out.length ? out.length + ' problems' : 'no problems'}`);
process.exit(out.length ? 1 : 0);
