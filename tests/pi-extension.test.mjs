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

test('extension registers native Bash but no isolated-review or web tool', async () => {
  assert.deepEqual(await harness().toolNames(), ['bash']);
  assert.doesNotMatch(source, /osgk_isolated_review|createAgentSession|pi-web-access/);
  assert.equal(packageManifest.pi, undefined);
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
  await assert.rejects(() => runtime.beforeStart('existing prompt', adapterRoot), /ENOENT|bundled-extension-source-mismatch/u);
});

test('bundled source separates source development from consumer integrity', async () => {
  const { inspectBundledSource, BUNDLED_ENTRY, BUNDLED_SOURCE } = await import('../.openspec-kit/lib/pi-bundled-source.mjs');
  const { createHash } = await import('node:crypto');
  const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
  const development = await inspectBundledSource(process.cwd());
  assert.equal(development.kind, 'source-development');
  assert.equal(development.release, null);
  assert.equal(development.loading, 'unobserved');

  const root = await mkdtemp(join(tmpdir(), 'osgk-pi-consumer-'));
  const paths = [BUNDLED_ENTRY, BUNDLED_SOURCE, '.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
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
  // A CR LF entry with its own recorded digest is the same bundled entry.
  const crlfEntry = (await readFile(BUNDLED_ENTRY, 'utf8')).replaceAll('\n', '\r\n');
  await writeFile(join(root, BUNDLED_ENTRY), crlfEntry);
  await writeFile(statePath, JSON.stringify({ ...state, managedFiles: managedFiles.map((entry) => entry.path === BUNDLED_ENTRY ? { ...entry, sha256: digest(crlfEntry) } : entry) }));
  assert.equal((await inspectBundledSource(root)).kind, 'installed-consumer');
  await writeFile(join(root, BUNDLED_ENTRY), await readFile(BUNDLED_ENTRY));
  await writeFile(statePath, JSON.stringify(state));
  // A different loaded implementation is not qualified by matching installed metadata.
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
  const paths=['.pi/extensions/osgk.ts','.openspec-kit/pi/package/extensions/index.ts','.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'];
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

 });

// Native-session fixture: synthetic scope, actual edit/tool results, no model.
test('authorized source edits retain Governance context through continued work and both adoption paths', async () => {
  const { SessionManager } = await import(pathToFileURL(join(localPi, 'dist/index.js')).href);
  const { registerActionBash } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));
  for (const adoption of ['ordinary', 'steering']) {
    const root = await mkdtemp(join(tmpdir(), 'osgk-source-edit-'));
    try {
      for (const path of ['.openspec-kit', '.agents', 'AGENTS.md', 'osgk']) await cp(path, join(root, path), { recursive: true });
      await mkdir(join(root, 'openspec/changes/self-edit'), { recursive: true });
      await writeFile(join(root, 'openspec/changes/self-edit/.openspec.yaml'), 'schema: spec-driven\n');
      execFileSync('git', ['init', '-b', 'change/self-edit'], { cwd: root, stdio: 'ignore' });
      const manager = SessionManager.inMemory(root), events = new Map(), tools = new Map();
      registerActionBash({ on: (name, fn) => events.set(name, fn), registerTool: tool => tools.set(tool.name, tool), appendEntry: (type, data) => manager.appendCustomEntry(type, data) });
      const prompt = await readFile(join(root, 'AGENTS.md'), 'utf8');
      const ctx = { cwd: root, sessionManager: manager, getSystemPrompt: () => prompt, isProjectTrusted: () => true };
      const context = () => events.get('context')({ messages: manager.buildSessionContext().messages }, ctx);
      let serial = 0;
      const native = async command => {
        const id = 'native-self-edit-' + (++serial);
        const result = await tools.get('bash').execute(id, { command, timeout: 10 }, undefined, undefined, ctx);
        manager.appendMessage({ role: 'toolResult', toolCallId: id, toolName: 'bash', content: result.content, isError: false, timestamp: Date.now() });
        return result;
      };
      const node = script => native("node -e '" + script.replaceAll("'", "'\"'\"'") + "'");
      events.get('session_start')({ reason: 'startup' }, ctx);
      await events.get('before_agent_start')({ prompt: 'Edit source within the approved fixture scope' }, ctx);
      manager.appendMessage({ role: 'user', content: 'Edit source within the approved fixture scope', timestamp: Date.now() });
      await context();
      const established = await native("./osgk governance.confirm-frame establish --mode GOVERNED --target self-edit --entry osgk-change-execute --provenance 'Synthetic fixture scope, not authentic approval'");
      assert.equal(established.details.osgk.state.workingMode, 'governed');
      const entries = type => manager.getBranch().filter(e => e.customType === type);
      const baseline = ['osgk.action', 'osgk.cgf-delivery', 'osgk.cgf-failed'].map(type => entries(type).length);
      const originalRecord = entries('osgk.action').at(-1).data;
      const reminderPath = '.openspec-kit/config/agent-actions/governance/procedures/within-turn-reminder.md';
      const reminder = await readFile(join(root, reminderPath), 'utf8');
      await node('const fs=require("node:fs");const p=' + JSON.stringify(reminderPath) + ';fs.writeFileSync(p,fs.readFileSync(p,"utf8").replace("Governance context for this response","CANDIDATE_REMINDER").replace("continue that work under","CANDIDATE_NOTICE"));');
      const assertContinues = async () => {
        const outgoing = await context();
        assert.equal(outgoing.messages.filter(m => m.customType === 'osgk.cgf').length, 0);
        const text = outgoing.messages.at(-1).content[0].text;
        assert.match(text, /Governance context for this response/);
        assert.match(text, /Working mode:\*\* GOVERNED/);
        assert.match(text, /self-edit/);
        assert.match(text, /Candidate rules have not been adopted/);
        assert.match(text, /If native edit results, actual diffs and the approved scope/);
        assert.match(text, /continue that work under the retained instructions/);
        assert.match(text, /unexpected, outside scope, unattributed or uncertain, stop dependent work/);
        assert.match(text, /timing alone does not establish authorship or authorization/);
        assert.match(text, /Source changes grant no permission/);
        assert.doesNotMatch(text, /CANDIDATE_REMINDER|CANDIDATE_NOTICE|Do not re-establish Governance now|return control/);
        assert.deepEqual(['osgk.action', 'osgk.cgf-delivery', 'osgk.cgf-failed'].map(type => entries(type).length), baseline);
        assert.equal(entries('osgk.action').at(-1).data.sourceIdentity, originalRecord.sourceIdentity);
      };
      await assertContinues();
      const work = await node('process.stdout.write("continued authorized work");');
      assert.match(work.content[0].text, /continued authorized work/);
      await assertContinues();
      const declaration = '.openspec-kit/config/agent-actions/governance/continue-frame.yaml';
      const saved = await readFile(join(root, declaration), 'utf8');
      await node('require("node:fs").writeFileSync(' + JSON.stringify(declaration) + ',"not: [valid");');
      await assertContinues(); // Candidate parse failure cannot replace the original snapshot.
      await node('require("node:fs").unlinkSync(' + JSON.stringify(reminderPath) + ');');
      await assertContinues(); // Missing candidate identity is disclosed without unsafe reads or fabricated hash.
      await node('const fs=require("node:fs");fs.writeFileSync(' + JSON.stringify(declaration) + ',' + JSON.stringify(saved) + ');fs.writeFileSync(' + JSON.stringify(reminderPath) + ',' + JSON.stringify(reminder) + ');');
      if (adoption === 'ordinary') await events.get('before_agent_start')({ prompt: 'Next occurrence' }, ctx);
      const procedure = '.openspec-kit/config/agent-actions/governance/procedures/continue-or-modify-frame.md';
      await writeFile(join(root, procedure), await readFile(join(root, procedure), 'utf8') + '\nCandidate source C before adoption.\n');
      manager.appendMessage({ role: 'user', content: 'Next occurrence', timestamp: Date.now() });
      const adopted = await context();
      const fresh = adopted.messages.filter(m => m.customType === 'osgk.cgf');
      assert.equal(fresh.length, 1, adoption);
      assert.match(fresh[0].content, /Automatic pre-model Governance context/);
      const { loadAction, actionSourceIdentity } = await import('../.openspec-kit/lib/agent-action-runtime/action.mjs');
      const record = entries('osgk.action').at(-1).data;
      assert.equal(record.sourceIdentity, await actionSourceIdentity(root, await loadAction(root)));
      assert.equal(record.result.state, null, 'earlier state is not silently rebound at adoption');
      assert.equal(entries('osgk.cgf-failed').length, 0);
    } finally { await rm(root, { recursive: true, force: true }); }
  }
});


// Native-session regression fixture: actual confirmation transport and Pi history, no model.
test('served target refusals preserve qualified state and later valid establish survives', async () => {
  const { SessionManager } = await import(pathToFileURL(join(localPi, 'dist/index.js')).href);
  const { registerActionBash } = await jiti.import(join(process.cwd(), '.openspec-kit/pi/package/extensions/index.ts'));
  for (const sequence of ['valid-refused-next', 'refused-valid-next']) {
    const root = await mkdtemp(join(tmpdir(), 'osgk-refusal-state-'));
    for (const path of ['.openspec-kit', '.agents', 'AGENTS.md', 'osgk']) await cp(path, join(root, path), { recursive: true });
    await mkdir(join(root, 'openspec/changes/active'), { recursive: true });
    await writeFile(join(root, 'openspec/changes/active/.openspec.yaml'), 'schema: spec-driven\n');
    await mkdir(join(root, 'openspec/changes/archive/2026-01-01-archived'), { recursive: true });
    await writeFile(join(root, 'openspec/changes/archive/2026-01-01-archived/.openspec.yaml'), 'schema: spec-driven\n');
    execFileSync('git', ['init', '-b', 'change/active'], { cwd: root, stdio: 'ignore' });
    const manager = SessionManager.inMemory(root), events = new Map(), tools = new Map();
    registerActionBash({ on: (name, fn) => events.set(name, fn), registerTool: tool => tools.set(tool.name, tool), appendEntry: (type, data) => manager.appendCustomEntry(type, data) });
    const prompt = await readFile(join(root, 'AGENTS.md'), 'utf8');
    const ctx = { cwd: root, sessionManager: manager, getSystemPrompt: () => prompt, isProjectTrusted: () => true };
    const context = () => events.get('context')({ messages: manager.buildSessionContext().messages }, ctx);
    let serial = 0;
    const native = async command => {
      const id = 'native-refusal-' + (++serial);
      try {
        const result = await tools.get('bash').execute(id, { command, timeout: 10 }, undefined, undefined, ctx);
        manager.appendMessage({ role: 'toolResult', toolCallId: id, toolName: 'bash', content: result.content, isError: false, timestamp: Date.now() });
        return result;
      } catch (error) {
        manager.appendMessage({ role: 'toolResult', toolCallId: id, toolName: 'bash', content: [{ type: 'text', text: error.message }], isError: true, timestamp: Date.now() });
        throw error;
      }
    };
    const nextOwnerMessage = async () => {
      await events.get('before_agent_start')({ prompt: 'Continue the same work' }, ctx);
      manager.appendMessage({ role: 'user', content: 'Continue the same work', timestamp: Date.now() });
      return context();
    };
    const projectedText = projected => projected.messages.flatMap(message =>
      typeof message.content === 'string' ? [message.content] : Array.isArray(message.content) ? message.content.map(part => part?.text ?? '') : []).join('\n');
    events.get('session_start')({ reason: 'startup' }, ctx);
    await events.get('before_agent_start')({ prompt: 'Begin fixture' }, ctx);
    manager.appendMessage({ role: 'user', content: 'Begin fixture', timestamp: Date.now() });
    await context();
    const establishActive = () => native("./osgk governance.confirm-frame establish --mode GOVERNED --target active --entry osgk-change-execute --provenance 'Synthetic fixture scope, not authentic approval'");
    const refuseArchived = () => native("./osgk governance.confirm-frame establish --mode GOVERNED --target 2026-01-01-archived --entry osgk-change-execute --provenance 'Synthetic fixture scope, not authentic approval'");
    const entries = type => manager.getBranch().filter(entry => entry.customType === type);
    const baseline = { action: entries('osgk.action').length, failed: entries('osgk.cgf-failed').length };
    if (sequence === 'valid-refused-next') {
      await establishActive();
      await assert.rejects(refuseArchived, /target-entry-incompatible/u);
    } else {
      await assert.rejects(refuseArchived, /target-entry-incompatible/u);
      assert.equal(entries('osgk.action').length, baseline.action, 'refusal creates no action record');
      assert.equal(entries('osgk.cgf-failed').length, baseline.failed, 'refusal creates no failure marker');
      await establishActive();
    }
    assert.equal(entries('osgk.action').length, baseline.action + 1, 'only the valid establish is recorded');
    assert.equal(entries('osgk.cgf-failed').length, baseline.failed, 'refusal does not invalidate history');
    const projected = await nextOwnerMessage();
    const text = projectedText(projected);
    assert.match(text, /Working mode:\*\* GOVERNED/u);
    assert.match(text, /active/u);
    assert.doesNotMatch(text, /osgk-context-binding-changed|Automatic Governance instructions are unavailable/u);
  }
});

// Shared native-session fixture for failure-recovery evidence: real Pi
// history and confirmation transport in a copied project, no model.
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
  // Reuse continues: the later request carries the retained reminder with the warning.
  await f.native('true');
  const later = await f.context();
  assert.equal(later.messages.filter(m => m.customType === 'osgk.cgf').length, 0);
  const reminder = later.messages.at(-1).content[0].text;
  assert.match(reminder, DIVERGED);
  assert.match(reminder, /Governance context for this response/);
  assert.equal(f.entries('osgk.cgf-failed').length, failedBefore);
  // Manual recovery in the diverged state binds with the warning too.
  const reestablished = await f.establish();
  assert.equal(reestablished.details.osgk.kind, 'determination-recorded');
  const stateCall = f.manager.getBranch().filter(e => e.customType === 'osgk.action' && e.data.native?.toolCallId).at(-1).data.native.toolCallId;
  const stripped = f.manager.buildSessionContext().messages.filter(m => !(m.role === 'toolResult' && m.toolCallId === stateCall));
  const broken = await f.events.get('context')({ messages: stripped }, f.ctx);
  assert.equal(unavailable(broken.messages.find(m => m.customType === 'osgk.cgf').content)[2], 'state-result-mismatch');
  await f.native('./osgk governance.confirm-frame');
  // Manual recovery binds silently and keeps uncertainty; its binding's
  // reminders carry the warning once a determination is recorded.
  assert.equal((await f.context()).messages.filter(m => m.customType === 'osgk.cgf').length, 0);
  await f.establish();
  const recovered = await f.context();
  assert.match(recovered.messages.at(-1).content[0].text, DIVERGED);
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
