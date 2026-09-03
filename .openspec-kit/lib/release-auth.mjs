import { createHash } from 'node:crypto';
import { mkdtemp, realpath, rm, stat } from 'node:fs/promises';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { homedir, tmpdir } from 'node:os';

const SAFE_ACCOUNT = /^[A-Za-z0-9_.@+-]+$/u;
const SECRET_KEYS = new Set(['password', 'oauth_token', 'token']);

function authError(code, details = {}) {
  return Object.assign(new Error(code), { code, details: sanitizeAuthenticationDetails(details) });
}

export function sanitizeAuthenticationDetails(details = {}) {
  const safe = {};
  for (const [key, value] of Object.entries(details)) {
    if (SECRET_KEYS.has(key) || ['url', 'remoteUrl', 'endpoint', 'exactEndpoint', 'stdout', 'stderr', 'credential', 'secret', 'tokenSource'].includes(key)) continue;
    if (['host', 'account', 'protocol', 'route', 'endpointFingerprint', 'guidance', 'published', 'immutableTag', 'field'].includes(key)) safe[key] = value;
  }
  return safe;
}

export function parseCanonicalEndpoint(input) {
  if (typeof input !== 'string' || !input || /[\r\n]/u.test(input)) throw authError('authentication-endpoint-invalid');
  let parsed;
  try { parsed = new URL(input); } catch { throw authError('authentication-protocol-unsupported', { guidance: 'Configure origin with one credential-free HTTPS URL and retry.' }); }
  if (parsed.username || parsed.password) throw authError('authentication-endpoint-credentials-rejected');
  if (parsed.protocol !== 'https:') throw authError('authentication-protocol-unsupported', { protocol: parsed.protocol.replace(':', ''), guidance: 'Release authentication supports HTTPS with GitHub CLI only.' });
  if (parsed.search || parsed.hash || !parsed.hostname || !parsed.pathname || parsed.pathname === '/') throw authError('authentication-endpoint-invalid');
  const repository = parsed.pathname.replace(/^\/+|\/+$/gu, '');
  if (!repository || repository.includes('..') || repository.includes('\\')) throw authError('authentication-endpoint-invalid');
  const host = parsed.hostname.toLowerCase();
  const identity = `https\0${host}\0${repository.replace(/\.git$/u, '')}`;
  return Object.freeze({ exactEndpoint: input, protocol: 'https', host, repository, endpointFingerprint: `sha256:${createHash('sha256').update(identity).digest('hex').slice(0, 16)}` });
}

export function publicAuthenticationIdentity(context) {
  return Object.freeze({ host: context.host, account: context.account, protocol: context.protocol, route: context.route, endpointFingerprint: context.endpointFingerprint });
}

export async function sealAuthenticationContext(endpointIdentity, selected, { responderPath = join(import.meta.dirname, 'release-credential-responder.mjs'), createServerImpl = createServer } = {}) {
  if (!selected.account || !SAFE_ACCOUNT.test(selected.account) || selected.route !== 'github-cli' || !selected.secret) throw authError('authentication-account-unsupported', { host: endpointIdentity.host, route: selected.route });
  const context = { ...endpointIdentity, account: selected.account, route: 'github-cli', responderPath, cleanup: async () => {} };
  const root = await mkdtemp(join(tmpdir(), 'osgk-release-auth-'));
  const socketPath = process.platform === 'win32' ? `\\\\.\\pipe\\osgk-release-${createHash('sha256').update(root).digest('hex').slice(0, 20)}` : join(root, 'credential.sock');
  let secret = selected.secret;
  const server = createServerImpl({ allowHalfOpen: true }, (socket) => {
    let input = '';
    let handled = false;
    const respond = () => {
      if (handled) return;
      handled = true;
      let request;
      try { request = JSON.parse(input.trimEnd()); } catch { socket.end(); return; }
      if (request.operation !== 'get' || request.protocol !== 'https' || request.host !== context.host || normalizeRepository(request.path) !== normalizeRepository(context.repository)) { socket.end(); return; }
      socket.end(`username=${context.account}\npassword=${secret}\n\n`);
    };
    socket.on('error', () => {});
    socket.setEncoding('utf8');
    socket.on('data', (chunk) => { input += chunk; if (input.endsWith('\n')) respond(); });
    socket.on('end', respond);
  });
  try { await new Promise((resolveReady, reject) => { server.once('error', reject); server.listen(socketPath, resolveReady); }); }
  catch (error) { await rm(root, { recursive: true, force: true }); throw error; }
  context.socketPath = socketPath;
  let cleaned = false;
  context.cleanup = async () => {
    if (cleaned) return;
    cleaned = true;
    await new Promise((resolveClosed) => server.close(resolveClosed));
    secret = undefined;
    await rm(root, { recursive: true, force: true });
  };
  return Object.seal(context);
}

function normalizeRepository(value) {
  return typeof value === 'string' && value ? value.replace(/^\/+|\/+$/gu, '') : null;
}

export function authenticationGitOptions(context) {
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
  for (const key of ['GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS']) delete env[key];
  const config = ['-c', 'core.hooksPath=/dev/null'];
  if (context.socketPath) {
    env.OSGK_RELEASE_CREDENTIAL_SOCKET = context.socketPath;
    env.OSGK_RELEASE_NODE = process.execPath;
    env.OSGK_RELEASE_RESPONDER = context.responderPath;
    config.push('-c', 'credential.helper=', '-c', 'credential.useHttpPath=true', '-c', 'credential.helper=!"$OSGK_RELEASE_NODE" "$OSGK_RELEASE_RESPONDER"');
  }
  return { env, config };
}

export function assertAuthenticationStable(original, current) {
  for (const field of ['host', 'account', 'protocol', 'route', 'exactEndpoint', 'endpointFingerprint']) {
    if (original[field] !== current[field]) throw authError('authentication-drift', { field, host: original.host, account: original.account, protocol: original.protocol, route: original.route, endpointFingerprint: original.endpointFingerprint });
  }
  return true;
}

export async function revalidateAuthentication(original, createCurrent) {
  const current = await createCurrent();
  try { assertAuthenticationStable(original, current); return true; }
  finally { await current.cleanup(); }
}

function parseStatus(result, host) {
  let body;
  try { body = JSON.parse(result.stdout || '{}'); } catch { throw authError('authentication-status-invalid', { host, guidance: 'Update GitHub CLI and retry.' }); }
  return Array.isArray(body.hosts?.[host]) ? body.hosts[host] : [];
}

async function statusEntries(endpointIdentity, run, cwd, env, active = false) {
  const args = ['auth', 'status', '--hostname', endpointIdentity.host];
  if (active) args.push('--active');
  args.push('--json', 'hosts');
  let result;
  try { result = await run('gh', args, { cwd, env }); }
  catch { throw authError('authentication-github-cli-missing', { host: endpointIdentity.host, guidance: 'Install GitHub CLI, then rerun ./osgk-release.' }); }
  if (result.status !== 0 && /unknown flag:[^\n]*--(?:json|active)/iu.test(result.stderr)) {
    throw authError('authentication-github-cli-unsupported', {
      host: endpointIdentity.host,
      guidance: 'Upgrade GitHub CLI until gh auth status --help lists both --json and --active, then rerun ./osgk-release.',
    });
  }
  if (result.status !== 0 && !result.stdout.trim()) throw authError('authentication-status-failed', { host: endpointIdentity.host, guidance: 'Run gh auth status for this host, correct the reported problem, and retry.' });
  return parseStatus(result, endpointIdentity.host);
}

function githubCliHostsPath(env) {
  if (env.GH_CONFIG_DIR) return join(env.GH_CONFIG_DIR, 'hosts.yml');
  if (env.XDG_CONFIG_HOME) return join(env.XDG_CONFIG_HOME, 'gh', 'hosts.yml');
  if (process.platform === 'win32' && env.APPDATA) return join(env.APPDATA, 'GitHub CLI', 'hosts.yml');
  return join(homedir(), '.config', 'gh', 'hosts.yml');
}

async function protectedTokenSource(entry, endpointIdentity, { env, inspectFile = stat, resolveFile = realpath, effectiveUserId = process.geteuid?.() }) {
  if (entry.tokenSource === 'keyring') return true;
  if (typeof entry.tokenSource !== 'string' || !entry.tokenSource.includes('/')) return false;
  try {
    const [source, expected] = await Promise.all([resolveFile(entry.tokenSource), resolveFile(githubCliHostsPath(env))]);
    if (source !== expected || effectiveUserId === undefined) return false;
    const metadata = await inspectFile(source);
    return metadata.uid === effectiveUserId && (metadata.mode & 0o077) === 0;
  } catch { return false; }
}

async function secureActiveEntry(entries, endpointIdentity, options) {
  const successful = entries.filter((entry) => entry.active && entry.state === 'success');
  if (successful.length !== 1) throw authError('authentication-missing', { host: endpointIdentity.host, protocol: 'https', guidance: 'Run ./osgk-release in an attended terminal to sign in with GitHub CLI.' });
  const entry = successful[0];
  if (!await protectedTokenSource(entry, endpointIdentity, options)) throw authError('authentication-storage-unsafe', { host: endpointIdentity.host, account: entry.login, guidance: 'Use the operating system credential store or protect GitHub CLI hosts.yml with current-user ownership and mode 600, remove environment token overrides, and retry.' });
  if (!entry.login || !SAFE_ACCOUNT.test(entry.login)) throw authError('authentication-account-unsupported', { host: endpointIdentity.host, route: 'github-cli' });
  return entry;
}

export async function discoverGitHubCliAuthentication(endpointIdentity, { cwd, env = process.env, run, attended = Boolean(process.stdin.isTTY && process.stdout.isTTY), confirmLogin, inspectFile, resolveFile, effectiveUserId } = {}) {
  if (!run) throw authError('authentication-github-cli-missing', { host: endpointIdentity.host });
  let entries = await statusEntries(endpointIdentity, run, cwd, env);
  if (entries.length > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: 'https', guidance: `Use gh auth switch --hostname ${endpointIdentity.host} outside the release command, leave one account active, and retry.` });
  let createdLogin = false;
  if (entries.length > 0 && entries.every((entry) => entry.state !== 'success')) throw authError('authentication-expired', { host: endpointIdentity.host, guidance: `Repair the existing GitHub CLI login for ${endpointIdentity.host}, then retry.` });
  if (entries.length === 0) {
    if (!attended) throw authError('authentication-headless-login-required', { host: endpointIdentity.host, guidance: `In an attended terminal run gh auth login --hostname ${endpointIdentity.host} --git-protocol https --web, then retry.` });
    if (!confirmLogin || await confirmLogin(endpointIdentity.host) !== 'yes') throw authError('authentication-login-declined', { host: endpointIdentity.host, guidance: 'No login was changed. Rerun when ready to sign in.' });
    const login = await run('gh', ['auth', 'login', '--hostname', endpointIdentity.host, '--git-protocol', 'https', '--web'], { cwd, env });
    if (login.status !== 0) throw authError('authentication-login-failed', { host: endpointIdentity.host, guidance: 'Complete GitHub CLI web login and retry.' });
    createdLogin = true;
    entries = await statusEntries(endpointIdentity, run, cwd, env, true);
  }
  let entry;
  try { entry = await secureActiveEntry(entries, endpointIdentity, { env, inspectFile, resolveFile, effectiveUserId }); }
  catch (error) {
    const unsafe = entries.find((candidate) => candidate.active && candidate.login);
    if (createdLogin && unsafe?.login) {
      const logout = await run('gh', ['auth', 'logout', '--hostname', endpointIdentity.host, '--user', unsafe.login], { cwd, env });
      if (logout.status !== 0) throw authError('authentication-unsafe-cleanup-failed', { host: endpointIdentity.host, account: unsafe.login, guidance: `Remove the newly created GitHub CLI login for ${unsafe.login} before retrying.` });
    }
    throw error;
  }
  const identity = await run('gh', ['api', '--hostname', endpointIdentity.host, 'user', '--jq', '.login'], { cwd, env });
  if (identity.status !== 0 || identity.stdout.trim() !== entry.login) throw authError('authentication-account-mismatch', { host: endpointIdentity.host, account: entry.login, guidance: 'Restore the selected GitHub CLI account and retry.' });
  const token = await run('gh', ['auth', 'token', '--hostname', endpointIdentity.host, '--user', entry.login], { cwd, env });
  if (token.status !== 0 || !token.stdout.trim()) throw authError('authentication-token-unavailable', { host: endpointIdentity.host, account: entry.login, guidance: 'Restore the selected GitHub CLI login and retry.' });
  return { protocol: 'https', host: endpointIdentity.host, account: entry.login, route: 'github-cli', secret: token.stdout.trim() };
}

export async function qualifyReleaseAuthentication(exactEndpoint, options = {}) {
  const endpointIdentity = parseCanonicalEndpoint(exactEndpoint);
  const selected = options.selected ?? await discoverGitHubCliAuthentication(endpointIdentity, options);
  return await sealAuthenticationContext(endpointIdentity, selected, options);
}
