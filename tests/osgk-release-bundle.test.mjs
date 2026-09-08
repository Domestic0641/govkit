import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { compatibilityManifest, currentReleaseManifest, SUPPORTED_PRETAG_SOURCES, SUPPORTED_TAGS, supportedCompatibilityCatalog, validatePiReleaseBinding } from '../scripts/osgk-release-bundle.mjs';
import { calculateReleaseSuggestions, ensureRemoteSource, publicationConfirmed, publishCandidate, selectSuggestedTag, suggestReleaseTags } from '../scripts/release.mjs';
import { splitManagedBlock } from '../.openspec-kit/bin/osgk-updater.mjs';

test('finite predecessor catalog covers every promised identity reproducibly', () => {
  const first = supportedCompatibilityCatalog(process.cwd());
  const second = supportedCompatibilityCatalog(process.cwd());
  assert.equal(first.tagged.length, SUPPORTED_TAGS.length);
  assert.deepEqual(first, second);
  const sources = new Set(first.manifests.map(({ sourceCommit }) => sourceCommit));
  for (const source of SUPPORTED_PRETAG_SOURCES) assert.ok(sources.has(source));
  assert.equal(first.manifests.length, sources.size);
  for (const item of first.manifests) {
    assert.ok(item.managedFiles.length > 0);
    assert.ok(item.managedFiles.every(({ path }) => path.startsWith('.openspec-kit/') || path.startsWith('.agents/skills/osgk-')));
  }
});

test('historical manifest uses current bytes, modes, block, and no ancestry metadata', () => {
  const value = compatibilityManifest(process.cwd(), SUPPORTED_PRETAG_SOURCES[0]);
  assert.equal(value.sourceCommit, SUPPORTED_PRETAG_SOURCES[0]);
  assert.match(value.agentsBlock.sha256, /^[0-9a-f]{64}$/);
  assert.ok(value.managedFiles.every(({ type, sha256 }) => type === 'regular-file' && /^[0-9a-f]{64}$/.test(sha256)));
  assert.equal('checkpoint' in value, false);
});

test('current manifest hashes the canonical marked block inside the archived template', async () => {
  const manifest = await currentReleaseManifest(process.cwd(), { tag: 'v1.9.10' });
  const block = manifest.managedFiles.find(({ path }) => path === manifest.agentsBlock.source);
  assert.ok(block);
  assert.notEqual(manifest.agentsBlock.sha256, block.sha256, 'the template file includes a trailing newline outside the managed block');
  const committedTemplate = execFileSync('git', ['show', `HEAD:${manifest.agentsBlock.source}`]);
  assert.equal(block.sha256, createHash('sha256').update(committedTemplate).digest('hex'));
  const canonical = splitManagedBlock(committedTemplate.toString('utf8')).block;
  assert.equal(manifest.agentsBlock.sha256, createHash('sha256').update(canonical).digest('hex'));
});

test('release publication uses one platform-neutral immutable GitHub sequence', () => {
  const calls = [];
  const gh = (args) => {
    calls.push(args);
    if (args[0] === 'api') return '';
    if (args[1] === 'view' && calls.filter((call) => call[1] === 'view').length === 1) return JSON.stringify({ tagName: 'v2.0.0', isDraft: true, isPrerelease: false, isImmutable: false, assets: [{ name: 'osgk-release.tar.gz' }], targetCommitish: 'a'.repeat(40) });
    if (args[1] === 'view') return JSON.stringify({ tagName: 'v2.0.0', isDraft: false, isPrerelease: false, isImmutable: true, targetCommitish: 'a'.repeat(40) });
    return '{}';
  };
  const result = publishCandidate({ output: 'osgk-release.tar.gz', tag: 'v2.0.0', sourceCommit: 'a'.repeat(40), bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64) }, { gh });
  assert.equal(result.immutable, true);
  assert.deepEqual(calls.map((args) => args.slice(0, 2).join(' ')), ['api repos/Domestic0641/openspec-governance-kit/commits/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'release create', 'release view', 'release edit', 'release view', 'release verify', 'release verify-asset']);
  assert.deepEqual(calls[1].slice(0, 10), ['release', 'create', 'v2.0.0', calls[1][3], '--repo', 'Domestic0641/openspec-governance-kit', '--draft', '--target', 'a'.repeat(40), '--title']);
  assert.equal(publicationConfirmed('v2.0.0', 'yes'), true);
  assert.equal(publicationConfirmed('v2.0.0', 'YES'), true);
  assert.equal(publicationConfirmed('v2.0.0', ''), false);
  assert.equal(publicationConfirmed('v2.0.0', 'publish v2.0.0'), false);
});

test('publication stops before creating a release when its source commit is not pushed', () => {
  const candidate = { sourceCommit: 'd'.repeat(40) };
  assert.throws(() => ensureRemoteSource(candidate, { gh: () => { throw new Error('HTTP 422'); } }), (error) => error.code === 'release-source-not-pushed' && error.sourceCommit === candidate.sourceCommit);
  const calls = [];
  assert.throws(() => publishCandidate({ ...candidate, output: 'osgk-release.tar.gz', tag: 'v2.0.0' }, { gh: (args) => { calls.push(args); throw new Error('not found'); } }), /release-source-not-pushed/u);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'api');
});

test('release command suggests patch minor and major tags from the latest canonical tag', () => {
  assert.deepEqual(calculateReleaseSuggestions('v1.9.7'), {
    patch: 'v1.9.8',
    minor: 'v1.10.0',
    major: 'v2.0.0',
  });
  assert.deepEqual(suggestReleaseTags({ git: () => [
    `${'a'.repeat(40)}\trefs/tags/v1.9.7`,
    `${'b'.repeat(40)}\trefs/tags/v2.0.0-beta.1`,
    `${'c'.repeat(40)}\trefs/tags/v1.10.0`,
    '',
  ].join('\n') }), {
    status: 'release-tag-suggestions',
    repository: 'Domestic0641/openspec-governance-kit',
    base: 'v1.10.0',
    suggestions: { patch: 'v1.10.1', minor: 'v1.11.0', major: 'v2.0.0' },
    published: false,
  });
  assert.throws(() => calculateReleaseSuggestions('latest'), /canonical-release-tag-invalid/u);
  assert.throws(() => suggestReleaseTags({ git: () => '' }), /canonical-release-tag-missing/u);
  assert.equal(selectSuggestedTag({ patch: 'v1.9.8', minor: 'v1.10.0', major: 'v2.0.0' }, 'patch'), 'v1.9.8');
  assert.equal(selectSuggestedTag({ patch: 'v1.9.8', minor: 'v1.10.0', major: 'v2.0.0' }, 'minor'), 'v1.10.0');
  assert.equal(selectSuggestedTag({ patch: 'v1.9.8', minor: 'v1.10.0', major: 'v2.0.0' }, 'major'), 'v2.0.0');
  assert.throws(() => selectSuggestedTag({}, 'other'), /invalid-release-type/u);
});

test('current release builder enforces Pi surface identity only when that surface changed', () => {
  assert.equal(validatePiReleaseBinding(process.cwd(), { predecessor: 'HEAD', candidateTag: 'v2.0.0' }).changed, false);
  assert.equal(validatePiReleaseBinding(process.cwd(), { predecessor: 'v1.10.0', candidateTag: 'v1.10.1' }).changed, true);
  assert.throws(() => validatePiReleaseBinding(process.cwd(), { predecessor: 'v1.10.0', candidateTag: 'v2.0.0' }), /pi-release-binding-mismatch/u);
});

test('Linux and Windows launchers forward to the same Node entry points', () => {
  assert.match(readFileSync('osgk', 'utf8'), /\.openspec-kit\/bin\/osgk-updater\.mjs/);
  assert.match(readFileSync('osgk.cmd', 'utf8'), /\.openspec-kit\\bin\\osgk-updater\.mjs/);
  assert.match(readFileSync('osgk-release', 'utf8'), /scripts\/release\.mjs/);
  assert.match(readFileSync('osgk-release.cmd', 'utf8'), /scripts\\release\.mjs/);
});
