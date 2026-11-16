import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { source, recoveryFixture, DIVERGED, unavailable } from './support/pi-extension-fixture.mjs';

test('Automated Evidence 2: Bash tool errors keep their prefix and add class and fix', async () => {
  const f = await recoveryFixture('osgk-overlap-');
  const bash = f.tools.get('bash');
  const slow = bash.execute('overlap-a', { command: 'sleep 1', timeout: 10 }, undefined, undefined, f.ctx);
  await assert.rejects(bash.execute('overlap-b', { command: 'true', timeout: 10 }, undefined, undefined, f.ctx),
    error => error.message.startsWith('osgk-native-bash-overlap-unsupported. Recovery: retry-safe. Rerun the command alone'));
  await slow;
  assert.match(source, /"osgk-native-input-rejection-context-mismatch\. " \+ recoveryLine\("osgk-native-input-rejection-context-mismatch"\)/);
  await rm(f.root, { recursive: true, force: true });
});

test('Automated Evidence 2: re-establish rows restore delivery after one re-establishment', async () => {
  const first = out => out.messages.find(m => m.customType === 'osgk.cgf')?.content ?? '';
  const restores = async (f, label) => {
    await f.establish();
    const next = await f.ownerMessage('Continue after ' + label);
    assert.equal(unavailable(f.text(next)), null, label);
    assert.match(f.text(next), /Working mode:\*\* GOVERNED/, label);
  };
  // Retained delivery entry missing (shown once, as after a history edit).
  const f = await recoveryFixture('osgk-restore-entry-');
  await f.ownerMessage('Begin');
  await f.establish();
  await f.ownerMessage('Bind');
  const branch = f.manager.getBranch.bind(f.manager);
  let hide = true;
  f.manager.getBranch = () => hide ? branch().filter(e => e.customType !== 'osgk.cgf-delivery') : branch();
  assert.deepEqual(unavailable(first(await f.context()))?.slice(1, 4), ['osgk-context-binding-changed', 'retained-entry-missing', 're-establish']);
  hide = false;
  await restores(f, 'retained-entry-missing');
  await rm(f.root, { recursive: true, force: true });

  // Unresolved confirmation attempt: a malformed private attempt directory.
  const g = await recoveryFixture('osgk-restore-attempt-');
  await g.ownerMessage('Begin');
  await g.establish();
  await assert.rejects(g.native('mkdir "$OSGK_PI_CONFIRMATION_TRANSPORT/not-an-attempt"'), error => {
    const details = JSON.parse(error.message);
    assert.equal(details.code, 'osgk-confirmation-attempt-unresolved');
    assert.equal(details.diagnostic.cause, 'invalid-attempt');
    assert.equal(details.recovery, 're-establish');
    return true;
  });
  await restores(g, 'confirmation-attempt-unresolved');
  await rm(g.root, { recursive: true, force: true });
});

test('Automated Evidence 2: a changed fact definition renders new-session in the headline and details', async () => {
  const f = await recoveryFixture('osgk-definition-');
  await f.ownerMessage('Begin');
  await f.establish();
  const path = join(f.root, '.openspec-kit/config/agent-actions/facts.yaml');
  await writeFile(path, (await readFile(path, 'utf8')).replace('Identifies the canonical worktree only.', 'Identifies the canonical worktree only, edited.'));
  const delivered = (await f.ownerMessage('Continue')).messages.find(m => m.customType === 'osgk.cgf')?.content ?? '';
  assert.deepEqual(unavailable(delivered)?.slice(1, 4), ['osgk-automatic-preparation-unavailable', undefined, 'new-session']);
  const details = JSON.parse(delivered.slice(delivered.lastIndexOf('\n\n{') + 2));
  assert.equal(details.diagnostic.cause, 'loaded-definition-mismatch');
  assert.equal(details.recovery, 'new-session');
  assert.ok(delivered.includes(details.fix));
  // Privacy: no raw exception text or paths in delivered text or the failure record.
  for (const text of [delivered, JSON.stringify(f.entries('osgk.cgf-failed').map(e => ({ ...e.data, worktree: undefined })))]) {
    assert.ok(!text.includes(f.root), 'no path');
    assert.doesNotMatch(text, /fact-implementation-invalid|Error:|\bat .+\.mjs:\d+/);
  }
  await rm(f.root, { recursive: true, force: true });
});

test('Automated Evidence 2: re-establishment recovers with the fault still in place', async () => {
  const first = out => out.messages.find(m => m.customType === 'osgk.cgf')?.content ?? '';
  // Retained delivery entry stays missing.
  const f = await recoveryFixture('osgk-keep-entry-');
  await f.ownerMessage('Begin');
  await f.establish();
  await f.ownerMessage('Bind');
  const branch = f.manager.getBranch.bind(f.manager);
  const hidden = new Set(branch().filter(e => e.customType === 'osgk.cgf-delivery').map(e => e.id));
  f.manager.getBranch = () => branch().filter(e => !hidden.has(e.id));
  assert.equal(unavailable(first(await f.context()))?.[2], 'retained-entry-missing');
  await f.establish();
  const next = await f.ownerMessage('After entry loss');
  assert.equal(unavailable(f.text(next)), null);
  assert.match(f.text(next), /Working mode:\*\* GOVERNED/);
  await rm(f.root, { recursive: true, force: true });

  // The state result stays stripped from every later context.
  const g = await recoveryFixture('osgk-keep-state-');
  await g.ownerMessage('Begin');
  await g.establish();
  const stateCall = g.manager.getBranch().filter(e => e.customType === 'osgk.action' && e.data.native?.toolCallId).at(-1).data.native.toolCallId;
  const build = g.manager.buildSessionContext.bind(g.manager);
  g.manager.buildSessionContext = () => { const c = build(); return { ...c, messages: c.messages.filter(m => !(m.role === 'toolResult' && m.toolCallId === stateCall)) }; };
  assert.equal(unavailable(first(await g.context()))?.[2], 'state-result-mismatch');
  await g.establish();
  const after = await g.ownerMessage('After state loss');
  assert.equal(unavailable(g.text(after)), null);
  assert.match(g.text(after), /Working mode:\*\* GOVERNED/);
  await rm(g.root, { recursive: true, force: true });
});

test('Automated Evidence 1: cut-off rules after the marker warn and continue', async () => {
  const agents = await readFile(join(process.cwd(), 'AGENTS.md'), 'utf8');
  const marker = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->';
  const f = await recoveryFixture('osgk-cutoff-', { prompt: agents.slice(0, agents.indexOf(marker) + marker.length) });
  const out = (await f.ownerMessage('Begin')).messages.find(m => m.customType === 'osgk.cgf')?.content ?? '';
  assert.match(out, DIVERGED);
  assert.equal(unavailable(out), null);
  await rm(f.root, { recursive: true, force: true });
});
