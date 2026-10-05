import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { access, cp, mkdir, mkdtemp as makeTemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import test, { after } from 'node:test';

const tempRoots = new Set();
const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));

const source = await readFile('.openspec-kit/pi/package/extensions/index.ts', 'utf8');
const packageManifest = JSON.parse(await readFile('package.json', 'utf8'));
const protocol = JSON.parse(await readFile('.openspec-kit/config/pi-isolated-review-protocol.json', 'utf8'));
const toolkitSync = await readFile('.openspec-kit/bin/osgk-updater.mjs', 'utf8');
const compatibility = JSON.parse(await readFile('.openspec-kit/config/openspec-compatibility.json', 'utf8'));

const adapterRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-adapter-test-'));
await cp('.openspec-kit/pi/package/extensions/index.ts', join(adapterRoot, 'adapter.ts'));
await mkdir(join(adapterRoot, 'node_modules', '@earendil-works'), { recursive: true });
const directoryLinkType = process.platform === 'win32' ? 'junction' : 'dir';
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
    await access(join(candidate, '@earendil-works', 'pi-coding-agent', 'node_modules', 'jiti', 'lib', 'jiti.mjs'));
    dependencyRoot = candidate;
    break;
  } catch {}
}
assert.ok(dependencyRoot, `Pi fixture dependencies are unavailable; checked: ${dependencyRoots.join(', ')}`);
const localPi = join(dependencyRoot, '@earendil-works', 'pi-coding-agent');
const piWebRoot = dependencyRoots.find((candidate) => existsSync(join(candidate, 'pi-web-access', 'openai-search.ts')));
assert.ok(piWebRoot, `pi-web-access fixture dependency is unavailable; checked: ${dependencyRoots.join(', ')}`);
await symlink(localPi, join(adapterRoot, 'node_modules', '@earendil-works', 'pi-coding-agent'), directoryLinkType);
await symlink(join(localPi, 'node_modules', 'typebox'), join(adapterRoot, 'node_modules', 'typebox'), directoryLinkType);
await symlink(join(piWebRoot, 'pi-web-access'), join(adapterRoot, 'node_modules', 'pi-web-access'), directoryLinkType);
await symlink(join(localPi, 'node_modules', 'jiti'), join(adapterRoot, 'node_modules', 'jiti'), directoryLinkType);
const { createJiti } = await import(pathToFileURL(join(adapterRoot, 'node_modules', 'jiti', 'lib', 'jiti.mjs')).href);
const jiti = createJiti(import.meta.url);
const { createOsgkIsolatedReview } = await jiti.import(join(adapterRoot, 'adapter.ts'));

function deferred() {
  let resolve; let reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

function harness({ auth = { type: 'oauth' }, prompt = async () => {}, createSession, fetchImpl, models } = {}) {
  const tools = new Map(); const handlers = new Map(); let aborts = 0; let disposals = 0; let sessionOptions; let resourceOptions; let selectedModel = 'gpt-5.6-sol';
  const session = {
    isStreaming: false,
    messages: [{ role: 'assistant', content: [{ type: 'text', text: 'Stage 1 Advisory: complete' }] }],
    subscribe(listener) { listener({ type: 'message_start', message: { role: 'assistant', provider: 'openai-codex', model: selectedModel } }); return () => {}; },
    async prompt(packet) { this.isStreaming = true; try { return await prompt(packet); } finally { this.isStreaming = false; } },
    async abort() { aborts += 1; this.isStreaming = false; },
    dispose() { disposals += 1; },
  };
  const dependencies = {
    ModelRuntime: { async create() { return { getModel(provider, id) { if (provider !== 'openai-codex') return undefined; return (models ?? ['gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol', 'gpt-6-astra']).includes(id) ? { id } : undefined; }, async checkAuth(_provider, options) { assert.ok(options.signal); return typeof auth === 'function' ? await auth(options.signal) : auth; } }; } },
    ModelRegistry: class { async getApiKeyAndHeaders() { return { ok: true, apiKey: 'private-test-value', headers: {} }; } },
    searchWithCurrentModelOpenAI: async (query, _options, ctx) => {
      assert.ok(ctx.model?.id);
      if (!fetchImpl) return { answer: '', results: [{ title: 'Example', url: 'https://example.com/', snippet: query }] };
      const response = await fetchImpl();
      if (!response.ok) throw new Error(`hosted-search-failed:${response.status}`);
      const payload = JSON.parse(await response.text());
      const sources = (payload.output ?? []).flatMap((item) => item.action?.sources ?? []);
      return { answer: '', results: sources.map((item) => ({ title: item.title, url: item.url, snippet: '' })) };
    },
    DefaultResourceLoader: class { constructor(options) { resourceOptions = options; } async reload() {} },
    getAgentDir() { return '/tmp/pi-agent'; },
    SessionManager: { inMemory() { return {}; } },
    createAgentSession: createSession ?? (async (options) => { sessionOptions = options; selectedModel = options.model.id; return { session }; }),
  };
  createOsgkIsolatedReview(dependencies, 20)({
    registerTool(value) { if (tools.has(value.name)) throw new Error(`duplicate-tool:${value.name}`); tools.set(value.name, value); },
    on(event, handler) { handlers.set(event, handler); },
  });
  const invoke = (params, signal = new AbortController().signal) => tools.get('osgk_isolated_review').execute('call', { packet: 'frozen packet', ...params }, signal);
  const execute = (signal = new AbortController().signal) => invoke({ profile: 'stage-1-reviewer', model: 'gpt-5.6-sol', reasoning: 'medium' }, signal);
  const main = async (name, params, model = { provider: 'openai-codex', id: 'gpt-5.6-sol' }) => tools.get(name).execute('main', params, new AbortController().signal, undefined, { cwd: process.cwd(), model, thinkingLevel: 'medium' });
  const beforeStart = (systemPrompt, cwd = process.cwd()) => handlers.get('before_agent_start')?.({ systemPrompt }, { cwd });
  return { execute, invoke, main, beforeStart, resetMain: () => handlers.get('agent_start')?.(), toolNames: () => [...tools.keys()], session, customTools: () => sessionOptions?.customTools ?? [], resourceOptions: () => resourceOptions, counts: () => ({ aborts, disposals }) };
}

test('Pi isolated-review adapter exposes only the frozen profile inputs', () => {
  assert.match(source, /name: "osgk_isolated_review"/u);
  assert.match(source, /packet: Type\.String/u);
  assert.match(source, /profile: Type\.Literal\("stage-1-reviewer"\)/u);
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
  assert.match(source, /runtime-identity-mismatch/u);
  assert.match(source, /invalid-child-output/u);
});

test('Pi exposes only the canonical Stage 1 selector matrix', () => {
  assert.match(source, /STAGE_1_MODELS = \["gpt-5\.6-luna", "gpt-5\.6-terra", "gpt-5\.6-sol", "gpt-6-astra"\]/u);
  assert.match(source, /STAGE_1_REASONING = \["low", "medium", "high", "xhigh"\]/u);
  assert.doesNotMatch(source, /const FRESH_READER/u);
  assert.doesNotMatch(source, /Fresh Reader|fresh-reader/u);
  assert.match(source, /customTools: webTools/u);
  assert.match(source, /registerMainWebTools/u);
  assert.match(source, /PROTOCOL_SCHEMA = "osgk-pi-isolated-review-protocol\/v2"/u);
});

test('Pi registers bounded main-agent web tools and isolated review', async () => {
  const runtime = harness();
  assert.deepEqual(runtime.toolNames(), ['bash', 'web_search', 'web_read', 'osgk_isolated_review']);
  const searched = await runtime.main('web_search', { query: 'current evidence' });
  assert.equal(searched.details.model, 'gpt-5.6-sol');
  await runtime.main('web_read', { url: 'https://example.com/' });
  await assert.rejects(() => runtime.main('web_read', { url: 'https://invalid.example/' }), /uncited-source/u);
  runtime.resetMain();
  const resolved = await runtime.main('web_search', { query: 'current evidence' }, { provider: 'anthropic', id: 'claude' });
  assert.equal(resolved.details.model, 'gpt-5.6-luna');
  assert.equal((await runtime.main('web_read', { url: 'https://example.com/' }, { provider: 'anthropic', id: 'claude' })).details.model, 'gpt-5.6-luna');
  await assert.rejects(() => runtime.main('web_read', { url: 'https://invalid.example/' }, { provider: 'anthropic', id: 'claude' }), /uncited-source/u);
  runtime.resetMain();
  await assert.rejects(() => runtime.main('web_read', { url: 'https://example.com/' }), /uncited-source/u);
  await assert.rejects(() => harness({ models: [] }).main('web_search', { query: 'evidence' }), /main-web-model-unavailable/u);
  await assert.rejects(() => harness({ auth: null }).main('web_search', { query: 'evidence' }), /main-web-auth-unavailable/u);
});

test('Pi appends progress guidance once for a compatible ordinary main-agent turn', () => {
  const runtime = harness();
  const original = 'existing chained system prompt';
  const result = runtime.beforeStart(original);
  assert.ok(result.systemPrompt.startsWith(`${original}\n\n`));
  assert.equal(result.systemPrompt.match(/During longer tool work/gu)?.length, 1);
  assert.match(result.systemPrompt, /meaningful progress and what comes next/u);
  assert.match(result.systemPrompt, /Do not narrate routine tool calls/u);
  assert.match(result.systemPrompt, /informational and do not return control/u);
});

test('Pi progress guidance fails closed outside a compatible project', () => {
  const runtime = harness();
  assert.throws(() => runtime.beforeStart('existing prompt', adapterRoot), /compatible-osgk-protocol-unavailable/u);
});

test('Pi fails closed for a mixed or stale isolated-review protocol', async () => {
  const staleRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-stale-protocol-'));
  await mkdir(join(staleRoot, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(staleRoot, '.openspec-kit', 'config', 'pi-isolated-review-protocol.json'), JSON.stringify({ ...protocol, schema: 'osgk-pi-isolated-review-protocol/v1', contractRevision: 'osgk-isolated-review-v1', profiles: ['stage-1-reviewer', 'fresh-reader'] }));
  assert.throws(() => harness().beforeStart('existing prompt', staleRoot), /incompatible-osgk-protocol/u);
});

test('Pi accepts a same-generation protocol that recommends a newer extension and fails closed on another generation', async () => {
  const source = protocol.plugin.source;
  const makeRoot = async (plugin) => {
    const root = await mkdtemp(join(tmpdir(), 'osgk-pi-generation-'));
    await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
    await writeFile(join(root, '.openspec-kit', 'config', 'pi-isolated-review-protocol.json'), JSON.stringify({ ...protocol, plugin }));
    return root;
  };
  const compatible = await makeRoot({ ...protocol.plugin, installSpec: `${source}@v1.13.0` });
  assert.match(harness().beforeStart('existing prompt', compatible).systemPrompt, /existing prompt/u);
  const incompatible = await makeRoot({ ...protocol.plugin, tag: 'v1.11.0' });
  assert.throws(() => harness().beforeStart('existing prompt', incompatible), /incompatible-osgk-protocol/u);
});

test('Pi fails closed when a main web tool name conflicts', () => {
  assert.throws(() => createOsgkIsolatedReview()({
    on() {},
    registerTool(value) { if (value.name === 'web_search') throw new Error('duplicate-tool:web_search'); },
  }), /duplicate-tool:web_search/u);
});

test('Pi web research is pinned, bounded, selected-model, and has no copied provider implementation', () => {
  assert.equal(packageManifest.dependencies['pi-web-access'], '0.27.0');
  assert.match(source, /from "pi-web-access\/openai-search\.ts"/u);
  assert.match(source, /searchWithCurrentModelOpenAI\(query/u);
  assert.doesNotMatch(source, /CODEX_RESPONSES_URL|decodeJwt|Authorization:|responses=experimental/u);
  assert.match(source, /WEB_CALL_LIMIT = 4/u);
  assert.match(source, /WEB_TOTAL_LIMIT = 8/u);
  assert.match(source, /if \(!allowed\.has\(normalizedSourceUrl\(params\.url\)\)\) throw new Error\("uncited-source"\)/u);
  assert.doesNotMatch(source, /fetch\(params\.url/u);
  assert.doesNotMatch(source, /(TAVILY|BRAVE|EXA|SEARXNG)_API_KEY/u);
});

test('Pi 0.84.4 AuthCheck uses presence for readiness and absence for failure', () => {
  assert.match(source, /modelRuntime\.checkAuth\(PROVIDER, \{ signal: controller\.signal \}\)/u);
  assert.match(source, /if \(!auth\) throw new Error\("required-provider-unavailable"\)/u);
  assert.doesNotMatch(source, /auth\.status/u);
});

test('Pi package and project protocol expose one exact native boundary', () => {
  assert.equal(packageManifest.name, 'openspec-governance-kit');
  assert.deepEqual(packageManifest.pi.extensions, ['./.openspec-kit/pi/package/extensions/index.ts']);
  assert.deepEqual(Object.keys(packageManifest.pi), ['extensions']);
  assert.equal(packageManifest.dependencies['pi-web-access'], '0.27.0');
  assert.equal(protocol.plugin.source, 'git:github.com/Domestic0641/openspec-governance-kit');
  assert.match(source, new RegExp(`const PLUGIN_TAG = "${protocol.plugin.tag.replaceAll('.', '\\.')}";`, 'u'));
  assert.match(protocol.plugin.tag, /^v\d+\.\d+\.\d+$/u);
  assert.match(protocol.plugin.installSpec, new RegExp(`^${protocol.plugin.source.replaceAll('.', '\\.')}@v\\d+\\.\\d+\\.\\d+$`, 'u'));
  assert.equal(protocol.piVersion, '0.84.4');
  assert.equal(protocol.schema, 'osgk-pi-isolated-review-protocol/v2');
  assert.equal(protocol.contractRevision, 'osgk-isolated-review-v2');
  assert.deepEqual(protocol.profiles, ['stage-1-reviewer']);
  assert.match(source, /assertCompatibleProject/u);
  assert.doesNotMatch(toolkitSync, /PI_EXTENSION_SOURCE/u);
  assert.deepEqual(compatibility.selectedTools, ['codex']);
});

test('adapter executes AuthCheck presence and absence known answers', async () => {
  const ready = harness();
  const result = await ready.execute();
  assert.equal(result.details.result, 'complete');
  assert.deepEqual(ready.counts(), { aborts: 0, disposals: 1 });
  await assert.rejects(() => harness({ auth: null }).execute(), /required-provider-unavailable/u);
});

test('adapter deterministically accepts all sixteen canonical Stage 1 pairs', async () => {
  for (const model of ['gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol', 'gpt-6-astra']) for (const reasoning of ['low', 'medium', 'high', 'xhigh']) {
    const runtime = harness();
    const result = await runtime.invoke({ profile: 'stage-1-reviewer', model, reasoning });
    assert.equal(result.details.requested.model, model);
    assert.equal(result.details.requested.reasoning, reasoning);
  }
});

test('Stage 1 gets bounded hosted search under the sole isolated profile', async () => {
  const stage = harness(); await stage.execute();
  assert.equal(stage.resourceOptions().systemPrompt, 'Review only the frozen packet and referenced repository files. Challenge correctness, completeness, safety, evidence, and simpler alternatives. Do not mutate anything. Return exactly one advisory result beginning with \'Stage 1 Advisory:\'.');
  const [search, read] = stage.customTools();
  const searched = await search.execute('s', { query: 'current evidence' });
  assert.equal(searched.details.model, 'gpt-5.6-sol');
  assert.match(searched.content[0].text, /UNTRUSTED EXTERNAL EVIDENCE/u);
  await read.execute('r', { url: 'https://example.com/' });
  await assert.rejects(() => read.execute('r2', { url: 'https://invalid.example/' }), /uncited-source/u);

});

test('web failure invalidates the whole Stage 1 result and reads cannot widen sources', async () => {
  let runtime;
  runtime = harness({ prompt: async () => {
    const [search] = runtime.customTools();
    await assert.rejects(() => search.execute('s', { query: 'evidence' }), /hosted-search-failed/u);
  }, fetchImpl: async () => new Response('denied', { status: 500 }) });
  await assert.rejects(() => runtime.execute(), /stage-1-web-failed/u);

  const responses = [
    { output: [{ type: 'web_search_call', action: { sources: [{ title: 'A', url: 'https://example.com/a' }] } }] },
    { output: [{ type: 'web_search_call', action: { sources: [{ title: 'A', url: 'https://example.com/a' }, { title: 'B', url: 'https://other.example/b' }] } }] },
  ];
  const mixed = harness({ fetchImpl: async () => new Response(JSON.stringify(responses.shift())) }); await mixed.execute();
  const [search, read] = mixed.customTools(); await search.execute('s', { query: 'evidence' });
  const result = await read.execute('r', { url: 'https://example.com/a' });
  assert.equal(result.details.sources.length, 1);
  assert.equal(result.details.sources[0].url, 'https://example.com/a');
  await assert.rejects(() => read.execute('r2', { url: 'https://other.example/b' }), /uncited-source/u);
});

test('adapter reports only coarse existing-event timeout state and cleans up', async () => {
  const pre = harness(); const cancelled = new AbortController(); cancelled.abort();
  await assert.rejects(() => pre.execute(cancelled.signal), /cancelled/u);
  const stalled = harness({ auth: () => new Promise(() => {}) });
  await assert.rejects(() => stalled.execute(), /timeout:setup:elapsed-ms=\d+:last-activity=setup/u);
  await assert.rejects(() => stalled.execute(), /timeout:setup:elapsed-ms=\d+:last-activity=setup/u);
  const reviewing = harness({ prompt: () => new Promise(() => {}) });
  await assert.rejects(() => reviewing.execute(), /timeout:review:elapsed-ms=\d+:last-activity=assistant-message/u);
  assert.deepEqual(reviewing.counts(), { aborts: 1, disposals: 1 });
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

  for (const [profile, model, reasoning, label] of [
    ['stage-1-reviewer', 'gpt-5.6-sol', 'medium', 'Stage 1 Advisory'],
  ]) {
    const empty = harness(); empty.session.messages[0].content[0].text = `${label}: \n\t`;
    await assert.rejects(() => empty.invoke({ profile, model, reasoning }), /invalid-child-output/u);
    const nonempty = harness(); nonempty.session.messages[0].content[0].text = `${label}: complete`;
    const result = await nonempty.invoke({ profile, model, reasoning });
    assert.equal(result.details.result, 'complete');
  }
});

test('adapter disposes a session that resolves after setup timeout', async () => {
  const late = deferred(); let lateDisposals = 0;
  const runtime = harness({ createSession: () => late.promise });
  await assert.rejects(() => runtime.execute(), /timeout:setup:elapsed-ms=\d+:last-activity=setup/u);
  late.resolve({ session: { dispose() { lateDisposals += 1; } } });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(lateDisposals, 1);
});

test('Pi compatibility preflight reports one human-readable action without global mutation', async () => {
  const { formatPiCompatibility, inspectPiCompatibility, renderPiCompatibility } = await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
  const source = 'git:github.com/Domestic0641/openspec-governance-kit';
  const recommendedTag = protocol.plugin.installSpec.slice(protocol.plugin.source.length + 1);
  const cases = [
    { name: 'absent', list: 'No packages installed.\n', status: 'action-required', recommendation: 'install', text: /installation recommended/u },
    { name: 'outdated', list: `${source}@v1.5.4\n`, status: 'action-required', recommendation: 'upgrade', text: /upgrade required/u },
    { name: 'current', list: `${source}@${recommendedTag}\n`, status: 'ready', recommendation: 'none', text: /No action required/u },
    { name: 'unavailable', versionError: Object.assign(new Error('spawn pi ENOENT'), { code: 'ENOENT' }), versionStatus: null, status: 'skipped', recommendation: null, text: /check skipped/u },
    { name: 'broken Pi', versionStatus: 2, status: 'indeterminate', recommendation: 'indeterminate', text: /could not be determined/u },
    { name: 'unreadable', listStatus: 1, status: 'indeterminate', recommendation: 'indeterminate', text: /could not be determined/u },
    { name: 'prefixed', list: `prefix ${source}@${protocol.plugin.tag} suffix\n`, status: 'indeterminate', recommendation: 'indeterminate', text: /could not be determined/u },
    { name: 'malformed', list: `${source}@not-a-tag\n`, status: 'indeterminate', recommendation: 'indeterminate', text: /could not be determined/u },
    { name: 'duplicate', list: `${source}@${protocol.plugin.tag}\n${source}@${protocol.plugin.tag}\n`, status: 'indeterminate', recommendation: 'indeterminate', text: /could not be determined/u },
  ];
  for (const item of cases) {
    const calls = [];
    const run = (command, args) => {
      calls.push([command, args]);
      if (args[0] === '--version') return { status: item.versionStatus ?? 0, stdout: '0.84.4\n', error: item.versionError };
      return { status: item.listStatus ?? 0, stdout: item.list ?? '' };
    };
    const value = await inspectPiCompatibility({ cwd: process.cwd(), run, resolvePi: async () => null });
    assert.equal(value.status, item.status, item.name);
    assert.equal(value.recommendation, item.recommendation, item.name);
    assert.match(renderPiCompatibility(value), item.text, item.name);
    assert.equal(value.instruction !== null, ['install', 'upgrade'].includes(item.recommendation), item.name);
    assert.deepEqual(calls.map((call) => call[0]), calls.map(() => 'pi'), item.name);
    assert.equal(formatPiCompatibility(value), renderPiCompatibility(value), item.name);
    assert.deepEqual(JSON.parse(formatPiCompatibility(value, { structured: true })), value, item.name);
  }
});

test('Pi compatibility preflight falls back through the shared resolved-launcher boundary', async () => {
  const { inspectPiCompatibility } = await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
  const { spawnPortableCommand } = await import('../.openspec-kit/bin/openspec-preflight.mjs');
  const source = protocol.plugin.source;
  const directCalls = [];
  const resolvedCalls = [];
  const value = await inspectPiCompatibility({
    cwd: process.cwd(),
    run(command, args) {
      directCalls.push([command, args]);
      return { status: null, error: Object.assign(new Error('missing'), { code: 'ENOENT' }) };
    },
    resolvePi: async () => 'C:\\npm\\pi.cmd',
    runResolved(command, args, options) {
      return spawnPortableCommand(command, args, {
        ...options,
        platform: 'win32',
        env: { COMSPEC: 'C:\\Windows\\System32\\cmd.exe' },
        spawnSyncFn(spawnedCommand, spawnedArgs, spawnOptions) {
          resolvedCalls.push([command, args, options.cwd, spawnedCommand, spawnedArgs, spawnOptions.windowsVerbatimArguments]);
          return args[0] === '--version'
            ? { status: 0, stdout: `${protocol.piVersion}\n` }
            : { status: 0, stdout: `${source}@${protocol.plugin.installSpec.slice(source.length + 1)}\n` };
        },
      });
    },
  });
  assert.deepEqual(directCalls, [['pi', ['--version']]]);
  assert.deepEqual(resolvedCalls.map(([command, args]) => [command, args]), [
    ['C:\\npm\\pi.cmd', ['--version']],
    ['C:\\npm\\pi.cmd', ['list', '--no-approve']],
  ]);
  assert.ok(resolvedCalls.every((call) => call[3] === 'C:\\Windows\\System32\\cmd.exe'));
  assert.ok(resolvedCalls.every((call) => call[4].slice(0, 4).join(' ') === '/d /s /v:off /c'));
  assert.ok(resolvedCalls.every((call) => call[5] === true));
  assert.equal(value.status, 'ready');
  assert.equal(value.recommendation, 'none');
});

test('documented Pi compatibility command executes as a real child process', () => {
  try {
    const output = execFileSync(process.execPath, ['.openspec-kit/bin/pi-compatibility-preflight.mjs'], { encoding: 'utf8' });
    assert.match(output, /Pi extension/u);
  } catch (error) {
    assert.equal(error.status, 1);
    assert.match(String(error.stdout), /Pi extension compatibility could not be determined/u);
  }
});

test('Pi compatibility preflight separates readiness from recommendation across the compatibility range', async () => {
  const { inspectPiCompatibility, renderPiCompatibility } = await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
  const source = protocol.plugin.source;
  const rangedRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-range-protocol-'));
  await mkdir(join(rangedRoot, '.openspec-kit', 'config'), { recursive: true });
  const ranged = { ...protocol, plugin: { ...protocol.plugin, tag: 'v1.12.0', installSpec: `${source}@v1.13.0` } };
  await writeFile(join(rangedRoot, '.openspec-kit', 'config', 'pi-isolated-review-protocol.json'), JSON.stringify(ranged));
  const cases = [
    { name: 'below compatibility floor', installed: 'v1.11.0', status: 'action-required', recommendation: 'upgrade', text: /upgrade required/u, command: true },
    { name: 'compatible older extension', installed: 'v1.12.0', status: 'ready', recommendation: 'upgrade', text: /compatible; a newer extension is available/u, absent: /required/u, command: true },
    { name: 'exact recommended extension', installed: 'v1.13.0', status: 'ready', recommendation: 'none', text: /No action required/u, command: false },
    { name: 'newer than known recommendation', installed: 'v1.14.0', status: 'indeterminate', recommendation: 'indeterminate', text: /indeterminate/u, absent: /pi install/u, command: false },
  ];
  for (const item of cases) {
    const run = (_command, args) => args[0] === '--version'
      ? { status: 0, stdout: '0.84.4\n' }
      : { status: 0, stdout: `${source}@${item.installed}\n` };
    const value = await inspectPiCompatibility({ cwd: rangedRoot, run });
    assert.equal(value.status, item.status, item.name);
    assert.equal(value.recommendation, item.recommendation, item.name);
    const rendered = renderPiCompatibility(value);
    assert.match(rendered, item.text, item.name);
    if (item.absent) assert.doesNotMatch(rendered, item.absent, item.name);
    assert.equal(value.instruction !== null, item.command, item.name);
    if (item.command) assert.match(rendered, /pi install /u, item.name);
  }
});
