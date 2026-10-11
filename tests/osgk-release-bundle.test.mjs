import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { buildReleaseBundle, compatibilityManifest, currentReleaseManifest, preparePiReleaseRecommendation, SUPPORTED_COMPATIBILITY_TAGS, SUPPORTED_PRETAG_SOURCES, supportedCompatibilityCatalog, validatePiReleaseBinding } from '../scripts/osgk-release-bundle.mjs';
import { buildCandidate, calculateReleaseSuggestions, ensureRemoteSource, publicationConfirmed, publishCandidate, selectSuggestedTag, suggestReleaseTags } from '../scripts/release.mjs';
import { runTarAttempt, splitManagedBlock } from '../.openspec-kit/bin/osgk-updater.mjs';

test('finite predecessor catalog covers every promised identity reproducibly', () => {
  assert.deepEqual(SUPPORTED_COMPATIBILITY_TAGS, [
    'v0.3.0', 'v0.4.0', 'v0.5.0', 'v1.0.0', 'v1.0.1', 'v1.1.0', 'v1.2.0', 'v1.3.0', 'v1.4.0',
    'v1.5.0', 'v1.5.1', 'v1.5.2', 'v1.5.3', 'v1.5.4', 'v1.6.0', 'v1.6.1', 'v1.6.2', 'v1.7.0',
    'v1.8.0', 'v1.8.1', 'v1.8.2', 'v1.9.0', 'v1.9.1', 'v1.9.2', 'v1.9.3', 'v1.9.4', 'v1.9.5', 'v1.9.6', 'v1.9.7',
  ]);
  assert.deepEqual(SUPPORTED_PRETAG_SOURCES, [
    'a893484a8bb4a88b427b722dde9ab64fd0b5aa12',
    '92e7de84c4ecc36d3c4f617346e5fbc816edc1e8',
    'ea1847e349ae540bc2b724ea8c759840e93134f6',
  ]);
  const first = supportedCompatibilityCatalog(process.cwd());
  const second = supportedCompatibilityCatalog(process.cwd());
  assert.equal(first.tagged.length, SUPPORTED_COMPATIBILITY_TAGS.length);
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
    `${'d'.repeat(40)}\trefs/tags/v1.10.0^{}`,
    '',
  ].join('\n') }), {
    status: 'release-tag-suggestions',
    repository: 'Domestic0641/openspec-governance-kit',
    base: 'v1.10.0',
    predecessor: { tag: 'v1.10.0', commit: 'd'.repeat(40) },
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

test('prompted and explicit candidates propagate the canonical predecessor identity', async () => {
  const selection = {
    predecessor: { tag: 'v1.10.1', commit: 'a'.repeat(40) },
    suggestions: { patch: 'v1.10.2' },
  };
  const calls = [];
  const build = async (...args) => { calls.push(args); return {}; };
  await buildCandidate('/repo', 'candidate.tar.gz', selectSuggestedTag(selection.suggestions, 'patch'), selection, { build });
  await buildCandidate('/repo', 'candidate.tar.gz', 'v1.10.2', selection, { build });
  assert.deepEqual(calls.map(([, , options]) => options), [
    { tag: 'v1.10.2', predecessorTag: 'v1.10.1', predecessorCommit: 'a'.repeat(40) },
    { tag: 'v1.10.2', predecessorTag: 'v1.10.1', predecessorCommit: 'a'.repeat(40) },
  ]);
  assert.equal(SUPPORTED_COMPATIBILITY_TAGS.includes(selection.predecessor.tag), false);
});

test('release builder enforces Pi surface identity only when that surface changed', () => {
  const v1101 = execFileSync('git', ['rev-parse', 'v1.10.1^{commit}'], { encoding: 'utf8' }).trim();
  const v1100 = execFileSync('git', ['rev-parse', 'v1.10.0^{commit}'], { encoding: 'utf8' }).trim();
  assert.equal(validatePiReleaseBinding(process.cwd(), { predecessorTag: 'v1.10.1', predecessorCommit: v1101, candidateTag: 'v1.10.2', sourceCommit: v1101 }).changed, false);
  assert.equal(validatePiReleaseBinding(process.cwd(), { predecessorTag: 'v1.10.0', predecessorCommit: v1100, candidateTag: 'v1.10.1', sourceCommit: v1101 }).changed, true);
  assert.equal(validatePiReleaseBinding(process.cwd(), { predecessorTag: 'v1.10.0', predecessorCommit: v1100, candidateTag: 'v2.0.0', sourceCommit: v1101 }).recommendedInstallSpec, 'git:github.com/Domestic0641/openspec-governance-kit@v2.0.0');
});

test('release builder separates the compatibility generation from the candidate release', () => {
  const root = mkdtempSync(join(tmpdir(), 'osgk-pi-binding-'));
  const source = 'git:github.com/Domestic0641/openspec-governance-kit';
  const git = (args) => execFileSync('git', ['-C', root, ...args], {
    encoding: 'utf8',
    env: {
      PATH: process.env.PATH,
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_CONFIG_GLOBAL: process.platform === 'win32' ? 'NUL' : '/dev/null',
      GIT_AUTHOR_NAME: 'OSGK Test', GIT_AUTHOR_EMAIL: 'osgk@example.invalid',
      GIT_COMMITTER_NAME: 'OSGK Test', GIT_COMMITTER_EMAIL: 'osgk@example.invalid',
    },
  }).trim();
  const write = (path, content) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), content); };
  const protocol = (tag, installSpec) => JSON.stringify({ schema: 'osgk-pi-isolated-review-protocol/v2', contractRevision: 'osgk-isolated-review-v2', plugin: { source, tag, installSpec } });
  const extension = (tag, note = '') => `const PLUGIN_TAG = "${tag}";\n${note}`;
  const commit = (message) => { git(['add', '.']); git(['commit', '-q', '-m', message]); return git(['rev-parse', 'HEAD']); };
  try {
    git(['init', '-q']);
    write('package.json', '{}\n');
    write('.openspec-kit/pi/package/extensions/index.ts', extension('v1.12.0'));
    write('.openspec-kit/config/pi-isolated-review-protocol.json', protocol('v1.12.0', `${source}@v1.12.0`));
    const predecessor = commit('predecessor');
    git(['tag', 'v1.12.0']);

    write('.openspec-kit/pi/package/extensions/index.ts', extension('v1.12.0', '// candidate change\n'));
    write('.openspec-kit/config/pi-isolated-review-protocol.json', protocol('v1.12.0', `${source}@v1.13.0`));
    const retainedGeneration = commit('candidate retains generation');
    assert.equal(validatePiReleaseBinding(root, { predecessorTag: 'v1.12.0', predecessorCommit: predecessor, candidateTag: 'v1.13.0', sourceCommit: retainedGeneration }).changed, true);

    write('.openspec-kit/config/pi-isolated-review-protocol.json', protocol('v1.12.0', `${source}@v1.12.0`));
    const staleRecommendation = commit('stale recommendation');
    const prepared = validatePiReleaseBinding(root, { predecessorTag: 'v1.12.0', predecessorCommit: predecessor, candidateTag: 'v1.13.0', sourceCommit: staleRecommendation });
    assert.equal(prepared.changed, true);
    assert.equal(prepared.recommendedInstallSpec, `${source}@v1.13.0`);

    write('.openspec-kit/pi/package/extensions/index.ts', extension('v1.11.0'));
    write('.openspec-kit/config/pi-isolated-review-protocol.json', protocol('v1.12.0', `${source}@v1.13.0`));
    const generationDisagreement = commit('compatibility generation disagreement');
    assert.throws(() => validatePiReleaseBinding(root, { predecessorTag: 'v1.12.0', predecessorCommit: predecessor, candidateTag: 'v1.13.0', sourceCommit: generationDisagreement }), (error) => error.code === 'pi-release-binding-mismatch');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('release builder prepares the candidate recommendation in the staged bundle', async () => {
  const source = 'git:github.com/Domestic0641/openspec-governance-kit';
  const protocolPath = '.openspec-kit/config/pi-isolated-review-protocol.json';
  const writeProtocol = (dir, installSpec) => {
    mkdirSync(dirname(join(dir, protocolPath)), { recursive: true });
    writeFileSync(join(dir, protocolPath), `${JSON.stringify({ schema: 'osgk-pi-isolated-review-protocol/v2', contractRevision: 'osgk-isolated-review-v2', plugin: { source, tag: 'v1.12.0', installSpec } }, null, 2)}\n`);
  };
  const changedStaging = mkdtempSync(join(tmpdir(), 'osgk-pi-prepare-'));
  const unchangedStaging = mkdtempSync(join(tmpdir(), 'osgk-pi-prepare-'));
  try {
    writeProtocol(changedStaging, `${source}@v1.12.0`);
    const changed = { managedFiles: [{ path: protocolPath, source: protocolPath, type: 'regular-file', sha256: 'stale', executable: false }] };
    await preparePiReleaseRecommendation(changed, changedStaging, { changed: true, recommendedInstallSpec: `${source}@v1.13.0` });
    const preparedBytes = readFileSync(join(changedStaging, protocolPath));
    assert.equal(JSON.parse(preparedBytes.toString('utf8')).plugin.installSpec, `${source}@v1.13.0`);
    assert.equal(changed.managedFiles[0].sha256, createHash('sha256').update(preparedBytes).digest('hex'));

    writeProtocol(unchangedStaging, `${source}@v1.12.0`);
    const unchanged = { managedFiles: [{ path: protocolPath, source: protocolPath, type: 'regular-file', sha256: createHash('sha256').update(readFileSync(join(unchangedStaging, protocolPath))).digest('hex'), executable: false }] };
    const before = JSON.stringify(unchanged);
    assert.equal(await preparePiReleaseRecommendation(unchanged, unchangedStaging, { changed: false }), unchanged);
    assert.equal(JSON.stringify(unchanged), before);
    assert.equal(JSON.parse(readFileSync(join(unchangedStaging, protocolPath), 'utf8')).plugin.installSpec, `${source}@v1.12.0`);
  } finally {
    rmSync(changedStaging, { recursive: true, force: true });
    rmSync(unchangedStaging, { recursive: true, force: true });
  }
});

const tarUsable = (() => { try { execFileSync('tar', ['--version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

test('release builder prepares the candidate recommendation in a built bundle', { skip: tarUsable ? false : 'no usable tar on this host; the undeclared prerequisite is tracked by make-windows-launcher-diagnostics-accurate' }, async () => {
  const output = join(tmpdir(), `osgk-recommendation-build-${process.pid}.tar.gz`);
  const protocolPath = '.openspec-kit/config/pi-isolated-review-protocol.json';
  const predecessorCommit = execFileSync('git', ['rev-parse', 'v1.12.0^{commit}'], { encoding: 'utf8' }).trim();
  try {
    await buildReleaseBundle(process.cwd(), output, { tag: 'v1.13.0', predecessorTag: 'v1.12.0', predecessorCommit });
    const protocolBytes = Buffer.from(runTarAttempt(['-xzOf', output, protocolPath], 'bundle-test-extraction-failed').stdout, 'utf8');
    const protocol = JSON.parse(protocolBytes.toString('utf8'));
    assert.equal(protocol.plugin.installSpec, `${protocol.plugin.source}@v1.13.0`);
    const written = JSON.parse(runTarAttempt(['-xzOf', output, 'release-manifest.json'], 'bundle-test-extraction-failed').stdout);
    const entry = written.managedFiles.find(({ source }) => source === protocolPath);
    assert.equal(entry.sha256, createHash('sha256').update(protocolBytes).digest('hex'));
  } finally {
    rmSync(output, { force: true });
  }
});

test('release builder rejects invalid predecessor identities before writing a bundle', async () => {
  const v1100 = execFileSync('git', ['rev-parse', 'v1.10.0^{commit}'], { encoding: 'utf8' }).trim();
  const v1101 = execFileSync('git', ['rev-parse', 'v1.10.1^{commit}'], { encoding: 'utf8' }).trim();
  const cases = [
    [{}, 'pi-predecessor-required'],
    [{ predecessorTag: 'latest', predecessorCommit: v1101 }, 'pi-predecessor-invalid'],
    [{ predecessorTag: 'v9.9.9', predecessorCommit: 'f'.repeat(40) }, 'pi-predecessor-unresolved'],
    [{ predecessorTag: 'v1.10.1', predecessorCommit: v1100 }, 'pi-predecessor-mismatch'],
  ];
  for (const [predecessor, code] of cases) {
    const output = join(tmpdir(), `osgk-${code}-${process.pid}.tar.gz`);
    await assert.rejects(buildReleaseBundle(process.cwd(), output, { tag: 'v1.10.2', ...predecessor }), (error) => error.code === code);
    assert.equal(existsSync(output), false);
  }
});

test('Linux and Windows launchers forward to the same Node entry points', () => {
  assert.match(readFileSync('osgk', 'utf8'), /\.openspec-kit\/bin\/osgk\.mjs/);
  assert.match(readFileSync('osgk.cmd', 'utf8'), /\.openspec-kit\\bin\\osgk\.mjs/);
  assert.match(readFileSync('osgk-release', 'utf8'), /scripts\/release\.mjs/);
  assert.match(readFileSync('osgk-release.cmd', 'utf8'), /scripts\\release\.mjs/);
});
