// V4: the minimum ratings a project sets for its own files, in a real repository. No launcher, so no session ever starts.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {advance, hand, start} from '../../govkit/bin/lib/milestones.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {minimumProblems} from '../../govkit/bin/lib/gate-snapshot.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {inspectFramework} from '../../govkit/bin/lib/framework.mjs';
import {readsChanged} from '../../govkit/bin/lib/git-store.mjs';
import {inRepo, ctx, git, seed, approveIntent, INTENT, PLAN, refused, kitRoot, route, built} from './fixtures.mjs';
import {draftsIn, passPlanReview, execute, passDeliveryReview, buildOpenAndPlan, accept} from './flow.mjs';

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
function buildProjectOpened(repo, setting = SETTING) {
  project(repo, setting);
  approveIntent(repo, {name: 'p1', items: {p1: {}}});
  return advance(ctx(repo), 'p1').worktree;
}
function openWith(repo, write, {risk = 'middle', reach = 'middle', setting} = {}) {
  const wt = built(repo, buildProjectOpened, setting);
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

test('in the kit\'s own repository an all-low plan waits for the owner when it sets or changes its govkit/bin/ allowance', () => inRepo(repo => {
  put(repo, 'govkit/install-manifest.txt', 'govkit/bin/a.mjs\n');
  project(repo);
  approveIntent(repo, {name: 'p1', items: {p1: {noChange: true}}});
  const wt = advance(ctx(repo), 'p1').worktree, c = ctx(wt), plan = PLAN().slice(PLAN().indexOf('# Plan')).replace(/^Where: here.*$/m, 'Where: here: one small edit').replace('Realizes: Notes can be searched', 'Realizes: maintenance');
  const sized = n => plan.replace('## Executive summary\n', `## Executive summary\n- Code size: govkit/bin/ +${n} lines: a small fix\n`), intent = read(planFile(wt)), write = text => writeFileSync(planFile(wt), `${intent}\n${text}`);
  write(sized(20));
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');
  assert.equal(advance(c, 'p1', {owner: 'yes, 20 lines'}).transition, 'plan approved');
  write(sized(300));
  refused('owner-action', () => advance(c, 'p1'), 'owner-action');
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

const gates = repo => inspectFramework(kitRoot, {repo, slice: 'gates'});

test('the gates table shows the minimums of a local default branch ahead of origin, says when none are set, and fails on malformed settings', () => inRepo(repo => {
  project(repo, null);
  const origin = join(repo, '.git', 'test-origin.git');
  git(repo, 'init', '-q', '--bare', origin);
  git(repo, 'remote', 'add', 'origin', origin);
  git(repo, 'push', '-q', 'origin', 'main');
  git(repo, 'remote', 'set-head', 'origin', 'main');
  assert.match(gates(repo), /project has set no minimum ratings/);
  put(repo, 'govkit.yaml', SETTING);
  commit(repo, 'the setting, not pushed');
  readsChanged();
  assert.ok(gates(repo).includes(`| ${CORE} | reach at least high | the project |`));
  put(repo, 'govkit.yaml', 'nonsense: 1\n');
  commit(repo, 'a malformed setting');
  readsChanged();
  assert.throws(() => gates(repo), e => e.name === 'ConfigError');
}));

// A commit on the given day of January 2026; `accepted` gives it the trailer of an accepted change.
function commitOn(repo, day, files, {accepted = false} = {}) {
  for (const [file, text] of Object.entries(files)) text === null ? rmSync(join(repo, file)) : put(repo, file, text);
  git(repo, 'add', '-A');
  const date = `2026-01-${day}T12:00:00Z`, saved = process.env.GIT_COMMITTER_DATE;
  process.env.GIT_COMMITTER_DATE = date;
  try { git(repo, 'commit', '-q', '-m', accepted ? `day ${day}\n\nGovkit-Route: accepted` : `day ${day}`); }
  finally { if (saved === undefined) delete process.env.GIT_COMMITTER_DATE; else process.env.GIT_COMMITTER_DATE = saved; }
  readsChanged();
}
const rowOf = (repo, path) => gates(repo).split('\n').find(l => l.startsWith(`| ${path} |`));
const minimums = (core, extra = '') => `rating_minimums:\n  reach:\n    ${core}:\n      - ${CORE}\n  risk:\n    high:\n      - db/\n${extra}`;

test('each entry shows since when it is listed and the accepted changes that wrote it since', () => inRepo(repo => {
  project(repo, null);
  // The commit that adds the entries writes the file too, and is not counted.
  commitOn(repo, '02', {'govkit.yaml': minimums('high'), [CORE]: '// 2\n'}, {accepted: true});
  commitOn(repo, '03', {[CORE]: '// 3\n', 'db/002.sql': '-- 2\n'}, {accepted: true});
  commitOn(repo, '04', {[CORE]: '// a direct commit\n'});
  commitOn(repo, '05', {'govkit.yaml': minimums('high', 'publication: manual\n'), [STORE]: '-- 5\n'}, {accepted: true});
  assert.equal(rowOf(repo, CORE), `| ${CORE} | reach at least high | the project | 2026-01-02 | 1, last 2026-01-03 |`);
  assert.equal(rowOf(repo, 'db/'), '| db/ | risk at least high | the project | 2026-01-02 | 2, last 2026-01-05 |');
  const shown = gates(repo);
  assert.ok(shown.indexOf('These figures say what happened') < shown.indexOf('2026-01-02'));

  // Another level counts from there; so does an entry removed and added again.
  commitOn(repo, '06', {'govkit.yaml': minimums('middle')});
  assert.match(rowOf(repo, CORE), /\| 2026-01-06 \| 0 \|$/);
  commitOn(repo, '07', {'govkit.yaml': 'publication: manual\n'});
  commitOn(repo, '08', {'govkit.yaml': minimums('middle')});
  assert.match(rowOf(repo, CORE), /\| 2026-01-08 \| 0 \|$/);
  assert.match(rowOf(repo, 'db/'), /\| 2026-01-08 \| 0 \|$/);

  commitOn(repo, '09', {[CORE]: null, [STORE]: null}, {accepted: true});
  assert.match(rowOf(repo, CORE), /\| 1, last 2026-01-09; no such file \|$/);
  assert.match(rowOf(repo, 'db/'), /\| 1, last 2026-01-09 \|$/);
  commitOn(repo, '10', {'db/002.sql': null}, {accepted: true});
  assert.match(rowOf(repo, 'db/'), /\| 2, last 2026-01-10; no such file \|$/);

  // A real fault: the tree of a commit in the history is gone.
  const tree = git(repo, 'rev-parse', 'HEAD~1^{tree}').trim();
  rmSync(join(repo, '.git', 'objects', tree.slice(0, 2), tree.slice(2)));
  readsChanged();
  assert.match(rowOf(repo, CORE), /\| cannot tell \| cannot tell \|$/);
}));

// p1 carried to where acceptance is next; `raise(wt)` runs once the plan with its tasks is committed, and `yes` asks for the owner's yes on the plan.
function toAcceptance(repo, raise, yes) {
  const wt = buildOpenAndPlan(repo, {plan: PLAN().replace(/^Where: here.*$/m, 'Where: a worker')});
  raise?.(wt);
  passPlanReview(wt, 'p1');
  if (yes) assert.equal(advance(ctx(wt), 'p1', {owner: 'yes, the plan'}).transition, 'plan approved');
  execute(wt, 'p1');
  passDeliveryReview(wt, 'p1');
  return wt;
}
const preview = wt => route(ctx(wt), {action: 'completion', name: 'p1', route: 'accepted', check: true}).output;
const NOTE = /Reach was raised from low to high after the plan was first committed \(.*a core file.*\), as read from the plan's commits\./;
const revise = wt => {
  writeFileSync(planFile(wt), read(planFile(wt)).replace(/^Reach: low.*$/m, 'Reach: high: a core file'));
  commit(wt, 'revised Intent');
  readsChanged();
};
const completionOf = repo => git(repo, 'show', 'main:plans/p1/ledger.md').split(/^entry: /m).at(-1);

test('a reach raised in a revised Intent is noted at acceptance and kept in one line; a comparison that fails gives no note', () => inRepo(repo => {
  project(repo);
  const wt = toAcceptance(repo, revise, true), setting = () => git(repo, 'show', 'main:govkit.yaml'), before = setting();
  const shown = preview(wt);
  assert.match(shown, NOTE);
  assert.match(shown, /Files this change wrote that no entry covers: search\.txt\./);

  // A real fault: the tree of the revising commit is gone, so Git cannot walk the plan's history.
  const revised = git(wt, 'log', '--format=%H', '--grep=^revised Intent$').trim();
  const tree = git(wt, 'rev-parse', `${revised}^{tree}`).trim(), object = join(repo, '.git', 'objects', tree.slice(0, 2), tree.slice(2)), kept = readFileSync(object);
  rmSync(object);
  readsChanged();
  const without = preview(wt);
  assert.doesNotMatch(without, /was raised from/);
  writeFileSync(object, kept);
  readsChanged();

  accept(wt);
  assert.deepEqual(completionOf(repo).match(/^- Rating raised: .*$/gm), ['- Rating raised: reach low → high · a core file']);
  assert.equal(setting(), before);
}));
