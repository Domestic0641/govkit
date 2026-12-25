// V4: the minimum ratings a project sets for its own files, in a real repository. No launcher, so no session ever starts.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {advance, hand, start} from '../../govkit/bin/lib/milestones.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {minimumProblems} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {inRepo, ctx, git, seed, approveIntent, INTENT, PLAN, refused} from './fixtures.mjs';
import {draftsIn, passPlanReview, execute} from './flow.mjs';

const CORE = 'src/core.mjs', STORE = 'db/001.sql';
const SETTING = `rating_minimums:\n  reach:\n    high:\n      - ${CORE}\n  risk:\n    high:\n      - db/\n`;
const REACH = /Reach is middle, but src\/core\.mjs needs a higher one/, RISK = /Risk is middle, but db\/001\.sql needs a higher one/;
const BOTH = /Reach is middle, but src\/core\.mjs needs a higher one.*Risk is middle, but db\/001\.sql needs a higher one/s;
const read = f => readFileSync(f, 'utf8');
const planFile = wt => join(wt, 'plans', 'p1', 'change.md');
const planBelow = write => PLAN().slice(PLAN().indexOf('# Plan')).replace('`README.md` `new: search.txt`', write).replace('Where: here', 'Where: a worker');
const put = (dir, file, text) => { mkdirSync(join(dir, file, '..'), {recursive: true}); writeFileSync(join(dir, file), text); };
const commit = (dir, message) => { git(dir, 'add', '-A'); git(dir, 'commit', '-q', '--allow-empty', '-m', message); };
function project(repo, setting = SETTING) {
  seed(repo);
  put(repo, CORE, '// core\n'); put(repo, STORE, '-- store\n');
  if (setting) put(repo, 'govkit.yaml', setting);
  commit(repo, 'the project');
}
// p1 open with these ratings committed, and its plan written but not committed.
function openWith(repo, write, {risk = 'middle', reach = 'middle', setting} = {}) {
  project(repo, setting);
  approveIntent(repo, {name: 'p1', items: {p1: {}}});
  const wt = advance(ctx(repo), 'p1').worktree;
  writeFileSync(planFile(wt), INTENT().replace(/^Risk: low/m, `Risk: ${risk}`).replace(/^Reach: low/m, `Reach: ${reach}`));
  commit(wt, 'first ratings');
  writeFileSync(planFile(wt), `${read(planFile(wt))}\n${planBelow(write)}`);
  return wt;
}
const approve = wt => { commit(wt, 'the plan'); passPlanReview(wt, 'p1'); return advance(ctx(wt), 'p1', {owner: 'yes, the plan'}); };
// Everything up to a recorded and checked delivery, as an earlier release would have left it.
const recordDelivery = wt => { execute(wt, 'p1', {'search.txt': 'found\n'}); initiateCheck(wt, targetOf('p1'), {stored: true}); };
// The task's evidence drafted and every task done: the next advance would record the delivery.
function draftEvidence(wt) {
  start(ctx(wt), {action: 'execute', name: 'p1'});
  writeFileSync(join(wt, 'search.txt'), 'found\n');
  const draft = join(draftsIn(wt), 'plan-ledger.evidence.md');
  writeFileSync(draft, read(draft).replace(/^summary:.*$/m, 'summary: done').replace(/^task:.*$/m, 'task: 1').replace(/^outcome:.*$/m, 'outcome: done').replace(/^worker:.*$/m, 'worker: w1 · test')
    .replace(/(^## Done\n)/m, '$1Added.\n').replace(/(^## Proof observed\n)/m, '$1- V1: ran the search → found, passed\n').replace(/(^## Differs from the task\n)/m, '$1no\n')
    .replace(/(^## Actions that needed a yes\n)/m, '$1none\n').replace(/(^## What could be improved\n)/m, '$1none\n').replace(/(^## Findings\n)/m, '$1none\n'));
}

test('a plan below both minimums is refused in one refusal; level refuses an agent and takes the owner\'s words', () => inRepo(repo => {
  const wt = openWith(repo, `\`${CORE}\` \`${STORE}\``), c = ctx(wt);
  assert.throws(() => advance(c, 'p1'), BOTH);
  assert.throws(() => advance(c, 'p1', {check: true}), BOTH);
  // Emptying the setting on the change's own branch loosens nothing.
  writeFileSync(join(wt, 'govkit.yaml'), 'publication: manual\n');
  assert.throws(() => advance(c, 'p1'), BOTH);
  git(wt, 'checkout', '--', 'govkit.yaml');

  for (const [factor, own, other] of [['reach', REACH, /Risk is/], ['risk', RISK, /Reach is/]])
    assert.throws(() => level(c, {name: 'p1', words: [factor, 'middle'], why: 'small edit'}), e => e.message.startsWith('rating-below-minimum (stop)') && own.test(e.message) && !other.test(e.message), factor);
  const kept = level(c, {name: 'p1', words: ['reach', 'middle', 'risk', 'middle'], owner: 'keep both at middle'});
  assert.match(kept.output, /reach middle → middle, risk middle → middle/);
  assert.match(kept.output, /unfinished text/);
  assert.doesNotMatch(kept.output, /approv/);
  assert.match(level(c, {name: 'p1', words: ['reach', 'middle'], owner: 'keep both at middle'}).output, /already middle/);
  assert.doesNotMatch(advance(c, 'p1', {check: true}).output, /needs a higher one/);
  // The owner's earlier yes lets no agent's own call through.
  refused('rating-below-minimum', () => level(c, {name: 'p1', words: ['reach', 'middle'], why: 'small edit'}), 'stop');
}));

test('a plan below the reach minimum gets no plan review', () => inRepo(repo => {
  const c = ctx(openWith(repo, `\`${CORE}\``, {risk: 'high'}));
  start(c, {action: 'plan-review', name: 'p1'});
  refused('rating-below-minimum', () => hand(c, {name: 'p1', unit: 'plan-review'}), 'retry-safe');
  // Kept by the owner, the plan goes on to the review, which only the missing launcher stops here.
  level(c, {name: 'p1', words: ['reach', 'middle'], owner: 'keep reach at middle'});
  refused('no-launcher', () => hand(c, {name: 'p1', unit: 'plan-review'}), 'stop');
}));

test('a named file changed outside the plan stops delivery and its review until reach is raised, and the approval stands', () => inRepo(repo => {
  const wt = openWith(repo, '`README.md`', {risk: 'high'}), c = ctx(wt);
  approve(wt);
  // An approved section edited and not committed cannot be rated along.
  const approved = read(planFile(wt));
  writeFileSync(planFile(wt), approved.replace('plain grep', 'plain awk'));
  refused('plan-changed', () => level(c, {name: 'p1', words: ['reach', 'high'], why: 'core file'}), 'stop');
  writeFileSync(planFile(wt), approved);
  put(wt, CORE, '// edited beside the task\n');
  draftEvidence(wt);
  assert.throws(() => advance(c, 'p1'), REACH);

  recordDelivery(wt);
  refused('rating-below-minimum', () => advance(c, 'p1'), 'retry-safe');
  start(c, {action: 'delivery-review', name: 'p1'});
  refused('rating-below-minimum', () => hand(c, {name: 'p1', unit: 'delivery-review'}), 'retry-safe');

  assert.match(level(c, {name: 'p1', words: ['reach', 'high'], why: 'a core file changed'}).output, /The plan's approval stands\./);
  refused('no-launcher', () => advance(c, 'p1'), 'stop');
}));

test('both ratings too low at the delivery review are named together, and raising risk asks the owner again', () => inRepo(repo => {
  const wt = openWith(repo, '`README.md`'), c = ctx(wt);
  approve(wt);
  put(wt, CORE, '// edited beside the task\n'); put(wt, STORE, '-- edited beside the task\n');
  recordDelivery(wt);
  assert.throws(() => advance(c, 'p1'), e => e.message.startsWith('rating-below-minimum') && BOTH.test(e.message));
  assert.match(level(c, {name: 'p1', words: ['reach', 'high'], why: 'a core file changed'}).output, /The plan's approval stands\./);
  assert.match(level(c, {name: 'p1', words: ['risk', 'high'], why: 'the store changed'}).output, /The owner is asked to approve the plan again\./);
}));

test('an all-low change is not accepted with a named file committed after its delivery', () => inRepo(repo => {
  project(repo);
  approveIntent(repo, {name: 'p1', items: {p1: {noChange: true}}});
  const wt = advance(ctx(repo), 'p1').worktree, c = ctx(wt);
  writeFileSync(planFile(wt), `${read(planFile(wt))}\n${PLAN().slice(PLAN().indexOf('# Plan')).replace(/^Where: here.*$/m, 'Where: here: one small edit').replace('Realizes: Notes can be searched', 'Realizes: maintenance')}`);
  assert.equal(advance(c, 'p1').transition, 'plan approved', 'the kit approves an all-low plan by itself');
  execute(wt, 'p1', {'search.txt': 'found\n'}, 'no', 'this session');
  put(wt, CORE, '// added after the delivery\n');
  commit(wt, 'one more edit');
  initiateCheck(wt, targetOf('p1'), {stored: true});
  refused('rating-below-minimum', () => advance(c, 'p1'), 'retry-safe');
}));

const PLANNED = () => parsePlan(`${INTENT()}\n${planBelow(`\`${CORE}\``)}`);

test('without the setting, or with no default branch to name and none at HEAD, nothing is refused', () => inRepo(repo => {
  project(repo, null);
  assert.deepEqual(minimumProblems(repo, {name: 'p1', plan: PLANNED()}), []);
  git(repo, 'checkout', '-q', '--detach');
  assert.deepEqual(minimumProblems(repo, {name: 'p1', plan: PLANNED()}), []);
}));

test('a setting on the local default branch counts before it is pushed', () => inRepo(repo => {
  project(repo, null);
  const origin = join(repo, '.git', 'test-origin.git');
  git(repo, 'init', '-q', '--bare', origin);
  git(repo, 'remote', 'add', 'origin', origin);
  git(repo, 'push', '-q', 'origin', 'main');
  git(repo, 'remote', 'set-head', 'origin', 'main');
  put(repo, 'govkit.yaml', SETTING);
  commit(repo, 'the setting, not pushed');
  assert.match(minimumProblems(repo, {name: 'p1', plan: PLANNED(), asked: {reach: 'middle'}})[0], REACH);
}));
