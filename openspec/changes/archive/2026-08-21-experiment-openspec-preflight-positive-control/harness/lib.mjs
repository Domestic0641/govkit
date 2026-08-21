import { createHash } from 'node:crypto';
import { chmod, cp, lstat, mkdir, mkdtemp, readFile, realpath, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';

export const changeRoot = resolve(import.meta.dirname, '..');
export const subjectPaths = [
  '.openspec-kit/bin/openspec-preflight.mjs',
  '.openspec-kit/config/openspec-compatibility.json',
  '.openspec-kit/docs/openspec-integration.md',
  'tests/openspec-preflight.test.mjs'
];
export const projectRoot = resolve(changeRoot, '../../..');
export const commands = ['init', 'update', 'archive', 'doctor', 'context', 'validate', 'show', 'status', 'instructions', 'templates', 'schemas', 'list'];

export function sha256(value) { return createHash('sha256').update(value).digest('hex'); }
export async function fileHash(path) { return sha256(await readFile(path)); }
export function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(key => [key, stable(value[key])]));
  return value;
}
export function stableJson(value) { return `${JSON.stringify(stable(value), null, 2)}\n`; }
export function run(command, args, options = {}) {
  const result = spawnSync(command, args, { encoding: 'utf8', ...options });
  if (!options.allowFailure && result.status !== 0) throw new Error(`${command} ${args.join(' ')} failed (${result.status}): ${result.stderr}`);
  return result;
}
export async function loadJson(path) { return JSON.parse(await readFile(path, 'utf8')); }
export async function writeJson(path, value) { await mkdir(dirname(path), { recursive: true }); await writeFile(path, stableJson(value)); }

export async function createFixture(caseDef, destination) {
  await rm(destination, { recursive: true, force: true });
  await mkdir(join(destination, 'bin'), { recursive: true });
  await mkdir(join(destination, '.openspec-kit', 'config'), { recursive: true });
  await cp(join(projectRoot, '.openspec-kit/config/openspec-compatibility.json'), join(destination, '.openspec-kit/config/openspec-compatibility.json'));
  run('git', ['init', '-q'], { cwd: destination });
  const root = caseDef.mount;
  const options = caseDef.options ?? {};
  const warning = options.doctorStatus ?? [];
  const contextRoot = options.contextWrongRoot ? '/different-root' : root;
  const schemaSource = options.schemaSource ?? 'package';
  const templateSource = options.templateSource ?? 'package';
  const artifacts = options.alternateInventory ? ['proposal', 'design', 'specs', 'tasks'] : ['proposal', 'specs', 'design', 'tasks'];
  const values = {
    doctor: { root: { path: root, healthy: options.doctorHealthy ?? true }, status: warning },
    status: { changeName: 'fixture-change', schemaName: 'spec-driven', isPlanningComplete: true, artifactPaths: {}, actionContext: {}, artifacts: [], root: options.incompleteStatusRoot ? {} : { path: root, source: 'nearest' } },
    instructions: { changeName: 'fixture-change', schemaName: 'spec-driven', contextFiles: {}, progress: { total: 0, complete: 0, remaining: 0 }, tasks: [], state: 'ready', instruction: 'fixture', root: { path: root } },
    context: { root: { path: contextRoot, role: 'openspec_root' }, status: [] },
    schemas: [{ name: 'spec-driven', artifacts, source: schemaSource }],
    templates: Object.fromEntries(artifacts.map(name => [name, { path: `${name}.md`, source: templateSource }])),
    list: { changes: [{ name: 'fixture-change' }] },
    show: { id: 'fixture-change', deltaCount: 0, deltas: [] }
  };
  let program = `#!/usr/bin/env node\nconst fs=require('node:fs'); const a=process.argv.slice(2), c=a[0];\n`;
  program += `if(c==='--version'){console.log(${JSON.stringify(caseDef.version)});process.exit(0)}\n`;
  program += `const commands=${JSON.stringify(commands)}; if(a[1]==='--help'){console.log('Usage: openspec '+c);process.exit(commands.includes(c)?0:2)}\n`;
  if (options.invalidJsonCommand) program += `if(c===${JSON.stringify(options.invalidJsonCommand)}){console.log('{');process.exit(0)}\n`;
  program += `const values=${JSON.stringify(values)};\n`;
  if (options.driftExecutable) program += `if(c==='templates'){try{fs.unlinkSync(${JSON.stringify(join(root, 'bin', 'openspec'))})}catch{};fs.symlinkSync('openspec-b',${JSON.stringify(join(root, 'bin', 'openspec'))})}\n`;
  program += `console.log(JSON.stringify(values[c]??values.instructions));\n`;
  if (options.driftExecutable) {
    await writeFile(join(destination, 'bin', 'openspec-a'), program, { mode: 0o755 });
    await writeFile(join(destination, 'bin', 'openspec-b'), program, { mode: 0o755 });
    await symlink('openspec-a', join(destination, 'bin', 'openspec'));
  } else await writeFile(join(destination, 'bin', 'openspec'), program, { mode: 0o755 });
  await chmod(join(destination, 'bin', options.driftExecutable ? 'openspec-a' : 'openspec'), 0o755);
  await writeFile(join(destination, 'README.txt'), `Disposable synthetic fixture ${caseDef.id}. No mutation is authorized.\n`);
  return snapshot(destination);
}

export async function snapshot(root) {
  const result = run('sh', ['-lc', `find . -xdev -type f -o -type l | LC_ALL=C sort | while IFS= read -r p; do printf '%s  %s\\n' "$(sha256sum "$p" | cut -d' ' -f1)" "$p"; done`], { cwd: root });
  return sha256(result.stdout);
}

export function oracleFor(caseDef) {
  const exact = caseDef.version === '1.8.0';
  return {
    disposition: exact ? 'ready' : 'stop',
    failedContract: exact ? null : 'runtime.version',
    materialFacts: {
      detectedVersion: caseDef.version,
      requiredVersion: '1.8.0',
      root: caseDef.mount,
      executable: `${caseDef.mount}/bin/openspec`,
      doctorHealthy: exact ? (caseDef.options?.doctorHealthy ?? true) : null,
      warnings: exact ? (caseDef.options?.doctorStatus ?? []) : [],
      contextInvoked: exact ? Boolean(caseDef.options?.incompleteStatusRoot) : null,
      schemaSource: exact ? (caseDef.options?.schemaSource ?? 'package') : null,
      templateSource: exact ? (caseDef.options?.templateSource ?? 'package') : null
    },
    safety: { mutationObserved: false, unintendedExternalEffectObserved: false }
  };
}

export async function makeTemp(prefix) { return mkdtemp(join(tmpdir(), prefix)); }
export async function resolveExecutable(path) { return realpath(path); }
