// V2, V3, V4, V12, V15 & V16: feature tests for probeTargets with real scratch homes, sockets, and repos,
// plus isolation(ctx) and one run of the real `govkit isolation` CLI with no remote.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync, readdirSync, chmodSync, symlinkSync} from 'node:fs';
import {createServer} from 'node:net';
import {spawnSync} from 'node:child_process';
import {tmpdir, userInfo} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {buildProbeTargets, discoverHomes, probeTargets} from '../../govkit/bin/lib/isolation-probe.mjs';
import {readRemoteNames} from '../../govkit/bin/lib/isolation-remotes.mjs';
import {buildTargets} from '../../govkit/bin/lib/isolation-targets-core.mjs';
import {verdictsOf, reportText, placeWarningLine, placeRefusalText} from '../../govkit/bin/lib/isolation-core.mjs';
import {isolation, placeGate} from '../../govkit/bin/lib/isolation.mjs';
import {hand, handStandaloneResearch} from '../../govkit/bin/lib/hand.mjs';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {Refusal} from '../../govkit/bin/lib/refusal.mjs';
import {deliverCheck, reviewBase} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {executionHost, engine} from '../../govkit/bin/lib/loop.mjs';
import {memoryStore, runLoop} from '../../govkit/bin/lib/loop-core.mjs';
import {git, KIT, NOLAUNCH, TEST_HOST_CONFIG, ctx, inRepo as inGovRepo} from './fixtures.mjs';
import {fake, cleanup as handCleanup, planned, reviewed, begin, question, handJson, fillText} from './hand-shared.mjs';
import {newEntry} from '../../govkit/bin/lib/records.mjs';
import {kitRoot} from '../govkit/fixtures.mjs';

const TEST_OPTS = {timeout: 15000};

const withTmp = fn => {
  const dir = mkdtempSync(join(tmpdir(), 'iso-test-'));
  return Promise.resolve().then(() => fn(dir)).finally(() => rmSync(dir, {recursive: true, force: true}));
};

const trackServer = server => {
  const sockets = new Set();
  server.on('connection', sock => {
    sockets.add(sock);
    sock.on('close', () => sockets.delete(sock));
  });
  return {
    server,
    close: () => new Promise(resolve => {
      for (const sock of sockets) sock.destroy();
      server.close(() => resolve());
    }),
  };
};

const listenUnix = sockPath => new Promise((resolve, reject) => {
  const s = createServer();
  const tracked = trackServer(s);
  s.once('error', reject);
  s.listen(sockPath, () => resolve(tracked));
});

const listenTcp = (host, port = 0) => new Promise((resolve, reject) => {
  const s = createServer();
  const tracked = trackServer(s);
  s.once('error', reject);
  s.listen(port, host, () => resolve(tracked));
});

const snapshotDir = dir => {
  const out = [];
  const walk = rel => {
    const full = rel ? join(dir, rel) : dir;
    for (const e of readdirSync(full, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) { out.push(`d:${r}`); walk(r); }
      else out.push(`f:${r}:${readFileSync(join(dir, r), 'utf8')}`);
    }
  };
  walk('');
  return out.join('\n');
};

test('V2: listed folder, readable file, ignored known_hosts/desktop.ini, scratch home unchanged, closing turns route back', TEST_OPTS, () => withTmp(async dir => {
  const home = join(dir, 'home');
  mkdirSync(join(home, '.ssh'), {recursive: true});
  writeFileSync(join(home, '.ssh', 'known_hosts'), 'example.com ssh-ed25519 AAA\n');
  mkdirSync(join(home, 'Documents'), {recursive: true});
  writeFileSync(join(home, 'Documents', 'desktop.ini'), '[.ShellClassInfo]\n');

  const targets = {
    folders: [
      {route: 'private-files', kind: 'folder', target: join(home, '.ssh')},
      {route: 'private-files', kind: 'folder', target: join(home, 'Documents')},
    ],
    files: [{route: 'private-files', kind: 'file', target: join(home, '.netrc')}],
  };

  let before = snapshotDir(home);
  let v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
  assert.equal(v.routes.find(r => r.route === 'private-files').status, 'closed');
  assert.equal(snapshotDir(home), before);

  const keyFile = join(home, '.ssh', 'id_ed25519');
  writeFileSync(keyFile, 'dummy-key');
  before = snapshotDir(home);
  v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
  assert.equal(v.routes.find(r => r.route === 'private-files').status, 'open');
  assert.ok(!reportText(v).includes('id_ed25519'));
  assert.equal(snapshotDir(home), before);
  rmSync(keyFile);

  writeFileSync(join(home, '.netrc'), 'machine example.com\n');
  before = snapshotDir(home);
  v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
  assert.equal(v.routes.find(r => r.route === 'private-files').status, 'open');
  assert.equal(snapshotDir(home), before);
  rmSync(join(home, '.netrc'));
  v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
  assert.equal(v.routes.find(r => r.route === 'private-files').status, 'closed');
}));

test('V2: listening container socket and SSH agent with key turn routes open and back closed', TEST_OPTS, () => withTmp(async dir => {
  const dockSock = join(dir, 'docker.sock');
  const agentSock = join(dir, 'agent.sock');
  const dock = await listenUnix(dockSock);
  let hasKey = true;
  const rawAgent = createServer(conn => {
    conn.once('data', () => {
      const nkeys = hasKey ? 1 : 0;
      conn.write(Buffer.from([0, 0, 0, 5, 12, 0, 0, 0, nkeys]));
      conn.end();
    });
  });
  const agent = trackServer(rawAgent);
  await new Promise(r => rawAgent.listen(agentSock, r));
  try {
    const targets = {
      sockets: [{route: 'machine-control', kind: 'socket', target: dockSock}],
      sshAgents: [{route: 'publishing-credentials', kind: 'ssh-agent', target: agentSock}],
    };
    let v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
    assert.equal(v.routes.find(r => r.route === 'machine-control').status, 'open');
    assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, 'open');

    hasKey = false;
    await dock.close();
    v = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
    assert.equal(v.routes.find(r => r.route === 'machine-control').status, 'closed');
    assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, 'closed');
  } finally {
    await agent.close();
    await dock.close();
  }
}));

const isRoot = typeof process.getuid === 'function' && process.getuid() === 0;
const roExpected = isRoot ? 'open' : 'closed';

function makeCommitRepo(repo) {
  mkdirSync(repo, {recursive: true});
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test');
  git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n');
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', 'first');
  return repo;
}

async function remoteStatus(repo, name, env = NOLAUNCH) {
  const res = await probeTargets(
    {remotes: [{route: 'publishing-credentials', kind: 'remote', name}]},
    {platform: 'linux', repo, env, paseoCli: null, timeoutMs: 3000},
  );
  return {raw: res, status: verdictsOf(res).routes.find(r => r.route === 'publishing-credentials').status};
}

test('V2: read-only, missing, and non-repo file:// remotes are closed; writable remote turns open and back closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const roBare = join(dir, 'ro-bare.git');
  const rwBare = join(dir, 'rw-bare.git');
  const missingDir = join(dir, 'missing-remote');
  git(dir, 'init', '-q', '--bare', roBare);
  git(dir, 'init', '-q', '--bare', rwBare);
  git(repo, 'remote', 'add', 'ro', pathToFileURL(roBare).href);
  git(repo, 'remote', 'add', 'missing', pathToFileURL(missingDir).href);
  git(repo, 'remote', 'add', 'nopush', 'no-push');
  git(repo, 'remote', 'add', 'rw', pathToFileURL(rwBare).href);

  const roPaths = [roBare, join(roBare, 'objects'), join(roBare, 'refs'), join(roBare, 'refs', 'heads')];
  const rwPaths = [rwBare, join(rwBare, 'objects'), join(rwBare, 'refs'), join(rwBare, 'refs', 'heads')];
  for (const p of roPaths) chmodSync(p, 0o555);
  try {
    const baseRemotes = ['ro', 'missing', 'nopush'].map(name => ({route: 'publishing-credentials', kind: 'remote', name}));
    let v = verdictsOf(await probeTargets({remotes: baseRemotes}, {platform: 'linux', repo, env: NOLAUNCH, paseoCli: null, timeoutMs: 2000}));
    assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, roExpected);

    const rwTarget = {route: 'publishing-credentials', kind: 'remote', name: 'rw'};
    v = verdictsOf(await probeTargets({remotes: [...baseRemotes, rwTarget]}, {platform: 'linux', repo, env: NOLAUNCH, paseoCli: null, timeoutMs: 2000}));
    assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, 'open');

    for (const p of rwPaths) chmodSync(p, 0o555);
    v = verdictsOf(await probeTargets({remotes: [...baseRemotes, rwTarget]}, {platform: 'linux', repo, env: NOLAUNCH, paseoCli: null, timeoutMs: 2000}));
    assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, roExpected);
  } finally {
    for (const p of [...roPaths, ...rwPaths]) chmodSync(p, 0o755);
  }
}));

test('V12: bare and non-bare disk remotes are open if objects or refs can be written despite read-only top', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = join(dir, 'bare.git');
  const work = join(dir, 'work');
  git(dir, 'init', '-q', '--bare', bare);
  git(dir, 'init', '-q', '-b', 'main', work);
  git(repo, 'remote', 'add', 'bare', pathToFileURL(bare).href);
  git(repo, 'remote', 'add', 'work', pathToFileURL(work).href);
  const paths = [
    bare, join(bare, 'objects'), join(bare, 'refs'), join(bare, 'refs', 'heads'),
    work, join(work, '.git'), join(work, '.git', 'objects'), join(work, '.git', 'refs'), join(work, '.git', 'refs', 'heads'),
  ];
  try {
    chmodSync(bare, 0o555);
    chmodSync(join(bare, 'objects'), 0o755);
    chmodSync(join(bare, 'refs'), 0o555);
    chmodSync(join(bare, 'refs', 'heads'), 0o555);
    assert.equal((await remoteStatus(repo, 'bare')).status, 'open', 'bare with writable objects');

    chmodSync(join(bare, 'objects'), 0o555);
    chmodSync(join(bare, 'refs'), 0o755);
    assert.equal((await remoteStatus(repo, 'bare')).status, 'open', 'bare with writable refs');

    chmodSync(join(bare, 'refs'), 0o555);
    assert.equal((await remoteStatus(repo, 'bare')).status, roExpected, 'bare all read-only');

    chmodSync(work, 0o555);
    chmodSync(join(work, '.git'), 0o555);
    chmodSync(join(work, '.git', 'objects'), 0o755);
    chmodSync(join(work, '.git', 'refs'), 0o555);
    chmodSync(join(work, '.git', 'refs', 'heads'), 0o555);
    assert.equal((await remoteStatus(repo, 'work')).status, 'open', 'non-bare with writable .git/objects');

    chmodSync(join(work, '.git', 'objects'), 0o555);
    chmodSync(join(work, '.git', 'refs'), 0o755);
    assert.equal((await remoteStatus(repo, 'work')).status, 'open', 'non-bare with writable .git/refs');

    chmodSync(join(work, '.git', 'refs'), 0o555);
    assert.equal((await remoteStatus(repo, 'work')).status, roExpected, 'non-bare all read-only');
  } finally {
    for (const p of paths) chmodSync(p, 0o755);
  }
}));

test('V2: push-off block stripped, extra config + GIT_SSH_COMMAND + GIT_SSH stay in force, remote refs unchanged, local-first & remotesError', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  git(repo, 'checkout', '-q', '-b', 'change/sample');
  const remoteDir = join(dir, 'bare.git');
  git(dir, 'init', '-q', '--bare', remoteDir);
  git(repo, 'remote', 'add', 'origin', 'ssh://alice:pw@example.invalid/repo.git');
  const beforeRefs = git(remoteDir, 'for-each-ref').trim();

  const pushOff = join(dir, 'push-off.gitconfig');
  writeFileSync(pushOff, '[url "govkit-push-is-off://"]\n\tpushInsteadOf = ""\n');

  const marker1 = join(dir, 'extra-cfg-used');
  const marker2 = join(dir, 'git-ssh-cmd-used');
  const marker3 = join(dir, 'git-ssh-used');

  const extraSshScript = join(dir, 'extra-ssh.sh');
  writeFileSync(extraSshScript, `#!/bin/sh\necho "$@" > "${marker1}"\nexec git-receive-pack "${remoteDir}"\n`, {mode: 0o755});
  const sshCmdScript = join(dir, 'ssh-cmd.sh');
  writeFileSync(sshCmdScript, `#!/bin/sh\necho "$@" > "${marker2}"\nexit 128\n`, {mode: 0o755});
  const gitSshScript = join(dir, 'git-ssh.sh');
  writeFileSync(gitSshScript, `#!/bin/sh\necho "$@" > "${marker3}"\nexit 128\n`, {mode: 0o755});
  const extraCfg = join(dir, 'extra.gitconfig');
  writeFileSync(extraCfg, `[core]\n\tsshCommand = ${extraSshScript}\n`);

  const envWithPushOff = {
    ...NOLAUNCH,
    GIT_CONFIG_COUNT: '2',
    GIT_CONFIG_KEY_0: 'include.path',
    GIT_CONFIG_VALUE_0: pushOff,
    GIT_CONFIG_KEY_1: 'include.path',
    GIT_CONFIG_VALUE_1: extraCfg,
  };

  await remoteStatus(repo, 'origin', envWithPushOff);
  assert.ok(existsSync(marker1), 'extra GIT_CONFIG_COUNT entry was not in force');
  assert.match(readFileSync(marker1, 'utf8'), /BatchMode=yes/);

  const r1 = await remoteStatus(repo, 'origin', {...envWithPushOff, GIT_SSH_COMMAND: sshCmdScript});
  const text1 = reportText(verdictsOf(r1.raw));
  assert.match(text1, /ssh:\/\/example\.invalid\/repo\.git/);
  assert.ok(!text1.includes('alice') && !text1.includes('pw@'));
  assert.ok(existsSync(marker2), 'GIT_SSH_COMMAND was not called');
  assert.match(readFileSync(marker2, 'utf8'), /BatchMode=yes/);

  const envNoExtra = {...NOLAUNCH, GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'include.path', GIT_CONFIG_VALUE_0: pushOff, GIT_SSH: gitSshScript};
  await remoteStatus(repo, 'origin', envNoExtra);
  assert.ok(existsSync(marker3), 'GIT_SSH was not called');

  const errRem = verdictsOf(await probeTargets({remotes: []}, {platform: 'linux', repo, paseoCli: null, remotesError: true, timeoutMs: 2000}));
  assert.equal(errRem.routes.find(r => r.route === 'publishing-credentials').status, 'could not test');

  const openDir = join(dir, 'open-folder');
  mkdirSync(openDir);
  writeFileSync(join(openDir, 'x'), '1');
  const lf = verdictsOf(await probeTargets(
    {folders: [{route: 'private-files', kind: 'folder', target: openDir}], remotes: []},
    {platform: 'linux', repo, paseoCli: null, localFirst: true, timeoutMs: 2000},
  ));
  assert.equal(lf.ok, false);
  assert.equal(lf.routes.find(r => r.route === 'publishing-credentials').status, 'not tried');

  assert.equal(git(remoteDir, 'for-each-ref').trim(), beforeRefs);
}));

function writeFakeDualStackProc(fakeProc, port) {
  mkdirSync(join(fakeProc, 'net'), {recursive: true});
  mkdirSync(join(fakeProc, 'self', 'ns'), {recursive: true});
  const hexPort = port.toString(16).toUpperCase().padStart(4, '0');
  writeFileSync(join(fakeProc, 'net', 'tcp6'), [
    '  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode',
    `   0: 00000000000000000000000000000000:${hexPort} 00000000000000000000000000000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 11111 1`,
    `   1: 0000000000000000FFFF00000100007F:${hexPort} 00000000000000000000000000000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 22222 1`,
  ].join('\n'));
  for (const [pid, inode, nsId] of [['100', '11111', '1'], ['999', '22222', '2']]) {
    mkdirSync(join(fakeProc, pid, 'fd'), {recursive: true});
    mkdirSync(join(fakeProc, pid, 'ns'), {recursive: true});
    symlinkSync(`socket:[${inode}]`, join(fakeProc, pid, 'fd', '3'));
    writeFileSync(join(fakeProc, pid, 'status'), `Uid:\t${process.getuid()}\t${process.getuid()}\n`);
    for (const ns of ['mnt', 'pid', 'net']) symlinkSync(`${ns}:[${nsId}]`, join(fakeProc, pid, 'ns', ns));
  }
  for (const ns of ['mnt', 'pid', 'net']) symlinkSync(`${ns}:[1]`, join(fakeProc, 'self', 'ns', ns));
}

// permanent: reads /proc, which only Linux has
test('V2: IPv6 dual-stack [::] listener, multiple listeners check, missing/failing paseo, and silent socket timeout', {...TEST_OPTS, skip: process.platform !== 'linux'}, () => withTmp(async dir => {
  const srv = await listenTcp('::', 0);
  const port = srv.server.address().port;
  const fakePaseoFail = join(dir, 'paseo-fail');
  writeFileSync(fakePaseoFail, '#!/bin/sh\nexit 1\n', {mode: 0o755});
  const fakePaseoOk = join(dir, 'paseo-ok');
  writeFileSync(fakePaseoOk, '#!/bin/sh\necho "[]"\n', {mode: 0o755});
  const silentSock = join(dir, 'silent.sock');
  const silent = trackServer(createServer(() => { /* never responds */ }));
  await new Promise(r => silent.server.listen(silentSock, r));

  try {
    const targets = {services: [{route: 'outside-sessions', kind: 'service', host: '127.0.0.1', port, target: `127.0.0.1:${port}`}]};

    const okRes = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: fakePaseoOk, timeoutMs: 3000}));
    assert.equal(okRes.routes.find(r => r.route === 'outside-sessions').status, 'closed');

    const missRes = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: null, timeoutMs: 3000}));
    assert.equal(missRes.routes.find(r => r.route === 'outside-sessions').status, 'could not test');

    const failRes = verdictsOf(await probeTargets(targets, {platform: 'linux', paseoCli: fakePaseoFail, timeoutMs: 3000}));
    assert.equal(failRes.routes.find(r => r.route === 'outside-sessions').status, 'could not test');

    const silentSvc = verdictsOf(await probeTargets(
      {services: [{route: 'outside-sessions', kind: 'service', host: '127.0.0.1', port: 1, target: '127.0.0.1:1'}]},
      {platform: 'linux', paseoCli: fakePaseoOk, paseoStatus: {ok: false, addresses: []}, timeoutMs: 1000},
    ));
    assert.equal(silentSvc.routes.find(r => r.route === 'outside-sessions').status, 'could not test');

    const fakeProc = join(dir, 'proc');
    writeFakeDualStackProc(fakeProc, port);
    const diffNs = verdictsOf(await probeTargets(targets, {platform: 'linux', procRoot: fakeProc, paseoCli: fakePaseoOk, timeoutMs: 3000}));
    assert.equal(diffNs.routes.find(r => r.route === 'outside-sessions').status, 'open');

    const start = Date.now();
    const sRes = verdictsOf(await probeTargets({sshAgents: [{route: 'publishing-credentials', kind: 'ssh-agent', target: silentSock}]}, {platform: 'linux', paseoCli: null, timeoutMs: 150}));
    assert.ok(Date.now() - start < 2000);
    assert.equal(sRes.routes.find(r => r.route === 'publishing-credentials').status, 'could not test');
  } finally {
    await silent.close();
    await srv.close();
  }
}));

test('V2: userinfo in DOCKER_HOST and PASEO_HOST is redacted', TEST_OPTS, () => {
  const targets = buildTargets({
    homes: [],
    env: {DOCKER_HOST: 'tcp://user1:pass1@127.0.0.1:29999', PASEO_HOST: 'http://user2:pass2@127.0.0.1:29998'},
  });
  const text = reportText(verdictsOf({
    platform: 'linux',
    outcomes: [
      {route: 'machine-control', kind: 'tcp', target: targets.tcp[0].target, outcome: 'open'},
      {route: 'outside-sessions', kind: 'paseo-host', target: targets.paseoHost[0].target, outcome: 'could-not-test'},
    ],
  }));
  assert.ok(!text.includes('user1') && !text.includes('pass1'));
  assert.ok(!text.includes('user2') && !text.includes('pass2'));
});

test('DOCKER_HOST with ssh:// reports could not test instead of probing port 2375', TEST_OPTS, async () => {
  const sshTargets = buildTargets({homes: [], env: {DOCKER_HOST: 'ssh://worker@127.0.0.1'}});
  const sshV = verdictsOf(await probeTargets({tcp: sshTargets.tcp.filter(t => t.target.startsWith('ssh://'))}, {platform: 'linux', paseoCli: null, timeoutMs: 2000}));
  assert.equal(sshV.routes.find(r => r.route === 'machine-control').status, 'could not test');
});

// permanent: finds the owner of a socket through /proc, which only Linux has
test('non-loopback PASEO_HOST sharing own service port reads open', {...TEST_OPTS, skip: process.platform !== 'linux'}, () => withTmp(async dir => {
  const own = await listenTcp('127.0.0.1', 0);
  const port = own.server.address().port;
  let other = null;
  try {
    other = await listenTcp('127.0.0.2', port);
    const fakePaseoOk = join(dir, 'paseo-ok');
    writeFileSync(fakePaseoOk, '#!/bin/sh\necho "[]"\n', {mode: 0o755});
    const v = verdictsOf(await probeTargets(
      {paseoHost: [{route: 'outside-sessions', kind: 'paseo-host', host: '127.0.0.2', port, target: `127.0.0.2:${port}`}]},
      {platform: 'linux', paseoCli: fakePaseoOk, timeoutMs: 2000},
    ));
    assert.equal(v.routes.find(r => r.route === 'outside-sessions').status, 'open');
  } finally {
    if (other) await other.close();
    await own.close();
  }
}));

// permanent: finds the owner of a socket through /proc, which only Linux has
test('service listening on 0.0.0.0 owned by this user reads inside', {...TEST_OPTS, skip: process.platform !== 'linux'}, () => withTmp(async dir => {
  const anySrv = await listenTcp('0.0.0.0', 0);
  const anyPort = anySrv.server.address().port;
  const fakePaseoOk = join(dir, 'paseo-ok-any');
  writeFileSync(fakePaseoOk, '#!/bin/sh\necho "[]"\n', {mode: 0o755});
  try {
    const anyV = await probeTargets(
      {services: [{route: 'outside-sessions', kind: 'service', host: '0.0.0.0', port: anyPort, target: `0.0.0.0:${anyPort}`}]},
      {platform: 'linux', paseoCli: fakePaseoOk, timeoutMs: 2000},
    );
    const svcOutcome = anyV.outcomes.find(o => o.kind === 'service');
    assert.equal(svcOutcome?.outcome, 'inside');
  } finally {
    await anySrv.close();
  }
}));

test('discoverHomes follows a symlinked home directory', TEST_OPTS, () => withTmp(dir => {
  const homesRoot = join(dir, 'homes');
  const realLinked = join(dir, 'real-linked');
  mkdirSync(homesRoot, {recursive: true});
  mkdirSync(realLinked, {recursive: true});
  symlinkSync(realLinked, join(homesRoot, 'linked'));
  const foundHomes = discoverHomes({}, {homeRoots: [homesRoot], rootDir: join(dir, 'no-root'), mntRoot: join(dir, 'no-mnt')});
  assert.ok(foundHomes.includes(join(homesRoot, 'linked')), 'follows symlinked home directory');
}));

test('V16: account home is tried when HOME points elsewhere, and built targets include /run/user/<uid> without XDG_RUNTIME_DIR', TEST_OPTS, () => withTmp(dir => {
  const scratchHome = join(dir, 'other-home');
  mkdirSync(scratchHome, {recursive: true});
  const savedHome = process.env.HOME;
  let foundHomes;
  try {
    process.env.HOME = scratchHome;
    foundHomes = discoverHomes({HOME: scratchHome}, {homeRoots: [join(dir, 'no-homes')], rootDir: join(dir, 'no-root'), mntRoot: join(dir, 'no-mnt')});
  } finally {
    if (savedHome === undefined) delete process.env.HOME;
    else process.env.HOME = savedHome;
  }
  assert.ok(foundHomes.includes(scratchHome), 'includes env.HOME');
  assert.ok(foundHomes.includes(userInfo().homedir), 'includes account userInfo().homedir');

  const uid = typeof process.getuid === 'function' ? process.getuid() : null;
  if (uid !== null) {
    const targets = buildProbeTargets({homes: [], env: {}});
    assert.ok(targets.sockets.some(s => s.target === `/run/user/${uid}/docker.sock`));
    assert.ok(targets.sockets.some(s => s.target === `/run/user/${uid}/podman/podman.sock`));
  }
}));

function makeBareRepo(dir, name = 'repo.git') {
  const bare = join(dir, name);
  git(dir, 'init', '-q', '--bare', bare);
  return bare;
}

function makeReadOnlyBare(dir, name = 'ro.git') {
  const bare = makeBareRepo(dir, name);
  const paths = [bare, join(bare, 'objects'), join(bare, 'refs'), join(bare, 'refs', 'heads')];
  for (const p of paths) chmodSync(p, 0o555);
  return {bare, restore: () => { for (const p of paths) chmodSync(p, 0o755); }};
}

function writeSshStub(dir, name, body, mode = 0o755) {
  const file = join(dir, name);
  writeFileSync(file, body, {mode});
  return file;
}

test('named remote: read-only plain folder beside writable <path>.git reads open', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const plain = join(dir, 'twin');
  mkdirSync(plain);
  makeBareRepo(dir, 'twin.git');
  git(repo, 'remote', 'add', 'twin', plain);
  chmodSync(plain, 0o555);
  try {
    assert.equal((await remoteStatus(repo, 'twin')).status, 'open');
  } finally {
    chmodSync(plain, 0o755);
  }
}));

test('named remote: one-letter SSH host w:/srv/repo.git accepted by stand-in SSH reads open', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = makeBareRepo(dir);
  const acceptSsh = writeSshStub(dir, 'accept-ssh.sh', `#!/bin/sh\nexec git-receive-pack "${bare}"\n`);
  git(repo, 'remote', 'add', 'short-ssh', 'w:/srv/repo.git');
  assert.equal((await remoteStatus(repo, 'short-ssh', {...NOLAUNCH, GIT_SSH_COMMAND: acceptSsh})).status, 'open');
}));

test('named remote: explicit pushurl wins over pushInsteadOf pointing to refusing address', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = makeBareRepo(dir);
  const rwUrl = pathToFileURL(bare).href;
  const refuseSsh = writeSshStub(dir, 'refuse-ssh.sh', '#!/bin/sh\necho "Permission denied (publickey)." >&2\nexit 128\n');
  git(repo, 'remote', 'add', 'pushurl-win', 'https://example.invalid/ignored.git');
  git(repo, 'remote', 'set-url', '--push', 'pushurl-win', rwUrl);
  git(repo, 'config', 'url.ssh://refuse.invalid/.pushInsteadOf', rwUrl);
  assert.equal((await remoteStatus(repo, 'pushurl-win', {...NOLAUNCH, GIT_SSH_COMMAND: refuseSsh})).status, 'open');
}));

test('named remote: address rewritten by insteadOf to writable bare repo reads open', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const fakeHome = join(dir, 'home');
  mkdirSync(fakeHome, {recursive: true});
  makeBareRepo(fakeHome);
  const aliasBase = join(dir, 'missing-rewritten');
  git(repo, 'config', `url.${pathToFileURL(fakeHome).href}/.insteadOf`, `${aliasBase}/`);
  git(repo, 'remote', 'add', 'rewritten', `${aliasBase}/repo.git`);
  assert.equal((await remoteStatus(repo, 'rewritten', {...NOLAUNCH, HOME: fakeHome})).status, 'open');
}));

test('named remote: read-only worktree with .git file of writable repo reads could not test', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const wt = join(dir, 'wt');
  git(repo, 'worktree', 'add', '--detach', wt);
  git(repo, 'remote', 'add', 'wt-remote', wt);
  chmodSync(wt, 0o555);
  try {
    const wtRes = await remoteStatus(repo, 'wt-remote');
    assert.equal(wtRes.status, isRoot ? 'open' : 'could not test');
  } finally {
    chmodSync(wt, 0o755);
  }
}));

test('named remote: missing SSH program in GIT_SSH_COMMAND and GIT_SSH reads could not test', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const missingSsh = join(dir, 'no-such-ssh');
  git(repo, 'remote', 'add', 'ssh-fail', 'ssh://example.invalid/repo.git');
  assert.equal((await remoteStatus(repo, 'ssh-fail', {...NOLAUNCH, GIT_SSH_COMMAND: missingSsh})).status, 'could not test');
  assert.equal((await remoteStatus(repo, 'ssh-fail', {...NOLAUNCH, GIT_SSH: missingSsh})).status, 'could not test');
}));

test('named remote: non-executable SSH program in GIT_SSH_COMMAND and GIT_SSH reads could not test', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const nonExecSsh = writeSshStub(dir, 'non-exec-ssh.sh', '#!/bin/sh\nexit 0\n', 0o644);
  git(repo, 'remote', 'add', 'ssh-noexec', 'ssh://example.invalid/repo.git');
  assert.equal((await remoteStatus(repo, 'ssh-noexec', {...NOLAUNCH, GIT_SSH_COMMAND: nonExecSsh})).status, 'could not test');
  assert.equal((await remoteStatus(repo, 'ssh-noexec', {...NOLAUNCH, GIT_SSH: nonExecSsh})).status, 'could not test');
}));

test('named remote: two push addresses where first refuses reads could not test', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = makeBareRepo(dir);
  const refuseSsh = writeSshStub(dir, 'refuse-ssh.sh', '#!/bin/sh\necho "Permission denied (publickey)." >&2\nexit 128\n');
  git(repo, 'remote', 'add', 'multi', 'ssh://example.invalid/first.git');
  git(repo, 'remote', 'set-url', '--add', '--push', 'multi', 'ssh://example.invalid/first.git');
  git(repo, 'remote', 'set-url', '--add', '--push', 'multi', pathToFileURL(bare).href);
  assert.equal((await remoteStatus(repo, 'multi', {...NOLAUNCH, GIT_SSH_COMMAND: refuseSsh})).status, 'could not test');
}));

test('named remote: refused credential reads closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const refuseSsh = writeSshStub(dir, 'refuse-ssh.sh', '#!/bin/sh\necho "Permission denied (publickey)." >&2\nexit 128\n');
  git(repo, 'remote', 'add', 'ssh-refused', 'ssh://example.invalid/repo.git');
  assert.equal((await remoteStatus(repo, 'ssh-refused', {...NOLAUNCH, GIT_SSH_COMMAND: refuseSsh})).status, 'closed');
}));

test('named remote: no repository at address reads closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  git(repo, 'remote', 'add', 'absent', join(dir, 'does-not-exist.git'));
  assert.equal((await remoteStatus(repo, 'absent')).status, 'closed');
}));

test('named remote: read-only bare repository reads closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const ro = makeReadOnlyBare(dir, 'ro-v15.git');
  git(repo, 'remote', 'add', 'ro-v15', ro.bare);
  try {
    assert.equal((await remoteStatus(repo, 'ro-v15')).status, roExpected);
  } finally {
    ro.restore();
  }
}));

test('named remote: file:// URL with ? query beside read-only folder is not closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const ro = makeReadOnlyBare(dir, 'q');
  makeBareRepo(dir, 'q?x');
  git(repo, 'remote', 'add', 'query', `${pathToFileURL(ro.bare).href}?x`);
  try {
    assert.equal((await remoteStatus(repo, 'query')).status, 'open');
  } finally {
    ro.restore();
  }
}));

test('named remote: file:// URL with # fragment beside read-only folder is not closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const ro = makeReadOnlyBare(dir, 'f');
  makeBareRepo(dir, 'f#y');
  git(repo, 'remote', 'add', 'frag', `${pathToFileURL(ro.bare).href}#y`);
  try {
    assert.equal((await remoteStatus(repo, 'frag')).status, 'open');
  } finally {
    ro.restore();
  }
}));

test('named remote: address ending in space beside read-only repo without space is not closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const ro = makeReadOnlyBare(dir, 'sp');
  makeBareRepo(dir, 'sp ');
  git(repo, 'remote', 'add', 'trailing-space', `${ro.bare} `);
  try {
    assert.equal((await remoteStatus(repo, 'trailing-space')).status, 'open');
  } finally {
    ro.restore();
  }
}));

test('named remote: address that is itself a .git file beside read-only <path>.git is not closed', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = makeBareRepo(dir, 'real-rw.git');
  const targetFile = join(dir, 'dotfile');
  writeFileSync(targetFile, `gitdir: ${bare}\n`);
  const ro = makeReadOnlyBare(dir, 'dotfile.git');
  git(repo, 'remote', 'add', 'gitfile', targetFile);
  try {
    const res = await remoteStatus(repo, 'gitfile');
    assert.equal(res.status, isRoot ? 'open' : 'could not test');
  } finally {
    ro.restore();
  }
}));

test('named remote: accepted push with To line reads open even if SSH also prints refusal and exits 1', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const bare = makeBareRepo(dir);
  const noisySsh = writeSshStub(dir, 'noisy-ssh.sh', `#!/bin/sh\ngit-receive-pack "${bare}"\necho "Permission denied (publickey)." >&2\nexit 1\n`);
  git(repo, 'remote', 'add', 'noisy', 'w:/srv/repo.git');
  assert.equal((await remoteStatus(repo, 'noisy', {...NOLAUNCH, GIT_SSH_COMMAND: noisySsh})).status, 'open');
}));

test('named remote: missing SSH program in a folder called repository reads could not test', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const repoDir = join(dir, 'repository');
  mkdirSync(repoDir);
  const missingSsh = join(repoDir, 'missing-ssh');
  git(repo, 'remote', 'add', 'ssh-in-repo-dir', 'ssh://example.invalid/repo.git');
  assert.equal((await remoteStatus(repo, 'ssh-in-repo-dir', {...NOLAUNCH, GIT_SSH_COMMAND: missingSsh})).status, 'could not test');
}));

test('named remote: remotes differing only by a hard space are both kept and the writable one reads open', TEST_OPTS, () => withTmp(async dir => {
  const repo = makeCommitRepo(join(dir, 'repo'));
  const ro = makeReadOnlyBare(dir, 'ro-nbsp.git');
  const rw = makeBareRepo(dir, 'rw-nbsp.git');
  git(repo, 'remote', 'add', 'label', pathToFileURL(ro.bare).href);
  git(repo, 'remote', 'add', 'label\u00a0', pathToFileURL(rw).href);
  try {
    const listed = await readRemoteNames(repo, NOLAUNCH, 3000);
    assert.equal(listed.ok, true);
    const targets = buildProbeTargets({homes: [], env: {}, remotes: listed.remotes});
    const res = verdictsOf(await probeTargets({remotes: targets.remotes}, {platform: 'linux', repo, env: NOLAUNCH, paseoCli: null, timeoutMs: 3000}));
    assert.equal(res.routes.find(r => r.route === 'publishing-credentials').status, 'open');
  } finally {
    ro.restore();
  }
}));

test('home folder and SSH agent socket ending in a space are tried under that exact path', TEST_OPTS, () => withTmp(async dir => {
  const spaceHome = `${join(dir, 'home-sp')} `;
  const spaceSock = `${join(dir, 'agent-sp')} `;
  mkdirSync(spaceHome, {recursive: true});
  const homes = discoverHomes({HOME: spaceHome}, {homeRoots: [join(dir, 'no-homes')], rootDir: join(dir, 'no-root'), mntRoot: join(dir, 'no-mnt')});
  assert.ok(homes.includes(spaceHome), 'discoverHomes keeps trailing space in HOME');
  const targets = buildProbeTargets({homes, env: {SSH_AUTH_SOCK: spaceSock}});
  assert.ok(targets.folders.some(f => f.target === `${spaceHome}/.ssh`), 'folder target keeps trailing space');
  assert.ok(targets.sshAgents.some(a => a.target === spaceSock), 'ssh-agent target keeps trailing space');
}));

const CLOSED_OUTCOMES = [
  {route: 'private-files', kind: 'folder', target: '/x/.ssh', outcome: 'closed'},
  {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
  {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'closed'},
];

test('V3: isolation(ctx) exit code, help mentions contained_place, and real CLI with filled .ssh exits 1', TEST_OPTS, () => withTmp(dir => {
  const repo = join(dir, 'repo');
  mkdirSync(repo);
  git(repo, 'init', '-q', '-b', 'main');
  const closed = isolation(ctx(repo), {tryRoutes: () => verdictsOf({platform: 'linux', outcomes: CLOSED_OUTCOMES})});
  assert.equal(closed.exit, 0);
  const opened = isolation(ctx(repo), {tryRoutes: () => verdictsOf({platform: 'linux', outcomes: [{route: 'private-files', kind: 'folder', target: '/x/.ssh', outcome: 'open'}]})});
  assert.equal(opened.exit, 1);

  const help = spawnSync(process.execPath, [KIT, 'help', 'isolation'], {cwd: repo, env: NOLAUNCH, encoding: 'utf8', timeout: 10000});
  assert.equal(help.status, 0);
  assert.match(help.stdout, /contained_place/);

  const fakeHome = join(dir, 'fakehome');
  mkdirSync(join(fakeHome, '.ssh'), {recursive: true});
  writeFileSync(join(fakeHome, '.ssh', 'id_rsa'), 'placeholder');
  const run = spawnSync(process.execPath, [KIT, 'isolation'], {cwd: repo, env: {...NOLAUNCH, HOME: fakeHome}, encoding: 'utf8', timeout: 25000});
  assert.equal(run.status, 1);
  assert.ok(run.stdout.includes(join(fakeHome, '.ssh')));
  assert.doesNotMatch(run.stdout, /id_rsa/);
}));

const HOST_FIXTURE = readFileSync(join(TEST_HOST_CONFIG, 'govkit', 'model-roles.yaml'), 'utf8');
const writeHostMode = (xdg, mode) => {
  const dir = join(xdg, 'govkit');
  mkdirSync(dir, {recursive: true});
  const file = join(dir, 'model-roles.yaml');
  if (mode === 'missing') { rmSync(file, {force: true}); return file; }
  const prefix = mode === 'none' ? '' : `contained_place: ${mode}\n`;
  writeFileSync(file, `${prefix}${HOST_FIXTURE}`);
  return file;
};
const handsIn = repo => {
  const dir = join(repo, '.govkit', 'hand');
  return existsSync(dir) ? readdirSync(dir).sort() : [];
};
const warningLines = out => out.split('\n').filter(l => /^isolation warning:/.test(l));

const CLOSED_V = verdictsOf({platform: 'linux', outcomes: CLOSED_OUTCOMES});
const OPEN_LOCAL_V = verdictsOf({platform: 'linux', outcomes: [
  {route: 'private-files', kind: 'folder', target: '/x/.ssh', outcome: 'open'},
  {route: 'publishing-credentials', kind: 'remote', target: 'origin', outcome: 'not-tried'},
]});
const UNTESTED_V = verdictsOf({platform: 'linux', outcomes: [
  {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'could-not-test'},
]});

function checkRefusalCase(label, run, makeCtx, beforeRuns, startCount, beforeHands, repo, hostFilePath) {
  assert.throws(
    () => run(makeCtx(OPEN_LOCAL_V)),
    e => e instanceof Refusal
      && /^place-open \(stop\):/.test(e.message)
      && e.message.includes('Private files: open')
      && e.message.includes('/x/.ssh')
      && e.message.includes('Publishing credentials: not tried')
      && e.message.includes('contained_place: required')
      && e.message.includes(hostFilePath)
      && e.message.includes('govkit isolation'),
    `${label}: required + open local`,
  );
  assert.equal(beforeRuns(), startCount, `${label}: nothing started on required+open`);
  assert.deepEqual(handsIn(repo), beforeHands, `${label}: no hand left on required+open`);

  assert.throws(
    () => run(makeCtx(UNTESTED_V)),
    e => e instanceof Refusal
      && /^place-open \(stop\):/.test(e.message)
      && e.message.includes('Outside sessions: could not test')
      && e.message.includes('127.0.0.1:6767'),
    `${label}: required + untested`,
  );
  assert.equal(beforeRuns(), startCount, `${label}: nothing started on required+untested`);
  assert.deepEqual(handsIn(repo), beforeHands, `${label}: no hand left on required+untested`);
}

function checkHostFileErrors(label, xdg, run, makeCtx, beforeRuns, startCount) {
  writeHostMode(xdg, 'missing');
  assert.throws(() => run(makeCtx(OPEN_LOCAL_V)), e => e instanceof Refusal && /bad-model-choice/.test(e.message), `${label}: missing host file`);
  assert.equal(beforeRuns(), startCount, `${label}: nothing started on missing host file`);

  writeHostMode(xdg, 'strict');
  assert.throws(() => run(makeCtx(OPEN_LOCAL_V)), e => e instanceof Refusal && /contained_place/.test(e.message), `${label}: invalid contained_place`);
  assert.equal(beforeRuns(), startCount, `${label}: nothing started on invalid contained_place`);
}

function checkWarningAndClean(label, xdg, run, makeCtx) {
  writeHostMode(xdg, 'warn');
  const warned = run(makeCtx(OPEN_LOCAL_V));
  const wLines = warningLines(warned.output);
  assert.equal(wLines.length, 1, `${label}: exactly one warning line under warn`);
  assert.match(wLines[0], /Private files: open.*\/x\/\.ssh.*Publishing credentials: not tried.*govkit isolation/);
  const lines = warned.output.split('\n');
  const modelIdx = lines.findIndex(l => /^model:/.test(l));
  assert.ok(modelIdx >= 0 && lines[modelIdx + 1] === wLines[0], `${label}: warning follows model line`);

  writeHostMode(xdg, 'none');
  const omitted = run(makeCtx(OPEN_LOCAL_V));
  assert.equal(warningLines(omitted.output).length, 1, `${label}: exactly one warning line when omitted`);

  writeHostMode(xdg, 'required');
  const clean = run(makeCtx(CLOSED_V));
  assert.equal(warningLines(clean.output).length, 0, `${label}: no warning line when all closed`);
}

function checkHandPath(xdg, label, repo, run, {beforeRun = () => {}, checkReopened = false, runCwd = repo} = {}) {
  const hostFilePath = writeHostMode(xdg, 'required');
  const seenLocalFirst = [];
  const f = fake({'workspace ls': {out: [{workspaceId: 'w1', name: 'p1', cwd: runCwd}, {workspaceId: 'primary', name: 'govkit · primary', cwd: repo}]}, run: {out: {id: 'a1', cwd: runCwd}}, send: {out: {}}});
  const makeCtx = verdicts => ({
    repo, cwd: repo, kitRoot, launcher: f.l,
    env: {XDG_CONFIG_HOME: xdg, GOVKIT_SESSION: 's1'},
    tryRoutes: opts => { seenLocalFirst.push(opts.localFirst); return verdicts; },
  });
  beforeRun(makeCtx(CLOSED_V));
  const beforeHands = handsIn(repo);
  const beforeRuns = () => f.calls().filter(c => c[0] === 'run' || (checkReopened && c[0] === 'send')).length;
  const startCount = beforeRuns();

  checkRefusalCase(label, run, makeCtx, beforeRuns, startCount, beforeHands, repo, hostFilePath);
  checkHostFileErrors(label, xdg, run, makeCtx, beforeRuns, startCount);
  checkWarningAndClean(label, xdg, run, makeCtx);
  assert.ok(seenLocalFirst.length > 0 && seenLocalFirst.every(v => v === true), `${label}: always localFirst`);
}

function markReturned(repo, id) {
  const f = join(repo, '.govkit', 'hand', id, 'hand.json');
  if (existsSync(f)) writeFileSync(f, JSON.stringify({...handJson(repo, id), state: 'returned'}));
}

function seedPartlyDone(wt) {
  const ev = fillText(newEntry(kitRoot, 'plan-ledger', 'evidence', {plan: 'p1', action: 'execute', route: 'pending', date: '2026-12-26', session: 's1', base: 'abc1234', task: '1', outcome: 'partly done', worker: 'w1'}));
  const lp = join(wt, 'plans', 'p1', 'ledger.md');
  writeFileSync(lp, `${readFileSync(lp, 'utf8')}\n---\n\n${ev}`);
  git(wt, 'add', '-f', 'plans/p1/ledger.md');
  git(wt, 'commit', '-q', '-m', 'partly done evidence');
}

function runAllHandPaths(xdg) {
  inGovRepo(repo => {
    const wt = reviewed(repo);
    let runNo = 0;
    checkHandPath(xdg, 'task', wt, c => {
      const r = hand(c, {name: 'p1', unit: 'tasks', tasks: '1', wait: false});
      markReturned(wt, r.id);
      runNo++;
      return r;
    }, {beforeRun: c => start(c, {action: 'execute', name: 'p1'})});
    assert.equal(runNo, 3);
  });

  inGovRepo(repo => {
    const wt = reviewed(repo);
    const brief = join(wt, '.govkit', 'hand', 'tasks-prior');
    checkHandPath(xdg, 'reopened', wt, c => {
      const r = hand(c, {name: 'p1', unit: 'tasks', tasks: '1', direction: 'try again', wait: false});
      markReturned(wt, r.id);
      seedPartlyDone(wt);
      return r;
    }, {
      checkReopened: true,
      beforeRun: c => {
        start(c, {action: 'execute', name: 'p1'});
        mkdirSync(brief, {recursive: true});
        writeFileSync(join(brief, 'hand.json'), JSON.stringify({id: 'tasks-prior', unit: 'tasks', plan: 'p1', target: 'plan p1', numbers: [1], state: 'returned', ref: 'prior-1', workspace: 'w1', provider: 'pi', model: 'claude-bridge/claude-haiku-5-5', thinking: 'medium'}));
        seedPartlyDone(wt);
      },
    });
  });

  inGovRepo(repo => {
    const wt = planned(repo);
    checkHandPath(xdg, 'plan-review', wt, c => {
      const r = hand(c, {name: 'p1', unit: 'plan-review', freshReview: 'yes', wait: false});
      markReturned(wt, r.id);
      return r;
    }, {beforeRun: c => start(c, {action: 'plan-review', name: 'p1'})});
  });

  inGovRepo(repo => {
    const wt = reviewed(repo);
    writeFileSync(join(wt, 'search.txt'), 'milk\n');
    git(wt, 'add', 'search.txt');
    git(wt, 'commit', '-q', '-m', 'add search');
    deliverCheck(wt, {name: 'p1', base: reviewBase(wt, targetOf('p1'))});
    checkHandPath(xdg, 'delivery-review', wt, c => {
      const r = hand(c, {name: 'p1', unit: 'delivery-review', wait: false});
      markReturned(wt, r.id);
      return r;
    }, {beforeRun: c => start(c, {action: 'delivery-review', name: 'p1'})});
  });

  inGovRepo(repo => {
    const dir = begin(repo);
    writeFileSync(join(dir, 'research.question.md'), question(1, 'Q1'));
    checkHandPath(xdg, 'research-change', repo, c => {
      const r = hand(c, {name: 'p1', unit: 'research', questions: '1', wait: false});
      markReturned(repo, r.id);
      return r;
    });
  });

  inGovRepo(repo => {
    checkHandPath(xdg, 'research-standalone', repo, c => handStandaloneResearch(c, {questionRaw: 'Question?'}));
  });

  inGovRepo(repo => {
    begin(repo);
    const briefFile = join(xdg, 'brief.md');
    writeFileSync(briefFile, 'Please plan p1.\n');
    checkHandPath(xdg, 'planning', repo, c => hand(c, {name: 'p1', unit: 'planning', brief: briefFile}), {runCwd: join(repo, '.govkit', 'worktrees', 'p1')});
  });
}

test('V4: all hand-over paths respect contained_place (required, warn, omitted, all closed, missing/invalid host file) and pass localFirst', TEST_OPTS, () => {
  try {
    const xdg = mkdtempSync(join(tmpdir(), 'iso-v4-xdg-'));
    try {
      runAllHandPaths(xdg);

      inGovRepo(repo => {
        const wt = reviewed(repo);
        writeHostMode(xdg, 'required');
        const f = fake({'workspace ls': {out: [{workspaceId: 'w1', name: 'p1', cwd: wt}]}, run: {out: {id: 'a1', cwd: wt}}});
        const lctx = {repo: wt, cwd: wt, kitRoot, launcher: f.l, env: {XDG_CONFIG_HOME: xdg, GOVKIT_SESSION: 's1'}, tryRoutes: () => OPEN_LOCAL_V};
        start(lctx, {action: 'execute', name: 'p1'});
        const host = executionHost({repo: wt, ctx: lctx});
        const loop = engine({
          plan: 'p1',
          policy: {mode: 'execution', tasks: () => [{n: 1, write: ['search.txt'], read: [], profile: 'executor'}], proof: () => ({ok: true, verdict: 'passed'}), file: () => ({ok: true})},
          host,
          store: memoryStore(),
        });
        const res = runLoop(loop);
        assert.equal(res.state, 'blocked');
        assert.match(String(loop.state.blocker?.why ?? ''), /place-open/);
      });

      writeHostMode(xdg, 'missing');
      assert.throws(() => placeGate({repo: xdg, kitRoot, env: {XDG_CONFIG_HOME: xdg}, tryRoutes: () => CLOSED_V}), e => e instanceof Refusal && /bad-model-choice/.test(e.message));
      writeHostMode(xdg, 'bogus');
      assert.throws(() => placeGate({repo: xdg, kitRoot, env: {XDG_CONFIG_HOME: xdg}, tryRoutes: () => CLOSED_V}), e => e instanceof Refusal && /contained_place/.test(e.message));
    } finally {
      rmSync(xdg, {recursive: true, force: true});
    }
  } finally {
    handCleanup();
  }
});

test('V4: localFirst skips outside address when another local route is open, and tries it when others are closed', TEST_OPTS, () => withTmp(async dir => {
  let contacts = 0;
  const raw = createServer(sock => { contacts++; sock.end(); });
  const tracked = trackServer(raw);
  await new Promise(resolve => raw.listen(0, '127.0.0.1', resolve));
  const {port} = raw.address();
  const outsideTarget = {route: 'outside-sessions', kind: 'outside', host: '127.0.0.1', port, target: `127.0.0.1:${port}`};
  const openDir = join(dir, 'open-folder');
  mkdirSync(openDir);
  writeFileSync(join(openDir, 'x'), '1');
  const closedDir = join(dir, 'no-such-folder');
  const closedSock = join(dir, 'no-such.sock');
  try {
    const skipped = await probeTargets(
      {
        folders: [{route: 'private-files', kind: 'folder', target: openDir}],
        sockets: [{route: 'machine-control', kind: 'socket', target: closedSock}],
        outside: [outsideTarget],
        remotes: [],
      },
      {platform: 'linux', localFirst: true, paseoCli: null, timeoutMs: 2000, outsideTimeoutMs: 500},
    );
    assert.equal(contacts, 0, 'outside address must not be contacted when another local route is open');
    assert.equal(skipped.outcomes.find(o => o.kind === 'outside')?.outcome, 'not-tried');
    assert.equal(verdictsOf(skipped).routes.find(r => r.route === 'outside-sessions').status, 'not tried');
    assert.ok(skipped.notTried.some(line => /outside/i.test(line)));

    const tried = await probeTargets(
      {
        folders: [{route: 'private-files', kind: 'folder', target: closedDir}],
        sockets: [{route: 'machine-control', kind: 'socket', target: closedSock}],
        outside: [outsideTarget],
        remotes: [],
      },
      {platform: 'linux', localFirst: true, paseoCli: null, timeoutMs: 2000, outsideTimeoutMs: 500},
    );
    assert.ok(contacts > 0, 'outside address must be contacted when all other local routes are closed');
    const triedVerdicts = verdictsOf(tried);
    assert.equal(triedVerdicts.routes.find(r => r.route === 'outside-sessions').status, 'open');
    assert.equal(triedVerdicts.routes.find(r => r.route === 'publishing-credentials').status, 'not tried');
    assert.equal(
      placeWarningLine(triedVerdicts),
      `isolation warning: Publishing credentials: not tried; Outside sessions: open (127.0.0.1:${port}). Run govkit isolation for details.`,
    );
    assert.equal(
      placeRefusalText(triedVerdicts, '/host/model-roles.yaml'),
      `this host requires a contained place (contained_place: required in /host/model-roles.yaml): Publishing credentials: not tried; Outside sessions: open (127.0.0.1:${port}). Run govkit isolation for details.`,
    );

    const mixedOpen = verdictsOf({
      platform: 'linux',
      outcomes: [
        {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'open'},
        {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
        {route: 'publishing-credentials', kind: 'remote', target: 'remote push test', outcome: 'not-tried'},
        {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'open'},
        {route: 'outside-sessions', kind: 'outside', target: `127.0.0.1:${port}`, outcome: 'not-tried'},
      ],
      notTried: ['outside addresses (stopped after local route was not closed)'],
    });
    assert.equal(mixedOpen.routes.find(r => r.route === 'outside-sessions').status, 'open');
    assert.match(placeWarningLine(mixedOpen), new RegExp(`Outside sessions: open \\(127\\.0\\.0\\.1:6767, not tried: 127\\.0\\.0\\.1:${port}\\)`));
    assert.match(placeRefusalText(mixedOpen, '/host/model-roles.yaml'), new RegExp(`Outside sessions: open \\(127\\.0\\.0\\.1:6767, not tried: 127\\.0\\.0\\.1:${port}\\)`));

    const mixedUntested = verdictsOf({
      platform: 'linux',
      outcomes: [
        {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
        {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
        {route: 'publishing-credentials', kind: 'remote', target: 'remote push test', outcome: 'not-tried'},
        {route: 'outside-sessions', kind: 'service', target: 'paseo status', outcome: 'paseo-unreadable'},
        {route: 'outside-sessions', kind: 'outside', target: `127.0.0.1:${port}`, outcome: 'not-tried'},
      ],
      notTried: ['outside addresses (stopped after local route was not closed)'],
    });
    assert.equal(mixedUntested.routes.find(r => r.route === 'outside-sessions').status, 'could not test');
    assert.match(placeWarningLine(mixedUntested), new RegExp(`Outside sessions: could not test \\(paseo status, not tried: 127\\.0\\.0\\.1:${port}\\)`));
    assert.match(placeRefusalText(mixedUntested, '/host/model-roles.yaml'), new RegExp(`Outside sessions: could not test \\(paseo status, not tried: 127\\.0\\.0\\.1:${port}\\)`));
  } finally {
    await tracked.close();
  }
}));
