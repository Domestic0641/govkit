import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { cp, access, mkdir, mkdtemp as makeTemp, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import test, { after } from 'node:test';
import { createRequire } from 'node:module';

const tempRoots = new Set();
const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));

const source = await readFile('.openspec-kit/pi/package/extensions/index.ts', 'utf8');
const packageManifest = JSON.parse(await readFile('package.json', 'utf8'));
const compatibility = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

const adapterRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-adapter-test-'));
const commonGitDir = execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], { encoding: 'utf8' }).trim();
const dependencyRoots = [
  join(process.cwd(), 'node_modules'),
  join(dirname(commonGitDir), 'node_modules'),
  join(dirname(process.execPath), 'node_modules'),
  join(homedir(), '.pi', 'agent', 'git', 'github.com', 'Domestic0641', 'openspec-governance-kit', 'node_modules'),
];
let dependencyRoot;
for (const candidate of dependencyRoots) {
  try {
    const installed = join(candidate, '@earendil-works', 'pi-coding-agent', 'package.json');
    await access(installed);
    createRequire(installed).resolve('jiti');
    dependencyRoot = candidate;
    break;
  } catch {}
}
assert.ok(dependencyRoot, `Pi fixture dependencies are unavailable; checked: ${dependencyRoots.join(', ')}`);
const localPi = join(dependencyRoot, '@earendil-works', 'pi-coding-agent');
const typeboxRoot = existsSync(join(dependencyRoot, 'typebox')) ? join(dependencyRoot, 'typebox') : join(localPi, 'node_modules', 'typebox');
const { SettingsManager } = await import(pathToFileURL(join(localPi, 'dist/index.js')).href);
const jitiEntry = createRequire(join(localPi, 'package.json')).resolve('jiti');
const { createJiti } = await import(pathToFileURL(join(dirname(jitiEntry), 'jiti.mjs')).href);
const jiti = createJiti(import.meta.url, { alias: { '@earendil-works/pi-coding-agent': localPi, typebox: join(typeboxRoot, 'build/index.mjs') } });
const { createOsgkExtension } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));

function harness() {
  const tools = new Map(); const handlers = new Map();
  const ready = createOsgkExtension()({
    registerTool(value) { assert(!tools.has(value.name)); tools.set(value.name, value); },
    on(event, handler) { handlers.set(event, [...(handlers.get(event) ?? []), handler]); },
  });
  const beforeStart = async (systemPrompt, cwd = process.cwd()) => {
    await ready;
    // Progress is the first hook; Governance preparation is independently tested.
    return handlers.get('before_agent_start')[0]({ systemPrompt }, { cwd });
  };
  return { beforeStart, toolNames: async () => { await ready; return [...tools.keys()]; } };
}


async function recoveryFixture(prefix, { prompt: promptOverride } = {}) {
  const { SessionManager } = await import(pathToFileURL(join(localPi, 'dist/index.js')).href);
  const { registerActionBash } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));
  const root = await mkdtemp(join(tmpdir(), prefix));
  for (const path of ['.openspec-kit', '.agents', 'AGENTS.md', 'osgk']) await cp(path, join(root, path), { recursive: true });
  await mkdir(join(root, 'openspec/changes/active'), { recursive: true });
  await writeFile(join(root, 'openspec/changes/active/.openspec.yaml'), 'schema: spec-driven\n');
  execFileSync('git', ['init', '-b', 'change/active'], { cwd: root, stdio: 'ignore' });
  const manager = SessionManager.inMemory(root), events = new Map(), tools = new Map();
  registerActionBash({ on: (name, fn) => events.set(name, fn), registerTool: tool => tools.set(tool.name, tool), appendEntry: (type, data) => manager.appendCustomEntry(type, data) });
  const loadedPrompt = promptOverride ?? await readFile(join(root, 'AGENTS.md'), 'utf8');
  const ctx = { cwd: root, sessionManager: manager, getSystemPrompt: () => loadedPrompt, isProjectTrusted: () => true };
  const context = () => events.get('context')({ messages: manager.buildSessionContext().messages }, ctx);
  let serial = 0;
  const native = async command => {
    const id = prefix + (++serial);
    try {
      const result = await tools.get('bash').execute(id, { command, timeout: 10 }, undefined, undefined, ctx);
      manager.appendMessage({ role: 'toolResult', toolCallId: id, toolName: 'bash', content: result.content, isError: false, timestamp: Date.now() });
      return result;
    } catch (error) {
      manager.appendMessage({ role: 'toolResult', toolCallId: id, toolName: 'bash', content: [{ type: 'text', text: error.message }], isError: true, timestamp: Date.now() });
      throw error;
    }
  };
  const ownerMessage = async text => {
    await events.get('before_agent_start')({ prompt: text }, ctx);
    manager.appendMessage({ role: 'user', content: text, timestamp: Date.now() });
    return context();
  };
  const establish = () => native("./osgk governance.confirm-frame establish --mode GOVERNED --target active --entry osgk-change-execute --provenance 'Synthetic fixture scope, not authentic approval'");
  const text = projected => projected.messages.flatMap(message =>
    typeof message.content === 'string' ? [message.content] : Array.isArray(message.content) ? message.content.map(part => part?.text ?? '') : []).join('\n');
  const entries = type => manager.getBranch().filter(entry => entry.customType === type);
  events.get('session_start')({ reason: 'startup' }, ctx);
  return { root, manager, events, tools, ctx, context, native, ownerMessage, establish, text, entries };
}
const DIVERGED = /^Warning: the Governance rules this session loaded differ from `\.openspec-kit\/templates\/agents-block\.md`/;
const unavailable = text => /Automatic Governance instructions are unavailable \((osgk-[a-z-]+)(?:: ([a-z-]+))?\)\. Recovery: ([a-z-]+)\./.exec(text);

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
  const { FAILURE_RECOVERY, confirmationFailureDetails } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));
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
  const abort = confirmationFailureDetails({ cause: 'native-interruption', attemptPresent: false, completionPresent: false });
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

