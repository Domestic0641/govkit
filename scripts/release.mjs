#!/usr/bin/env node
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { REPOSITORY } from '../.openspec-kit/bin/osgk-updater.mjs';

function execute(args) {
  const result = spawnSync('gh', args, { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Object.assign(new Error('release-command-failed'), { code: 'release-command-failed', args: args.slice(0, 3), status: result.status, stderr: result.stderr?.trim(), stdout: result.stdout?.trim() });
  return result.stdout;
}

function executeGit(args) {
  const result = spawnSync('git', args, { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Object.assign(new Error('release-version-inspection-failed'), { code: 'release-version-inspection-failed', status: result.status, stderr: result.stderr?.trim(), stdout: result.stdout?.trim() });
  return result.stdout;
}

export function calculateReleaseSuggestions(base) {
  const match = /^v(\d+)\.(\d+)\.(\d+)$/u.exec(base ?? '');
  if (!match) throw Object.assign(new Error('canonical-release-tag-invalid'), { code: 'canonical-release-tag-invalid' });
  const major = Number(match[1]);
  const minor = Number(match[2]);
  const patch = Number(match[3]);
  return {
    patch: `v${major}.${minor}.${patch + 1}`,
    minor: `v${major}.${minor + 1}.0`,
    major: `v${major + 1}.0.0`,
  };
}

export function suggestReleaseTags({ git = executeGit } = {}) {
  const remote = `https://github.com/${REPOSITORY}.git`;
  const output = git(['ls-remote', '--tags', remote]);
  const refs = new Map(output.split(/\r?\n/u).map((line) => line.trim().split(/\s+/u)).filter(([, ref]) => ref).map(([object, ref]) => [ref, object]));
  const tags = [...refs.entries()]
    .filter(([ref]) => /^refs\/tags\/v\d+\.\d+\.\d+$/u.test(ref))
    .map(([ref, object]) => ({ tag: ref.replace('refs/tags/', ''), commit: refs.get(`${ref}^{}`) ?? object }));
  if (!tags.length) throw Object.assign(new Error('canonical-release-tag-missing'), { code: 'canonical-release-tag-missing' });
  tags.sort((left, right) => {
    const a = left.tag.slice(1).split('.').map(Number);
    const b = right.tag.slice(1).split('.').map(Number);
    return b[0] - a[0] || b[1] - a[1] || b[2] - a[2];
  });
  const predecessor = tags[0];
  if (!/^[0-9a-f]{40}$/u.test(predecessor.commit)) throw Object.assign(new Error('canonical-release-commit-invalid'), { code: 'canonical-release-commit-invalid' });
  return { status: 'release-tag-suggestions', repository: REPOSITORY, base: predecessor.tag, predecessor, suggestions: calculateReleaseSuggestions(predecessor.tag), published: false };
}

export function selectSuggestedTag(suggestions, releaseType) {
  if (!['patch', 'minor', 'major'].includes(releaseType) || !suggestions?.[releaseType]) {
    throw Object.assign(new Error('invalid-release-type'), { code: 'invalid-release-type' });
  }
  return suggestions[releaseType];
}

export function prepareCanonicalSource(root, { gh = execute, git = executeGit, remoteUrl = `https://github.com/${REPOSITORY}.git` } = {}) {
  const branch = gh(['api', `repos/${REPOSITORY}`, '--jq', '.default_branch']).trim();
  git(['-C', root, 'fetch', '--no-tags', remoteUrl, `+refs/heads/${branch}`]);
  const sourceCommit = git(['-C', root, 'rev-parse', 'FETCH_HEAD^{commit}']).trim();
  try {
    git(['-C', root, 'fetch', '--no-tags', remoteUrl, 'refs/tags/v*:refs/tags/v*']);
  } catch (cause) {
    throw Object.assign(new Error('release-tag-conflict'), { code: 'release-tag-conflict', stderr: cause.stderr, cause });
  }
  return { sourceCommit };
}

export async function buildCandidate(root, output, tag, selection, { spawn = spawnSync } = {}) {
  const result = spawn(process.execPath, [join(root, 'scripts/osgk-release-bundle.mjs'), tag, selection.predecessor.tag, selection.predecessor.commit, resolve(output)], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (result.error || result.status !== 0) throw Object.assign(new Error('release-command-failed'), { code: 'release-command-failed', status: result.status, stderr: result.stderr?.trim(), stdout: result.stdout?.trim(), cause: result.error });
  try {
    const value = JSON.parse(result.stdout);
    if (value.output !== resolve(output) || !/^[0-9a-f]{64}$/u.test(value.bundleSha256) || !/^[0-9a-f]{64}$/u.test(value.manifestSha256) || !Number.isInteger(value.compatibilityCount) || value.compatibilityCount < 0) throw new Error('invalid builder output');
    return { output: value.output, bundleSha256: value.bundleSha256, manifestSha256: value.manifestSha256, compatibilityCount: value.compatibilityCount };
  } catch (cause) {
    throw Object.assign(new Error('release-candidate-output-invalid'), { code: 'release-candidate-output-invalid', cause });
  }
}

async function buildCanonicalCandidate(root, output, tag, selection, sourceCommit, { git = executeGit, spawn = spawnSync } = {}) {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-release-source-'));
  const worktree = join(directory, 'source');
  let originalError;
  try {
    git(['-C', root, 'worktree', 'add', '--detach', worktree, sourceCommit]);
    const built = await buildCandidate(worktree, output, tag, selection, { spawn });
    return { status: 'candidate-built', repository: REPOSITORY, tag, sourceCommit, output: resolve(output), ...built, published: false };
  } catch (error) {
    originalError = error;
    throw error;
  } finally {
    try {
      // Even a failed add can have registered a partial worktree.
      const registered = git(['-C', root, 'worktree', 'list', '--porcelain']);
      if (registered.split(/\r?\n/u).includes(`worktree ${worktree.replaceAll('\\', '/')}`)) git(['-C', root, 'worktree', 'remove', '--force', worktree]);
      git(['-C', root, 'worktree', 'prune']);
      rmSync(directory, { recursive: true, force: true });
    } catch (cause) {
      const cleanup = Object.assign(new Error('release-source-cleanup-failed'), { code: 'release-source-cleanup-failed', path: worktree, cause });
      if (originalError) originalError.cleanup = cleanup;
      else throw cleanup;
    }
  }
}

export async function terminalReleaseType() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await reader.question('Release type [patch/minor/major] (minor): ')).trim().toLowerCase() || 'minor';
  } finally {
    reader.close();
  }
}

export async function terminalPublicationConfirmation(tag) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await reader.question(`Publish ${tag}? Type yes (Enter keeps it local): `)).trim();
  } finally {
    reader.close();
  }
}

export function publicationConfirmed(tag, response) {
  return typeof tag === 'string' && response?.trim().toLowerCase() === 'yes';
}

export function ensureRemoteSource(candidate, { gh = execute } = {}) {
  try {
    gh(['api', `repos/${REPOSITORY}/commits/${candidate.sourceCommit}`, '--silent']);
  } catch (cause) {
    throw Object.assign(new Error('release-source-not-pushed'), { code: 'release-source-not-pushed', sourceCommit: candidate.sourceCommit, cause });
  }
}

export async function verifyPublished(candidate, { gh = execute, sleep = (ms) => new Promise((done) => setTimeout(done, ms)), attempts = 6, delayMs = 5000 } = {}) {
  const commands = [
    ['release', 'verify', candidate.tag, '--repo', REPOSITORY, '--format', 'json'],
    ['release', 'verify-asset', candidate.tag, resolve(candidate.output), '--repo', REPOSITORY, '--format', 'json'],
  ];
  const result = { repository: REPOSITORY, tag: candidate.tag, sourceCommit: candidate.sourceCommit, bundleSha256: candidate.bundleSha256, manifestSha256: candidate.manifestSha256, immutable: true };
  for (const command of commands) {
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        gh(command);
        break;
      } catch (error) {
        if (![error.stderr, error.stdout].some((value) => /no attestations? (?:found )?for/iu.test(value ?? ''))) throw error;
        if (attempt === attempts) return { status: 'published-verification-unresolved', ...result, verify: commands.map((args) => ['gh', ...args]) };
        await sleep(delayMs);
      }
    }
  }
  return { status: 'published', ...result };
}

export async function publishCandidate(candidate, { gh = execute, sourceVerified = false, ...verification } = {}) {
  if (!sourceVerified) ensureRemoteSource(candidate, { gh });
  const asset = resolve(candidate.output);
  gh(['release', 'create', candidate.tag, asset, '--repo', REPOSITORY, '--draft', '--target', candidate.sourceCommit, '--title', candidate.tag, '--notes', `OSGK ${candidate.tag}`]);
  const draft = JSON.parse(gh(['release', 'view', candidate.tag, '--repo', REPOSITORY, '--json', 'tagName,isDraft,isPrerelease,isImmutable,assets,targetCommitish']));
  if (!draft.isDraft || draft.isPrerelease || draft.tagName !== candidate.tag || !draft.assets?.some(({ name }) => name === 'osgk-release.tar.gz')) throw Object.assign(new Error('draft-release-mismatch'), { code: 'draft-release-mismatch' });
  gh(['release', 'edit', candidate.tag, '--repo', REPOSITORY, '--draft=false', '--latest']);
  const published = JSON.parse(gh(['release', 'view', candidate.tag, '--repo', REPOSITORY, '--json', 'tagName,isDraft,isPrerelease,isImmutable,targetCommitish']));
  if (published.isDraft || published.isPrerelease || published.isImmutable !== true || published.tagName !== candidate.tag) throw Object.assign(new Error('published-release-not-immutable'), { code: 'published-release-not-immutable' });
  return verifyPublished(candidate, { gh, ...verification });
}

export async function main(args = process.argv.slice(2), { root = process.cwd(), gh = execute, git = executeGit, spawn = spawnSync, remoteUrl } = {}) {
  let tag = args.find((value) => /^v\d+\.\d+\.\d+$/u.test(value));
  const tagWasSuggested = !tag;
  const releaseTypes = ['patch', 'minor', 'major'].filter((value) => args.includes(`--${value}`));
  const outputIndex = args.indexOf('--output');
  const output = outputIndex >= 0 ? args[outputIndex + 1] : 'dist/osgk-release.tar.gz';
  if (releaseTypes.length > 1 || (tag && releaseTypes.length)) throw Object.assign(new Error('ambiguous-release-selection'), { code: 'ambiguous-release-selection' });
  const sourceIndex = args.indexOf('--source');
  const approvedSource = sourceIndex >= 0 ? args[sourceIndex + 1] : undefined;
  if (args.includes('--publish') && args.includes('--yes') && !/^[0-9a-f]{40}$/iu.test(approvedSource ?? '')) throw Object.assign(new Error('release-source-required'), { code: 'release-source-required' });
  const { sourceCommit } = prepareCanonicalSource(root, { gh, git, remoteUrl });
  if (args.includes('--publish') && args.includes('--yes') && approvedSource.toLowerCase() !== sourceCommit) throw Object.assign(new Error('release-source-changed'), { code: 'release-source-changed', approvedSource, sourceCommit });
  const selection = suggestReleaseTags({ git });
  if (!tag) {
    process.stdout.write(`Version choices\ncanonical ${selection.base}\npatch ${selection.suggestions.patch}\nminor ${selection.suggestions.minor}\nmajor ${selection.suggestions.major}\n`);
    const releaseType = releaseTypes[0] ?? await terminalReleaseType();
    if (!releaseType) throw Object.assign(new Error('release-type-required'), { code: 'release-type-required' });
    tag = selectSuggestedTag(selection.suggestions, releaseType);
    process.stdout.write(`Selected ${releaseType}: ${tag}\n`);
  }
  const candidate = await buildCanonicalCandidate(root, output, tag, selection, sourceCommit, { git, spawn });
  let sourceVerified = false;
  if (!args.includes('--publish')) {
    if (!tagWasSuggested || !process.stdin.isTTY || !process.stdout.isTTY) return candidate;
    ensureRemoteSource(candidate, { gh });
    sourceVerified = true;
    process.stdout.write(`Candidate ready\ntag ${candidate.tag}\nsource ${candidate.sourceCommit}\nbundle SHA-256 ${candidate.bundleSha256}\nmanifest SHA-256 ${candidate.manifestSha256}\n`);
    if (!publicationConfirmed(candidate.tag, await terminalPublicationConfirmation(candidate.tag))) return candidate;
  } else if (!args.includes('--yes')) {
    throw Object.assign(new Error('publication-confirmation-required'), { code: 'publication-confirmation-required' });
  }
  return publishCandidate(candidate, { gh, sourceVerified });
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().then((result) => {
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  if (result.status === 'published-verification-unresolved') process.exitCode = 2;
}).catch((error) => {
  if (error.code === 'release-source-not-pushed') process.stderr.write(`release-source-not-pushed: push commit ${error.sourceCommit} to ${REPOSITORY}, then retry\n`);
  else process.stderr.write(`${error.code ?? error.message}${error.stderr ? `: ${error.stderr}` : ''}${error.code === 'release-source-changed' ? `: approved ${error.approvedSource}, fetched ${error.sourceCommit}` : ''}${error.path ? `: ${error.path}` : ''}\n`);
  if (error.cleanup) process.stderr.write(`${error.cleanup.code}: ${error.cleanup.path}\n`);
  process.exitCode = 1;
});
