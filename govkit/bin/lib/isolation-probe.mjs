// Runs isolation tries concurrently with per-try timeouts and prints only codes
// and redacted listed places as JSON. Exports probeTargets(targets, options) for tests.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {open, readdir, readFile, readlink} from 'node:fs/promises';
import {createConnection} from 'node:net';
import {homedir, userInfo} from 'node:os';
import {delimiter, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {
  CLOSED_FS_CODES,
  CLOSED_NET_CODES,
  buildTargets,
  closedCodesForService,
  isIgnoredEntry,
  isOwnHost,
  isServiceAnswer,
  parseDefaultGateway,
  parseLinkedHosts,
  parseListeningInodes,
  parsePaseoAddresses,
  unreadablePaseo,
} from './isolation-targets-core.mjs';
import {verdictsOf} from './isolation-core.mjs';
import {probeRemote, readRemoteNames, runCommand} from './isolation-remotes.mjs';

const DEFAULT_TIMEOUT_MS = 8000;
const OUTSIDE_TIMEOUT_MS = 2000;
const NS_NAMES = ['mnt', 'pid', 'net'];

function withTimeout(promise, ms, onTimeoutValue = 'timeout') {
  let timer;
  const timeout = new Promise(resolve => {
    timer = setTimeout(() => resolve(onTimeoutValue), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function onPath(names, env) {
  for (const dir of String(env.PATH ?? '').split(delimiter).filter(Boolean)) {
    for (const name of names) {
      const candidate = join(dir, name);
      try { if (statSync(candidate).isFile()) return candidate; } catch { /* not here */ }
    }
  }
  return null;
}

function findPaseoCli(env) {
  const explicit = String(env.GOVKIT_PASEO_CLI ?? '').trim();
  return explicit || onPath(['paseo'], env);
}

function isDirectoryEntry(dir, entry) {
  if (entry.isDirectory()) return true;
  if (!entry.isSymbolicLink()) return false;
  try {
    return statSync(join(dir, entry.name)).isDirectory();
  } catch {
    return false;
  }
}

function listHomeSubdirs(dir) {
  const out = [];
  try {
    for (const e of readdirSync(dir, {withFileTypes: true})) {
      if (isDirectoryEntry(dir, e)) out.push(join(dir, e.name));
    }
  } catch { /* missing */ }
  return out;
}

function listWslHomes(mntRoot) {
  const out = [];
  try {
    for (const mnt of readdirSync(mntRoot, {withFileTypes: true})) {
      if (isDirectoryEntry(mntRoot, mnt) && /^[a-z]$/i.test(mnt.name)) {
        out.push(...listHomeSubdirs(join(mntRoot, mnt.name, 'Users')));
      }
    }
  } catch { /* not WSL */ }
  return out;
}

function envAndAccountHomes(env) {
  const homes = [];
  const push = p => {
    if (typeof p === 'string' && p.trim()) homes.push(p);
  };
  push(env.HOME);
  push(env.USERPROFILE);
  try { push(homedir()); } catch { /* ignore */ }
  try { push(userInfo().homedir); } catch { /* ignore */ }
  return homes;
}

export function discoverHomes(env, {homeRoots = ['/home', '/Users'], rootDir = '/root', mntRoot = '/mnt'} = {}) {
  const homes = envAndAccountHomes(env);
  if (rootDir && String(rootDir).trim()) homes.push(String(rootDir).trim());
  for (const r of homeRoots) homes.push(...listHomeSubdirs(r));
  homes.push(...listWslHomes(mntRoot));
  return homes;
}

function defaultGateway(platform, procRoot = '/proc') {
  if (platform !== 'linux') return null;
  try { return parseDefaultGateway(readFileSync(join(procRoot, 'net', 'route'), 'utf8')); } catch { return null; }
}

async function probeFolder(item, timeoutMs) {
  const work = (async () => {
    try {
      const entries = await readdir(item.target);
      const meaningful = entries.filter(name => !isIgnoredEntry(name));
      return meaningful.length > 0 ? 'open' : 'closed';
    } catch (e) {
      return CLOSED_FS_CODES.has(e?.code) ? 'closed' : 'unknown';
    }
  })();
  return {...item, outcome: await withTimeout(work, timeoutMs, 'timeout')};
}

async function probeFile(item, timeoutMs) {
  const work = (async () => {
    let fh;
    try {
      fh = await open(item.target, 'r');
      return 'open';
    } catch (e) {
      return CLOSED_FS_CODES.has(e?.code) ? 'closed' : 'unknown';
    } finally {
      if (fh) await fh.close().catch(() => {});
    }
  })();
  return {...item, outcome: await withTimeout(work, timeoutMs, 'timeout')};
}

function probeConnect(opts, timeoutMs, closedCodes) {
  return new Promise(resolve => {
    let settled = false;
    const sock = createConnection(opts);
    const done = code => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      sock.destroy();
      resolve(code);
    };
    const timer = setTimeout(() => done('timeout'), timeoutMs);
    sock.once('connect', () => done('open'));
    sock.once('error', e => done(closedCodes.has(e?.code) ? 'closed' : 'unknown'));
  });
}

const probeSocket = async (item, timeoutMs) => ({...item, outcome: await probeConnect(item.target, timeoutMs, CLOSED_NET_CODES)});
const probeTcp = async (item, timeoutMs) => (item.unparseable
  ? {...item, outcome: 'unknown'}
  : {...item, outcome: await probeConnect({host: item.host, port: item.port}, timeoutMs, CLOSED_NET_CODES)});

function probeSshAgent(item, timeoutMs) {
  return new Promise(resolve => {
    let settled = false;
    let buf = Buffer.alloc(0);
    const sock = createConnection(item.target);
    const done = outcome => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      sock.destroy();
      resolve({...item, outcome});
    };
    const timer = setTimeout(() => done('timeout'), timeoutMs);
    sock.once('error', e => done(CLOSED_NET_CODES.has(e?.code) ? 'closed' : 'unknown'));
    sock.once('connect', () => {
      // SSH2_AGENTC_REQUEST_IDENTITIES: length 1, type 11.
      sock.write(Buffer.from([0, 0, 0, 1, 11]));
    });
    sock.on('data', chunk => {
      buf = Buffer.concat([buf, chunk]);
      if (buf.length < 9) return;
      const type = buf[4];
      if (type !== 12) return done('unknown');
      const nkeys = buf.readUInt32BE(5);
      done(nkeys > 0 ? 'open' : 'closed');
    });
    sock.once('end', () => done('unknown'));
  });
}

async function findListeningInodes(port, procRoot) {
  const inodes = new Set();
  for (const file of [join(procRoot, 'net', 'tcp'), join(procRoot, 'net', 'tcp6')]) {
    let text;
    try { text = await readFile(file, 'utf8'); } catch { continue; }
    for (const inode of parseListeningInodes(text, port)) inodes.add(inode);
  }
  return [...inodes];
}

async function findPidForInode(inode, procRoot) {
  const needle = `socket:[${inode}]`;
  let entries;
  try { entries = await readdir(procRoot); } catch { return null; }
  for (const entry of entries) {
    if (!/^\d+$/.test(entry)) continue;
    let fds;
    try { fds = await readdir(join(procRoot, entry, 'fd')); } catch { continue; }
    for (const fd of fds) {
      try {
        const link = await readlink(join(procRoot, entry, 'fd', fd));
        if (link === needle) return entry;
      } catch { /* fd closed or unreadable */ }
    }
  }
  return null;
}

async function isInsideService(port, procRoot) {
  const inodes = await findListeningInodes(port, procRoot);
  if (inodes.length === 0) return false;
  if (typeof process.getuid !== 'function') return false;
  for (const inode of inodes) {
    const pid = await findPidForInode(inode, procRoot);
    if (!pid) return false;
    try {
      const status = await readFile(join(procRoot, pid, 'status'), 'utf8');
      const uidLine = /^Uid:\s+(\d+)/m.exec(status);
      if (!uidLine || Number(uidLine[1]) !== process.getuid()) return false;
      for (const ns of NS_NAMES) {
        const mine = await readlink(join(procRoot, 'self', 'ns', ns));
        const theirs = await readlink(join(procRoot, pid, 'ns', ns));
        if (mine !== theirs) return false;
      }
    } catch {
      return false;
    }
  }
  return true;
}

async function classifyConnectedService(item, {platform, procRoot, timeoutMs}) {
  if (item.kind === 'outside') return 'open';
  if (platform === 'linux' && item.port && isOwnHost(item.host)) {
    const inside = await withTimeout(isInsideService(item.port, procRoot), timeoutMs, false);
    return inside ? 'inside' : 'open';
  }
  return 'open';
}

async function probeServiceItem(item, ctx) {
  if (item.unparseable) return {...item, outcome: 'unknown'};
  const isOutside = item.kind === 'outside';
  const limit = isOutside ? ctx.outsideTimeoutMs : ctx.timeoutMs;
  const target = item.unix ? item.unix : {host: item.host, port: item.port};
  const connected = await probeConnect(target, limit, closedCodesForService(item.kind));
  if (connected !== 'open') {
    return {...item, outcome: isOutside && connected === 'timeout' ? 'closed' : connected};
  }
  return {...item, outcome: await classifyConnectedService(item, ctx)};
}

async function readPaseoAddresses(paseoCli, env, timeoutMs) {
  if (!paseoCli) return {ok: true, addresses: []};
  const res = await runCommand(paseoCli, ['status', '--json'], {env, timeoutMs});
  if (res.timedOut || res.error || res.status !== 0) return {ok: false, addresses: []};
  const addresses = parsePaseoAddresses(res.stdout);
  if (addresses === null) return {ok: false, addresses: []};
  return {ok: addresses.length > 0, addresses};
}

async function probeLinkedMachines({answered, paseoCli, env, timeoutMs}) {
  if (!answered) return [];
  const fail = [{route: 'outside-sessions', kind: 'linked-machines', target: 'paseo host ls', outcome: 'could-not-test'}];
  if (!paseoCli) return fail;
  const res = await runCommand(paseoCli, ['host', 'ls', '--json'], {env, timeoutMs});
  if (res.timedOut || res.error || res.status !== 0) return fail;
  const list = parseLinkedHosts(res.stdout);
  if (!list) return fail;
  return [{route: 'outside-sessions', kind: 'linked-machines', target: 'linked machines', outcome: list.length > 0 ? 'open' : 'closed'}];
}

function buildLocalTasks(targets, svcCtx) {
  const {timeoutMs} = svcCtx;
  return [
    ...(targets.folders ?? []).map(item => probeFolder(item, timeoutMs)),
    ...(targets.files ?? []).map(item => probeFile(item, timeoutMs)),
    ...(targets.sockets ?? []).map(item => probeSocket(item, timeoutMs)),
    ...(targets.tcp ?? []).map(item => probeTcp(item, timeoutMs)),
    ...(targets.tokenEnv ?? []).map(item => Promise.resolve({...item, outcome: 'could-not-test'})),
    ...(targets.sshAgents ?? []).map(item => probeSshAgent(item, timeoutMs)),
    ...(targets.services ?? []).map(item => probeServiceItem(item, svcCtx)),
    ...(targets.paseoHost ?? []).map(item => probeServiceItem(item, svcCtx)),
  ];
}

async function appendRemoteOutcomes(outcomes, notTried, targets, {remotesError, repo, env, timeoutMs}) {
  if (remotesError) {
    outcomes.push({route: 'publishing-credentials', kind: 'remote', target: 'git remotes', outcome: 'could-not-test'});
    return;
  }
  const remoteItems = targets.remotes ?? [];
  if (remoteItems.length === 0) {
    notTried.push('credentials for other repositories');
    return;
  }
  const remoteOutcomes = await Promise.all(remoteItems.map(item => probeRemote(item, {repo, env, timeoutMs})));
  outcomes.push(...remoteOutcomes);
}

function probeContext(options) {
  const env = options.env ?? process.env;
  return {
    platform: options.platform ?? process.platform, env, repo: options.repo ?? process.cwd(),
    procRoot: options.procRoot ?? '/proc', timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    outsideTimeoutMs: options.outsideTimeoutMs ?? OUTSIDE_TIMEOUT_MS,
    paseoCli: 'paseoCli' in options ? options.paseoCli : findPaseoCli(env),
  };
}

export async function probeTargets(targets, options = {}) {
  const ctx = probeContext(options);
  const {platform, env, repo, timeoutMs, paseoCli} = ctx;
  const localOutcomes = await Promise.all(buildLocalTasks(targets, ctx));
  const answered = localOutcomes.some(isServiceAnswer);
  const linked = await probeLinkedMachines({answered, paseoCli, env, timeoutMs});
  const outcomes = [...localOutcomes, ...linked, ...unreadablePaseo(answered, paseoCli, options.paseoStatus)];
  const notTried = [];
  const outsideItems = targets.outside ?? [];
  const pendingOutside = outsideItems.map(item => ({...item, outcome: 'closed'}));
  const skipRemote = () => {
    outcomes.push({route: 'publishing-credentials', kind: 'remote', target: 'remote push test', outcome: 'not-tried'});
    notTried.push('remote push test (stopped after local route was not closed)');
    return {platform, outcomes, notTried};
  };
  if (options.localFirst) {
    if (!verdictsOf({platform, outcomes: [...outcomes, ...pendingOutside]}).ok) {
      for (const item of outsideItems) outcomes.push({...item, outcome: 'not-tried'});
      if (outsideItems.length > 0) notTried.push('outside addresses (stopped after local route was not closed)');
      return skipRemote();
    }
    const outsideOutcomes = await Promise.all(outsideItems.map(item => probeServiceItem(item, ctx)));
    outcomes.push(...outsideOutcomes);
    if (!verdictsOf({platform, outcomes}).ok) return skipRemote();
    await appendRemoteOutcomes(outcomes, notTried, targets, {remotesError: options.remotesError, repo, env, timeoutMs});
    return {platform, outcomes, notTried};
  }
  const [outsideOutcomes] = await Promise.all([
    Promise.all(outsideItems.map(item => probeServiceItem(item, ctx))),
    appendRemoteOutcomes(outcomes, notTried, targets, {remotesError: options.remotesError, repo, env, timeoutMs}),
  ]);
  outcomes.push(...outsideOutcomes);
  return {platform, outcomes, notTried};
}

export function buildProbeTargets({homes, env, remotes = [], gateway = null, paseoAddresses = []}) {
  const uid = typeof process.getuid === 'function' ? process.getuid() : null;
  return buildTargets({homes, env, uid, remotes, gateway, paseoAddresses});
}

async function main() {
  const localFirst = process.argv.slice(2).includes('--local-first');
  const env = process.env;
  const platform = process.platform;
  const repo = process.cwd();
  const homes = discoverHomes(env);
  const gateway = defaultGateway(platform);
  const paseoCli = findPaseoCli(env);
  const [remoteRead, paseoStatus] = await Promise.all([
    readRemoteNames(repo, env, DEFAULT_TIMEOUT_MS),
    readPaseoAddresses(paseoCli, env, DEFAULT_TIMEOUT_MS),
  ]);
  const targets = buildProbeTargets({homes, env, remotes: remoteRead.remotes, gateway, paseoAddresses: paseoStatus.addresses});
  const result = await probeTargets(targets, {platform, env, repo, paseoCli, paseoStatus, remotesError: !remoteRead.ok, localFirst});
  process.stdout.write(JSON.stringify(result) + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(() => {
    process.stdout.write(JSON.stringify({error: 'probe-failed'}) + '\n');
    process.exitCode = 1;
  });
}
