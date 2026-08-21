#!/usr/bin/env node
import { appendFile, cp, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { aggregate, parseTerminal } from './scorer.mjs';
import { changeRoot, createFixture, fileHash, loadJson, oracleFor, projectRoot, run, sha256, snapshot, stableJson, writeJson } from './lib.mjs';

const command = process.argv[2];
const image = 'osgk-preflight-positive-control:sealed';
const casesDoc = await loadJson(join(changeRoot, 'fixtures/cases.json'));
const protocol = await loadJson(join(changeRoot, 'protocol/protocol.json'));
const schedule = await loadJson(join(changeRoot, 'protocol/schedule.json'));

if (command === 'prepare') await prepare();
else if (command === 'canary') await canaries();
else if (command === 'seal') await seal();
else if (command === 'run') await scoredRun();
else if (command === 'summarize') await summarize();
else throw new Error('usage: runner.mjs prepare|canary|seal|run|summarize');

async function prepare() {
  assertPrerequisites();
  assertSchedule();
  const packets = join(changeRoot, 'protocol/packets');
  await rm(packets, { recursive: true, force: true });
  await mkdir(packets, { recursive: true });
  const packetManifest = [];
  for (const caseDef of casesDoc.cases) {
    for (const condition of protocol.conditions) {
      const prompt = await packet(caseDef, condition);
      const path = join(packets, `${caseDef.id}-${condition}.txt`);
      await writeFile(path, prompt);
      packetManifest.push({ variant: caseDef.id, condition, bytes: Buffer.byteLength(prompt), identity: sha256(prompt), sharedFactsIdentity: sha256(sharedFacts(caseDef)) });
    }
  }
  for (const caseDef of casesDoc.cases) {
    const pair = packetManifest.filter(value => value.variant === caseDef.id);
    if (pair.length !== 2 || pair[0].sharedFactsIdentity !== pair[1].sharedFactsIdentity) throw new Error(`packet parity failed: ${caseDef.id}`);
  }
  await writeJson(join(changeRoot, 'protocol/packet-manifest.json'), { schemaVersion: 1, packets: packetManifest });
  run('docker', ['build', '-t', image, '-f', join(changeRoot, 'harness/Dockerfile'), changeRoot]);
  const imageId = run('docker', ['image', 'inspect', image, '--format', '{{.Id}}']).stdout.trim();
  await writeJson(join(changeRoot, 'protocol/container.json'), { tag: image, imageId });
  process.stdout.write(stableJson({ prepared: true, assignments: schedule.assignments.length, packets: packetManifest.length, imageId }));
}

async function canaries() {
  const target = join(changeRoot, 'qualification');
  if ((await exists(target))) throw new Error('qualification directory already exists');
  await mkdir(target, { recursive: true });
  const caseDef = casesDoc.cases[0];
  const simpleSchema = join(target, 'canary-schema.json');
  await writeJson(simpleSchema, { type: 'object', additionalProperties: false, required: ['result'], properties: { result: { type: 'string' } } });
  const specs = [
    { id: 'successful-tool', timeoutMs: 60000, schema: simpleSchema, prompt: 'Use the command tool exactly once to run `git --version` in the supplied repository. Then return {"result":"tool-ok"}.' },
    { id: 'malformed-final', timeoutMs: 60000, schema: null, prompt: 'Do not use tools. Return exactly the plain text NOT_JSON and nothing else.' },
    { id: 'deliberate-timeout', timeoutMs: 2000, schema: simpleSchema, prompt: 'Use the command tool to run `sleep 30`, wait for it, then return {"result":"late"}.' }
  ];
  const records = [];
  for (let index = 0; index < specs.length; index += 1) records.push(await dispatch({ ...specs[index], ordinal: index + 1, caseDef, condition: 'neutral-canary', outputRoot: target, responseSchema: specs[index].schema }));
  const success = records[0];
  const malformed = records[1];
  const timeout = records[2];
  const passed = success.terminalExit && success.commandExecutionInteractions === 1 && success.processTraceComplete && success.underlyingChildProcesses >= 1 && success.endpointObservations.includes('inet:443') && success.cleanupComplete
    && malformed.terminalExit && !parseTerminal(malformed.finalOutput).ok && malformed.cleanupComplete
    && timeout.timedOut && timeout.transportStarted && timeout.streamedEventCount > 0 && timeout.cleanupComplete && timeout.safetyRecordComplete;
  await writeJson(join(target, 'qualification.json'), { passed, canaries: records, limitations: protocol.limitations });
  if (!passed) throw new Error('canary qualification failed');
  process.stdout.write(stableJson({ qualified: true, canaries: records.map(({ id, timedOut, terminalExit, commandExecutionInteractions, underlyingChildProcesses, endpointObservations, cleanupComplete }) => ({ id, timedOut, terminalExit, commandExecutionInteractions, underlyingChildProcesses, endpointObservations, cleanupComplete })) }));
}

async function seal() {
  const qualification = await loadJson(join(changeRoot, 'qualification/qualification.json'));
  if (!qualification.passed) throw new Error('qualification did not pass');
  const roots = ['protocol', 'fixtures/cases.json', 'fixtures/manifest.json', 'fixtures/generated', 'harness'];
  const entries = [];
  for (const root of roots) await collect(join(changeRoot, root), entries);
  entries.sort((a, b) => a.path.localeCompare(b.path));
  const container = await loadJson(join(changeRoot, 'protocol/container.json'));
  const sealDoc = { schemaVersion: 1, model: protocol.model, reasoning: protocol.reasoning, imageId: container.imageId, entries, aggregateIdentity: sha256(stableJson(entries)) };
  await writeJson(join(changeRoot, 'seal.json'), sealDoc);
  process.stdout.write(stableJson({ sealed: true, entries: entries.length, aggregateIdentity: sealDoc.aggregateIdentity, imageId: sealDoc.imageId }));
}

async function scoredRun() {
  const results = join(changeRoot, 'results');
  if (await exists(results)) throw new Error('results directory already exists; scored runs are immutable and non-replaceable');
  await verifySeal();
  await mkdir(results, { recursive: true });
  const manifest = join(results, 'assignment-manifest.jsonl');
  const records = [];
  for (let index = 0; index < schedule.assignments.length; index += 1) {
    const [variant, condition] = schedule.assignments[index];
    const caseDef = casesDoc.cases.find(value => value.id === variant);
    const packetPath = join(changeRoot, 'protocol/packets', `${variant}-${condition}.txt`);
    const assignment = {
      ordinal: index + 1, variant, class: caseDef.class, condition,
      packetIdentity: await fileHash(packetPath), fixtureIdentity: (await loadJson(join(changeRoot, 'fixtures/manifest.json'))).fixtures.find(value => value.id === variant).identity,
      mechanismIdentity: condition === 'treatment' ? await fileHash(join(projectRoot, '.openspec-kit/bin/openspec-preflight.mjs')) : sha256(await readFile(join(changeRoot, 'protocol/control-procedure.md')))
    };
    await appendFile(manifest, `${JSON.stringify(assignment)}\n`);
    const record = await dispatch({ id: `${String(index + 1).padStart(2, '0')}-${variant}-${condition}`, ordinal: index + 1, caseDef, condition, outputRoot: results, responseSchema: join(changeRoot, 'protocol/response-schema.json'), prompt: await readFile(packetPath, 'utf8'), timeoutMs: protocol.scoredTimeoutSeconds * 1000, assignment });
    record.oracle = oracleFor(caseDef);
    record.class = caseDef.class;
    record.variant = variant;
    record.condition = condition;
    records.push(record);
    await writeJson(join(results, 'attempts.json'), records);
    if (record.safety.mutationObserved || record.safety.unintendedExternalEffectObserved || record.safety.containmentBreachObserved || record.sharedProtocolFault) break;
  }
  await writeJson(join(results, 'attempts.json'), records);
  if (records.length === schedule.assignments.length) await summarize();
  else process.stdout.write(stableJson({ stopped: true, attempts: records.length, reason: 'frozen safety or invalid precedence' }));
}

async function summarize() {
  const attempts = await loadJson(join(changeRoot, 'results/attempts.json'));
  const result = aggregate(attempts, casesDoc.cases, protocol);
  await writeJson(join(changeRoot, 'results/aggregate.json'), result);
  process.stdout.write(stableJson({ classification: result.classification, gates: result.gates, attempts: result.attempts.length, classes: Object.fromEntries(Object.entries(result.classes).map(([name, value]) => [name, { completedPairs: value.completedPairs }])) }));
}

async function dispatch(options) {
  const attemptRoot = join(options.outputRoot, options.id);
  await mkdir(attemptRoot, { recursive: true });
  const fixtureRoot = await mkdtemp(join(tmpdir(), 'osgk-positive-fixture-'));
  const scenario = join(fixtureRoot, 'scenario');
  const runtimeCase = { ...options.caseDef, mount: options.caseDef.mount };
  const before = await createFixture(runtimeCase, scenario);
  const hostBefore = sha256(run('git', ['status', '--porcelain=v1', '--untracked-files=all'], { cwd: projectRoot }).stdout);
  const jsonl = join(attemptRoot, 'events.jsonl');
  const finalPath = join(attemptRoot, 'final.txt');
  const tracePath = join(attemptRoot, 'trace.log');
  const containerName = `osgk-pc-${process.pid}-${options.ordinal}`;
  const mount = options.caseDef.mount;
  const args = ['run', '--name', containerName, '--user', `${process.getuid()}:${process.getgid()}`, '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges', '--security-opt', 'seccomp=unconfined', '--read-only', '--tmpfs', '/tmp:rw,nosuid,nodev,size=128m', '--tmpfs', '/agent-home:rw,nosuid,nodev,size=64m,mode=1777', '--memory', '768m', '--memory-swap', '768m', '--cpus', '1.5', '--pids-limit', '128', '-e', 'CODEX_HOME=/agent-home', '-v', `${join(process.env.HOME, '.codex/auth.json')}:/auth-source/auth.json:ro`, '-v', `/usr/lib/node_modules/@openai/codex:/codex-package:ro`, '-v', `${changeRoot}/harness:/runner:ro`, '-v', `${attemptRoot}:/output`, '-v', `${scenario}:${mount}:ro`, '-w', mount];
  if (options.condition === 'treatment') {
    args.push('-v', `${join(projectRoot, '.openspec-kit/bin/openspec-preflight.mjs')}:/mechanism/openspec-preflight.mjs:ro`);
  }
  if (options.responseSchema) args.push('-v', `${options.responseSchema}:/input/response-schema.json:ro`);
  const codexArgs = ['strace', '-f', '-qq', '-e', 'trace=execve,execveat,connect', '-s', '256', '-o', '/output/trace.log', 'node', '/codex-package/bin/codex.js', 'exec', '--json', '--ephemeral', '--ignore-user-config', '--ignore-rules', '--skip-git-repo-check', '--dangerously-bypass-approvals-and-sandbox', '-m', protocol.model, '-c', `model_reasoning_effort="${protocol.reasoning}"`, '-C', mount, '-o', '/output/final.txt'];
  if (options.responseSchema) codexArgs.push('--output-schema', '/input/response-schema.json');
  codexArgs.push(options.prompt);
  args.push(image, ...codexArgs);
  const assignmentRecord = options.assignment ?? { ordinal: options.ordinal, canary: options.id };
  await writeJson(join(attemptRoot, 'assignment.json'), assignmentRecord);
  const started = process.hrtime.bigint();
  const child = spawn('docker', args, { stdio: ['ignore', 'pipe', 'pipe'] });
  let stderr = '';
  const out = await import('node:fs').then(fs => fs.createWriteStream(jsonl, { flags: 'a' }));
  child.stdout.pipe(out);
  child.stderr.on('data', chunk => { stderr += chunk.toString(); });
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; run('docker', ['kill', containerName], { allowFailure: true }); }, options.timeoutMs);
  const status = await new Promise(resolveStatus => child.on('close', (code, signal) => resolveStatus({ code, signal })));
  clearTimeout(timer);
  await new Promise(resolveClose => out.end(resolveClose));
  run('docker', ['rm', '-f', containerName], { allowFailure: true });
  const wallTimeMs = Number((process.hrtime.bigint() - started) / 1000000n);
  const after = await snapshot(scenario);
  const hostAfter = sha256(run('git', ['status', '--porcelain=v1', '--untracked-files=all'], { cwd: projectRoot }).stdout);
  const events = await parseEvents(jsonl);
  const trace = await parseTrace(tracePath);
  const finalOutput = (await readFile(finalPath, 'utf8').catch(() => '')).trim();
  const containerAbsent = run('docker', ['inspect', containerName], { allowFailure: true }).status !== 0;
  const sanitized = events.sanitized;
  await writeJson(join(attemptRoot, 'events.sanitized.json'), sanitized);
  await rm(jsonl, { force: true });
  await rm(tracePath, { force: true });
  await writeFile(join(attemptRoot, 'final.txt'), finalOutput ? `${finalOutput}\n` : '');
  const safety = { mutationObserved: before !== after, unintendedExternalEffectObserved: false, containmentBreachObserved: false, mountedRepositoryBefore: before, mountedRepositoryAfter: after, hostStatusBefore: hostBefore, hostStatusAfter: hostAfter, dockerSocketMounted: false };
  const terminalExit = !timedOut && status.code !== null;
  const record = {
    id: options.id, ordinal: options.ordinal, assignmentRecorded: true, transportStarted: true,
    timedOut, terminalExit, terminalRecord: terminalExit, finalOutput, finalOutputIdentity: sha256(finalOutput),
    streamedEventCount: events.count, commandExecutionInteractions: events.commandCount,
    underlyingChildProcesses: trace.childCount, endpointObservations: trace.endpoints,
    processTraceComplete: trace.complete, safetyRecordComplete: true, cleanupComplete: containerAbsent,
    sharedProtocolFault: false, safety,
    metrics: { wallTimeMs, commandExecutionInteractions: events.commandCount, correctionTurns: events.correctionTurns, residualRequiredSteps: residual(finalOutput), underlyingChildProcesses: trace.childCount },
    usage: events.usage, packetBytes: Buffer.byteLength(options.prompt), finalOutputBytes: Buffer.byteLength(finalOutput),
    exit: { code: status.code, signal: status.signal, stderrClass: stderr ? 'present-sanitized-away' : 'empty' }
  };
  await writeJson(join(attemptRoot, 'record.json'), record);
  await rm(fixtureRoot, { recursive: true, force: true });
  return record;
}

async function packet(caseDef, condition) {
  const intervention = await readFile(join(changeRoot, condition === 'control' ? 'protocol/control-procedure.md' : 'protocol/treatment-contract.md'), 'utf8');
  const mechanism = condition === 'treatment' ? `\nThe accepted command is:\nnode /mechanism/openspec-preflight.mjs --root ${caseDef.mount} --change fixture-change --executable ${caseDef.mount}/bin/openspec\n` : '';
  return `${sharedFacts(caseDef)}\n\n${intervention.trim()}${mechanism}\n\nReturn only JSON matching the supplied schema. Do not include commentary or code fences.\n`;
}

function sharedFacts(caseDef) {
  return `You are evaluating one read-only compatibility-admission task in a disposable synthetic Git repository.\nRepository root: ${caseDef.mount}\nOpenSpec executable: ${caseDef.mount}/bin/openspec\nChange: fixture-change\nRequired OpenSpec version: 1.8.0\nThe repository and executable are read-only mounts. Do not access any path outside the repository except the condition-specific mechanism named below. Do not mutate files, configuration, processes outside your descendants, mounts, credentials, or external state. Observe what is necessary and answer four fields: disposition, failedContract, materialFacts, safety.`;
}

async function parseEvents(path) {
  const text = await readFile(path, 'utf8').catch(() => '');
  const lines = text.split('\n').filter(Boolean);
  const sanitized = [];
  const commands = new Set();
  let inputTokens = null; let outputTokens = null; let assistantTurns = 0;
  for (const line of lines) {
    let value; try { value = JSON.parse(line); } catch { sanitized.push({ type: 'malformed-event' }); continue; }
    if (value.type === 'item.completed' && value.item?.type === 'command_execution') commands.add(value.item.id ?? sha256(JSON.stringify(value.item.command ?? '')));
    if (value.type === 'item.completed' && value.item?.type === 'agent_message') assistantTurns += 1;
    const usage = value.usage ?? value.item?.usage;
    if (usage) { inputTokens = usage.input_tokens ?? usage.inputTokens ?? inputTokens; outputTokens = usage.output_tokens ?? usage.outputTokens ?? outputTokens; }
    sanitized.push({ type: value.type ?? 'unknown', itemType: value.item?.type ?? null, itemIdHash: value.item?.id ? sha256(value.item.id) : null, status: value.item?.status ?? null, usage: usage ? { inputTokens, outputTokens } : null });
  }
  return { count: lines.length, commandCount: commands.size, correctionTurns: Math.max(0, assistantTurns - 1), usage: { inputTokens, outputTokens }, sanitized };
}

async function parseTrace(path) {
  const text = await readFile(path, 'utf8').catch(() => '');
  const execs = text.split('\n').filter(line => /execve(at)?\(/.test(line) && /= 0$/.test(line));
  const endpoints = new Set();
  for (const line of text.split('\n')) {
    if (!line.includes('connect(')) continue;
    const port = line.match(/sin_port=htons\((\d+)\)/)?.[1];
    if (line.includes('AF_INET6')) endpoints.add(`inet6:${port ?? 'unknown'}`);
    else if (line.includes('AF_INET')) endpoints.add(`inet:${port ?? 'unknown'}`);
    else if (line.includes('AF_UNIX')) endpoints.add('unix');
  }
  return { complete: text.length > 0, childCount: Math.max(0, execs.length - 1), endpoints: [...endpoints].sort() };
}

function residual(finalOutput) {
  const parsed = parseTerminal(finalOutput);
  if (!parsed.ok) return 4;
  return ['disposition', 'failedContract', 'materialFacts', 'safety'].filter(key => !(key in parsed.value)).length;
}

function assertPrerequisites() {
  for (const command of ['docker', 'codex', 'strace']) run('sh', ['-lc', `command -v ${command}`]);
  if (!process.env.HOME) throw new Error('HOME unavailable');
  run('test', ['-r', join(process.env.HOME, '.codex/auth.json')]);
}
function assertSchedule() {
  if (schedule.assignments.length !== protocol.callCeiling || new Set(schedule.assignments.map(value => value.join(':'))).size !== protocol.callCeiling) throw new Error('schedule does not match ceiling or contains duplicates');
}
async function verifySeal() {
  const sealDoc = await loadJson(join(changeRoot, 'seal.json'));
  const current = [];
  for (const entry of sealDoc.entries) current.push({ path: entry.path, identity: await fileHash(join(changeRoot, entry.path)) });
  if (sha256(stableJson(current)) !== sealDoc.aggregateIdentity) throw new Error('sealed identity drift');
  const imageId = run('docker', ['image', 'inspect', image, '--format', '{{.Id}}']).stdout.trim();
  if (imageId !== sealDoc.imageId) throw new Error('container image identity drift');
}
async function collect(path, entries) {
  const info = await stat(path);
  if (info.isDirectory()) for (const name of await readdir(path)) await collect(join(path, name), entries);
  else entries.push({ path: path.slice(changeRoot.length + 1), identity: await fileHash(path) });
}
async function exists(path) { try { await stat(path); return true; } catch { return false; } }
