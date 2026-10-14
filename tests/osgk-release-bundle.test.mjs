import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import test, {after} from 'node:test';
import { tarOwnershipArguments, buildReleaseBundle, compatibilityManifest, currentReleaseManifest, validateBundledPiAsset, SUPPORTED_COMPATIBILITY_TAGS, SUPPORTED_PRETAG_SOURCES, supportedCompatibilityCatalog, validatePiReleaseBinding } from '../scripts/osgk-release-bundle.mjs';
import { buildCandidate, calculateReleaseSuggestions, ensureRemoteSource, publicationConfirmed, publishCandidate, selectSuggestedTag, suggestReleaseTags } from '../scripts/release.mjs';
import { splitManagedBlock } from '../.openspec-kit/bin/osgk-updater.mjs';

// Existing release fixtures inspect a committed candidate snapshot, not dirty
// HEAD or an immutable release claim. No network or publication is involved.
const candidateRoot = mkdtempSync(join(tmpdir(), 'osgk-bundled-release-'));
execFileSync('git', ['clone', '--local', '--no-hardlinks', process.cwd(), candidateRoot], {stdio:'pipe'});
for (const path of ['.openspec-kit', '.pi/extensions', 'package.json', 'scripts/osgk-release-bundle.mjs']) {
  cpSync(path, join(candidateRoot,path), {recursive:true});
}
execFileSync('git',['-C',candidateRoot,'add','.']);
execFileSync('git',['-C',candidateRoot,'-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','--allow-empty','-q','-m','Disposable bundled candidate']);
const candidateCommit=execFileSync('git',['-C',candidateRoot,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
after(()=>rmSync(candidateRoot,{recursive:true,force:true}));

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
  const manifest = await currentReleaseManifest(candidateRoot, { tag: 'v1.9.10', sourceCommit:candidateCommit });
  assert.equal(manifest.compatibilityContract.openSpec, '1.14.1');
  assert.equal(manifest.compatibilityContract.integrationRevision, 'openspec-1.14.1/codex-custom-v1');
  const block = manifest.managedFiles.find(({ path }) => path === manifest.agentsBlock.source);
  assert.ok(block);
  assert.notEqual(manifest.agentsBlock.sha256, block.sha256, 'the template file includes a trailing newline outside the managed block');
  const committedTemplate = execFileSync('git', ['-C',candidateRoot,'show', `${candidateCommit}:${manifest.agentsBlock.source}`]);
  assert.equal(block.sha256, createHash('sha256').update(committedTemplate).digest('hex'));
  const canonical = splitManagedBlock(committedTemplate.toString('utf8')).block;
  assert.equal(manifest.agentsBlock.sha256, createHash('sha256').update(canonical).digest('hex'));
  for (const match of canonical.matchAll(/\]\((\.agents\/skills\/[^)]+)\)/gu)) {
    assert.ok(existsSync(join(candidateRoot, match[1])), 'verbatim block skill link resolves from consumer root: '+match[1]);
  }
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

test('release binding needs one coherent bundled source, not a package recommendation', () => {
  const predecessorCommit=execFileSync('git',['rev-parse','v1.12.0^{commit}'],{encoding:'utf8'}).trim();
  const binding=validatePiReleaseBinding(candidateRoot,{predecessorTag:'v1.12.0',predecessorCommit,candidateTag:'v2.0.0',sourceCommit:candidateCommit});
  assert.equal(binding.changed,true);assert.equal(binding.entry,'.pi/extensions/osgk.ts');
  assert.equal('recommendedInstallSpec' in binding,false);
  assert.throws(()=>validatePiReleaseBinding(candidateRoot,{candidateTag:'v2.0.0',sourceCommit:candidateCommit}),/pi-predecessor-required/u);
});

test('bundled staged asset binds exact entry, implementation, protocol and guard bytes', async () => {
  const manifest=await currentReleaseManifest(candidateRoot,{tag:'v2.0.0',sourceCommit:candidateCommit});
  const before=JSON.stringify(manifest);
  assert.equal(await validateBundledPiAsset(manifest,candidateRoot),manifest);
  assert.equal(JSON.stringify(manifest),before,'there is no staged recommendation rewrite');
    const helper='.openspec-kit/lib/pi-version.mjs';
    await assert.rejects(()=>validateBundledPiAsset({...manifest,managedFiles:manifest.managedFiles.filter(e=>e.path!==helper)},candidateRoot),/release-source-entry-invalid/u);
  const entry=manifest.managedFiles.find(e=>e.path==='.pi/extensions/osgk.ts');
  assert(entry);assert.equal(entry.executable,false);
  assert(!manifest.managedFiles.some(e=>e.path==='.pi/settings.json'));
  assert(!manifest.managedFiles.some(e=>e.path.startsWith('.agents/skills/openspec-')));
  assert.equal(entry.sha256,createHash('sha256').update(readFileSync(join(candidateRoot,entry.source))).digest('hex'));
  const missing={...manifest,managedFiles:manifest.managedFiles.filter(e=>e!==entry)};
  await assert.rejects(()=>validateBundledPiAsset(missing,candidateRoot),/release-source-entry-invalid/u);
  const mismatch=structuredClone(manifest);mismatch.managedFiles.find(e=>e.path===entry.path).sha256='a'.repeat(64);
  await assert.rejects(()=>validateBundledPiAsset(mismatch,candidateRoot),/release-source-entry-invalid/u);
});

test('bundled source rejects missing entry and mismatched protocol before release construction', () => {
 const root=mkdtempSync(join(tmpdir(),'osgk-binding-contract-'));
 const git=args=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
 const write=(path,value)=>{mkdirSync(dirname(join(root,path)),{recursive:true});writeFileSync(join(root,path),value);};
 const commit=()=>{git(['add','.']);git(['-c','user.name=T','-c','user.email=t@e','commit','-q','-m','fixture']);return git(['rev-parse','HEAD']);};
 try {
  git(['init','-q']);
  for(const path of ['package.json','.pi/extensions/osgk.ts','.openspec-kit/config/pi-isolated-review-protocol.json','.openspec-kit/pi/package/extensions/index.ts','.openspec-kit/lib/pi-bundled-source.mjs', '.openspec-kit/lib/pi-version.mjs'])write(path,readFileSync(path));
  const predecessorCommit=commit();git(['tag','v1.0.0']);
  const opts={predecessorTag:'v1.0.0',predecessorCommit,candidateTag:'v2.0.0'};
  assert.equal(validatePiReleaseBinding(root,{...opts,sourceCommit:predecessorCommit}).changed,false);
  const helper='.openspec-kit/lib/pi-version.mjs';const helperBytes=readFileSync(helper,'utf8');
  write(helper,helperBytes.replace("'0.84.4'","'0.85.1'"));
  assert.throws(()=>validatePiReleaseBinding(root,{...opts,sourceCommit:commit()}),/pi-release-binding-mismatch/u);
  write(helper,helperBytes);
  const protocol=JSON.parse(readFileSync(join(root,'.openspec-kit/config/pi-isolated-review-protocol.json')));
  protocol.extension.entry='other.ts';write('.openspec-kit/config/pi-isolated-review-protocol.json',JSON.stringify(protocol));
  assert.throws(()=>validatePiReleaseBinding(root,{...opts,sourceCommit:commit()}),/pi-release-binding-mismatch/u);
  git(['rm','.pi/extensions/osgk.ts']);
  assert.throws(()=>validatePiReleaseBinding(root,{...opts,sourceCommit:commit()}),/pi-release-binding-mismatch/u);
 } finally {rmSync(root,{recursive:true,force:true});}
});

test('release ownership flags follow the tar implementation, not the host platform', () => {
  assert.deepEqual(tarOwnershipArguments('tar (GNU tar) 1.35\n'), ['--owner=0', '--group=0', '--numeric-owner']);
  assert.deepEqual(tarOwnershipArguments('bsdtar 3.8.9 - libarchive 3.8.9\n'), ['--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'root']);
  for (const version of ['', 'BusyBox tar', 'unknown tar 1.0']) {
    assert.throws(() => tarOwnershipArguments(version), { code: 'tar-implementation-unsupported' });
  }
});

const tarUsable = (() => { try { execFileSync('tar', ['--version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

test('release bundle preserves same-source Pi bytes without independent package pins', { skip: tarUsable ? false : 'no usable tar on this host; the undeclared prerequisite is tracked by make-windows-launcher-diagnostics-accurate' }, async () => {
  const output = join(tmpdir(), `osgk-recommendation-build-${process.pid}.tar.gz`);
  const secondOutput = `${output}.second.tar.gz`;
  const protocolPath = '.openspec-kit/config/pi-isolated-review-protocol.json';
  const readFlags = process.platform === 'win32' && execFileSync('tar', ['--version'], { encoding: 'utf8' }).includes('GNU tar') ? ['--force-local'] : [];
  const predecessorCommit = execFileSync('git', ['rev-parse', 'v1.12.0^{commit}'], { encoding: 'utf8' }).trim();
  try {
    await buildReleaseBundle(candidateRoot, output, { tag: 'v1.13.0', predecessorTag: 'v1.12.0', predecessorCommit });
    await buildReleaseBundle(candidateRoot, secondOutput, { tag: 'v1.13.0', predecessorTag: 'v1.12.0', predecessorCommit });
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
    assert.ok(entries > 0);
    const protocolBytes = execFileSync('tar', [...readFlags, '-xzOf', output, protocolPath]);
    const protocol = JSON.parse(protocolBytes.toString('utf8'));
    assert.equal(protocol.plugin,undefined);assert.equal(protocol.extension.entry,'.pi/extensions/osgk.ts');
    const written = JSON.parse(execFileSync('tar', [...readFlags, '-xzOf', output, 'release-manifest.json'], { encoding: 'utf8' }));
    const entry = written.managedFiles.find(({ source }) => source === protocolPath);
    assert.equal(entry.sha256, createHash('sha256').update(protocolBytes).digest('hex'));
  } finally {
    rmSync(output, { force: true });
    rmSync(secondOutput, { force: true });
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
    await assert.rejects(buildReleaseBundle(candidateRoot, output, { tag: 'v1.10.2', ...predecessor }), (error) => error.code === code);
    assert.equal(existsSync(output), false);
  }
});

test('Linux and Windows launchers forward to the same Node entry points', () => {
  assert.match(readFileSync('osgk', 'utf8'), /\.openspec-kit\/bin\/osgk\.mjs/);
  assert.match(readFileSync('osgk.cmd', 'utf8'), /\.openspec-kit\\bin\\osgk\.mjs/);
  assert.match(readFileSync('osgk-release', 'utf8'), /scripts\/release\.mjs/);
  assert.match(readFileSync('osgk-release.cmd', 'utf8'), /scripts\\release\.mjs/);
});
