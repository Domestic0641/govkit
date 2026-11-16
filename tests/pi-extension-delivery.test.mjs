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
        assert.ok(!JSON.stringify(outgoing.messages).includes('Governance context for this response'), 'no mid-turn reminder or candidate notice');
        assert.ok(!JSON.stringify(outgoing.messages).includes('CANDIDATE_'));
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
