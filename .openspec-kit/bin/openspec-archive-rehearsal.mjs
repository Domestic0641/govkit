#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, rm, lstat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { resolveRuntime, runRuntime } from '../lib/openspec-runtime/index.mjs';

const result = (status, paths = [], detail = null) => ({ status, paths, detail });
function git(repo, args, env = process.env) {
  return spawnSync('git', args, { cwd: repo, env, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}
function checked(repo, args, env) {
  const run = git(repo, args, env);
  if (run.error || run.status !== 0) throw new Error(run.error?.message || run.stderr || run.stdout);
  return run.stdout.trim();
}

// The optional environment carries the rehearsal's quarantined Git objects.
export function checkTree(repo, commit, targetRef, env = process.env) {
  const whitespace = git(repo, ['diff', '--check', 'HEAD', commit, '--', 'openspec/specs'], env);
  if (whitespace.error || whitespace.status !== 0) {
    if (whitespace.error || whitespace.status !== 2) {
      return result('setup-failed', [], whitespace.error?.message || whitespace.stderr || whitespace.stdout);
    }
    const paths = [...new Set([...whitespace.stdout.matchAll(/^(.+?):\d+:/gm)].map(match => match[1]))];
    return result('whitespace-failed', paths, whitespace.stdout);
  }
  const merge = git(repo, ['merge-tree', '--write-tree', '--name-only', commit, targetRef], env);
  if (merge.status === 1) {
    const paths = merge.stdout.split('\n\n')[0].split('\n').slice(1).filter(Boolean);
    return result('merge-conflict', paths, merge.stdout);
  }
  if (merge.error || merge.status !== 0) return result('setup-failed', [], merge.error?.message || merge.stderr || merge.stdout);
  return result('passed');
}

async function files(root, prefix = '') {
  const found = [];
  for (const entry of await readdir(join(root, prefix), { withFileTypes: true })) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) found.push(...await files(root, path));
    else if (entry.isFile()) found.push(path);
    else throw new Error(`Unsupported spec entry: ${path}`);
  }
  return found;
}

export async function rehearse(repo, change, targetRef, roadmapFile = null) {
  let temp;
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(change)) throw new Error('Expected an active change identity.');
    const runtime = resolveRuntime({ root: repo });
    if (!runtime) throw new Error('A project-selected shared runtime is required.');
    checked(repo, ['rev-parse', '--verify', `${targetRef}^{commit}`]);
    let roadmapMode;
    if (roadmapFile !== null) {
      if (typeof roadmapFile !== 'string' || !/^roadmaps\/[a-z0-9]+(?:-[a-z0-9]+)*\/roadmap\.md$/.test(roadmapFile)) {
        throw new Error('Expected one repository-relative roadmaps/<collection>/roadmap.md file.');
      }
      const parts = roadmapFile.split('/');
      for (let i = 1; i <= parts.length; i++) {
        const entry = await lstat(join(repo, ...parts.slice(0, i)));
        if (entry.isSymbolicLink() || (i < parts.length ? !entry.isDirectory() : !entry.isFile())) {
          throw new Error('The selected roadmap file and its parents must be regular, non-symlink entries.');
        }
      }
      const atHead = checked(repo, ['ls-tree', 'HEAD', '--', roadmapFile]);
      const tracked = atHead || checked(repo, ['ls-tree', targetRef, '--', roadmapFile]);
      const match = /^(100644|100755) blob [a-f0-9]+\t/.exec(tracked);
      if (!match) throw new Error('The selected roadmap must be regular at HEAD, or at T when absent at HEAD.');
      roadmapMode = match[1];
    }
    temp = await mkdtemp(join(tmpdir(), 'osgk-archive-rehearsal-'));
    const copy = join(temp, 'copy');
    const openspec = join(copy, 'openspec');
    await mkdir(openspec, { recursive: true });
    for (const entry of await readdir(join(repo, 'openspec'))) {
      if (entry !== 'changes') await cp(join(repo, 'openspec', entry), join(openspec, entry), { recursive: true });
    }
    await cp(join(repo, 'openspec/changes', change), join(openspec, 'changes', change), { recursive: true });
    const archive = runRuntime(runtime, ['archive', change, '--json', '--yes'], { cwd: copy });
    let detail;
    try { detail = JSON.parse(archive.stdout); }
    catch { return result('archive-blocked', [], { stdout: archive.stdout, stderr: archive.stderr, error: archive.error?.message }); }
    if (archive.error || archive.status !== 0 || !detail.archive?.path) return result('archive-blocked', [], detail);
    if (detail.archive.warnings?.length) return result('archive-warning', [], detail);
    const validation = runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: copy });
    let report;
    try { report = JSON.parse(validation.stdout); }
    catch { return result('setup-failed', [], { stdout: validation.stdout, stderr: validation.stderr, error: validation.error?.message }); }
    if (validation.error || !Array.isArray(report.items)) return result('setup-failed', [], { stdout: validation.stdout, stderr: validation.stderr, error: validation.error?.message });
    const invalid = report.items.filter(item => !item.valid).map(({ id, issues }) => ({ id, issues }));
    if (invalid.length || validation.status !== 0) {
      return result('specs-invalid', invalid.map(item => `openspec/specs/${item.id}/spec.md`), { summary: report.summary, items: invalid });
    }

    const objects = join(temp, 'objects');
    await mkdir(objects);
    const realObjects = checked(repo, ['rev-parse', '--git-path', 'objects']);
    const env = { ...process.env, GIT_INDEX_FILE: join(temp, 'index'), GIT_OBJECT_DIRECTORY: objects,
      GIT_ALTERNATE_OBJECT_DIRECTORIES: isAbsolute(realObjects) ? realObjects : resolve(repo, realObjects) };
    checked(repo, ['read-tree', 'HEAD'], env);
    const specRoot = join(openspec, 'specs');
    const paths = await files(specRoot);
    const remaining = new Set(paths.map(path => `openspec/specs/${path}`));
    for (const path of paths) {
      const fullPath = `openspec/specs/${path}`;
      // --path uses the same repository attributes as the real checkpoint.
      const hash = checked(repo, ['hash-object', '-w', `--path=${fullPath}`, join(specRoot, path)], env);
      const tracked = checked(repo, ['ls-files', '--stage', '--', fullPath], env);
      const mode = tracked ? tracked.split(' ')[0] : '100644';
      checked(repo, ['update-index', '--add', '--cacheinfo', `${mode},${hash},${fullPath}`], env);
    }
    const trackedSpecs = checked(repo, ['ls-files', '-z', '--', 'openspec/specs'], env).split('\0').filter(Boolean);
    const retiring = checked(repo, ['ls-files', '-z', '--', `openspec/changes/${change}/`], env).split('\0').filter(Boolean);
    for (const path of [...trackedSpecs.filter(path => !remaining.has(path)), ...retiring]) {
      checked(repo, ['update-index', '--force-remove', '--', path], env);
    }
    if (roadmapFile !== null) {
      const hash = checked(repo, ['hash-object', '-w', `--path=${roadmapFile}`, join(repo, roadmapFile)], env);
      checked(repo, ['update-index', '--add', '--cacheinfo', `${roadmapMode},${hash},${roadmapFile}`], env);
    }
    const tree = checked(repo, ['write-tree'], env);
    const commit = checked(repo, ['commit-tree', tree, '-p', 'HEAD', '-m', 'Temporary archive rehearsal'], env);
    return checkTree(repo, commit, targetRef, env);
  } catch (error) {
    return result('setup-failed', [], error.message);
  } finally {
    if (temp) await rm(temp, { recursive: true, force: true });
  }
}

const help = `Usage: node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change <id> --target-ref <T> [--roadmap-file roadmaps/<collection>/roadmap.md] [--json]
Rehearse the pinned archive in a temporary copy; validate the specs strictly, then check
spec whitespace and merging with T.
--roadmap-file includes only that prepared working file in the temporary merge tree.
It must be regular and tracked at HEAD, or at T if absent at HEAD, without
symlink file or parents. A nonregular HEAD entry is rejected. The option
neither authorizes its edit nor includes other dirty files. Without it, only the
existing HEAD/spec archive tree is rehearsed.
The real repository is unchanged; temporary files are removed. No result file is written.
Statuses: passed, archive-blocked, archive-warning, specs-invalid, whitespace-failed,
merge-conflict, setup-failed.
Exit codes: 0 for passed; 1 for every failure. --json prints {status, paths, detail}.
`;
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (args.includes('--help')) process.stdout.write(help);
  else {
    let change, targetRef, roadmapFile = null, json = false, invalid = false;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--change') change = args[++i];
      else if (args[i] === '--target-ref') targetRef = args[++i];
      else if (args[i] === '--roadmap-file') {
        if (roadmapFile !== null || !args[i + 1] || args[i + 1].startsWith('--')) invalid = true;
        else roadmapFile = args[++i];
      }
      else if (args[i] === '--json') json = true;
      else invalid = true;
    }
    const output = invalid || !change || !targetRef ? result('setup-failed', [], help)
      : await rehearse(process.cwd(), change, targetRef, roadmapFile);
    process.stdout.write(json || output.status !== 'passed' ? `${JSON.stringify(output, null, 2)}\n` : 'Archive rehearsal passed.\n');
    process.exitCode = output.status === 'passed' ? 0 : 1;
  }
}
