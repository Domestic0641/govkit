#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readdir, rm, lstat, realpath, readFile, writeFile } from 'node:fs/promises';
import { existsSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { isAbsolute, join, resolve, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { resolveRuntime, runRuntime } from '../lib/openspec-runtime/index.mjs';
import { lineEndingKind } from '../lib/line-endings.mjs';
import { runCheck } from '../lib/integration-check.mjs';

const result = (status, paths = [], detail = null) => ({ status, paths, detail });
function git(repo, args, env = process.env) {
  return spawnSync('git', args, { cwd: repo, env, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}
function checked(repo, args, env) {
  const run = git(repo, args, env);
  if (run.error || run.status !== 0) throw new Error(run.error?.message || run.stderr || run.stdout);
  return run.stdout.trim();
}

// Normalize only the byte classes approved for Completion. Unsupported syntax
// stays byte-significant; captured evidence is excluded before reaching here.
function eligibleWhitespace(text, path, terminal = true) {
  if (path.endsWith('.json')) {
    JSON.parse(text);
    return text.replace(/[ \t\r\n]+$/, '');
  }
  if (!path.endsWith('.md')) return terminal ? text.replace(/\r?\n$/, '') : text;
  let fence = null;
  const lines = text.split(/(?<=\n)/);
  const normalized = lines.map(line => {
    const body = line.replace(/\r?\n$/, '');
    const ending = line.slice(body.length);
    const marker = /^ {0,3}(`{3,}|~{3,})/.exec(body)?.[1];
    if (marker) {
      if (!fence) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
      return line;
    }
    if (fence || /^(?: {4}|\t)/.test(body) || / {2,}$/.test(body)) return line;
    return body.replace(/[ \t]+$/, '') + ending;
  }).join('');
  if (!terminal || fence || /(?: {2,}|\\)(?:\r?\n)*$/.test(normalized)) return normalized;
  return normalized.replace(/(?:\r?\n)+$/, '');
}
function classifyConflict(repo, tree, path, env) {
  if (path.startsWith('.openspec-kit/docs/generated/')) return 'generated';
  if (/(?:^|\/)(?:evidence(?:\.[^/]*)?|[^/]*output[^/]*)(?:\/|$)/i.test(path)) return 'judgment';
  const blob = git(repo, ['show', `${tree}:${path}`], env);
  if (blob.status !== 0 || blob.error || blob.stdout.includes('\ufffd')) return 'judgment';
  const text = blob.stdout;
  const conflict = /^<<<<<<<[^\n]*\n([\s\S]*?)^=======\r?\n([\s\S]*?)^>>>>>>>[^\n]*(?:\n|$)/gm;
  let count = 0;
  let match;
  try {
    while ((match = conflict.exec(text))) {
      count++;
      // Compare the full alternatives, preserving surrounding Markdown context
      // and allowing terminal normalization only at the actual file boundary.
      const left = text.slice(0, match.index) + match[1] + text.slice(conflict.lastIndex);
      const right = text.slice(0, match.index) + match[2] + text.slice(conflict.lastIndex);
      if (eligibleWhitespace(left, path) !== eligibleWhitespace(right, path)) return 'judgment';
    }
  } catch { return 'judgment'; }
  return count ? 'whitespace' : 'judgment';
}

// The optional environment carries the rehearsal's quarantined Git objects.
export function checkTree(repo, commit, targetRef, env = process.env, options = {}) {
  let quarantine;
  try {
    // Standalone callers receive the same object-store isolation as rehearsal.
    if (!env.GIT_OBJECT_DIRECTORY) {
      quarantine = mkdtempSync(join(tmpdir(), 'osgk-tree-check-'));
      const objects = join(quarantine, 'objects');
      mkdirSync(objects);
      const realObjects = checked(repo, ['rev-parse', '--git-path', 'objects']);
      env = { ...env, GIT_OBJECT_DIRECTORY: objects, GIT_ALTERNATE_OBJECT_DIRECTORIES: isAbsolute(realObjects) ? realObjects : resolve(repo, realObjects), GIT_INDEX_FILE: join(quarantine, 'index') };
    }
    const source = checked(repo, ['rev-parse', '--verify', `${options.sourceRef || 'HEAD'}^{commit}`], env);
    const target = checked(repo, ['rev-parse', '--verify', `${targetRef}^{commit}`], env);
    const merge = git(repo, ['merge-tree', '--write-tree', '--name-only', commit, target], env);
    if (merge.status === 1) {
      const rows = merge.stdout.split('\n\n')[0].split('\n');
      const paths = rows.slice(1).filter(Boolean);
      const resolution = paths.map(path => ({ path, class: classifyConflict(repo, rows[0], path, env) }));
      return { ...result('merge-conflict', paths, merge.stdout), resolution,
        mechanical: resolution.length > 0 && resolution.every(item => item.class !== 'judgment') };
    }
    if (merge.error || merge.status !== 0) return result('setup-failed', [], merge.error?.message || merge.stderr || merge.stdout);
    const tree = merge.stdout.split('\n')[0];
    const proofs = [];
    const seen = new Set();
    for (const path of options.preservedEvidence || []) {
      const prefix = `openspec/changes/${options.change}/evidence/`;
      if (typeof path !== 'string' || !path.startsWith(prefix) || path.split('/').some(part => !part || part === '.' || part === '..') || path.includes('\\') || seen.has(path)) throw new Error(`Invalid preserved evidence source: ${path}`);
      seen.add(path);
      const archivePath = options.archivePath;
      if (typeof archivePath !== 'string' || !/^openspec\/changes\/archive\/[^/]+$/.test(archivePath) || archivePath.split('/').some(part => part === '.' || part === '..')) throw new Error('Expected exact actual archive destination.');
      const destination = `${archivePath}/${path.slice(`openspec/changes/${options.change}/`.length)}`;
      const entry = (ref, file) => {
        const row = checked(repo, ['ls-tree', ref, '--', file], env);
        const match = /^(100644|100755) blob ([a-f0-9]+)\t/.exec(row);
        if (!match) throw new Error(`Missing or nonregular preserved evidence: ${file}`);
        return match[2];
      };
      const sourceBlob = entry(source, path);
      const destinationBlob = entry(tree, destination);
      if (sourceBlob !== destinationBlob) throw new Error(`Preserved evidence bytes differ: ${path} -> ${destination}`);
      proofs.push({ sourceCheckpoint: source, source: path, destination, sourceBlob, destinationBlob });
    }
    const checks = [];
    const findings = [];
    for (const [name, args] of [
      ['synchronized-specs', ['diff', '--check', source, commit, '--', 'openspec/specs']],
      ['prospective-integration', ['diff', '--check', target, tree]],
    ]) {
      const raw = git(repo, args, env);
      if (raw.error || (raw.status !== 0 && raw.status !== 2)) throw new Error(raw.error?.message || raw.stderr || raw.stdout);
      checks.push({ name, status: raw.status, stdout: raw.stdout, stderr: raw.stderr });
      let parsed = 0;
      for (const line of raw.stdout.split('\n')) {
        const match = /^(.+):(\d+): (.+)$/.exec(line);
        if (!match) continue;
        parsed++;
        // Quoted Git paths are conservatively blocking, not decoded by guesswork.
        const proof = proofs.find(item => item.destination === match[1]);
        let hint;
        const path = match[1], lineNumber = Number(match[2]), message = match[3];
        if (!proof && options.archivePath && options.change && path.startsWith(`${options.archivePath}/evidence/`)) {
          hint = { kind: 'preserved-evidence-candidate', sourcePath: `openspec/changes/${options.change}/${path.slice(options.archivePath.length + 1)}` };
        } else if (!proof && options.archivePath && options.change && path.startsWith(`${options.archivePath}/`) && path.endsWith('.md') && message === 'new blank line at EOF.') {
          const blob = git(repo, ['show', `${tree}:${path}`], env);
          if (!blob.error && blob.status === 0 && !blob.stdout.includes('\ufffd')) {
            const lines = blob.stdout.split('\n'), cleanLines = eligibleWhitespace(blob.stdout, path).split('\n');
            if (lineNumber > cleanLines.length && lines.slice(lineNumber - 1).every(line => /^\r?$/.test(line))) hint = { kind: 'completion-correctable', sourcePath: `openspec/changes/${options.change}/${path.slice(options.archivePath.length + 1)}` };
          }
        } else if (!proof && path.startsWith('openspec/specs/') && ['trailing whitespace.', 'new blank line at EOF.'].includes(message)) {
          const blob = git(repo, ['show', `${name === 'synchronized-specs' ? commit : tree}:${path}`], env);
          if (!blob.error && blob.status === 0 && !blob.stdout.includes('\ufffd')) {
            const text = blob.stdout;
            const normalized = eligibleWhitespace(text, path);
            const lines = text.split('\n'), cleanLines = normalized.split('\n');
            const corrected = message === 'trailing whitespace.'
              ? /[ \t]+$/.test((lines[lineNumber - 1] || '').replace(/\r$/, '')) &&
                (cleanLines[lineNumber - 1] || '').replace(/\r$/, '') === (lines[lineNumber - 1] || '').replace(/\r$/, '').replace(/[ \t]+$/, '')
              : lineNumber > cleanLines.length && lines.slice(lineNumber - 1).every(line => /^\r?$/.test(line));
            if (corrected) hint = { kind: 'completion-correctable' };
          }
        }
        findings.push({ check: name, path, line: lineNumber, message, disposition: proof ? 'preserved-evidence' : 'blocking', ...(proof ? { proof } : {}), ...(hint ? { hint } : {}) });
      }
      if (raw.status !== 0 && !parsed) findings.push({ check: name, path: null, message: raw.stdout, disposition: 'blocking' });
    }
    const blocked = findings.filter(item => item.disposition === 'blocking');
    return { ...result(blocked.length ? 'whitespace-failed' : 'passed', [...new Set(blocked.map(item => item.path).filter(Boolean))], blocked.length ? checks.map(item => item.stdout).join('') : null),
      whitespace: { source, target, tree, checks, findings, proofs } };
  } catch (error) { return result('setup-failed', [], error.message); }
  finally { if (quarantine) rmSync(quarantine, { recursive: true, force: true }); }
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

// Read-only check: a file that mixes LF and CR LF fails OpenSpec validation or
// archive in ways that do not name the cause. Rewriting stays byte-faithful.
const MIXED_ENDINGS_FIX = "Convert each listed file to LF line endings (this repository's .gitattributes uses eol=lf), then rerun the rehearsal.";
async function mixedEndingPaths(root, prefix, extensions) {
  const mixed = [];
  for (const path of await files(root)) {
    if (extensions.some(extension => path.endsWith(extension)) && lineEndingKind(await readFile(join(root, path), 'utf8')) === 'mixed') mixed.push(`${prefix}/${path}`);
  }
  return mixed.sort();
}
const mixedEndings = (status, paths) => result(status, paths, { reason: 'mixed-line-endings', fix: MIXED_ENDINGS_FIX });
async function mixedArtifactResult(changeRoot, change) {
  const paths = await mixedEndingPaths(changeRoot, `openspec/changes/${change}`, ['.md', '.yaml', '.yml']);
  return paths.length ? mixedEndings('archive-blocked', paths) : null;
}
async function mixedSpecResult(specRoot) {
  const paths = await mixedEndingPaths(specRoot, 'openspec/specs', ['.md']);
  return paths.length ? mixedEndings('specs-invalid', paths) : null;
}

async function specDigests(root) {
  const digests = {};
  for (const path of (await files(root)).sort()) {
    digests[`openspec/specs/${path}`] = createHash('sha256').update(await readFile(join(root, path))).digest('hex');
  }
  return digests;
}

export async function compareSynced(repo, rehearsal) {
  try {
    const expected = rehearsal?.syncedSpecs;
    if (!expected || typeof expected !== 'object' || Array.isArray(expected)
      || Object.entries(expected).some(([path, digest]) => !/^openspec\/specs\/.+/.test(path)
        || path.includes('\\') || path.split('/').some(part => !part || part === '.' || part === '..')
        || typeof digest !== 'string' || !/^[a-f0-9]{64}$/.test(digest))) {
      throw new Error('Expected syncedSpecs path-to-SHA-256 mapping.');
    }
    const actual = await specDigests(join(repo, 'openspec/specs'));
    const detail = [...new Set([...Object.keys(expected), ...Object.keys(actual)])].sort()
      .filter(path => expected[path] !== actual[path])
      .map(path => ({ path, expected: expected[path] ?? null, actual: actual[path] ?? null }));
    return detail.length ? result('archive-divergence', detail.map(item => item.path), detail) : result('passed');
  } catch (error) { return result('setup-failed', [], error.message); }
}

export async function rehearseFromRef(repo, change, rev, outDir) {
  let temp;
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(change)) throw new Error('Expected an active change identity.');
    const runtime = resolveRuntime({ root: repo });
    if (!runtime) throw new Error('A project-selected shared runtime is required.');
    const source = checked(repo, ['rev-parse', '--verify', `${rev}^{commit}`]);
    const repository = await realpath(repo);
    const output = resolve(outDir);
    // Resolve existing parents as well as the leaf, so a symlink cannot redirect
    // the approved external export back into the repository.
    let parent = output;
    const missing = [];
    while (true) {
      try { parent = await realpath(parent); break; }
      catch (error) {
        if (error.code !== 'ENOENT') throw error;
        const next = resolve(parent, '..');
        if (next === parent) throw error;
        missing.unshift(relative(next, parent));
        parent = next;
      }
    }
    const destination = resolve(parent, ...missing);
    const within = relative(repository, destination);
    if (!within || !isAbsolute(within) && within !== '..' && !within.startsWith('../')) throw new Error('Spec export must be outside the repository.');
    try {
      const entry = await lstat(output);
      if (!entry.isDirectory() || entry.isSymbolicLink() || (await readdir(output)).length) throw new Error('Spec export must be an empty directory or absent.');
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    temp = await mkdtemp(join(tmpdir(), 'osgk-archive-from-ref-'));
    // Stream the archive through a temporary file rather than bounding repository
    // history-sized evidence by a subprocess output buffer.
    const packed = join(temp, 'source.tar');
    checked(repo, ['archive', `--output=${packed}`, source, 'openspec']);
    const unpack = spawnSync('tar', ['-xf', packed, '-C', temp]);
    if (unpack.error || unpack.status !== 0) throw new Error(unpack.error?.message || unpack.stderr.toString());
    const mixedArtifacts = await mixedArtifactResult(join(temp, 'openspec/changes', change), change);
    if (mixedArtifacts) return mixedArtifacts;
    const run = runRuntime(runtime, ['archive', change, '--json', '--yes'], { cwd: temp });
    let detail;
    try { detail = JSON.parse(run.stdout); }
    catch { return result('archive-blocked', [], { stdout: run.stdout, stderr: run.stderr, error: run.error?.message }); }
    if (run.error || run.status !== 0 || !detail.archive?.path) return result('archive-blocked', [], detail);
    if (detail.archive.warnings?.length) return result('archive-warning', [], detail);
    const mixedSpecs = await mixedSpecResult(join(temp, 'openspec/specs'));
    if (mixedSpecs) return mixedSpecs;
    const validation = runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: temp });
    let report;
    try { report = JSON.parse(validation.stdout); }
    catch { return result('setup-failed', [], { stdout: validation.stdout, stderr: validation.stderr, error: validation.error?.message }); }
    if (validation.error || !Array.isArray(report.items)) return result('setup-failed', [], report);
    const invalid = report.items.filter(item => !item.valid).map(({ id, issues }) => ({ id, issues }));
    if (invalid.length || validation.status !== 0) return result('specs-invalid', invalid.map(item => `openspec/specs/${item.id}/spec.md`), { summary: report.summary, items: invalid });
    const specRoot = join(temp, 'openspec/specs');
    const syncedSpecs = await specDigests(specRoot);
    await mkdir(output, { recursive: true });
    for (const path of await files(specRoot)) {
      const file = join(output, 'openspec/specs', path);
      await mkdir(resolve(file, '..'), { recursive: true });
      await cp(join(specRoot, path), file);
    }
    return { ...result('passed'), syncedSpecs };
  } catch (error) { return result('setup-failed', [], error.message); }
  finally { if (temp) await rm(temp, { recursive: true, force: true }); }
}

export async function rehearse(repo, change, targetRef, roadmapFile = null, options = {}) {
  let temp;
  try {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(change)) throw new Error('Expected an active change identity.');
    const runtime = resolveRuntime({ root: repo });
    if (!runtime) throw new Error('A project-selected shared runtime is required.');
    const targetCommit = checked(repo, ['rev-parse', '--verify', `${targetRef}^{commit}`]);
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
    const mixedArtifacts = await mixedArtifactResult(join(openspec, 'changes', change), change);
    if (mixedArtifacts) return mixedArtifacts;
    const archive = runRuntime(runtime, ['archive', change, '--json', '--yes'], { cwd: copy });
    let detail;
    try { detail = JSON.parse(archive.stdout); }
    catch { return result('archive-blocked', [], { stdout: archive.stdout, stderr: archive.stderr, error: archive.error?.message }); }
    if (archive.error || archive.status !== 0 || !detail.archive?.path) return result('archive-blocked', [], detail);
    if (detail.archive.warnings?.length) return result('archive-warning', [], detail);
    const mixedSpecs = await mixedSpecResult(join(openspec, 'specs'));
    if (mixedSpecs) return mixedSpecs;
    const validation = runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: copy });
    let report;
    try { report = JSON.parse(validation.stdout); }
    catch { return result('setup-failed', [], { stdout: validation.stdout, stderr: validation.stderr, error: validation.error?.message }); }
    if (validation.error || !Array.isArray(report.items)) return result('setup-failed', [], { stdout: validation.stdout, stderr: validation.stderr, error: validation.error?.message });
    const invalid = report.items.filter(item => !item.valid).map(({ id, issues }) => ({ id, issues }));
    if (invalid.length || validation.status !== 0) {
      return result('specs-invalid', invalid.map(item => `openspec/specs/${item.id}/spec.md`), { summary: report.summary, items: invalid });
    }

    const syncedSpecs = await specDigests(join(copy, 'openspec/specs'));
    const objects = join(temp, 'objects');
    await mkdir(objects);
    const realObjects = checked(repo, ['rev-parse', '--git-path', 'objects']);
    const env = { ...process.env, GIT_INDEX_FILE: join(temp, 'index'), GIT_OBJECT_DIRECTORY: objects,
      GIT_ALTERNATE_OBJECT_DIRECTORIES: isAbsolute(realObjects) ? realObjects : resolve(repo, realObjects) };
    checked(repo, ['read-tree', 'HEAD'], env);
    const specRoot = join(openspec, 'specs');
    const paths = await files(specRoot);
    const corrections = [];
    if (options.normalizeSpecEof) {
      for (const path of paths.filter(path => path.endsWith('.md'))) {
        const file = join(specRoot, path);
        const original = await readFile(file);
        const text = original.toString('utf8');
        if (!Buffer.from(text).equals(original)) continue;
        const terminal = /((?:\r?\n){2,})$/.exec(text);
        if (!terminal) continue;
        const prefix = text.slice(0, terminal.index);
        // Refuse ambiguous Markdown boundaries, including code and hard breaks.
        if (/^(?: {4}|\t)|^ {0,3}(?:`{3,}|~{3,})/m.test(prefix) || /(?: {2,}|\\)$/.test(prefix)) continue;
        const newline = terminal[1].startsWith('\r\n') ? '\r\n' : '\n';
        if (terminal[1].replaceAll(newline, '') !== '') continue;
        const corrected = Buffer.from(prefix + newline);
        await writeFile(file, corrected);
        corrections.push({ path: `openspec/specs/${path}`, original: original.toString('base64'), corrected: corrected.toString('base64'), removedBytes: original.length - corrected.length });
      }
      const recheck = runRuntime(runtime, ['validate', '--specs', '--strict', '--json'], { cwd: copy });
      const report = JSON.parse(recheck.stdout);
      if (recheck.error || recheck.status !== 0 || !Array.isArray(report.items) || report.items.some(item => !item.valid)) return result('specs-invalid', [], report);
    }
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
    const archivePath = relative(copy, resolve(copy, detail.archive.path)).replaceAll('\\', '/').replace(/\/$/, '');
    if (!archivePath.startsWith('openspec/changes/archive/') || archivePath.split('/').some(part => !part || part === '.' || part === '..')) throw new Error('Unsafe archive destination.');
    const archiveRoot = join(copy, archivePath);
    const archived = await files(archiveRoot);
    if (!archived.length) throw new Error('Missing archive contents.');
    for (const path of archived) {
      const destination = `${archivePath}/${path}`;
      if (checked(repo, ['ls-files', '--stage', '--', destination], env)) throw new Error(`Archive collision: ${destination}`);
      const source = `openspec/changes/${change}/${path}`;
      const tracked = checked(repo, ['ls-tree', 'HEAD', '--', source]);
      const mode = /^(100644|100755) blob /.exec(tracked)?.[1];
      if (!mode) throw new Error(`Unsupported or untracked archive source: ${source}`);
      const hash = checked(repo, ['hash-object', '-w', `--path=${destination}`, join(archiveRoot, path)], env);
      checked(repo, ['update-index', '--add', '--cacheinfo', `${mode},${hash},${destination}`], env);
    }
    if (roadmapFile !== null) {
      const hash = checked(repo, ['hash-object', '-w', `--path=${roadmapFile}`, join(repo, roadmapFile)], env);
      checked(repo, ['update-index', '--add', '--cacheinfo', `${roadmapMode},${hash},${roadmapFile}`], env);
    }
    const tree = checked(repo, ['write-tree'], env);
    const commit = checked(repo, ['commit-tree', tree, '-p', 'HEAD', '-m', 'Temporary archive rehearsal'], env);
    const output = checkTree(repo, commit, targetRef, env, { ...options, change, archivePath });
    output.syncedSpecs = syncedSpecs;
    if (output.status === 'passed') {
      // Reapply the accepted delta to T, independently of Git's textual merge.
      const combined = join(temp, 'combined');
      await mkdir(combined);
      const packed = join(temp, 'target-specs.tar');
      checked(repo, ['archive', `--output=${packed}`, targetRef, 'openspec/specs']);
      const unpack = spawnSync('tar', ['-xf', packed, '-C', combined]);
      if (unpack.error || unpack.status !== 0) throw new Error(unpack.error?.message || unpack.stderr.toString());
      for (const entry of await readdir(join(repo, 'openspec'))) {
        if (entry !== 'changes' && entry !== 'specs') await cp(join(repo, 'openspec', entry), join(combined, 'openspec', entry), { recursive: true });
      }
      await cp(join(repo, 'openspec/changes', change), join(combined, 'openspec/changes', change), { recursive: true });
      const failedComparison = failure => ({ ...failure, specCombination: { status: failure.status, phase: 'comparison-archive' } });
      const comparison = runRuntime(runtime, ['archive', change, '--json', '--yes'], { cwd: combined });
      let comparisonArchive;
      try { comparisonArchive = JSON.parse(comparison.stdout); }
      catch { return failedComparison(result('archive-blocked', [], { stdout: comparison.stdout, stderr: comparison.stderr, error: comparison.error?.message })); }
      if (comparison.error || comparison.status !== 0 || !comparisonArchive.archive?.path) return failedComparison(result('archive-blocked', [], comparisonArchive));
      if (comparisonArchive.archive.warnings?.length) return failedComparison(result('archive-warning', [], comparisonArchive));
      const changeSpecs = join(repo, 'openspec/changes', change, 'specs');
      const touched = existsSync(changeSpecs)
        ? (await files(changeSpecs)).map(path => `openspec/specs/${path}`)
        : [];
      const comparisons = [];
      for (const path of touched) {
        const merged = git(repo, ['show', `${output.whitespace.tree}:${path}`], env);
        let expected;
        try { expected = await readFile(join(combined, path), 'utf8'); }
        catch (error) { if (error.code !== 'ENOENT') throw error; }
        if (merged.error || merged.status !== 0 && expected !== undefined) throw new Error(`Cannot read prospective spec: ${path}`);
        const digest = text => text === undefined ? null : createHash('sha256').update(eligibleWhitespace(text, path)).digest('hex');
        comparisons.push({ path, merged: digest(merged.status === 0 ? merged.stdout : undefined), expected: digest(expected) });
      }
      output.specCombination = { status: 'passed', comparisons };
      const mismatches = comparisons.filter(item => item.merged !== item.expected);
      if (mismatches.length) {
        output.status = 'spec-combination-mismatch';
        output.paths = mismatches.map(item => item.path);
        output.detail = mismatches;
        output.specCombination.status = 'spec-combination-mismatch';
      }
    }
    // Opt-in pre-archive gate: the tree the real archive would integrate is
    // checked before any archive effect. No commit is created and nothing is
    // given a ref: the checked tree is a private temporary repository whose
    // HEAD is the real T commit, with the merged tree in its index and files.
    if (options.runIntegrationCheck && output.status === 'passed') {
      const treeId = output.whitespace.tree;
      const storeEnv = { GIT_OBJECT_DIRECTORY: env.GIT_OBJECT_DIRECTORY, GIT_ALTERNATE_OBJECT_DIRECTORIES: env.GIT_ALTERNATE_OBJECT_DIRECTORIES };
      const declarationAt = ref => {
        const row = git(repo, ['rev-parse', '--verify', '--quiet', `${ref}:.osgk/integration-check.yaml`], env);
        return row.status === 0 ? row.stdout.trim() : null;
      };
      const targetDeclaration = declarationAt(targetCommit);
      const branchDeclaration = declarationAt('HEAD');
      const runs = [];
      const attempt = async from => {
        const record = await runCheck({ root: repo, ref: targetCommit, tree: treeId, declarationFrom: from, storeEnv });
        runs.push({ declarationFrom: record.declarationFrom ?? from, declarationDigest: record.declarationDigest, status: record.status, record });
      };
      await attempt(targetCommit);
      if (branchDeclaration !== targetDeclaration) await attempt('HEAD');
      const decided = runs.map(run => run.status).filter(status => status !== 'none-declared');
      const status = decided.length === 0 ? 'none-declared'
        : decided.every(entry => entry === 'pass') ? 'pass' : decided.find(entry => entry !== 'pass');
      const listed = git(repo, ['ls-tree', '-r', '-z', '--full-tree', treeId], env);
      if (listed.error || listed.status !== 0) throw new Error('Cannot list the checked tree');
      const checkedTree = listed.stdout.split('\0').filter(Boolean).map(row => {
        const tab = row.indexOf('\t');
        const [mode, , blob] = row.slice(0, tab).split(' ');
        return { path: row.slice(tab + 1), mode, blob };
      });
      output.integrationCheck = { status, treeId, targetCommit, change, runs, checkedTree };
      if (status !== 'pass' && status !== 'none-declared') {
        output.status = 'integration-check-failed';
        output.paths = [];
        output.detail = { integrationCheck: output.integrationCheck };
      }
    }
    if (options.normalizeSpecEof) {
      output.corrections = corrections;
      output.originalWhitespace = corrections.map(item => ({ path: item.path, original: item.original, removedBytes: item.removedBytes }));
    }
    return output;
  } catch (error) {
    return result('setup-failed', [], error.message);
  } finally {
    if (temp) await rm(temp, { recursive: true, force: true });
  }
}

const help = `Usage: node .openspec-kit/bin/openspec-archive-rehearsal.mjs --change <id> --target-ref <T> [--roadmap-file roadmaps/<collection>/roadmap.md] [--run-integration-check] [--json]
Rehearse the pinned archive in a temporary copy; validate the specs strictly, then check
full prospective integration whitespace and merging with T. A second quarantined
archive onto T specs proves the merged touched specs combine with the accepted delta.
With --run-integration-check the result's integrationCheck also carries change and
checkedTree (path, mode, blob of the checked tree) so a later run can decide whether
to reuse a pass (./osgk integration-check run --ref <commit> --practice <json>).
Comparison archive failures retain their status and include specCombination.phase.
--change <id> --compare-synced <rehearsal-json-path> instead compares current spec
bytes with saved syncedSpecs digests, without writing files or requiring T.
--change <id> --source-ref <rev> --write-specs <dir> instead rehearses committed
openspec/ content and writes uncorrected synchronized openspec/specs/** under an
empty or absent external directory. It does not read working-tree openspec content
or change repository files, index or refs. These modes cannot use --target-ref.
--preserved-evidence <source-path> is repeatable: the caller must qualify immutable
captured output under the selected change/evidence directory. Exact trusted HEAD
bytes must match the actual archive destination; invalid claims fail closed.
Passed means policy permits continuation, not that raw Git was clean. Findings
and byte proofs remain visible in both ordinary and JSON output.
--roadmap-file includes only that prepared working file in the temporary merge tree.
It must be regular and tracked at HEAD, or at T if absent at HEAD, without
symlink file or parents. A nonregular HEAD entry is rejected. The option
neither authorizes its edit nor includes other dirty files. Without it, only the
complete HEAD/spec/archive tree is rehearsed.
Blocking findings may carry advisory hints: preserved-evidence-candidate includes
sourcePath for the caller to qualify with --preserved-evidence;
completion-correctable identifies supported spec formatting for Completion to
correct in its own output; it also covers surplus terminal blank lines in the
completing change's Markdown outside evidence/, with sourcePath. Hints change no status or disposition and qualify
or edit nothing.

--normalize-spec-eof optionally removes only unambiguous surplus terminal blank
lines from disposable synchronized Markdown specs; real files remain unchanged.
--run-integration-check is opt-in and runs only after every other practice check
passes. It checks the merged tree on top of the real T commit: the temporary
worktree's HEAD stays T while its index and files hold the merged tree, so no
commit is created and nothing gets a ref. The declared check runs there, first
from T's declaration and then, when different, the change branch's.
Output adds integrationCheck: {status, treeId, targetCommit, runs}; a non-passing
check makes the status integration-check-failed with paths [] and the runs in
detail. Nothing is written to the real repository; the worktree and its
metadata are removed before the helper returns.
The real repository is unchanged; temporary files are removed. No result JSON file is written.
Statuses: passed, archive-blocked, archive-warning, specs-invalid, whitespace-failed,
merge-conflict, archive-divergence, spec-combination-mismatch, integration-check-failed,
setup-failed.
Merge conflicts include resolution: [{path, class}] (whitespace, generated or judgment)
and mechanical, true only when every conflict is mechanically classed. Classification writes nothing.
Exit codes: 0 for passed; 1 for every failure. --json prints {status, paths, detail}.
`;
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (args.includes('--help')) process.stdout.write(help);
  else {
    let change, targetRef, roadmapFile = null, json = false, invalid = false;
    const preservedEvidence = [];
    let normalizeSpecEof = false, runIntegrationCheck = false, comparePath, sourceRef, writeSpecs;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--change') change = args[++i];
      else if (args[i] === '--target-ref') targetRef = args[++i];
      else if (args[i] === '--roadmap-file') {
        if (roadmapFile !== null || !args[i + 1] || args[i + 1].startsWith('--')) invalid = true;
        else roadmapFile = args[++i];
      }
      else if (args[i] === '--source-ref' || args[i] === '--write-specs') {
        const key = args[i];
        if (!args[i + 1] || args[i + 1].startsWith('--') || (key === '--source-ref' ? sourceRef : writeSpecs)) invalid = true;
        else if (key === '--source-ref') sourceRef = args[++i];
        else writeSpecs = args[++i];
      }
      else if (args[i] === '--compare-synced') {
        if (comparePath || !args[i + 1] || args[i + 1].startsWith('--')) invalid = true;
        else comparePath = args[++i];
      }
      else if (args[i] === '--normalize-spec-eof') normalizeSpecEof = true;
      else if (args[i] === '--run-integration-check') runIntegrationCheck = true;
      else if (args[i] === '--preserved-evidence') {
        if (!args[i + 1] || args[i + 1].startsWith('--')) invalid = true;
        else preservedEvidence.push(args[++i]);
      }
      else if (args[i] === '--json') json = true;
      else invalid = true;
    }
    let output;
    if (invalid || !change || ((comparePath || sourceRef || writeSpecs)
      ? targetRef || roadmapFile || normalizeSpecEof || runIntegrationCheck || preservedEvidence.length || (comparePath ? sourceRef || writeSpecs : !sourceRef || !writeSpecs)
      : !targetRef)) output = result('setup-failed', [], help);
    else if (comparePath) {
      try { output = await compareSynced(process.cwd(), JSON.parse(await readFile(comparePath, 'utf8'))); }
      catch (error) { output = result('setup-failed', [], error.message); }
    } else if (sourceRef) output = await rehearseFromRef(process.cwd(), change, sourceRef, writeSpecs);
    else output = await rehearse(process.cwd(), change, targetRef, roadmapFile, { preservedEvidence, normalizeSpecEof, runIntegrationCheck });
    process.stdout.write(json || output.status !== 'passed' || output.whitespace?.findings.length ? `${JSON.stringify(output, null, 2)}\n` : output.integrationCheck ? `Archive rehearsal passed. Pre-integration check: ${output.integrationCheck.status}.\n` : 'Archive rehearsal passed.\n');
    process.exitCode = output.status === 'passed' ? 0 : 1;
  }
}
