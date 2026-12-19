// Smoke declaration and review behavior through advance.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance} from '../../govkit/bin/lib/advance.mjs';
import {start} from '../../govkit/bin/lib/action.mjs';
import {deliverCheckCommand} from '../../govkit/bin/lib/deliver.mjs';
import {inRepo, built, git, ctx, kitRoot, seed, approveIntent, openChange, firstLook, fill, CHANGE_PLAN as RAW_CHANGE_PLAN, route} from './fixtures.mjs';
import {draftsIn, execute} from './flow.mjs';

const CHANGE_PLAN = (name = 'p1', items = ['alpha']) => RAW_CHANGE_PLAN(name, items, `Items: ${items.join(', ')}\n\nA sample intent.`);

function seedTrustedGates(repo, transform = x => x) {
  const dir = join(repo, 'govkit', 'config'), file = join(dir, 'gates.yaml');
  mkdirSync(dir, {recursive: true});
  const text = transform(readFileSync(join(kitRoot, 'config', 'gates.yaml'), 'utf8'));
  writeFileSync(file, text);
  git(repo, 'add', 'govkit/config/gates.yaml');
  git(repo, 'commit', '-q', '-m', 'seed trusted gates.yaml');
  return file;
}

function setupOpenPlan(repo, {name = 'p1', risk = 'middle', openness = 'low', reach = 'low', simple = false, files = ['src/a.js'], modelsLine = 'planner=middle.planner, worker=executor', where = 'a worker', proof = null, smoke = null, write = null, written = false} = {}) {
  seed(repo);
  seedTrustedGates(repo);
  approveIntent(repo, {name: 'p0'});
  const c = ctx(repo, {GOVKIT_SESSION: 's1'});
  start(c, {action: 'planning', name});
  firstLook(c, name);
  const wt = openChange(c, {name, items: 'alpha', format: 'change.md'}).worktree;
  const planPath = join(wt, 'plans', name, 'change.md');
  let plan = CHANGE_PLAN(name, ['alpha']);
  if (/^here:/i.test(where)) {
    plan = plan.replace('# Plan', '## Capability deltas\n\nnone\n\n# Plan');
  }
  const ratingBlock = [
    '## Ratings & models',
    '',
    `Risk: ${risk}: test`,
    `Openness: ${openness}: test`,
    `Reach: ${reach}: test`,
    ...(simple ? ['Path: simple: owner yes'] : []),
    ...(modelsLine ? [`Models: ${modelsLine}`] : []),
    '',
  ].join('\n');
  const extra = files.filter(f => !['README.md', 'search.txt'].includes(f));
  const parts = `## Parts affected\n\n- \`README.md\`: test part · used by: tests\n- \`new: search.txt\`: test part · used by: tests\n${extra.map(f => `- \`new: ${f}\`: test part · used by: tests\n`).join('')}- Evidence read: none bears on this work\n\n## Actions that need a yes\n\n- none, because nothing here needs one.\n\n`;
  plan = plan.replace(/^Review:.*\nWhy:.*\n?/m, '')
    .replace('# Plan', `${ratingBlock}# Plan`)
    .replace('## Simpler alternatives considered', parts + '## Simpler alternatives considered')
    .replaceAll('Where: here', /^here:/i.test(where) ? `Verify: command\nWhere: ${where}` : `Where: ${where}`);
  if (extra.length) {
    plan = plan.replace(/^Write:.*$/m, `Write: \`README.md\` \`new: search.txt\` ${extra.map(f => `\`new: ${f}\``).join(' ')}`);
  }
  if (proof) {
    plan = plan.replace(/^Proof:.*$/m, proof);
  }
  if (write) plan = plan.replace(/^Write:.*$/m, `Write: ${write}`).replace(/^- 1\.1 .*$/m, `- 1.1 ${write}: the file is made`).replace(/^- 1\.2 .*\n/m, '');
  if (smoke) plan = plan.replace('## Simpler alternatives considered', `## Smoke\n\n${smoke}\n\n## Simpler alternatives considered`);
  writeFileSync(planPath, plan);
  const d = draftsIn(wt, name);
  fill(join(d, 'plan-ledger.approval.md'));
  fill(join(d, 'governance-ledger.approval.md'));
  if (written) {
    route(ctx(wt), {action: 'planning', name, route: 'plan written', check: true});
    route(ctx(wt), {action: 'planning', name, route: 'plan written', owner: 'yes'});
  }
  return {wt, d, planPath};
}
const openPlan = (repo, opts = {}) => built(repo, setupOpenPlan, opts);

test('advance: CLI edits require a valid smoke declaration and review', () => {
  const cmd = 'test "$(cat bin/tool.mjs)" = "pass"', proof = `Proof: \`${cmd}\` passes when the tool file says pass.`;
  const cli = {risk: 'low', openness: 'low', reach: 'low', simple: true, files: ['bin/tool.mjs'], write: '`new: bin/tool.mjs`', where: 'here: bin/tool.mjs', proof, written: true};
  // What Gate 6 says (the dry run), and that the real advance does not complete the change.
  const refusedReason = wt => {
    const g = advance(ctx(wt), 'p1', {check: true}).verdict.byGate[6];
    assert.throws(() => advance(ctx(wt), 'p1'), e => !e.completed);
    return g.reasons.join(' ') || `mode ${g.reviewerMode}`;
  };
  const ready = (opts) => inRepo(repo => {
    const {wt} = openPlan(repo, {...cli, ...opts});
    mkdirSync(join(wt, 'bin'), {recursive: true});
    execute(wt, 'p1', {'bin/tool.mjs': 'pass\n'}, 'no', 'this session');
    assert.equal(deliverCheckCommand(ctx(wt), {name: 'p1'}).dc.verdicts.tasks[1], 'passed');
    return refusedReason(wt);
  });
  // undeclared
  assert.match(ready({}), /smoke:undeclared/);
  // exemption on an applicable path
  assert.match(ready({smoke: 'not applicable: the edit is small'}), /smoke:unjustified-exemption/);
  // a proof the task does not hold
  assert.match(ready({smoke: '`node bin/other.mjs` (Task 1) runs the real tool'}), /smoke:unbound-proof/);
  // valid and passing, yet the real changed path is still reviewed: Gate 6 asks for the review it would otherwise skip
  inRepo(repo => {
    const {wt} = openPlan(repo, {...cli, smoke: `\`${cmd}\` (Task 1) runs the real tool file`});
    mkdirSync(join(wt, 'bin'), {recursive: true});
    execute(wt, 'p1', {'bin/tool.mjs': 'pass\n'}, 'no', 'this session');
    deliverCheckCommand(ctx(wt), {name: 'p1'});
    assert.equal(refusedReason(wt), 'mode same-context', 'a valid smoke is no reason to fail, but the applicable change is still reviewed, not completed');
  });
});

test('advance: a non-CLI edit needs no smoke declaration or review', () => {
  inRepo(repo => {
    const {wt} = openPlan(repo, {risk: 'low', openness: 'low', reach: 'low', simple: true, files: [], where: 'here: search.txt', proof: 'Proof: `test "$(cat search.txt)" = "pass"` passes when search.txt is pass.', written: true});
    execute(wt, 'p1', {'search.txt': 'pass\n'}, 'no', 'this session');
    deliverCheckCommand(ctx(wt), {name: 'p1'});
    const done = advance(ctx(wt), 'p1');
    assert.equal(done.completed, true);
    assert.equal(done.verdict.byGate[6].reviewerMode, 'none');
  });
});
