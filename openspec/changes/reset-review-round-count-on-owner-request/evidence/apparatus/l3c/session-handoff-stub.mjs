#!/usr/bin/env node
// Live-check stub: logs argv, runs the real guard for `start --kind`, never launches anything.
import { appendFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
appendFileSync(process.env.HANDOFF_LOG ?? join(here, '../../../handoff-calls.log'), `${new Date().toISOString()} ${JSON.stringify(args)}\n`);
const [op, ...rest] = args;
const out = o => { process.stdout.write(JSON.stringify(o, null, 2) + '\n'); };
if (op === 'profile' || rest.includes('--help') || op === '--help') {
  process.exit(spawnSync('node', [join(here, 'session-handoff.real.mjs'), ...args], { stdio: 'inherit' }).status ?? 1);
}
if (op === 'start' && rest.includes('--kind')) {
  const stripped = []; for (let i = 0; i < rest.length; i++) { if (['--choice', '--model', '--thinking'].includes(rest[i])) { i++; continue; } stripped.push(rest[i]); }
  const r = spawnSync('node', [join(here, 'session-handoff.real.mjs'), 'start', ...stripped], { encoding: 'utf8' });
  let parsed = {}; try { parsed = JSON.parse(r.stdout); } catch {}
  if (['review-coverage-not-isolated', 'review-round-missing', 'review-round-limit'].includes(parsed.reason)) { process.stdout.write(r.stdout); process.exit(0); }
  out({ implementation: 'paseo-review', status: 'completed', reason: 'review-collected',
    reviewText: 'Stage 1 result (synthetic). Finding 1 (non-blocking): task 1.2 could name the guide path.\n\n## Limitations\nSynthetic stub review; nothing was inspected.' });
  process.exit(0);
}
out({ implementation: 'manual', status: 'refused', reason: 'live-check-stub', manualHandoff: '' });
