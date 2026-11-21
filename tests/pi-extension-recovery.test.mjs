import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { source, loadExtension, recoveryFixture, DIVERGED, unavailable } from './support/pi-extension-fixture.mjs';

test('Automated Evidence 1: diverged rules warn and continue, absent rules fail closed', async () => {
  const f = await recoveryFixture('osgk-diverged-');
  await f.ownerMessage('Begin');
  await f.establish();
  const block = await readFile(join(process.cwd(), '.openspec-kit/templates/agents-block.md'), 'utf8');
  await writeFile(join(f.root, '.openspec-kit/templates/agents-block.md'), block.replace('Project capabilities are what', 'Edited: project capabilities are what'));
  const failedBefore = f.entries('osgk.cgf-failed').length;
  const next = await f.ownerMessage('Continue');
  const delivered = next.messages.filter(m => m.customType === 'osgk.cgf');
  assert.equal(delivered.length, 1);
  assert.match(delivered[0].content, DIVERGED);
  assert.match(delivered[0].content, /Automatic pre-model Governance context/);
  assert.equal(unavailable(delivered[0].content), null);
  // Reuse continues: the later request carries no reminder; the warning was on the owner-message delivery.
  await f.native('true');
  const later = await f.context();
  assert.equal(later.messages.filter(m => m.customType === 'osgk.cgf').length, 0);
  assert.ok(!JSON.stringify(later.messages).includes('Governance context for this response'));
  assert.equal(f.entries('osgk.cgf-failed').length, failedBefore);
  // Manual recovery in the diverged state binds with the warning too.
  const reestablished = await f.establish();
  assert.equal(reestablished.details.osgk.kind, 'determination-recorded');
  const stateCall = f.manager.getBranch().filter(e => e.customType === 'osgk.action' && e.data.native?.toolCallId).at(-1).data.native.toolCallId;
  const stripped = f.manager.buildSessionContext().messages.filter(m => !(m.role === 'toolResult' && m.toolCallId === stateCall));
  const broken = await f.events.get('context')({ messages: stripped }, f.ctx);
  assert.equal(unavailable(broken.messages.find(m => m.customType === 'osgk.cgf').content)[2], 'state-result-mismatch');
  await f.native('./osgk governance.confirm-frame');
  // Manual recovery binds silently and keeps uncertainty.
  assert.equal((await f.context()).messages.filter(m => m.customType === 'osgk.cgf').length, 0);
  await f.establish();
  const recovered = await f.context();
  assert.equal(recovered.messages.filter(m => m.customType === 'osgk.cgf').length, 0);
  assert.ok(!JSON.stringify(recovered.messages).includes('Governance context for this response'));
  await rm(f.root, { recursive: true, force: true });
});

test('Automated Evidence 1: a session without the OSGK managed block fails closed', async () => {
  const f = await recoveryFixture('osgk-absent-', { prompt: 'Generic system prompt without project rules.' });
  for (const message of ['Begin', 'Again']) {
    const out = await f.ownerMessage(message);
    const match = unavailable(out.messages.find(m => m.customType === 'osgk.cgf')?.content ?? '');
    assert.deepEqual(match?.slice(1, 4), ['osgk-context-binding-changed', 'system-prompt-missing', 'new-session'], message);
  }
  assert.ok(f.entries('osgk.cgf-failed').filter(e => e.data.diagnostic === 'osgk-context-binding-changed').every(e => e.data.cause === 'system-prompt-missing'));
  await rm(f.root, { recursive: true, force: true });
});

test('Automated Evidence 2: history causes and one-step restoration', async () => {
  // Rewritten history: an earlier owner message no longer matches the covered prefix.
  const f = await recoveryFixture('osgk-rewritten-');
  await f.ownerMessage('Begin');
  await f.establish();
  const branch = f.manager.getBranch.bind(f.manager);
  f.manager.getBranch = () => branch().map(e => e.type === 'message' && e.message.role === 'user' && e.message.content === 'Begin' ? { ...e, id: 'rewritten-user' } : e);
  const failed = unavailable(f.text(await f.context()));
  assert.deepEqual(failed?.slice(1, 4), ['osgk-context-binding-changed', 'history-rewritten', 're-establish']);
  assert.equal(f.entries('osgk.cgf-failed').at(-1).data.cause, 'history-rewritten');
  // One re-establishment, then the next owner message, restores qualified delivery.
  await f.establish();
  const restored = await f.ownerMessage('Continue');
  assert.equal(unavailable(f.text(restored)), null);
  assert.match(f.text(restored), /Working mode:\*\* GOVERNED/);
  await rm(f.root, { recursive: true, force: true });

  // More than 4096 owner messages: its own cause, class stop.
  const g = await recoveryFixture('osgk-too-long-');
  await g.ownerMessage('Begin');
  for (let i = 0; i < 4096; i++) g.manager.appendMessage({ role: 'user', content: 'filler ' + i, timestamp: Date.now() });
  const long = unavailable(g.text(await g.context()));
  assert.deepEqual(long?.slice(1, 4), ['osgk-context-binding-changed', 'history-too-long', 'stop']);
  await rm(g.root, { recursive: true, force: true });
});

test('every allowlisted and designed failure has an explicit recovery row', async () => {
  const { FAILURE_RECOVERY, confirmationFailureDetails } = await loadExtension();
  const allowlist = /diagnostic = (\[[^\]]+\])\.includes\(diagnostic\)/.exec(source)?.[1];
  assert.ok(allowlist, 'markProjectionFailure allowlist not found');
  const designed = [
    ...JSON.parse(allowlist), 'osgk-automatic-preparation-unavailable', 'osgk-native-input-rejection-context-mismatch',
    'osgk-native-bash-overlap-unsupported', 'osgk-bash-settings-unreadable', 'osgk-native-interruption', 'osgk-native-timeout',
    ...['system-prompt-missing', 'session-or-worktree-changed', 'history-rewritten', 'history-too-long', 'retained-entry-missing', 'state-result-mismatch'].map(cause => 'osgk-context-binding-changed:' + cause),
    'osgk-confirmation-attempt-unresolved:loaded-definition-mismatch',
  ];
  for (const key of designed) {
    assert.ok(Object.hasOwn(FAILURE_RECOVERY, key), key);
    assert.ok(['retry-safe', 're-establish', 'new-session', 'owner-action', 'stop'].includes(FAILURE_RECOVERY[key].recovery), key);
    assert.ok(FAILURE_RECOVERY[key].fix, key);
  }
  assert.equal(confirmationFailureDetails({ cause: 'result-invalid' }).recovery, 're-establish');
  assert.equal(confirmationFailureDetails({ cause: 'loaded-definition-mismatch' }).recovery, 'new-session');
  assert.equal(confirmationFailureDetails({ cause: 'native-interruption', attemptPresent: false, completionPresent: false }).recovery, 'owner-action');
  // Automated Evidence E1: a Bash time limit is not reported as an owner interruption.
  const timeout = confirmationFailureDetails({ cause: 'native-timeout', attemptPresent: false, completionPresent: false });
  assert.equal(timeout.code, 'osgk-native-timeout');
  assert.equal(timeout.recovery, 'owner-action');
  assert.doesNotMatch(timeout.fix, /possibly by the owner/);
  assert.match(timeout.fix, /Do not rerun/);
  // A killed review-poll continues from saved state; a killed start is still never rerun.
  assert.match(timeout.fix, /killed `session-handoff\.mjs review-poll`: rerun the same `review-poll` command/);
  assert.match(timeout.fix, /never rerun `start`/);
  // Without a known limit the static entry is the whole fix; with one, only a sentence is prefixed.
  assert.doesNotMatch(timeout.fix, /time limit was/);
  assert.equal(timeout.diagnostic.timeoutSeconds, undefined);
  const limited = confirmationFailureDetails({ cause: 'native-timeout', attemptPresent: false, completionPresent: false, nativeInterruption: 'timeout', timeoutSeconds: 120, timeoutSource: 'injected' });
  assert.equal(limited.fix, 'The Bash time limit was 120 seconds (applied by the provider or another extension). ' + timeout.fix);
  assert.equal(limited.diagnostic.timeoutSeconds, 120);
  assert.equal(limited.diagnostic.timeoutSource, 'injected');
  assert.match(confirmationFailureDetails({ cause: 'native-timeout', attemptPresent: false, completionPresent: false, nativeInterruption: 'timeout', timeoutSeconds: 3, timeoutSource: 'call' }).fix, /^The Bash time limit was 3 seconds \(set by the call\)\. /);
  assert.match(confirmationFailureDetails({ cause: 'native-timeout', attemptPresent: false, completionPresent: false, nativeInterruption: 'timeout', timeoutSeconds: 3, timeoutSource: 'bogus' }).fix, /^The Bash time limit was 3 seconds \(source unknown\)\. /);
  // The abort case is unchanged and never carries a limit.
  const abort = confirmationFailureDetails({ cause: 'native-interruption', attemptPresent: false, completionPresent: false });
  const abortWithLimit = confirmationFailureDetails({ cause: 'native-interruption', attemptPresent: false, completionPresent: false, nativeInterruption: 'abort', timeoutSeconds: 3, timeoutSource: 'call' });
  assert.equal(abortWithLimit.fix, abort.fix);
  assert.equal(abortWithLimit.diagnostic.timeoutSeconds, undefined);
  assert.equal(abort.code, 'osgk-native-interruption');
  assert.match(abort.fix, /possibly by the owner/);
  assert.equal(confirmationFailureDetails({ cause: 'native-timeout', attemptPresent: true }).code, 'osgk-confirmation-attempt-unresolved');
});

test('Automated Evidence 3: follow-on failures name their origin until a recorded determination', async () => {
  // A preparation failure is re-delivered as itself; the follow-on is recorded.
  const absent = await recoveryFixture('osgk-origin-absent-', { prompt: 'No project rules.' });
  const first = f => f.messages.find(m => m.customType === 'osgk.cgf')?.content ?? '';
  const delivered = first(await absent.ownerMessage('Begin'));
  assert.deepEqual(unavailable(delivered)?.slice(1, 3), ['osgk-context-binding-changed', 'system-prompt-missing']);
  assert.deepEqual(absent.entries('osgk.cgf-failed').map(e => e.data.diagnostic), ['osgk-context-binding-changed', 'osgk-context-receipt-uncertain']);
  assert.ok(absent.entries('osgk.cgf-failed').every(e => Object.keys(e.data).every(k => ['schema', 'sessionId', 'worktree', 'diagnostic', 'cause'].includes(k))));
  await rm(absent.root, { recursive: true, force: true });

  // While uncertainty persists, a receipt-uncertain follow-on names its origin and takes its class.
  const f = await recoveryFixture('osgk-origin-');
  await f.ownerMessage('Begin');
  await f.establish();
  const stateCall = f.manager.getBranch().filter(e => e.customType === 'osgk.action' && e.data.native?.toolCallId).at(-1).data.native.toolCallId;
  await f.events.get('context')({ messages: f.manager.buildSessionContext().messages.filter(m => !(m.role === 'toolResult' && m.toolCallId === stateCall)) }, f.ctx);
  await f.native('./osgk governance.confirm-frame');
  await f.context(); // Manual recovery: binding restored, uncertainty and origin kept.
  const controller = new AbortController(); controller.abort();
  f.ctx.signal = controller.signal;
  const followOn = first(await f.ownerMessage('Interrupted'));
  assert.deepEqual(unavailable(followOn)?.slice(1, 4), ['osgk-context-receipt-uncertain', undefined, 're-establish']);
  assert.match(followOn, /Follows from osgk-context-binding-changed: state-result-mismatch\./);
  // A second follow-on in the same uncertain period still names the first failure.
  const chained = first(await f.ownerMessage('Interrupted again'));
  delete f.ctx.signal;
  assert.deepEqual(unavailable(chained)?.slice(1, 4), ['osgk-context-receipt-uncertain', undefined, 're-establish']);
  assert.match(chained, /Follows from osgk-context-binding-changed: state-result-mismatch\./);

  // A recorded determination clears the origin; a later unrelated failure names none.
  await f.establish();
  await f.ownerMessage('Continue');
  f.manager.getSessionId = () => 'different-session';
  const unrelated = first(await f.context());
  assert.deepEqual(unavailable(unrelated)?.slice(1, 4), ['osgk-context-binding-changed', 'session-or-worktree-changed', 'new-session']);
  assert.doesNotMatch(unrelated, /Follows from/);
  await rm(f.root, { recursive: true, force: true });
});
