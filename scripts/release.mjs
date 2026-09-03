import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { resolveExecutable, serializeWindowsCommand } from '../.openspec-kit/bin/openspec-preflight.mjs';
import { FAST_TEST_FILES, validateTestInventory } from './test-inventory.mjs';
import { authenticationGitOptions, publicAuthenticationIdentity, qualifyReleaseAuthentication, revalidateAuthentication } from './release-auth.mjs';

export const REQUIRED_TEST_FILES = FAST_TEST_FILES;
const AUTOMATIC_RELEASE_SELECTOR_EXPECTATIONS = Object.freeze([
  { path: 'README.md', texts: ['authenticated source-free commands'] },
  { path: '.openspec-kit/README.md', texts: ['newest canonical stable annotated tag, selected automatically'] },
  { path: 'docs/getting-started.md', texts: ['git/matching-refs/tags/v', 'osgk-bootstrap?ref=$OSGK_COMMIT', 'git hash-object'] },
  { path: 'docs/toolkit-setup.md', texts: ['highest stable SemVer annotated tag once'] },
]);
export const AUTOMATIC_RELEASE_SELECTOR_FILES = Object.freeze(AUTOMATIC_RELEASE_SELECTOR_EXPECTATIONS.map(({ path }) => path));

export const RELEASE_CHECKS = Object.freeze([
  { name: 'OpenSpec version', command: 'openspec', args: ['--version'], expect: /^1\.8\.0\s*$/u },
  { name: 'accepted specifications', command: 'openspec', args: ['validate', '--specs', '--strict', '--json'] },
  { name: 'active changes', command: 'openspec', args: ['validate', '--changes', '--strict', '--json'] },
  { name: 'Pi package runtime dependencies', command: 'npm', args: ['install', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund'] },
  { name: 'fast tests', command: process.execPath, args: ['--test', ...FAST_TEST_FILES] },
  { name: 'release-delta diff integrity', command: 'git', args: ['diff', '--check'], candidateRange: true },
]);

function releaseError(code, details = {}) { return Object.assign(new Error(code), { code, details }); }
function gitEnv() { return { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' }; }
function authenticationFailure(context, code = 'authentication-access-failed') {
  return releaseError(code, { ...publicAuthenticationIdentity(context), guidance: 'Restore access for this same account and route, then rerun the release command.' });
}

export function classifyAuthenticationFailure(result) {
  return /(?:authentication failed|invalid username or token|bad credentials|http 401)/iu.test(result?.stderr ?? '')
    ? 'authentication-credential-rejected'
    : 'authentication-access-failed';
}

export async function runCommand(command, args, { cwd, env = gitEnv(), input } = {}) {
  return await new Promise((resolveResult, reject) => {
    const commandScript = process.platform === 'win32' && /\.cmd$/iu.test(command);
    const executable = commandScript ? env.ComSpec ?? env.COMSPEC ?? 'cmd.exe' : command;
    const executableArgs = commandScript ? ['/d', '/s', '/v:off', '/c', serializeWindowsCommand(command, args)] : args;
    const child = spawn(executable, executableArgs, { cwd, env, windowsVerbatimArguments: commandScript, stdio: [input === undefined ? 'ignore' : 'pipe', 'pipe', 'pipe'] });
    let stdout = ''; let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (status, signal) => resolveResult({ status, signal, stdout, stderr }));
    if (input !== undefined) { child.stdin.on('error', (error) => { if (error.code !== 'EPIPE') reject(error); }); child.stdin.end(input); }
  });
}

async function checked(command, args, options = {}) {
  const result = await runCommand(command, args, options);
  if (result.status !== 0) throw releaseError('command-failed', { command: [command, ...args], ...result });
  return result.stdout.trim();
}

async function git(cwd, ...args) { return checked('git', args, { cwd }); }
async function networkGit(cwd, context, args) {
  const options = authenticationGitOptions(context);
  return await runCommand('git', [...options.config, ...args], { cwd, env: options.env });
}
async function ref(cwd, name) {
  const result = await runCommand('git', ['show-ref', '--verify', '--hash', name], { cwd });
  if ([1, 128].includes(result.status) && /not a valid ref|not found|unable to resolve reference/iu.test(result.stderr)) return null;
  if (result.status !== 0) throw releaseError('ref-inspection-failed', { ref: name, ...result });
  return result.stdout.trim();
}

export function validateTag(tag) {
  if (typeof tag !== 'string' || !/^v[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/u.test(tag)) throw releaseError('invalid-explicit-tag');
  return tag;
}

export async function validateAutomaticReleaseSelector(cwd) {
  const missing = [];
  for (const { path, texts } of AUTOMATIC_RELEASE_SELECTOR_EXPECTATIONS) {
    const content = await readFile(join(cwd, path), 'utf8');
    if (texts.some((text) => !content.includes(text)) || /v[0-9]+\.[0-9]+\.[0-9]+/u.test(content)) missing.push(path);
  }
  if (missing.length) throw releaseError('automatic-release-selector-missing', { missing });
  return true;
}

export function calculateVersion(base, bump = 'minor') {
  const match = /^v([0-9]+)\.([0-9]+)\.([0-9]+)$/u.exec(base ?? '');
  if (!match || !['patch', 'minor', 'major'].includes(bump)) throw releaseError('invalid-version-selection');
  let [, major, minor, patch] = match.map((value, index) => index ? Number(value) : value);
  if (bump === 'major') { major += 1; minor = 0; patch = 0; }
  else if (bump === 'minor') { minor += 1; patch = 0; }
  else patch += 1;
  return `v${major}.${minor}.${patch}`;
}

export async function discoverCanonicalVersion(cwd, { remote = 'origin', authentication } = {}) {
  const fetchUrls = (await git(cwd, 'remote', 'get-url', '--all', remote)).split('\n').filter(Boolean);
  const pushUrls = (await git(cwd, 'remote', 'get-url', '--all', '--push', remote)).split('\n').filter(Boolean);
  if (fetchUrls.length !== 1 || pushUrls.length !== 1 || fetchUrls[0] !== pushUrls[0]) throw releaseError('canonical-endpoint-ambiguous');
  const ownedContext = !authentication;
  const context = authentication ?? await qualifyReleaseAuthentication(pushUrls[0], { cwd, run: runCommand });
  try {
    const result = await networkGit(cwd, context, ['ls-remote', '--tags', '--refs', pushUrls[0]]);
    if (result.status !== 0) throw authenticationFailure(context, classifyAuthenticationFailure(result));
    const names = result.stdout.split('\n').filter(Boolean).map((line) => line.split(/\s+/u)[1]?.replace('refs/tags/', '')).filter(Boolean);
    if (names.some((name) => name.startsWith('v') && !/^v[0-9]+\.[0-9]+\.[0-9]+$/u.test(name))) throw releaseError('canonical-version-malformed');
    const versions = names.filter((name) => /^v[0-9]+\.[0-9]+\.[0-9]+$/u.test(name));
    if (!versions.length) throw releaseError('canonical-version-missing');
    versions.sort((left, right) => {
      const a = left.slice(1).split('.').map(Number); const b = right.slice(1).split('.').map(Number);
      return b[0] - a[0] || b[1] - a[1] || b[2] - a[2];
    });
    return versions[0];
  } finally { if (ownedContext) await context.cleanup(); }
}

export function versionChoices(base) {
  return Object.fromEntries(['patch', 'minor', 'major'].map((bump) => [bump, calculateVersion(base, bump)]));
}

const PI_RELEASE_PATHS = Object.freeze(['package.json', '.openspec-kit/pi/package/extensions']);

export function assessPiReleaseBinding({ changedPaths, candidateTag, protocol, extensionTag }) {
  const changed = changedPaths.some((path) => path === 'package.json' || path.startsWith('.openspec-kit/pi/package/extensions/'));
  if (!changed) return { changed: false };
  const expectedInstallSpec = protocol?.plugin?.source && candidateTag ? `${protocol.plugin.source}@${candidateTag}` : null;
  if (protocol?.plugin?.tag !== candidateTag || protocol?.plugin?.installSpec !== expectedInstallSpec || extensionTag !== candidateTag) {
    throw releaseError('pi-release-binding-mismatch', {
      candidateTag, protocolTag: protocol?.plugin?.tag ?? null, extensionTag: extensionTag ?? null, phase: 'Pi release binding',
      guidance: `Set the Pi compatibility protocol and extension self-tag to ${candidateTag}, then rerun release qualification.`,
    });
  }
  return { changed: true, candidateTag };
}

export async function validatePiReleaseBinding(cwd, { baseline, candidateTag }) {
  if (!baseline) throw releaseError('release-baseline-required');
  validateTag(candidateTag);
  const changedText = await git(cwd, 'diff', '--name-only', baseline, '--', ...PI_RELEASE_PATHS);
  const changedPaths = changedText.split('\n').filter(Boolean);
  if (!changedPaths.length) return { changed: false };
  let protocol;
  try { protocol = JSON.parse(await readFile(join(cwd, '.openspec-kit/config/pi-isolated-review-protocol.json'), 'utf8')); }
  catch { throw releaseError('pi-release-binding-invalid', { phase: 'Pi release binding', guidance: 'Restore the valid Pi compatibility protocol, then rerun release qualification.' }); }
  let extensionTag;
  try {
    const extension = await readFile(join(cwd, '.openspec-kit/pi/package/extensions/index.ts'), 'utf8');
    extensionTag = /const PLUGIN_TAG = "(v[0-9]+\.[0-9]+\.[0-9]+)";/u.exec(extension)?.[1];
  } catch {}
  if (!extensionTag) throw releaseError('pi-release-binding-invalid', { phase: 'Pi release binding', guidance: 'Restore the Pi extension self-tag, then rerun release qualification.' });
  return assessPiReleaseBinding({ changedPaths, candidateTag, protocol, extensionTag });
}

export async function selectReleaseTag(cwd, { bump = 'minor', remote = 'origin', output = console.log, authentication } = {}) {
  if (!['patch', 'minor', 'major'].includes(bump)) throw releaseError('invalid-version-selection');
  const base = await discoverCanonicalVersion(cwd, { remote, authentication }); const tag = calculateVersion(base, bump);
  output(`Version selection\ncanonical ${base}\npolicy ${bump}\ncandidate ${tag}`);
  return { base, bump, tag };
}

export async function inspectSource(cwd, tag, { remote = 'origin', allowLocalConflict = false, authentication } = {}) {
  validateTag(tag);
  if (await git(cwd, 'rev-parse', '--is-shallow-repository') !== 'false') throw releaseError('source-history-incomplete');
  if ((await git(cwd, 'status', '--porcelain=v1')) !== '') throw releaseError('source-not-clean');
  const promisor = await runCommand('git', ['config', '--get-regexp', '^remote\..*\.(promisor|partialclonefilter)$'], { cwd });
  if (promisor.status === 0 && promisor.stdout.trim()) throw releaseError('source-partial-clone-rejected');
  const commit = await git(cwd, 'rev-parse', 'HEAD');
  const tree = await git(cwd, 'rev-parse', 'HEAD^{tree}');
  const tagRef = `refs/tags/${tag}`;
  const localObject = await ref(cwd, tagRef);
  let localCommit = null;
  if (localObject) {
    if (await git(cwd, 'cat-file', '-t', tagRef) !== 'tag') throw releaseError('local-tag-not-annotated');
    localCommit = await git(cwd, 'rev-parse', `${tagRef}^{commit}`);
    if (localCommit !== commit && !allowLocalConflict) throw releaseError('local-tag-source-conflict');
  }
  const fetchUrls = (await git(cwd, 'remote', 'get-url', '--all', remote)).split('\n').filter(Boolean);
  const pushUrls = (await git(cwd, 'remote', 'get-url', '--all', '--push', remote)).split('\n').filter(Boolean);
  if (fetchUrls.length !== 1 || pushUrls.length !== 1 || fetchUrls[0] !== pushUrls[0]) throw releaseError('canonical-endpoint-ambiguous');
  const remoteUrl = pushUrls[0];
  const authContext = authentication ?? await qualifyReleaseAuthentication(remoteUrl, { cwd, run: runCommand });
  const remoteResult = await networkGit(cwd, authContext, ['ls-remote', '--exit-code', '--tags', remoteUrl, tagRef, `${tagRef}^{}`]);
  if (![0, 2].includes(remoteResult.status)) throw authenticationFailure(authContext);
  const remoteLines = remoteResult.status === 0 ? remoteResult.stdout.trim().split('\n').filter(Boolean) : [];
  return { cwd, tag, tagRef, commit, tree, localObject, localCommit, remote, remoteUrl, remoteLines, authentication: authContext };
}

export async function runChecks(cwd, { checks = RELEASE_CHECKS, baseline, output = console.log } = {}) {
  validateTestInventory();
  const seenTests = checks.flatMap((phase) => phase.command === process.execPath && phase.args[0] === '--test' ? phase.args.slice(1) : []);
  if (seenTests.length && (new Set(seenTests).size !== seenTests.length || seenTests.length !== REQUIRED_TEST_FILES.length || REQUIRED_TEST_FILES.some((file) => !seenTests.includes(file)))) throw releaseError('release-check-inventory-invalid');
  const timings = [];
  for (const phase of checks) {
    if (phase.candidateRange && !baseline) throw releaseError('release-baseline-required', { phase: phase.name });
    const args = phase.candidateRange ? [...phase.args, `${baseline}..HEAD`] : phase.args;
    const started = process.hrtime.bigint(); output(`[start] ${phase.name}`);
    const command = phase.command === 'openspec' ? await resolveExecutable('openspec') : phase.command;
    const result = await runCommand(command, args, { cwd });
    const elapsedMs = Number(process.hrtime.bigint() - started) / 1e6;
    if (result.status !== 0 || (phase.expect && !phase.expect.test(result.stdout))) {
      output(`[fail] ${phase.name} ${elapsedMs.toFixed(0)}ms`);
      throw releaseError('release-check-failed', { phase: phase.name, command: [phase.command, ...args], elapsedMs, stdout: result.stdout, stderr: result.stderr });
    }
    timings.push({ phase: phase.name, elapsedMs }); output(`[pass] ${phase.name} ${elapsedMs.toFixed(0)}ms`);
  }
  return timings;
}

async function canonicalRefs(cwd, remoteUrl, authentication) {
  const result = await networkGit(cwd, authentication, ['ls-remote', '--refs', remoteUrl]);
  if (result.status !== 0) throw authenticationFailure(authentication);
  const text = result.stdout.trim();
  return new Map(text.split('\n').filter(Boolean).map((line) => line.split(/\s+/u).reverse()));
}

export async function prepareCandidate(state, { output = console.log, checks = RELEASE_CHECKS, baseline, beforeTransfer } = {}) {
  if (state.remoteLines.length) throw releaseError('candidate-not-absent');
  const cloneRoot = await mkdtemp(join(tmpdir(), 'osgk-release-prepare-'));
  try {
    const clone = join(cloneRoot, 'source');
    await checked('git', ['clone', '--quiet', '--no-local', state.cwd, clone], { cwd: cloneRoot });
    await git(clone, 'checkout', '--quiet', '--detach', state.commit);
    if (state.localObject) await git(clone, 'update-ref', '-d', state.tagRef);
    await git(clone, '-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=release@openspec.invalid', 'tag', '-a', state.tag, state.commit, '-m', `OpenSpec Governance Kit ${state.tag}`);
    const candidateObject = await ref(clone, state.tagRef);
    if (await git(clone, 'rev-parse', `${state.tagRef}^{commit}`) !== state.commit || await git(clone, 'rev-parse', 'HEAD^{tree}') !== state.tree || await git(clone, 'rev-parse', '--is-shallow-repository') !== 'false' || await git(clone, 'status', '--porcelain=v1') !== '') throw releaseError('candidate-clone-qualification-failed');
    const timings = await runChecks(clone, { output, checks, baseline });
    const candidate = { ...state, localObject: candidateObject, localCommit: state.commit, timings };
    if (beforeTransfer && !await beforeTransfer(candidate)) return { ...candidate, declined: true };
    if (state.localObject) await git(state.cwd, 'update-ref', '-d', state.tagRef, state.localObject);
    await git(state.cwd, 'fetch', '--quiet', '--no-tags', clone, `${state.tagRef}:${state.tagRef}`);
    const verified = await inspectSource(state.cwd, state.tag, { remote: state.remote, authentication: state.authentication });
    if (verified.localObject !== candidateObject) throw releaseError('candidate-object-transfer-failed');
    output(`Prepared ${state.tag}\ncommit ${verified.commit}\ntree ${verified.tree}\ntag-object ${verified.localObject}\nCandidate clone cleanup: removed\nNext gate: independent Change Review and exact owner publication authority.`);
    return { ...verified, timings };
  } finally { await rm(cloneRoot, { recursive: true, force: true }); }
}

export async function qualifyCandidate(state, { output = console.log, checks = RELEASE_CHECKS, baseline } = {}) {
  if (state.localObject || state.remoteLines.length) throw releaseError('candidate-not-absent');
  const cloneRoot = await mkdtemp(join(tmpdir(), 'osgk-release-qualify-'));
  try {
    const clone = join(cloneRoot, 'source');
    await checked('git', ['clone', '--quiet', '--no-local', state.cwd, clone], { cwd: cloneRoot });
    await git(clone, 'checkout', '--quiet', '--detach', state.commit);
    if (await git(clone, 'rev-parse', 'HEAD') !== state.commit || await git(clone, 'rev-parse', 'HEAD^{tree}') !== state.tree || await git(clone, 'rev-parse', '--is-shallow-repository') !== 'false' || await git(clone, 'status', '--porcelain=v1') !== '') throw releaseError('candidate-clone-qualification-failed');
    const timings = await runChecks(clone, { output, checks, baseline });
    output(`Qualified ${state.tag}\ncommit ${state.commit}\ntree ${state.tree}\nhost ${state.authentication.host}\nendpoint ${state.authentication.endpointFingerprint}\nCandidate clone cleanup: removed\nNo tag created. Next gate: independent Change Review and exact owner publication authority.`);
    return { ...state, timings };
  } finally { await rm(cloneRoot, { recursive: true, force: true }); }
}

export async function publishCandidate(state, { confirm, confirmed = false, output = console.log, verify = true, runPush = runCommand } = {}) {
  if (!state.localObject || state.remoteLines.length) throw releaseError('publication-state-ineligible');
  const before = await canonicalRefs(state.cwd, state.remoteUrl, state.authentication);
  const disclosure = [`Publish exactly ${state.tag}`, `tag-object ${state.localObject}`, `commit ${state.commit}`, `tree ${state.tree}`, `endpoint ${state.remoteUrl}`, `command git --no-pager -c core.hooksPath=/dev/null push --no-follow-tags ${state.remoteUrl} ${state.tagRef}:${state.tagRef}`, 'This creates an immutable canonical tag. Confirm only if stable review and exact owner authority exist.'].join('\n');
  if (!confirmed) {
    output(disclosure);
    if (await confirm(disclosure) !== 'yes') throw releaseError('publication-not-confirmed');
  }
  if (state.authentication.route !== 'fixture-local') await revalidateAuthentication(state.authentication, async () => await qualifyReleaseAuthentication(state.remoteUrl, { cwd: state.cwd, run: runCommand }));
  const verified = await inspectSource(state.cwd, state.tag, { remote: state.remote, authentication: state.authentication });
  for (const key of ['tag', 'tagRef', 'commit', 'tree', 'localObject', 'remoteUrl']) if (verified[key] !== state[key]) throw releaseError('publication-identity-drift', { field: key });
  if (verified.remoteLines.length) throw releaseError('publication-state-ineligible');
  const authOptions = authenticationGitOptions(state.authentication);
  const pushed = await runPush('git', ['--no-pager', ...authOptions.config, 'push', '--no-follow-tags', state.remoteUrl, `${verified.localObject}:${state.tagRef}`], { cwd: state.cwd, env: authOptions.env });
  let after;
  try { after = await canonicalRefs(state.cwd, state.remoteUrl, state.authentication); }
  catch { throw releaseError('publication-outcome-unknown', { published: 'unknown', immutableTag: state.tag }); }
  const changed = [...new Set([...before.keys(), ...after.keys()])].filter((key) => before.get(key) !== after.get(key));
  const actualObject = after.get(state.tagRef) ?? null;
  if (pushed.status !== 0 && actualObject === state.localObject) throw releaseError('publication-result-ambiguous', { published: true, immutableTag: state.tag, actualObject });
  if (pushed.status !== 0 && actualObject === null) throw releaseError('publication-failed', { published: false });
  if (changed.length !== 1 || changed[0] !== state.tagRef || actualObject !== state.localObject) throw releaseError('canonical-ref-comparison-failed', { changed, actualObject, published: actualObject !== null, immutableTag: actualObject === null ? undefined : state.tag });
  if (!verify) return { changed, published: true };
  const cloneRoot = await mkdtemp(join(tmpdir(), 'osgk-release-verify-'));
  try {
    const clone = join(cloneRoot, 'source');
    const cloneOptions = authenticationGitOptions(state.authentication);
    const cloned = await runCommand('git', [...cloneOptions.config, 'clone', '--quiet', state.remoteUrl, clone], { cwd: cloneRoot, env: cloneOptions.env });
    if (cloned.status !== 0) throw releaseError('post-push-authentication-failed', { ...publicAuthenticationIdentity(state.authentication), published: true, immutableTag: state.tag });
    await git(clone, 'checkout', '--quiet', '--detach', state.tagRef);
    const tagObject = await ref(clone, state.tagRef); const commit = await git(clone, 'rev-parse', 'HEAD'); const tree = await git(clone, 'rev-parse', 'HEAD^{tree}');
    if (tagObject !== state.localObject || await git(clone, 'cat-file', '-t', state.tagRef) !== 'tag' || commit !== state.commit || tree !== state.tree || await git(clone, 'rev-parse', '--is-shallow-repository') !== 'false' || await git(clone, 'status', '--porcelain=v1') !== '') throw releaseError('post-push-verification-failed', { tagObject, commit, tree, published: true });
    output(`Canonical verification passed for ${state.tag}\ncommit ${commit}\ntree ${tree}\nNext gate: final Human Acceptance.`);
    return { changed, published: true, tagObject, commit, tree };
  } catch (error) { error.details = { ...(error.details ?? {}), published: true, immutableTag: state.tag }; throw error; }
  finally { await rm(cloneRoot, { recursive: true, force: true }); }
}

export async function runRelease({ cwd = process.cwd(), tag, bump = 'minor', publish = false, checks = RELEASE_CHECKS, baseline, confirm, output = console.log, remote = 'origin', verify = true, authentication } = {}) {
  const resolvedCwd = resolve(cwd);
  let authContext = authentication;
  if (!authContext) {
    const urls = (await git(resolvedCwd, 'remote', 'get-url', '--all', '--push', remote)).split('\n').filter(Boolean);
    if (urls.length !== 1) throw releaseError('canonical-endpoint-ambiguous');
    authContext = await qualifyReleaseAuthentication(urls[0], { cwd: resolvedCwd, run: runCommand });
  }
  try {
    output(`Authentication selected\nhost ${authContext.host}\naccount ${authContext.account}\nprotocol ${authContext.protocol}\nroute ${authContext.route}\nendpoint ${authContext.endpointFingerprint}\nRead access does not prove tag-write permission.`);
    const selection = tag ? null : await selectReleaseTag(resolvedCwd, { bump, remote, output, authentication: authContext });
    const selectedTag = tag ?? selection.tag;
    const selectedBaseline = baseline ?? selection?.base;
    if (selectedBaseline) await validatePiReleaseBinding(resolvedCwd, { baseline: selectedBaseline, candidateTag: selectedTag });
    let state = await inspectSource(resolvedCwd, selectedTag, { remote, allowLocalConflict: publish, authentication: authContext });
    if (!publish) return { phase: 'qualified', state: await qualifyCandidate(state, { output, checks, baseline: selectedBaseline }) };
    if (!confirm) throw releaseError('publication-authority-required');
    state = await prepareCandidate(state, { output, checks, baseline: selectedBaseline, beforeTransfer: async (candidate) => {
      const disclosure = [`Publish exactly ${candidate.tag}`, `tag-object ${candidate.localObject}`, `commit ${candidate.commit}`, `tree ${candidate.tree}`, `endpoint ${candidate.remoteUrl}`, state.localObject ? `replace stale unpublished local tag-object ${state.localObject}` : 'create local annotated tag', `command git --no-pager -c core.hooksPath=/dev/null push --no-follow-tags ${candidate.remoteUrl} ${candidate.tagRef}:${candidate.tagRef}`, 'This creates an immutable canonical tag. Answer yes only if review and authority are complete.'].join('\n');
      output(disclosure);
      return await confirm(disclosure) === 'yes';
    } });
    if (state.declined) return { phase: 'qualified', state };
    return { phase: 'published', state, result: await publishCandidate(state, { confirmed: true, output, verify }) };
  } finally { await authContext.cleanup(); }
}

export async function terminalVersionSelection() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await reader.question('Release type [patch/minor/major] (minor): ')).trim() || 'minor'; } finally { reader.close(); }
}

export async function terminalConfirmation() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await reader.question('Publish now? [yes/no]: ')).trim().toLowerCase(); } finally { reader.close(); }
}

export async function terminalLoginConfirmation(host) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  process.stdout.write(`GitHub CLI needs to sign in to ${host}. The login will open a web browser and be saved in your operating system credential store for future releases.\n`);
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await reader.question('Sign in now? [yes/no]: ')).trim().toLowerCase(); } finally { reader.close(); }
}
