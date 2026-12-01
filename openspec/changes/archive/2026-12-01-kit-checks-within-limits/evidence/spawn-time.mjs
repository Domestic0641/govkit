// A preload (node --import) that adds up the wall time the process spends inside synchronous child-process calls,
// by command and, for node and git, by first argument. At exit it writes the totals to $OSGK_SPAWN_TIME (JSON).
// Usage: OSGK_SPAWN_TIME=/tmp/x.json node --import ./spawn-time.mjs .openspec-kit/bin/check-complete.mjs --only=22
import cp from 'node:child_process';
import {syncBuiltinESMExports} from 'node:module';
import {writeFileSync} from 'node:fs';
import {basename} from 'node:path';
const totals = new Map();
for (const name of ['execFileSync', 'spawnSync']) {
  const orig = cp[name];
  cp[name] = function (cmd, args, ...rest) {
    const t = process.hrtime.bigint();
    try { return orig.call(this, cmd, args, ...rest); }
    finally {
      const ms = Number(process.hrtime.bigint() - t) / 1e6;
      const a = Array.isArray(args) ? args : [];
      let sub = '';
      if (basename(String(cmd)) === 'git') { let skip = false; for (const x of a) { if (skip) { skip = false; continue; } if (x === '-C' || x === '-c') { skip = true; continue; } if (x.startsWith('-')) continue; sub = x; break; } }
      else if (basename(String(cmd)) === 'node') sub = String(a.find(x => !String(x).startsWith('-')) ?? '').split('/').slice(-2).join('/');
      else sub = String(a[0] ?? '').slice(0, 30);
      const key = `${basename(String(cmd))} ${sub}`.trim();
      const e = totals.get(key) ?? {calls: 0, ms: 0}; e.calls++; e.ms += ms; totals.set(key, e);
    }
  };
}
syncBuiltinESMExports();
process.on('exit', () => {
  const out = [...totals].map(([k, v]) => ({command: k, calls: v.calls, seconds: Math.round(v.ms) / 1000})).sort((a, b) => b.seconds - a.seconds);
  try { writeFileSync(process.env.OSGK_SPAWN_TIME || '/tmp/osgk-spawn-time.json', `${JSON.stringify(out, null, 1)}\n`); } catch { /* evidence only */ }
});
