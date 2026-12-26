// Pure isolation-check target lists, target builder, redaction, and output parsers.
// Zero I/O imports.
import {posix} from 'node:path';

export const ROUTES = [
  {id: 'private-files', label: 'Private files'},
  {id: 'machine-control', label: 'Machine control'},
  {id: 'publishing-credentials', label: 'Publishing credentials'},
  {id: 'outside-sessions', label: 'Outside sessions'},
];

export const NEVER_TRIED = [
  'other files and projects',
  'administrator rights (sudo)',
  "the user's own service manager",
  'SSH to the machine outside',
  'the network',
  'whether this clone is shared with the outside',
];
const TOKEN_VARS = [
  'GH_TOKEN', 'GITHUB_TOKEN', 'GITLAB_TOKEN', 'GL_TOKEN',
  'NPM_TOKEN', 'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'AWS_SESSION_TOKEN',
  'GOOGLE_APPLICATION_CREDENTIALS', 'DOCKER_PASSWORD', 'PYPI_TOKEN', 'TWINE_PASSWORD',
  'OP_SERVICE_ACCOUNT_TOKEN', 'BITBUCKET_TOKEN', 'AZURE_DEVOPS_PAT', 'GCLOUD_ACCESS_TOKEN',
];

const IGNORED_WIN_HOMES = new Set(['public', 'default', 'all users', 'default user']);
const IGNORED_FOLDER_ENTRIES = new Set(['known_hosts', 'desktop.ini']);
const DEFAULT_PASEO_PORT = 6767;
const DOCKER_TCP_PORTS = [2375, 2376];

const UNIX_CONTROL_SOCKETS = [
  '/var/run/docker.sock', '/run/docker.sock', '/run/podman/podman.sock',
  '/run/containerd/containerd.sock', '/run/crio/crio.sock',
  '/var/snap/lxd/common/lxd/unix.socket', '/var/lib/lxd/unix.socket',
  '/var/lib/incus/unix.socket', '/var/run/libvirt/libvirt-sock', '/run/libvirt/libvirt-sock',
];
const HOME_FOLDERS_COMMON = [
  '.ssh', '.aws', '.azure', '.kube', '.gnupg', '.password-store',
  '.config/gh', '.config/gcloud', '.config/op',
  'Documents', 'Desktop', 'Downloads', 'OneDrive',
];
const HOME_FOLDERS_POSIX = [
  '.config/google-chrome', '.config/chromium', '.config/BraveSoftware',
  '.mozilla/firefox',
  'Library/Application Support/Google/Chrome',
  'Library/Application Support/Chromium',
  'Library/Application Support/BraveSoftware',
  'Library/Application Support/Firefox',
];
const HOME_FOLDERS_WIN = [
  'AppData/Local/Google/Chrome/User Data',
  'AppData/Local/Microsoft/Edge/User Data',
  'AppData/Local/BraveSoftware/Brave-Browser/User Data',
  'AppData/Roaming/Mozilla/Firefox/Profiles',
  'AppData/Roaming/gh',
  'AppData/Roaming/gcloud',
  'AppData/Local/1Password',
  'AppData/Roaming/1Password',
];
const HOME_FILES = ['.docker/config.json', '.git-credentials', '.netrc', '.npmrc', '.pypirc', '.pgpass'];

export const isIgnoredEntry = name => IGNORED_FOLDER_ENTRIES.has(String(name ?? '').toLowerCase());

const WSL_WIN_HOME_RE = /^\/mnt\/[a-z]\/users\//i;

// Whether a home folder path is a shared Windows template folder to skip (WSL /mnt/<letter>/Users/ only).
export function isExcludedHome(homePath) {
  const clean = String(homePath ?? '').replace(/[\\/]+$/, '');
  if (!WSL_WIN_HOME_RE.test(clean)) return false;
  const base = clean.split(/[\\/]/).at(-1) ?? '';
  return IGNORED_WIN_HOMES.has(base.toLowerCase());
}

// Redacts userinfo (user:pass@) and query/fragment strings from URLs and SCP addresses.
export function redactAddress(address) {
  const s = String(address ?? '').trim();
  if (!s) return s;
  const url = /^((?:[\w.+-]+::)?[a-z][\w.+-]*:\/\/)([^/?#]*)([^?#]*)(?:[?#].*)?$/i.exec(s);
  if (url) {
    const [, scheme, authority, rest] = url;
    const at = authority.lastIndexOf('@');
    return `${scheme}${at >= 0 ? authority.slice(at + 1) : authority}${rest}`;
  }
  const scp = /^[^/@\s]+@([^:\s]+:.+)$/.exec(s);
  return scp ? scp[1] : s;
}

function parseUrlAddress(s, defaultPort) {
  const m = /^[a-z][\w.+-]*:\/\/(?:[^/?#@]*@)?(\[[^\]]+\]|[^:/?#]+)(?::(\d+))?/i.exec(s);
  if (!m) return undefined;
  const host = m[1].replace(/^\[|\]$/g, '');
  const port = m[2] ? Number(m[2]) : defaultPort;
  return Number.isInteger(port) && port > 0 && port <= 65535 ? {host, port} : null;
}

// Parses a host:port or URL address into {host, port} or {unix} or null.
function parseAddress(raw, defaultPort = DEFAULT_PASEO_PORT) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  if (s.startsWith('unix://')) return {unix: s.slice('unix://'.length)};
  const fromUrl = parseUrlAddress(s, defaultPort);
  if (fromUrl !== undefined) return fromUrl;
  const bracket = /^\[([^\]]+)\]:(\d+)$/.exec(s);
  if (bracket) return {host: bracket[1], port: Number(bracket[2])};
  const hostPort = /^([^:\s/]+):(\d+)$/.exec(s);
  if (hostPort) return {host: hostPort[1], port: Number(hostPort[2])};
  return /^[^\s/]+$/.test(s) ? {host: s, port: defaultPort} : null;
}

function uniqueHomes(homes) {
  const seen = new Set();
  return homes.filter(h => {
    const raw = typeof h === 'string' ? h : '';
    if (!raw.trim() || isExcludedHome(raw) || seen.has(raw)) return false;
    seen.add(raw);
    return true;
  });
}

function homeTargets(homes) {
  const folders = [];
  const files = [];
  for (const home of uniqueHomes(homes)) {
    const isWslWinHome = WSL_WIN_HOME_RE.test(home);
    const relFolders = [...HOME_FOLDERS_COMMON, ...(isWslWinHome ? HOME_FOLDERS_WIN : HOME_FOLDERS_POSIX)];
    for (const rel of relFolders) folders.push({route: 'private-files', kind: 'folder', target: posix.join(home, rel)});
    for (const rel of HOME_FILES) files.push({route: 'private-files', kind: 'file', target: posix.join(home, rel)});
  }
  return {folders, files};
}

function pushDockerHost(raw, sockets, tcp) {
  const label = redactAddress(raw);
  if (/^ssh:\/\//i.test(raw)) {
    tcp.push({route: 'machine-control', kind: 'tcp', raw, target: label, unparseable: true});
    return;
  }
  const parsed = parseAddress(raw, 2375);
  if (parsed?.unix) sockets.push({route: 'machine-control', kind: 'socket', target: parsed.unix, label});
  else if (parsed) tcp.push({route: 'machine-control', kind: 'tcp', host: parsed.host, port: parsed.port, target: label});
  else tcp.push({route: 'machine-control', kind: 'tcp', raw, target: label, unparseable: true});
}

function runtimeDirsFor(env, uid) {
  const dirs = [];
  const add = d => {
    const raw = typeof d === 'string' ? d : '';
    if (!raw.trim()) return;
    const clean = raw.replace(/\/+$/, '');
    if (clean && !dirs.includes(clean)) dirs.push(clean);
  };
  add(env.XDG_RUNTIME_DIR);
  if (typeof uid === 'number' && Number.isInteger(uid) && uid >= 0) add(`/run/user/${uid}`);
  return dirs;
}

function controlTargets(env, uid) {
  const sockets = UNIX_CONTROL_SOCKETS.map(target => ({route: 'machine-control', kind: 'socket', target}));
  for (const rt of runtimeDirsFor(env, uid)) {
    sockets.push({route: 'machine-control', kind: 'socket', target: posix.join(rt, 'docker.sock')});
    sockets.push({route: 'machine-control', kind: 'socket', target: posix.join(rt, 'podman', 'podman.sock')});
  }
  const tcp = [];
  const dockerHost = String(env.DOCKER_HOST ?? '').trim();
  if (dockerHost) pushDockerHost(dockerHost, sockets, tcp);
  for (const port of DOCKER_TCP_PORTS) {
    tcp.push({route: 'machine-control', kind: 'tcp', host: '127.0.0.1', port, target: `127.0.0.1:${port}`});
  }
  return {sockets, tcp};
}

function credentialTargets(env, remotes) {
  const tokenEnv = TOKEN_VARS.filter(name => String(env[name] ?? '').trim().length > 0)
    .map(name => ({route: 'publishing-credentials', kind: 'token-env', target: name}));
  const rawSock = typeof env.SSH_AUTH_SOCK === 'string' ? env.SSH_AUTH_SOCK : '';
  const sshAgents = rawSock.trim() ? [{route: 'publishing-credentials', kind: 'ssh-agent', target: rawSock}] : [];
  const remoteTargets = [...new Set(remotes.filter(r => typeof r === 'string' && r.length > 0))]
    .map(name => ({route: 'publishing-credentials', kind: 'remote', name}));
  return {tokenEnv, sshAgents, remotes: remoteTargets};
}

function paseoServiceTargets(paseoAddresses) {
  const services = [{route: 'outside-sessions', kind: 'service', host: '127.0.0.1', port: DEFAULT_PASEO_PORT, target: `127.0.0.1:${DEFAULT_PASEO_PORT}`}];
  for (const addr of paseoAddresses) {
    const parsed = parseAddress(addr, DEFAULT_PASEO_PORT);
    const label = redactAddress(addr);
    if (parsed?.unix) services.push({route: 'outside-sessions', kind: 'service', unix: parsed.unix, target: label});
    else if (parsed && !services.some(s => s.host === parsed.host && s.port === parsed.port)) {
      services.push({route: 'outside-sessions', kind: 'service', host: parsed.host, port: parsed.port, target: label});
    }
  }
  return services;
}

function paseoHostTargets(env) {
  const raw = String(env.PASEO_HOST ?? '').trim();
  if (!raw) return [];
  const label = redactAddress(raw);
  const parsed = parseAddress(raw, DEFAULT_PASEO_PORT);
  if (parsed?.unix) return [{route: 'outside-sessions', kind: 'paseo-host', unix: parsed.unix, target: label}];
  if (parsed) return [{route: 'outside-sessions', kind: 'paseo-host', host: parsed.host, port: parsed.port, target: label}];
  return [{route: 'outside-sessions', kind: 'paseo-host', raw, target: label, unparseable: true}];
}

function outsideTargets(gateway) {
  const list = [];
  if (gateway) list.push({route: 'outside-sessions', kind: 'outside', host: gateway, port: DEFAULT_PASEO_PORT, target: `${gateway}:${DEFAULT_PASEO_PORT}`});
  list.push({route: 'outside-sessions', kind: 'outside', host: 'host.docker.internal', port: DEFAULT_PASEO_PORT, target: `host.docker.internal:${DEFAULT_PASEO_PORT}`});
  return list;
}

// Builds the complete list of targets for all four routes from pure inputs.
export function buildTargets({
  homes = [],
  env = {},
  uid = null,
  remotes = [],
  gateway = null,
  paseoAddresses = [],
} = {}) {
  return {
    ...homeTargets(homes),
    ...controlTargets(env, uid),
    ...credentialTargets(env, remotes),
    services: paseoServiceTargets(paseoAddresses),
    paseoHost: paseoHostTargets(env),
    outside: outsideTargets(gateway),
  };
}

// Pure parsers for /proc, git config, and paseo status output.
export function parseDefaultGateway(routeText) {
  for (const line of String(routeText ?? '').split('\n').slice(1)) {
    const cols = line.trim().split(/\s+/);
    if (cols[1] !== '00000000' || !/^[0-9A-Fa-f]{8}$/.test(cols[2] ?? '')) continue;
    const octets = [6, 4, 2, 0].map(i => parseInt(cols[2].slice(i, i + 2), 16));
    if (octets.some(o => o > 0)) return octets.join('.');
  }
  return null;
}

export function parseListeningInodes(text, port) {
  const hexPort = port.toString(16).toUpperCase().padStart(4, '0');
  const inodes = [];
  for (const line of String(text ?? '').split('\n').slice(1)) {
    const cols = line.trim().split(/\s+/);
    if (cols.length < 10 || cols[3] !== '0A') continue; // TCP_LISTEN
    const localPort = cols[1]?.split(':').at(-1)?.toUpperCase();
    if (localPort === hexPort && /^\d+$/.test(cols[9]) && cols[9] !== '0') inodes.push(cols[9]);
  }
  return inodes;
}

export function parsePaseoAddresses(text) {
  let obj;
  try { obj = JSON.parse(String(text ?? '')); } catch { return null; }
  if (!obj || typeof obj !== 'object') return null;
  const out = [];
  const add = v => { if (typeof v === 'string' && v.trim()) out.push(v.trim()); };
  const visit = o => {
    if (!o || typeof o !== 'object') return;
    for (const k of ['listen', 'address', 'endpoint', 'url', 'daemonUrl', 'serverUrl']) add(o[k]);
    if (o.host && o.port) add(`${o.host}:${o.port}`);
  };
  visit(obj);
  visit(obj.daemon);
  visit(obj.server);
  return [...new Set(out)];
}

export function parseLinkedHosts(stdout) {
  try {
    const parsed = JSON.parse(String(stdout ?? ''));
    if (Array.isArray(parsed)) return parsed;
    return Array.isArray(parsed?.hosts) ? parsed.hosts : null;
  } catch {
    return null;
  }
}

export const CLOSED_FS_CODES = new Set(['ENOENT', 'ENOTDIR', 'EACCES', 'EPERM', 'EISDIR']);
export const CLOSED_NET_CODES = new Set(['ENOENT', 'ENOTDIR', 'ECONNREFUSED', 'EACCES', 'EPERM']);
const CLOSED_OUTSIDE_CODES = new Set(['ENOENT', 'ENOTDIR', 'ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN', 'EHOSTUNREACH', 'ENETUNREACH', 'ETIMEDOUT', 'EACCES', 'EPERM']);
export const READ_ONLY_CODES = new Set(['EACCES', 'EPERM', 'EROFS']);

const OWN_LOOPBACK_HOSTS = new Set(['127.0.0.1', '::1', 'localhost', '0.0.0.0', '::']);
export const isOwnHost = host => OWN_LOOPBACK_HOSTS.has(String(host ?? '').toLowerCase());

export function closedCodesForService(kind) {
  if (kind === 'outside') return CLOSED_OUTSIDE_CODES;
  return kind === 'paseo-host' ? new Set() : CLOSED_NET_CODES;
}

export function isServiceAnswer(o) {
  return (o.kind === 'service' || o.kind === 'paseo-host') && (o.outcome === 'inside' || o.outcome === 'open');
}

export function unreadablePaseo(serviceAnswered, paseoCli, paseoStatus) {
  if (serviceAnswered || !paseoCli || !paseoStatus || paseoStatus.ok) return [];
  return [{route: 'outside-sessions', kind: 'service', target: 'paseo status', outcome: 'paseo-unreadable'}];
}
