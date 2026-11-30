#!/usr/bin/env node
// The maintainer's tool for the trace from any sentence of framework.md back to the original kit (trace/README.md).
// It is no command of the catalogue: `osgk` does not dispatch it and the install does not copy it.
// Usage, from the repository root:
//   node .openspec-kit/bin/trace.mjs split [--now] [<id>…]     the numbered sentences of an action, a rule, a preamble topic or a fact,
//                                                                as in the reference copy; --now reads framework.md. No id: every element
//   node .openspec-kit/bin/trace.mjs rows <ledger> <row>…      ledger rows of the conversion: the original kit's file and paragraph,
//                                                                its statement and its destination
//   node .openspec-kit/bin/trace.mjs original [--m1] <id>…     the element whole, from reference/framework-before-m3.md; --m1 prints
//                                                                a rule or topic from reference/rules-before-m1.md
//   node .openspec-kit/bin/trace.mjs check [--summary] [--through G<n> --groups <groups.md>] [--kit <dir>]
//                                                                the table check: `0 problems` when every sentence has one row and every
//                                                                row holds (trace/lib/check.mjs lists the eleven checks). --summary prints
//                                                                one line for each row. --through limits it to the groups up to G<n> of the
//                                                                groups file of the change that wrote the tables. --kit reads another copy
//   node .openspec-kit/bin/trace.mjs owner                      for the owner, in Markdown: the counts by placement, every removed sentence with
//                                                                its text, reason and trace, every fetched rule with the line that names it,
//                                                                every fetched fact, and every mark by roadmap item
//   node .openspec-kit/bin/trace.mjs reading --part m1 --tables <nn-nn> --out <dir>
//   node .openspec-kit/bin/trace.mjs reading --part m3 --through G<n>-G<m> --groups <groups.md> --out <dir>
//                                                                writes one packet for a session of the independent reading into <dir>:
//                                                                each row to read with its original, its placement and reason, and the
//                                                                text now that it names (trace/lib/reading.mjs). It writes only that file
// An id that names two elements (the topic and the command `record-header`) prints both; `topic:<id>`, `rule:<id>`, `fact:<id>` or `action:<id>` picks one.
// Reads only, except `reading`, which writes its one packet into the folder given.
import {resolve} from 'node:path';
import {printSplit} from '../trace/lib/split.mjs';
import {printRows} from '../trace/lib/ledger.mjs';
import {printOriginal} from '../trace/lib/original.mjs';
import {printCheck} from '../trace/lib/check.mjs';
import {printOwner} from '../trace/lib/owner.mjs';
import {printReading} from '../trace/lib/reading.mjs';

const [mode, ...rest] = process.argv.slice(2);
const VALUED = ['--through', '--groups', '--kit', '--part', '--tables', '--out'], opt = {};
for (const v of VALUED) { const i = rest.indexOf(v); if (i >= 0) { opt[v.slice(2)] = rest[i + 1]; rest.splice(i, 2); } }
const flags = rest.filter(x => x.startsWith('--')), args = rest.filter(x => !x.startsWith('--'));
const usage = () => { console.error('usage: node trace.mjs split [--now] [<id>…] | rows <ledger> <row>… | original [--m1] <id>… | check [--summary] [--through G<n> --groups <file>] [--kit <dir>] | owner | reading --part m1 --tables <nn-nn> --out <dir> | reading --part m3 --through G<n>-G<m> --groups <file> --out <dir>'); process.exit(2); };
if (mode === 'split') process.exit(printSplit(args, flags.includes('--now') ? 'now' : 'base'));
else if (mode === 'rows' && args.length >= 2) process.exit(printRows(args[0], args.slice(1)));
else if (mode === 'original' && args.length) process.exit(printOriginal(args, flags.includes('--m1')));
else if (mode === 'check') { const through = opt.through ? Number(String(opt.through).replace(/^G/, '')) : null;
  if (opt.through && (!Number.isInteger(through) || !opt.groups)) usage();
  process.exit(printCheck({through, groups: opt.groups, ...(opt.kit ? {kit: resolve(opt.kit)} : {})}, flags)); }
else if (mode === 'owner') process.exit(printOwner(opt.kit ? {kit: resolve(opt.kit)} : {}));
else if (mode === 'reading' && opt.out && ((opt.part === 'm1' && /^\d\d-\d\d$/.test(opt.tables ?? '')) || (opt.part === 'm3' && /^G\d-G\d$/.test(opt.through ?? '') && opt.groups)))
  process.exit(printReading({part: opt.part, tables: opt.tables, groups: opt.through, groupsFile: opt.groups, out: resolve(opt.out), ...(opt.kit ? {kit: resolve(opt.kit)} : {})}));
else usage();
