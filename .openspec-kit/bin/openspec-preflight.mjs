#!/usr/bin/env node
import { access, readFile, realpath } from 'node:fs/promises';
import { constants } from 'node:fs';
import { delimiter, dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const args = parseArgs(process.argv.slice(2));
const projectRoot = resolve(args.root ?? process.cwd());
const configPath = resolve(projectRoot, args.config ?? '.openspec-kit/config/openspec-compatibility.json');

try {
  const config = JSON.parse(await readFile(configPath, 'utf8'));
  const executable = await resolveExecutable(args.executable ?? 'openspec');
  const before = await realpath(executable);
  const version = run(before, ['--version']).stdout.trim();
  assertSemver(version, 'detected OpenSpec version');
  if (version !== config.requiredOpenSpecVersion) {
    fail('version_mismatch', { executable: before, detectedVersion: version, requiredVersion: config.requiredOpenSpecVersion });
  }

  for (const command of config.commands) {
    const result = run(before, [command, '--help'], false);
    if (result.status !== 0 || !result.stdout.includes(`Usage: openspec ${command}`)) {
      fail('missing_command', { command, executable: before, detectedVersion: version });
    }
  }

  const change = args.change;
  if (!change) fail('missing_change', { message: 'Pass --change <name> to probe structured contracts.' });
  const doctor = probe(before, ['doctor', '--json'], 'doctor', config);
  const doctorErrors = explicitDoctorErrors(doctor);
  if (doctor.root.healthy === false || doctorErrors.length > 0) fail('doctor_unhealthy', { doctor });

  const status = probe(before, ['status', '--change', change, '--json'], 'status', config);
  const context = needsContext(status, projectRoot) ? probe(before, ['context', '--json'], 'context', config) : null;
  if (context && !contextResolvesStatus(context, status, projectRoot)) {
    fail('context_unresolved', { statusRoot: status.root, context });
  }
  probe(before, ['instructions', 'apply', '--change', change, '--json'], 'instructionsApply', config);
  probe(before, ['instructions', 'archive', '--change', change, '--json'], 'instructionsArchive', config);

  const schemas = probe(before, ['schemas', '--json'], 'schemas', config);
  const schema = schemas.find(candidate => candidate?.name === status.schemaName);
  if (!schema || !Array.isArray(schema.artifacts) || schema.source !== 'package') {
    fail('schema_provenance_mismatch', { schemaName: status.schemaName, schema: schema ?? null });
  }
  const templates = probe(before, ['templates', '--schema', status.schemaName, '--json'], 'templates', config);
  for (const artifact of schema.artifacts) {
    const template = templates[artifact];
    if (!template || typeof template.path !== 'string' || template.path.length === 0 || template.source !== schema.source) {
      fail('template_provenance_mismatch', { schemaName: status.schemaName, artifact, template: template ?? null });
    }
  }

  const after = await realpath(await resolveExecutable(args.executable ?? 'openspec'));
  if (after !== before) fail('executable_changed', { before, after });
  const identity = await packageIdentity(before);
  const repositoryIdentity = run('git', ['rev-parse', '--show-toplevel']).stdout.trim();
  succeed({
    status: 'ready', executable: before, version, requiredVersion: config.requiredOpenSpecVersion,
    packageIdentity: identity, repositoryIdentity,
    doctor: { healthy: doctor.root.healthy, status: doctor.status },
    context: context ? { invoked: true, root: context.root, status: context.status } : { invoked: false },
    schema: { name: schema.name, source: schema.source, artifacts: schema.artifacts },
    templates: Object.fromEntries(schema.artifacts.map(artifact => [artifact, templates[artifact]]))
  });
} catch (error) {
  if (error?.osgkReported) process.exitCode = 1;
  else fail('preflight_error', { message: error instanceof Error ? error.message : String(error) });
}

function parseArgs(values) {
  const parsed = {};
  for (let index = 0; index < values.length; index += 1) {
    const token = values[index];
    if (token === '--json') parsed[token.slice(2)] = true;
    else if (token.startsWith('--')) parsed[token.slice(2)] = values[++index];
    else fail('unknown_argument', { token });
  }
  return parsed;
}

async function resolveExecutable(name) {
  if (name.includes('/')) {
    try { await access(name, constants.X_OK); return name; }
    catch { fail('command_missing', { command: name, path: process.env.PATH ?? '' }); }
  }
  for (const directory of (process.env.PATH ?? '').split(delimiter)) {
    const candidate = join(directory, name);
    try { await access(candidate, constants.X_OK); return candidate; } catch {}
  }
  fail('command_missing', { command: name, path: process.env.PATH ?? '' });
}

function run(command, commandArgs, checked = true) {
  const result = spawnSync(command, commandArgs, { cwd: projectRoot, encoding: 'utf8', env: process.env });
  if (checked && result.status !== 0) fail('command_failed', { command, args: commandArgs, status: result.status, stderr: result.stderr.trim() });
  return result;
}

function probe(executable, commandArgs, contract, config) {
  const value = JSON.parse(run(executable, commandArgs).stdout);
  for (const path of config.structuredContracts[contract] ?? []) requirePath(value, path, contract);
  return value;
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
    if (current === null || typeof current !== 'object' || !(segment in current)) fail('contract_mismatch', { contract, path });
    current = current[segment];
  }
}

function assertSemver(value, label) {
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(value)) fail('invalid_version', { label, value });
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
  process.stderr.write(`${JSON.stringify({ ok: false, code, ...details }, null, 2)}\n`);
  throw error;
}
