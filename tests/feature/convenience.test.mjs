// The commands that save hand work: a plan name from the top folder, `help <verb>`, `follow-up set` for several ids and for a plan,
// and `measure` read from fake pi session logs in a scratch home folder.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, writeFileSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {spawnSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {add, set, followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {planCheckout} from '../../govkit/bin/lib/target.mjs';
import {worktreeDir} from '../../govkit/bin/lib/paths.mjs';
import {decideOpen} from '../../govkit/bin/lib/advance-core.mjs';
import {refuse} from '../../govkit/bin/lib/refusal.mjs';
import {measure, planCostLine} from '../../govkit/bin/lib/measure.mjs';
import {inRepo, seed, approveIntent, ctx, KIT, NOLAUNCH, kitRoot, git, PLAN as PLAN_OF} from './fixtures.mjs';
import {openAndPlan, delivered, checkedAndReviewed} from './flow.mjs';
import {readRecord, commitRecords} from '../../govkit/bin/lib/store.mjs';
import {next, start, advance} from '../../govkit/bin/lib/milestones.mjs';
import {status} from '../../govkit/bin/lib/hand-workers.mjs';

// A scratch home folder, removed when the file's tests end.
const homes = [], scratchHome = () => { homes.push(mkdtempSync(join(tmpdir(), 'kit-measure-home-'))); return homes.at(-1); };
after(() => homes.forEach(home => rmSync(home, {recursive: true, force: true})));
const cli = (cwd, ...args) => spawnSync('node', [KIT, ...args], {cwd, env: {...NOLAUNCH, GOVKIT_SESSION: 's1'}, encoding: 'utf8'});

test('a plan name works from the top folder and from the worktree; status lists an ended branch apart from the open plans', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  assert.doesNotMatch(status(ctx(repo)).output, /## Finished branches/);
  git(repo, 'branch', 'change/done-one');
  git(repo, 'commit', '-q', '--allow-empty', '-m', `completion: accepted (plan done-one)\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan done-one\nGovkit-Tip: ${git(repo, 'rev-parse', 'change/done-one').trim()}`);
  assert.match(status(ctx(repo)).output, /## Open plans\n\nnone\n\n## Finished branches\n\n- done-one: ended with accepted\.\n/);
  const wt = openAndPlan(repo);
  assert.match(status(ctx(repo)).output, /## Open plans\n\n- p1: (?:(?!done-one)[\s\S])*\n## Finished branches\n\n- done-one: ended with accepted\.\n/);
  assert.equal(planCheckout(repo, 'p1'), wt);
  assert.equal(planCheckout(wt, 'p1'), wt);
  assert.equal(planCheckout(repo, 'nobody'), repo);
  const a = cli(repo, 'finding', 'list', 'p1'), b = cli(wt, 'finding', 'list', 'p1');
  assert.equal(a.status, 0, a.stderr);
  assert.equal(a.stdout, b.stdout);
}));

test('help <verb> prints that verb\'s usage and one example; a mistyped option prints that verb\'s usage only', () => {
  const h = spawnSync('node', [KIT, 'help', 'hand'], {encoding: 'utf8'});
  assert.equal(h.status, 0);
  assert.ok(h.stdout.includes('govkit hand <name> --unit') && h.stdout.includes('example: govkit hand') && !h.stdout.includes('govkit rule'));
  const bad = spawnSync('node', [KIT, 'hand', 'p1', '--unit', 'tasks', '--nope'], {encoding: 'utf8'});
  assert.equal(bad.status, 2);
  assert.ok(bad.stderr.startsWith('unknown option --nope') && bad.stderr.includes('usage: govkit hand') && !bad.stderr.includes('govkit rule'), bad.stderr);
  assert.equal(spawnSync('node', [KIT, 'help', 'nope'], {encoding: 'utf8'}).status, 2);
});

test('follow-up add says offered; set takes several ids, or --plan, in one commit', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), mk = (summary, seenIn) => add(c, {for: 'new', summary, why: 'w', seen: 's', seenIn});
  const a = mk('first thing', 'p1'), b = mk('second thing', 'p1'), o = mk('other plan thing', 'p2');
  assert.match(spawnSync('node', [KIT, 'follow-up', 'add', '--help'], {encoding: 'utf8'}).stdout, /^usage: .*follow-up add/);
  const before = git(repo, 'rev-list', '--count', 'records').trim();
  const r = set(c, {ids: [a.id, b.id], status: 'open', owner: 'yes, both'});
  assert.deepEqual(r.ids, [a.id, b.id]);
  assert.equal(Number(git(repo, 'rev-list', '--count', 'records').trim()), Number(before) + 1, 'one commit');
  const rest = Object.fromEntries(followUpsOf(repo).map(f => [f.id, f.status]));
  assert.deepEqual([rest[a.id], rest[b.id], rest[o.id]], ['open', 'open', 'offered']);
  const p = set(c, {plan: 'p2', status: 'dropped', owner: 'no'});
  assert.deepEqual(p.ids, [o.id]);
  assert.throws(() => set(c, {ids: [a.id, 'nope'], status: 'taken', item: 'alpha'}), /no-such-follow-up|no-such-item/);
  assert.throws(() => set(c, {plan: 'p3', status: 'open', owner: 'x'}), /no-such-follow-up/);
}));

test('follow-up merge: its usage names --into, bad arity or an unknown option is a usage error, and it dispatches', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo);
  const kept = add(c, {for: 'new', summary: 'Keep this one', why: 'w', seen: 's'}).id;
  const dup = add(c, {for: 'new', summary: 'Merge that one', why: 'w', seen: 's'}).id;
  const h = spawnSync('node', [KIT, 'help', 'follow-up'], {encoding: 'utf8'});
  assert.equal(h.status, 0);
  assert.ok(h.stdout.includes('govkit follow-up merge <id>… --into <kept-id> --owner "<their words>"'), h.stdout);
  const bare = cli(repo, 'follow-up', 'merge');
  assert.equal(bare.status, 2);
  assert.ok(bare.stderr.startsWith('usage:') && bare.stderr.includes('govkit follow-up merge <id>… --into'), bare.stderr);
  assert.equal(cli(repo, 'follow-up', 'merge', dup, '--into').status, 2);
  assert.equal(cli(repo, 'follow-up', 'merge', dup, '--into', kept, '--owner', 'yes', '--nope').status, 2);
  const ok = cli(repo, 'follow-up', 'merge', dup, '--into', kept, '--owner', 'yes, keep the first');
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, new RegExp(`follow-up: ${dup} · merged · into ${kept}`));
  assert.equal(followUpsOf(repo).find(f => f.id === dup).status, 'merged');
  assert.equal(cli(repo, 'follow-up', 'list', '--status', 'merged').stdout, `- ${dup} · merged · for new capability · seen in direct work · Merge that one\n`);
  const all = cli(repo, 'follow-up', 'list', '--all');
  assert.equal(all.status, 0, all.stderr);
  assert.ok(!all.stdout.includes(` ${dup} `) && !all.stdout.includes(`- ${dup} `), 'merged stays out of --all');
}));

test('measure: one line per session from pi logs, cache writes priced, a share by role, and a missing session named', () => inRepo(repo => {
  const home = scratchHome();
  mkdirSync(join(repo, 'plans', 'pl'), {recursive: true});
  const entry = (n, kind, session, extra = '') => `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\nplan: pl\nsession: ${session}\n${extra}\nsummary: x\n\nbody\n`;
  writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), '# Plan ledger: pl\n\n---\n\n' + [entry(1, 'approval', 'aaaaaaaa-1111-2222-3333-444444444444'), entry(2, 'plan-review', 'aaaaaaaa-1111-2222-3333-444444444444'), entry(3, 'approval', 'bbbbbbbb-1111-2222-3333-444444444444')].join('\n---\n\n'));
  const dir = join(home, '.pi', 'agent', 'sessions', `--${repo.replace(/^\//, '').replace(/\//g, '-')}--`);
  mkdirSync(dir, {recursive: true});
  const log = [{type: 'session', id: 'aaaaaaaa-1111-2222-3333-444444444444', timestamp: '2026-01-01T00:00:00Z'},
    {type: 'message', timestamp: '2026-01-01T00:00:01Z', message: {role: 'user', content: 'hi'}},
    {type: 'message', timestamp: '2026-01-01T00:00:05Z', message: {role: 'user', content: 'yes, that one'}},
    {type: 'message', timestamp: '2026-01-01T00:10:00Z', message: {role: 'assistant', model: 'claude-sonnet-5-5', usage: {input: 1e6, cacheWrite: 1e6, cacheRead: 1e6, output: 1e6}}}];
  writeFileSync(join(dir, '2026-01-01T00-00-00-000Z_aaaaaaaa-1111-2222-3333-444444444444.jsonl'), log.map(x => JSON.stringify(x)).join('\n') + '\n');
  const r = measure({repo, cwd: repo, env: {HOME: home}, kitRoot}, {name: 'pl'}).output;
  // sonnet: 2 in + 2.5 cache-write + 0.1 cache-read + 10 out = 14.60 per million of each
  assert.ok(r.includes('planning') && r.includes('1 turns') && r.includes('$14.60') && r.includes('total: $14.60 in 1 session'), r);
  assert.ok(r.includes('planning 100% ($14.60)') && r.includes('· messages 1 ·') && r.includes('plan-review 1 (total) · delivery-review 0') && r.includes('Time: 10m elapsed'), r);
  assert.ok(r.includes('not found: planning session ') && r.includes('bbbbbbbb-1111-2222-3333-444444444444'), 'the session with no log is named, not left out of the total silently');
  // The completion's cost line is the same reading.
  const t = {kind: 'plan', name: 'pl', label: 'plan pl'};
  assert.equal(planCostLine({repo, cwd: repo, env: {HOME: home}, kitRoot}, t), "cost so far: about $14.60 at list prices in 1 session over 10m (0m active), from the hosts' session logs · not found: 1");
  assert.equal(planCostLine({repo, cwd: repo, env: {HOME: home}, kitRoot}, {...t, name: 'none'}), 'cost so far: not recorded');
}));

// A scratch home with fake host logs for plan `pl`, whose ledger names `sessions` and whose worktree is `tree`.
const uuid = c => `${c.repeat(8)}-1111-2222-3333-${c.repeat(12)}`;
function fakeHome(repo, sessions = []) {
  const home = scratchHome(), tree = join(repo, worktreeDir('pl'));
  const put = (path, lines) => { mkdirSync(dirname(path), {recursive: true}); writeFileSync(path, lines.map(x => JSON.stringify(x)).join('\n') + '\n'); };
  mkdirSync(join(repo, 'plans', 'pl'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), '# Plan ledger: pl\n\n---\n\n' + sessions.map((s, i) => `entry: ${i + 1}\nkind: approval\nrecord: plan-ledger\nplan: pl\nsession: ${s}\nsummary: x\n\nbody\n`).join('\n---\n\n'));
  const c = {repo, cwd: repo, env: {HOME: home}, kitRoot};
  return {tree, c,
    claude: (cwd, id, lines) => put(join(home, '.claude', 'projects', cwd.replace(/[/.]/g, '-'), `${id}.jsonl`), lines),
    agent: (cwd, id, provider, sessionId, unit) => put(join(home, '.paseo', 'agents', cwd.slice(1).replace(/\//g, '-'), `${id}.json`), [{id, provider, cwd, persistence: {sessionId}, labels: unit ? {'govkit-plan': 'pl', 'govkit-unit': unit} : {}}]),
    transcript: (id, name, lines) => put(join(home, '.gemini', 'antigravity-cli', 'brain', id, '.system_generated', 'logs', name), lines),
    read: () => JSON.parse(measure(c, {name: 'pl', json: true}).output)};
}
const turn = (id, model, usage, minute = 0) => ({type: 'assistant', timestamp: new Date(minute * 60000).toISOString(), message: {role: 'assistant', id, model, usage}});
const million = {input_tokens: 1e6, output_tokens: 1e6};

test('measure: a session in the worktree folder counts without the ledger naming it; a repeated message id counts once; a synthetic turn is skipped', () => inRepo(repo => {
  const h = fakeHome(repo);
  h.claude(h.tree, uuid('a'), [turn('m1', 'claude-sonnet-5-6', million), turn('m1', 'claude-sonnet-5-6', million), turn('m2', '<synthetic>', million)]);
  const r = h.read();
  assert.deepEqual([r.sessions.length, r.sessions[0].turns, r.sessions[0].model, r.total], [1, 1, 'claude-sonnet-5-6', 12]);
}));

test('measure: 1-hour and 5-minute cache writes are priced apart; an unpriced model is named with its tokens and the known costs are still totalled', () => inRepo(repo => {
  const h = fakeHome(repo);
  h.claude(h.tree, uuid('a'), [turn('m1', 'claude-sonnet-5-5', {cache_creation_input_tokens: 2e6, cache_creation: {ephemeral_5m_input_tokens: 1e6, ephemeral_1h_input_tokens: 1e6}}), turn('m2', 'mystery-1', million)]);
  const r = h.read();
  assert.equal(r.total, 6.5);
  assert.equal(r.unpriced['mystery-1'].input, 1e6);
  assert.match(measure(h.c, {name: 'pl'}).output, /total: \$6\.50.*\nnot priced: mystery-1: in 1,000,000 /);
  assert.match(planCostLine(h.c, {name: 'pl'}), /about \$6\.50 at list prices \(not counting mystery-1: no price\)/);
}));

test('measure: Paseo gives a session its role and resolves the ledger id; an outside session is shared when the change has its own planner; an unread provider is named', () => inRepo(repo => {
  const h = fakeHome(repo, [uuid('1'), uuid('2')]);
  h.agent(h.tree, uuid('1'), 'claude', uuid('a'), 'planning');
  h.agent(h.tree, uuid('3'), 'codex', uuid('c'), 'delivery-review');
  h.claude(h.tree, uuid('a'), [turn('m1', 'claude-sonnet-5-5', million)]);
  h.claude(repo, uuid('2'), [turn('m2', 'claude-sonnet-5-5', million)]);
  const r = h.read();
  assert.deepEqual(r.sessions.map(s => [s.id, s.role]), [[uuid('a'), 'planning']]);
  assert.deepEqual(r.shared, [uuid('2')]);
  assert.deepEqual(r.missing, [`codex session ${uuid('c')} (delivery-review): provider not read`]);
  assert.match(measure(h.c, {name: 'pl'}).output, /shared, not counted: 22222222/);
}));

test('measure: with no planning session of its own, the change counts the outside session its ledger names', () => inRepo(repo => {
  const h = fakeHome(repo, [uuid('2')]);
  h.claude(repo, uuid('2'), [turn('m1', 'claude-sonnet-5-5', million)]);
  const r = h.read();
  assert.deepEqual([r.sessions.map(s => s.role), r.shared, r.missing], [['planning'], [], []]);
}));

test('measure: in another folder a log is read when its first message, past one 64 KB piece, names a worker of the ledger', () => inRepo(repo => {
  const h = fakeHome(repo), hand = 'tasks-20260101000000';
  writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), `# Plan ledger: pl\n\n---\n\nentry: 1\nkind: evidence\nrecord: plan-ledger\nplan: pl\nworker: ${hand}\nsummary: x\n\nbody\n`);
  h.claude(repo, uuid('b'), [user(`${'é'.repeat(70000)} .govkit/hand/${hand}/packet.md`), turn('m1', 'claude-sonnet-5-5', million)]);
  h.claude(repo, uuid('c'), [user('another change'), turn('m2', 'claude-sonnet-5-5', million)]);
  const r = h.read();
  assert.deepEqual([r.sessions.map(s => [s.id, s.role]), r.missing], [[[uuid('b'), 'tasks']], []]);
}));

test('measure: one log named by two hands counts once, and neither hand is reported missing', () => inRepo(repo => {
  const h = fakeHome(repo), [first, second] = ['tasks-20260101000000', 'tasks-20260102000000'];
  const worked = (n, hand) => `entry: ${n}\nkind: evidence\nrecord: plan-ledger\nplan: pl\nworker: ${hand}\nsummary: x\n\nbody\n`;
  writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), `# Plan ledger: pl\n\n---\n\n${worked(1, first)}\n---\n\n${worked(2, second)}`);
  h.claude(h.tree, uuid('b'), [user(`.govkit/hand/${first}/packet.md`), turn('m1', 'claude-sonnet-5-5', million), user(`go on: .govkit/hand/${second}/packet.md`), turn('m2', 'claude-sonnet-5-5', million, 1)]);
  const r = h.read();
  assert.deepEqual([r.sessions.map(s => [s.id, s.role, s.turns]), r.missing], [[[uuid('b'), 'tasks', 2]], []]);
}));

test('measure: an Antigravity session is read from its transcript, priced without the effort ending and counted once; a missing transcript is named', () => inRepo(repo => {
  const h = fakeHome(repo), linked = id => `plugin:${JSON.stringify({version: 1, data: {sessionId: id}})}`;
  h.agent(h.tree, uuid('1'), 'antigravity', linked(uuid('e')), 'plan-review');
  h.agent(h.tree, uuid('2'), 'antigravity', linked(uuid('f')), 'delivery-review');
  const response = {type: 'PLANNER_RESPONSE', step_index: 1, created_at: '2026-01-01T00:00:01Z', model: 'gemini-4-neon-medium', cache_read_tokens: 1e6, ...million};
  for (const name of ['transcript.jsonl', 'transcript_full.jsonl']) h.transcript(uuid('e'), name, [response, response]);
  const r = h.read();
  assert.deepEqual(r.sessions.map(s => [s.role, s.turns, s.cost.toFixed(2)]), [['reviews', 1, '18.15']]);
  assert.deepEqual(r.missing, [`antigravity session ${uuid('f')} (delivery-review): no log or usage found`]);
}));

// A tool call and its result as Claude logs them; `said` is one assistant text, `user` one message.
const tool = (id, command, minute) => ({type: 'assistant', timestamp: new Date(minute * 60000).toISOString(), message: {role: 'assistant', id: `m${id}`, model: 'claude-sonnet-5-5', usage: million, content: [{type: 'tool_use', id, name: 'Bash', input: {command}}]}});
const result = (id, content, is_error = false) => ({type: 'user', message: {role: 'user', content: [{type: 'tool_result', tool_use_id: id, content, is_error}]}});
const said = (id, text) => ({type: 'assistant', message: {role: 'assistant', id, model: 'claude-sonnet-5-5', usage: million, content: [{type: 'text', text}]}});
const user = (content, more = {}) => ({type: 'user', message: {role: 'user', content}, ...more});
// The line `govkit advance` prints for a step, from the kit's own decision.
const advanced = step => decideOpen({kind: 'plan', name: 'pl', label: 'plan pl'}, step, {verdict: {allLowUnprotected: true, ratings: {}, milestones: {}, execution: {}}, bad: [], plan: {barePlanHeading: true}, out: [], pending: []}, {}).result.output;

test('measure: kit commands and tool calls fall in their phase; refusals are counted by code, not owner-action; a repeated tool id counts once', () => inRepo(repo => {
  const h = fakeHome(repo), refusal = (code, cls) => refuse(code, cls, 'no.').message;
  h.agent(h.tree, uuid('1'), 'claude', uuid('a'), 'planning');
  h.claude(h.tree, uuid('a'), [
    tool('t1', 'bin/govkit next pl; bin/govkit advance pl', 1), result('t1', `${refusal('plan-invalid', 'stop')}\nExit code 0 from a later command`),
    tool('t2', 'node govkit/bin/govkit.mjs advance pl', 2), result('t2', advanced('plan')),
    tool('t3', 'false', 3), result('t3', 'boom', true), tool('t3', 'false', 3),
    tool('t4', 'bin/govkit advance pl', 4), result('t4', advanced('execute')),
    tool('t5', 'bin/govkit advance pl', 5), result('t5', `${refusal('owner-action', 'owner-action')}\n${refusal('plan-invalid', 'stop')}`, true),
    tool('t6', 'cat notes', 6), result('t6', refusal('not-a-kit', 'stop')),
    // A compacted session logs earlier results again with their text blanked.
    ...['t1', 't2', 't4'].map(id => result(id, '[Result not shown]'))]);
  const {effort} = h.read();
  assert.deepEqual(effort.commands, {planning: 3, build: 1, review: 1});
  assert.deepEqual(effort.toolCalls, {planning: 2, build: 2, review: 2});
  assert.deepEqual([effort.failures, effort.refusals], [1, {'plan-invalid': 2}]);
}));

test('measure: agent and system messages are not the owner\'s, words shown are each turn\'s last text, no text is printed, and a planner on another host is named', () => inRepo(repo => {
  const h = fakeHome(repo);
  h.agent(h.tree, uuid('1'), 'claude', uuid('a'), 'planning');
  h.agent(h.tree, uuid('2'), 'codex', uuid('c'), 'planning');
  h.claude(h.tree, uuid('a'), [user('secret request'), said('m1', 'secret draft words'), said('m2', 'two words'),
    user('<paseo-message>done</paseo-message>'), said('m3', 'one'), user('<task-notification>x</task-notification>'), user('skill text', {isMeta: true}),
    user('secret yes'), said('m4', 'three more words')]);
  const r = h.read(), text = measure(h.c, {name: 'pl'}).output;
  assert.deepEqual([r.ownerMessages, r.effort.wordsShown], [1, 6]);
  assert.deepEqual(r.effortNotCounted, [`codex planner ${uuid('c').slice(0, 8)}`]);
  assert.ok(text.includes('words shown up to 6') && text.includes('not counted: codex planner'), text);
  assert.ok(!/secret|draft words/.test(text + JSON.stringify(r)));
}));

test('idle next and the intent-stage start planning add one strategy suggested line, pointing to govkit rule follow-ups, when the oldest open follow-up is over 30 days old; not when the queue is fresh', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), id = add(c, {for: 'new', summary: 'Fresh one', why: 'w', seen: 's'}).id;
  assert.ok(!next(c).output.includes('strategy suggested'), 'a fresh queue is quiet');
  const path = 'follow-ups/aged-one-20000101.md', text = readRecord(repo, `follow-ups/${id}.md`);
  commitRecords({repo, files: [{path, content: text.replace(/^- date: .*$/m, '- date: 2000-01-01')}], message: 'an old one'});
  const out = next(c).output.split('\n');
  assert.equal(out.filter(l => l.startsWith('strategy suggested:')).length, 1);
  assert.match(out.find(l => l.startsWith('strategy suggested:')), /govkit rule follow-ups/);
  assert.ok(out.findIndex(l => l.startsWith('strategy suggested:')) < out.findIndex(l => l.startsWith('next: planning')), 'it comes before the next: line');
  const begun = start(c, {action: 'planning', name: 'fresh-one'}).output.split('\n');
  assert.equal(begun.filter(l => l.startsWith('strategy suggested:')).length, 1, 'the intent-stage start planning shows it too');
  assert.ok(begun.findIndex(l => l.startsWith('strategy suggested:')) < begun.findIndex(l => l.startsWith('Next:')), 'it comes before Next:');
}));

test('the cleanup offer: absent without the setting, at either figure, restarted by a simplify change, blind to plan records and kit files', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), offer = () => next(c).output.split('\n').find(l => l.startsWith('cleanup suggested:')) ?? '';
  const commit = (files, message = 'work') => {
    for (const [path, content] of Object.entries(files)) { mkdirSync(dirname(join(repo, path)), {recursive: true}); writeFileSync(join(repo, path), content); git(repo, 'add', path); }
    git(repo, 'commit', '-q', '--allow-empty', '-m', message);
  };
  const accept = (kind = '') => commit({}, `completion: accepted\n\nGovkit-Route: accepted\n${kind}`);
  accept(); accept();
  assert.equal(offer(), '', 'no setting, no offer');
  commit({'govkit.yaml': 'cleanup:\n  changes: 2\n  growth: 50\n', 'govkit/install.json': '{"files": {"govkit/kit.mjs": "h"}}'});
  accept();
  commit({'plans/p/notes.mjs': 'x\n'.repeat(80), 'govkit/kit.mjs': 'x\n'.repeat(90), 'guide.md': 'x\n'.repeat(80)});
  assert.equal(offer(), '', 'counted from the setting; plan records, other text and kit files are not growth');
  accept();
  assert.match(offer(), /^cleanup suggested: 2 accepted changes since the last cleanup/);
  accept('Govkit-Kind: simplify\n');
  assert.equal(offer(), '', 'a simplify change restarts the count');
  commit({'big.mjs': 'x\n'.repeat(60)});
  assert.match(offer(), /0 accepted changes and 60 net new lines of code and tests .* likely targets big\.mjs/);
  assert.ok(start(c, {action: 'planning', name: 'fresh-one'}).output.includes('cleanup suggested:'), 'the intent-stage start planning shows it too');
}));

// An accepted change as the default branch records it: a completion commit changing `files` (path: line count), a ledger holding the recorded lines and, unless `plan` is null, its plan.
const PLAN = '# Intent\nStatus: wanted\n\n## Ratings & models\nRisk: middle: a.\nOpenness: low: b.\nReach: high: c.\n\n# Plan\n\n## Tasks\n\n### 1. One\n\n### 2. Two\n';
const prEntry = (n, {level, body = 'body'} = {}) => `entry: ${n}\nkind: plan-review\nrecord: plan-ledger\nplan: pl\n${level ? `level: ${level}\n` : ''}summary: x\n\n${body}\n`;
const CORR_BODY = '## What was corrected\n- fixed\n\n## Checked against\n- plan\n\n## Findings\nnone';
function acceptChange(repo, name, {elapsed = '10m', archived = false, gap = '', files = {}, plan = PLAN, reviews = 'plan-review 1 · delivery-review 1', extraEntries = []} = {}) {
  const done = `entry: ${extraEntries.length + 1}\nkind: completion\nrecord: plan-ledger\nplan: ${name}\nsummary: x\n\n## Integrated\n\n- Cost: about $2.50 at list prices in 1 session${gap}\n- Time: ${elapsed} elapsed, 5m active\n- Owner: stops 1 · messages 0\n- Review rounds: ${reviews}\n`;
  const ledger = `# Plan ledger: ${name}\n\n---\n\n${[...extraEntries, done].join('\n---\n\n')}`;
  const records = [{path: `plans/${name}/ledger.md`, content: ledger}, ...plan === null ? [] : [{path: `plans/${name}/change.md`, content: plan}]];
  const put = ({path, content}) => { mkdirSync(dirname(join(repo, path)), {recursive: true}); writeFileSync(join(repo, path), content); git(repo, 'add', path); };
  if (archived) commitRecords({repo, files: records, message: `archive: plan ${name}`});
  else records.forEach(put);
  for (const [path, lines] of Object.entries(files)) put({path, content: 'x\n'.repeat(lines)});
  git(repo, 'commit', '-q', '--allow-empty', '-m', `completion: accepted (plan ${name})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan ${name}`);
}
const recent = (repo, count) => measure({...ctx(repo), env: {HOME: repo}}, {recent: count}).output.split('\n');

test('measure splits plan-review entries by level and historical 3-heading correction form, falling back to (total) when level is missing', () => inRepo(repo => {
  const home = scratchHome(), c = {repo, cwd: repo, env: {HOME: home}, kitRoot};
  const run = entries => {
    mkdirSync(join(repo, 'plans', 'pl'), {recursive: true});
    writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), '# Plan ledger: pl\n\n---\n\n' + entries.join('\n---\n\n'));
    return {text: measure(c, {name: 'pl'}).output, json: JSON.parse(measure(c, {name: 'pl', json: true}).output)};
  };
  const explicit = run([prEntry(1, {level: 'review'}), prEntry(2, {level: 'challenge'}), prEntry(3, {level: 'check'})]);
  assert.match(explicit.text, /- Review rounds: plan-review 2 · plan-check 1 · delivery-review 0$/m);
  assert.deepEqual([explicit.json.planReviews, explicit.json.planChecks, explicit.json.reviewEntries], [2, 1, 3]);
  const hist = run([prEntry(1, {level: 'review'}), prEntry(2, {level: 'review', body: CORR_BODY}), prEntry(3, {level: 'challenge', body: CORR_BODY})]);
  assert.match(hist.text, /- Review rounds: plan-review 1 · plan-check 2 · delivery-review 0$/m);
  assert.deepEqual([hist.json.planReviews, hist.json.planChecks], [1, 2]);
  const missing = run([prEntry(1, {level: 'review'}), prEntry(2)]);
  assert.match(missing.text, /- Review rounds: plan-review 2 \(total\) · delivery-review 0$/m);
  assert.deepEqual([missing.json.planReviews, missing.json.planChecks], [2, null]);
}));

test('the recent list shows each change\'s lines changed outside plans/, its tasks and ratings, and active minutes per 100 lines; an unreadable plan gives scope unknown', () => inRepo(repo => {
  seed(repo);
  acceptChange(repo, 'one', {files: {'a.txt': 30}, gap: ' · not found: worker h1'});
  acceptChange(repo, 'two', {plan: null, files: {'b.txt': 1}});
  acceptChange(repo, 'three', {elapsed: '1h10m', files: {'a.txt': 10, 'c.txt': 5}});
  const out = recent(repo, 3);
  assert.equal(out[0], 'three: cost $2.50 · elapsed 70m · active 5m · stops 1 · plan-review 1 (total) · delivery-review 1 · scope: 2 files, 25 lines, 2 tasks, risk middle, openness low, reach high · 20 active minutes per 100 lines');
  assert.ok(out[1].endsWith('· scope unknown · active minutes per 100 lines unknown'), out[1]);
  assert.ok(out[2].startsWith('one: cost $2.50 (incomplete) · '), out[2]);
  assert.ok(out[2].includes('scope: 1 file, 30 lines') && out[2].endsWith('17 active minutes per 100 lines'), out[2]);
  assert.match(out.join('\n'), /direct override leaves no ledger, so it is not listed/);
}));

test('the recent list splits matching legacy totals using ledger entries while preserving recorded cost/time, and leaves unsplit legacy records as (total)', () => inRepo(repo => {
  seed(repo);
  acceptChange(repo, 'split-new', {reviews: 'plan-review 2 · plan-check 1 · delivery-review 1'});
  acceptChange(repo, 'legacy-matched', {elapsed: '12m', reviews: 'plan-review 3 · delivery-review 1', extraEntries: [prEntry(1, {level: 'review'}), prEntry(2, {level: 'challenge', body: CORR_BODY}), prEntry(3, {level: 'check'})]});
  acceptChange(repo, 'legacy-missing', {reviews: 'plan-review 2 · delivery-review 1', extraEntries: [prEntry(1, {level: 'review'}), prEntry(2)]});
  const out = recent(repo, 3);
  assert.match(out[0], /^legacy-missing: cost \$2\.50 · elapsed 10m · active 5m · stops 1 · plan-review 2 \(total\) · delivery-review 1 /);
  assert.match(out[1], /^legacy-matched: cost \$2\.50 · elapsed 12m · active 5m · stops 1 · plan-review 1 · plan-check 2 · delivery-review 1 /);
  assert.match(out[2], /^split-new: cost \$2\.50 · elapsed 10m · active 5m · stops 1 · plan-review 2 · plan-check 1 · delivery-review 1 /);
}));

test('with accepted plans archived, measure and the recent list read the ledger and the plan from the records branch', () => inRepo(repo => {
  seed(repo);
  acceptChange(repo, 'one', {archived: true}); acceptChange(repo, 'two', {archived: true, files: {'a.txt': 10}});
  assert.ok(measure({...ctx(repo), env: {HOME: repo}}, {name: 'one'}).output.includes('Review rounds: plan-review 0'));
  const out = recent(repo, 1);
  assert.ok(out[0].startsWith('two: cost $2.50') && out[0].includes('10 lines, 2 tasks') && !out.join('\n').includes('one:'), out.join('\n'));
}));

test('V11: one yes at acceptance opens the offered follow-ups and leaves a dropped one dropped', () => inRepo(repo => {
  const wt = delivered(repo), c = ctx(repo), offer = summary => add(c, {for: 'new', summary, why: 'w', seen: 's', seenIn: 'p1'}).id;
  const kept = offer('Keep me'), dropped = offer('Drop me');
  set(c, {ids: [dropped], status: 'dropped', owner: 'no thanks'});
  assert.match(advance(ctx(wt), 'p1', {check: true}).output, new RegExp(kept));
  assert.equal(advance(ctx(wt), 'p1', {owner: 'yes'}).transition, 'accepted');
  const status = Object.fromEntries(followUpsOf(repo).map(f => [f.id, f.status]));
  assert.deepEqual([status[kept], status[dropped]], ['open', 'dropped']);
}));

test('V11: a merge nobody was asked about leaves the follow-up offered and says how to keep or drop it', () => inRepo(repo => {
  const low = PLAN_OF().replace('Openness: middle: the owner is asked first', 'Openness: low: a fixture').replace(/\n### Capability deltas[\s\S]*?(?=\n# Plan)/, '').replace(/\n## Capability deltas[\s\S]*?(?=\n# Plan)/, '');
  const wt = checkedAndReviewed(repo, {plan: low}), id = add(ctx(repo), {for: 'new', summary: 'Keep me', why: 'w', seen: 's', seenIn: 'p1'}).id;
  const r = advance(ctx(wt), 'p1');
  assert.equal(r.transition, 'accepted', r.output);
  assert.match(r.output, new RegExp(`govkit follow-up set ${id} open --owner`));
  assert.match(r.output, new RegExp(`govkit follow-up set ${id} dropped --owner`));
  assert.equal(followUpsOf(repo).find(f => f.id === id).status, 'offered');
}));

test('V5: the recent list shows blocker counts, descending reason order, cut lines, and unreadable or missing ledgers', () => inRepo(repo => {
  seed(repo);
  const putCommit = (name, files = {}) => {
    for (const [path, content] of Object.entries(files)) { mkdirSync(dirname(join(repo, path)), {recursive: true}); writeFileSync(join(repo, path), content); git(repo, 'add', path); }
    git(repo, 'commit', '-q', '--allow-empty', '-m', `completion: accepted (plan ${name})\n\nGovkit-Action: completion\nGovkit-Route: accepted\nGovkit-Target: plan ${name}`);
  };
  // Clean change first: both counts are 0 without brackets.
  acceptChange(repo, 'clean');
  const zero = recent(repo, 1);
  assert.ok(zero.includes('Blocking findings of plan reviews: 0'), zero.join('\n'));
  assert.ok(zero.includes('Blocking findings of delivery reviews: 0'), zero.join('\n'));

  // Older change with findings, a newer change with findings, a corrupt ledger, and a missing ledger.
  const long = 'design: ' + 'x'.repeat(130);
  acceptChange(repo, 'older', {extraEntries: [
    prEntry(1, {level: 'review', body: `## Findings\n- [open] design: first\n- [open] requirement: req\n- [note] skip\n`}),
  ]});
  acceptChange(repo, 'newer', {extraEntries: [
    prEntry(1, {level: 'review', body: `## Findings\n- [open] ${long}\n`}),
    `entry: 2\nkind: delivery-review\nrecord: plan-ledger\nplan: newer\nsummary: x\n\n## Findings\n- [open] result: bad output\n- [open] proof: missing proof\n- [open] result: second bad output\n`,
  ]});
  putCommit('corrupt', {'plans/corrupt/ledger.md': '---\n\nnot a ledger'});
  putCommit('no-ledger');

  const out = recent(repo, 5);
  const planIdx = out.indexOf('Blocking findings of plan reviews: 3 (design 2, requirement 1)');
  assert.ok(planIdx > 0, out.join('\n'));
  assert.ok(out[planIdx + 1].startsWith('- newer 1.1 design: ') && out[planIdx + 1].endsWith('…') && out[planIdx + 1].length === 110, out[planIdx + 1]);
  assert.equal(out[planIdx + 2], '- older 1.1 design: first');
  assert.equal(out[planIdx + 3], '- older 1.2 requirement: req');
  const delIdx = out.indexOf('Blocking findings of delivery reviews: 3 (result 2, proof 1)');
  assert.ok(delIdx === planIdx + 4, out.join('\n'));
  assert.equal(out[delIdx + 1], '- newer 2.1 result: bad output');
  assert.equal(out[delIdx + 2], '- newer 2.2 proof: missing proof');
  assert.equal(out[delIdx + 3], '- newer 2.3 result: second bad output');
  assert.ok(out.includes('Not read, no ledger: no-ledger, corrupt'), out.join('\n'));
  assert.ok(out.indexOf('Not read, no ledger: no-ledger, corrupt') < out.indexOf('A direct override leaves no ledger, so it is not listed here.'), out.join('\n'));
}));

test('finding settle passes over notes without refusal and exits 0', () => inRepo(repo => {
  const wt = openAndPlan(repo);
  const lpath = join(wt, 'plans', 'p1', 'ledger.md');
  const prev = readFileSync(lpath, 'utf8');
  const entry = [
    'entry: 99', 'kind: plan-review', 'record: plan-ledger', 'plan: p1', 'action: plan-review',
    'route: passed', 'date: 2026-12-28', 'session: s1', 'base: abc1234', 'summary: review with note',
    '', '## Findings', '- [note] minor wording note',
  ].join('\n');
  writeFileSync(lpath, `${prev.trimEnd()}\n\n---\n\n${entry}\n`);
  const r = cli(wt, 'finding', 'settle', 'p1', '99.1', 'dropped', '--touches', 'meaning', '--why', 'already a note');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /skipped: 99\.1 is already note/);
  assert.match(r.stdout, /Nothing was changed\./);
}));

test('next and advance deduplicate repeated non-ask output in the same session while always printing owner asks whole', () => inRepo(repo => {
  seed(repo);
  const c = {...ctx(repo), env: {...NOLAUNCH, GOVKIT_SESSION: 'dedup-sess'}};
  const first = next(c).output;
  const second = next(c).output;
  assert.match(second, /^unchanged since last next in this session \(.*; full output: (.+)\)\n$/);
  const saved = /full output: (.+)\)/.exec(second)[1];
  assert.equal(readFileSync(join(repo, saved), 'utf8'), first);

  const wt = delivered(repo);
  const wc = {...ctx(wt), env: {...NOLAUNCH, GOVKIT_SESSION: 'dedup-sess'}};
  const ask1 = advance(wc, 'p1', {check: true}).output;
  const ask2 = advance(wc, 'p1', {check: true}).output;
  assert.equal(ask2, ask1, 'owner ask is always printed whole');
  assert.doesNotMatch(ask2, /^unchanged since last /);

  // Non-ask advance --check repeat is deduplicated and saves the full output.
  inRepo(repo2 => {
    const wt2 = openAndPlan(repo2), pfile = join(wt2, 'plans', 'p1', 'change.md');
    writeFileSync(pfile, readFileSync(pfile, 'utf8').replace('Where: here', 'Where: a worker'));
    const wc2 = {...ctx(wt2), env: {...NOLAUNCH, GOVKIT_SESSION: 'dedup-sess'}};
    const adv1 = advance(wc2, 'p1', {check: true}).output;
    const adv2 = advance(wc2, 'p1', {check: true}).output;
    assert.match(adv2, /^unchanged since last advance p1 --check in this session \(.*; full output: (.+)\)\n$/);
    const savedAdv = /full output: (.+)\)/.exec(adv2)[1];
    assert.equal(readFileSync(join(wt2, savedAdv), 'utf8'), adv1);
  });
}));

test('V7: measure matches finished review hands 1-to-1 by kind and SHA prefix, counts failed and unfiled hands, excludes running hands, and omits (+N unfiled) when zero', () => inRepo(repo => {
  const home = scratchHome(), c = {repo, cwd: repo, env: {HOME: home}, kitRoot};
  const putHand = (id, h) => {
    const dir = join(repo, '.govkit', 'hand', id);
    mkdirSync(dir, {recursive: true});
    writeFileSync(join(dir, 'hand.json'), JSON.stringify({id, plan: 'pl', ...h}, null, 2) + '\n');
  };
  const reviewEntry = (n, kind, base, extra = '') =>
    `entry: ${n}\nkind: ${kind}\nrecord: plan-ledger\nplan: pl\nreviewer: independent · test-model\nbase: ${base}\n${extra}summary: x\n\nbody\n`;
  mkdirSync(join(repo, 'plans', 'pl'), {recursive: true});
  writeFileSync(join(repo, 'plans', 'pl', 'ledger.md'), '# Plan ledger: pl\n\n---\n\n' + [
    reviewEntry(1, 'plan-review', 'aaa1111', 'level: review\n'),
    reviewEntry(2, 'delivery-review', 'bbb2222'),
  ].join('\n---\n\n'));

  // Matching finished hands (no worker: line in ledger) + a running hand.
  putHand('plan-review-20260101000001', {unit: 'plan-review', state: 'returned', taken: true, head: 'aaa111122223333'});
  putHand('delivery-review-20260101000002', {unit: 'delivery-review', state: 'returned', taken: true, head: 'bbb222233334444'});
  putHand('plan-review-20260101000003', {unit: 'plan-review', state: 'running', head: 'ddd444455556666'});

  const cleanText = measure(c, {name: 'pl'}).output;
  const cleanJson = JSON.parse(measure(c, {name: 'pl', json: true}).output);
  assert.match(cleanText, /- Review rounds: plan-review 1 · plan-check 0 · delivery-review 1$/m);
  assert.doesNotMatch(cleanText, /unfiled/);
  assert.deepEqual(cleanJson.unfiledReviews, {planReview: 0, deliveryReview: 0});
  assert.deepEqual([cleanJson.planReviews, cleanJson.planChecks, cleanJson.reviewEntries], [1, 0, 2]);

  // Add a failed delivery-review hand (same SHA as filed entry, testing 1-to-1 matching) and a returned-but-unfiled plan-review hand.
  putHand('delivery-review-20260101000004', {unit: 'delivery-review', state: 'failed', head: 'bbb222233334444'});
  putHand('plan-review-20260101000005', {unit: 'plan-review', state: 'returned', taken: true, head: 'ccc333344445555'});

  const dirtyText = measure(c, {name: 'pl'}).output;
  const dirtyJson = JSON.parse(measure(c, {name: 'pl', json: true}).output);
  assert.match(dirtyText, /- Review rounds: plan-review 1 · plan-check 0 \(\+1 unfiled\) · delivery-review 1 \(\+1 unfiled\)$/m);
  assert.deepEqual(dirtyJson.unfiledReviews, {planReview: 1, deliveryReview: 1});
  assert.deepEqual([dirtyJson.planReviews, dirtyJson.planChecks, dirtyJson.reviewEntries], [1, 0, 2]);
}));
