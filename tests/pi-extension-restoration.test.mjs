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
