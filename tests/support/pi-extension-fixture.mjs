// Shared Pi extension fixture for the pi-extension test files: temporary roots removed after the run, the installed
// Pi SDK and its loader, the extension source text, the bundled-extension harness and the native Bash recovery
// fixture. The Pi SDK and the extension load on first use, so a file that needs neither does not pay for them.
import './git-isolation.mjs';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { cp, access, mkdir, mkdtemp as makeTemp, readFile, rm, writeFile } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { after } from 'node:test';
import { createRequire } from 'node:module';

const tempRoots = new Set();
export const mkdtemp = async (...args) => {
  const root = await makeTemp(...args);
  tempRoots.add(root);
  return root;
};
after(async () => Promise.all([...tempRoots].map((root) => rm(root, { recursive: true, force: true }))));

export const extensionPath = '.openspec-kit/pi/package/extensions/index.ts';
export const source = await readFile(extensionPath, 'utf8');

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
export const localPi = join(dependencyRoot, '@earendil-works', 'pi-coding-agent');
const typeboxRoot = existsSync(join(dependencyRoot, 'typebox')) ? join(dependencyRoot, 'typebox') : join(localPi, 'node_modules', 'typebox');
const jitiEntry = createRequire(join(localPi, 'package.json')).resolve('jiti');
const { createJiti } = await import(pathToFileURL(join(dirname(jitiEntry), 'jiti.mjs')).href);
const jiti = createJiti(import.meta.url, { alias: { '@earendil-works/pi-coding-agent': localPi, typebox: join(typeboxRoot, 'build/index.mjs') } });

let sdk, extension;
export const piSdk = () => sdk ??= import(pathToFileURL(join(localPi, 'dist/index.js')).href);
export const loadExtension = () => extension ??= jiti.import(join(process.cwd(), extensionPath));

export function harness() {
  const tools = new Map(); const handlers = new Map();
  const ready = loadExtension().then(({ createOsgkExtension }) => createOsgkExtension()({
    registerTool(value) { assert(!tools.has(value.name)); tools.set(value.name, value); },
    on(event, handler) { handlers.set(event, [...(handlers.get(event) ?? []), handler]); },
  }));
  const beforeStart = async (systemPrompt, cwd = process.cwd()) => {
    await ready;
    // Progress is the first hook; Governance preparation is independently tested.
    return handlers.get('before_agent_start')[0]({ systemPrompt }, { cwd });
  };
  return { beforeStart, toolNames: async () => { await ready; return [...tools.keys()]; } };
}

// Recovery-row patterns shared by the recovery and restoration files.
export const DIVERGED = /^Warning: the Governance rules this session loaded differ from `\.openspec-kit\/templates\/agents-block\.md`/;
export const unavailable = text => /Automatic Governance instructions are unavailable \((osgk-[a-z-]+)(?:: ([a-z-]+))?\)\. Recovery: ([a-z-]+)\./.exec(text);

export async function recoveryFixture(prefix, { prompt: promptOverride } = {}) {
  const { SessionManager } = await piSdk();
  const { registerActionBash } = await loadExtension();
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
