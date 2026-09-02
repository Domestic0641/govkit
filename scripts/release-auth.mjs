import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { access, chmod, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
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
  Object.defineProperty(context, 'secret', { value: selected.secret ?? null, enumerable: false });
  if (selected.secret) {
    const root = await mkdtemp(join(tmpdir(), 'osgk-release-auth-'));
    const statePath = join(root, 'credential.json');
    await writeFile(statePath, JSON.stringify({ protocol: context.protocol, host: context.host, repository: context.repository, username: context.account, password: selected.secret }), { mode: 0o600 });
    await chmod(statePath, 0o600);
    context.statePath = statePath;
    context.cleanup = async () => { await rm(root, { recursive: true, force: true }); };
  }
  return Object.seal(context);
}

export function authenticationGitOptions(context) {
  const env = { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' };
  for (const key of ['GH_TOKEN', 'GITHUB_TOKEN', 'GIT_ASKPASS', 'SSH_ASKPASS']) delete env[key];
  const config = ['-c', 'core.hooksPath=/dev/null'];
  if (context.protocol === 'ssh') env.GIT_SSH_COMMAND = context.sshCommand ?? 'ssh -o BatchMode=yes -o NumberOfPasswordPrompts=0';
  if (context.statePath) {
    env.OSGK_RELEASE_CREDENTIAL_STATE = context.statePath;
    env.OSGK_RELEASE_NODE = process.execPath;
    env.OSGK_RELEASE_RESPONDER = context.responderPath;
    config.push('-c', 'credential.helper=', '-c', 'credential.helper=!"$OSGK_RELEASE_NODE" "$OSGK_RELEASE_RESPONDER"');
  }
  return { env, config };
}

export async function readCredentialState(path) {
  const value = JSON.parse(await readFile(path, 'utf8'));
  return value;
}

export function assertAuthenticationStable(original, current) {
  for (const field of ['host', 'account', 'protocol', 'route', 'exactEndpoint', 'endpointFingerprint']) {
    if (original[field] !== current[field]) throw authError('authentication-drift', { field, host: original.host, account: original.account, protocol: original.protocol, route: original.route, endpointFingerprint: original.endpointFingerprint });
  }
  return true;
}

function parseCredentialOutput(text) {
  const values = Object.fromEntries(text.split('\n').filter(Boolean).map((line) => { const index = line.indexOf('='); return index < 1 ? ['', ''] : [line.slice(0, index), line.slice(index + 1)]; }));
  if (!values.username || !values.password) throw authError('authentication-helper-invalid-output');
  return { account: values.username, secret: values.password };
}

export async function discoverAuthenticationCandidates(endpointIdentity, { cwd, env = process.env, run, helperSpecifications } = {}) {
  if (endpointIdentity.protocol === 'file') return [{ protocol: 'file', host: 'local', account: 'local', route: 'local' }];
  if (endpointIdentity.protocol === 'ssh') return [{ protocol: 'ssh', host: endpointIdentity.host, account: endpointIdentity.accountHint ?? 'git', route: 'ssh', sshCommand: 'ssh -o BatchMode=yes -o NumberOfPasswordPrompts=0' }];
  const candidates = [];
  const tokens = [...new Set([env.GH_TOKEN, env.GITHUB_TOKEN].filter(Boolean))];
  if (tokens.length > 1) throw authError('authentication-ambiguous', { host: endpointIdentity.host, protocol: 'https', guidance: 'Leave one matching environment token active, then retry.' });
  if (tokens.length === 1 && env.GITHUB_ACTOR) candidates.push({ protocol: 'https', host: endpointIdentity.host, account: env.GITHUB_ACTOR, route: 'environment-token', secret: tokens[0] });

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
    candidates.push({ protocol: 'https', host: endpointIdentity.host, route: 'git-helper', origin: helper.origin, ...parseCredentialOutput(result.stdout) });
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

export async function qualifyReleaseAuthentication(exactEndpoint, options = {}) {
  const endpointIdentity = parseCanonicalEndpoint(exactEndpoint);
  const candidates = options.candidates ?? await discoverAuthenticationCandidates(endpointIdentity, options);
  const selected = selectAuthenticationRoute(endpointIdentity, candidates);
  return await sealAuthenticationContext(endpointIdentity, selected, options);
}
