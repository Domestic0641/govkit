import {readFileSync} from 'node:fs';
import {splitRow} from '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint/openspec-kit2/bin/lib/sources.mjs';
const [w, first] = process.argv.slice(2);
const WS = '/home/ubuntu/.paseo/worktrees/2zzjpg1o/move-conversion-kit-checkpoint';
const rows = readFileSync(`${WS}/roadmaps/action-framework-conversion/workspace/conversion/${w}/ledger.md`, 'utf8').split('\n').filter(l => /^\|\s*R\d+[a-z]?\s*\|/.test(l)).map(splitRow).filter(([r]) => parseInt(r.slice(1)) >= +first);
for (const l of readFileSync(`${WS}/openspec/changes/move-conversion-kit-checkpoint/evidence/hunks-${w}.tsv`, 'utf8').trim().split('\n')) {
  const [id, file, range] = l.split('\t');
  const re = new RegExp(`\\b${id} \\(`); const hit = rows.filter(r => re.test(r[4])).map(r => r[0]);
  console.log([id, file, range, hit.join(', ') || '-'].join('\t'));
}
