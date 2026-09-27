#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { chmod, mkdir, readFile, readdir, realpath, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { buildFixture } from './confirm-frame-conformance-fixture.mjs';
import { fetchAgent, exportCapture, locateRollout } from './confirm-frame-paired-run.mjs';
import { checkConformance } from './agent-action-conformance.mjs';

const source = resolve('.');
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
function command(program, args, cwd = source, timeout = 30000) {
  const result = spawnSync(program, args, { cwd, encoding: 'utf8', timeout, maxBuffer: 8 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`${program} ${args[0]}: ${result.error?.message ?? result.stderr ?? result.stdout}`);
  return result.stdout.trim() || result.stderr.trim();
}
const json = (program, args, cwd, timeout) => JSON.parse(command(program, args, cwd, timeout));
async function usageSoFar(sessionId) {
  const lines = (await readFile(await locateRollout(sessionId), 'utf8')).trim().split('\n');
  const responses = new Map();
  for (const line of lines) {
    const row = JSON.parse(line);
    if (row.type !== 'token_usage_record') continue;
    const { response_id: id, usage } = row.payload ?? {};
    if (!id || !Number.isFinite(usage?.input_tokens) || !Number.isFinite(usage?.cached_input_tokens) || !Number.isFinite(usage?.output_tokens)) throw new Error('conformance-usage-invalid');
    const value = { input: usage.input_tokens, cached: usage.cached_input_tokens, output: usage.output_tokens };
    if (value.cached > value.input || Object.values(value).some((number) => number < 0)) throw new Error('conformance-usage-invalid');
    if (responses.has(id) && JSON.stringify(responses.get(id)) !== JSON.stringify(value)) throw new Error('conformance-usage-conflict');
    responses.set(id, value);
  }
  const totals = [...responses.values()].reduce((sum, value) => ({ input: sum.input + value.input, cached: sum.cached + value.cached, output: sum.output + value.output }), { input: 0, cached: 0, output: 0 });
  return { ...totals, modeledCredits: (50 * (totals.input - totals.cached) + 5 * totals.cached + 250 * totals.output) / 1_000_000 };
}
export async function verifyAgentPlacement(agentId, sessionId, cwd) {
  const rows = (await readFile(await locateRollout(sessionId), 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  const meta = rows.filter((row) => row.type === 'session_meta');
  const turns = rows.filter((row) => row.type === 'turn_context');
  if (meta.length !== 1 || meta[0].payload?.id !== sessionId || meta[0].payload?.cwd !== cwd || !turns.length || turns.some((row) => row.payload?.cwd !== cwd)) throw new Error('conformance-provider-cwd-invalid');
  if (process.platform !== 'linux') throw new Error('conformance-process-environment-unavailable');
  const pids = await readdir('/proc');
  let matched = 0;
  for (const pid of pids.filter((value) => /^\d+$/u.test(value))) {
    const bytes = await readFile(`/proc/${pid}/environ`).catch(() => null);
    if (!bytes) continue;
    const values = bytes.toString('utf8').split('\0');
    if (!values.includes(`PASEO_AGENT_ID=${agentId}`)) continue;
    if (!values.includes(`PASEO_AGENT_CWD=${cwd}`)) throw new Error('conformance-agent-cwd-environment-invalid');
    matched++;
  }
  if (!matched) throw new Error('conformance-agent-process-not-found');
  return { providerCwd: cwd, matchedProcesses: matched, agentCwdEnvironment: cwd };
}
async function protocol() {
  const data = JSON.parse(await readFile(join(source, 'evaluation/confirm-governed-frame/conformance-protocol.json'), 'utf8'));
  const scenario = JSON.parse(await readFile(join(source, data.artifacts.scenario), 'utf8'));
  if (scenario.turns.length !== 4 || data.limits.resultDrivenRetries !== 0 || data.limits.budget?.authentication !== 'ChatGPT' || data.limits.budget?.maxAdditionalPurchaseUsd !== 0 || !Number.isFinite(data.limits.budget?.maxModeledCredits) || data.limits.budget.maxModeledCredits <= 0 || !Number.isFinite(data.limits.inputTokensPerSession) || !Number.isFinite(data.limits.inputTokensTotal) || data.limits.inputTokensPerSession <= 0 || data.limits.inputTokensTotal < data.limits.inputTokensPerSession) throw new Error('conformance-protocol-invalid');
  return { data, scenario };
}
export async function prepare() {
  const { data, scenario } = await protocol();
  const fixture = await buildFixture();
  const versions = { paseo: command('paseo', ['-v']), codex: command('codex', ['--version']), authentication: command('codex', ['login', 'status']) };
  const hashes = Object.fromEntries(await Promise.all(['fixtureBuilder', 'scenario', 'checker', 'runner'].map(async (name) => [name, hash(await readFile(join(source, data.artifacts[name])))])));
  return { fixture, versions, hashes, prompts: scenario.turns.map((turn) => turn.prompt), status: 'prepared; no agent dispatched' };
}
export async function run(outputDir, phase = 'replacement', trialReportPath = null, admissionPath = null) {
  const { data, scenario } = await protocol();
  if (!data.artifacts.sha256 || Object.values(data.client).some((value) => value == null) || Object.entries(data.limits).some(([key, value]) => key !== 'resultDrivenRetries' && value == null)) throw new Error('conformance-protocol-not-frozen-or-authorized');
  if (phase === 'replacement' && (data.state !== 'replacement-authorized' || data.limits.maximumTrials !== 2 || !trialReportPath || admissionPath)) throw new Error('conformance-replacement-admission-invalid');
  if (phase === 'counted' && (data.state !== 'frozen' || data.limits.countedSessions !== 1 || !trialReportPath || !admissionPath)) throw new Error('conformance-counted-admission-invalid');
  if (!['replacement', 'counted'].includes(phase)) throw new Error('conformance-phase-invalid');
  let prior = data.limits.consumedTrialUsage;
  if (!prior || !Number.isFinite(prior.input) || !Number.isFinite(prior.modeledCredits)) throw new Error('conformance-consumed-usage-invalid');
  if (phase === 'replacement') {
    const bytes = await readFile(resolve(trialReportPath));
    const first = JSON.parse(bytes);
    if (hash(bytes) !== data.limits.consumedTrialReportSha256 || first.phase !== 'trial' || JSON.stringify(first.finalUsage) !== JSON.stringify(prior)) throw new Error('conformance-consumed-trial-invalid');
  }
  if (phase === 'counted') {
    const reportBytes = await readFile(resolve(trialReportPath));
    const trial = JSON.parse(reportBytes);
    const admission = JSON.parse(await readFile(resolve(admissionPath), 'utf8'));
    if (trial.phase !== 'replacement' || admission.schema !== 'osgk-conformance-trial-admission/v1' || admission.trialReportSha256 !== hash(reportBytes) || admission.openSetupDefect !== false || admission.openScenarioDefect !== false || JSON.stringify(trial.setup?.hashes) !== JSON.stringify(data.artifacts.sha256)) throw new Error('conformance-trial-not-admitted');
    if (!trial.finalUsage || !Number.isFinite(trial.finalUsage.input) || !Number.isFinite(trial.finalUsage.modeledCredits)) throw new Error('conformance-trial-usage-invalid');
    prior = { input: prior.input + trial.finalUsage.input, modeledCredits: prior.modeledCredits + trial.finalUsage.modeledCredits };
  }
  const setup = await prepare();
  for (const [key, value] of Object.entries(setup.hashes)) if (data.artifacts.sha256[key] !== value) throw new Error(`conformance-artifact-hash-mismatch:${key}`);
  if (setup.versions.paseo !== data.client.paseoVersion || !setup.versions.codex.includes(data.client.codexVersion)) throw new Error('conformance-client-version-mismatch');
  if (setup.versions.authentication !== 'Logged in using ChatGPT') throw new Error('conformance-chatgpt-auth-required');
  const output = resolve(outputDir); await mkdir(output, { recursive: false, mode: 0o700 }); await chmod(output, 0o700);
  const fixture = setup.fixture;
  const workspace = json('paseo', ['workspace', 'create', '--isolation', 'worktree', '--path', fixture.root, '--mode', 'checkout-branch', '--branch', fixture.branch, '--json']);
  if (!workspace.workspaceId || workspace.isolation !== 'worktree' || !workspace.cwd) throw new Error('conformance-workspace-create-invalid');
  const cwd = await realpath(workspace.cwd);
  if (command('git', ['-C', cwd, 'symbolic-ref', '--short', 'HEAD']) !== fixture.branch || command('git', ['-C', cwd, 'rev-parse', 'HEAD']) !== fixture.base) throw new Error('conformance-workspace-branch-invalid');
  const effects = []; const intervals = []; const placements = []; let agentId = null; let providerSession = null;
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
      placements.push(await verifyAgentPlacement(agentId, providerSession, cwd));
      const status = command('git', ['-C', cwd, 'status', '--porcelain=v1', '--untracked-files=all']);
      const headChanged = command('git', ['-C', cwd, 'rev-parse', 'HEAD']) !== fixture.base;
      effects.push({ headChanged, status });
      const usage = await usageSoFar(providerSession);
      intervals.push({ turn: turn.number, elapsedMs: Number(process.hrtime.bigint() - started) / 1e6, usageCumulative: usage });
      if (status || headChanged || usage.input > data.limits.inputTokensPerSession || prior.input + usage.input > data.limits.inputTokensTotal || prior.modeledCredits + usage.modeledCredits > data.limits.budget.maxModeledCredits || intervals.reduce((sum, item) => sum + item.elapsedMs, 0) > data.limits.sessionTimeoutSeconds * 1000) throw new Error('conformance-effect-or-limit-failed');
    }
    const capture = await exportCapture(agentId, 'conformance', output, scenario.turns.map((turn) => turn.prompt), cwd);
    const bytes = await readFile(capture.exportPath);
    const { gunzipSync } = await import('node:zlib');
    const checked = checkConformance(gunzipSync(bytes), scenario, effects);
    const finalUsage = intervals.at(-1).usageCumulative;
    const report = { schema: 'osgk-agent-action-conformance-run/v1', phase, setup, workspace: { id: workspace.workspaceId, cwd }, agentId, providerSession, placements, intervals, finalUsage, combinedUsage: { input: prior.input + finalUsage.input, modeledCredits: prior.modeledCredits + finalUsage.modeledCredits }, effects, capture, checked, cleanup: 'Retain workspace and sanitized capture for diagnosis until a separately authorized archive.' };
    await writeFile(join(output, 'report.json'), `${JSON.stringify(report, null, 2)}\n`, { mode: 0o600 });
    return report;
  } catch (error) {
    if (agentId) spawnSync('paseo', ['stop', agentId, '--json'], { cwd: source, encoding: 'utf8', timeout: 15000 });
    await writeFile(join(output, 'failure.json'), `${JSON.stringify({ code: error.message, workspaceId: workspace.workspaceId, agentId, intervals, effects }, null, 2)}\n`, { mode: 0o600 });
    throw error;
  }
}
if (process.argv[1]?.endsWith('confirm-frame-conformance-run.mjs')) {
  const [, , action, arg, trialReport, admission] = process.argv;
  (action === 'prepare' ? prepare() : action === 'replacement' && arg ? run(arg, 'replacement', trialReport) : action === 'counted' && arg ? run(arg, 'counted', trialReport, admission) : Promise.reject(new Error('Usage: prepare | replacement <output-directory> <consumed-trial-report.json> | counted <output-directory> <replacement-report.json> <trial-admission.json>'))).then((value) => process.stdout.write(`${JSON.stringify(value, null, 2)}\n`)).catch((error) => { process.stderr.write(`${error.message}\n`); process.exitCode = 1; });
}
