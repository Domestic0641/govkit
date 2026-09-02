import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { access, mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:net';
import { delimiter, isAbsolute, join, win32 } from 'node:path';
import { tmpdir } from 'node:os';

const SAFE_HELPER_ARGUMENT = /^[A-Za-z0-9_./\\:@%+=,-]+$/u;
const SAFE_ACCOUNT = /^[A-Za-z0-9_.@+-]+$/u;
const SECRET_KEYS = new Set(['password', 'oauth_token', 'token']);

function authError(code, details = {}) {
  return Object.assign(new Error(code), { code, details: sanitizeAuthenticationDetails(details) });
}

export function sanitizeAuthenticationDetails(details = {}) {
  const safe = {};
  for (const [key, value] of Object.entries(details)) {
    if (SECRET_KEYS.has(key) || ['url', 'remoteUrl', 'endpoint', 'exactEndpoint', 'stdout', 'stderr', 'credential', 'secret'].includes(key)) continue;
    if (['host', 'account', 'protocol', 'route', 'endpointFingerprint', 'origin', 'guidance', 'published', 'immutableTag', 'field'].includes(key)) safe[key] = value;
  }
  return safe;
}

export function parseCanonicalEndpoint(input) {
  if (typeof input !== 'string' || !input || /[\r\n]/u.test(input)) throw authError('authentication-endpoint-invalid');
  if (/^[^/:@]+@[^/:]+:.+/u.test(input)) {
    const match = /^([^/:@]+)@([^/:]+):(.+)$/u.exec(input);
    if (!match || match[3].startsWith('/') || match[3].includes('..') || match[3].includes('\\')) throw authError('authentication-endpoint-invalid');
    const [, account, host, repository] = match;
    return endpoint(input, 'ssh', host, account, repository);
  }
  let parsed;
  try { parsed = new URL(input); } catch {
    if (isAbsolute(input)) return endpoint(input, 'file', 'local', 'local', input);
    throw authError('authentication-endpoint-invalid');
  }
  if (parsed.password || parsed.search || parsed.hash || (parsed.protocol !== 'ssh:' && parsed.username)) throw authError('authentication-endpoint-credentials-rejected');
  if (!['https:', 'ssh:', 'file:'].includes(parsed.protocol)) throw authError('authentication-protocol-unsupported', { protocol: parsed.protocol.replace(':', '') });
  if (parsed.protocol === 'file:') return endpoint(input, 'file', 'local', 'local', parsed.pathname);
  if (!parsed.hostname || !parsed.pathname || parsed.pathname === '/') throw authError('authentication-endpoint-invalid');
  return endpoint(input, parsed.protocol.slice(0, -1), parsed.hostname.toLowerCase(), parsed.username || null, parsed.pathname.replace(/^\//u, ''));
}

function endpoint(exactEndpoint, protocol, host, accountHint, repository) {
  const identity = `${protocol}\0${host}\0${repository.replace(/\.git$/u, '')}`;
  return Object.freeze({ exactEndpoint, protocol, host, accountHint, repository, endpointFingerprint: `sha256:${createHash('sha256').update(identity).digest('hex').slice(0, 16)}` });
}

export function parseCredentialHelper(specification, { path = process.env.PATH ?? '', pathDelimiter = delimiter, origin } = {}) {
  if (typeof specification !== 'string' || !specification.trim() || specification.startsWith('!') || /[`$;&|<>\r\n]/u.test(specification)) throw authError('authentication-helper-unsupported', { origin });
  const parts = specification.trim().split(/\s+/u);
  if (parts.some((part) => !SAFE_HELPER_ARGUMENT.test(part))) throw authError('authentication-helper-unsafe-arguments', { origin });
  const command = parts.shift();
  const candidates = [];
  if (isAbsolute(command) || win32.isAbsolute(command)) candidates.push(command);
  else {
    const helperName = command.startsWith('git-credential-') ? command : `git-credential-${command}`;
    for (const directory of path.split(pathDelimiter).filter(Boolean)) candidates.push(join(directory, helperName));
  }
  return { command, args: parts, candidates, origin };
}

export async function resolveCredentialHelper(parsed) {
  const resolved = [];
  for (const candidate of parsed.candidates) {
    try { await access(candidate, constants.X_OK); resolved.push(candidate); } catch { /* not executable here */ }
  }
  if (resolved.length !== 1) throw authError(resolved.length ? 'authentication-helper-ambiguous' : 'authentication-helper-unresolved', { origin: parsed.origin });
  return Object.freeze({ executable: resolved[0], args: Object.freeze([...parsed.args]), origin: parsed.origin });
}

export function selectAuthenticationRoute(endpointIdentity, candidates) {
  const compatible = candidates.filter((candidate) => candidate.protocol === endpointIdentity.protocol && candidate.host === endpointIdentity.host);
  if (compatible.length === 0) throw authError('authentication-missing', { host: endpointIdentity.host, protocol: endpointIdentity.protocol, guidance: endpointIdentity.protocol === 'ssh' ? 'Prepare an SSH key accepted by this host and retry.' : 'Prepare one supported token, helper, or active GitHub CLI account and retry.' });
  if (compatible.length > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: endpointIdentity.protocol, guidance: 'Leave exactly one matching account and route active, then retry.' });
  const selected = compatible[0];
  if (!selected.account || !SAFE_ACCOUNT.test(selected.account)) throw authError('authentication-account-unsupported', { host: endpointIdentity.host, route: selected.route });
  return selected;
}

export function publicAuthenticationIdentity(context) {
  return Object.freeze({ host: context.host, account: context.account, protocol: context.protocol, route: context.route, endpointFingerprint: context.endpointFingerprint });
}

export async function sealAuthenticationContext(endpointIdentity, selected, { responderPath = join(import.meta.dirname, 'release-credential-responder.mjs') } = {}) {
  const context = { ...endpointIdentity, account: selected.account, route: selected.route, responderPath, sshCommand: selected.sshCommand ?? null, cleanup: async () => {} };
  if (selected.secret) {
    const root = await mkdtemp(join(tmpdir(), 'osgk-release-auth-'));
    const socketPath = process.platform === 'win32' ? `\\\\.\\pipe\\osgk-release-${createHash('sha256').update(root).digest('hex').slice(0, 20)}` : join(root, 'credential.sock');
    const secret = selected.secret;
    const server = createServer((socket) => {
      let input = '';
      socket.setEncoding('utf8');
      socket.on('data', (chunk) => { input += chunk; });
      socket.on('end', () => {
        let request;
        try { request = JSON.parse(input); } catch { socket.end(); return; }
        if (request.operation !== 'get' || request.protocol !== context.protocol || request.host !== context.host || normalizeRepository(request.path) !== normalizeRepository(context.repository)) { socket.end(); return; }
        socket.end(`username=${context.account}\npassword=${secret}\n\n`);
      });
    });
    try {
      await new Promise((resolveReady, reject) => { server.once('error', reject); server.listen(socketPath, resolveReady); });
    } catch (error) { await rm(root, { recursive: true, force: true }); throw error; }
    context.socketPath = socketPath;
    let cleaned = false;
    context.cleanup = async () => {
      if (cleaned) return;
      cleaned = true;
      await new Promise((resolveClosed) => server.close(resolveClosed));
      await rm(root, { recursive: true, force: true });
    };
  }
  return Object.seal(context);
}

function normalizeRepository(value) {
  return typeof value === 'string' && value ? value.replace(/^\/+|\/+$/gu, '') : null;
}

export function authenticationGitOptions(context) {
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
  for (const key of ['GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS']) delete env[key];
  const config = ['-c', 'core.hooksPath=/dev/null'];
  if (context.protocol === 'ssh') env.GIT_SSH_COMMAND = context.sshCommand ?? 'ssh -o BatchMode=yes -o NumberOfPasswordPrompts=0';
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

function parseCredentialOutput(text) {
  const values = Object.fromEntries(text.split('\n').filter(Boolean).map((line) => { const index = line.indexOf('='); return index < 1 ? ['', ''] : [line.slice(0, index), line.slice(index + 1)]; }));
  if (!values.username || !values.password) throw authError('authentication-helper-invalid-output');
  return { account: values.username, secret: values.password };
}

export async function discoverAuthenticationCandidates(endpointIdentity, { cwd, env = process.env, run, helperSpecifications, actorLookup = githubActor } = {}) {
  if (endpointIdentity.protocol === 'file') return [{ protocol: 'file', host: 'local', account: 'local', route: 'local' }];
  if (endpointIdentity.protocol === 'ssh') {
    if (endpointIdentity.host !== 'github.com' || !run) throw authError('authentication-ssh-identity-unsupported', { host: endpointIdentity.host, protocol: 'ssh' });
    const sshCommand = 'ssh -o BatchMode=yes -o NumberOfPasswordPrompts=0';
    const identity = await run('ssh', ['-T', '-o', 'BatchMode=yes', '-o', 'NumberOfPasswordPrompts=0', `${endpointIdentity.accountHint ?? 'git'}@${endpointIdentity.host}`], { cwd, env });
    const account = /Hi\s+([^!\s]+)!\s+You've successfully authenticated/iu.exec(`${identity.stdout}\n${identity.stderr}`)?.[1];
    if (!account) throw authError('authentication-ssh-identity-failed', { host: endpointIdentity.host, protocol: 'ssh', guidance: 'Prepare one GitHub SSH identity for this host and retry.' });
    return [{ protocol: 'ssh', host: endpointIdentity.host, account, route: 'ssh', sshCommand }];
  }
  const candidates = [];
  const tokens = [...new Set([env.GH_TOKEN, env.GITHUB_TOKEN].filter(Boolean))];
  if (tokens.length > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: 'https', guidance: 'Leave one matching environment token active, then retry.' });
  if (tokens.length === 1) {
    if (endpointIdentity.host !== 'github.com') throw authError('authentication-environment-host-unsupported', { host: endpointIdentity.host, protocol: 'https' });
    const account = await actorLookup(tokens[0], endpointIdentity.host);
    candidates.push({ protocol: 'https', host: endpointIdentity.host, account, route: 'environment-token', secret: tokens[0] });
  }

  let specifications = helperSpecifications;
  if (!specifications && run) {
    specifications = [];
    for (const [scope, origin] of [['--system', 'system'], ['--global', 'user']]) {
      const discoveryEnv = { ...env }; delete discoveryEnv.GIT_CONFIG_NOSYSTEM; delete discoveryEnv.GIT_CONFIG_GLOBAL;
      const result = await run('git', ['config', '--no-includes', scope, '--get-all', 'credential.helper'], { cwd, env: discoveryEnv });
      if (result.status === 0) specifications.push(...result.stdout.split('\n').filter(Boolean).map((value) => ({ value, origin })));
      else if (result.status !== 1) throw authError('authentication-helper-discovery-failed', { origin });
    }
  }
  if (specifications?.length > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: 'https', guidance: 'Configure exactly one supported direct credential helper, then retry.' });
  if (specifications?.length === 1 && run) {
    const specification = typeof specifications[0] === 'string' ? { value: specifications[0], origin: 'fixture' } : specifications[0];
    const helper = await resolveCredentialHelper(parseCredentialHelper(specification.value, { path: env.PATH, origin: specification.origin }));
    const request = `protocol=https\nhost=${endpointIdentity.host}\npath=${endpointIdentity.repository}\n\n`;
    const result = await run(helper.executable, [...helper.args, 'get'], { cwd, env, input: request });
    if (result.status !== 0) throw authError('authentication-helper-failed', { origin: helper.origin });
    const credential = parseCredentialOutput(result.stdout);
    if (endpointIdentity.host !== 'github.com') throw authError('authentication-helper-identity-unsupported', { host: endpointIdentity.host, route: 'git-helper', origin: helper.origin });
    const account = await actorLookup(credential.secret, endpointIdentity.host);
    candidates.push({ protocol: 'https', host: endpointIdentity.host, account, route: 'git-helper', origin: helper.origin, secret: credential.secret });
  }

  if (run && tokens.length === 0) {
    try {
      const status = await run('gh', ['auth', 'status', '--hostname', endpointIdentity.host], { cwd, env });
      const accounts = [...status.stderr.matchAll(/account\s+([^\s(]+)/giu)].map((match) => match[1]);
      if (new Set(accounts).size > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: 'https', guidance: 'Select one GitHub CLI account for this host outside the release command, then retry.' });
      const identity = await run('gh', ['api', '--hostname', endpointIdentity.host, 'user', '--jq', '.login'], { cwd, env });
      if (identity.status === 0 && identity.stdout.trim()) {
        const account = identity.stdout.trim();
        const token = await run('gh', ['auth', 'token', '--hostname', endpointIdentity.host, '--user', account], { cwd, env });
        if (token.status === 0 && token.stdout.trim()) candidates.push({ protocol: 'https', host: endpointIdentity.host, account, route: 'github-cli', secret: token.stdout.trim() });
      }
    } catch (error) {
      if (error?.code === 'authentication-ambiguous') throw error;
      /* unavailable CLI is not an authentication route */
    }
  }
  return candidates;
}

async function githubActor(token, host = "github.com", fetchImpl = globalThis.fetch) {
  if (host !== "github.com") {
    throw new Error("Environment-token actor lookup is supported only for github.com.");
  }
  let response;
  try { response = await fetchImpl('https://api.github.com/user', { headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'User-Agent': 'openspec-governance-kit-release' }, redirect: 'error' }); }
  catch { throw authError('authentication-actor-lookup-failed', { host: 'github.com', guidance: 'Restore this credential and retry.' }); }
  if (!response.ok) throw authError('authentication-actor-lookup-failed', { host: 'github.com', guidance: 'Restore this credential and retry.' });
  let body;
  try { body = await response.json(); } catch { throw authError('authentication-actor-lookup-failed', { host: 'github.com' }); }
  if (!body?.login || !SAFE_ACCOUNT.test(body.login)) throw authError('authentication-account-unsupported', { host: 'github.com' });
  return body.login;
}

export async function qualifyReleaseAuthentication(exactEndpoint, options = {}) {
  const endpointIdentity = parseCanonicalEndpoint(exactEndpoint);
  const candidates = options.candidates ?? await discoverAuthenticationCandidates(endpointIdentity, options);
  const selected = selectAuthenticationRoute(endpointIdentity, candidates);
  return await sealAuthenticationContext(endpointIdentity, selected, options);
}
