import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { acquirePrivateRelease, appendPiCompatibility, createGitHubReadAdapter, highestStableTag, runSourceFreeSetup } from '../.openspec-kit/bin/private-release-acquisition.mjs';
import { publicFailureDiagnostic } from '../.openspec-kit/bin/osgk.mjs';
import { createTargetLease, validateTargetLease } from '../.openspec-kit/bin/osgk.mjs';
import { resolveInstalledTarget } from '../.openspec-kit/bin/osgk-upgrade.mjs';

let fixtureRoot; let remote; let selectedCommit; let predecessorCommit; let unrelatedCommit;
const run = (cwd, ...args) => execFileSync(args[0], args.slice(1), { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } }).trim();
async function commit(root, name, content) { await writeFile(join(root, name), content); run(root, 'git', 'add', name); run(root, 'git', '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-q', '-m', name); return run(root, 'git', 'rev-parse', 'HEAD'); }
function tag(root, name, commit) { run(root, 'git', '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'tag', '-a', name, commit, '-m', `${name} release`); }

before(async () => {
  fixtureRoot = await mkdtemp(join(tmpdir(), 'osgk-acquisition-fixture-'));
  const source = join(fixtureRoot, 'source'); remote = join(fixtureRoot, 'private.git'); await mkdir(source); run(source, 'git', 'init', '-q', '--initial-branch=main');
  predecessorCommit = await commit(source, 'PREDECESSOR', 'v1\n'); tag(source, 'v1.0.0', predecessorCommit);
  run(source, 'git', 'checkout', '-q', '--orphan', 'release'); run(source, 'git', 'rm', '-q', '-rf', '.');
  await mkdir(join(source, '.openspec-kit'), { recursive: true }); await mkdir(join(source, '.openspec-kit', 'config'), { recursive: true });
  await writeFile(join(source, '.openspec-kit', 'config', 'toolkit-release-evidence.json'), `${JSON.stringify({ schema: 'toolkit-release-evidence/v1', v1: [{ sourceCommit: predecessorCommit }] })}\n`);
  run(source, 'git', 'add', '.'); run(source, 'git', '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-q', '-m', 'candidate'); selectedCommit = run(source, 'git', 'rev-parse', 'HEAD'); tag(source, 'v1.1.0', selectedCommit);
  run(source, 'git', 'tag', 'v9.0.0', selectedCommit);
  run(source, 'git', 'checkout', '-q', '--orphan', 'unrelated'); run(source, 'git', 'rm', '-q', '-rf', '.'); unrelatedCommit = await commit(source, 'UNRELATED', 'must not be fetched\n');
  run(fixtureRoot, 'git', 'clone', '-q', '--bare', source, remote); run(remote, 'git', 'symbolic-ref', 'HEAD', 'refs/heads/main');
});
after(async () => { await rm(fixtureRoot, { recursive: true, force: true }); });

test('stable selection is deterministic', () => { assert.equal(highestStableTag(['v1.2.0', 'v2.0.0-rc1', 'v1.10.0', 'noise']), 'v1.10.0'); });

test('one post-operation hook presents Pi advice without repeating or mutating Kit journeys', async () => {
  for (const item of [
    { route: 'install', status: 'success', recommendation: 'install' },
    { route: 'upgrade', status: 'success', recommendation: 'upgrade' },
    { route: 'already-current', status: 'already-current', recommendation: 'none' },
    { route: 'install', status: 'success', recommendation: null, piStatus: 'skipped' },
    { route: 'upgrade', status: 'success', recommendation: 'indeterminate', piStatus: 'indeterminate' },
  ]) {
    const checkpoint = { checkpoint: 'unchanged' }; const output = []; let inspections = 0;
    const result = await appendPiCompatibility({
      result: { status: item.status, route: item.route, checkpoint }, sourceRoot: '/unused', target: '/target', output: (line) => output.push(line),
      compatibility: {
        async inspectPiCompatibility() { inspections += 1; return { status: item.piStatus ?? (item.recommendation === 'none' ? 'ready' : 'action-required'), recommendation: item.recommendation, instruction: ['install', 'upgrade'].includes(item.recommendation) ? 'pi install exact-source@tag' : null }; },
        renderPiCompatibility(value) { return `Pi recommendation: ${value.recommendation ?? 'skipped'}`; },
      },
    });
    assert.equal(inspections, 1); assert.equal(result.checkpoint, checkpoint); assert.equal(result.piCompatibility.recommendation, item.recommendation);
    assert.deepEqual(output, [`Pi recommendation: ${item.recommendation ?? 'skipped'}`]);
  }
});

test('bounded acquisition preserves tag and predecessor truth without unrelated history', async () => {
  const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, fetch(root, refspecs) { run(root, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', remote, ...refspecs); } });
  const acquired = await acquirePrivateRelease({ target: join(fixtureRoot, 'target'), adapter, temporaryParent: fixtureRoot });
  assert.equal(acquired.identity.commit, selectedCommit); assert.deepEqual(acquired.identity.predecessorCommits, [predecessorCommit]);
  assert.equal(run(acquired.root, 'git', 'cat-file', '-t', predecessorCommit), 'commit');
  assert.throws(() => run(acquired.root, 'git', 'cat-file', '-e', unrelatedCommit));
  assert.equal(run(acquired.root, 'git', 'rev-parse', '--is-shallow-repository'), 'false'); assert.equal(run(acquired.root, 'git', 'status', '--porcelain=v1'), '');
  const marker = JSON.parse(await readFile(join(acquired.root, '.git', 'osgk-bounded-source.json'), 'utf8')); assert.equal(marker.schema, 'osgk-private-release-acquisition/v1');
  assert.deepEqual(await acquired.cleanup(), { removed: true });
});

test('cleanup retains an acquisition root whose descendant inventory changed', async () => {
  const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, fetch(root, refspecs) { run(root, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', remote, ...refspecs); } });
  const acquired = await acquirePrivateRelease({ target: join(fixtureRoot, 'target-2'), adapter, temporaryParent: fixtureRoot });
  await writeFile(join(acquired.root, 'DRIFT'), 'do not delete\n');
  const cleanup = await acquired.cleanup(); assert.equal(cleanup.removed, false); assert.match(cleanup.retainedPath, /^file:/u);
  await rm(acquired.root, { recursive: true, force: true });
});

test('installed launcher binds only its structurally containing Git root', async () => {
  const target = join(fixtureRoot, 'installed-target'); const launcher = join(target, '.openspec-kit', 'bin', 'osgk-upgrade.mjs');
  await mkdir(join(target, '.openspec-kit', 'bin'), { recursive: true }); await writeFile(launcher, 'fixture\n'); run(target, 'git', 'init', '-q');
  assert.equal(await resolveInstalledTarget(launcher), target);
  const nested = join(target, 'nested', '.openspec-kit', 'bin', 'osgk-upgrade.mjs'); await mkdir(join(target, 'nested', '.openspec-kit', 'bin'), { recursive: true }); await writeFile(nested, 'fixture\n');
  await assert.rejects(() => resolveInstalledTarget(nested), /installed-launcher-root-unbound/u);
});

test('target leases reject existing-root and absent-parent identity drift', async () => {
  const existing = join(fixtureRoot, 'leased-existing'); await mkdir(existing); run(existing, 'git', 'init', '-q');
  const existingLease = await createTargetLease(existing); const displaced = `${existing}-old`; await rename(existing, displaced); await symlink(displaced, existing, process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(() => validateTargetLease(existingLease), /target-identity-drift/u); await rm(existing); await rename(displaced, existing);
  const parent = join(fixtureRoot, 'leased-parent'); await mkdir(parent); const absentLease = await createTargetLease(join(parent, 'target')); const oldParent = `${parent}-old`; await rename(parent, oldParent); await mkdir(parent);
  await assert.rejects(() => validateTargetLease(absentLease), /target-identity-drift/u); await rm(parent, { recursive: true }); await rename(oldParent, parent);
});

test('platform bootstrap adapters freeze files before execution and never stream into interpreters', async () => {
  const shell = await readFile(join(process.cwd(), 'osgk-bootstrap'), 'utf8'); const powershell = await readFile(join(process.cwd(), 'osgk-bootstrap.ps1'), 'utf8');
  for (const content of [shell, powershell]) { assert.match(content, /matching-refs\/tags\/v/u); assert.match(content, /private-release-acquisition\.mjs/u); assert.match(content, /git\/tags/u); assert.match(content, /git\/commits/u); assert.match(content, /ref=\$commit/iu); assert.match(content, /hash-object/u); assert.match(content, /--hostname github\.com/u); assert.doesNotMatch(content, /gh api[^\n]*\|[^\n]*(?:sh|node|powershell)/iu); }
  assert.match(shell, /Accept: application\/vnd\.github\.raw'/u); assert.doesNotMatch(shell, /raw\+json/u);
  assert.match(shell, /openssl dgst -sha256/u); assert.match(powershell, /Get-FileHash -Algorithm SHA256/u);
});

test('POSIX bootstrap contains subprocess output and refuses content not bound to the frozen tree', { skip: process.platform === 'win32' }, async () => {
  const bin = join(fixtureRoot, 'fake-bin'); await mkdir(bin); const fakeGh = join(bin, 'gh');
  await writeFile(fakeGh, `#!/bin/sh\ncase "$*" in\n  *' user '*|*' user --jq '*) echo fixture-owner;;\n  *matching-refs*) echo refs/tags/v1.0.0;;\n  *git/ref/tags*v1.0.0*'.object.type'*) echo tag;;\n  *git/ref/tags*v1.0.0*'.object.sha'*) printf '%040d\\n' 1;;\n  *git/tags/*'.object.type'*) echo commit;;\n  *git/tags/*'.object.sha'*) printf '%040d\\n' 2;;\n  *git/commits/*) printf '%040d\\n' 3;;\n  *contents*'--jq .sha'*) printf '%040d\\n' 4;;\n  *contents*) echo 'not the frozen blob';;\n  *) echo SENTINEL_PRIVATE_OUTPUT >&2; exit 1;;\nesac\n`, { mode: 0o755 });
  const result = spawnSync(join(process.cwd(), 'osgk-bootstrap'), [join(fixtureRoot, 'unused-target')], { encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  assert.notEqual(result.status, 0); assert.match(result.stderr, /bootstrap-content-binding-failed/u); assert.doesNotMatch(`${result.stdout}${result.stderr}`, /SENTINEL|not the frozen blob/u);
});

test('POSIX bootstrap preserves a transformation-sensitive helper blob', { skip: process.platform === 'win32' }, async () => {
  const bin = join(fixtureRoot, 'byte-safe-bin'); await mkdir(bin); const fakeGh = join(bin, 'gh'); const fakeNode = join(bin, 'node');
  const payload = 'const escapedControl = "\\\\u001b";\n'; const payloadPath = join(fixtureRoot, 'byte-sensitive.mjs'); await writeFile(payloadPath, payload); const blob = run(fixtureRoot, 'git', 'hash-object', payloadPath);
  await writeFile(fakeGh, `#!/bin/sh\ncase "$*" in\n  *' user '*|*' user --jq '*) echo fixture-owner;;\n  *matching-refs*) echo refs/tags/v1.0.0;;\n  *git/ref/tags*v1.0.0*'.object.type'*) echo tag;;\n  *git/ref/tags*v1.0.0*'.object.sha'*) printf '%040d\\n' 1;;\n  *git/tags/*'.object.type'*) echo commit;;\n  *git/tags/*'.object.sha'*) printf '%040d\\n' 2;;\n  *git/commits/*) printf '%040d\\n' 3;;\n  *contents*'--jq .sha'*) echo '${blob}';;\n  *contents*'Accept: application/vnd.github.raw'*) printf '%s' '${payload.replaceAll("'", "'\\''")}';;\n  *) echo unexpected-request >&2; exit 1;;\nesac\n`, { mode: 0o755 });
  await writeFile(fakeNode, '#!/bin/sh\nexit 0\n', { mode: 0o755 });
  const result = spawnSync(join(process.cwd(), 'osgk-bootstrap'), [join(fixtureRoot, 'byte-safe-unused-target')], { encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  assert.equal(result.status, 0, result.stderr); assert.match(result.stdout, /Frozen release: v1\.0\.0/u); assert.doesNotMatch(`${result.stdout}${result.stderr}`, /unexpected-request|cleanup-uncertain/u);
});

test('source-free handoff rejects target drift introduced during acquisition', async () => {
  const target = join(fixtureRoot, 'handoff-target'); await mkdir(target); run(target, 'git', 'init', '-q'); const displaced = `${target}-old`;
  let drifted = false; const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, async fetch(root, refspecs) { run(root, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', remote, ...refspecs); if (!drifted) { drifted = true; await rename(target, displaced); await symlink(displaced, target, process.platform === 'win32' ? 'junction' : 'dir'); } }, async cleanup() {} });
  await assert.rejects(() => runSourceFreeSetup({ target, adapter, temporaryParent: fixtureRoot, interaction: { isTTY: true, async approve() { return 'approve'; } }, output() {} }), /target-identity-drift/u);
  await rm(target); await rename(displaced, target);
});

test('authentication refusal precedes target inspection', async () => {
  const target = join(fixtureRoot, 'not-a-git-target'); await mkdir(target);
  const adapter = Object.freeze({ async identify() { throw Object.assign(new Error('authentication-missing'), { code: 'authentication-missing' }); }, async cleanup() {} });
  await assert.rejects(() => runSourceFreeSetup({ target, adapter, temporaryParent: fixtureRoot, interaction: { isTTY: false, async approve() { return null; } }, output() {} }), (error) => error.code === 'authentication-missing');
});

test('acquisition exposes no write operation and diagnostics redact arbitrary failure data', async () => {
  const adapter = createGitHubReadAdapter({ authentication: { run: async () => ({ status: 1, stdout: '', stderr: '' }) } });
  assert.deepEqual(Object.keys(adapter), ['endpoint', 'identify', 'advertise', 'fetch', 'cleanup']);
  await assert.rejects(() => adapter.fetch('/tmp/not-used', ['refs/heads/main:refs/heads/main']), /acquisition-operation-not-allowlisted/u);
  const diagnostic = publicFailureDiagnostic({ code: 'release-fetch-failed', endpoint: 'https://secret@example.invalid/private', credential: 'SENTINEL_SECRET', stderr: 'SENTINEL_SECRET' });
  assert.deepEqual(diagnostic, { ok: false, code: 'release-fetch-failed' }); assert.doesNotMatch(JSON.stringify(diagnostic), /SENTINEL|private/u);
  assert.deepEqual(publicFailureDiagnostic({ code: 'authentication-missing', details: { guidance: 'Sign in safely.', token: 'SENTINEL_SECRET' } }), { ok: false, code: 'authentication-missing', guidance: 'Sign in safely.' });
});

test('failed acquisition cleans its owned root and reports no target mutation', async () => {
  const before = (await readdir(fixtureRoot)).filter((name) => name.startsWith('osgk-acquire-'));
  const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, fetch() { throw Object.assign(new Error('interrupted'), { code: 'release-fetch-failed' }); }, async cleanup() {} });
  await assert.rejects(() => acquirePrivateRelease({ target: join(fixtureRoot, 'never-created'), adapter, temporaryParent: fixtureRoot }), (error) => error.code === 'release-fetch-failed');
  const after = (await readdir(fixtureRoot)).filter((name) => name.startsWith('osgk-acquire-'));
  assert.deepEqual(after, before); await assert.rejects(() => readFile(join(fixtureRoot, 'never-created')), /ENOENT/u);
});

test('frozen release drift stops before source handoff', async () => {
  const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, fetch(root, refspecs) { run(root, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', remote, ...refspecs); if (refspecs.some((value) => value.includes('v1.1.0'))) run(root, 'git', 'update-ref', 'refs/tags/v1.1.0', selectedCommit); }, async cleanup() {} });
  await assert.rejects(() => acquirePrivateRelease({ target: join(fixtureRoot, 'drift-target'), adapter, temporaryParent: fixtureRoot }), (error) => error.code === 'release-identity-drift');
});

test('advertised predecessor identity drift stops acquisition', async () => {
  const adapter = Object.freeze({ endpoint: 'https://github.com/Domestic0641/openspec-governance-kit.git', async identify() { return { host: 'github.com', account: 'fixture', endpoint: this.endpoint, fingerprint: 'fixture-fingerprint' }; }, advertise() { return run(fixtureRoot, 'git', 'ls-remote', '--tags', remote); }, fetch(root, refspecs) { run(root, 'git', 'fetch', '--no-write-fetch-head', '--no-tags', remote, ...refspecs); if (refspecs.some((value) => value.includes('v1.0.0'))) run(root, 'git', 'update-ref', 'refs/tags/v1.0.0', selectedCommit); }, async cleanup() {} });
  await assert.rejects(() => acquirePrivateRelease({ target: join(fixtureRoot, 'predecessor-drift-target'), adapter, temporaryParent: fixtureRoot }), (error) => error.code === 'predecessor-identity-drift');
});
