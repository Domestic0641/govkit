// usage.mjs, and the usage trailers the routes write (docs/completion.md, "Cost"). A fake `paseo` in the OS temp folder; the
// real `paseo` and `pi` are never called.
import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, realpathSync, chmodSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {usageLine, parseUsage, costOf, costLine, usageOfTarget, loadPrices} from '../../govkit/bin/lib/usage.mjs';
import {start, open} from '../../govkit/bin/lib/action.mjs';
import {hand, handWait} from '../../govkit/bin/lib/hand.mjs';
import {rateStartingItems, intentDir, fill, seed, itemBody, writeItem, checked, route} from './fixtures.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {SEP, newEntry} from '../../govkit/bin/lib/records.mjs';

const kitRoot = join(import.meta.dirname, '..', '..', 'govkit');
const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe']});
const made = [];
after(() => { for (const d of made) rmSync(d, {recursive: true, force: true}); });
const tmp = prefix => { const d = realpathSync(mkdtempSync(join(tmpdir(), prefix))); made.push(d); return d; };
const PRICES = {models: {a: {input: 2, output: 10, 'cache-read': 0.5, 'cache-write': 3}, b: {input: 1, output: 4, 'cache-read': 0.1, 'cache-write': 1}}, date: '2026-11-30', source: 's'};

test('usageLine and parseUsage round trip; a malformed line is null', () => {
  const u = {model: 'claude-bridge/claude-opus-5-5', input: 120, output: 30, cached: 4000};
  assert.equal(usageLine(u), 'model=claude-bridge/claude-opus-5-5;in=120;out=30;cached=4000');
  assert.deepEqual(parseUsage(usageLine(u)), u);
  assert.equal(parseUsage('model=x;in=1;out=2'), null);
  assert.equal(parseUsage(null), null);
});

test('costOf: two models, cached tokens at the cache-read price, a model with no price, the last path segment', () => {
  const c = costOf([{model: 'p/a', input: 1e6, output: 1e6, cached: 2e6}, {model: 'b', input: 1e6, output: 0, cached: 1e6}, {model: 'p/zzz', input: 5, output: 5, cached: 5}], PRICES);
  assert.equal(Math.round(c.usd * 1000) / 1000, 2 + 10 + 1 + 1 + 0.1);
  assert.deepEqual(c.tokens, {input: 2e6 + 5, output: 1e6 + 5, cached: 3e6 + 5});
  assert.deepEqual(c.unpriced, ['p/zzz']);
  assert.equal(costOf([{model: 'zzz', input: 1, output: 1, cached: 0}], PRICES).usd, null);
  assert.ok(loadPrices(kitRoot).models['claude-opus-5-5'].input > 0);
});

test('costLine: each clause, and no usage', () => {
  const c = costOf([{model: 'a', input: 1000, output: 200, cached: 3000}, {model: 'q', input: 1, output: 0, cached: 0}], PRICES);
  assert.equal(costLine(c, PRICES, {today: '2027-02-15'}),
    'cost so far: about $0.01 at list prices (1,001 tokens in, 200 out, 3,000 cached; cache-write tokens are not reported by the launcher and are not counted) · no price for q · the price table is dated 2026-11-30, older than 60 days');
  assert.equal(costLine(costOf([{model: 'a', input: 1e6, output: 0, cached: 0}], PRICES), PRICES, {today: '2026-12-04'}), 'cost so far: about $2.00 at list prices (1,000,000 tokens in, 0 out, 0 cached; cache-write tokens are not reported by the launcher and are not counted)');
  assert.equal(costLine(costOf([], PRICES), PRICES, {today: '2026-12-04'}), 'cost so far: not recorded');
});

test('usageOfTarget: two refs sharing a commit count it once; other targets are left out', () => {
  const repo = tmp('kit-usage-test-');
  git(repo, 'init', '-q', '-b', 'main'); git(repo, 'config', 'user.name', 'T'); git(repo, 'config', 'user.email', 't@example.com');
  const c = (msg) => git(repo, 'commit', '-q', '--allow-empty', '-m', msg);
  c('shared\n\nGovkit-Target: plan p1\nGovkit-Usage: model=a;in=10;out=1;cached=0');
  git(repo, 'branch', 'other');
  c('main only\n\nGovkit-Target: plan p1\nGovkit-Usage: model=a;in=20;out=2;cached=0\nGovkit-Worker-Usage: model=b;in=5;out=5;cached=5');
  c('elsewhere\n\nGovkit-Target: plan p2\nGovkit-Usage: model=a;in=999;out=9;cached=0');
  git(repo, 'checkout', '-q', 'other');
  c('other only\n\nGovkit-Target: plan p1\nGovkit-Usage: model=a;in=40;out=4;cached=0');
  const u = usageOfTarget(repo, ['main', 'other', 'no-such-ref'], 'plan p1');
  assert.equal(u.length, 4);
  assert.equal(u.reduce((s, x) => s + x.input, 0), 10 + 20 + 5 + 40);
});

// ---- the trailers, with a fake paseo
const FAKE = `#!${process.execPath}
const fs = require('fs'), path = require('path'), dir = __dirname, argv = process.argv.slice(2);
fs.appendFileSync(path.join(dir, 'calls.jsonl'), JSON.stringify(argv) + '\\n');
const answers = JSON.parse(fs.readFileSync(path.join(dir, 'answers.json'), 'utf8'));
for (let n = argv.length; n > 0; n--) {
  const a = answers[argv.slice(0, n).join(' ')];
  if (!a) continue;
  if (a.out !== undefined) process.stdout.write(typeof a.out === 'string' ? a.out : JSON.stringify(a.out));
  process.exit(a.code ?? 0);
}
process.stderr.write('fake paseo: no answer for ' + argv.join(' ') + '\\n'); process.exit(2);
`;
const used = (model, i, o, c) => ({out: {Status: 'idle', Model: model, LastUsage: {InputTokens: i, OutputTokens: o, CachedTokens: c}}});
const BASE = {'project ls': {out: []}, 'project create': {out: {projectId: 'p1'}}, 'workspace ls': {out: []}, 'workspace create': {out: {id: 'w1'}},
  'provider models pi': {out: ['claude-bridge/claude-haiku-5-5', 'claude-bridge/claude-sonnet-5-5', 'claude-bridge/claude-opus-5-5']}, run: {out: {id: 'a1'}},
  'inspect me': used('claude-bridge/claude-opus-5-5', 100, 10, 1000), 'inspect a1': used('claude-bridge/claude-sonnet-5-5', 50, 5, 500)};
function fake(primary) {
  const dir = tmp('kit-fake-paseo-'), cli = join(dir, 'paseo');
  writeFileSync(cli, FAKE); chmodSync(cli, 0o755);
  const set = o => writeFileSync(join(dir, 'answers.json'), JSON.stringify({...BASE, ...o}));
  set(primary ? {
    'workspace ls': {out: [{workspaceId: 'primary', name: 'govkit · primary', cwd: primary}]},
    run: {out: {...BASE.run.out, cwd: primary}},
  } : {});
  return {l: {kind: 'paseo', cli}, set};
}
function newRepo() {
  const repo = tmp('kit-usage-test-');
  git(repo, 'init', '-q', '-b', 'main'); git(repo, 'config', 'user.name', 'T'); git(repo, 'config', 'user.email', 't@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
  return repo;
}
const ctx = (repo, extra = {}) => ({repo, cwd: repo, env: {GOVKIT_SESSION: 's1'}, kitRoot, pollMs: 5, ...extra});
function fillText(text, extra = {}) {
  const defaults = {approved: 'purpose', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'same context · test'};
  return text.replace(/\n+$/, '').split(SEP).map(piece => {
    const out = []; let header = true;
    for (const line of piece.split('\n')) {
      if (header) {
        if (line === '') header = false;
        const m = /^([a-z-]+):(.*)$/.exec(line), open = m && (m[2] === '' || /<[^<>]+>/.test(m[2]) || extra[m[1]] !== undefined);
        out.push(open && m[1] !== 'authority' ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
      } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); }
    }
    return out.join('\n');
  }).join(SEP) + '\n';
}
const lastBody = (repo, ref) => git(repo, 'log', '-1', '--format=%B', ref);
// planning at the intent stage with one drafted item, ready for `intent approved`.
function draftIntent(c, repo) {
  start(c, {action: 'planning', name: 'p1'});
  const dir = intentDir(repo, 'p1');
  draft(c, {name: 'p1', kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  fill(join(dir, 'governance-ledger.approval.md'));
  rateStartingItems(c, 'p1');
  return dir;
}

test('start then route writes Govkit-Usage with the difference; without a launcher no trailer is written', () => {
  const repo = newRepo(), {l, set} = fake(), env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  seed(repo);
  draftIntent(ctx(repo, {launcher: l, env}), repo);
  assert.deepEqual(JSON.parse(readFileSync(join(intentDir(repo), '.start.json'), 'utf8')).usage0, {ref: 'me', model: 'claude-bridge/claude-opus-5-5', input: 100, output: 10, cached: 1000});
  set({'inspect me': used('claude-bridge/claude-opus-5-5', 350, 40, 900)});
  checked(ctx(repo, {launcher: l, env}), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'});
  assert.match(lastBody(repo, 'records'), /\nGovkit-Usage: model=claude-bridge\/claude-opus-5-5;in=250;out=30;cached=0\n/);
  // No launcher: nothing recorded, no trailer.
  const other = newRepo();
  seed(other);
  draftIntent(ctx(other, {env}), other);
  assert.equal(JSON.parse(readFileSync(join(intentDir(other), '.start.json'), 'utf8')).usage0, undefined);
  checked(ctx(other, {env}), {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'});
  assert.ok(!/Govkit-(Worker-)?Usage/.test(lastBody(other, 'records')));
});

test('a taken hand adds Govkit-Worker-Usage to the route', () => {
  const repo = newRepo(), {l} = fake(repo), env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  seed(repo);
  const c = ctx(repo, {launcher: l, env}), dir = draftIntent(c, repo);
  const q = fillText(newEntry(kitRoot, 'research', 'question', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's1', base: 'b'}));
  writeFileSync(join(dir, 'research.question.md'), q);
  const h = hand(c, {name: 'p1', unit: 'research'});
  const packet = readFileSync(join(repo, '.govkit', 'hand', h.id, 'packet.md'), 'utf8');
  const skeleton = /## Result to fill\n\n[^\n]*\n\n(`{4,})markdown\n([\s\S]*?)\n\1\n/.exec(packet)[2] + '\n';
  writeFileSync(join(repo, '.govkit', 'hand', h.id, 'result.md'), fillText(skeleton, {outcome: 'answered'}));
  assert.equal(handWait(c, {id: h.id}).state, 'returned');
  assert.deepEqual(JSON.parse(readFileSync(join(dir, '.start.json'), 'utf8')).hands, [h.id]);
  assert.deepEqual(JSON.parse(readFileSync(join(repo, '.govkit', 'hand', h.id, 'hand.json'), 'utf8')).usage, {model: 'claude-bridge/claude-sonnet-5-5', input: 50, output: 5, cached: 500});
  checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'});
  const body = lastBody(repo, 'records');
  assert.match(body, /\nGovkit-Worker-Usage: model=claude-bridge\/claude-sonnet-5-5;in=50;out=5;cached=500\n/);
  assert.match(body, /\nGovkit-Usage: model=claude-bridge\/claude-opus-5-5;in=0;out=0;cached=0\n/);
});

test('a failed hand keeps its usage, and the route writes Govkit-Worker-Usage', () => {
  const repo = newRepo(), {l} = fake(repo), env = {GOVKIT_SESSION: 's1', PASEO_AGENT_ID: 'me'};
  seed(repo);
  const c = ctx(repo, {launcher: l, env}), dir = draftIntent(c, repo);
  writeFileSync(join(dir, 'research.question.md'), fillText(newEntry(kitRoot, 'research', 'question', {plan: 'p1', action: 'planning', route: 'pending', date: 'd', session: 's1', base: 'b'})));
  const h = hand(c, {name: 'p1', unit: 'research'});
  assert.equal(handWait(c, {id: h.id}).state, 'failed');
  assert.deepEqual(JSON.parse(readFileSync(join(repo, '.govkit', 'hand', h.id, 'hand.json'), 'utf8')).usage, {model: 'claude-bridge/claude-sonnet-5-5', input: 50, output: 5, cached: 500});
  checked(c, {action: 'planning', name: 'p1', route: 'intent approved', owner: 'yes, as shown'});
  assert.match(lastBody(repo, 'records'), /\nGovkit-Worker-Usage: model=claude-bridge\/claude-sonnet-5-5;in=50;out=5;cached=500\n/);
});

test('usageLine: a model name with spaces, semicolons or other characters still parses back', () => {
  for (const model of ['claude-bridge/claude-fable-5-2', 'a b;c=d', 'x\ny', 'é model', '']) {
    const u = parseUsage(usageLine({model, input: 3, output: 2, cached: 1}));
    assert.ok(u, model);
    assert.match(u.model, /^[A-Za-z0-9._\/:-]+$/);
    assert.deepEqual([u.input, u.output, u.cached], [3, 2, 1]);
  }
  assert.equal(parseUsage(usageLine({model: 'claude-bridge/claude-fable-5-2', input: 1, output: 1, cached: 0})).model, 'claude-bridge/claude-fable-5-2');
});
