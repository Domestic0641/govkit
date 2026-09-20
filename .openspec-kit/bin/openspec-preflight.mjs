#!/usr/bin/env node
import { access, readFile, realpath } from 'node:fs/promises';
import { constants } from 'node:fs';
import { delimiter, dirname, join, resolve, win32 } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { evaluatePaseoPlacement, inspectGitCheckout, matchGovernedWorkspaces, paseoWorkspaceIssues, probePaseoApplicability, resolvePublishedChangeCheckpoint } from '../lib/paseo-workspace-admission.mjs';

let failureContext = {};
let projectRoot;

async function main() {
  let args;
  try { args = parseArgs(process.argv.slice(2)); }
  catch (error) { if (error?.osgkReported) process.exit(1); throw error; }
  failureContext.change = args.change;
  failureContext.mode = args.bootstrap ? 'bootstrap' : 'existing-change';
  failureContext.schema = args.schema;
  projectRoot = resolve(args.root ?? process.cwd());
  const configPath = resolve(projectRoot, args.config ?? '.openspec-kit/config/openspec-compatibility.json');

  try {
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  failureContext = {
    ...failureContext,
    requiredVersion: config.requiredOpenSpecVersion,
    requestedExecutable: args.executable ?? 'openspec'
  };
  const executable = await resolveExecutable(args.executable ?? 'openspec');
  const before = await realpath(executable);
  failureContext.executable = before;
  const version = run(before, ['--version']).stdout.trim();
  failureContext.detectedVersion = version;
  assertSemver(version, 'detected OpenSpec version');
  if (version !== config.requiredOpenSpecVersion) {
    fail('version_mismatch', { executable: before, detectedVersion: version, requiredVersion: config.requiredOpenSpecVersion });
  }

  for (const command of config.commands) {
    const result = run(before, [command, '--help'], false);
    if (result.status !== 0 || !result.stdout.includes(`Usage: openspec ${command}`)) {
      fail('missing_command', { command, failedContract: `command:${command}` });
    }
  }

  const change = args.change;
  if (!change) fail('missing_change', { message: 'Pass --change <name> to probe structured contracts.' });
  const doctor = probe(before, ['doctor', '--json'], 'doctor', config);
  const doctorErrors = explicitDoctorErrors(doctor);
  if (doctor.root.healthy === false || doctorErrors.length > 0) fail('doctor_unhealthy', { failedContract: 'doctor.health', doctor });
  const schemas = probe(before, ['schemas', '--json'], 'schemas', config);
  const status = args.bootstrap ? null : probe(before, ['status', '--change', change, '--json'], 'status', config);
  const schemaName = args.bootstrap ? args.schema : status.schemaName;
  if (args.bootstrap && !schemaName) {
    fail('missing_schema', { message: 'Bootstrap admission requires --schema <schema-name>.' });
  }
  if (args.bootstrap && doctor.root?.path && resolve(doctor.root.path) !== projectRoot) {
    fail('doctor_root_mismatch', { failedContract: 'doctor.root', doctorRoot: doctor.root.path, projectRoot });
  }
  const context = status && needsContext(status, projectRoot) ? probe(before, ['context', '--json'], 'context', config) : null;
  if (context && !contextResolvesStatus(context, status, projectRoot)) {
    fail('context_unresolved', { failedContract: 'context.root', statusRoot: status.root, context });
  }
  if (args.bootstrap) {
    const listed = probe(before, ['list', '--json'], 'list', config);
    if (listed.changes.some(candidate => candidate?.name === change)) {
      fail('change_already_exists', { failedContract: 'list.changes', change });
    }
  } else {
    probe(before, ['instructions', 'apply', '--change', change, '--json'], 'instructionsApply', config);
    probe(before, ['instructions', 'archive', '--change', change, '--json'], 'instructionsArchive', config);
  }
  const schema = schemas.find(candidate => candidate?.name === schemaName);
  if (!schema || !Array.isArray(schema.artifacts) || schema.source !== 'package') {
    fail('schema_provenance_mismatch', { failedContract: 'schemas.provenance', schemaName, schema: schema ?? null });
  }
  const templates = probe(before, ['templates', '--schema', schemaName, '--json'], 'templates', config);
  for (const artifact of schema.artifacts) {
    const template = templates[artifact];
    if (!template || typeof template.path !== 'string' || template.path.length === 0 || template.source !== schema.source) {
      fail('template_provenance_mismatch', { failedContract: `templates.${artifact}.provenance`, schemaName, artifact, template: template ?? null });
    }
  }

  const paseo = paseoAdmission({ change, bootstrap: Boolean(args.bootstrap) });

  const after = await realpath(await resolveExecutable(args.executable ?? 'openspec'));
  if (after !== before) fail('executable_changed', { failedContract: 'executable.identity', before, after });
  const identity = await packageIdentity(before);
  const repositoryIdentity = run('git', ['rev-parse', '--show-toplevel']).stdout.trim();
  succeed({
    status: 'ready', executable: before, version, requiredVersion: config.requiredOpenSpecVersion,
    packageIdentity: identity, repositoryIdentity,
    admissionMode: args.bootstrap ? 'bootstrap' : 'existing-change',
    change,
    doctor: { healthy: doctor.root.healthy, status: doctor.status },
    context: context ? { invoked: true, root: context.root, status: context.status } : { invoked: false },
    schema: { name: schema.name, source: schema.source, artifacts: schema.artifacts },
    templates: Object.fromEntries(schema.artifacts.map(artifact => [artifact, templates[artifact]])),
    changeDependentChecks: args.bootstrap
      ? { status: 'skipped: target change does not yet exist', instructionsApply: 'skipped: target change does not yet exist', instructionsArchive: 'skipped: target change does not yet exist' }
      : { status: 'passed', instructionsApply: 'passed', instructionsArchive: 'passed' },
    paseo
  });
  } catch (error) {
    if (error?.osgkReported) process.exitCode = 1;
    else {
      reportFailure('preflight_error', { message: error instanceof Error ? error.message : String(error) });
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();

function parseArgs(values) {
  const parsed = {};
  for (let index = 0; index < values.length; index += 1) {
    const token = values[index];
    if (token === '--json' || token === '--bootstrap') parsed[token.slice(2)] = true;
    else if (token.startsWith('--')) parsed[token.slice(2)] = values[++index];
    else fail('unknown_argument', { token });
  }
  if (parsed.bootstrap && parsed.schema === undefined) parsed.schema = null;
  return parsed;
}

export async function findExecutable(name, options = {}) {
  const platform = options.platform ?? process.platform;
  const env = options.env ?? process.env;
  const accessFn = options.accessFn ?? access;
  const windows = platform === 'win32';
  const pathValue = environmentValue(env, 'PATH') ?? '';
  const explicit = windows
    ? win32.isAbsolute(name) || /[\\/]/.test(name)
    : name.includes('/');
  const candidates = executableCandidates(name, windows, env);

  if (explicit) {
    for (const candidate of candidates) {
      try { await accessFn(candidate, windows ? constants.F_OK : constants.X_OK); return candidate; }
      catch {}
    }
    return null;
  }
  const pathDelimiter = windows ? ';' : delimiter;
  for (const directory of pathValue.split(pathDelimiter).filter(Boolean)) {
    for (const executable of candidates) {
      const candidate = windows ? win32.join(directory, executable) : join(directory, executable);
      try { await accessFn(candidate, windows ? constants.F_OK : constants.X_OK); return candidate; }
      catch {}
    }
  }
  return null;
}

export async function resolveExecutable(name, options = {}) {
  const executable = await findExecutable(name, options);
  if (executable) return executable;
  const env = options.env ?? process.env;
  fail('command_missing', { command: name, path: environmentValue(env, 'PATH') ?? '' });
}

function executableCandidates(name, windows, env) {
  if (!windows || win32.extname(name)) return [name];
  const pathExt = environmentValue(env, 'PATHEXT') ?? '.COM;.EXE;.BAT;.CMD';
  return pathExt.split(';').filter(Boolean).map(extension => `${name}${extension.startsWith('.') ? extension : `.${extension}`}`);
}

function environmentValue(env, name) {
  const key = Object.keys(env).find(candidate => candidate.toUpperCase() === name);
  return key === undefined ? undefined : env[key];
}

export function serializeWindowsCommand(command, commandArgs) {
  if (/["%\r\n]/.test(command)) fail('unsafe_command_path', { command, commandType: 'cmd' });
  for (const token of commandArgs) {
    if (!/^(?:--[a-z][a-z-]*|[a-z][a-z0-9-]*)$/.test(token)) {
      fail('unsafe_command_argument', { command, commandType: 'cmd', token });
    }
  }
  return `""${command}"${commandArgs.length ? ` ${commandArgs.join(' ')}` : ''}"`;
}

export function spawnPortableCommand(command, commandArgs, options = {}) {
  const platform = options.platform ?? process.platform;
  const env = options.env ?? process.env;
  const spawn = options.spawnSyncFn ?? spawnSync;
  const commandScript = platform === 'win32' && win32.extname(command).toLowerCase() === '.cmd';
  const spawnedCommand = commandScript ? environmentValue(env, 'COMSPEC') ?? 'cmd.exe' : command;
  const spawnedArgs = commandScript
    ? ['/d', '/s', '/v:off', '/c', serializeWindowsCommand(command, commandArgs)]
    : commandArgs;
  const spawnOptions = { cwd: options.cwd ?? projectRoot, encoding: 'utf8', env };
  if (commandScript) spawnOptions.windowsVerbatimArguments = true;
  return spawn(spawnedCommand, spawnedArgs, spawnOptions);
}

export function run(command, commandArgs, checked = true, options = {}) {
  const platform = options.platform ?? process.platform;
  const result = spawnPortableCommand(command, commandArgs, options);
  const commandScript = platform === 'win32' && win32.extname(command).toLowerCase() === '.cmd';
  if (result.error || (checked && result.status !== 0)) {
    const details = {
      failedContract: `command:${commandArgs.join(' ')}`,
      command,
      commandType: commandScript ? 'cmd' : 'executable',
      args: commandArgs,
      status: result.status ?? null,
      signal: result.signal ?? null,
    };
    if (result.error?.code) details.errorCode = result.error.code;
    if (typeof result.stdout === 'string' && result.stdout.length > 0) details.stdout = result.stdout.trim();
    if (typeof result.stderr === 'string' && result.stderr.length > 0) details.stderr = result.stderr.trim();
    fail('command_failed', details);
  }
  return result;
}

function probe(executable, commandArgs, contract, config) {
  const output = run(executable, commandArgs).stdout;
  let value;
  try { value = JSON.parse(output); }
  catch { fail('contract_mismatch', { failedContract: `${contract}:json`, contract, path: '$', reason: 'invalid_json' }); }
  validateContractTypes(value, contract);
  for (const path of config.structuredContracts[contract] ?? []) requirePath(value, path, contract);
  return value;
}

function validateContractTypes(value, contract) {
  const fields = {
    status: [['$', 'object'], ['changeName', 'string'], ['schemaName', 'string'], ['isPlanningComplete', 'boolean'], ['artifactPaths', 'object'], ['actionContext', 'object'], ['artifacts', 'array'], ['root', 'object']],
    instructionsApply: [['$', 'object'], ['changeName', 'string'], ['schemaName', 'string'], ['contextFiles', 'object'], ['progress', 'object'], ['tasks', 'array'], ['state', 'string'], ['instruction', 'string'], ['root', 'object']],
    instructionsArchive: [['$', 'object'], ['changeName', 'string'], ['root', 'object']],
    list: [['$', 'object'], ['changes', 'array']],
    doctor: [['$', 'object'], ['root', 'object'], ['root.path', 'string'], ['root.healthy', 'boolean'], ['status', 'array']],
    context: [['$', 'object'], ['root', 'object'], ['root.path', 'string'], ['root.role', 'string'], ['status', 'array']],
    schemas: [['$', 'array']],
    templates: [['$', 'object']],
  }[contract] ?? [];
  for (const [path, expected] of fields) requireType(value, path, expected, contract);

  if (contract === 'list') {
    value.changes.forEach((entry, index) => {
      requireType(entry, '$', 'object', contract, `changes.${index}`);
      requireType(entry, 'name', 'string', contract, `changes.${index}.name`);
    });
  }
  if (contract === 'schemas') {
    value.forEach((entry, index) => {
      requireType(entry, '$', 'object', contract, `${index}`);
      requireType(entry, 'name', 'string', contract, `${index}.name`);
      requireType(entry, 'artifacts', 'array', contract, `${index}.artifacts`);
      entry.artifacts.forEach((artifact, artifactIndex) => requireType(artifact, '$', 'string', contract, `${index}.artifacts.${artifactIndex}`));
      requireType(entry, 'source', 'string', contract, `${index}.source`);
    });
  }
  if (contract === 'templates') {
    for (const [artifact, template] of Object.entries(value)) {
      requireType(template, '$', 'object', contract, artifact);
      requireType(template, 'path', 'string', contract, `${artifact}.path`);
      requireType(template, 'source', 'string', contract, `${artifact}.source`);
    }
  }
}

function explicitDoctorErrors(doctor) {
  return doctor.status.filter(entry => {
    if (!entry || typeof entry !== 'object') return false;
    return ['error', 'unhealthy'].includes(String(entry.severity ?? entry.level ?? entry.status ?? '').toLowerCase());
  });
}

function needsContext(status, expectedRoot) {
  if (!status.root || typeof status.root.path !== 'string' || status.root.path.length === 0) return true;
  if (typeof status.root.source !== 'string' || status.root.source.length === 0) return true;
  return resolve(status.root.path) !== expectedRoot;
}

function contextResolvesStatus(context, status, expectedRoot) {
  if (!context.root || typeof context.root.path !== 'string' || context.root.path.length === 0) return false;
  if (typeof context.root.role !== 'string' || context.root.role.length === 0) return false;
  if (resolve(context.root.path) !== expectedRoot) return false;
  return !status.root?.path || resolve(status.root.path) === resolve(context.root.path);
}

function requirePath(value, path, contract) {
  let current = value;
  for (const segment of path.split('.')) {
    if (current === null || typeof current !== 'object' || !(segment in current)) fail('contract_mismatch', { failedContract: `${contract}:${path}`, contract, path });
    current = current[segment];
  }
}

function requireType(value, path, expected, contract, reportedPath = path) {
  let current = value;
  if (path !== '$') {
    for (const segment of path.split('.')) current = current?.[segment];
  }
  const actual = Array.isArray(current) ? 'array' : current === null ? 'null' : typeof current;
  if (actual !== expected) {
    fail('contract_mismatch', {
      failedContract: `${contract}:${reportedPath}`,
      contract,
      path: reportedPath,
      expectedType: expected,
      actualType: actual,
    });
  }
}

function assertSemver(value, label) {
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(value)) fail('invalid_version', { label, value });
}

function tryRun(command, commandArgs, cwd = projectRoot) {
  const windowsShim = process.platform === 'win32' && /\.(?:cmd|bat)$/iu.test(command);
  const executable = windowsShim ? (process.env.ComSpec ?? process.env.COMSPEC ?? 'cmd.exe') : command;
  const args = windowsShim ? ['/d', '/s', '/v:off', '/c', `""${command}" ${commandArgs.join(' ')}"`] : commandArgs;
  const result = spawnSync(executable, args, { cwd, encoding: 'utf8', env: process.env, windowsVerbatimArguments: windowsShim });
  if (result.error || result.status !== 0 || typeof result.stdout !== 'string') return null;
  return result.stdout;
}

function paseoAdmission({ change, bootstrap }) {
  const probe = probePaseoApplicability({ env: process.env, cwd: process.cwd() });
  if (probe.outcome === 'not-paseo') return { probe };
  if (probe.outcome === 'paseo-present-unusable') {
    fail('paseo_placement_missing', { failedContract: 'paseo.placement', probe, placement: { outcome: 'blocked', reason: 'paseo-present-unusable' } });
  }
  const expectedBranch = `change/${change}`;
  const caller = inspectGitCheckout(process.cwd());
  const root = caller?.root ?? null;
  const commonDir = caller?.commonDir ?? null;
  const repositoryRoot = caller?.repositoryRoot ?? null;
  const localCheckout = Boolean(caller && resolve(caller.root) === resolve(caller.repositoryRoot));
  const localBranch = tryRun('git', ['rev-parse', '--verify', '--quiet', `refs/heads/${expectedBranch}`]);
  const localCheckpoint = localBranch === null ? null : localBranch.trim();
  // The qualified checkpoint is the local branch tip, or the verified published
  // tip on the qualified publishing destination when no local ref exists.
  const published = localCheckpoint === null ? resolvePublishedChangeCheckpoint({ repositoryRoot, branch: expectedBranch }) : null;
  const checkpoint = localCheckpoint ?? published?.checkpoint ?? null;
  const observed = {
    expectedBranch,
    checkpoint,
    checkpointSource: localCheckpoint !== null ? 'local-branch' : published ? 'published' : null,
    branch: caller?.branch ?? null,
    head: caller?.checkpoint ?? null,
    root,
    localCheckout,
  };
  let workspaces = [];
  let workspaceFactsError = null;
  const raw = tryRun(probe.executable, ['workspace', 'ls', '--json']);
  if (raw === null) workspaceFactsError = 'paseo workspace facts were unavailable';
  else {
    try {
      workspaces = JSON.parse(raw);
      if (!Array.isArray(workspaces)) throw new Error('workspace inventory is not an array');
    } catch { workspaceFactsError = 'paseo workspace facts were malformed'; workspaces = []; }
  }
  const inspected = workspaces.map(workspace => ({ ...workspace, git: inspectGitCheckout(workspace.cwd) }));
  const matched = matchGovernedWorkspaces({ workspaces: inspected, repositoryRoot, expectedBranch, expectedCheckpoint: checkpoint, cwd: root, changeMutation: true });
  const workspace = {
    ...matched.workspace,
    current: Boolean(matched.currentWorkspace && matched.currentWorkspace.isolation !== 'local'),
    local: matched.currentWorkspace ? matched.currentWorkspace.isolation === 'local' : localCheckout,
  };
  const repository = {
    root: repositoryRoot,
    commonDir,
    branch: expectedBranch,
    checkpoint,
    establishedBranch: checkpoint !== null,
    checkpointAvailable: checkpoint !== null,
    localCheckout: localCheckout || workspace.local,
  };
  const issues = paseoWorkspaceIssues(workspace);
  if (workspaceFactsError) issues.push({ code: 'workspace-facts-unavailable', observed: workspaceFactsError, recovery: 'obtain a readable Paseo workspace inventory before deciding placement' });
  const report = { probe, observed, workspaceFactsError, currentOwned: Boolean(matched.currentWorkspace && matched.currentWorkspace.isolation !== 'local') };
  if (issues.length) fail('paseo_placement_missing', { failedContract: 'paseo.placement', ...report, placement: { outcome: 'blocked', issues } });
  const placement = evaluatePaseoPlacement({ changeMutation: true, initiation: bootstrap, repository, workspace });
  if (placement.outcome !== 'admitted-here') fail('paseo_placement_missing', { failedContract: 'paseo.placement', ...report, placement });
  return { ...report, placement };
}

async function packageIdentity(executable) {
  let current = dirname(executable);
  for (;;) {
    try {
      const pkg = JSON.parse(await readFile(join(current, 'package.json'), 'utf8'));
      if (pkg.name === '@fission-ai/openspec') return `${pkg.name}@${pkg.version}`;
    } catch {}
    const parent = dirname(current); if (parent === current) return 'unknown'; current = parent;
  }
}

function succeed(details) {
  process.stdout.write(`${JSON.stringify({ ok: true, ...details }, null, 2)}\n`);
  process.exit(0);
}
function fail(code, details) {
  const error = new Error(code); error.osgkReported = true;
  reportFailure(code, details);
  throw error;
}
function reportFailure(code, details) {
  const change = failureContext.change ?? '<change-name>';
  const prerequisite = failureContext.requiredVersion
    ? `Make exact @fission-ai/openspec@${failureContext.requiredVersion} available through the intended PATH without changing project files.`
    : 'Correct the reported prerequisite or contract without changing project files.';
  const remediation = {
    action: prerequisite,
    rerun: `node .openspec-kit/bin/openspec-preflight.mjs --change ${change}${failureContext.mode === 'bootstrap' ? ` --bootstrap --schema ${failureContext.schema ?? '<schema-name>'}` : ''}`
  };
  process.stderr.write(`${JSON.stringify({ ok: false, code, ...failureContext, ...details, remediation }, null, 2)}\n`);
}
