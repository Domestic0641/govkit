// The commands that save hand work: a plan name from the top folder, `help <verb>`, `follow-up set` for several ids and for a plan,
// and `measure` read from fake pi session logs in a scratch home folder.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync, chmodSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {add, set, followUpsOf} from '../../govkit/bin/lib/follow-up.mjs';
import {planCheckout} from '../../govkit/bin/lib/target.mjs';
import {measure} from '../../govkit/bin/lib/measure.mjs';
import {inRepo, seed, approveIntent, ctx, KIT, NOLAUNCH, kitRoot, git} from './fixtures.mjs';
import {openAndPlan} from './flow.mjs';

const cli = (cwd, ...args) => spawnSync('node', [KIT, ...args], {cwd, env: {...NOLAUNCH, GOVKIT_SESSION: 's1'}, encoding: 'utf8'});

test('a plan name works from the top folder and from the worktree; a repeated call names a path that works from where it was run', () => inRepo(repo => {
  seed(repo); approveIntent(repo, {name: 'p0', items: {alpha: {}}});
  const wt = openAndPlan(repo);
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

test('name names the calling session main · <keyword>; a host that cannot name sessions says so and names nothing', () => inRepo(repo => {
  const cliHost = spawnSync('node', [KIT, 'name', 'review'], {cwd: repo, env: {...NOLAUNCH, GOVKIT_LAUNCHER: 'cli'}, encoding: 'utf8'});
  assert.equal(cliHost.status, 0, cliHost.stderr);
  assert.ok(cliHost.stdout.includes('cannot name sessions') && cliHost.stdout.includes('main · review'), cliHost.stdout);
  const dir = mkdtempSync(join(tmpdir(), 'kit-name-paseo-'));
  const fake = join(dir, 'paseo');
  writeFileSync(fake, '#!/bin/sh\nexit 0\n'); chmodSync(fake, 0o755);
  const paseo = {...NOLAUNCH, GOVKIT_LAUNCHER: 'paseo', GOVKIT_PASEO_CLI: fake};
  const inside = spawnSync('node', [KIT, 'name', 'review'], {cwd: repo, env: {...paseo, PASEO_AGENT_ID: 'ag1'}, encoding: 'utf8'});
  assert.equal(inside.status, 0, inside.stderr);
  assert.equal(inside.stdout, 'session: renamed to main · review\n');
  const outside = spawnSync('node', [KIT, 'name', 'review'], {cwd: repo, env: paseo, encoding: 'utf8'});
  assert.ok(outside.stdout.includes('not run inside a session') && outside.stdout.includes('main · review'), outside.stdout);
  assert.equal(spawnSync('node', [KIT, 'name'], {cwd: repo, encoding: 'utf8'}).status, 2);
  assert.ok(spawnSync('node', [KIT, 'help', 'name'], {encoding: 'utf8'}).stdout.includes('govkit name <keyword>'));
  rmSync(dir, {recursive: true, force: true});
}));

test('follow-up add says offered; set takes several ids, or --plan, in one commit', () => inRepo(repo => {
  seed(repo);
  const c = ctx(repo), mk = (summary, seenIn) => add(c, {for: 'new', summary, why: 'w', seen: 's', seenIn});
  const a = mk('first thing', 'p1'), b = mk('second thing', 'p1'), o = mk('other plan thing', 'p2');
  assert.ok(a.output.includes('It is offered: the owner is asked about it at the acceptance of plan p1.'));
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
}));

test('measure: one line per session from pi logs, cache writes priced, a share by role, and a missing session named', () => inRepo(repo => {
  const home = mkdtempSync(join(tmpdir(), 'kit-measure-home-'));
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
  assert.ok(r.includes('planning 100% ($14.60)') && r.includes('owner messages after the request: 1 · review entries: 1') && r.includes('elapsed: 10m'), r);
  assert.ok(r.includes('NOT FOUND') && r.includes('bbbbbbbb-1111-2222-3333-444444444444'), 'the session with no log is named, not left out of the total silently');
}));
