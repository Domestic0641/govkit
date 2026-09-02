import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, chmod, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { calculateVersion, inspectSource, prepareCandidate, publishCandidate, REQUIRED_TEST_FILES, RELEASE_CHECKS, runChecks, runCommand, runRelease, selectReleaseTag, validateAutomaticReleaseSelector, validateTag, versionChoices } from '../scripts/release.mjs';
import { runAtPrompt } from './pty-interaction.mjs';
import { FAST_TEST_FILES, INTEGRATION_TEST_FILES } from '../scripts/test-inventory.mjs';
import { assertAuthenticationStable, authenticationGitOptions, discoverAuthenticationCandidates, parseCanonicalEndpoint, parseCredentialHelper, publicAuthenticationIdentity, revalidateAuthentication, sanitizeAuthenticationDetails, sealAuthenticationContext, selectAuthenticationRoute } from '../scripts/release-auth.mjs';

let root;
function run(cwd, command, ...args) { return execFileSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } }).trim(); }
async function repo(name) {
  const path = join(root, name); await mkdir(path); run(path, 'git', 'init', '-q', '--initial-branch=main'); await writeFile(join(path, 'README.md'), 'fixture\n');
  run(path, 'git', 'config', 'user.name', 'Release Test'); run(path, 'git', 'config', 'user.email', 'release@example.invalid');
  run(path, 'git', 'add', '.'); run(path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'fixture');
  const remote = join(root, `${name}.git`); run(root, 'git', 'init', '-q', '--bare', remote); run(path, 'git', 'remote', 'add', 'origin', remote); run(path, 'git', 'push', '-q', '-u', 'origin', 'main'); run(root, 'git', '--git-dir', remote, 'symbolic-ref', 'HEAD', 'refs/heads/main'); return { path, remote };
}
const fastChecks = [{ name: 'fixture', command: process.execPath, args: ['-e', 'process.stdout.write("ok")'] }];

before(async () => { root = await mkdtemp(join(tmpdir(), 'osgk-release-test-')); });
after(async () => { await rm(root, { recursive: true, force: true }); });

test('inventory contains every test once and rejects duplicate scheduling', async () => {
  assert.deepEqual(RELEASE_CHECKS.find((phase) => phase.name === 'Pi package runtime dependencies'), {
    name: 'Pi package runtime dependencies',
    command: 'npm',
    args: ['install', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund'],
  });
  const scheduled = RELEASE_CHECKS.flatMap((phase) => phase.args[0] === '--test' ? phase.args.slice(1) : []);
  assert.deepEqual(scheduled, [...FAST_TEST_FILES, ...INTEGRATION_TEST_FILES]); assert.deepEqual(scheduled, REQUIRED_TEST_FILES); assert.equal(new Set(scheduled).size, scheduled.length);
  const repositoryTests = (await readdir(join(process.cwd(), 'tests')))
    .filter((name) => name.endsWith('.test.mjs'))
    .map((name) => `tests/${name}`)
    .sort();
  assert.deepEqual([...scheduled].sort(), repositoryTests);
  await assert.rejects(() => runChecks(process.cwd(), { checks: [{ name: 'duplicate', command: process.execPath, args: ['--test', ...REQUIRED_TEST_FILES, REQUIRED_TEST_FILES[0]] }], output() {} }), /release-check-inventory-invalid/u);
});

test('tag input is mandatory in shape and never inferred', () => {
  assert.equal(validateTag('v1.2.3'), 'v1.2.3');
  for (const value of [undefined, '', 'latest', '1.2.3', 'v1', 'refs/tags/v1.2.3']) assert.throws(() => validateTag(value), /invalid-explicit-tag/u);
});

test('canonical authentication endpoints are credential-free and have stable private-safe identities', () => {
  const https = parseCanonicalEndpoint('https://github.com/Owner/private-repository.git');
  const ssh = parseCanonicalEndpoint('git@github.com:Owner/private-repository.git');
  const sshUrl = parseCanonicalEndpoint('ssh://git@github.com/Owner/private-repository.git');
  assert.deepEqual({ protocol: https.protocol, host: https.host, repository: https.repository }, { protocol: 'https', host: 'github.com', repository: 'Owner/private-repository.git' });
  assert.equal(ssh.protocol, 'ssh'); assert.equal(ssh.accountHint, 'git'); assert.equal(sshUrl.protocol, 'ssh');
  assert.equal(https.endpointFingerprint, parseCanonicalEndpoint(https.exactEndpoint).endpointFingerprint);
  for (const unsafe of ['https://token@github.com/Owner/private.git', 'https://user:secret@github.com/Owner/private.git', 'ftp://github.com/Owner/private.git', 'git@github.com:../private.git']) assert.throws(() => parseCanonicalEndpoint(unsafe), /authentication-/u);
  assert.doesNotMatch(JSON.stringify(publicAuthenticationIdentity({ ...https, account: 'owner', route: 'environment-token' })), /private-repository/u);
});

test('route selection and helper admission reject ambiguity and executable shell forms', () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const token = { protocol: 'https', host: 'github.com', account: 'owner', route: 'environment-token', secret: 'SENTINEL_SECRET' };
  assert.equal(selectAuthenticationRoute(endpoint, [token]), token);
  assert.throws(() => selectAuthenticationRoute(endpoint, []), /authentication-missing/u);
  assert.throws(() => selectAuthenticationRoute(endpoint, [token, { ...token, route: 'github-cli' }]), /authentication-ambiguous/u);
  assert.deepEqual(parseCredentialHelper('/usr/bin/git-credential-safe --literal', { origin: 'user' }).args, ['--literal']);
  assert.deepEqual(parseCredentialHelper('C:\\Tools\\git-credential-safe.exe', { origin: 'user', pathDelimiter: ';' }).candidates, ['C:\\Tools\\git-credential-safe.exe']);
  for (const unsafe of ['!helper $@', 'manager; touch /tmp/no', 'manager $(bad)', 'manager --flag="unsafe value"']) assert.throws(() => parseCredentialHelper(unsafe), /authentication-helper/u);
});

test('direct helper discovery performs one get and sanitizes hostile output failures', async () => {
  const helper = join(root, 'git-credential-fixture'); await writeFile(helper, '#!/bin/sh\nexit 0\n'); await chmod(helper, 0o755);
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const calls = [];
  const runHelper = async (command, args, options) => {
    calls.push({ command, args, input: options.input });
    if (command === helper) return { status: 0, stdout: 'username=owner\npassword=SENTINEL_HELPER_SECRET\n', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  };
  const candidates = await discoverAuthenticationCandidates(endpoint, { cwd: root, run: runHelper, helperSpecifications: [{ value: helper, origin: 'user' }], env: { PATH: process.env.PATH }, actorLookup: async () => 'owner' });
  assert.deepEqual(candidates.map(({ account, route, origin }) => ({ account, route, origin })), [{ account: 'owner', route: 'git-helper', origin: 'user' }]);
  assert.deepEqual(calls[0].args, ['get']); assert.match(calls[0].input, /^protocol=https\nhost=github\.com\npath=Owner\/private\.git/u);
  await assert.rejects(
    () => discoverAuthenticationCandidates(endpoint, { cwd: root, run: async (command) => command === helper ? { status: 0, stdout: 'hostile=SENTINEL_HELPER_SECRET\n', stderr: 'SENTINEL_HELPER_SECRET' } : { status: 1, stdout: '', stderr: '' }, helperSpecifications: [{ value: helper, origin: 'user' }], env: { PATH: process.env.PATH }, actorLookup: async () => 'owner' }),
    (error) => error.code === 'authentication-helper-invalid-output' && !JSON.stringify(error).includes('SENTINEL_HELPER_SECRET'),
  );
});

test('production helper discovery ignores includes and invokes only the direct helper get', async () => {
  const home = join(root, 'helper-home'); await mkdir(home);
  const helper = join(home, 'git-credential-direct');
  await writeFile(helper, '#!/bin/sh\n[ "$1" = get ] || exit 91\nprintf "username=transport\\npassword=SENTINEL_DIRECT_HELPER\\n"\n'); await chmod(helper, 0o755);
  const included = join(home, 'included.gitconfig');
  await writeFile(included, '[credential]\n\thelper = !exit 92\n');
  await writeFile(join(home, '.gitconfig'), `[include]\n\tpath = ${included}\n[credential]\n\thelper = ${helper}\n`);
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const candidates = await discoverAuthenticationCandidates(endpoint, { cwd: root, run: runCommand, env: { ...process.env, HOME: home, XDG_CONFIG_HOME: join(home, 'xdg'), PATH: process.env.PATH }, actorLookup: async (token) => { assert.equal(token, 'SENTINEL_DIRECT_HELPER'); return 'verified-owner'; } });
  assert.deepEqual(candidates.map(({ account, route, origin }) => ({ account, route, origin })), [{ account: 'verified-owner', route: 'git-helper', origin: 'user' }]);
});

test('GitHub CLI discovery uses its authenticated actor and rejects multiple accounts', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const runOne = async (command, args) => {
    if (command === 'gh' && args[0] === 'auth') return args[1] === 'status' ? { status: 0, stdout: '', stderr: 'Logged in to github.com account verified-owner (keyring)\n' } : { status: 0, stdout: 'SENTINEL_GH_TOKEN\n', stderr: '' };
    if (command === 'gh') return { status: 0, stdout: 'verified-owner\n', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  };
  const candidates = await discoverAuthenticationCandidates(endpoint, { cwd: root, run: runOne, env: { PATH: process.env.PATH }, helperSpecifications: [] });
  assert.deepEqual(candidates.map(({ account, route }) => ({ account, route })), [{ account: 'verified-owner', route: 'github-cli' }]);
  await assert.rejects(() => discoverAuthenticationCandidates(endpoint, { cwd: root, run: async (command, args) => command === 'gh' && args[1] === 'status' ? { status: 0, stdout: '', stderr: 'Logged in to github.com account one (keyring)\nLogged in to github.com account two (keyring)\n' } : { status: 1, stdout: '', stderr: '' }, env: { PATH: process.env.PATH }, helperSpecifications: [] }), /authentication-ambiguous/u);
});

test('route adapters derive authenticated actors instead of trusting transport usernames', async () => {
  const https = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const environment = await discoverAuthenticationCandidates(https, { env: { GH_TOKEN: 'SENTINEL_ENV_TOKEN', GITHUB_ACTOR: 'spoofed' }, actorLookup: async (token, host) => { assert.equal(token, 'SENTINEL_ENV_TOKEN'); assert.equal(host, 'github.com'); return 'verified-owner'; } });
  assert.deepEqual(environment.map(({ account, route }) => ({ account, route })), [{ account: 'verified-owner', route: 'environment-token' }]);
  const ssh = parseCanonicalEndpoint('git@github.com:Owner/private.git');
  const sshCandidates = await discoverAuthenticationCandidates(ssh, { cwd: root, run: async (command, args) => { assert.equal(command, 'ssh'); assert.deepEqual(args.slice(0, 2), ['-T', '-o']); return { status: 1, stdout: '', stderr: "Hi verified-owner! You've successfully authenticated, but GitHub does not provide shell access.\n" }; } });
  assert.deepEqual(sshCandidates.map(({ account, route }) => ({ account, route })), [{ account: 'verified-owner', route: 'ssh' }]);
  await assert.rejects(() => discoverAuthenticationCandidates(parseCanonicalEndpoint('https://git.example.test/Owner/private.git'), { env: { GH_TOKEN: 'SENTINEL_ENV_TOKEN' } }), /authentication-environment-host-unsupported/u);
});

test('sealed credential responder state is transient and never enters argv or durable details', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const secret = 'SENTINEL_RELEASE_SECRET';
  const context = await sealAuthenticationContext(endpoint, { protocol: 'https', host: 'github.com', account: 'owner', route: 'environment-token', secret });
  const options = authenticationGitOptions(context);
  assert.ok(context.socketPath); assert.doesNotMatch(JSON.stringify(options.config), new RegExp(secret, 'u')); assert.doesNotMatch(JSON.stringify(publicAuthenticationIdentity(context)), /private\.git|SENTINEL/u);
  assert.ok(options.config.includes('credential.useHttpPath=true'));
  assert.deepEqual(sanitizeAuthenticationDetails({ host: 'github.com', endpoint: endpoint.exactEndpoint, endpointFingerprint: endpoint.endpointFingerprint, stderr: secret, credential: secret, route: 'environment-token' }), { host: 'github.com', endpointFingerprint: endpoint.endpointFingerprint, route: 'environment-token' });
  for (const key of ['GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS']) assert.equal(options.env[key], undefined);
  assertAuthenticationStable(context, { ...context });
  assert.throws(() => assertAuthenticationStable(context, { ...context, account: 'other' }), (error) => error.code === 'authentication-drift' && !JSON.stringify(error).includes(secret));
  const drifted = await sealAuthenticationContext(endpoint, { protocol: 'https', host: 'github.com', account: 'other', route: 'environment-token', secret });
  const driftedSocket = drifted.socketPath;
  await assert.rejects(() => revalidateAuthentication(context, async () => drifted), /authentication-drift/u);
  await assert.rejects(() => access(driftedSocket), /ENOENT/u);
  const responder = join(process.cwd(), 'scripts/release-credential-responder.mjs');
  const get = await runCommand(process.execPath, [responder, 'get'], { cwd: process.cwd(), env: options.env, input: 'protocol=https\nhost=github.com\npath=Owner/private.git\n\n' });
  assert.equal(get.status, 0); assert.match(get.stdout, /username=owner/u); assert.match(get.stdout, /password=SENTINEL_RELEASE_SECRET/u);
  const filled = await runCommand('git', [...options.config, 'credential', 'fill'], { cwd: process.cwd(), env: options.env, input: 'protocol=https\nhost=github.com\npath=Owner/private.git\n\n' });
  assert.equal(filled.status, 0); assert.match(filled.stdout, /username=owner/u); assert.match(filled.stdout, /password=SENTINEL_RELEASE_SECRET/u);
  for (const input of ['protocol=https\nhost=github.com\n\n', 'protocol=https\nhost=github.com\npath=Other/private.git\n\n']) {
    const rejected = await runCommand(process.execPath, [responder, 'get'], { cwd: process.cwd(), env: options.env, input }); assert.equal(rejected.status, 1); assert.equal(rejected.stdout, '');
  }
  for (const operation of ['store', 'erase']) {
    const ignored = await runCommand(process.execPath, [responder, operation], { cwd: process.cwd(), env: options.env, input: `password=${secret}\n` });
    assert.equal(ignored.status, 0); assert.equal(ignored.stdout, '');
  }
  await context.cleanup();
  await context.cleanup();
  await assert.rejects(() => access(context.socketPath), /ENOENT/u);
});

test('canonical version selection defaults to minor and supports explicit bump policies', async () => {
  assert.equal(calculateVersion('v0.3.0'), 'v0.4.0');
  assert.equal(calculateVersion('v0.3.0', 'patch'), 'v0.3.1');
  assert.equal(calculateVersion('v0.3.0', 'major'), 'v1.0.0');
  assert.deepEqual(versionChoices('v0.3.0'), { patch: 'v0.3.1', minor: 'v0.4.0', major: 'v1.0.0' });
  assert.throws(() => calculateVersion('latest'), /invalid-version-selection/u);
  const fixture = await repo('version-selection');
  run(fixture.path, 'git', 'tag', '-a', 'v0.3.0', '-m', 'published');
  run(fixture.path, 'git', 'push', '-q', 'origin', 'refs/tags/v0.3.0:refs/tags/v0.3.0');
  const output = [];
  assert.deepEqual(await selectReleaseTag(fixture.path, { output: (line) => output.push(line) }), { base: 'v0.3.0', bump: 'minor', tag: 'v0.4.0' });
  assert.match(output.join('\n'), /canonical v0\.3\.0[\s\S]*policy minor[\s\S]*candidate v0\.4\.0/u);
  assert.equal((await selectReleaseTag(fixture.path, { bump: 'patch', output() {} })).tag, 'v0.3.1');
  assert.equal((await selectReleaseTag(fixture.path, { bump: 'major', output() {} })).tag, 'v1.0.0');
  const missing = await repo('version-missing');
  await assert.rejects(() => selectReleaseTag(missing.path, { output() {} }), /canonical-version-missing/u);
  const malformed = await repo('version-malformed');
  run(malformed.path, 'git', 'tag', '-a', 'vnext', '-m', 'bad version');
  run(malformed.path, 'git', 'push', '-q', 'origin', 'refs/tags/vnext:refs/tags/vnext');
  await assert.rejects(() => selectReleaseTag(malformed.path, { output() {} }), /canonical-version-malformed/u);
});

test('source-facing setup documents retain automatic release selection', async () => {
  await validateAutomaticReleaseSelector(process.cwd());
  const fixture = join(root, 'selector-missing');
  const selectors = new Map([
    ['README.md', 'select the newest canonical stable annotated tag automatically\n'],
    ['.openspec-kit/README.md', 'newest canonical stable annotated tag, selected automatically\n'],
    ['docs/getting-started.md', 'git for-each-ref --sort=-version:refname\ngit checkout --detach "$OSGK_TAG"\n'],
    ['docs/toolkit-setup.md', 'resolve the highest stable annotated version automatically\n'],
  ]);
  for (const [path, content] of selectors) {
    await mkdir(join(fixture, path, '..'), { recursive: true }); await writeFile(join(fixture, path), content);
  }
  await validateAutomaticReleaseSelector(fixture);
  await writeFile(join(fixture, 'docs/getting-started.md'), 'git checkout --detach v1.2.3\n');
  await assert.rejects(() => validateAutomaticReleaseSelector(fixture), (error) => error.code === 'automatic-release-selector-missing' && error.details.missing[0] === 'docs/getting-started.md');
});

test('release command passes its resolved predecessor to qualification', async () => {
  const command = await readFile(join(process.cwd(), 'osgk-release'), 'utf8');
  assert.match(command, /runRelease\(\{ tag: choices\[bump\], bump, baseline: base, publish: true/u);
});

test('documented selector chooses the highest stable annotated tag automatically', async () => {
  const fixture = await repo('selector-resolution');
  for (const tag of ['v0.4.0', 'v0.5.0', 'v2.0.0-rc.1']) run(fixture.path, 'git', 'tag', '-a', tag, '-m', tag);
  run(fixture.path, 'git', 'tag', 'v9.0.0');
  const selected = run(fixture.path, 'sh', '-c', `git for-each-ref --sort=-version:refname --format='%(refname:short) %(objecttype)' refs/tags | awk '$2 == "tag" && $1 ~ /^v[0-9]+\\.[0-9]+\\.[0-9]+$/ { print $1; exit }'`);
  assert.equal(selected, 'v0.5.0');
});

test('preparation validates source without creating a tag and stops at review', async () => {
  const fixture = await repo('prepare'); const output = [];
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', checks: fastChecks, output: (line) => output.push(line) });
  assert.equal(result.phase, 'qualified'); assert.equal(run(fixture.path, 'git', 'tag', '--list'), ''); assert.match(output.join('\n'), /No tag created/u); assert.match(output.join('\n'), /Next gate: independent Change Review/u);
  assert.match(output.join('\n'), /endpoint sha256:/u); assert.doesNotMatch(output.join('\n'), new RegExp(fixture.remote.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'), 'u'));
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), '');
});

test('release diff integrity checks the candidate range against its predecessor', async () => {
  const fixture = await repo('release-delta-diff');
  run(fixture.path, 'git', 'tag', '-a', 'v0.3.0', '-m', 'published');
  run(fixture.path, 'git', 'push', '-q', 'origin', 'refs/tags/v0.3.0:refs/tags/v0.3.0');
  await writeFile(join(fixture.path, 'README.md'), 'fixture\n\n');
  run(fixture.path, 'git', 'add', 'README.md');
  run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'introduce whitespace error');
  const checks = [{ name: 'release-delta diff integrity', command: 'git', args: ['diff', '--check'], candidateRange: true }];
  await assert.rejects(
    () => runRelease({ cwd: fixture.path, checks, output() {} }),
    (error) => error.code === 'release-check-failed' && error.details.phase === 'release-delta diff integrity' && error.details.command.at(-1) === 'v0.3.0..HEAD',
  );
  assert.equal(run(fixture.path, 'git', 'tag', '--list', 'v0.4.0'), '');
});

test('single-command publication choice leaves stale local candidate untouched when declined', async () => {
  const fixture = await repo('single-command-decline');
  run(fixture.path, 'git', 'tag', '-a', 'v1.2.3', '-m', 'stale'); const stale = run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3');
  await writeFile(join(fixture.path, 'NEXT'), 'next\n'); run(fixture.path, 'git', 'add', '.'); run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next');
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', publish: true, checks: fastChecks, confirm: async () => 'no', output() {} });
  assert.equal(result.phase, 'qualified'); assert.equal(result.state.declined, true); assert.equal(run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3'), stale); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), '');
});

test('single-command exact confirmation replaces a stale local candidate and publishes once', async () => {
  const fixture = await repo('single-command-publish');
  run(fixture.path, 'git', 'tag', '-a', 'v1.2.3', '-m', 'stale');
  await writeFile(join(fixture.path, 'NEXT'), 'next\n'); run(fixture.path, 'git', 'add', '.'); run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next');
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', publish: true, verify: false, checks: fastChecks, confirm: async () => 'yes', output() {} });
  assert.equal(result.phase, 'published'); assert.equal(run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3^{commit}'), run(fixture.path, 'git', 'rev-parse', 'HEAD')); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v1.2.3');
});

test('dirty, local-conflicting, canonical-conflicting, and failed-phase states fail closed', async () => {
  const dirty = await repo('dirty'); await writeFile(join(dirty.path, 'DIRT'), 'x'); await assert.rejects(() => inspectSource(dirty.path, 'v1.0.0'), /source-not-clean/u);
  const local = await repo('local-conflict'); run(local.path, 'git', 'tag', '-a', 'v1.0.0', '-m', 'old'); await writeFile(join(local.path, 'NEXT'), 'x'); run(local.path, 'git', 'add', '.'); run(local.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next'); await assert.rejects(() => inspectSource(local.path, 'v1.0.0'), /local-tag-source-conflict/u);
  const canonical = await repo('canonical-conflict'); run(canonical.path, 'git', 'tag', '-a', 'v1.0.0', '-m', 'published'); run(canonical.path, 'git', 'push', '-q', 'origin', 'refs/tags/v1.0.0:refs/tags/v1.0.0'); const state = await inspectSource(canonical.path, 'v1.0.0'); await assert.rejects(() => publishCandidate(state, { confirm: async () => 'yes' }), /publication-state-ineligible/u);
  const failed = await repo('failed-check'); await assert.rejects(() => runRelease({ cwd: failed.path, tag: 'v1.0.0', checks: [{ name: 'intentional', command: process.execPath, args: ['-e', 'process.stderr.write("actionable");process.exit(7)'] }], output() {} }), (error) => error.code === 'release-check-inventory-invalid' || error.details?.stderr === 'actionable'); assert.equal(run(failed.path, 'git', 'tag', '--list'), '');
  const shallow = join(root, 'shallow'); run(root, 'git', 'clone', '-q', '--depth=1', `file://${canonical.remote}`, shallow); await assert.rejects(() => inspectSource(shallow, 'v1.0.1'), /source-history-incomplete/u);
  const partial = await repo('partial'); run(partial.path, 'git', 'config', 'remote.origin.promisor', 'true'); run(partial.path, 'git', 'config', 'remote.origin.partialCloneFilter', 'blob:none'); await assert.rejects(() => inspectSource(partial.path, 'v1.0.1'), /source-partial-clone-rejected/u);
});

test('publication requires exact confirmation, contains Git effects, suppresses hooks and follow-tags', async () => {
  const fixture = await repo('publish'); let state = await inspectSource(fixture.path, 'v2.0.0'); state = await prepareCandidate(state, { checks: fastChecks, output() {} });
  run(fixture.path, 'git', 'tag', '-a', 'v9.9.9', '-m', 'extra'); run(fixture.path, 'git', 'config', 'push.followTags', 'true');
  const hook = join(fixture.path, '.git', 'hooks', 'pre-push'); const marker = join(root, 'hook-ran'); await writeFile(hook, `#!/bin/sh\nprintf ran > '${marker}'\nexit 91\n`, { mode: 0o755 });
  await assert.rejects(() => publishCandidate(state, { confirm: async () => 'approve', verify: false, output() {} }), /publication-not-confirmed/u);
  await assert.rejects(() => publishCandidate(state, { confirm: async () => { run(fixture.path, 'git', 'tag', '-d', 'v2.0.0'); run(fixture.path, 'git', 'tag', '-a', 'v2.0.0', '-m', 'drifted'); return 'yes'; }, verify: false, output() {} }), /publication-identity-drift/u); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), '');
  run(fixture.path, 'git', 'tag', '-d', 'v2.0.0'); state = await prepareCandidate(await inspectSource(fixture.path, 'v2.0.0'), { checks: fastChecks, output() {} });
  const result = await publishCandidate(state, { confirm: async () => 'yes', verify: false, output() {} }); assert.deepEqual(result.changed, ['refs/tags/v2.0.0']);
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v2.0.0'); await assert.rejects(() => readFile(marker), /ENOENT/u);
});

test('post-push verification failure reports immutable partial success', async () => {
  const fixture = await repo('post-push'); let state = await inspectSource(fixture.path, 'v3.0.0'); state = await prepareCandidate(state, { checks: fastChecks, output() {} });
  const failingVerification = [{ name: 'post-push fixture', command: process.execPath, args: ['-e', 'process.exit(9)'] }];
  await assert.rejects(() => publishCandidate(state, { confirm: async () => 'yes', verify: true, checks: failingVerification, output() {} }), (error) => error.code === 'release-check-failed' && error.details.published === true && error.details.immutableTag === 'v3.0.0');
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v3.0.0');
});

test('nonzero push result reconciles an accepted immutable remote effect', async () => {
  const fixture = await repo('ambiguous-push'); let state = await inspectSource(fixture.path, 'v4.0.0'); state = await prepareCandidate(state, { checks: fastChecks, output() {} });
  const ambiguousPush = async (...args) => { const accepted = await runCommand(...args); assert.equal(accepted.status, 0); return { ...accepted, status: 73, stderr: 'transport result lost' }; };
  await assert.rejects(() => publishCandidate(state, { confirm: async () => 'yes', verify: false, runPush: ambiguousPush, output() {} }), (error) => error.code === 'publication-result-ambiguous' && error.details.published === true && error.details.actualObject === state.localObject);
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v4.0.0');
});

test('prompt harness responds immediately and exposes timeout, exit, and cleanup diagnostics', async () => {
  const prompt = await runAtPrompt(process.execPath, ['-e', 'process.stdout.write("Ready: ");process.stdin.once("data",()=>process.exit(0))'], { prompt: 'Ready: ', response: 'yes', timeoutMs: 1000 }); assert.equal(prompt.status, 0); assert.equal(prompt.responded, true);
  await assert.rejects(() => runAtPrompt(process.execPath, ['-e', 'process.stdout.write("waiting");setInterval(()=>{},1000)'], { prompt: 'Never: ', response: 'yes', timeoutMs: 1000 }), (error) => error.message === 'prompt-timeout' && error.output === 'waiting' && error.cleanup === 'process-group-exited');
  const exited = await runAtPrompt(process.execPath, ['-e', 'process.exit(4)'], { prompt: 'Never: ', response: 'yes', timeoutMs: 1000 }); assert.equal(exited.status, 4); assert.equal(exited.responded, false);
});
