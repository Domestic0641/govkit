#!/usr/bin/env node
// Reads records: list the entries of a ledger on the records branch, show one, or check a draft entry.
//   node minimal-kit/bin/record.mjs list <path> [--repo <dir>]
//   node minimal-kit/bin/record.mjs show <path> <number> [--repo <dir>]
//   node minimal-kit/bin/record.mjs check <file>
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, listEntries, validateEntry} from './lib/records.mjs';
import {readRecord} from './lib/store.mjs';

const KIT = join(import.meta.dirname, '..');
const USAGE = 'usage: record.mjs list <path> [--repo <dir>] | show <path> <number> [--repo <dir>] | check <file>';
const usage = () => { process.stderr.write(USAGE + '\n'); process.exit(2); };

const args = process.argv.slice(2);
let repo = process.cwd();
const r = args.indexOf('--repo');
if (r >= 0) { if (!args[r + 1]) usage(); repo = args[r + 1]; args.splice(r, 2); }
const [cmd, ...rest] = args;
if (!['list', 'show', 'check'].includes(cmd) || rest.length !== (cmd === 'show' ? 2 : 1)) usage();
if (cmd === 'show' && !/^\d+$/.test(rest[1])) usage();

try {
  if (cmd === 'check') {
    const entries = parseLedger(readFileSync(rest[0], 'utf8')).entries;
    if (entries.length !== 1) throw new Error(`${rest[0]}: a draft holds exactly one entry (found ${entries.length})`);
    const msgs = validateEntry(KIT, entries[0]);
    for (const m of msgs) console.log(m);
    process.exit(msgs.length ? 1 : 0);
  }
  const text = readRecord(repo, rest[0]);
  if (text === null) throw new Error(`${rest[0]}: not found on the records branch`);
  if (cmd === 'list') for (const e of listEntries(text)) console.log(`${e.number}  ${e.kind}  ${e.date}  ${e.summary}${e.status ? ` [${e.status}]` : ''}`);
  else {
    const e = parseLedger(text).entries.find(x => x.number === Number(rest[1]));
    if (!e) throw new Error(`${rest[0]}: no entry ${rest[1]}`);
    process.stdout.write(e.raw.endsWith('\n') ? e.raw : e.raw + '\n');
  }
} catch (e) {
  process.stderr.write(`${e.message}\n`);
  process.exit(1);
}
