// The publishing path (C6 design D2 and D4, task 10.1): the GitHub policy read for a remote, v1's guarded push with the old-tip
// check and the read-back (ported from .openspec-kit/lib/integrate.mjs), and checkpoint-publish (publishing only; --receive is
// deferred). Proven only against a local bare repository as the remote and a stubbed `gh` (D11). Node built-ins only.
import {spawnSync} from 'node:child_process';
import {mkdtempSync, writeFileSync, chmodSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {git, revParse, publishBranch} from './git-store.mjs';
import {primaryOf, policyLine} from './project.mjs';
import {inspectGitHubRepositoryPolicy, createGhApiReader} from './github-repository-policy.mjs';

const lines = s => (s ?? '').split('\n').filter(Boolean);
// The publication policy's value (`project-context`), and whether it permits a remote effect without separate authority.
export function publicationPolicy(repo) {
  const p = policyLine(primaryOf(repo)), v = /^Policy: ([a-z-]+)/.exec(p ?? '')?.[1] ?? null;
  return {line: p, value: v, permits: !!v && !['manual', 'local-only'].includes(v)};
}
// The remote's tip of one ref, read from the remote itself (never a remote-tracking ref); null when the remote lacks it.
export function remoteTip(repo, remote, ref) {
  const ls = lines(git(repo, ['ls-remote', '--refs', remote, ref]));
  if (ls.length > 1 || (ls.length && ls[0].split('\t')[1] !== ref)) throw new Error(`ambiguous remote ref ${ref} on ${remote}`);
  return ls[0]?.split('\t')[0] ?? null;
}
// The GitHub repository a remote names: from its URL, else from `gh repo view` in the repository.
export function repositoryOf(repo, remote, {gh = process.env.OSGK_GH ?? 'gh'} = {}) {
  const url = git(repo, ['remote', 'get-url', remote], {soft: true})?.trim() ?? '';
  const m = url.match(/^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?$/u);
  if (m) return m[1];
  const r = spawnSync(gh, ['repo', 'view', '--json', 'nameWithOwner', '--jq', '.nameWithOwner'], {cwd: repo, encoding: 'utf8'});
  const id = r.status === 0 ? r.stdout.trim() : '';
  return /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(id) ? id : null;
}
// D1's full "not GitHub" test: gh names no repository for the remote and its URL is not on github.com.
export function notGitHub(repo, remote = 'origin', opts = {}) {
  if (repositoryOf(repo, remote, opts) !== null) return false;
  return !/github\.com/i.test(git(repo, ['remote', 'get-url', remote], {soft: true})?.trim() ?? '');
}
// The repository's effective integration policy for the default branch (github-repository-policy): its route and problems.
export function githubPolicy(repo, remote, branch, {gh = process.env.OSGK_GH ?? 'gh'} = {}) {
  const repository = repositoryOf(repo, remote, {gh});
  if (!repository) {
    // K2 (design D1): `cause: 'not-github'` only when the URL is not on github.com and gh names no repository.
    const url = git(repo, ['remote', 'get-url', remote], {soft: true})?.trim() ?? '';
    if (/github\.com/i.test(url)) return {route: 'unresolved', problems: [`the GitHub repository of remote ${remote} is not known`]};
    return {route: 'unresolved', cause: 'not-github', url, problems: [`remote ${remote} (${url}) is not a GitHub repository: its URL is not on github.com and gh names no repository`]};
  }
  try { return inspectGitHubRepositoryPolicy({repository, branch, request: createGhApiReader({executable: gh, cwd: repo})}); }
  catch (e) { return {route: 'unresolved', problems: [e.message]}; }
}
// v1's guarded push: a command-local pre-push hook binds git's advertised old OID to the expected one, so the push moves the
// remote ref only from oldTip. Returns {status, stdout, stderr}.
export function guardedPush(repo, remote, {localRef, remoteRef, oldTip}) {
  const hooks = mkdtempSync(join(tmpdir(), 'osgk-push-')), verifier = join(hooks, 'verify.cjs');
  writeFileSync(verifier, `const fs=require('node:fs'); const rows=fs.readFileSync(0,'utf8').trim().split('\\n'); const p=rows[0]?.split(' '); process.exit(rows.length===1 && p?.length===4 && p[2]===${JSON.stringify(remoteRef)} && p[3]===${JSON.stringify(oldTip)} ? 0 : 1);\n`);
  writeFileSync(join(hooks, 'pre-push'), `#!/bin/sh\nexec node '${verifier.replaceAll("'", "'\\''")}'\n`);
  chmodSync(join(hooks, 'pre-push'), 0o700);
  try {
    const r = spawnSync('git', ['-C', repo, '-c', `core.hooksPath=${hooks}`, 'push', '--porcelain', remote, `${localRef}:${remoteRef}`], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0', LC_ALL: 'C'}});
    return {status: r.status, stdout: r.stdout ?? '', stderr: r.stderr ?? ''};
  } finally { rmSync(hooks, {recursive: true, force: true}); }
}

// osgk checkpoint-publish <ref>: publishes a topic checkpoint or `ideas` under the publication policy and reads it back.
// Returns {status: 'published', ref, remote, tip} or {status: 'not-published', ref, remote, reason}.
export function checkpointPublish({repo, ref, remote = 'origin'}) {
  const branch = String(ref ?? '').replace(/^refs\/heads\//, '');
  const out = (status, extra) => ({schema: 'osgk-checkpoint-publish/v1', status, ref: `refs/heads/${branch}`, remote, ...extra});
  if (!branch || !revParse(repo, `refs/heads/${branch}`)) return out('not-published', {reason: `no local branch ${branch || '(none)'}`});
  if (!lines(git(repo, ['remote'], {soft: true})).includes(remote)) return out('not-published', {reason: 'no remote'});
  const pol = publicationPolicy(repo);
  if (!pol.permits) return out('not-published', {reason: `the publication policy (${pol.line ?? 'none declared'}) permits no remote effect without separate authority; nothing was pushed`});
  let failure = null;
  try { publishBranch({repo, remote, branch, tries: branch === 'ideas' ? 3 : 1}); } catch (e) { failure = e.message.split('\n')[0]; }
  const local = revParse(repo, `refs/heads/${branch}`);
  let back = null; try { back = remoteTip(repo, remote, `refs/heads/${branch}`); } catch (e) { failure ??= e.message; }
  if (back && back === local) return out('published', {tip: back, ...(failure ? {note: `the push reported a failure (${failure}); the read-back shows the tip published`} : {})});
  return out('not-published', {reason: `${failure ?? 'the push reported success'}; the read-back shows ${back ? back.slice(0, 9) : 'no ref'}, not ${local.slice(0, 9)}`});
}
export const renderPublish = r => r.status === 'published' ? `published ${r.ref} to ${r.remote} at ${r.tip} (read back)${r.note ? `\n${r.note}` : ''}` : `not-published: ${r.reason}`;
