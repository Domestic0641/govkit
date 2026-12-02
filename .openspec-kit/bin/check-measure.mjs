// Checks for the measurement report (framework.md, command measure; change change-measurement-report). Needs no model, no
// Paseo and no network: every session record is a synthetic fixture under a temporary PI_CODING_AGENT_SESSION_DIR, every
// repository a scratch repository, and everything is removed at the end.
// Usage: node bin/check-measure.mjs [<group number or name>…]   Groups: 1 sessions, 2 change, 3 idea, 4 prices, 5 output, 6 classes, 7 counts. Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, statSync, rmSync, realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {writeRecord} from './check-lib/session-record.mjs';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);
const TMP = realpathSync(mkdtempSync(join(tmpdir(), 'osgk-check-measure-')));
const GROUPS = ['sessions', 'change', 'idea', 'prices', 'output', 'classes', 'counts'];
let failures = 0;
async function group(n, fn) {
  const name = GROUPS[n - 1];
  if (only.length && !only.includes(String(n)) && !only.includes(name)) return;
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|XDG_)/.test(k))), HOME: join(TMP, 'home'), ...env});
const A = await import(pathToFileURL(join(K, 'bin/lib/session-adapter.mjs')).href);
const M = await import(pathToFileURL(join(K, 'bin/lib/measure.mjs')).href);

// ---- fixtures
const ident = {GIT_AUTHOR_NAME: 'k', GIT_AUTHOR_EMAIL: 'k@l', GIT_COMMITTER_NAME: 'k', GIT_COMMITTER_EMAIL: 'k@l'};
const git = (dir, ...a) => { const r = spawnSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: cleanEnv(ident)}); if (r.status) throw new Error(r.stderr); return r.stdout; };
const entry = (number, kind, fields = '', body = '') => `# ${number} · ${kind}\n\nentry: ${number}\nkind: ${kind}\n${fields}\n${body}`;
const SEP = '\n\n---\n\n';
// A scratch repository: idea `one` became change `feat`; the change's ledger repeats one owner approval and cites it once; its design
// holds one more owner answer with new words.
function scratch(dir) {
  mkdirSync(dir, {recursive: true});
  git(dir, 'init', '-q', '-b', 'main'); git(dir, 'commit', '-q', '--allow-empty', '-m', 'base');
  const put = (branch, files) => {
    git(dir, 'checkout', '-q', '-B', branch, 'main');
    for (const [f, t] of Object.entries(files)) { mkdirSync(dirname(join(dir, f)), {recursive: true}); writeFileSync(join(dir, f), t); }
    git(dir, 'add', '-A'); git(dir, 'commit', '-q', '-m', branch); git(dir, 'checkout', '-q', 'main');
  };
  put('ideas', {
    'ideas/one/idea.md': `# Idea one${SEP}${entry(1, 'intent', 'authority: none needed\n', '## Objective\nx\n')}`.replace('entry: 1\nkind: intent', 'version: 1\nkind: intent'),
    'ideas/one/research.md': `# Research${SEP}${entry(1, 'report', 'authority: none needed\n', 'x')}`,
    'ideas/one/ledger.md': `# Ledger${SEP}${entry(1, 'disposition', 'authority: owner: "Approve"\noutcome: became\ntarget: change feat @ abc123\n', 'x')}`});
  put('change/feat', {
    'openspec/changes/feat/ledger.md': `# Ledger${SEP}${entry(1, 'origin', 'idea: one\nauthority: owner: "approve."\n', 'x')}${SEP}${entry(2, 'review', 'authority: owner: "approve." (origin entry 1)\n', 'x')}${SEP}${entry(3, 'review', 'authority: none needed\n', 'x')}`,
    'openspec/changes/feat/design.md': `# Design\n\n## Owner answers\n\napproval: answered: "approve."\nthe price table: answered: "use the dated table"\n\n## Self-check\n\nx\n`});
  return realpathSync(dir);
}
const T = i => new Date(Date.UTC(2026, 10, 30, 10, 0, i)).toISOString();
const u = (input, output, cacheRead, cacheWrite, cost = 0) => ({input, output, cacheRead, cacheWrite, cost});
const label = (target, action) => ({mode: 'GOVERNED', target, action});
// One session record in `sessions/<place folder>/`; the folder is named from the place.
function record(sessions, place, name, items) {
  const dir = join(sessions, place.replace(/[^A-Za-z0-9]/g, '-'));
  return writeRecord(join(dir, `2026-11-30T10-00-00-000Z_${name}.jsonl`), items, {cwd: place, id: name});
}
// The review packet reviewer-dispatch sends (dispatch.mjs, buildPacket): the contract first, then the review part that names the change.
const reviewPacket = (name, kind = 'delivery') => `# 1. The review contract\n\n# Action: review.worker · Review in isolation\n\nchange: not-this-one\n\n# 2. The review\n\nreview kind: ${kind}\nchange: ${name}\nbranch: change/${name}\n\n# 3. The idea's intent and research\n\nx\n`;
// The sessions of the fixtures. Segments, with the counts each is checked against:
//   plan-1 (planner, started by hand-1): idea one idea.intent: 2 requests; idea.research: 1; change feat change.write: 1.
//   exec-1 (executor of feat, started by plan-1): change feat change.execute: 2 requests, in the worktree.
//   rev-1: an isolated reviewer as reviewer-dispatch starts one: no label, the raw review packet first, naming change feat.
//   rev-2: found only through its start packet's `from`.
function build(sessions, P, W) {
  const files = {};
  files.hand = record(sessions, P, 'hand-1', [{label: null, reference: 'hand-1', at: T(0)}, {user: 'hand-off words'}, {assistant: 'a', usage: u(1, 1, 10, 10), model: 'claude-opus-5-5', at: T(1)}]);
  files.plan = record(sessions, P, 'plan-1', [
    {label: label('idea one', 'idea.intent'), reference: 'plan-1', profile: 'planner', startedBy: 'hand-1', at: T(10)},
    {user: 'first owner message', at: T(11)},
    {assistant: 'a', usage: u(10, 20, 1000, 100, 0.5), model: 'claude-opus-5-5', ms: 2000, at: T(12)},
    {call: 'c1', command: 'ls', at: T(13)}, {result: 'c1', text: 'files', ms: 500, at: T(14)},
    {compaction: 90000, at: T(15)},
    {assistant: 'b', usage: u(5, 10, 3000, 0), model: 'claude-opus-5-5', ms: 1000, at: T(16)},
    {label: label('idea one', 'idea.research'), reference: 'plan-1', profile: 'planner', startedBy: 'hand-1', at: T(20)},
    {user: 'second owner message', at: T(21)}, {user: '[osgk session return] a notice, not an owner message', at: T(22)},
    {assistant: 'c', usage: u(2, 4, 500, 50), model: 'claude-sonnet-5-5', ms: 3000, at: T(23)},
    {label: label('change feat', 'change.write'), reference: 'plan-1', profile: 'planner', startedBy: 'hand-1', at: T(30)},
    {assistant: 'd', usage: u(1, 2, 200, 20), model: 'mystery-model', ms: 400, at: T(31)}]);
  files.exec = record(sessions, W, 'exec-1', [
    {user: '[osgk session start] from plan-1\ntarget: change feat\naction: change.execute', at: T(40)},
    {label: label('change feat', 'change.execute'), reference: 'exec-1', profile: 'executor', startedBy: 'plan-1', at: T(41)},
    {assistant: 'e', usage: u(3, 6, 4000, 400, 0), model: 'claude-sonnet-5-5', ms: 1500, at: T(42)},
    {assistant: 'f', usage: u(4, 8, 6000, 0, 0), model: 'claude-sonnet-5-5', ms: 2500, at: T(60)}]);
  files.rev1 = record(sessions, W, 'rev-1', [{user: reviewPacket('feat'), at: T(70)}, {assistant: 'g', usage: u(7, 7, 7000, 700), model: 'claude-opus-5-5', at: T(71)}]);
  files.rev2 = record(sessions, W, 'rev-2', [{user: '[osgk session start] from exec-1\ntarget: change other\naction: review.delivery', at: T(72)}, {assistant: 'h', usage: u(1, 1, 1, 1), model: 'claude-opus-5-5', at: T(73)}]);
  files.elsewhere = record(sessions, join(TMP, 'another-place'), 'plan-x', [{label: label('change feat', 'change.write'), reference: 'plan-x', profile: 'planner', at: T(80)}, {assistant: 'i', usage: u(9, 9, 9, 9), model: 'claude-opus-5-5', at: T(81)}]);
  files.other = record(sessions, P, 'plan-y', [{label: label('change other', 'change.write'), reference: 'plan-y', profile: 'planner', at: T(90)}, {assistant: 'j', usage: u(8, 8, 8, 8), model: 'claude-opus-5-5', at: T(91)}]);
  files.seeded = record(sessions, P, 'seed-1', [{label: label('change other', 'change.write'), reference: 'seed-1', profile: 'worker', at: T(95)}, {assistant: 'k', usage: u(6, 6, 6, 6), model: 'claude-opus-5-5', at: T(96)}]);
  return files;
}
const snapshot = files => JSON.stringify(Object.values(files).map(f => { const s = statSync(f); return [f, s.size, s.mtimeMs]; }));
function world(name) {
  const base = join(TMP, name), sessions = join(base, 'sessions'), repo = scratch(join(base, 'repo'));
  const W = join(repo, '.osgk-worktrees', 'feat');
  return {repo, sessions, P: repo, W, files: build(sessions, repo, W), env: cleanEnv({PI_CODING_AGENT_SESSION_DIR: sessions})};
}

// Group 1: reading the sessions through the adapter.
await group(1, async () => {
  const p = [], w = world('g1'), before = snapshot(w.files);
  const r = A.usageRecords({places: [w.P, w.W], names: ['change feat', 'idea one'], seeds: ['seed-1']}, w.env);
  const by = ref => r.records.find(x => x.reference === ref);
  expect(p, r.readable, 'the sessions folder is not read');
  const plan = by('plan-1');
  expect(p, plan?.segments.map(s => `${s.target}/${s.action}`).join() === 'idea one/idea.intent,idea one/idea.research,change feat/change.write', `the planner's segments: ${plan?.segments.map(s => `${s.target}/${s.action}`)}`);
  const [a, b, c] = plan?.segments ?? [];
  expect(p, a?.requests === 2 && a.input === 15 && a.output === 30 && a.cacheRead === 4000 && a.cacheWrite === 100 && a.recordedCost === 0.5 && a.largestRequest === 3005 && a.compactions === 1 && a.modelMs === 3000 && a.toolMs === 500 && a.ownerMessages === 1, `idea.intent counts: ${JSON.stringify(a)}`);
  expect(p, b?.requests === 1 && b.ownerMessages === 1 && b.byModel['claude-sonnet-5-5']?.requests === 1, `idea.research counts (the notice is not an owner message): ${JSON.stringify(b)}`);
  expect(p, c?.requests === 1 && c.ownerMessages === 0 && c.from === T(30), `change.write counts: ${JSON.stringify(c)}`);
  expect(p, plan?.profile === 'planner' && plan.startedBy === 'hand-1' && plan.model === 'claude-opus-5-5', 'the planner\'s profile, starter or model is not read');
  expect(p, by('seed-1') && by('seed-1').segments.every(s => s.target === 'change other'), 'a session found only through the seeds is not kept');
  expect(p, by('exec-1')?.segments[0]?.action === 'change.execute' && by('exec-1').startedBy === 'plan-1', 'the executor is not found');
  expect(p, by('rev-1')?.profile === 'reviewer' && by('rev-1').segments.map(s => `${s.target}/${s.action}/${s.requests}/${s.ownerMessages}`).join() === 'change feat/review.delivery/1/0', `an isolated reviewer is not attributed to its change by its review packet: ${JSON.stringify(by('rev-1')?.segments.map(s => [s.target, s.action, s.requests, s.ownerMessages]))}`);
  expect(p, A.usageRecords({places: [w.P, w.W], names: ['change other'], seeds: []}, w.env).records.every(x => x.reference !== 'rev-1'), 'a reviewer is kept for a change its packet does not name');
  expect(p, by('rev-2'), 'a reviewer found only by its packet\'s `from` (a kept session) is not kept');
  expect(p, !by('plan-x'), 'a record in another place is kept');
  expect(p, !by('plan-y'), 'a record naming another target is kept');
  const viaStarter = A.usageRecords({places: [w.P, w.W], names: [], seeds: ['plan-1']}, w.env);
  expect(p, viaStarter.records.some(x => x.reference === 'exec-1') && viaStarter.records.some(x => x.reference === 'rev-2') && !viaStarter.records.some(x => x.reference === 'rev-1'), 'the sessions a kept session started are not found by "started by" and the start packet\'s `from`, only');
  expect(p, r.handOffs.length === 1 && r.handOffs[0].reference === 'hand-1' && r.handOffs[0].total.requests === 1 && !by('hand-1'), `the unlabelled starter is not returned apart: ${JSON.stringify(r.handOffs.map(h => h.reference))}`);
  expect(p, snapshot(w.files) === before, 'a fixture file was changed');
  expect(p, !A.usageRecords({places: [w.P], names: ['change feat']}, cleanEnv({PI_CODING_AGENT_SESSION_DIR: join(TMP, 'nowhere')})).readable, 'an unreadable sessions folder is not reported');
  return p;
});

// Group 2: a change's report counts only its own segments.
await group(2, async () => {
  const p = [], w = world('g2'), before = snapshot(w.files);
  const r = M.measure({repo: w.repo, target: 'change feat', env: w.env});
  expect(p, r.kind === 'change' && r.changes.length === 0 && r.own.sessions.map(s => s.reference).sort().join() === 'exec-1,plan-1,rev-1', `the sessions counted: ${r.own.sessions.map(s => s.reference)}`);
  const t = r.own.totals;
  expect(p, t.requests === 4 && t.input === 15 && t.output === 23 && t.cacheRead === 17200 && t.cacheWrite === 1120, `the change's tokens: ${JSON.stringify(t)}`);
  expect(p, r.own.byAction.map(x => x.action).join() === 'change.execute,change.write,review.delivery', `the actions: ${r.own.byAction.map(x => x.action)}`);
  expect(p, t.elapsedMs === 41000 && t.activeMs === 400 + 1500 + 2500, `elapsed ${t.elapsedMs} ms, active ${t.activeMs} ms`);
  expect(p, JSON.stringify(r.total) === JSON.stringify({...t, approvalStops: t.approvalStops, questions: t.questions}) || r.total.requests === t.requests, 'the total of a change is not its own');
  expect(p, r.handOffs.map(h => h.reference).join() === 'hand-1' && !r.own.sessions.some(s => s.reference === 'hand-1'), 'the hand-off is not listed apart');
  expect(p, r.notes.some(n => /belong to other targets/.test(n)) && r.notes.some(n => /no label/.test(n)), `the notes: ${r.notes}`);
  // owner-stops-by-turn, task 9.2: an approval stop is an owner turn; the change's segments hold no owner turn here, so it counts none
  expect(p, t.approvalStops === 0, `approval stops ${t.approvalStops}, not 0`);
  expect(p, t.ownerMessages === 0 && t.questions === 0, `questions ${t.questions} with ${t.ownerMessages} owner messages`);
  expect(p, M.approvalStops(['2026-11-30T10:00:05Z', '2026-11-30T10:00:06Z', '2026-11-30T09:00:00Z'], ['2026-11-30T10:00:01Z', '2026-11-30T10:00:04Z']) === 1, 'entries resting on one owner turn are counted once, and an entry before any turn counts none');
  expect(p, M.approvalStops(['2026-11-30T10:00:05Z', '2026-11-30T10:00:20Z'], ['2026-11-30T10:00:01Z', '2026-11-30T10:00:10Z']) === 2, 'two entries after two different turns are two stops');
  expect(p, snapshot(w.files) === before, 'a fixture file was changed');
  for (const [target, code] of [['feature feat', 'measure-target (retry-safe)'], ['change nothing', 'measure-unknown (stop)']]) {
    let e = null; try { M.measure({repo: w.repo, target, env: w.env}); } catch (x) { e = x; }
    expect(p, e && e.message.startsWith(code) && !e.message.includes('\n'), `"${target}" is not refused with one line "${code}": ${e?.message}`);
  }
  return p;
});

// Group 3: an idea's report counts its own segments, one line per change, and the sum.
await group(3, async () => {
  const p = [], w = world('g3'), r = M.measure({repo: w.repo, target: 'idea one', env: w.env});
  expect(p, r.kind === 'idea' && r.own.byAction.map(x => `${x.action}:${x.requests}`).join() === 'idea.intent:2,idea.research:1', `the idea's own actions: ${r.own.byAction.map(x => `${x.action}:${x.requests}`)}`);
  expect(p, r.own.sessions.length === 1 && r.own.sessions[0].reference === 'plan-1' && r.own.totals.requests === 3, 'the idea\'s own sessions or requests');
  expect(p, r.changes.length === 1 && r.changes[0].target === 'change feat' && r.changes[0].totals.requests === 4, `the change lines: ${r.changes.map(c => c.target)}`);
  const sum = k => r.own.totals[k] + r.changes.reduce((n, c) => n + c.totals[k], 0);
  for (const k of ['requests', 'input', 'output', 'cacheRead', 'cacheWrite', 'compactions', 'ownerMessages', 'modelMs', 'toolMs']) expect(p, r.total[k] === sum(k), `the total's ${k} (${r.total[k]}) is not the sum of its parts (${sum(k)})`);
  expect(p, Math.abs(r.total.estimatedCost - (r.own.totals.estimatedCost + r.changes[0].totals.estimatedCost)) < 1e-9, 'the total cost is not the sum of its parts');
  // the estimate is tokens times the table's prices, for two models, and a model with no price says so
  const idea = r.own.byAction.find(x => x.action === 'idea.intent'), research = r.own.byAction.find(x => x.action === 'idea.research');
  expect(p, Math.abs(idea.estimatedCost - (15 * 4 + 30 * 20 + 4000 * 0.20 + 100 * 5) / 1e6) < 1e-12, `opus estimate ${idea.estimatedCost}`);
  expect(p, Math.abs(research.estimatedCost - (2 * 2 + 4 * 10 + 500 * 0.10 + 50 * 2.5) / 1e6) < 1e-12, `sonnet estimate ${research.estimatedCost}`);
  expect(p, idea.recordedCost === 0.5 && /\(recorded \$0\.50\)/.test(M.render({...r, own: {...r.own, sessions: [r.own.sessions[0]], totals: {...r.own.totals, ...idea, unpriced: []}}})), 'a recorded cost is not shown beside the estimate');
  const text = M.render(r);
  expect(p, /no price \(mystery-model\)/.test(text), 'a model with no price does not say "no price"');
  expect(p, r.own.totals.ownerMessages === 2 && r.own.totals.approvalStops === 1 && r.own.totals.questions === 1, `owner involvement of the idea: ${r.own.totals.ownerMessages} messages, ${r.own.totals.approvalStops} stops, ${r.own.totals.questions} questions`);
  expect(p, r.total.approvalStops === r.own.totals.approvalStops + r.changes[0].totals.approvalStops, 'the total\'s approval stops');
  // the idea's one entry with owner authority rests on the latest owner turn before its commit
  expect(p, r.total.approvalStops === 1 && r.total.ownerMessages === 2 && r.total.questions === 1, `the total's owner steps: ${r.total.ownerMessages} messages, ${r.total.approvalStops} stops, ${r.total.questions} questions`);
  // review 39 lines 5 and 6: an idea's versions are counted, and an archived change's entries keep the times they were first committed
  { const dir = join(TMP, 'g3-times'), at = (d, ...a) => { const r = spawnSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: cleanEnv({...ident, GIT_COMMITTER_DATE: d, GIT_AUTHOR_DATE: d})}); if (r.status) throw new Error(r.stderr); return r.stdout; };
    mkdirSync(join(dir, 'ideas/one'), {recursive: true}); mkdirSync(join(dir, 'openspec/changes/feat'), {recursive: true});
    at('2026-11-01T00:00:00Z', 'init', '-q', '-b', 'main');
    const led = n => `# Ledger${Array.from({length: n}, (_, i) => `${SEP}${entry(i + 1, 'origin', 'authority: owner: "yes"\n', 'x')}`).join('')}`;
    writeFileSync(join(dir, 'ideas/one/idea.md'), `# Idea${SEP}version: 3\nkind: intent\nauthority: owner: "yes"\n\nx\n`);
    writeFileSync(join(dir, 'openspec/changes/feat/ledger.md'), led(1)); at('2026-11-02T00:00:00Z', 'add', '-A'); at('2026-11-02T00:00:00Z', 'commit', '-q', '-m', 'one');
    writeFileSync(join(dir, 'openspec/changes/feat/ledger.md'), led(2)); at('2026-11-03T00:00:00Z', 'commit', '-q', '-am', 'two');
    mkdirSync(join(dir, 'openspec/changes/archive'), {recursive: true}); at('2026-11-04T00:00:00Z', 'mv', 'openspec/changes/feat', 'openspec/changes/archive/2026-11-04-feat'); at('2026-11-04T00:00:00Z', 'commit', '-q', '-m', 'archive');
    const arch = 'openspec/changes/archive/2026-11-04-feat/ledger.md', times = M.entryTimesOf(dir, 'HEAD', arch, readFileSync(join(dir, arch), 'utf8')).map(t => t.slice(0, 10));
    expect(p, times.join() === '2026-11-02,2026-11-03', `an archived change's entries are not read across the archive rename: ${times}`);
    const iv = M.entryTimesOf(dir, 'HEAD', 'ideas/one/idea.md', readFileSync(join(dir, 'ideas/one/idea.md'), 'utf8'));
    expect(p, iv.length === 1, `an idea's version approval is not counted: ${iv.length}`); }
  return p;
});

// Group 4: the price layers.
await group(4, async () => {
  const p = [], base = join(TMP, 'g4'), kit = join(base, 'kit'), repo = join(base, 'repo'), xdg = join(base, 'xdg');
  const table = (date, models) => `version: 1\nsource: "test"\ndate: ${date}\nmodels:\n${models.map(([m, i]) => `  ${m}:\n    input: ${i}\n    output: ${i * 2}\n    cache-read: ${i / 10}\n    cache-write: ${i * 1.25}\n`).join('')}`;
  for (const d of [join(kit, 'config'), join(repo, '.osgk'), join(xdg, 'osgk')]) mkdirSync(d, {recursive: true});
  writeFileSync(join(kit, 'config', 'prices.yaml'), table('2026-01-01', [['m-a', 4], ['m-b', 2]]));
  const env = cleanEnv({XDG_CONFIG_HOME: xdg});
  let x = M.loadPrices({repo, env, kit});
  expect(p, x.models['m-a'].input === 4 && x.models['m-b'].output === 4 && x.layers.map(l => l.layer).join() === 'kit' && x.layers[0].date === '2026-01-01', `the kit table alone: ${JSON.stringify(x)}`);
  writeFileSync(join(xdg, 'osgk', 'prices.yaml'), table('2026-02-01', [['m-a', 8]]));
  x = M.loadPrices({repo, env, kit});
  expect(p, x.models['m-a'].input === 8 && x.models['m-a'].output === 16 && x.models['m-b'].input === 2 && x.layers.map(l => l.layer).join() === 'kit,host', `a host file replaces one model: ${JSON.stringify(x.models)}`);
  writeFileSync(join(repo, '.osgk', 'prices.yaml'), table('2026-03-01', [['m-a', 16], ['m-c', 1]]));
  x = M.loadPrices({repo, env, kit});
  expect(p, x.models['m-a'].input === 16 && x.models['m-b'].input === 2 && x.models['m-c'].input === 1 && x.layers.map(l => `${l.layer} ${l.date}`).join() === 'kit 2026-01-01,host 2026-02-01,project 2026-03-01', `the project file over both: ${JSON.stringify(x.layers)}`);
  writeFileSync(join(repo, '.osgk', 'prices.yaml'), 'version: 2\n');
  x = M.loadPrices({repo, env, kit});
  expect(p, x.problems.length === 1 && x.models['m-a'].input === 8, `a malformed project file is not set aside with a note: ${JSON.stringify(x.problems)}`);
  const real = M.loadPrices({repo, env: cleanEnv()});
  expect(p, ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-fable-5-2', 'claude-haiku-5-5'].every(m => real.models[m]?.input > 0) && real.layers[0].date === '2026-11-30', 'the kit\'s own table lacks a model');
  return p;
});

// Group 5: the output holds counts, never text or paths (task 2.2); filled in with the command.
await group(5, async () => {
  const p = [];
  let cmd = false; try { statSync(join(K, 'bin/measure.mjs')); cmd = true; } catch {}
  if (!cmd) return ['bin/measure.mjs does not exist'];
  const w = world('g5'), MARK = 'MARKER-SENTENCE-7f3a', secretHome = '/home/someone-private';
  record(w.sessions, w.W, 'exec-leak', [{label: label('change feat', 'change.execute'), reference: 'exec-leak', profile: 'executor', startedBy: 'plan-1', at: T(100)},
    {user: `owner says ${MARK}`, at: T(101)}, {call: 'c1', command: `cat ${secretHome}/secret`, at: T(102)}, {result: 'c1', text: `${secretHome}/secret ${MARK}`, ms: 5, at: T(103)},
    {assistant: `reply ${MARK}`, usage: u(1, 1, 1, 1), model: 'claude-opus-5-5', at: T(104)}]);
  const env = {...w.env, HOME: secretHome};
  const run = args => spawnSync(process.execPath, [join(K, 'bin/measure.mjs'), ...args], {encoding: 'utf8', cwd: w.repo, env});
  for (const args of [['change feat'], ['change feat', '--json'], ['idea one'], ['idea one', '--json']]) {
    const r = run(args), all = r.stdout + r.stderr;
    expect(p, r.status === 0 && r.stdout.length > 0, `${args}: exit ${r.status}: ${r.stderr.split('\n')[0]}`);
    expect(p, !all.includes(MARK) && !all.includes(secretHome) && !all.includes(TMP) && !all.includes('secret'), `${args}: the output holds the marker, the home folder or the temporary folder`);
  }
  const j = JSON.parse(run(['change feat', '--json']).stdout);
  expect(p, j.target === 'change feat' && j.own.totals.requests === 5 && j.own.totals.ownerMessages === 1, `the JSON of the change: ${JSON.stringify(j.own.totals)}`);
  const text = run(['change feat']).stdout;
  expect(p, text.includes('exec-leak') && text.includes('estimate'), 'the text form lacks the session or the price line');
  for (const [args, status, first] of [[['feature feat'], 1, 'measure-target (retry-safe)'], [['change nothing'], 1, 'measure-unknown (stop)'], [['--bogus', 'change feat'], 2, 'unknown option --bogus'], [[], 2, 'a target is required']]) {
    const r = run(args);
    expect(p, r.status === status && r.stdout === '' && r.stderr.split('\n')[0].startsWith(first), `${JSON.stringify(args)}: ${r.status} ${r.stderr.split('\n')[0]}`);
  }
  const h = run(['--help']);
  expect(p, h.status === 0 && h.stdout.startsWith('usage: ') && /Contract \(framework\.md, command measure\):/.test(h.stdout), 'the help does not print the usage and the contract');
  return p;
});

// Group 6 (change fewer-mechanical-steps, decision 6): tool calls by class, one call of each class counted once; a refused kit command is refused, not a kit command; no command text is printed.
await group(6, async () => {
  const p = [], w = world('g6'), MARK = 'CMD-MARKER-91b2';
  const call = (id, command, result, o = {}) => [{call: id, command, ...o, at: T(110)}, {result: id, text: result ?? 'ok', ms: 1, at: T(111)}];
  const fileCall = (id, tool, path) => [{call: id, tool, path, at: T(112)}, {result: id, text: 'ok', ms: 1, at: T(113)}];
  record(w.sessions, w.W, 'exec-classes', [{label: label('change feat', 'change.execute'), reference: 'exec-classes', profile: 'executor', startedBy: 'plan-1', at: T(100)},
    ...call('k1', `./osgk change.execute feat --tick ${MARK}`, 'tick-unverified (retry-safe): task is not verified. Nothing was written.'),   // refused, not a kit command
    ...call('k2', './osgk change.execute feat', 'card'),                                    // cards and rules read
    ...call('k3', './osgk rule routing.focus', 'rule'),                                     // cards and rules read
    ...call('k4', './osgk worktree verify feat', 'ok'),                                     // kit command run
    ...call('k5', 'node .openspec-kit/bin/measure.mjs "change feat"', 'ok'),                // kit command run
    ...call('g1', 'git status --short', ''),                                                // git by hand
    ...call('t1', 'npm test', 'ok'),                                                        // tests and checks run
    ...fileCall('f1', 'write', 'openspec/changes/feat/ledger.md'),                          // record written
    ...fileCall('f2', 'read', 'openspec/changes/feat/design.md'),                           // records read
    ...fileCall('f3', 'edit', 'src/app.js'),                                                // file mechanics
    ...call('m1', `cat ${MARK}.txt`, 'x'),                                                  // file mechanics
    ...call('j1', `echo ${MARK}`, 'x'),                                                     // judgment work
    {assistant: 'done', usage: u(1, 1, 1, 1), model: 'claude-opus-5-5', at: T(130)}]);
  const run = args => spawnSync(process.execPath, [join(K, 'bin/measure.mjs'), ...args], {encoding: 'utf8', cwd: w.repo, env: w.env});
  const j = JSON.parse(run(['change feat', '--json']).stdout), s = j.own.sessions.find(x => x.reference === 'exec-classes');
  const want = {'refused command': 1, 'cards and rules read': 2, 'kit command run': 2, 'git by hand': 1, 'tests and checks run': 1, 'record written': 1, 'records read': 1, 'file mechanics': 2, 'judgment work': 1};
  expect(p, s && JSON.stringify(s.calls, Object.keys(want).sort()) === JSON.stringify(want, Object.keys(want).sort()), `the session's classes: ${JSON.stringify(s?.calls)}`);
  expect(p, Object.entries(want).every(([k, n]) => j.own.totals.calls[k] >= n) && j.own.totals.calls['refused command'] === 1, `the totals: ${JSON.stringify(j.own.totals.calls)}`);
  const plain = run(['change feat']), all = plain.stdout + JSON.stringify(j);
  expect(p, /tool calls: kit command run \d+ · cards and rules read \d+ · records read \d+ · record written \d+ · git by hand \d+ · file mechanics \d+ · tests and checks run \d+ · refused command \d+ · judgment work \d+/.test(plain.stdout), `the plain form: ${plain.stdout.slice(-700)}`);
  expect(p, !all.includes(MARK) && !all.includes('osgk worktree') && !all.includes('git status') && !all.includes('npm test') && !all.includes('src/app.js'), 'a command or path appears in the plain or JSON output');
  return p;
});

// Group 7 (change fewer-mechanical-steps, decision 6): a change's commits by kind, review entries and open lines, size and cost per unit.
await group(7, async () => {
  const p = [], dir = join(TMP, 'g7'); mkdirSync(dir, {recursive: true});
  git(dir, 'init', '-q', '-b', 'main'); git(dir, 'commit', '-q', '--allow-empty', '-m', 'base');
  git(dir, 'checkout', '-q', '-b', 'change/cc');
  const put = (f, t, msg) => { mkdirSync(dirname(join(dir, f)), {recursive: true}); writeFileSync(join(dir, f), t); git(dir, 'add', '-A'); git(dir, 'commit', '-q', '-m', msg); };
  const rev = (n, action, opens) => entry(n, 'review', `action: ${action}\nauthority: none needed\n`, `## Lines\n\n${opens.map((o, i) => `### ${n}.${i + 1} · a line\nof: x\n\n- **Result**: ${o}\n`).join('\n')}`);
  const led = `# Ledger${SEP}${entry(1, 'origin', 'authority: none needed\n', 'x')}${SEP}${rev(2, 'review.planning', ['open', 'open', 'pass'])}${SEP}${rev(3, 'review.planning', ['open', 'pass'])}${SEP}${rev(4, 'review.delivery', ['pass'])}`;
  put('openspec/changes/cc/ledger.md', led, 'records');                                                    // records only
  put('openspec/changes/cc/tasks.md', '# Tasks\n\n- [x] 1.1 a\n- [ ] 1.2 b\n- [ ] 2.1 c\n', 'tasks (records only)');
  put('openspec/changes/cc/design.md', '# Design\n\n## Decisions\n\n1. **A.** x\n2. **B.** y\n\n## Risks\n\n1. not a decision\n', 'design (records only)');
  put('openspec/changes/cc/specs/s/spec.md', 'delta\n', 'spec delta (records only)');
  put('src/a.js', 'one\ntwo\nthree\n', 'code');                                                          // code only: +3
  put('src/b.js', 'x\n', 'code two');                                                                    // code only: +1
  put('src/c.js', 'y\n', 'mixed'); writeFileSync(join(dir, 'openspec/changes/cc/notes.md'), 'n\n'); git(dir, 'add', '-A'); git(dir, 'commit', '-q', '--amend', '-m', 'mixed');
  git(dir, 'checkout', '-q', 'main');
  const c = M.changeCounts(dir, 'cc', led, git(dir, 'show', 'change/cc:openspec/changes/cc/tasks.md'), git(dir, 'show', 'change/cc:openspec/changes/cc/design.md'));
  expect(p, c.commits.total === 7 && c.commits['records only'] === 4 && c.commits['code only'] === 2 && c.commits.mixed === 1, `commits: ${JSON.stringify(c.commits)}`);
  expect(p, c.reviews.map(r => `${r.action}:${r.entries}:${r.openLines}`).join() === 'review.delivery:1:0,review.planning:2:3', `reviews: ${JSON.stringify(c.reviews)}`);
  expect(p, c.size.added === 5 && c.size.removed === 0 && c.size.files === 3 && c.size.tasks === 3 && c.size.decisions === 2 && c.size.specFiles === 1, `size: ${JSON.stringify(c.size)}`);
  // a change with no code lines: cost per 100 lines is not applicable
  git(dir, 'checkout', '-q', 'main'); git(dir, 'checkout', '-q', '-b', 'change/nc'); put('openspec/changes/nc/ledger.md', `# Ledger${SEP}${entry(1, 'origin', 'authority: none needed\n', 'x')}`, 'records only');
  git(dir, 'checkout', '-q', 'main');
  const sess = join(TMP, 'g7-sessions'); mkdirSync(sess, {recursive: true});
  const env = cleanEnv({PI_CODING_AGENT_SESSION_DIR: sess});
  const r = M.measure({repo: dir, target: 'change nc', env}), t = M.render(r);
  expect(p, r.own.counts.size.added === 0 && r.own.perUnit.per100Lines === null && /per 100 code lines not applicable/.test(t), `no code lines: ${JSON.stringify(r.own.perUnit)} ${t.slice(-300)}`);
  const r2 = M.measure({repo: dir, target: 'change cc', env});
  expect(p, r2.own.perUnit.per100Lines === 0 && /commits: 7 · records only 4 · code only 2 · mixed 1/.test(M.render(r2)) && /review\.planning 2 entries, 3 open lines/.test(M.render(r2)), `render: ${M.render(r2).slice(-500)}`);
  return p;
});

rmSync(TMP, {recursive: true, force: true});
console.log(failures ? `${failures} problem${failures > 1 ? 's' : ''}` : '0 problems');
process.exit(failures ? 1 : 0);
