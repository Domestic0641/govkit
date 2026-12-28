// What a session the kit starts may do: the push settings run with real Git, the hand-over's lines, and the refusal of a review that comes
// back with the project changed.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, realpathSync, readFileSync, appendFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync, spawnSync, spawn} from 'node:child_process';
import {once} from 'node:events';
import {writePushOff, processRef} from '../../govkit/bin/lib/launch.mjs';
import {pushOffEnv, accessLine, REVIEW_ACCESS_RULE} from '../../govkit/bin/lib/launch-core.mjs';
import {start, advance} from '../../govkit/bin/lib/milestones.mjs';
import {hand, handStandaloneResearch} from '../../govkit/bin/lib/hand.mjs';
import {handWait} from '../../govkit/bin/lib/hand-takein.mjs';
import {handCheck} from '../../govkit/bin/lib/hand-workers.mjs';
import {runWatcher} from '../../govkit/bin/lib/watch.mjs';
import {initiateCheck} from '../../govkit/bin/lib/deliver.mjs';
import {targetOf} from '../../govkit/bin/lib/target.mjs';
import {git, built} from './fixtures.mjs';
import {inRepo, ctx, planned, reviewed, begin, question, fake, fakeResearch, cleanup, P, packetOf, handJson, writeResult, buildBegin, HPLAN} from './hand-shared.mjs';
import {buildOpenAndPlan, executed} from './flow.mjs';
after(cleanup);

test('pushing is refused from a started session, while a fetch and a push within the temporary folder work', t => {
  const top = realpathSync(mkdtempSync(join(tmpdir(), 'kit-access-')));
  t.after(() => rmSync(top, {recursive: true, force: true}));
  const settings = join(top, 'user.gitconfig'), folder = join(top, 'hand'), repo = join(top, 'repo');
  mkdirSync(folder);
  // The caller's own GIT_CONFIG_* entries (this test may run inside a worker) are left out, so only the file under test applies.
  const clean = {...Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_'))), GIT_CONFIG_GLOBAL: settings, GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0'};
  writeFileSync(settings, '[user]\n\tname = t\n\temail = t@example.invalid\n');
  const g = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], {env: clean, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']}).trim();
  const bare = name => { const dir = join(top, name); g(top, 'init', '-q', '--bare', dir); return dir; };
  const origin = bare('origin.git'), mirrorFetch = bare('mirror-fetch.git'), mirrorPush = bare('mirror-push.git'), other = bare('other.git');
  g(top, 'init', '-q', '-b', 'main', repo);
  g(repo, 'commit', '-q', '--allow-empty', '-m', 'one');
  g(repo, 'remote', 'add', 'origin', origin);
  g(repo, 'remote', 'add', 'mirror', mirrorFetch);
  g(repo, 'config', 'remote.mirror.pushurl', mirrorPush);
  // A rule of the user's own, longer than the catch-all, that would otherwise redirect a push to origin.
  writeFileSync(settings, `[user]\n\tname = t\n\temail = t@example.invalid\n[url "${other}"]\n\tpushInsteadOf = ${top}/orig\n`);

  const session = {...clean, ...pushOffEnv(writePushOff(repo, folder), clean)};
  const run = (cwd, ...args) => spawnSync('git', ['-C', cwd, ...args], {env: session, encoding: 'utf8'});
  const refs = dir => g(dir, 'for-each-ref');
  const refused = (...args) => {
    const r = run(repo, 'push', ...args);
    assert.notEqual(r.status, 0, args.join(' '));
    assert.match(r.stderr, /govkit-push-is-off/, args.join(' '));
  };
  refused('origin', 'main');
  refused('mirror', 'main');
  refused('https://host.invalid/o/kit.git', 'main');
  refused(origin, 'main');
  refused('--no-verify', 'origin', 'main');
  for (const dir of [origin, mirrorFetch, mirrorPush, other]) assert.equal(refs(dir), '', `no ref arrived in ${dir}`);

  const fetched = run(repo, 'fetch', 'origin');
  assert.equal(fetched.status, 0, fetched.stderr);
  const scratch = join(top, 'scratch'), target = bare('target.git');
  g(top, 'init', '-q', '-b', 'main', scratch);
  g(scratch, 'commit', '-q', '--allow-empty', '-m', 'two');
  for (const address of [target, `file://${target}`]) {
    const r = run(scratch, 'push', address, `main:${address === target ? 'plain' : 'url'}`);
    assert.equal(r.status, 0, r.stderr);
  }
  assert.match(refs(target), /refs\/heads\/plain[\s\S]*refs\/heads\/url/);
});

// ---- a review and the project it read
const ME = {PASEO_AGENT_ID: 'me'};
function buildPlanReview(repo) { buildBegin(repo); const wt = buildOpenAndPlan(repo, {plan: HPLAN()}); start(ctx(wt), {action: 'plan-review', ...P}); return wt; }
const planReview = repo => built(repo, buildPlanReview);
function buildDeliveryReview(repo) {
  const wt = executed(repo);
  initiateCheck(wt, targetOf('p1'), {stored: true});
  start(ctx(wt), {action: 'delivery-review', ...P});
  return wt;
}
const deliveryReview = repo => built(repo, buildDeliveryReview);
const REVIEW = {'plan-review': planReview, 'delivery-review': deliveryReview};
const out = (wt, unit) => {
  const host = fake(), c = ctx(wt, {launcher: host.l, env: ME}), r = hand(c, {...P, unit});
  return {...host, c, id: r.id, output: r.output, folder: join(wt, '.govkit/hand', r.id)};
};
const result = (wt, h, kind = 'good') => {
  if (kind === 'missing') return;
  if (kind === 'malformed') writeFileSync(join(h.folder, 'result.md'), 'not an entry\n');
  else writeResult(wt, h.id);
};
// What the watcher does when the reviewer's session ends.
const sessionEnds = (wt, h) => runWatcher({l: h.l, repo: wt, id: h.id, env: {}, pause: () => {}});
const PLAN_FILE = 'plans/p1/change.md';
const EDITS = {
  tracked: wt => { appendFileSync(join(wt, 'README.md'), 'edited\n'); return 'README.md'; },
  added: wt => { writeFileSync(join(wt, 'added.txt'), 'new\n'); return 'added.txt'; },
  plan: wt => { appendFileSync(join(wt, PLAN_FILE), '\nedited\n'); return PLAN_FILE; },
  committed: wt => { appendFileSync(join(wt, 'README.md'), 'committed\n'); git(wt, 'add', 'README.md'); git(wt, 'commit', '-q', '-m', 'edit'); return 'README.md'; },
};
const state = wt => [git(wt, 'rev-parse', 'HEAD'), git(wt, 'status', '--porcelain', '-uall'), readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8')];
const refusedAs = path => e => e.message.startsWith('review-moved') && e.message.includes(`the project's files changed while the review was out (${path}`) && /Run govkit next p1\./.test(e.message);
// `advance`, both ways, stops with the reason and leaves the project and the hands as they were.
const advanceStops = (wt, h, path) => {
  const was = state(wt), starts = h.calls().filter(x => x[0] === 'run').length;
  for (const check of [true, false]) assert.throws(() => advance(h.c, 'p1', {check}), refusedAs(path));
  assert.deepEqual(state(wt), was, 'nothing written or committed');
  assert.equal(h.calls().filter(x => x[0] === 'run').length, starts, 'nothing handed');
};
const assertRefused = (wt, h, path, output) => {
  assert.match(output, new RegExp(`failed: the project's files changed while the review was out \\(${path}`));
  assert.match(output, new RegExp(`git diff ${handJson(wt, h.id).head}, put back`));
  const rec = handJson(wt, h.id);
  assert.deepEqual([rec.state, rec.taken, rec.wakeups], ['failed', true, undefined]);
};

for (const [unit, edit, way, kind] of [
  ['plan-review', 'added', 'next', 'good'],
  ['plan-review', 'plan', 'wait', 'malformed'],
  ['delivery-review', 'committed', 'wait', 'missing'],
  ['delivery-review', 'plan', 'next', 'good'],
]) test(`V3: a ${unit} with a ${edit} edit and a ${kind} result is refused by ${way}, and stays refused`, () => inRepo(repo => {
  const wt = REVIEW[unit](repo), h = out(wt, unit), head = git(wt, 'rev-parse', 'HEAD').trim();
  result(wt, h, kind);
  const path = EDITS[edit](wt);
  // a plan review's own plan is told from its planner's correction only by the end the watcher recorded
  if (edit === 'plan' && unit === 'plan-review') sessionEnds(wt, h);
  if (kind !== 'missing') advanceStops(wt, h, path);
  const output = way === 'wait' ? handWait(h.c, {id: h.id}).output : handCheck(h.c, {name: 'p1'}).output;
  assertRefused(wt, h, path, output);
  // the command that checked the workers was `advance` itself: it stops too, whatever the result was
  if (way === 'next') advanceStops(wt, h, path);
  git(wt, 'reset', '-q', '--hard', head); git(wt, 'clean', '-qfd');
  writeResult(wt, h.id);
  const later = ctx(wt, {launcher: h.l, env: ME}), ledger = () => readFileSync(join(wt, 'plans/p1/ledger.md'), 'utf8'), was = ledger();
  assert.doesNotMatch(advance(later, 'p1', {check: true}).output, /Ready to record/);
  const next = advance(later, 'p1');
  assert.notEqual(next.handId, h.id);
  assert.equal(ledger().includes(`kind: ${unit}\n`), was.includes(`kind: ${unit}\n`), 'the refused review is not filed');
  assert.equal(handJson(wt, h.id).state, 'failed');
}));

test('V3: advance that comes first stops on a moved review, and a refused one loses its watcher', async () => {
  const watcher = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)'], {detached: true, stdio: 'ignore'});
  const gone = once(watcher, 'exit');
  try {
    inRepo(repo => {
      const wt = planReview(repo), h = out(wt, 'plan-review'), file = join(h.folder, 'hand.json');
      result(wt, h);
      EDITS.tracked(wt);
      advanceStops(wt, h, 'README.md');
      assert.equal(handJson(wt, h.id).state, 'running', 'advance judges and cleans up nothing');
      writeFileSync(file, JSON.stringify({...handJson(wt, h.id), watcher: {ref: processRef(watcher.pid)}}));
      assert.ok(handJson(wt, h.id).wakeups, 'a wake-up was set');
      assertRefused(wt, h, 'README.md', handWait(h.c, {id: h.id}).output);
    });
    assert.equal((await gone)[1], 'SIGTERM');
  } finally { watcher.kill('SIGKILL'); }
});

for (const unit of Object.keys(REVIEW)) test(`V9: a ${unit} is filed when nothing changed but ignored files and its return file`, () => inRepo(repo => {
  const wt = REVIEW[unit](repo), h = out(wt, unit);
  appendFileSync(git(wt, 'rev-parse', '--path-format=absolute', '--git-path', 'info/exclude').trim(), 'ignored.log\n');
  writeFileSync(join(wt, 'ignored.log'), 'written by a check\n');
  result(wt, h);
  sessionEnds(wt, h);
  assert.ok(existsSync(join(h.folder, 'returned.json')));
  assert.equal(handWait(h.c, {id: h.id}).state, 'returned');
}));

test('V9: a plan corrected after the recorded end, committed or not, leaves the review to be filed', () => {
  for (const commit of [false, true]) inRepo(repo => {
    const wt = planReview(repo), h = out(wt, 'plan-review');
    result(wt, h);
    sessionEnds(wt, h);
    EDITS.plan(wt);
    if (commit) { git(wt, 'add', '-A'); git(wt, 'commit', '-q', '-m', 'correct the plan'); }
    sessionEnds(wt, h); // the end is recorded once
    assert.equal(handWait(h.c, {id: h.id}).state, 'returned', `committed: ${commit}`);
  });
});

test('V9: without a recorded end the planner\'s own plan folder is left out of a plan review, and an older record is filed as before', () => {
  inRepo(repo => {
    const wt = planReview(repo), h = out(wt, 'plan-review');
    result(wt, h);
    EDITS.plan(wt);
    assert.equal(handWait({...h.c}, {id: h.id}).state, 'failed', 'hand wait records the end itself, so the edit counts');
  });
  inRepo(repo => {
    const wt = planReview(repo), h = out(wt, 'plan-review');
    result(wt, h);
    EDITS.plan(wt);
    assert.match(handCheck(h.c, {name: 'p1'}).output, /returned/);
  });
  inRepo(repo => {
    const wt = planReview(repo), h = out(wt, 'plan-review'), {snapshot, ...older} = handJson(wt, h.id);
    assert.ok(snapshot);
    writeFileSync(join(h.folder, 'hand.json'), JSON.stringify(older));
    result(wt, h);
    EDITS.tracked(wt);
    assert.equal(handWait(h.c, {id: h.id}).state, 'returned');
    assert.ok(!existsSync(join(h.folder, 'returned.json')));
  });
});

test('V4: each hand-over of a worker or reviewer names its access; only a review\'s packet has the rule', () => {
  const lines = output => output.split('\n').filter(l => l.startsWith('access:'));
  const reviewLine = output => { const [line, ...more] = lines(output); assert.equal(more.length, 0); assert.match(line, /^access: no start mode of pi stops an edit .*review is refused; pushing with Git is switched off$/); };
  for (const unit of Object.keys(REVIEW)) inRepo(repo => {
    const wt = REVIEW[unit](repo), h = out(wt, unit);
    reviewLine(h.output);
    assert.ok(packetOf(wt, h.id).includes(`\n${REVIEW_ACCESS_RULE}\n`), unit);
  });
  inRepo(repo => {
    const wt = reviewed(repo);
    start(ctx(wt), {action: 'execute', ...P});
    const r = hand(ctx(wt, {launcher: fake().l}), {...P, unit: 'tasks', tasks: '1'});
    assert.deepEqual(lines(r.output), [accessLine('pi', 'work')]);
    assert.ok(!packetOf(wt, r.id).includes(REVIEW_ACCESS_RULE));
  });
  inRepo(repo => {
    begin(repo);
    const r = handStandaloneResearch(ctx(repo, {launcher: fakeResearch(repo).l}), {questionRaw: question(1, 'MARK')});
    assert.deepEqual(lines(r.output), ['access: it can edit; pushing with Git is switched off']);
    assert.ok(!packetOf(repo, r.id).includes(REVIEW_ACCESS_RULE));
  });
  inRepo(repo => {
    const wt = planned(repo), {l, calls} = fake(), brief = join(wt, '.govkit', 'brief.md');
    writeFileSync(brief, 'go on\n');
    const r = hand(ctx(wt, {launcher: l}), {...P, unit: 'planning', brief});
    assert.deepEqual(lines(r.output), []);
    const runs = calls().filter(c => c[0] === 'run');
    assert.equal(runs.length, 1);
    assert.ok(!runs[0].includes('--env'), 'a planner can push');
  });
});
