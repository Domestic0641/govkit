import {load, check} from '/home/ubuntu/.paseo/worktrees/2zzjpg1o/runtime-renderer-parser-checker/openspec-kit2/bin/lib/framework.mjs';
const root = '/home/ubuntu/.paseo/worktrees/2zzjpg1o/runtime-renderer-parser-checker/openspec-kit2';
const rec = (d, a, id, entry) => d.actions.find(x => x.id === a).records.find(r => r.id === id && r.entry === entry);
const inv4 = d => check(d).filter(x => x.includes('written by no step'));
console.log('A. framework.md as edited:', check(load(root)).length, 'problems');
let d = load(root); delete rec(d, 'change.complete', 'change-ledger', 'completion').when; delete rec(d, 'idea.intent', 'idea', 'intent').when;
console.log('B. when of D3 items 3 and 4 removed:'); inv4(d).forEach(x => console.log('  ' + x));
d = load(root); delete rec(d, 'idea.intent', 'research', 'report').when; console.log('C. idea.intent research report when removed:'); inv4(d).forEach(x => console.log('  ' + x));
d = load(root); delete rec(d, 'change.propose', 'change', 'proposal').when; console.log("D. change.propose proposal when removed:"); inv4(d).forEach(x => console.log('  ' + x));
