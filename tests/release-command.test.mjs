import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { EventEmitter } from 'node:events';
import { access, chmod, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { assessPiReleaseBinding, calculateVersion, classifyAuthenticationFailure, inspectSource, prepareCandidate, publishCandidate, REQUIRED_TEST_FILES, RELEASE_CHECKS, runChecks, runCommand, runRelease, selectReleaseTag, terminalLoginConfirmation, validateAutomaticReleaseSelector, validateTag, versionChoices } from '../scripts/release.mjs';
import { runAtPrompt } from './pty-interaction.mjs';
import { FAST_TEST_FILES, INTEGRATION_TEST_FILES } from '../scripts/test-inventory.mjs';
import { assertAuthenticationStable, authenticationGitOptions, discoverGitHubCliAuthentication, parseCanonicalEndpoint, publicAuthenticationIdentity, qualifyReleaseAuthentication, revalidateAuthentication, sanitizeAuthenticationDetails, sealAuthenticationContext } from '../scripts/release-auth.mjs';

let root;
function run(cwd, command, ...args) { return execFileSync(command, args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' } }).trim(); }
async function repo(name) {
  const path = join(root, name); await mkdir(path); run(path, 'git', 'init', '-q', '--initial-branch=main'); await writeFile(join(path, 'README.md'), 'fixture\n');
  run(path, 'git', 'config', 'user.name', 'Release Test'); run(path, 'git', 'config', 'user.email', 'release@example.invalid');
  run(path, 'git', 'add', '.'); run(path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'fixture');
  const remote = join(root, `${name}.git`); run(root, 'git', 'init', '-q', '--bare', remote); run(path, 'git', 'remote', 'add', 'origin', remote); run(path, 'git', 'push', '-q', '-u', 'origin', 'main'); run(root, 'git', '--git-dir', remote, 'symbolic-ref', 'HEAD', 'refs/heads/main');
  const authentication = Object.freeze({ exactEndpoint: remote, protocol: 'file', host: 'local', account: 'local', route: 'fixture-local', repository: remote, endpointFingerprint: `fixture:${name}`, cleanup: async () => {} });
  return { path, remote, authentication };
}
const fastChecks = [{ name: 'fixture', command: process.execPath, args: ['-e', 'process.stdout.write("ok")'] }];

before(async () => { root = await mkdtemp(join(tmpdir(), 'osgk-release-test-')); });
after(async () => { await rm(root, { recursive: true, force: true }); });

test('release profile schedules the fast tier once and retains a complete disjoint inventory', async () => {
  assert.deepEqual(RELEASE_CHECKS.find((phase) => phase.name === 'Pi package runtime dependencies'), {
    name: 'Pi package runtime dependencies',
    command: 'npm',
    args: ['install', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund'],
  });
  const scheduled = RELEASE_CHECKS.flatMap((phase) => phase.args[0] === '--test' ? phase.args.slice(1) : []);
  assert.deepEqual(scheduled, FAST_TEST_FILES); assert.deepEqual(scheduled, REQUIRED_TEST_FILES); assert.equal(new Set(scheduled).size, scheduled.length);
  assert.equal(scheduled.some((path) => INTEGRATION_TEST_FILES.includes(path)), false);
  const repositoryTests = (await readdir(join(process.cwd(), 'tests')))
    .filter((name) => name.endsWith('.test.mjs'))
    .map((name) => `tests/${name}`)
    .sort();
  assert.deepEqual([...FAST_TEST_FILES, ...INTEGRATION_TEST_FILES].sort(), repositoryTests);
  await assert.rejects(() => runChecks(process.cwd(), { checks: [{ name: 'duplicate', command: process.execPath, args: ['--test', ...REQUIRED_TEST_FILES, REQUIRED_TEST_FILES[0]] }], output() {} }), /release-check-inventory-invalid/u);
});

test('release checks resolve Windows command launchers before spawning them', async () => {
  const observed = [];
  await runChecks(process.cwd(), { checks: [
    { name: 'OpenSpec probe', command: 'openspec', args: ['--version'], expect: /^1\.8\.0\s*$/u },
    { name: 'npm probe', command: 'npm', args: ['--version'], expect: /^\d+\.\d+\.\d+\s*$/u },
  ], output(value) { observed.push(value); } });
  assert.match(observed[0], /^\[start\] OpenSpec probe/u); assert.match(observed[1], /^\[pass\] OpenSpec probe/u);
  assert.match(observed[2], /^\[start\] npm probe/u); assert.match(observed[3], /^\[pass\] npm probe/u);
});

test('tag input is mandatory in shape and never inferred', () => {
  assert.equal(validateTag('v1.2.3'), 'v1.2.3');
  for (const value of [undefined, '', 'latest', '1.2.3', 'v1', 'refs/tags/v1.2.3']) assert.throws(() => validateTag(value), /invalid-explicit-tag/u);
});

test('release endpoints accept credential-free HTTPS only', () => {
  const https = parseCanonicalEndpoint('https://github.com/Owner/private-repository.git');
  assert.deepEqual({ protocol: https.protocol, host: https.host, repository: https.repository }, { protocol: 'https', host: 'github.com', repository: 'Owner/private-repository.git' });
  assert.equal(https.endpointFingerprint, parseCanonicalEndpoint(https.exactEndpoint).endpointFingerprint);
  for (const unsafe of ['https://token@github.com/Owner/private.git', 'https://user:secret@github.com/Owner/private.git', 'ftp://github.com/Owner/private.git', 'git@github.com:Owner/private.git', 'ssh://git@github.com/Owner/private.git', '/tmp/private.git']) assert.throws(() => parseCanonicalEndpoint(unsafe), /authentication-/u);
  assert.doesNotMatch(JSON.stringify(publicAuthenticationIdentity({ ...https, account: 'owner', route: 'github-cli' })), /private-repository/u);
});

test('credential rejection is distinct from transport and access failure', () => {
  for (const stderr of ['remote: Invalid username or token.', 'fatal: Authentication failed', 'HTTP 401 Bad credentials']) assert.equal(classifyAuthenticationFailure({ stderr }), 'authentication-credential-rejected');
  for (const stderr of ['', 'unable to connect to named pipe', 'repository not found', 'permission denied']) assert.equal(classifyAuthenticationFailure({ stderr }), 'authentication-access-failed');
});

function status(login = 'verified-owner', tokenSource = 'keyring', extra = []) {
  return JSON.stringify({ hosts: { 'github.com': [{ state: 'success', active: true, host: 'github.com', login, tokenSource, gitProtocol: 'https' }, ...extra] } });
}

test('a saved secure GitHub CLI login is verified and reused', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git'); const calls = [];
  const selected = await discoverGitHubCliAuthentication(endpoint, { cwd: root, run: async (command, args) => {
    calls.push([command, ...args]);
    if (args[0] === 'auth' && args[1] === 'status') return { status: 0, stdout: status(), stderr: '' };
    if (args[0] === 'api') return { status: 0, stdout: 'verified-owner\n', stderr: '' };
    if (args[0] === 'auth' && args[1] === 'token') return { status: 0, stdout: 'SENTINEL_GH_TOKEN\n', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  }, attended: true, confirmLogin: async () => assert.fail('saved login must not prompt') });
  assert.deepEqual({ account: selected.account, route: selected.route }, { account: 'verified-owner', route: 'github-cli' });
  assert.equal(calls.some((call) => call.includes('login')), false);
});

test('GitHub CLI protected hosts file is accepted and unsafe file sources are rejected', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const config = join(root, 'gh-config'); const hosts = join(config, 'hosts.yml');
  const runStatus = (tokenSource) => async (command, args) => {
    if (args[0] === 'auth' && args[1] === 'status') return { status: 0, stdout: status('verified-owner', tokenSource), stderr: '' };
    if (args[0] === 'api') return { status: 0, stdout: 'verified-owner\n', stderr: '' };
    if (args[0] === 'auth' && args[1] === 'token') return { status: 0, stdout: 'SENTINEL_GH_TOKEN\n', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  };
  const common = { cwd: root, env: { ...process.env, GH_CONFIG_DIR: config }, resolveFile: async (path) => path, effectiveUserId: 1001 };
  const selected = await discoverGitHubCliAuthentication(endpoint, { ...common, run: runStatus(hosts), inspectFile: async () => ({ uid: 1001, mode: 0o100600 }) });
  assert.equal(selected.account, 'verified-owner');
  for (const [tokenSource, metadata] of [[hosts, { uid: 1002, mode: 0o100600 }], [hosts, { uid: 1001, mode: 0o100640 }], [join(root, 'other', 'hosts.yml'), { uid: 1001, mode: 0o100600 }]]) {
    await assert.rejects(
      () => discoverGitHubCliAuthentication(endpoint, { ...common, run: runStatus(tokenSource), inspectFile: async () => metadata }),
      /authentication-storage-unsafe/u,
    );
  }
});

test('missing and incompatible GitHub CLI installations have distinct guidance', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  await assert.rejects(
    () => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: async () => { throw Object.assign(new Error('spawn gh ENOENT'), { code: 'ENOENT' }); } }),
    (error) => error.code === 'authentication-github-cli-missing' && /Install GitHub CLI/u.test(error.details.guidance),
  );
  await assert.rejects(
    () => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: async () => ({ status: 1, stdout: '', stderr: 'unknown flag: --json\n\nUsage: gh auth status [flags]\n' }) }),
    (error) => error.code === 'authentication-github-cli-unsupported' && /--json and --active/u.test(error.details.guidance),
  );
});

test('attended login requires confirmation and accepts only secure persistence', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git'); let statusCalls = 0; const calls = [];
  const selected = await discoverGitHubCliAuthentication(endpoint, { cwd: root, attended: true, confirmLogin: async () => 'yes', run: async (command, args) => {
    calls.push([command, ...args]);
    if (args[0] === 'auth' && args[1] === 'status') return { status: 0, stdout: statusCalls++ ? status() : JSON.stringify({ hosts: {} }), stderr: '' };
    if (args[0] === 'auth' && args[1] === 'login') return { status: 0, stdout: '', stderr: '' };
    if (args[0] === 'api') return { status: 0, stdout: 'verified-owner\n', stderr: '' };
    if (args[0] === 'auth' && args[1] === 'token') return { status: 0, stdout: 'SENTINEL_GH_TOKEN\n', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  } });
  assert.equal(selected.account, 'verified-owner');
  assert.ok(calls.some((call) => call.join(' ') === 'gh auth login --hostname github.com --git-protocol https --web'));
});

test('unsafe, headless, declined, and ambiguous GitHub CLI states fail closed', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const statusRun = (body) => async (command, args) => args[1] === 'status' ? { status: 0, stdout: body, stderr: '' } : { status: 1, stdout: '', stderr: '' };
  await assert.rejects(() => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: statusRun(JSON.stringify({ hosts: {} })), attended: false }), /authentication-headless-login-required/u);
  await assert.rejects(() => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: statusRun(JSON.stringify({ hosts: {} })), attended: true, confirmLogin: async () => 'no' }), /authentication-login-declined/u);
  await assert.rejects(() => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: statusRun(status('owner', '/tmp/hosts.yml')), attended: true }), /authentication-storage-unsafe/u);
  await assert.rejects(() => discoverGitHubCliAuthentication(endpoint, { cwd: root, run: statusRun(status('one', 'keyring', [{ state: 'success', active: false, host: 'github.com', login: 'two', tokenSource: 'keyring', gitProtocol: 'https' }])), attended: true }), /authentication-ambiguous/u);
});

test('plaintext fallback removes only the login created by this invocation', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git'); let statusCalls = 0; const calls = [];
  await assert.rejects(() => discoverGitHubCliAuthentication(endpoint, { cwd: root, attended: true, confirmLogin: async () => 'yes', run: async (command, args) => {
    calls.push([command, ...args]);
    if (args[0] === 'auth' && args[1] === 'status') return { status: 0, stdout: statusCalls++ ? status('new-owner', '/tmp/hosts.yml') : JSON.stringify({ hosts: {} }), stderr: '' };
    if (args[0] === 'auth' && ['login', 'logout'].includes(args[1])) return { status: 0, stdout: '', stderr: '' };
    return { status: 1, stdout: '', stderr: '' };
  } }), /authentication-storage-unsafe/u);
  assert.ok(calls.some((call) => call.join(' ') === 'gh auth logout --hostname github.com --user new-owner'));
});

test('sealed GitHub CLI credential state is transient and repository scoped', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  const secret = 'SENTINEL_RELEASE_SECRET';
  const context = await sealAuthenticationContext(endpoint, { protocol: 'https', host: 'github.com', account: 'owner', route: 'github-cli', secret });
  const options = authenticationGitOptions(context);
  assert.ok(context.socketPath); assert.doesNotMatch(JSON.stringify(options.config), new RegExp(secret, 'u')); assert.doesNotMatch(JSON.stringify(publicAuthenticationIdentity(context)), /private\.git|SENTINEL/u);
  assert.ok(options.config.includes('credential.useHttpPath=true'));
  assert.deepEqual(sanitizeAuthenticationDetails({ host: 'github.com', endpoint: endpoint.exactEndpoint, endpointFingerprint: endpoint.endpointFingerprint, stderr: secret, credential: secret, tokenSource: '/tmp/hosts.yml', route: 'github-cli' }), { host: 'github.com', endpointFingerprint: endpoint.endpointFingerprint, route: 'github-cli' });
  for (const key of ['GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS']) assert.equal(options.env[key], undefined);
  assertAuthenticationStable(context, { ...context });
  assert.throws(() => assertAuthenticationStable(context, { ...context, account: 'other' }), (error) => error.code === 'authentication-drift' && !JSON.stringify(error).includes(secret));
  const drifted = await sealAuthenticationContext(endpoint, { protocol: 'https', host: 'github.com', account: 'other', route: 'github-cli', secret });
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

test('credential server preserves half-open responses and contains client EPIPE', async () => {
  const endpoint = parseCanonicalEndpoint('https://github.com/Owner/private.git');
  let serverOptions; let response;
  class FakeSocket extends EventEmitter {
    setEncoding() {}
    end(value) { response = value; this.emit('error', Object.assign(new Error('broken pipe'), { code: 'EPIPE' })); }
  }
  class FakeServer extends EventEmitter {
    constructor(listener) { super(); this.listener = listener; }
    listen(_path, ready) {
      const socket = new FakeSocket(); this.listener(socket);
      socket.emit('data', JSON.stringify({ operation: 'get', protocol: 'https', host: 'github.com', path: 'Owner/private.git' }));
      socket.emit('end'); ready();
    }
    close(done) { done(); }
  }
  const context = await sealAuthenticationContext(endpoint, { protocol: 'https', host: 'github.com', account: 'owner', route: 'github-cli', secret: 'SENTINEL_RELEASE_SECRET' }, {
    createServerImpl(options, listener) { serverOptions = options; return new FakeServer(listener); },
  });
  assert.deepEqual(serverOptions, { allowHalfOpen: true });
  assert.equal(response, 'username=owner\npassword=SENTINEL_RELEASE_SECRET\n\n');
  await context.cleanup();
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
  assert.deepEqual(await selectReleaseTag(fixture.path, { output: (line) => output.push(line), authentication: fixture.authentication }), { base: 'v0.3.0', bump: 'minor', tag: 'v0.4.0' });
  assert.match(output.join('\n'), /canonical v0\.3\.0[\s\S]*policy minor[\s\S]*candidate v0\.4\.0/u);
  assert.equal((await selectReleaseTag(fixture.path, { bump: 'patch', output() {}, authentication: fixture.authentication })).tag, 'v0.3.1');
  assert.equal((await selectReleaseTag(fixture.path, { bump: 'major', output() {}, authentication: fixture.authentication })).tag, 'v1.0.0');
  const missing = await repo('version-missing');
  await assert.rejects(() => selectReleaseTag(missing.path, { output() {}, authentication: missing.authentication }), /canonical-version-missing/u);
  const malformed = await repo('version-malformed');
  run(malformed.path, 'git', 'tag', '-a', 'vnext', '-m', 'bad version');
  run(malformed.path, 'git', 'push', '-q', 'origin', 'refs/tags/vnext:refs/tags/vnext');
  await assert.rejects(() => selectReleaseTag(malformed.path, { output() {}, authentication: malformed.authentication }), /canonical-version-malformed/u);
});

test('source-facing setup documents retain automatic release selection', async () => {
  await validateAutomaticReleaseSelector(process.cwd());
  const fixture = join(root, 'selector-missing');
  const selectors = new Map([
    ['README.md', 'authenticated source-free commands\n'],
    ['.openspec-kit/README.md', 'newest canonical stable annotated tag, selected automatically\n'],
    ['docs/getting-started.md', 'git/matching-refs/tags/v\nosgk-bootstrap?ref=$OSGK_COMMIT\ngit hash-object\n'],
    ['docs/toolkit-setup.md', 'highest stable SemVer annotated tag once\n'],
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
  assert.match(command, /error\.code !== 'authentication-credential-rejected'[\s\S]*terminalLoginConfirmation[\s\S]*gh', \['auth', 'login'[\s\S]*assertAuthenticationStable[\s\S]*discoverCanonicalVersion/u);
});

test('Pi release binding rejects the stale-extension regression without publication fixtures', () => {
  const source = 'git:github.com/Domestic0641/openspec-governance-kit'; const candidateTag = 'v9.8.7';
  const protocol = { plugin: { source, tag: candidateTag, installSpec: `${source}@${candidateTag}` } };
  assert.deepEqual(assessPiReleaseBinding({ changedPaths: ['README.md'], candidateTag, protocol }), { changed: false });
  assert.deepEqual(assessPiReleaseBinding({ changedPaths: ['.openspec-kit/pi/package/extensions/index.ts'], candidateTag, protocol, extensionTag: candidateTag }), { changed: true, candidateTag });
  assert.throws(() => assessPiReleaseBinding({ changedPaths: ['package.json'], candidateTag, protocol: { plugin: { ...protocol.plugin, tag: 'v9.8.6', installSpec: `${source}@v9.8.6` } }, extensionTag: candidateTag }), (error) => error.code === 'pi-release-binding-mismatch');
  assert.throws(() => assessPiReleaseBinding({ changedPaths: ['package.json'], candidateTag, protocol: { plugin: { ...protocol.plugin, installSpec: `${source}@v9.8.6` } }, extensionTag: candidateTag }), (error) => error.code === 'pi-release-binding-mismatch');
  assert.throws(() => assessPiReleaseBinding({ changedPaths: ['package.json'], candidateTag, protocol, extensionTag: 'v9.8.6' }), (error) => error.code === 'pi-release-binding-mismatch');
});

test('Pi release mismatch refuses before candidate tag creation', async () => {
  const fixture = await repo('pi-binding-refusal');
  run(fixture.path, 'git', 'tag', '-a', 'v1.0.0', '-m', 'published');
  run(fixture.path, 'git', 'push', '-q', 'origin', 'refs/tags/v1.0.0:refs/tags/v1.0.0');
  await mkdir(join(fixture.path, '.openspec-kit/config'), { recursive: true });
  await mkdir(join(fixture.path, '.openspec-kit/pi/package/extensions'), { recursive: true });
  const source = 'git:github.com/Domestic0641/openspec-governance-kit';
  await writeFile(join(fixture.path, '.openspec-kit/config/pi-isolated-review-protocol.json'), JSON.stringify({ plugin: { source, tag: 'v1.0.0', installSpec: `${source}@v1.0.0` } }));
  await writeFile(join(fixture.path, '.openspec-kit/pi/package/extensions/index.ts'), 'const PLUGIN_TAG = "v1.0.0";\n');
  run(fixture.path, 'git', 'add', '.');
  run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'change Pi extension');
  await assert.rejects(
    () => runRelease({ cwd: fixture.path, tag: 'v1.1.0', baseline: 'v1.0.0', publish: true, checks: fastChecks, authentication: fixture.authentication, confirm: async () => assert.fail('must refuse before confirmation'), output() {} }),
    (error) => error.code === 'pi-release-binding-mismatch',
  );
  assert.equal(run(fixture.path, 'git', 'tag', '--list', 'v1.1.0'), '');
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list', 'v1.1.0'), '');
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
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', checks: fastChecks, authentication: fixture.authentication, output: (line) => output.push(line) });
  assert.equal(result.phase, 'qualified'); assert.equal(run(fixture.path, 'git', 'tag', '--list'), ''); assert.match(output.join('\n'), /No tag created/u); assert.match(output.join('\n'), /Next gate: independent Change Review/u);
  assert.match(output.join('\n'), /endpoint fixture:prepare/u); assert.doesNotMatch(output.join('\n'), new RegExp(fixture.remote.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'), 'u'));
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
    () => runRelease({ cwd: fixture.path, checks, authentication: fixture.authentication, output() {} }),
    (error) => error.code === 'release-check-failed' && error.details.phase === 'release-delta diff integrity' && error.details.command.at(-1) === 'v0.3.0..HEAD',
  );
  assert.equal(run(fixture.path, 'git', 'tag', '--list', 'v0.4.0'), '');
});

test('single-command publication choice leaves stale local candidate untouched when declined', async () => {
  const fixture = await repo('single-command-decline');
  run(fixture.path, 'git', 'tag', '-a', 'v1.2.3', '-m', 'stale'); const stale = run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3');
  await writeFile(join(fixture.path, 'NEXT'), 'next\n'); run(fixture.path, 'git', 'add', '.'); run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next');
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', publish: true, checks: fastChecks, authentication: fixture.authentication, confirm: async () => 'no', output() {} });
  assert.equal(result.phase, 'qualified'); assert.equal(result.state.declined, true); assert.equal(run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3'), stale); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), '');
});

test('single-command exact confirmation replaces a stale local candidate and publishes once', async () => {
  const fixture = await repo('single-command-publish');
  run(fixture.path, 'git', 'tag', '-a', 'v1.2.3', '-m', 'stale');
  await writeFile(join(fixture.path, 'NEXT'), 'next\n'); run(fixture.path, 'git', 'add', '.'); run(fixture.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next');
  const result = await runRelease({ cwd: fixture.path, tag: 'v1.2.3', publish: true, verify: false, checks: fastChecks, authentication: fixture.authentication, confirm: async () => 'yes', output() {} });
  assert.equal(result.phase, 'published'); assert.equal(run(fixture.path, 'git', 'rev-parse', 'refs/tags/v1.2.3^{commit}'), run(fixture.path, 'git', 'rev-parse', 'HEAD')); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v1.2.3');
});

test('dirty, local-conflicting, canonical-conflicting, and failed-phase states fail closed', async () => {
  const dirty = await repo('dirty'); await writeFile(join(dirty.path, 'DIRT'), 'x'); await assert.rejects(() => inspectSource(dirty.path, 'v1.0.0', { authentication: dirty.authentication }), /source-not-clean/u);
  const local = await repo('local-conflict'); run(local.path, 'git', 'tag', '-a', 'v1.0.0', '-m', 'old'); await writeFile(join(local.path, 'NEXT'), 'x'); run(local.path, 'git', 'add', '.'); run(local.path, 'git', '-c', 'user.name=Release Test', '-c', 'user.email=release@example.invalid', 'commit', '-q', '-m', 'next'); await assert.rejects(() => inspectSource(local.path, 'v1.0.0', { authentication: local.authentication }), /local-tag-source-conflict/u);
  const canonical = await repo('canonical-conflict'); run(canonical.path, 'git', 'tag', '-a', 'v1.0.0', '-m', 'published'); run(canonical.path, 'git', 'push', '-q', 'origin', 'refs/tags/v1.0.0:refs/tags/v1.0.0'); const state = await inspectSource(canonical.path, 'v1.0.0', { authentication: canonical.authentication }); await assert.rejects(() => publishCandidate(state, { confirm: async () => 'yes' }), /publication-state-ineligible/u);
  const failed = await repo('failed-check'); await assert.rejects(() => runRelease({ cwd: failed.path, tag: 'v1.0.0', authentication: failed.authentication, checks: [{ name: 'intentional', command: process.execPath, args: ['-e', 'process.stderr.write("actionable");process.exit(7)'] }], output() {} }), (error) => error.code === 'release-check-inventory-invalid' || error.details?.stderr === 'actionable'); assert.equal(run(failed.path, 'git', 'tag', '--list'), '');
  const shallow = join(root, 'shallow'); run(root, 'git', 'clone', '-q', '--depth=1', `file://${canonical.remote}`, shallow); await assert.rejects(() => inspectSource(shallow, 'v1.0.1', { authentication: canonical.authentication }), /source-history-incomplete/u);
  const partial = await repo('partial'); run(partial.path, 'git', 'config', 'remote.origin.promisor', 'true'); run(partial.path, 'git', 'config', 'remote.origin.partialCloneFilter', 'blob:none'); await assert.rejects(() => inspectSource(partial.path, 'v1.0.1', { authentication: partial.authentication }), /source-partial-clone-rejected/u);
});

test('publication requires exact confirmation, contains Git effects, suppresses hooks and follow-tags', async () => {
  const fixture = await repo('publish'); let state = await inspectSource(fixture.path, 'v2.0.0', { authentication: fixture.authentication }); state = await prepareCandidate(state, { checks: fastChecks, output() {} });
  run(fixture.path, 'git', 'tag', '-a', 'v9.9.9', '-m', 'extra'); run(fixture.path, 'git', 'config', 'push.followTags', 'true');
  const hook = join(fixture.path, '.git', 'hooks', 'pre-push'); const marker = join(root, 'hook-ran'); await writeFile(hook, `#!/bin/sh\nprintf ran > '${marker}'\nexit 91\n`, { mode: 0o755 });
  await assert.rejects(() => publishCandidate(state, { confirm: async () => 'approve', verify: false, output() {} }), /publication-not-confirmed/u);
  await assert.rejects(() => publishCandidate(state, { confirm: async () => { run(fixture.path, 'git', 'tag', '-d', 'v2.0.0'); run(fixture.path, 'git', 'tag', '-a', 'v2.0.0', '-m', 'drifted'); return 'yes'; }, verify: false, output() {} }), /publication-identity-drift/u); assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), '');
  run(fixture.path, 'git', 'tag', '-d', 'v2.0.0'); state = await prepareCandidate(await inspectSource(fixture.path, 'v2.0.0', { authentication: fixture.authentication }), { checks: fastChecks, output() {} });
  const result = await publishCandidate(state, { confirm: async () => 'yes', verify: false, output() {} }); assert.deepEqual(result.changed, ['refs/tags/v2.0.0']);
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v2.0.0'); await assert.rejects(() => readFile(marker), /ENOENT/u);
});

test('publication runs readiness once and verifies canonical identity from a fresh clone', async () => {
  const fixture = await repo('post-push'); const marker = join(root, 'readiness-runs'); const output = [];
  const checks = [{ name: 'counted readiness', command: process.execPath, args: ['-e', `require('node:fs').appendFileSync(${JSON.stringify(marker)}, 'run\\n')`] }];
  const result = await runRelease({ cwd: fixture.path, tag: 'v3.0.0', publish: true, checks, authentication: fixture.authentication, confirm: async () => 'yes', output: (line) => output.push(line) });
  assert.equal(await readFile(marker, 'utf8'), 'run\n');
  assert.equal(result.result.tagObject, run(root, 'git', '--git-dir', fixture.remote, 'rev-parse', 'refs/tags/v3.0.0'));
  assert.equal(result.result.commit, run(fixture.path, 'git', 'rev-parse', 'HEAD'));
  assert.equal(result.result.tree, run(fixture.path, 'git', 'rev-parse', 'HEAD^{tree}'));
  assert.match(output.join('\n'), /Canonical verification passed for v3\.0\.0/u);
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v3.0.0');
});

test('nonzero push result reconciles an accepted immutable remote effect', async () => {
  const fixture = await repo('ambiguous-push'); let state = await inspectSource(fixture.path, 'v4.0.0', { authentication: fixture.authentication }); state = await prepareCandidate(state, { checks: fastChecks, output() {} });
  const ambiguousPush = async (...args) => { const accepted = await runCommand(...args); assert.equal(accepted.status, 0); return { ...accepted, status: 73, stderr: 'transport result lost' }; };
  await assert.rejects(() => publishCandidate(state, { confirm: async () => 'yes', verify: false, runPush: ambiguousPush, output() {} }), (error) => error.code === 'publication-result-ambiguous' && error.details.published === true && error.details.actualObject === state.localObject);
  assert.equal(run(root, 'git', '--git-dir', fixture.remote, 'tag', '--list'), 'v4.0.0');
});

test('prompt harness responds immediately and exposes timeout, exit, and cleanup diagnostics', async () => {
  const prompt = await runAtPrompt(process.execPath, ['-e', 'process.stdout.write("Ready: ");process.stdin.once("data",()=>process.exit(0))'], { prompt: 'Ready: ', response: 'yes', timeoutMs: 1000 }); assert.equal(prompt.status, 0); assert.equal(prompt.responded, true);
  await assert.rejects(() => runAtPrompt(process.execPath, ['-e', 'process.stdout.write("waiting");setInterval(()=>{},1000)'], { prompt: 'Never: ', response: 'yes', timeoutMs: 1000 }), (error) => error.message === 'prompt-timeout' && error.output === 'waiting' && error.cleanup === 'process-group-exited');
  const exited = await runAtPrompt(process.execPath, ['-e', 'process.exit(4)'], { prompt: 'Never: ', response: 'yes', timeoutMs: 1000 }); assert.equal(exited.status, 4); assert.equal(exited.responded, false);
});
