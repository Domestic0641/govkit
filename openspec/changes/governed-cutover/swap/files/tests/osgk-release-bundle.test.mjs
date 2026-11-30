import './support/git-isolation.mjs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import test from 'node:test';
import { fileTempDir } from './support/temp-dir.mjs';
import { tarOwnershipArguments, buildReleaseBundle, payloadFiles, payloadPaths } from '../scripts/osgk-release-bundle.mjs';
import { buildCandidate, main, prepareCanonicalSource, calculateReleaseSuggestions, ensureRemoteSource, publicationConfirmed, publishCandidate, verifyPublished, selectSuggestedTag, suggestReleaseTags } from '../scripts/release.mjs';


// A disposable committed candidate snapshot, not dirty HEAD or an immutable release claim. No network or publication is involved.
const candidateRoot = fileTempDir('osgk-bundled-release-');
// Share the source's objects read-only instead of cloning; new commits land in the candidate's own store.
execFileSync('git', ['init', '-q', candidateRoot], {stdio:'pipe'});
const sourceObjects = join(execFileSync('git', ['rev-parse', '--path-format=absolute', '--git-common-dir'], {encoding:'utf8'}).trim(), 'objects');
mkdirSync(join(candidateRoot, '.git/objects/info'), {recursive:true});
writeFileSync(join(candidateRoot, '.git/objects/info/alternates'), `${sourceObjects}\n`);
execFileSync('git', ['-C', candidateRoot, 'fetch', '-q', '--no-tags', process.cwd(), 'HEAD', 'refs/tags/*:refs/tags/*'], {stdio:'pipe'});
execFileSync('git', ['-C', candidateRoot, 'checkout', '-q', '--detach', 'FETCH_HEAD'], {stdio:'pipe'});
const commitCandidate = () => { execFileSync('git',['-C',candidateRoot,'add','.']); execFileSync('git',['-C',candidateRoot,'-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','--allow-empty','-q','-m','Disposable bundled candidate']); };
for (const path of ['.openspec-kit', 'scripts/osgk-release-bundle.mjs']) cpSync(path, join(candidateRoot, path), {recursive:true});
commitCandidate();


test('release publication uses one platform-neutral immutable GitHub sequence', async () => {
  const calls = [];
  const gh = (args) => {
    calls.push(args);
    if (args[0] === 'api') return '';
    if (args[1] === 'view' && calls.filter((call) => call[1] === 'view').length === 1) return JSON.stringify({ tagName: 'v2.0.0', isDraft: true, isPrerelease: false, isImmutable: false, assets: [{ name: 'osgk-release.tar.gz' }], targetCommitish: 'a'.repeat(40) });
    if (args[1] === 'view') return JSON.stringify({ tagName: 'v2.0.0', isDraft: false, isPrerelease: false, isImmutable: true, targetCommitish: 'a'.repeat(40) });
    return '{}';
  };
  const result = await publishCandidate({ output: 'osgk-release.tar.gz', tag: 'v2.0.0', sourceCommit: 'a'.repeat(40), bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64) }, { gh });
  assert.equal(result.immutable, true);
  assert.deepEqual(calls.map((args) => args.slice(0, 2).join(' ')), ['api repos/Domestic0641/openspec-governance-kit/commits/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'release create', 'release view', 'release edit', 'release view', 'release verify', 'release verify-asset']);
  assert.deepEqual(calls[1].slice(0, 10), ['release', 'create', 'v2.0.0', calls[1][3], '--repo', 'Domestic0641/openspec-governance-kit', '--draft', '--target', 'a'.repeat(40), '--title']);
  assert.equal(publicationConfirmed('v2.0.0', 'yes'), true);
  assert.equal(publicationConfirmed('v2.0.0', 'YES'), true);
  assert.equal(publicationConfirmed('v2.0.0', ''), false);
  assert.equal(publicationConfirmed('v2.0.0', 'publish v2.0.0'), false);
});



test('v1.13.0-shaped delayed attestation retries only the unfinished verification', async () => {
  const calls = [];
  const waits = [];
  let assetAttempts = 0;
  const candidate = { tag: 'v1.13.0', output: 'osgk-release.tar.gz', sourceCommit: 'a'.repeat(40), bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64) };
  const result = await verifyPublished(candidate, {
    gh: (args) => {
      calls.push(args[1]);
      if (args[1] === 'verify-asset' && ++assetAttempts === 1) throw Object.assign(new Error('release-command-failed'), { stdout: 'no attestations for tag v1.13.0' });
    },
    sleep: async (ms) => waits.push(ms),
  });
  assert.equal(result.status, 'published');
  assert.deepEqual(calls, ['verify', 'verify-asset', 'verify-asset']);
  assert.deepEqual(waits, [5000]);
});



test('exhausted attestation verification returns commands without repeating publication', async () => {
  const calls = [];
  const waits = [];
  const candidate = { tag: 'v1.13.0', output: 'osgk-release.tar.gz', sourceCommit: 'a'.repeat(40), bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64) };
  const result = await publishCandidate(candidate, {
    gh: (args) => {
      calls.push(args);
      if (args[1] === 'view') return JSON.stringify({ tagName: candidate.tag, isDraft: calls.filter((call) => call[1] === 'view').length === 1, isPrerelease: false, isImmutable: true, assets: [{ name: 'osgk-release.tar.gz' }] });
      if (args[1] === 'verify') throw Object.assign(new Error('release-command-failed'), { stderr: 'no attestation found for tag v1.13.0' });
      return '';
    },
    sleep: async (ms) => waits.push(ms),
  });
  assert.equal(result.status, 'published-verification-unresolved');
  assert.equal(result.immutable, true);
  assert.equal(result.sourceCommit, candidate.sourceCommit);
  assert.equal(result.bundleSha256, candidate.bundleSha256);
  assert.equal(result.manifestSha256, candidate.manifestSha256);
  assert.deepEqual(result.verify, [
    ['gh', 'release', 'verify', candidate.tag, '--repo', 'Domestic0641/openspec-governance-kit', '--format', 'json'],
    ['gh', 'release', 'verify-asset', candidate.tag, join(process.cwd(), candidate.output), '--repo', 'Domestic0641/openspec-governance-kit', '--format', 'json'],
  ]);
  const firstVerification = calls.findIndex((args) => args[1] === 'verify');
  assert.deepEqual(calls.slice(firstVerification).map((args) => args[1]), Array(6).fill('verify'));
  assert.deepEqual(waits, Array(5).fill(5000));
});



test('non-attestation verification errors are rethrown on the first call', async () => {
  const error = Object.assign(new Error('release-command-failed'), { stderr: 'HTTP 401' });
  let calls = 0;
  await assert.rejects(verifyPublished({ tag: 'v1.13.0', output: 'bundle' }, {
    gh: () => { calls++; throw error; },
    sleep: async () => assert.fail('must not wait'),
  }), (actual) => actual === error);
  assert.equal(calls, 1);
});



test('publication stops before creating a release when its source commit is not pushed', async () => {
  const candidate = { sourceCommit: 'd'.repeat(40) };
  assert.throws(() => ensureRemoteSource(candidate, { gh: () => { throw new Error('HTTP 422'); } }), (error) => error.code === 'release-source-not-pushed' && error.sourceCommit === candidate.sourceCommit);
  const calls = [];
  await assert.rejects(() => publishCandidate({ ...candidate, output: 'osgk-release.tar.gz', tag: 'v2.0.0' }, { gh: (args) => { calls.push(args); throw new Error('not found'); } }), /release-source-not-pushed/u);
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
  const output = join(process.cwd(), 'candidate.tar.gz');
  const spawn = (command, args, options) => { calls.push({ command, args, options }); return { status: 0, stdout: JSON.stringify({ output, bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64), compatibilityCount: 1 }) }; };
  await buildCandidate('/repo', output, selectSuggestedTag(selection.suggestions, 'patch'), selection, { spawn });
  await buildCandidate('/repo', output, 'v1.10.2', selection, { spawn });
  for (const call of calls) {
    assert.equal(call.command, process.execPath);
    assert.deepEqual(call.args.slice(1), ['v1.10.2', 'v1.10.1', 'a'.repeat(40), output]);
    assert.equal(call.options.cwd, '/repo');
  }
});



test('canonical source uses its own builder and preserves a dirty caller on success and failure', async () => {
  const directory = mkdtempSync(join(tmpdir(), 'osgk-source-test-'));
  const root = join(directory, 'caller');
  const remoteUrl = join(directory, 'remote.git');
  mkdirSync(root);
  const git = (args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const local = (...args) => git(['-C', root, ...args]).trim();
  const snapshot = () => ['branch --show-current', 'rev-parse HEAD', 'status --porcelain', 'worktree list --porcelain', 'show-ref --tags'].map((command) => local(...command.split(' ')));
  const ghCalls = [];
  const gh = (args) => { ghCalls.push(args); assert.equal(args[0], 'api'); return 'main\n'; };
  try {
    local('init', '-q', '--initial-branch=main');
    mkdirSync(join(root, 'scripts'));
    writeFileSync(join(root, 'tracked'), 'canonical');
    writeFileSync(join(root, 'scripts/osgk-release-bundle.mjs'), `import { writeFileSync } from 'node:fs';
const output = process.argv[5];
writeFileSync(output, 'canonical builder');
console.log(JSON.stringify({output, bundleSha256: 'b'.repeat(64), manifestSha256: 'c'.repeat(64), compatibilityCount: 1}));
`);
    local('add', '.'); local('commit', '-qm', 'canonical');
    const sourceCommit = local('rev-parse', 'HEAD');
    local('tag', 'v1.0.0');
    git(['init', '-q', '--bare', '--initial-branch=main', remoteUrl]);
    local('push', '-q', remoteUrl, 'HEAD:refs/heads/main', 'refs/tags/v1.0.0');
    local('checkout', '-qb', 'topic');
    writeFileSync(join(root, 'scripts/osgk-release-bundle.mjs'), 'throw new Error("wrong builder");');
    local('add', '.'); local('commit', '-qm', 'topic');
    writeFileSync(join(root, 'tracked'), 'dirty');
    writeFileSync(join(root, 'untracked'), 'leave alone');
    const before = snapshot();
    const selectionGit = (args) => args[0] === 'ls-remote' ? git(['ls-remote', '--tags', remoteUrl]) : git(args);
    const options = { root, gh, git: selectionGit, remoteUrl };
    const output = join(directory, 'candidate.tar.gz');
    const candidate = await main(['v1.0.1', '--output', output], options);
    assert.equal(candidate.sourceCommit, sourceCommit);
    assert.equal(readFileSync(output, 'utf8'), 'canonical builder');
    assert.deepEqual(snapshot(), before);
    await assert.rejects(main(['v1.0.1', '--output', output], { ...options, spawn: () => ({ status: 1, stderr: 'forced build failure' }) }), (error) => error.code === 'release-command-failed');
    assert.deepEqual(snapshot(), before);
    await assert.rejects(main(['v1.0.1', '--output', output], { ...options, spawn: () => ({ status: 0, stdout: '{}' }) }), (error) => error.code === 'release-candidate-output-invalid');
    assert.deepEqual(snapshot(), before);
    if (process.platform !== 'win32') {
      // Git registers the resolved path, so cleanup must not depend on how the temp root is spelled.
      mkdirSync(join(directory, 'real-tmp'));
      symlinkSync(join(directory, 'real-tmp'), join(directory, 'linked-tmp'));
      const savedTmp = process.env.TMPDIR;
      process.env.TMPDIR = join(directory, 'linked-tmp');
      try {
        await main(['v1.0.1', '--output', output], options);
        assert.deepEqual(snapshot(), before);
        await assert.rejects(main(['v1.0.1', '--output', output], { ...options, spawn: () => ({ status: 1, stderr: 'forced build failure' }) }), (error) => error.code === 'release-command-failed');
        assert.deepEqual(snapshot(), before);
      } finally {
        if (savedTmp === undefined) delete process.env.TMPDIR; else process.env.TMPDIR = savedTmp;
      }
    }
    const callsBefore = ghCalls.length;
    await assert.rejects(main(['--publish', '--yes'], options), (error) => error.code === 'release-source-required');
    assert.equal(ghCalls.length, callsBefore, 'missing source stops before fetching or GitHub inspection');
    await assert.rejects(main(['v1.0.1', '--publish', '--yes', '--source', 'f'.repeat(40)], { ...options, spawn: () => assert.fail('must not build') }), (error) => error.code === 'release-source-changed' && error.sourceCommit === sourceCommit && error.approvedSource === 'f'.repeat(40));
    assert.deepEqual(snapshot(), before);
    local('tag', '-f', 'v1.0.0');
    const conflictBefore = snapshot();
    assert.throws(() => prepareCanonicalSource(root, { gh, git, remoteUrl }), (error) => error.code === 'release-tag-conflict' && /would clobber existing tag/u.test(error.stderr));
    assert.deepEqual(snapshot(), conflictBefore);
    assert.ok(ghCalls.every((args) => args[0] === 'api'), 'no GitHub publication call');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});



test('release ownership flags follow the tar implementation, not the host platform', () => {
  assert.deepEqual(tarOwnershipArguments('tar (GNU tar) 1.35\n'), ['--owner=0', '--group=0', '--numeric-owner']);
  assert.deepEqual(tarOwnershipArguments('bsdtar 3.8.9 - libarchive 3.8.9\n'), ['--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'root']);
  for (const version of ['', 'BusyBox tar', 'unknown tar 1.0']) {
    assert.throws(() => tarOwnershipArguments(version), { code: 'tar-implementation-unsupported' });
  }
});



const tarUsable = (() => { try { execFileSync('tar', ['--version'], { stdio: 'ignore' }); return true; } catch { return false; } })();
const predecessor = () => { const tag = execFileSync('git', ['-C', candidateRoot, 'tag', '--list', 'v1.*', '--sort=-v:refname'], { encoding: 'utf8' }).split('\n').filter(Boolean)[0]; return { predecessorTag: tag, predecessorCommit: execFileSync('git', ['-C', candidateRoot, 'rev-parse', `${tag}^{commit}`], { encoding: 'utf8' }).trim() }; };

test('the payload is the install manifest: every line is a kit path and the bundler lists exactly the manifest', () => {
  const lines = payloadPaths(process.cwd());
  assert.ok(lines.length > 10 && lines.includes('framework.md') && lines.includes('install-manifest.txt'));
  assert.deepEqual(lines, readFileSync('.openspec-kit/install-manifest.txt', 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')));
  const files = payloadFiles(candidateRoot, 'HEAD').map(({ path }) => path);
  assert.ok(files.includes('.openspec-kit/bin/osgk.mjs') && files.includes('.openspec-kit/pi/session-store.js'));
  for (const path of files) assert.ok(!/^\.openspec-kit\/(bin\/check-[^/]+|trace\/|reference\/|docs\/|vendor\/)/u.test(path), `${path} is a maintenance path`);
  assert.ok(!files.some((path) => !path.startsWith('.openspec-kit/')), 'every payload file is under the kit folder');
});

test('a manifest line that names nothing at the commit stops the build', () => {
  const root = mkdtempSync(join(tmpdir(), 'osgk-payload-'));
  try {
    execFileSync('git', ['init', '-q', root]);
    mkdirSync(join(root, '.openspec-kit'));
    writeFileSync(join(root, '.openspec-kit/install-manifest.txt'), 'framework.md\nmissing/\n');
    writeFileSync(join(root, '.openspec-kit/framework.md'), 'x\n');
    execFileSync('git', ['-C', root, 'add', '.']);
    execFileSync('git', ['-C', root, '-c', 'user.name=F', '-c', 'user.email=f@example.invalid', 'commit', '-q', '-m', 'x']);
    assert.throws(() => payloadFiles(root, 'HEAD'), (error) => error.code === 'payload-entry-missing' && error.path === 'missing/');
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('release bundle holds exactly the committed payload with its hashes, and repeat builds are identical', { skip: tarUsable ? false : 'no usable tar on this host' }, async () => {
  const output = join(tmpdir(), `osgk-recommendation-build-${process.pid}.tar.gz`);
  const secondOutput = `${output}.second.tar.gz`;
  const readFlags = process.platform === 'win32' && execFileSync('tar', ['--version'], { encoding: 'utf8' }).includes('GNU tar') ? ['--force-local'] : [];
  try {
    await buildReleaseBundle(candidateRoot, output, { tag: 'v2.0.0', ...predecessor() });
    await buildReleaseBundle(candidateRoot, secondOutput, { tag: 'v2.0.0', ...predecessor() });
    assert.deepEqual(readFileSync(output), readFileSync(secondOutput), 'repeat builds produce identical gzip bytes');
    const archive = gunzipSync(readFileSync(output));
    let entries = 0;
    for (let offset = 0; offset < archive.length && archive[offset] !== 0;) {
      const header = archive.subarray(offset, offset + 512);
      const octal = (start, end) => parseInt(header.subarray(start, end).toString('ascii').replace(/\0/g, '').trim(), 8);
      assert.equal(octal(108, 116), 0, 'uid');
      assert.equal(octal(116, 124), 0, 'gid');
      assert.equal(octal(136, 148), 0, 'epoch mtime');
      assert.equal(header.subarray(257, 262).toString('ascii'), 'ustar');
      offset += 512 + Math.ceil(octal(124, 136) / 512) * 512;
      entries++;
    }
    const written = JSON.parse(execFileSync('tar', [...readFlags, '-xzOf', output, 'release-manifest.json'], { encoding: 'utf8' }));
    const expected = payloadFiles(candidateRoot, 'HEAD').map(({ path }) => path);
    assert.deepEqual(written.files.map(({ path }) => path), expected);
    assert.equal(entries, expected.length + 1, 'the payload files and release-manifest.json, nothing else');
    assert.equal(written.schema, 'osgk-kit-bundle/v1');
    assert.equal(written.release.tag, 'v2.0.0');
    const sample = '.openspec-kit/framework.md';
    const bytes = execFileSync('tar', [...readFlags, '-xzOf', output, sample]);
    assert.equal(written.files.find(({ path }) => path === sample).sha256, createHash('sha256').update(bytes).digest('hex'));
    assert.deepEqual(bytes, readFileSync(join(candidateRoot, sample)));
  } finally {
    rmSync(output, { force: true });
    rmSync(secondOutput, { force: true });
  }
});

test('release builder rejects a dirty kit folder and invalid predecessor identities before writing a bundle', async () => {
  const good = predecessor();
  const older = execFileSync('git', ['-C', candidateRoot, 'tag', '--list', 'v1.*', '--sort=v:refname'], { encoding: 'utf8' }).split('\n').filter(Boolean)[0];
  const olderCommit = execFileSync('git', ['-C', candidateRoot, 'rev-parse', `${older}^{commit}`], { encoding: 'utf8' }).trim();
  const cases = [
    [{}, 'release-predecessor-required'],
    [{ predecessorTag: 'latest', predecessorCommit: good.predecessorCommit }, 'release-predecessor-invalid'],
    [{ predecessorTag: 'v9.9.9', predecessorCommit: 'f'.repeat(40) }, 'release-predecessor-unresolved'],
    [{ predecessorTag: good.predecessorTag, predecessorCommit: olderCommit }, 'release-predecessor-mismatch'],
  ];
  for (const [predecessorArgs, code] of cases) {
    const output = join(tmpdir(), `osgk-${code}-${process.pid}.tar.gz`);
    await assert.rejects(buildReleaseBundle(candidateRoot, output, { tag: 'v2.0.1', ...predecessorArgs }), (error) => error.code === code);
    assert.equal(existsSync(output), false);
  }
  writeFileSync(join(candidateRoot, '.openspec-kit/framework.md'), 'edited\n');
  try {
    const output = join(tmpdir(), `osgk-dirty-${process.pid}.tar.gz`);
    await assert.rejects(buildReleaseBundle(candidateRoot, output, { tag: 'v2.0.1', ...good }), (error) => error.code === 'release-source-dirty');
    assert.equal(existsSync(output), false);
  } finally { execFileSync('git', ['-C', candidateRoot, 'checkout', '--', '.openspec-kit/framework.md']); }
});

test('the root launchers forward to the kit and the release driver', () => {
  assert.match(readFileSync('osgk', 'utf8'), /\.openspec-kit\/bin\/osgk\.mjs/);
  assert.match(readFileSync('osgk-release', 'utf8'), /scripts\/release\.mjs/);
  assert.equal(existsSync('osgk.cmd'), false, 'Windows launchers are out of scope after the cutover');
  assert.equal(existsSync('osgk-release.cmd'), false);
});
