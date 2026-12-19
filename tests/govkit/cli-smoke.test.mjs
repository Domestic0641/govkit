// Real end-to-end smoke of the candidate CLI: no mocks, an isolated temporary git repository, the command run as a child process.
// A scratch repository is needed because both claims depend on the plan's stage, its worktree and the research ledger on the records branch.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {start, draftPlan} from '../../govkit/bin/lib/action.mjs';
import {SEP} from '../../govkit/bin/lib/records-core.mjs';
import {inRepo, ctx, KIT, NOLAUNCH, toMeaning, planPath, PLAN, seed, approveIntent} from './fixtures.mjs';
import {draftsIn, buildOpenAndPlan} from './flow.mjs';

const cli = (cwd, ...args) => { const r = spawnSync(process.execPath, [KIT, ...args], {cwd, env: {...NOLAUNCH, GOVKIT_SESSION: 's1'}, encoding: 'utf8', timeout: 120000}); return {code: r.status, text: `${r.stdout}${r.stderr}`}; };
const research = entries => `# Research${SEP}${entries.map(([n, kind]) => `entry: ${n}\nkind: ${kind}\nrecord: research\nsummary: entry ${n}\n`).join(SEP)}\n`;
// A meaning-stage change with a plan draft written, then `plan written --check` run by the real CLI.
function checkPlanDraft(repo, {plan, entries}) {
  const wt = toMeaning(repo);
  if (entries) commitRecords({repo, files: [{path: 'research.md', content: research(entries)}], message: 'research'});
  start(ctx(wt), {action: 'planning', name: 'p1'}); draftPlan(ctx(wt), {name: 'p1', items: 'alpha'});
  writeFileSync(planPath(draftsIn(wt)), plan);
  return cli(wt, 'route', 'planning', 'p1', 'plan written', '--check');
}

test('CLI: a plan citing a question entry in Research relied on is refused with the entry named', () => inRepo(repo => {
  const plan = PLAN().replace('- none needed, because nothing is unknown.', '- #1: what the owner asked.');
  const bad = checkPlanDraft(repo, {plan, entries: [[1, 'question']]});
  assert.equal(bad.code, 1, bad.text);
  assert.match(bad.text, /Research relied on: #1 is a question no report answers yet; cite the report or note/);
}));

// A plan written and committed in a change, then planning started again by the real CLI, the plan rewritten in the worktree and checked there.
function checkRewrittenPlan(repo, edit) {
  seed(repo); approveIntent(repo, {name: 'p0'});
  const wt = buildOpenAndPlan(repo);
  const started = cli(wt, 'start', 'planning', 'p1');
  assert.equal(started.code, 0, started.text);
  const file = join(wt, 'plans', 'p1', 'plan.md');
  writeFileSync(file, edit(readFileSync(file, 'utf8')));
  return cli(wt, 'route', 'planning', 'p1', 'plan written', '--check');
}
const coupled = t => t.replace('Write: `README.md` `new: search.txt`', 'Write: `README.md` `new: search.txt` `docs/a.md` `docs/b.md`').replace('Where: here', 'Where: a worker\nProfile: executor: mechanical edits whose proof a command runs');

test('CLI: a handed task above the worker ceiling is refused before review', () => inRepo(repo => {
  const over = checkRewrittenPlan(repo, t => t.replace('Where: here', 'Where: a worker\nProfile: high.reviewer: needs careful reading'));
  assert.equal(over.code, 1, over.text);
  assert.match(over.text, /task 1: Profile high\.reviewer resolves to .*above the worker ceiling/);
}));

test('CLI: four files across two directories on executor warns and does not refuse', () => inRepo(repo => {
  const warned = checkRewrittenPlan(repo, coupled);
  assert.equal(warned.code, 0, warned.text);
  assert.match(warned.text, /task 1: Write lists 4 files across 2 directories on executor; consider strong-executor or splitting/);
  assert.doesNotMatch(warned.text, /above the worker ceiling/);
}));
