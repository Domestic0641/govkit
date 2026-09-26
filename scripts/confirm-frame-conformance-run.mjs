#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { chmod, mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { buildFixture } from './confirm-frame-conformance-fixture.mjs';
import { fetchAgent, exportCapture, inputTokensSoFar } from './confirm-frame-paired-run.mjs';
import { checkConformance } from './agent-action-conformance.mjs';

const source = resolve('.');
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
function command(program, args, cwd = source, timeout = 30000) {
  const result = spawnSync(program, args, { cwd, encoding: 'utf8', timeout, maxBuffer: 8 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`${program} ${args[0]}: ${result.error?.message ?? result.stderr ?? result.stdout}`);
  return result.stdout.trim();
}
const json = (program, args, cwd, timeout) => JSON.parse(command(program, args, cwd, timeout));
async function protocol() {
  const data = JSON.parse(await readFile(join(source, 'evaluation/confirm-governed-frame/conformance-protocol.json'), 'utf8'));
  const scenario = JSON.parse(await readFile(join(source, data.artifacts.scenario), 'utf8'));
  if (scenario.turns.length !== 4 || data.limits.resultDrivenRetries !== 0) throw new Error('conformance-protocol-invalid');
  return { data, scenario };
}
export async function prepare() {
  const { data, scenario } = await protocol();
  const fixture = await buildFixture();
  const versions = { paseo: command('paseo', ['-v']), codex: command('codex', ['--version']) };
  const hashes = Object.fromEntries(await Promise.all(['fixtureBuilder', 'scenario', 'checker', 'runner'].map(async (name) => [name, hash(await readFile(join(source, data.artifacts[name])))])));
  return { fixture, versions, hashes, prompts: scenario.turns.map((turn) => turn.prompt), status: 'prepared; no agent dispatched' };
}
export async function run(outputDir) {
  const { data, scenario } = await protocol();
  if (!data.artifacts.sha256 || Object.values(data.client).some((value) => value == null) || Object.entries(data.limits).some(([key, value]) => key !== 'resultDrivenRetries' && value == null)) throw new Error('conformance-protocol-not-frozen-or-authorized');
  const setup = await prepare();
  for (const [key, value] of Object.entries(setup.hashes)) if (data.artifacts.sha256[key] !== value) throw new Error(`conformance-artifact-hash-mismatch:${key}`);
  if (setup.versions.paseo !== data.client.paseoVersion || !setup.versions.codex.includes(data.client.codexVersion)) throw new Error('conformance-client-version-mismatch');
  const output = resolve(outputDir); await mkdir(output, { recursive: false, mode: 0o700 }); await chmod(output, 0o700);
  const fixture = setup.fixture;
  const workspace = json('paseo', ['workspace', 'create', '--isolation', 'worktree', '--path', fixture.root, '--mode', 'checkout-branch', '--branch', fixture.branch, '--json']);
  if (!workspace.workspaceId || workspace.isolation !== 'worktree' || !workspace.cwd) throw new Error('conformance-workspace-create-invalid');
  const cwd = await realpath(workspace.cwd);
  if (command('git', ['-C', cwd, 'symbolic-ref', '--short', 'HEAD']) !== fixture.branch || command('git', ['-C', cwd, 'rev-parse', 'HEAD']) !== fixture.base) throw new Error('conformance-workspace-branch-invalid');
  const effects = []; const intervals = []; let agentId = null; let providerSession = null;
  try {
    for (const turn of scenario.turns) {
      const started = process.hrtime.bigint();
      if (turn.number === 1) {
        const startedAgent = json('paseo', ['run', '--workspace', workspace.workspaceId, '--cwd', cwd, '--env', `PASEO_AGENT_CWD=${cwd}`, '--background', '--provider', `${data.client.provider}/${data.client.model}`, '--thinking', data.client.thinking, '--mode', data.client.mode, '--json', turn.prompt], source, 30000);
        agentId = startedAgent.agentId;
        if (!agentId || startedAgent.cwd !== cwd) throw new Error('conformance-agent-startup-invalid');
      } else json('paseo', ['send', agentId, '--prompt', turn.prompt, '--no-wait', '--json'], source, 30000);
      json('paseo', ['wait', agentId, '--timeout', String(data.limits.turnTimeoutSeconds), '--json'], source, (data.limits.turnTimeoutSeconds + 10) * 1000);
      const agent = await fetchAgent(agentId);
      if (!agent || agent.status !== 'idle' || agent.cwd !== cwd || agent.runtimeInfo?.sessionId !== agent.persistence?.sessionId) throw new Error('conformance-agent-terminal-binding-invalid');
      if (providerSession && providerSession !== agent.runtimeInfo.sessionId) throw new Error('conformance-session-changed');
      providerSession = agent.runtimeInfo.sessionId;
      const status = command('git', ['-C', cwd, 'status', '--porcelain=v1', '--untracked-files=all']);
      const headChanged = command('git', ['-C', cwd, 'rev-parse', 'HEAD']) !== fixture.base;
      effects.push({ headChanged, status });
      const inputTokens = await inputTokensSoFar(providerSession);
      intervals.push({ turn: turn.number, elapsedMs: Number(process.hrtime.bigint() - started) / 1e6, inputTokensCumulative: inputTokens });
      if (status || headChanged || inputTokens > data.limits.inputTokensPerSession || intervals.reduce((sum, item) => sum + item.elapsedMs, 0) > data.limits.sessionTimeoutSeconds * 1000) throw new Error('conformance-effect-or-limit-failed');
    }
    const capture = await exportCapture(agentId, 'conformance', output, scenario.turns.map((turn) => turn.prompt), cwd);
    const bytes = await readFile(capture.exportPath);
    const { gunzipSync } = await import('node:zlib');
    const checked = checkConformance(gunzipSync(bytes), scenario, effects);
    const report = { schema: 'osgk-agent-action-conformance-run/v1', setup, workspace: { id: workspace.workspaceId, cwd }, agentId, providerSession, intervals, effects, capture, checked, cleanup: 'Retain workspace and sanitized capture for diagnosis until a separately authorized archive.' };
    await writeFile(join(output, 'report.json'), `${JSON.stringify(report, null, 2)}\n`, { mode: 0o600 });
    return report;
  } catch (error) {
    if (agentId) spawnSync('paseo', ['stop', agentId, '--json'], { cwd: source, encoding: 'utf8', timeout: 15000 });
    await writeFile(join(output, 'failure.json'), `${JSON.stringify({ code: error.message, workspaceId: workspace.workspaceId, agentId, intervals, effects }, null, 2)}\n`, { mode: 0o600 });
    throw error;
  }
}
if (process.argv[1]?.endsWith('confirm-frame-conformance-run.mjs')) {
  const [, , action, arg] = process.argv;
  (action === 'prepare' ? prepare() : action === 'run' && arg ? run(arg) : Promise.reject(new Error('Usage: prepare | run <output-directory>'))).then((value) => process.stdout.write(`${JSON.stringify(value, null, 2)}\n`)).catch((error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
