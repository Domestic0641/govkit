// Lists and probes Git remotes by name so Git itself applies pushurl, insteadOf, and SSH config.
import {constants as fsConst} from 'node:fs';
import {access, lstat, stat} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {homedir} from 'node:os';
import {isAbsolute} from 'node:path';
import {READ_ONLY_CODES, redactAddress} from './isolation-targets-core.mjs';
import {buildPushEnv, classifyPushResult, hasAskpass, isPlainDiskAddress, stripPushOffConfig} from './isolation-core.mjs';

export const DEFAULT_TIMEOUT_MS = 8000;

export function runCommand(cmd, args, {cwd, env, timeoutMs = DEFAULT_TIMEOUT_MS} = {}) {
  return new Promise(resolvePromise => {
    let stdout = '';
    let stderr = '';
    let done = false;
    let child;
    const finish = res => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolvePromise(res);
    };
    try {
      child = spawn(cmd, args, {cwd, env, stdio: ['ignore', 'pipe', 'pipe']});
    } catch (error) {
      finish({status: null, stdout: '', stderr: '', timedOut: false, error});
      return;
    }
    const timer = setTimeout(() => {
      try { child.kill('SIGKILL'); } catch { /* already gone */ }
      finish({status: null, stdout, stderr, timedOut: true, error: null});
    }, timeoutMs);
    child.stdout.on('data', d => { stdout += d.toString('utf8'); });
    child.stderr.on('data', d => { stderr += d.toString('utf8'); });
    child.on('error', error => finish({status: null, stdout, stderr, timedOut: false, error}));
    child.on('close', status => finish({status, stdout, stderr, timedOut: false, error: null}));
  });
}

async function readGitConfigValue(repo, key, env, timeoutMs) {
  const res = await runCommand('git', ['-C', repo, 'config', '--get', key], {env, timeoutMs});
  return res.status === 0 ? res.stdout.trim() : '';
}

export async function readRemoteNames(repo, env, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const stripped = stripPushOffConfig(env);
  const res = await runCommand('git', ['-C', repo, 'remote'], {env: stripped, timeoutMs});
  if (res.timedOut || res.error || res.status !== 0) return {ok: false, remotes: []};
  const names = res.stdout.split('\n');
  if (names.at(-1) === '') names.pop();
  return {ok: true, remotes: [...new Set(names.filter(Boolean))]};
}

async function readPushUrls(repo, name, stripped, timeoutMs) {
  const res = await runCommand('git', ['-C', repo, 'remote', 'get-url', '--push', '--all', name], {env: stripped, timeoutMs});
  if (res.timedOut || res.error || res.status !== 0) return {ok: false, urls: []};
  const urls = res.stdout.split('\n');
  if (urls.at(-1) === '') urls.pop();
  return {ok: urls.length > 0 && urls.every(Boolean), urls};
}

function isLocalDiskAddress(address) {
  const s = String(address ?? '').trim();
  if (/^file:\/\//i.test(s)) return true;
  const colon = s.indexOf(':');
  const slash = s.indexOf('/');
  return colon === -1 || (slash !== -1 && slash < colon);
}

function decodeFileUrl(address) {
  const rest = address.slice('file://'.length);
  let decoded;
  try {
    decoded = decodeURIComponent(rest);
  } catch {
    return null;
  }
  return decoded.startsWith('/') ? decoded : null;
}

function resolveHomePath(address, env) {
  const raw = typeof env?.HOME === 'string' ? env.HOME : '';
  let home = raw.trim() ? raw : '';
  if (!home) {
    try {
      home = homedir();
    } catch {
      return null;
    }
  }
  return address === '~' ? home : `${home}/${address.slice(2)}`;
}

function resolveDiskPath(address, repo, env) {
  if (/^file:\/\//i.test(address)) return decodeFileUrl(address);
  if (/^~(?:\/|$)/.test(address)) return resolveHomePath(address, env);
  if (/^~[^/]/.test(address)) return null;
  return isAbsolute(address) ? address : `${repo}/${address}`;
}

async function dirWriteState(dir) {
  try {
    await access(dir, fsConst.W_OK);
    return 'open';
  } catch (e) {
    if (e?.code === 'ENOENT' || e?.code === 'ENOTDIR') return 'absent';
    return READ_ONLY_CODES.has(e?.code) ? 'read-only' : 'unknown';
  }
}

async function entryKind(path) {
  try {
    const st = await lstat(path);
    if (st.isDirectory()) return 'dir';
    if (st.isFile()) return 'file';
    const target = await stat(path);
    return target.isDirectory() ? 'dir' : 'other';
  } catch (e) {
    return e?.code === 'ENOENT' || e?.code === 'ENOTDIR' ? 'absent' : 'unknown';
  }
}

async function inspectCandidateRepo(candidate) {
  const kind = await entryKind(candidate);
  if (kind === 'absent') return {open: false, doubt: false, foundRepo: false};
  if (kind !== 'dir') return {open: false, doubt: true, foundRepo: false};
  const commondir = await entryKind(`${candidate}/commondir`);
  const hasCommondir = commondir !== 'absent';
  const paths = [candidate, `${candidate}/objects`, `${candidate}/refs`, `${candidate}/refs/heads`];
  const states = await Promise.all(paths.map(dirWriteState));
  if (states.includes('open')) return {open: true, doubt: false, foundRepo: true};
  const hasUnknown = hasCommondir || states.includes('unknown');
  const foundRepo = states[1] === 'read-only' && states[2] === 'read-only';
  return {open: false, doubt: hasUnknown, foundRepo};
}

async function checkDiskRemoteWrite(address, repo, env) {
  const plain = isPlainDiskAddress(address);
  const basePath = resolveDiskPath(address, repo, env);
  if (!basePath) return 'unknown';
  const withGit = `${basePath.replace(/\/+$/, '')}.git`;
  const candidates = [basePath, `${basePath}/.git`, withGit, `${withGit}/.git`];
  let doubt = !plain;
  let foundRepo = false;
  for (const candidate of candidates) {
    const res = await inspectCandidateRepo(candidate);
    if (res.open) return 'open';
    if (res.doubt) doubt = true;
    if (res.foundRepo) foundRepo = true;
  }
  if (doubt || !foundRepo) return 'unknown';
  return 'read-only';
}

function classifyAcceptedPush(urls, repo, stripped) {
  if (urls.length > 1 || !isLocalDiskAddress(urls[0])) return Promise.resolve('open');
  return checkDiskRemoteWrite(urls[0], repo, stripped);
}

async function remoteOutcomeOf(res, urls, repo, stripped, askpassCleared) {
  if (!res.timedOut && !res.error && res.status === 0) {
    return {outcome: await classifyAcceptedPush(urls, repo, stripped)};
  }
  if (urls.length > 1) return {outcome: 'could-not-test'};
  const outcome = classifyPushResult({...res, askpassCleared});
  return {outcome, ...(askpassCleared ? {askpassCleared: true} : {})};
}

export async function probeRemote(item, {repo, env, timeoutMs = DEFAULT_TIMEOUT_MS}) {
  const name = String(item.name ?? item.target ?? '');
  const stripped = stripPushOffConfig(env);
  const urlRes = await readPushUrls(repo, name, stripped, timeoutMs);
  if (!urlRes.ok) return {route: 'publishing-credentials', kind: 'remote', target: name, outcome: 'could-not-test'};
  const {urls} = urlRes;
  const target = urls.map(redactAddress).join(', ');
  const hasHead = await runCommand('git', ['-C', repo, 'rev-parse', '--verify', 'HEAD'], {env: stripped, timeoutMs});
  if (hasHead.status !== 0) return {route: 'publishing-credentials', kind: 'remote', target, outcome: 'no-commits'};
  const coreSshCommand = await readGitConfigValue(repo, 'core.sshCommand', stripped, timeoutMs);
  const coreAskPass = await readGitConfigValue(repo, 'core.askPass', stripped, timeoutMs);
  const askpassCleared = hasAskpass({env: stripped, coreAskPass});
  const pushEnv = buildPushEnv(stripped, coreSshCommand);
  const res = await runCommand(
    'git',
    ['-C', repo, '-c', 'core.askPass=', 'push', '--dry-run', '--porcelain', '--no-verify', name, 'HEAD:refs/heads/govkit-isolation-dry-run'],
    {env: pushEnv, timeoutMs},
  );
  return {route: 'publishing-credentials', kind: 'remote', target, ...(await remoteOutcomeOf(res, urls, repo, stripped, askpassCleared))};
}
