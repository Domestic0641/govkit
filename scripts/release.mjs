#!/usr/bin/env node
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { buildReleaseBundle } from './osgk-release-bundle.mjs';
import { REPOSITORY } from '../.openspec-kit/bin/osgk-updater.mjs';

function execute(args) {
  const result = spawnSync('gh', args, { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) throw Object.assign(new Error('release-command-failed'), { code: 'release-command-failed', args: args.slice(0, 3), status: result.status });
  return result.stdout;
}

export function publishCandidate(candidate, { gh = execute } = {}) {
  const asset = resolve(candidate.output);
  gh(['release', 'create', candidate.tag, asset, '--repo', REPOSITORY, '--draft', '--verify-tag', '--title', candidate.tag, '--notes', `OSGK ${candidate.tag}`]);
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
  const tag = args.find((value) => /^v\d+\.\d+\.\d+$/u.test(value));
  const outputIndex = args.indexOf('--output');
  const output = outputIndex >= 0 ? args[outputIndex + 1] : 'dist/osgk-release.tar.gz';
  if (!tag) throw Object.assign(new Error('usage: osgk-release vMAJOR.MINOR.PATCH [--output PATH] [--publish --yes]'), { code: 'release-tag-required' });
  const { bundleSha256, manifestSha256, compatibilityCount, manifest } = await buildReleaseBundle(process.cwd(), resolve(output), { tag });
  const candidate = { status: 'candidate-built', repository: REPOSITORY, tag, sourceCommit: manifest.release.sourceCommit, output: resolve(output), bundleSha256, manifestSha256, compatibilityCount, published: false };
  if (!args.includes('--publish')) return candidate;
  if (!args.includes('--yes')) throw Object.assign(new Error('publication-confirmation-required'), { code: 'publication-confirmation-required' });
  return publishCandidate(candidate);
}

const invoked = process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (invoked) main().then((result) => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`)).catch((error) => { process.stderr.write(`${error.code ?? error.message}\n`); process.exitCode = 1; });
