import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';

const source = await readFile('.openspec-kit/pi/extensions/osgk-isolated-review.ts', 'utf8');
const projection = await readFile('.pi/extensions/osgk-isolated-review.ts', 'utf8');
const toolkitSync = await readFile('.openspec-kit/bin/toolkit-sync.mjs', 'utf8');
const compatibility = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

const adapterRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-adapter-test-'));
await cp('.openspec-kit/pi/extensions/osgk-isolated-review.ts', join(adapterRoot, 'adapter.ts'));
const globalModules = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
await mkdir(join(adapterRoot, 'node_modules', '@earendil-works'), { recursive: true });
await symlink(join(globalModules, '@earendil-works', 'pi-coding-agent'), join(adapterRoot, 'node_modules', '@earendil-works', 'pi-coding-agent'), 'dir');
await symlink(join(globalModules, '@earendil-works', 'pi-coding-agent', 'node_modules', 'typebox'), join(adapterRoot, 'node_modules', 'typebox'), 'dir');
const { createOsgkIsolatedReview } = await import(pathToFileURL(join(adapterRoot, 'adapter.ts')).href);

function deferred() {
  let resolve; let reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

function harness({ auth = { type: 'oauth' }, prompt = async () => {}, createSession } = {}) {
  let tool; let aborts = 0; let disposals = 0;
  const session = {
    isStreaming: false,
    messages: [{ role: 'assistant', content: [{ type: 'text', text: 'Stage 1 Advisory: complete' }] }],
    subscribe(listener) { listener({ type: 'message_start', message: { role: 'assistant', provider: 'openai-codex', model: 'gpt-5.6-sol' } }); return () => {}; },
    async prompt(packet) { this.isStreaming = true; try { return await prompt(packet); } finally { this.isStreaming = false; } },
    async abort() { aborts += 1; this.isStreaming = false; },
    dispose() { disposals += 1; },
  };
  const dependencies = {
    ModelRuntime: { async create() { return { getModel() { return {}; }, async checkAuth(_provider, options) { assert.ok(options.signal); return typeof auth === 'function' ? await auth(options.signal) : auth; } }; } },
    DefaultResourceLoader: class { async reload() {} },
    getAgentDir() { return '/tmp/pi-agent'; },
    SessionManager: { inMemory() { return {}; } },
    createAgentSession: createSession ?? (async () => ({ session })),
  };
  createOsgkIsolatedReview(dependencies, 20)({ registerTool(value) { tool = value; } });
  const execute = (signal = new AbortController().signal) => tool.execute('call', { packet: 'frozen packet', profile: 'stage-1-reviewer', model: 'gpt-5.6-sol', reasoning: 'medium' }, signal);
  return { execute, session, counts: () => ({ aborts, disposals }) };
}

test('Pi isolated-review adapter exposes only the frozen profile inputs', () => {
  assert.match(source, /name: "osgk_isolated_review"/u);
  assert.match(source, /packet: Type\.String/u);
  assert.match(source, /profile: Type\.Union/u);
  assert.match(source, /model: Type\.String/u);
  assert.match(source, /reasoning: Type\.String/u);
  assert.doesNotMatch(source, /parameters:[\s\S]{0,800}(provider|cwd|tools|agent|taskCount|session): Type\./u);
});

test('Pi isolated-review adapter fixes provider, tools, session, timeout, and role labels', () => {
  assert.match(source, /const PROVIDER = "openai-codex"/u);
  assert.match(source, /const READ_ONLY_TOOLS = \["read", "grep", "find", "ls"\]/u);
  assert.match(source, /SessionManager\.inMemory\(cwd\)/u);
  assert.match(source, /noExtensions: true/u);
  assert.match(source, /noSkills: true/u);
  assert.match(source, /noContextFiles: true/u);
  assert.match(source, /Stage 1 Advisory/u);
  assert.match(source, /Fresh Reader Result/u);
  assert.match(source, /runtime-identity-mismatch/u);
  assert.match(source, /invalid-child-output/u);
});

test('Pi 0.84.4 AuthCheck uses presence for readiness and absence for failure', () => {
  assert.match(source, /modelRuntime\.checkAuth\(PROVIDER, \{ signal: controller\.signal \}\)/u);
  assert.match(source, /if \(!auth\) throw new Error\("required-provider-unavailable"\)/u);
  assert.doesNotMatch(source, /auth\.status/u);
});

test('project projection delegates to the canonical distributed asset', () => {
  assert.equal(projection, 'export { default } from "../../.openspec-kit/pi/extensions/osgk-isolated-review.ts";\n');
});

test('Toolkit Sync owns the Pi adapter projection without selecting Pi generation', () => {
  assert.deepEqual(compatibility.selectedTools, ['codex']);
  assert.deepEqual(compatibility.toolDiscovery.pi.repositoryLocalSkillRoots, ['.agents/skills']);
  assert.match(toolkitSync, /PI_EXTENSION_SOURCE/u);
  assert.match(toolkitSync, /PI_EXTENSION_TARGET/u);
  assert.match(toolkitSync, /projection-collision/u);
});

test('adapter executes AuthCheck presence and absence known answers', async () => {
  const ready = harness();
  const result = await ready.execute();
  assert.equal(result.details.result, 'complete');
  assert.deepEqual(ready.counts(), { aborts: 0, disposals: 1 });
  await assert.rejects(() => harness({ auth: null }).execute(), /required-provider-unavailable/u);
});

test('adapter handles pre-abort, authentication timeout, and lock cleanup', async () => {
  const pre = harness(); const cancelled = new AbortController(); cancelled.abort();
  await assert.rejects(() => pre.execute(cancelled.signal), /cancelled/u);
  const stalled = harness({ auth: () => new Promise(() => {}) });
  await assert.rejects(() => stalled.execute(), /timeout/u);
  await assert.rejects(() => stalled.execute(), /timeout/u);
});

test('adapter aborts and disposes a failed or cancelled child and admits no malformed result', async () => {
  const childFailure = harness({ prompt: async () => { throw new Error('injected-child-failure'); } });
  await assert.rejects(() => childFailure.execute(), /injected-child-failure/u);
  assert.deepEqual(childFailure.counts(), { aborts: 0, disposals: 1 });

  const pending = deferred(); const running = harness({ prompt: () => pending.promise }); const controller = new AbortController();
  const call = running.execute(controller.signal); setTimeout(() => controller.abort(), 2);
  await assert.rejects(() => call, /cancelled/u);
  assert.deepEqual(running.counts(), { aborts: 1, disposals: 1 });

  const malformed = harness(); malformed.session.messages[0].content[0].text = 'unlabeled';
  await assert.rejects(() => malformed.execute(), /invalid-child-output/u);
  assert.deepEqual(malformed.counts(), { aborts: 0, disposals: 1 });
});

test('adapter disposes a session that resolves after setup timeout', async () => {
  const late = deferred(); let lateDisposals = 0;
  const runtime = harness({ createSession: () => late.promise });
  await assert.rejects(() => runtime.execute(), /timeout/u);
  late.resolve({ session: { dispose() { lateDisposals += 1; } } });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(lateDisposals, 1);
});
