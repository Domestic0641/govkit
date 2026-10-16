// One owner-approved host observation; not a shipped command or launch path.
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { startLifecycle } from '../../../../.openspec-kit/lib/session-handoff/paseo.mjs';
import { deriveTarget } from '../../../../.openspec-kit/bin/session-handoff.mjs';

const output = new URL('./', import.meta.url);
const run = args => execFileSync('paseo', args, { encoding: 'utf8', timeout: 45_000, maxBuffer: 4 * 1024 * 1024 });
const result = await startLifecycle({ ...deriveTarget(), entry: 'osgk-plan-review',
  approval: { source: 'launch-statement-yes', ownerWords: 'Approve all', handoff: 'Execute Task 4.4 approved withheld-packet host observation' },
  deps: { withholdPacket: true },
});
await writeFile(new URL('withheld-launch-result.json', output), JSON.stringify(result, null, 2) + '\n');
if (!result.sessionId) throw Error(`No proven session to clean up: ${result.status}/${result.reason}`);
try {
  await writeFile(new URL('withheld-launch-inspect.json', output), run(['inspect', result.sessionId, '--json']));
} finally {
  run(['stop', result.sessionId]);
  run(['archive', result.sessionId]);
}
const sessions = JSON.parse(run(['ls', '--all', '--json']));
const own = sessions.filter(s => s.id === result.sessionId);
await writeFile(new URL('withheld-launch-after.json', output), JSON.stringify({
  status: execFileSync('git', ['status', '--short'], { encoding: 'utf8' }),
  log: execFileSync('git', ['log', '-1', '--oneline'], { encoding: 'utf8' }),
  // Retain only this test's row, not unrelated session names or paths.
  sessions: own,
  inspection: JSON.parse(run(['inspect', result.sessionId, '--json'])),
}, null, 2) + '\n');
if (result.status !== 'launched' || result.reason !== 'packet-withheld') throw Error('Host observation did not pass');
console.log(JSON.stringify({ status: result.status, reason: result.reason, sessionId: result.sessionId, selection: result.selection }));
