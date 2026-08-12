import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';

export const REQUIRED_TEST_FILES = Object.freeze([
  'tests/adaptive-confirmations.test.mjs',
  'tests/codex-current-config.test.mjs',
  'tests/distribution-boundary.test.mjs',
  'tests/first-usable-release.test.mjs',
  'tests/governed-review-selection.test.mjs',
  'tests/guidance-evaluation-harness.test.mjs',
  'tests/improvement-organization.test.mjs',
  'tests/openspec-archive-transaction.test.mjs',
  'tests/openspec-documentation.test.mjs',
  'tests/openspec-feature-policy.test.mjs',
  'tests/openspec-preflight.test.mjs',
  'tests/osgk-bootstrap.test.mjs',
  'tests/release-command.test.mjs',
  'tests/toolkit-documentation.test.mjs',
  'tests/toolkit-sync.test.mjs',
]);

export const RELEASE_CHECKS = Object.freeze([
  { name: 'OpenSpec version', command: 'openspec', args: ['--version'], expect: /^1\.8\.0\s*$/u },
  { name: 'accepted specifications', command: 'openspec', args: ['validate', '--specs', '--strict', '--json'] },
  { name: 'active changes', command: 'openspec', args: ['validate', '--changes', '--strict', '--json'] },
  { name: 'project tests', command: process.execPath, args: ['--test', ...REQUIRED_TEST_FILES] },
  { name: 'diff integrity', command: 'git', args: ['diff', '--check'] },
]);

function releaseError(code, details = {}) { return Object.assign(new Error(code), { code, details }); }
function gitEnv() { return { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' }; }

export async function runCommand(command, args, { cwd, env = gitEnv() } = {}) {
  return await new Promise((resolveResult, reject) => {
    const child = spawn(command, args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = ''; let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk; });
    child.stderr.on('data', (chunk) => { stderr += chunk; });
    child.on('error', reject);
    child.on('close', (status, signal) => resolveResult({ status, signal, stdout, stderr }));
  });
}

async function checked(command, args, options = {}) {
  const result = await runCommand(command, args, options);
  if (result.status !== 0) throw releaseError('command-failed', { command: [command, ...args], ...result });
  return result.stdout.trim();
}

async function git(cwd, ...args) { return checked('git', args, { cwd }); }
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

export async function inspectSource(cwd, tag, { remote = 'origin' } = {}) {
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
    if (localCommit !== commit) throw releaseError('local-tag-source-conflict');
  }
  const fetchUrls = (await git(cwd, 'remote', 'get-url', '--all', remote)).split('\n').filter(Boolean);
  const pushUrls = (await git(cwd, 'remote', 'get-url', '--all', '--push', remote)).split('\n').filter(Boolean);
  if (fetchUrls.length !== 1 || pushUrls.length !== 1 || fetchUrls[0] !== pushUrls[0]) throw releaseError('canonical-endpoint-ambiguous');
  const remoteUrl = pushUrls[0];
  const remoteResult = await runCommand('git', ['ls-remote', '--exit-code', '--tags', remoteUrl, tagRef, `${tagRef}^{}`], { cwd });
  if (![0, 2].includes(remoteResult.status)) throw releaseError('canonical-ref-inspection-failed', { ...remoteResult });
  const remoteLines = remoteResult.status === 0 ? remoteResult.stdout.trim().split('\n').filter(Boolean) : [];
  return { cwd, tag, tagRef, commit, tree, localObject, localCommit, remote, remoteUrl, remoteLines };
}

export async function runChecks(cwd, { checks = RELEASE_CHECKS, output = console.log } = {}) {
  const seenTests = checks.flatMap((phase) => phase.command === process.execPath && phase.args[0] === '--test' ? phase.args.slice(1) : []);
  if (seenTests.length && (new Set(seenTests).size !== seenTests.length || seenTests.length !== REQUIRED_TEST_FILES.length || REQUIRED_TEST_FILES.some((file) => !seenTests.includes(file)))) throw releaseError('release-check-inventory-invalid');
  const timings = [];
  for (const phase of checks) {
    const started = process.hrtime.bigint(); output(`[start] ${phase.name}`);
    const result = await runCommand(phase.command, phase.args, { cwd });
    const elapsedMs = Number(process.hrtime.bigint() - started) / 1e6;
    if (result.status !== 0 || (phase.expect && !phase.expect.test(result.stdout))) {
      output(`[fail] ${phase.name} ${elapsedMs.toFixed(0)}ms`);
      throw releaseError('release-check-failed', { phase: phase.name, command: [phase.command, ...phase.args], elapsedMs, stdout: result.stdout, stderr: result.stderr });
    }
    timings.push({ phase: phase.name, elapsedMs }); output(`[pass] ${phase.name} ${elapsedMs.toFixed(0)}ms`);
  }
  return timings;
}

async function canonicalRefs(cwd, remoteUrl) {
  const text = await checked('git', ['ls-remote', '--refs', remoteUrl], { cwd });
  return new Map(text.split('\n').filter(Boolean).map((line) => line.split(/\s+/u).reverse()));
}

export async function prepareCandidate(state, { output = console.log, checks = RELEASE_CHECKS } = {}) {
  if (state.localObject || state.remoteLines.length) throw releaseError('candidate-not-absent');
  const cloneRoot = await mkdtemp(join(tmpdir(), 'osgk-release-prepare-'));
  try {
    const clone = join(cloneRoot, 'source');
    await checked('git', ['clone', '--quiet', '--no-local', state.cwd, clone], { cwd: cloneRoot });
    await git(clone, 'checkout', '--quiet', '--detach', state.commit);
    await git(clone, '-c', 'user.name=OpenSpec Governance Kit', '-c', 'user.email=release@openspec.invalid', 'tag', '-a', state.tag, state.commit, '-m', `OpenSpec Governance Kit ${state.tag}`);
    const candidateObject = await ref(clone, state.tagRef);
    if (await git(clone, 'rev-parse', `${state.tagRef}^{commit}`) !== state.commit || await git(clone, 'rev-parse', 'HEAD^{tree}') !== state.tree || await git(clone, 'rev-parse', '--is-shallow-repository') !== 'false' || await git(clone, 'status', '--porcelain=v1') !== '') throw releaseError('candidate-clone-qualification-failed');
    const timings = await runChecks(clone, { output, checks });
    await git(state.cwd, 'fetch', '--quiet', '--no-tags', clone, `${state.tagRef}:${state.tagRef}`);
    const verified = await inspectSource(state.cwd, state.tag, { remote: state.remote });
    if (verified.localObject !== candidateObject) throw releaseError('candidate-object-transfer-failed');
    output(`Prepared ${state.tag}\ncommit ${verified.commit}\ntree ${verified.tree}\ntag-object ${verified.localObject}\nCandidate clone cleanup: removed\nNext gate: independent Change Review and exact owner publication authority.`);
    return { ...verified, timings };
  } finally { await rm(cloneRoot, { recursive: true, force: true }); }
}

export async function publishCandidate(state, { confirm, output = console.log, verify = true, checks = RELEASE_CHECKS, runPush = runCommand } = {}) {
  if (!state.localObject || state.remoteLines.length) throw releaseError('publication-state-ineligible');
  const before = await canonicalRefs(state.cwd, state.remoteUrl);
  const disclosure = [`Publish exactly ${state.tag}`, `tag-object ${state.localObject}`, `commit ${state.commit}`, `tree ${state.tree}`, `endpoint ${state.remoteUrl}`, `command git --no-pager -c core.hooksPath=/dev/null push --no-follow-tags ${state.remoteUrl} ${state.tagRef}:${state.tagRef}`, 'This creates an immutable canonical tag. Confirm only if stable review and exact owner authority exist.'].join('\n');
  output(disclosure);
  if (await confirm(disclosure) !== `publish ${state.tag}`) throw releaseError('publication-not-confirmed');
  const verified = await inspectSource(state.cwd, state.tag, { remote: state.remote });
  for (const key of ['tag', 'tagRef', 'commit', 'tree', 'localObject', 'remoteUrl']) if (verified[key] !== state[key]) throw releaseError('publication-identity-drift', { field: key });
  if (verified.remoteLines.length) throw releaseError('publication-state-ineligible');
  const pushed = await runPush('git', ['--no-pager', '-c', 'core.hooksPath=/dev/null', 'push', '--no-follow-tags', state.remoteUrl, `${verified.localObject}:${state.tagRef}`], { cwd: state.cwd });
  let after;
  try { after = await canonicalRefs(state.cwd, state.remoteUrl); }
  catch (error) { throw releaseError('publication-outcome-unknown', { cause: error.code ?? error.message, published: 'unknown', immutableTag: state.tag, stdout: pushed.stdout, stderr: pushed.stderr }); }
  const changed = [...new Set([...before.keys(), ...after.keys()])].filter((key) => before.get(key) !== after.get(key));
  const actualObject = after.get(state.tagRef) ?? null;
  if (pushed.status !== 0 && actualObject === state.localObject) throw releaseError('publication-result-ambiguous', { ...pushed, published: true, immutableTag: state.tag, actualObject });
  if (pushed.status !== 0 && actualObject === null) throw releaseError('publication-failed', { ...pushed, published: false });
  if (changed.length !== 1 || changed[0] !== state.tagRef || actualObject !== state.localObject) throw releaseError('canonical-ref-comparison-failed', { changed, actualObject, published: actualObject !== null, immutableTag: actualObject === null ? undefined : state.tag });
  if (!verify) return { changed, published: true };
  const cloneRoot = await mkdtemp(join(tmpdir(), 'osgk-release-verify-'));
  try {
    const clone = join(cloneRoot, 'source');
    await checked('git', ['clone', '--quiet', state.remoteUrl, clone], { cwd: cloneRoot });
    await git(clone, 'checkout', '--quiet', '--detach', state.tagRef);
    const commit = await git(clone, 'rev-parse', 'HEAD'); const tree = await git(clone, 'rev-parse', 'HEAD^{tree}');
    if (commit !== state.commit || tree !== state.tree || await git(clone, 'rev-parse', '--is-shallow-repository') !== 'false' || await git(clone, 'status', '--porcelain=v1') !== '') throw releaseError('post-push-verification-failed', { commit, tree, published: true });
    await runChecks(clone, { output, checks });
    output(`Canonical verification passed for ${state.tag}\ncommit ${commit}\ntree ${tree}\nNext gate: final Human Acceptance.`);
    return { changed, published: true, commit, tree };
  } catch (error) { error.details = { ...(error.details ?? {}), published: true, immutableTag: state.tag }; throw error; }
  finally { await rm(cloneRoot, { recursive: true, force: true }); }
}

export async function runRelease({ cwd = process.cwd(), tag, checks = RELEASE_CHECKS, confirm, output = console.log, remote = 'origin', verify = true } = {}) {
  let state = await inspectSource(resolve(cwd), tag, { remote });
  if (!state.localObject) return { phase: 'prepared', state: await prepareCandidate(state, { output, checks }) };
  if (!confirm) throw releaseError('publication-authority-required');
  return { phase: 'published', state, result: await publishCandidate(state, { confirm, output, verify }) };
}

export async function terminalConfirmation() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) return null;
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await reader.question('Publication confirmation: ')).trim(); } finally { reader.close(); }
}
