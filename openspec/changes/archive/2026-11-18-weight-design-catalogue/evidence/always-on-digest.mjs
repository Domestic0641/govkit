// Evidence apparatus for change weight-design-catalogue (Automated Evidence 6, round 2). Read-only.
// Prints the SHA-256 of JSON [[id, Statement], …] for F's always-on rules, at a commit or in the working tree.
// Usage, from the repository root: node openspec/changes/weight-design-catalogue/evidence/always-on-digest.mjs [<commit>]
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const K = process.cwd() + '/openspec-kit2';
const {parse} = await import(K + '/bin/lib/framework.mjs');
const at = process.argv[2];
const text = at ? execFileSync('git', ['show', `${at}:openspec-kit2/framework.md`], {encoding: 'utf8', maxBuffer: 1 << 26}) : readFileSync(K + '/framework.md', 'utf8');
const rules = parse(text).rules.filter(r => String(r.fields.Applies).trim() === 'always');
console.log(rules.length, createHash('sha256').update(JSON.stringify(rules.map(r => [r.id, r.fields.Statement]))).digest('hex'));
