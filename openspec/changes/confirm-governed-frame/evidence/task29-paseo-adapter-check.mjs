import assert from 'node:assert/strict';
import { mkdtemp, writeFile, chmod, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { paseoWatchdogAdapter } from './task29-paseo-watchdog-adapter.mjs';

const root = await mkdtemp(join(tmpdir(), 'osgk-task29-paseo-adapter-'));
const binary = join(root, 'fake-paseo');
const promptFile = join(root, 'prompt.txt');
const stateFile = join(root, 'status');
await writeFile(binary, `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2);
const action = args[0];
const state = process.env.TASK29_FAKE_STATE;
if (action === 'run') { fs.writeFileSync(state, 'running'); process.stdout.write(JSON.stringify({ agentId: 'fake-agent', status: 'running' })); }
else if (action === 'wait') { setTimeout(() => process.stdout.write(JSON.stringify({ status: 'idle' })), 10000); }
else if (action === 'stop') { fs.writeFileSync(state, 'idle'); process.stdout.write(JSON.stringify({ status: 'stopped' })); }
else if (action === 'inspect') process.stdout.write(JSON.stringify({ Status: fs.readFileSync(state, 'utf8'), Cwd: process.env.TASK29_FAKE_CWD }));
else if (action === 'send') process.stdout.write(JSON.stringify({ status: 'sent' }));
else process.exit(2);
`);
await chmod(binary, 0o700);
await writeFile(promptFile, 'Synthetic prompt.');
const originalState = process.env.TASK29_FAKE_STATE;
const originalCwd = process.env.TASK29_FAKE_CWD;
process.env.TASK29_FAKE_STATE = stateFile;
process.env.TASK29_FAKE_CWD = root;
try {
  const adapter = paseoWatchdogAdapter({ workspaceId: 'synthetic', cwd: root, model: 'synthetic', thinking: 'synthetic', title: 'Task 29 adapter check', binary });
  const dispatched = await adapter.dispatch({ promptFile });
  assert.equal(dispatched.agentId, 'fake-agent');
  assert.equal((await adapter.inspect()).status, 'running');
  const pending = adapter.wait(dispatched);
  const refusedWait = assert.rejects(pending, /wait failed/u);
  await new Promise((resolve) => setTimeout(resolve, 30));
  await adapter.cancel();
  await refusedWait;
  assert.deepEqual(await adapter.inspect(), { status: 'idle', source: 'paseo inspect --json', agentId: 'fake-agent', cwd: root });
  process.stdout.write('Paseo adapter synthetic dispatch, abort, stop and inspect passed.\n');
} finally {
  if (originalState === undefined) delete process.env.TASK29_FAKE_STATE; else process.env.TASK29_FAKE_STATE = originalState;
  if (originalCwd === undefined) delete process.env.TASK29_FAKE_CWD; else process.env.TASK29_FAKE_CWD = originalCwd;
  await rm(root, { recursive: true, force: true });
}
