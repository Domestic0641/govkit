// A preload (node --import) that counts git calls by the code that made them, for the call-site names in baseline.json.
// It wraps execFileSync and spawnSync of child_process, and for a call whose command is `git` records the git subcommand and the
// first stack frame outside git-store.mjs's own `git()` helper. At exit it writes the counts to $OSGK_STACK_SITES (JSON).
// Usage: OSGK_STACK_SITES=/tmp/x.json node --import ./stack-sites.mjs .openspec-kit/bin/check-complete.mjs --only=22
import cp from 'node:child_process';
import {syncBuiltinESMExports} from 'node:module';
import {writeFileSync} from 'node:fs';
const counts = new Map();
function note(cmd, args) {
  if (cmd !== 'git' && !String(cmd).endsWith('/git')) return;
  let sub = '-', skip = false;
  for (const a of args ?? []) { if (skip) { skip = false; continue; } if (a === '-C' || a === '-c') { skip = true; continue; } if (a.startsWith('-')) continue; sub = a; break; }
  const frames = new Error().stack.split('\n').slice(2).map(l => l.trim()).filter(l => l.startsWith('at '));
  const app = frames.filter(f => !f.includes('node:internal') && !f.includes('node:child_process'));
  const own = app.find(f => !/git-store\.mjs:\d+:\d+\)?$/.test(f) || !/at (git|Object\.git) /.test(f)) ?? app[0] ?? '?';
  // the first frame that is not the git() helper itself, then its caller
  const idx = app.findIndex(f => /git-store\.mjs/.test(f) && /at git /.test(f));
  const caller = idx >= 0 ? app[idx + 1] ?? own : own;
  const short = String(caller).replace(/^at /, '').replace(/\/home\/[^ ]*\/(\.openspec-kit\/[^ )]*)/g, '$1').replace(/file:\/\/[^ )]*\/(\.openspec-kit\/[^ )]*)/g, '$1');
  const key = `${sub} ← ${short}`;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}
for (const name of ['execFileSync', 'spawnSync', 'execFile', 'spawn']) {
  const orig = cp[name];
  cp[name] = function (cmd, args, ...rest) { note(cmd, Array.isArray(args) ? args : []); return orig.call(this, cmd, args, ...rest); };
}
syncBuiltinESMExports();   // modules that import execFileSync by name see the wrapped functions
process.on('exit', () => {
  const out = [...counts].sort((a, b) => b[1] - a[1]).map(([site, n]) => ({site, n}));
  try { writeFileSync(process.env.OSGK_STACK_SITES || '/tmp/osgk-stack-sites.json', `${JSON.stringify(out, null, 1)}\n`); } catch { /* the counts are only evidence */ }
});
