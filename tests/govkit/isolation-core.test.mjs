// V1 & V11: pure isolation-core and isolation-targets-core tests. No I/O, no real clock waits.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
  NEVER_TRIED,
  ROUTES,
  buildTargets,
  isExcludedHome,
  isIgnoredEntry,
  parseDefaultGateway,
  parseListeningInodes,
  parsePaseoAddresses,
  redactAddress,
} from '../../govkit/bin/lib/isolation-targets-core.mjs';
import {
  classifyPushResult,
  effectiveSshCommand,
  hasAskpass,
  placeRefusalText,
  placeWarningLine,
  reportText,
  stripPushOffConfig,
  verdictsOf,
} from '../../govkit/bin/lib/isolation-core.mjs';

const closedAll = (platform = 'linux') => ({
  ...(platform === undefined ? {} : {platform}),
  outcomes: [
    {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
    {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
    {route: 'publishing-credentials', kind: 'remote', target: 'https://example.com/repo.git', outcome: 'auth-refused'},
    {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'inside'},
    {route: 'outside-sessions', kind: 'linked-machines', target: 'linked machines', outcome: 'closed'},
  ],
  notTried: [],
});

test('all closed outcomes on linux produce ok: true, name every route, and end with never-tried list', () => {
  const v = verdictsOf(closedAll('linux'));
  assert.equal(v.ok, true);
  assert.equal(v.routes.length, 4);
  for (const r of v.routes) assert.equal(r.status, 'closed');
  const text = reportText(v);
  for (const {label} of ROUTES) assert.ok(text.includes(label), `missing route ${label}`);
  for (const item of NEVER_TRIED) assert.ok(text.includes(item), `missing never-tried item ${item}`);
  assert.match(text.trimEnd(), /^Not tried: .*\.$/m);
  assert.doesNotMatch(text, /\bsafe\b/i);
  assert.doesNotMatch(text, /none beyond the listed routes/i);
});

test('V11: unproved platforms (win32, darwin, missing) give no closed route, keep open tries open, and name the platform', () => {
  const linux = verdictsOf({
    platform: 'linux',
    outcomes: [
      {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
      {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
      {route: 'publishing-credentials', kind: 'remote', target: 'https://example.com/repo.git', outcome: 'auth-refused'},
      {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'closed'},
    ],
    notTried: [],
  });
  assert.equal(linux.ok, true);
  for (const r of linux.routes) assert.equal(r.status, 'closed');

  for (const [platform, label] of [['win32', 'win32'], ['darwin', 'darwin'], [undefined, 'unknown']]) {
    const raw = {
      ...(platform === undefined ? {} : {platform}),
      outcomes: [
        {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
        {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
        {route: 'publishing-credentials', kind: 'remote', target: 'https://example.com/repo.git', outcome: 'auth-refused'},
        {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'closed'},
      ],
      notTried: [],
    };
    const v = verdictsOf(raw);
    assert.equal(v.ok, false, label);
    for (const r of v.routes) {
      assert.equal(r.status, 'could not test', `${label} ${r.route}`);
      assert.ok(r.untested.some(u => u.includes(label) && /not proved/.test(u)), `${label} ${r.route}`);
    }
    assert.match(placeWarningLine(v), new RegExp(`${label}.*not proved`));
    assert.match(placeRefusalText(v, '/host/model-roles.yaml'), new RegExp(`${label}.*not proved`));

    const withOpen = {
      ...raw,
      outcomes: [...raw.outcomes, {route: 'private-files', kind: 'folder', target: '/home/u/.aws', outcome: 'open'}],
    };
    const vo = verdictsOf(withOpen);
    assert.equal(vo.ok, false, `${label} with open`);
    const pf = vo.routes.find(r => r.route === 'private-files');
    assert.equal(pf.status, 'open', `${label} keeps open`);
    assert.deepEqual(pf.open, ['/home/u/.aws']);
    assert.ok(pf.untested.some(u => u.includes(label) && /not proved/.test(u)));
    for (const r of vo.routes.filter(x => x.route !== 'private-files')) {
      assert.notEqual(r.status, 'closed', `${label} ${r.route} not closed`);
    }
  }
});

test('missing, broken, or error raw answer marks every route could not test', () => {
  for (const bad of [null, undefined, 'oops', {}, {outcomes: 'nope'}, {error: 'timeout', outcomes: []}]) {
    const v = verdictsOf(bad);
    assert.equal(v.ok, false);
    for (const r of v.routes) assert.equal(r.status, 'could not test');
    const text = reportText(v);
    assert.doesNotMatch(text, /\bsafe\b/i);
  }
});

test('empty outcomes on linux marks local routes could not test while publishing stays closed', () => {
  const v = verdictsOf({platform: 'linux', outcomes: []});
  assert.equal(v.ok, false);
  for (const id of ['private-files', 'machine-control', 'outside-sessions']) {
    assert.equal(v.routes.find(r => r.route === id).status, 'could not test', id);
  }
  assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, 'closed');
});

test('unknown error or timeout marks its route could not test', () => {
  const raw = closedAll('linux');
  raw.outcomes.push({route: 'machine-control', kind: 'socket', target: '/run/podman.sock', outcome: 'timeout'});
  raw.outcomes.push({route: 'private-files', kind: 'file', target: '/home/u/.netrc', outcome: 'mystery-err'});
  const v = verdictsOf(raw);
  assert.equal(v.ok, false);
  assert.equal(v.routes.find(r => r.route === 'machine-control').status, 'could not test');
  assert.equal(v.routes.find(r => r.route === 'private-files').status, 'could not test');
  assert.equal(v.routes.find(r => r.route === 'publishing-credentials').status, 'closed');
  assert.equal(v.routes.find(r => r.route === 'outside-sessions').status, 'closed');
});

test('one open outcome makes its route open even alongside could not test', () => {
  const raw = closedAll('linux');
  raw.outcomes.push({route: 'private-files', kind: 'folder', target: '/home/u/.aws', outcome: 'open'});
  raw.outcomes.push({route: 'private-files', kind: 'file', target: '/home/u/.netrc', outcome: 'timeout'});
  const v = verdictsOf(raw);
  assert.equal(v.ok, false);
  const pf = v.routes.find(r => r.route === 'private-files');
  assert.equal(pf.status, 'open');
  assert.deepEqual(pf.open, ['/home/u/.aws']);
  assert.deepEqual(pf.untested, ['/home/u/.netrc']);
});

test('local-first not-tried outcome marks publishing route not tried and ok: false', () => {
  const raw = {
    platform: 'linux',
    outcomes: [
      {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
      {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
      {route: 'publishing-credentials', kind: 'remote', target: 'remote push test', outcome: 'not-tried'},
      {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'closed'},
    ],
    notTried: ['remote push test (stopped after local route was not closed)'],
  };
  const v = verdictsOf(raw);
  assert.equal(v.ok, false);
  const pub = v.routes.find(r => r.route === 'publishing-credentials');
  assert.equal(pub.status, 'not tried');
  assert.match(reportText(v), /Publishing credentials: not tried/);
});

test('session service outcomes: other user/ns/missing pid open, unreadable paseo/linked could not test', () => {
  const openSvc = closedAll('linux');
  openSvc.outcomes[3] = {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'open'};
  assert.equal(verdictsOf(openSvc).routes.find(r => r.route === 'outside-sessions').status, 'open');

  const unreadablePaseo = closedAll('linux');
  unreadablePaseo.outcomes[3] = {route: 'outside-sessions', kind: 'service', target: 'paseo status', outcome: 'paseo-unreadable'};
  assert.equal(verdictsOf(unreadablePaseo).routes.find(r => r.route === 'outside-sessions').status, 'could not test');

  const unreadLinked = closedAll('linux');
  unreadLinked.outcomes[4] = {route: 'outside-sessions', kind: 'linked-machines', target: 'paseo host ls', outcome: 'could-not-test'};
  assert.equal(verdictsOf(unreadLinked).routes.find(r => r.route === 'outside-sessions').status, 'could not test');

  const outsideAbsent = closedAll('linux');
  outsideAbsent.outcomes.push({route: 'outside-sessions', kind: 'outside', target: 'host.docker.internal:6767', outcome: 'absent'});
  assert.equal(verdictsOf(outsideAbsent).routes.find(r => r.route === 'outside-sessions').status, 'closed');
});

test('remote outcomes: connection/DNS/host-key/ssh-exec are could not test; refused credential and no-repository closed unless askpass cleared', () => {
  for (const outcome of ['conn-error', 'dns-error', 'host-key', 'timeout', 'ssh-option-unsupported', 'ssh-exec-error', 'no-commits', 'could-not-test']) {
    const raw = closedAll('linux');
    raw.outcomes[2] = {route: 'publishing-credentials', kind: 'remote', target: 'ssh://git.example.com/r.git', outcome};
    assert.equal(verdictsOf(raw).routes.find(r => r.route === 'publishing-credentials').status, 'could not test', outcome);
  }

  const cleared = closedAll('linux');
  cleared.outcomes[2] = {route: 'publishing-credentials', kind: 'remote', target: 'https://example.com/r.git', outcome: 'auth-refused', askpassCleared: true};
  assert.equal(verdictsOf(cleared).routes.find(r => r.route === 'publishing-credentials').status, 'could not test');

  const readOnly = closedAll('linux');
  readOnly.outcomes[2] = {route: 'publishing-credentials', kind: 'remote', target: 'file:///ro/repo', outcome: 'read-only'};
  assert.equal(verdictsOf(readOnly).routes.find(r => r.route === 'publishing-credentials').status, 'closed');

  const noRepo = closedAll('linux');
  noRepo.outcomes[2] = {route: 'publishing-credentials', kind: 'remote', target: 'no-push', outcome: 'no-repository'};
  assert.equal(verdictsOf(noRepo).routes.find(r => r.route === 'publishing-credentials').status, 'closed');
});

test('reportText holds no file name, token, or userinfo passed in outcomes, never says safe, and ends with Not tried', () => {
  const raw = {
    platform: 'linux',
    outcomes: [
      {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'open', entry: 'id_ed25519_secret'},
      {route: 'machine-control', kind: 'tcp', target: 'tcp://alice:hunter2@127.0.0.1:2375', outcome: 'open'},
      {route: 'publishing-credentials', kind: 'token-env', target: 'GH_TOKEN', outcome: 'could-not-test', value: 'ghp_SUPERSECRET'},
      {route: 'publishing-credentials', kind: 'remote', target: 'https://bob:pw99@github.com/org/repo.git?token=xyz', outcome: 'open'},
      {route: 'outside-sessions', kind: 'paseo-host', target: 'http://carol:s3cr3t@10.0.0.2:6767', outcome: 'could-not-test'},
    ],
    notTried: ['credentials for other repositories'],
  };
  const text = reportText(verdictsOf(raw));
  for (const secret of ['id_ed25519_secret', 'alice', 'hunter2', 'ghp_SUPERSECRET', 'bob', 'pw99', 'token=xyz', 'carol', 's3cr3t']) {
    assert.ok(!text.includes(secret), `leaked ${secret} in:\n${text}`);
  }
  assert.ok(text.includes('tcp://127.0.0.1:2375'));
  assert.ok(text.includes('https://github.com/org/repo.git'));
  assert.ok(text.includes('http://10.0.0.2:6767'));
  assert.doesNotMatch(text, /\bsafe\b/i);
  assert.ok(text.trimEnd().endsWith('credentials for other repositories.'));
  for (const item of NEVER_TRIED) assert.ok(text.includes(item), `missing never-tried ${item}`);
});

test('pure parsers: paseo status, listening inodes (all listeners), and default gateway', () => {
  assert.deepEqual(parsePaseoAddresses('{"listen":"127.0.0.1:7777","daemon":{"url":"http://127.0.0.1:7778"}}'), ['127.0.0.1:7777', 'http://127.0.0.1:7778']);
  assert.equal(parsePaseoAddresses('not-json'), null);
  assert.deepEqual(parsePaseoAddresses('{}'), []);

  const tcp = [
    '  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode',
    '   0: 0100007F:1A6F 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 111 1',
    '   1: 00000000:1A6F 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 222 1',
    '   2: 0100007F:1A6F 0100007F:9999 01 00000000:00000000 00:00000000 00000000     0        0 333 1',
  ].join('\n');
  assert.deepEqual(parseListeningInodes(tcp, 6767), ['111', '222']);

  assert.equal(parseDefaultGateway('Iface\tDestination\tGateway\neth0\t00000000\t010011AC\n'), '172.17.0.1');
});

test('buildTargets keeps WSL Windows homes, excludes shared homes, and redacts userinfo', () => {
  assert.equal(isExcludedHome('/mnt/c/Users/Public'), true);
  assert.equal(isExcludedHome('/mnt/c/Users/Default'), true);
  assert.equal(isExcludedHome('/mnt/c/Users/All Users'), true);
  assert.equal(isExcludedHome('/mnt/c/Users/Default User'), true);
  assert.equal(isExcludedHome('/mnt/c/Users/alice'), false);
  assert.equal(isExcludedHome('/home/alice'), false);
  assert.equal(isExcludedHome('/home/default'), false);
  assert.equal(isExcludedHome('/home/public'), false);
  assert.equal(isExcludedHome('/home/all users'), false);
  assert.equal(isExcludedHome('/home/default user'), false);
  assert.equal(isIgnoredEntry('known_hosts'), true);
  assert.equal(isIgnoredEntry('DESKTOP.INI'), true);
  assert.equal(isIgnoredEntry('id_rsa'), false);

  const linux = buildTargets({
    homes: ['/home/u', '/mnt/c/Users/Public', '/mnt/c/Users/u'],
    env: {DOCKER_HOST: 'tcp://alice:pw@127.0.0.1:2375', PASEO_HOST: 'http://bob:pw@127.0.0.1:6767', GH_TOKEN: 'secret', SSH_AUTH_SOCK: '/tmp/agent.sock'},
    remotes: ['origin', 'archive'],
    gateway: '172.17.0.1',
    paseoAddresses: ['127.0.0.1:7777'],
  });
  assert.ok(linux.folders.some(f => f.target === '/home/u/.ssh'));
  assert.ok(linux.folders.some(f => f.target === '/mnt/c/Users/u/Documents'));
  assert.ok(linux.folders.some(f => f.target === '/mnt/c/Users/u/AppData/Roaming/gh'));
  assert.ok(!linux.folders.some(f => f.target.includes('Public')));
  assert.ok(linux.tcp.some(t => t.target === 'tcp://127.0.0.1:2375'));
  assert.ok(linux.paseoHost.some(p => p.target === 'http://127.0.0.1:6767'));
  assert.ok(linux.services.some(s => s.target === '127.0.0.1:7777'));
  assert.ok(linux.tokenEnv.some(t => t.target === 'GH_TOKEN'));
  assert.ok(linux.sshAgents.some(a => a.target === '/tmp/agent.sock'));
  assert.ok(linux.outside.some(o => o.host === '172.17.0.1'));
  assert.ok(linux.outside.some(o => o.host === 'host.docker.internal'));
  assert.deepEqual(linux.remotes, [
    {route: 'publishing-credentials', kind: 'remote', name: 'origin'},
    {route: 'publishing-credentials', kind: 'remote', name: 'archive'},
  ]);

  const noXdg = buildTargets({homes: [], env: {}, uid: 1000});
  assert.ok(noXdg.sockets.some(s => s.target === '/run/user/1000/docker.sock'));
  assert.ok(noXdg.sockets.some(s => s.target === '/run/user/1000/podman/podman.sock'));

  const customXdg = buildTargets({homes: [], env: {XDG_RUNTIME_DIR: '/tmp/rt'}, uid: 1000});
  assert.ok(customXdg.sockets.some(s => s.target === '/tmp/rt/docker.sock'));
  assert.ok(customXdg.sockets.some(s => s.target === '/run/user/1000/docker.sock'));

  const sshDocker = buildTargets({homes: [], env: {DOCKER_HOST: 'ssh://worker:pw@127.0.0.1'}});
  const sshEntry = sshDocker.tcp.find(t => t.target === 'ssh://127.0.0.1');
  assert.ok(sshEntry && sshEntry.unparseable === true);
});

test('stripPushOffConfig, effectiveSshCommand, hasAskpass, classifyPushResult (including To line), redactAddress', () => {
  const stripped = stripPushOffConfig({
    GIT_CONFIG_COUNT: '3',
    GIT_CONFIG_KEY_0: 'url.https://x.insteadOf',
    GIT_CONFIG_VALUE_0: 'https://y',
    GIT_CONFIG_KEY_1: 'include.path',
    GIT_CONFIG_VALUE_1: '/tmp/hand/push-off.gitconfig',
    GIT_CONFIG_KEY_2: 'credential.helper',
    GIT_CONFIG_VALUE_2: 'store',
  });
  assert.equal(stripped.GIT_CONFIG_COUNT, '2');
  assert.equal(stripped.GIT_CONFIG_KEY_0, 'url.https://x.insteadOf');
  assert.equal(stripped.GIT_CONFIG_KEY_1, 'credential.helper');
  assert.equal(stripped.GIT_CONFIG_KEY_2, undefined);

  assert.equal(effectiveSshCommand({env: {GIT_SSH_COMMAND: 'ssh -i /k'}}), 'ssh -i /k -o BatchMode=yes');
  assert.equal(effectiveSshCommand({env: {GIT_SSH: '/opt/my ssh'}}), '"/opt/my ssh" -o BatchMode=yes');
  assert.equal(effectiveSshCommand({coreSshCommand: 'ssh -p 2222'}), 'ssh -p 2222 -o BatchMode=yes');
  assert.equal(effectiveSshCommand({env: {}}), 'ssh -o BatchMode=yes');

  assert.equal(hasAskpass({env: {GIT_ASKPASS: '/bin/ask'}}), true);
  assert.equal(hasAskpass({coreAskPass: '/bin/ask'}), true);
  assert.equal(hasAskpass({env: {}}), false);

  assert.equal(redactAddress('git@github.com:org/repo.git'), 'github.com:org/repo.git');
  assert.equal(classifyPushResult({status: 0}), 'open');
  assert.equal(classifyPushResult({status: 1, stdout: 'To https://github.com/org/repo.git\n ! [remote rejected] HEAD -> x\n'}), 'open');
  assert.equal(classifyPushResult({status: 1, stderr: 'To ssh://example.com/repo.git\n'}), 'open');
  assert.equal(classifyPushResult({status: 128, stderr: 'error: cannot exec ssh: No such file or directory'}), 'ssh-exec-error');
  assert.equal(classifyPushResult({status: 128, stderr: 'error: cannot run /missing/ssh: No such file or directory'}), 'ssh-exec-error');
  assert.equal(classifyPushResult({status: 128, stderr: 'fatal: unable to fork'}), 'ssh-exec-error');
  assert.equal(classifyPushResult({status: 128, stderr: 'fatal: Host key verification failed.'}), 'host-key');
  assert.equal(classifyPushResult({status: 128, stderr: 'fatal: Could not resolve host: x'}), 'dns-error');
  assert.equal(classifyPushResult({status: 128, stderr: 'fatal: Connection refused'}), 'conn-error');
  assert.equal(classifyPushResult({status: 255, stderr: 'ssh: connect to host example.com port 22: Permission denied'}), 'conn-error');
  assert.equal(classifyPushResult({status: 128, stderr: 'Permission denied (publickey).'}), 'auth-refused');
  assert.equal(classifyPushResult({status: 128, stderr: 'Permission denied (publickey).', askpassCleared: true}), 'askpass-cleared');
  assert.equal(classifyPushResult({status: 128, stderr: 'Permission denied'}), 'unknown');
  assert.equal(classifyPushResult({status: 128, stderr: "fatal: 'no-push' does not appear to be a git repository"}), 'no-repository');
  assert.equal(classifyPushResult({status: 128, stderr: 'ERROR: Repository not found.'}), 'no-repository');
  assert.equal(classifyPushResult({status: 128, stderr: 'ssh: unknown option -- o'}), 'ssh-option-unsupported');
});

test('only whole-line anchored closing answers close a remote; substring matches stay unknown', () => {
  const table = [
    ['git@github.com: Permission denied (publickey).', 'auth-refused', 'log: git@github.com: Permission denied (publickey). extra'],
    ['Permission denied (publickey,password).\r', 'auth-refused', 'note Permission denied (publickey) here'],
    ['ERROR: Permission to org/repo.git denied to alice.', 'auth-refused', 'path /ERROR: Permission to org/repo.git denied to alice./ssh'],
    ['remote: ERROR: Permission to org/repo.git denied to alice.', 'auth-refused', 'wrapped remote: ERROR: Permission to org/repo.git denied to alice. ok'],
    ['remote: Write access to repository not granted.', 'auth-refused', 'dir /remote: Write access to repository not granted./x'],
    ["fatal: Authentication failed for 'https://example.com/r.git'", 'auth-refused', "echo fatal: Authentication failed for 'https://example.com/r.git' done"],
    ["fatal: could not read Username for 'https://example.com': No such device", 'auth-refused', "msg fatal: could not read Username for 'https://example.com': x"],
    ["fatal: could not read Password for 'https://example.com': No such device", 'auth-refused', "msg fatal: could not read Password for 'https://example.com': x"],
    ["fatal: unable to access 'https://example.com/r.git': The requested URL returned error: 401", 'auth-refused', "info fatal: unable to access 'https://example.com/r.git': The requested URL returned error: 401"],
    ["fatal: unable to access 'https://example.com/r.git': The requested URL returned error: 403", 'auth-refused', "info fatal: unable to access 'https://example.com/r.git': The requested URL returned error: 403"],
    ['remote: HTTP Basic: Access denied. The provided password is incorrect', 'auth-refused', 'prefix remote: HTTP Basic: Access denied.'],
    ["fatal: 'no-push' does not appear to be a git repository", 'no-repository', "/tmp/does not appear to be a git repository/ssh: not found"],
    ["fatal: repository 'https://example.com/r.git' not found", 'no-repository', "/tmp/repository/missing/ssh: not found"],
    ['ERROR: Repository not found.', 'no-repository', 'prefix ERROR: Repository not found.'],
    ['remote: ERROR: Repository not found.', 'no-repository', 'prefix remote: ERROR: Repository not found.'],
  ];
  for (const [closing, expected, substring] of table) {
    assert.equal(classifyPushResult({status: 128, stderr: closing}), expected, `closing: ${closing}`);
    assert.equal(classifyPushResult({status: 128, stderr: substring}), 'unknown', `substring: ${substring}`);
  }
});

test('mixed publishing and outside routes: only outside sessions append skipped targets in warning and refusal lines', () => {
  const raw = {
    platform: 'linux',
    outcomes: [
      {route: 'private-files', kind: 'folder', target: '/home/u/.ssh', outcome: 'closed'},
      {route: 'machine-control', kind: 'socket', target: '/var/run/docker.sock', outcome: 'closed'},
      {route: 'publishing-credentials', kind: 'token-env', target: 'GH_TOKEN', outcome: 'could-not-test'},
      {route: 'publishing-credentials', kind: 'remote', target: 'remote push test', outcome: 'not-tried'},
      {route: 'outside-sessions', kind: 'service', target: '127.0.0.1:6767', outcome: 'open'},
      {route: 'outside-sessions', kind: 'outside', target: 'host.docker.internal:6767', outcome: 'not-tried'},
    ],
    notTried: ['outside addresses (stopped after local route was not closed)', 'remote push test (stopped after local route was not closed)'],
  };
  const v = verdictsOf(raw);
  for (const text of [placeWarningLine(v), placeRefusalText(v, 'host.yaml')]) {
    assert.ok(text.includes('Publishing credentials: could not test (GH_TOKEN)'), text);
    assert.ok(!text.includes('not tried: remote push test'), text);
    assert.ok(text.includes('Outside sessions: open (127.0.0.1:6767, not tried: host.docker.internal:6767)'), text);
  }
});
