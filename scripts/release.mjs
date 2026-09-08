#!/usr/bin/env node
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import { buildReleaseBundle } from './osgk-release-bundle.mjs';
import { REPOSITORY } from '../.openspec-kit/bin/osgk-updater.mjs';

function execute(args) {
  const result = spawnSync('gh', args, { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Object.assign(new Error('release-command-failed'), { code: 'release-command-failed', args: args.slice(0, 3), status: result.status, stderr: result.stderr?.trim() });
  return result.stdout;
}

function executeGit(args) {
  const result = spawnSync('git', args, { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Object.assign(new Error('release-version-inspection-failed'), { code: 'release-version-inspection-failed', status: result.status });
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

export async function buildCandidate(root, output, tag, selection, { build = buildReleaseBundle } = {}) {
  return build(root, resolve(output), {
    tag,
    predecessorTag: selection.predecessor.tag,
    predecessorCommit: selection.predecessor.commit,
  });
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

export function publishCandidate(candidate, { gh = execute, sourceVerified = false } = {}) {
  if (!sourceVerified) ensureRemoteSource(candidate, { gh });
  const asset = resolve(candidate.output);
  gh(['release', 'create', candidate.tag, asset, '--repo', REPOSITORY, '--draft', '--target', candidate.sourceCommit, '--title', candidate.tag, '--notes', `OSGK ${candidate.tag}`]);
  const draft = JSON.parse(gh(['release', 'view', candidate.tag, '--repo', REPOSITORY, '--json', 'tagName,isDraft,isPrerelease,isImmutable,assets,targetCommitish']));
  if (!draft.isDraft || draft.isPrerelease || draft.tagName !== candidate.tag || !draft.assets?.some(({ name }) => name === 'osgk-release.tar.gz')) throw Object.assign(new Error('draft-release-mismatch'), { code: 'draft-release-mismatch' });
  gh(['release', 'edit', candidate.tag, '--repo', REPOSITORY, '--draft=false', '--latest']);
  const published = JSON.parse(gh(['release', 'view', candidate.tag, '--repo', REPOSITORY, '--json', 'tagName,isDraft,isPrerelease,isImmutable,targetCommitish']));
  if (published.isDraft || published.isPrerelease || published.isImmutable !== true || published.tagName !== candidate.tag) throw Object.assign(new Error('published-release-not-immutable'), { code: 'published-release-not-immutable' });
  gh(['release', 'verify', candidate.tag, '--repo', REPOSITORY, '--format', 'json']);
  gh(['release', 'verify-asset', candidate.tag, asset, '--repo', REPOSITORY, '--format', 'json']);
  return { status: 'published', repository: REPOSITORY, tag: candidate.tag, sourceCommit: candidate.sourceCommit, bundleSha256: candidate.bundleSha256, manifestSha256: candidate.manifestSha256, immutable: true };
}

async function main() {
  const args = process.argv.slice(2);
  let tag = args.find((value) => /^v\d+\.\d+\.\d+$/u.test(value));
  const tagWasSuggested = !tag;
  const releaseTypes = ['patch', 'minor', 'major'].filter((value) => args.includes(`--${value}`));
  const outputIndex = args.indexOf('--output');
  const output = outputIndex >= 0 ? args[outputIndex + 1] : 'dist/osgk-release.tar.gz';
  if (releaseTypes.length > 1 || (tag && releaseTypes.length)) throw Object.assign(new Error('ambiguous-release-selection'), { code: 'ambiguous-release-selection' });
  const selection = suggestReleaseTags();
  if (!tag) {
    process.stdout.write(`Version choices\ncanonical ${selection.base}\npatch ${selection.suggestions.patch}\nminor ${selection.suggestions.minor}\nmajor ${selection.suggestions.major}\n`);
    const releaseType = releaseTypes[0] ?? await terminalReleaseType();
    if (!releaseType) throw Object.assign(new Error('release-type-required'), { code: 'release-type-required' });
    tag = selectSuggestedTag(selection.suggestions, releaseType);
    process.stdout.write(`Selected ${releaseType}: ${tag}\n`);
  }
  const { bundleSha256, manifestSha256, compatibilityCount, manifest } = await buildCandidate(process.cwd(), output, tag, selection);
  const candidate = { status: 'candidate-built', repository: REPOSITORY, tag, sourceCommit: manifest.release.sourceCommit, output: resolve(output), bundleSha256, manifestSha256, compatibilityCount, published: false };
  let sourceVerified = false;
  if (!args.includes('--publish')) {
    if (!tagWasSuggested || !process.stdin.isTTY || !process.stdout.isTTY) return candidate;
    ensureRemoteSource(candidate);
    sourceVerified = true;
    process.stdout.write(`Candidate ready\ntag ${candidate.tag}\nsource ${candidate.sourceCommit}\nbundle SHA-256 ${candidate.bundleSha256}\nmanifest SHA-256 ${candidate.manifestSha256}\n`);
    if (!publicationConfirmed(candidate.tag, await terminalPublicationConfirmation(candidate.tag))) return candidate;
  } else if (!args.includes('--yes')) {
    throw Object.assign(new Error('publication-confirmation-required'), { code: 'publication-confirmation-required' });
  }
  return publishCandidate(candidate, { sourceVerified });
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => {
  if (error.code === 'release-source-not-pushed') process.stderr.write(`release-source-not-pushed: push commit ${error.sourceCommit} to ${REPOSITORY}, then retry\n`);
  else process.stderr.write(`${error.code ?? error.message}${error.stderr ? `: ${error.stderr}` : ''}\n`);
  process.exitCode = 1;
});
