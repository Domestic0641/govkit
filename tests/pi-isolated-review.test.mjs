import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { access, mkdir, mkdtemp as makeTemp, readFile, rm, writeFile } from 'node:fs/promises';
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
const protocol = JSON.parse(await readFile('.openspec-kit/config/pi-isolated-review-protocol.json', 'utf8'));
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
const { createOsgkIsolatedReview } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));

// Setup includes real source-identity Git probes. Allow Windows process startup
// time while still exercising the same timeout, cancellation and disposal paths.
const fixtureTimeoutMs = process.platform === 'win32' ? 1_000 : 100;

function deferred() {
  let resolve; let reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

function harness({ auth = { type: 'oauth' }, prompt = async () => {}, createSession, models, observedProvider = 'openai-codex', observedModel, resourceLoader } = {}) {
  const tools = new Map(); const handlers = new Map(); let aborts = 0; let disposals = 0; let sessionOptions; let resourceOptions; let selectedModel = 'gpt-5.6-sol';
  const session = {
    isStreaming: false,
    messages: [{ role: 'assistant', content: [{ type: 'text', text: 'Stage 1 Advisory: complete' }] }],
    subscribe(listener) { listener({ type: 'message_start', message: { role: 'assistant', provider: observedProvider, model: observedModel ?? selectedModel } }); return () => {}; },
    async prompt(packet) { this.isStreaming = true; try { return await prompt(packet); } finally { this.isStreaming = false; } },
    async abort() { aborts += 1; this.isStreaming = false; },
    dispose() { disposals += 1; },
  };
  const dependencies = {
    ModelRuntime: { async create() { return { getModel(provider, id) { if (provider !== 'openai-codex') return undefined; return (models ?? ['gpt-5.6-luna', 'gpt-5.6-terra', 'gpt-5.6-sol', 'gpt-6-astra']).includes(id) ? { id } : undefined; }, async checkAuth(_provider, options) { assert.ok(options.signal); return typeof auth === 'function' ? await auth(options.signal) : auth; } }; } },
    SettingsManager,
    DefaultResourceLoader: class { constructor(options) { resourceOptions = options; this.inner = resourceLoader ? new resourceLoader(options) : null; } async reload() { await this.inner?.reload(); } },
    getAgentDir() { return '/tmp/pi-agent'; },
    SessionManager: { inMemory() { return {}; } },
    createAgentSession: createSession ?? (async (options) => { sessionOptions = options; selectedModel = options.model.id; return { session }; }),
  };
  const ready = createOsgkIsolatedReview(dependencies, fixtureTimeoutMs)({
    registerTool(value) { if (tools.has(value.name)) throw new Error(`duplicate-tool:${value.name}`); tools.set(value.name, value); },
    on(event, handler) { handlers.set(event, handler); },
  });
  const invoke = async (params, signal = new AbortController().signal) => { await ready; return tools.get('osgk_isolated_review').execute('call', { packet: 'frozen packet', ...params }, signal); };
  const execute = (signal = new AbortController().signal) => invoke({ profile: 'stage-1-reviewer', model: 'gpt-5.6-sol', reasoning: 'medium' }, signal);
  const beforeStart = async (systemPrompt, cwd = process.cwd()) => { await ready; return handlers.get('before_agent_start')?.({ systemPrompt }, { cwd }); };
  return { execute, invoke, beforeStart, toolNames: async () => { await ready; return [...tools.keys()]; }, session, customTools: () => sessionOptions?.customTools ?? [], resourceOptions: () => resourceOptions, sessionOptions: () => sessionOptions, counts: () => ({ aborts, disposals }) };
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

test('Pi validates reasoning and delegates exact model availability to its runtime', () => {
  assert.doesNotMatch(source, /STAGE_1_MODELS/u);
  assert.match(source, /STAGE_1_REASONING = \["low", "medium", "high", "xhigh"\]/u);
  assert.doesNotMatch(source, /const FRESH_READER/u);
  assert.doesNotMatch(source, /Fresh Reader|fresh-reader/u);
  assert.doesNotMatch(source, /customTools:|registerMainWebTools|web_search|web_read/u);
  assert.match(source, /PROTOCOL_SCHEMA = "osgk-pi-isolated-review-protocol\/v4"/u);
});

test('Pi registers native Bash and isolated review without web', async () => {
  assert.deepEqual(await harness().toolNames(), ['bash', 'osgk_isolated_review']);
  assert.equal(packageManifest.pi, undefined);
  assert.equal(packageManifest.dependencies?.['pi-web-access'], undefined);
  assert.doesNotMatch(source, /pi-web-access|searchWithCurrentModelOpenAI|WEB_CALL_LIMIT/u);
});

test('Pi appends progress guidance once for a compatible ordinary main-agent turn', async () => {
  const runtime = harness();
  const original = 'existing chained system prompt';
  const result = await runtime.beforeStart(original);
  assert.ok(result.systemPrompt.startsWith(`${original}\n\n`));
  assert.equal(result.systemPrompt.match(/During longer tool work/gu)?.length, 1);
  assert.match(result.systemPrompt, /meaningful progress and what comes next/u);
  assert.match(result.systemPrompt, /Do not narrate routine tool calls/u);
  assert.match(result.systemPrompt, /informational and do not return control/u);
});

test('Pi progress guidance fails closed outside a compatible project', async () => {
  const runtime = harness();
  await assert.rejects(() => runtime.beforeStart('existing prompt', adapterRoot), /compatible-osgk-protocol-unavailable/u);
});

test('Pi fails closed for a mixed or stale isolated-review protocol', async () => {
  const staleRoot = await mkdtemp(join(tmpdir(), 'osgk-pi-stale-protocol-'));
  await mkdir(join(staleRoot, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(staleRoot, '.openspec-kit', 'config', 'pi-isolated-review-protocol.json'), JSON.stringify({ ...protocol, schema: 'osgk-pi-isolated-review-protocol/v1', contractRevision: 'osgk-isolated-review-v1', profiles: ['stage-1-reviewer', 'fresh-reader'] }));
  await assert.rejects(() => harness().beforeStart('existing prompt', staleRoot), /incompatible-osgk-protocol/u);
});

test('Pi refuses a mismatched bundled entry or source contract', async () => {
  for (const extension of [
    { ...protocol.extension, entry: '.pi/extensions/other.ts' },
    { ...protocol.extension, source: '.openspec-kit/other.ts' },
  ]) {
    const root = await mkdtemp(join(tmpdir(), 'osgk-pi-generation-'));
    await mkdir(join(root, '.openspec-kit', 'config'), { recursive: true });
    await writeFile(join(root, '.openspec-kit', 'config', 'pi-isolated-review-protocol.json'), JSON.stringify({ ...protocol, extension }));
    await assert.rejects(() => harness().beforeStart('existing prompt', root), /incompatible-osgk-protocol/u);
  }
});

test('Pi 0.84.4 AuthCheck uses presence for readiness and absence for failure', () => {
  assert.match(source, /modelRuntime\.checkAuth\(PROVIDER, \{ signal: controller\.signal \}\)/u);
  assert.match(source, /if \(!auth\) throw new Error\("required-provider-unavailable"\)/u);
  assert.doesNotMatch(source, /auth\.status/u);
});

test('bundled project protocol exposes one exact native boundary', () => {
  assert.equal(packageManifest.name, 'openspec-governance-kit');
  assert.equal(packageManifest.pi, undefined);
  assert.equal(protocol.plugin, undefined);
  assert.deepEqual(protocol.extension, { entry: '.pi/extensions/osgk.ts', source: '.openspec-kit/pi/package/extensions/index.ts' });
  assert.equal(protocol.minimumPiVersion, '0.84.4');
  assert.equal(protocol.schema, 'osgk-pi-isolated-review-protocol/v4');
  assert.equal(protocol.contractRevision, 'osgk-bundled-review-v4');
  assert.deepEqual(protocol.profiles, ['stage-1-reviewer']);
  assert.deepEqual(compatibility.selectedTools, ['codex']);
});

test('adapter executes AuthCheck presence and absence known answers', async () => {
  const ready = harness();
  const result = await ready.execute();
  assert.equal(result.details.result, 'complete');
  assert.deepEqual(ready.counts(), { aborts: 0, disposals: 1 });
  await assert.rejects(() => harness({ auth: null }).execute(), /required-provider-unavailable/u);
});

test('adapter accepts exact runtime-available models outside historical lists', async () => {
  for (const model of ['gpt-6.1-sol', 'fixture-future-model']) {
    const runtime = harness({ models: [model] });
    const result = await runtime.invoke({ profile: 'stage-1-reviewer', model, reasoning: 'low' });
    assert.equal(result.details.requested.model, model);
    assert.equal(result.details.requested.reasoning, 'low');
    assert.equal(runtime.sessionOptions().model.id, model);
    assert.equal(runtime.sessionOptions().thinkingLevel, 'low');
    assert.deepEqual(runtime.counts(), { aborts: 0, disposals: 1 });
  }
  const unavailable = harness({ models: [] });
  await assert.rejects(() => unavailable.invoke({ profile: 'stage-1-reviewer', model: 'gpt-6.1-sol', reasoning: 'low' }), /required-model-unavailable/u);
  assert.equal(unavailable.sessionOptions(), undefined);
});

test('Stage 1 has only repository-read tools and no inherited resources', async () => {
  const stage = harness(); const result = await stage.execute();
  assert.deepEqual(result.details.tools, ['read', 'grep', 'find', 'ls']);
  assert.deepEqual(stage.customTools(), []);
  for (const flag of ['noExtensions', 'noSkills', 'noPromptTemplates', 'noThemes', 'noContextFiles']) {
    assert.equal(stage.resourceOptions()[flag], true);
  }
});

test('isolated reviewer resolves no missing parent package and shares memory settings with its session', async () => {
  for (const source of ['npm:osgk-missing-reviewer-fixture-package', 'git:github.com/example/osgk-missing-reviewer-fixture']) {
    const parent = { packages: [source], extensions: ['parent.ts'], skills: ['parent-skills'], prompts: ['parent-prompts'], themes: ['parent-theme'] };
    const before = structuredClone(parent), attempts = [];
    const stage = harness({ resourceLoader: class {
      constructor(options) { this.settings = options.settingsManager ?? SettingsManager.inMemory(parent); }
      async reload() {
        // Match the native resolver ordering: acquisition precedes loading flags.
        const selected = [...(this.settings.getProjectSettings().packages ?? []), ...(this.settings.getGlobalSettings().packages ?? [])];
        attempts.push(...selected);
        if (selected.length) throw Error('unexpected-missing-package-acquisition');
      }
    } });
    const result = await stage.execute();
    const settings = stage.resourceOptions().settingsManager;
    assert.ok(settings);assert.equal(stage.sessionOptions().settingsManager, settings);
    for (const key of ['packages','extensions','skills','prompts','themes']) assert.deepEqual(settings.getGlobalSettings()[key], []);
    assert.deepEqual(settings.getProjectSettings(), {});assert.deepEqual(attempts, []);assert.deepEqual(parent, before);
    assert.deepEqual(result.details.tools, ['read','grep','find','ls']);
  }
});

test('adapter refuses unsupported inputs, runtime substitution and concurrent children', async () => {
  for (const params of [
    { profile: 'fresh-reader', model: 'gpt-5.6-sol', reasoning: 'medium' },
    { profile: 'stage-1-reviewer', model: '', reasoning: 'medium' },
    { profile: 'stage-1-reviewer', model: ' gpt-6.1-sol ', reasoning: 'low' },
    { profile: 'stage-1-reviewer', model: 'gpt-5.6-sol', reasoning: 'max' },
    { profile: 'stage-1-reviewer', model: 'gpt-5.6-sol', reasoning: 'medium', packet: ' ' },
  ]) await assert.rejects(() => harness().invoke(params), /unsupported|invalid-packet/u);
  await assert.rejects(() => harness({ models: [] }).execute(), /required-model-unavailable/u);
  await assert.rejects(() => harness({ observedProvider: 'other' }).execute(), /runtime-identity-mismatch/u);
  await assert.rejects(() => harness({ observedModel: 'other' }).execute(), /runtime-identity-mismatch/u);
  const entered = deferred(); const finished = deferred();
  const runtime = harness({ prompt: () => { entered.resolve(); return finished.promise; } });
  const first = runtime.execute(); await entered.promise;
  await assert.rejects(() => runtime.execute(), /isolated-review-already-active/u);
  finished.resolve(); await first;
  assert.deepEqual(runtime.counts(), { aborts: 0, disposals: 1 });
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

  const pending = deferred(); const entered = deferred();
  const running = harness({ prompt: () => { entered.resolve(); return pending.promise; } }); const controller = new AbortController();
  const call = running.execute(controller.signal); await entered.promise; controller.abort();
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

test('bundled source separates source development from consumer integrity', async () => {
  const { inspectBundledSource, BUNDLED_ENTRY, BUNDLED_SOURCE, BUNDLED_PROTOCOL } = await import('../.openspec-kit/lib/pi-bundled-source.mjs');
  const { createHash } = await import('node:crypto');
  const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
  const development = await inspectBundledSource(process.cwd());
  assert.equal(development.kind, 'source-development');
  assert.equal(development.release, null);
  assert.equal(development.loading, 'unobserved');

  const root = await mkdtemp(join(tmpdir(), 'osgk-pi-consumer-'));
  const paths = [BUNDLED_ENTRY, BUNDLED_SOURCE, BUNDLED_PROTOCOL, '.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
  const managedFiles = [];
  for (const path of paths) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    const bytes = await readFile(path);
    await writeFile(join(root, path), bytes);
    managedFiles.push({ path, type: 'regular-file', sha256: digest(bytes), executable: false });
  }
  const block = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->\nfixture\n<!-- END OPENSPEC GOVERNANCE KIT -->';
  await writeFile(join(root, 'AGENTS.md'), block);
  const state = {
    schema: 'osgk-install-state/v3', result: 'success',
    release: { repository: 'Domestic0641/openspec-governance-kit', tag: 'v0.0.0', bundleSha256: '0'.repeat(64), manifestSha256: '0'.repeat(64) },
    managedFiles, agentsBlock: { revision: 'fixture', sha256: digest(block) },
    compatibility: { stateProtocol: 3, integrationRevision: 'fixture' },
  };
  const statePath = join(root, '.openspec-kit/install-state.json');
  await writeFile(statePath, JSON.stringify(state));
  assert.equal((await inspectBundledSource(root)).kind, 'installed-consumer');
  // A different loaded implementation is not qualified by matching protocol.
  await assert.rejects(() => harness().beforeStart('prompt', root), /bundled-extension-source-mismatch/u);
  await writeFile(statePath, JSON.stringify({ ...state, managedFiles: managedFiles.filter((entry) => entry.path !== BUNDLED_ENTRY) }));
  await assert.rejects(() => inspectBundledSource(root), /bundled-resource-unmanaged/u);
  await writeFile(statePath, JSON.stringify(state));
  await writeFile(join(root, BUNDLED_SOURCE), 'drift');
  await assert.rejects(() => inspectBundledSource(root), /bundled-managed-drift/u);
  await writeFile(join(root, BUNDLED_SOURCE), await readFile(BUNDLED_SOURCE));
  await writeFile(statePath, '{}');
  await assert.rejects(() => inspectBundledSource(root), /installed-state-invalid/u);
  await rm(statePath);
  await assert.rejects(() => inspectBundledSource(root)); // Missing state in a non-source consumer never bypasses integrity.
  await rm(join(root, BUNDLED_ENTRY));
  await assert.rejects(() => inspectBundledSource(root), { code: 'ENOENT' });
});

async function preparedConsumer() {
  const cwd=await mkdtemp(join(tmpdir(),'osgk-pi-preflight-')),agentDir=join(cwd,'agent');
  const paths=['.pi/extensions/osgk.ts','.openspec-kit/pi/package/extensions/index.ts','.openspec-kit/config/pi-isolated-review-protocol.json','.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
  const {sha256,BEGIN_MARKER,END_MARKER}=await import('../.openspec-kit/bin/osgk-updater.mjs');
  const files=[];
  for(const path of paths){const bytes=await readFile(path);await mkdir(dirname(join(cwd,path)),{recursive:true});await writeFile(join(cwd,path),bytes);files.push({path,type:'regular-file',sha256:sha256(bytes),executable:false});}
  const block=`${BEGIN_MARKER}\nfixture\n${END_MARKER}`;
  await writeFile(join(cwd,'AGENTS.md'),block);
  await writeFile(join(cwd,'.openspec-kit/install-state.json'),JSON.stringify({schema:'osgk-install-state/v3',result:'success',release:{repository:'Domestic0641/openspec-governance-kit',tag:'v0.0.0',bundleSha256:'0'.repeat(64),manifestSha256:'0'.repeat(64)},managedFiles:files,agentsBlock:{revision:'fixture',sha256:sha256(Buffer.from(block))},compatibility:{stateProtocol:3,integrationRevision:'fixture'}}));
  await mkdir(agentDir);return {cwd,agentDir};
}

test('bundled preflight distinguishes preparation, missing/drifted source, host and source-development identity', async () => {
 const {inspectPiCompatibility,formatPiCompatibility}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
 const fixture=await preparedConsumer();const calls=[];
 const run=(_command,args)=>{calls.push(args);return {status:0,stdout:'0.84.4\n'};};
 const ready=await inspectPiCompatibility({...fixture,run});
 assert.equal(ready.status,'prepared');assert.equal(ready.sourceIdentity.kind,'installed-consumer');assert.equal(ready.loading,'unobserved');assert.equal(ready.instruction,null);
 assert.deepEqual(calls,[['--version']]);assert.deepEqual(JSON.parse(formatPiCompatibility(ready,{structured:true})),ready);
 assert.doesNotMatch(formatPiCompatibility(ready),/pi install|No action required/u);
 const dev=await inspectPiCompatibility({cwd:process.cwd(),agentDir:fixture.agentDir,run});assert.equal(dev.sourceIdentity.kind,'source-development');assert.equal(dev.loading,'unobserved');
 assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:'0.83.0'})})).reason,'pi-version-ineligible');
 assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:null,error:{code:'ENOENT'}}),resolvePi:async()=>null})).status,'skipped');
 assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:2})})).reason,'pi-version-unavailable');
 await writeFile(join(fixture.cwd,'.openspec-kit/pi/package/extensions/index.ts'),'drift');
 assert.equal((await inspectPiCompatibility({...fixture,run})).reason,'bundled-managed-drift');
 await rm(join(fixture.cwd,'.pi/extensions/osgk.ts'));
 assert.equal((await inspectPiCompatibility({...fixture,run})).reason,'bundled-resource-missing');
});

test('legacy inventory reports conditional filters, orphan acquisition, direct global paths and malformed scope without effects', async () => {
 const {inspectPiCompatibility,inspectLegacyPiSelections}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
 const fixture=await preparedConsumer(),source='git:github.com/Domestic0641/openspec-governance-kit';
 const local={packages:[{source:source+'@v1.12.1',autoload:false,extensions:['-.openspec-kit/pi/package/extensions/index.ts']}],extensions:[]};
 await writeFile(join(fixture.cwd,'.pi/settings.json'),JSON.stringify(local));
 let value=await inspectLegacyPiSelections(fixture);
 assert.equal(value.entries[0].kind,'orphan-project-package-selection');assert.equal(value.entries[0].activity,'may-acquire-project-package');
 await writeFile(join(fixture.agentDir,'settings.json'),JSON.stringify({packages:[source+'@v1.11.0']}));
 value=await inspectLegacyPiSelections(fixture);
 assert.equal(value.entries.find(e=>e.scope==='project').kind,'global-base-dependent-filter');
 assert.equal(value.entries.find(e=>e.scope==='project').activity,'filtered-effect-requires-resource-qualification');
 await mkdir(join(fixture.agentDir,'extensions'));await writeFile(join(fixture.agentDir,'extensions/osgk.ts'),'fixture');
 value=await inspectLegacyPiSelections(fixture);assert(value.entries.some(e=>e.kind==='known-global-discovery-risk'));
 const diagnosed=await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:'0.84.4'})});assert.equal(diagnosed.status,'action-required');assert.equal(diagnosed.loading,'unobserved');
 assert.deepEqual(JSON.parse(await readFile(join(fixture.cwd,'.pi/settings.json'),'utf8')),local);
 await writeFile(join(fixture.agentDir,'settings.json'),'{');
 assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:'0.84.4'})})).status,'indeterminate');
});

test('legacy inventory resolves project selectors from .pi and preserves global and absolute paths', async () => {
 const {inspectLegacyPiSelections}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
 const fixture=await preparedConsumer();
 const implementation='../.openspec-kit/pi/package/extensions/index.ts',entry='extensions/osgk.ts';
 const absolute=join(fixture.cwd,'.openspec-kit/pi/package/extensions/index.ts');
 await writeFile(join(fixture.cwd,'.pi/settings.json'),JSON.stringify({extensions:[implementation,entry,absolute]}));
 await writeFile(join(fixture.agentDir,'settings.json'),JSON.stringify({extensions:['extensions/osgk.ts']}));
 const inventory=await inspectLegacyPiSelections(fixture);
 const project=inventory.entries.filter(e=>e.scope==='project');
 assert.equal(project[0].path,absolute);
 assert.equal(project[1].path,join(fixture.cwd,'.pi/extensions/osgk.ts'));
 assert.equal(project[1].kind,'duplicate-explicit-bundled-entry');
 assert.equal(project[2].path,absolute);
 assert.equal(inventory.entries.find(e=>e.scope==='global').path,join(fixture.agentDir,'extensions/osgk.ts'));
});

test('Pi bundled preflight keeps portable resolved-launcher version probing and no package-list operation', async () => {
 const {inspectPiCompatibility}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
 const {spawnPortableCommand}=await import('../.openspec-kit/bin/openspec-preflight.mjs');
 const fixture=await preparedConsumer(),calls=[];
 const value=await inspectPiCompatibility({...fixture,run:()=>({status:null,error:{code:'ENOENT'}}),resolvePi:async()=> 'C:\\npm\\pi.cmd',runResolved:(command,args,options)=>spawnPortableCommand(command,args,{...options,platform:'win32',env:{COMSPEC:'C:\\Windows\\System32\\cmd.exe'},spawnSyncFn:(cmd,argv,opts)=>{calls.push({cmd,argv,verbatim:opts.windowsVerbatimArguments});return {status:0,stdout:'0.84.4'};}})});
 assert.equal(value.status,'prepared');assert.equal(calls.length,1);assert.equal(calls[0].verbatim,true);assert.equal(calls[0].cmd,'C:\\Windows\\System32\\cmd.exe');
});

test('documented bounded compatibility command executes without a resource load or global inventory', async () => {
 const fixture=await preparedConsumer();
 const output=execFileSync(process.execPath,['.openspec-kit/bin/pi-compatibility-preflight.mjs','--cwd',fixture.cwd,'--agent-dir',fixture.agentDir,'--json'],{encoding:'utf8'});
 const value=JSON.parse(output);assert(['prepared','skipped'].includes(value.status));assert.equal(value.loading,'unobserved');assert.equal(value.nativeIntegration,'unobserved');
});


test('bounded inventory reports configured-only trust and unverified clone presence without resource loading', async t => {
  const {inspectLegacyPiSelections}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');
  const root=await mkdtemp(join(tmpdir(),'osgk-inventory-config-'));t.after(()=>rm(root,{recursive:true,force:true}));
  const cwd=join(root,'project'),agentDir=join(root,'agent');
  await mkdir(join(cwd,'.pi'),{recursive:true});await mkdir(agentDir,{recursive:true});
  const clone=join(agentDir,'git/github.com/Domestic0641/openspec-governance-kit');await mkdir(clone,{recursive:true});
  await writeFile(join(agentDir,'settings.json'),JSON.stringify({packages:['git:github.com/Domestic0641/openspec-governance-kit@v1.0.0']}));
  await writeFile(join(cwd,'.pi/settings.json'),JSON.stringify({packages:[{source:'git:github.com/Domestic0641/openspec-governance-kit@v1.1.0',autoload:false}]}));
  await writeFile(join(agentDir,'trust.json'),JSON.stringify({[cwd]:true}));
  const result=await inspectLegacyPiSelections({cwd,agentDir});
  assert.equal(result.configuredTrust.status,'configured-only');assert.equal(result.configuredTrust.matchedRoot,cwd);
  assert.equal(result.entries.find(e=>e.scope==='project').kind,'global-base-dependent-filter');
  assert.equal(result.entries.find(e=>e.scope==='project').expectedConventionalClonePath,clone);
  assert.equal(result.entries.find(e=>e.scope==='project').clonePresence,'directory-present-unverified-ref');
  await writeFile(join(agentDir,'trust.json'),JSON.stringify({[cwd]:true,other:'invalid'}));
  assert.equal((await inspectLegacyPiSelections({cwd,agentDir})).configuredTrust.status,'indeterminate');
});

 test('minimum Pi version admits stable later versions but never guesses invalid versions', async () => {
 const {isSupportedPiVersion}=await import('../.openspec-kit/lib/pi-version.mjs');
 for(const version of ['0.84.4','0.84.10','0.85.1','1.0.0','10.0.0']) assert.equal(isSupportedPiVersion(version),true,version);
 for(const version of ['0.84.3','0.83.99','0.84.4-rc.1','0.84.4+build','v0.84.4','0.84','00.84.4','0.84.4 trailing',null]) assert.equal(isSupportedPiVersion(version),false,String(version));
 const {inspectPiCompatibility}=await import('../.openspec-kit/bin/pi-compatibility-preflight.mjs');const fixture=await preparedConsumer();
 for(const version of ['0.84.4','0.85.1','1.0.0']) {const result=await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:version})});assert.equal(result.status,'prepared');assert.equal(result.piVersion,version);assert.equal(result.minimumPiVersion,'0.84.4');assert.equal(result.loading,'unobserved');}
 for(const version of ['0.84.3','0.84.4-rc.1','malformed']) assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:version})})).reason,'pi-version-ineligible');
 const protocolPath=join(fixture.cwd,'.openspec-kit/config/pi-isolated-review-protocol.json');const old={...protocol,schema:'osgk-pi-isolated-review-protocol/v3',contractRevision:'osgk-bundled-review-v3',piVersion:'0.84.4'};delete old.minimumPiVersion;await writeFile(protocolPath,JSON.stringify(old));
 assert.equal((await inspectPiCompatibility({...fixture,run:()=>({status:0,stdout:'0.85.1'})})).reason,'compatible-osgk-protocol-invalid');
 });
