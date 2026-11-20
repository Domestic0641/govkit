// Fixtures split out of default-branch-integration.test.mjs so each resulting test file stays inside the per-file time limit.
import './git-isolation.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, chmodSync,realpathSync,existsSync,rmSync,rmdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {guardedPush, parseIntegrationArgs} from '../../.openspec-kit/lib/integrate.mjs';
import {gitFixture, run as gitRun, realGit, writeGitStandIn} from './git-template.mjs';

// Stand-ins for the tools around Git, as shell scripts: the commands under
// test start them many times per call, and a Node script paid a Node start for
// each (evidence/profile.md). Git itself is real; see tests/support/git-template.mjs.
export function script(tools, name, body) { mkdirSync(tools, {recursive: true}); const file = join(tools, name); writeFileSync(file, `#!/bin/sh\n${body}\n`); chmodSync(file, 0o700); }

export const paseoStandIn = tools => script(tools, 'paseo', "echo '[]'");

export const REPO = '{"full_name":"example/fixture","default_branch":"main","allow_merge_commit":true,"delete_branch_on_merge":false}';

// 'ok': an unprotected default; 'restricted': a pull-request rule and branch protection;
// 'race': 'ok', but the second repository-policy read first moves the default (push of raceT from caller).
export function ghStandIn(tools, kind, {count, raceT, caller} = {}) {
  const rules = kind === 'restricted' ? '[[{"type":"pull_request","parameters":{"allowed_merge_methods":["merge"]}}]]' : '[[]]';
  const branch = kind === 'restricted' ? '{"name":"main","protected":true}' : '{"name":"main","protected":false}';
  const race = kind === 'race' ? `if [ "$e" = /repos/example/fixture ]; then n=0; [ -f '${count}' ] && n=$(cat '${count}'); n=$((n+1)); echo $n > '${count}'; if [ $n -eq 2 ]; then '${realGit}' -C '${caller}' push origin ${raceT}:refs/heads/main || exit 1; fi; fi` : '';
  script(tools, 'gh', `for a in "$@"; do e=$a; done
${race}
case "$e" in
  */rules/branches/main) echo '${rules}';;
  */branches/main) echo '${branch}';;
  ${kind === 'restricted' ? `*/protection) echo '{"required_pull_request_reviews":{}}';;` : ''}
  *) echo '${REPO}';;
esac`);
}

export const sha = 'a'.repeat(40);

export const args = ['--branch','improvement/example','--tip',sha,'--base',sha,'--expected-default',sha,'--path','improvements/example/improvement.md'];

// One fixture per test: the template copy, the three stand-ins, and `command`, which runs the real root command.
export function scene(t) {
  const fx = gitFixture(t), dir = fx.dir, tools = join(dir,'tools');
  mkdirSync(tools);
  writeGitStandIn(tools); ghStandIn(tools,'ok'); paseoStandIn(tools);
  const command = (target,branch,tip,base,T,path,extra=[],cwd) => JSON.parse(spawnSync(resolve('osgk'),['integrate','--target',target,'--branch',branch,'--tip',tip,'--base',base,'--expected-default',T,'--path',path,'--json',...extra],{encoding:'utf8',cwd,env:{...process.env,PASEO_CLI:join(tools,'paseo'),PATH:tools+':'+process.env.PATH}}).stdout).result;
  return {fx, dir, tools, remote: fx.remote, caller: fx.work, run: gitRun, B: fx.base, releaseFile: join(dir,'release.json'), command};
}

// A merge that stops retains its `osgk-integrate-*` recovery worktree on purpose. A test that asserts on it calls this
// so `t.after` removes the worktree and its parent folder even when an assertion fails.
export function removeRecoveryWorktree(t, repository, worktree) {
  t.after(() => {
    spawnSync('git', ['-C', repository, 'worktree', 'remove', '--force', worktree], {stdio: 'ignore'});
    rmSync(dirname(worktree), {recursive: true, force: true});
  });
}
