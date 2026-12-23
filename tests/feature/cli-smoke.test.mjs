// Real end-to-end smoke of the candidate CLI: no mocks, an isolated temporary git repository, the command run as a child process.
// A scratch repository is needed because the ceiling claim depends on the plan's stage and worktree.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {start} from '../../govkit/bin/lib/milestones.mjs';
import {inRepo, ctx, KIT, NOLAUNCH, toMeaning, planPath, PLAN} from './fixtures.mjs';
import {draftsIn} from './flow.mjs';

const cliWithEnv = (cwd, env, ...args) => { const r = spawnSync(process.execPath, [KIT, ...args], {cwd, env: {...NOLAUNCH, GOVKIT_SESSION: 's1', ...env}, encoding: 'utf8', timeout: 120000}); return {code: r.status, text: `${r.stdout}${r.stderr}`}; };
// A meaning-stage change with a plan draft written, then `plan written --check` run by the real CLI.
function checkPlanDraft(repo, plan) {
  const wt = toMeaning(repo);
  start(ctx(wt), {action: 'planning', name: 'p1'});
  writeFileSync(planPath(draftsIn(wt)), plan);
  return cliWithEnv(wt, {}, 'advance', 'p1', '--check');
}

test('CLI: a handed task above the worker ceiling is flagged before review', () => inRepo(repo => {
  const over = checkPlanDraft(repo, PLAN().replace('Where: here', 'Where: a worker\nProfile: high.reviewer: needs careful reading'));
  assert.match(over.text, /task 1: Profile high\.reviewer resolves to .*above the worker ceiling/);
}));
