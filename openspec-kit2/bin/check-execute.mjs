// Checks for execution and delivery review (C5 design D11): the helpers git-changes and review-baseline, and (as they are
// built) change.execute, execute.worker, execution-stop, review.delivery and their routes. Needs no model, no Paseo daemon and
// no network: OpenSpec is a fake CLI (OSGK_OPENSPEC_CLI), and every file is made in a temporary folder removed at the end.
// Runs alone in under 60 seconds. Usage: node bin/check-execute.mjs [<group number>…]   Exit 1 on any problem.
// The checker forks a `git` or `node` for most cases, and a fork costs more the larger this process is: run plainly it is about 190 MB
// and every case costs half again as much as in the 130 MB a `--jitless --no-expose-wasm` run takes (the way `check-all` starts it).
// So that the 60 s limit below holds when it is run alone, the plain command starts itself that way once; nothing it checks changes.
import {spawnSync as respawn} from 'node:child_process';
if (!process.execArgv.includes('--jitless')) {
  const r = respawn(process.execPath, ['--jitless', '--no-expose-wasm', ...process.argv.slice(1)], {stdio: 'inherit'});
  process.exit(r.status ?? 1);
}
import {readTasks} from './lib/chain.mjs';
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, chmodSync, existsSync, readdirSync, appendFileSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-execute-'));
// The scratch repositories need no automatic maintenance: git's gc and maintenance after each commit only cost time here.
Object.assign(process.env, {GIT_CONFIG_COUNT: '2', GIT_CONFIG_KEY_0: 'gc.auto', GIT_CONFIG_VALUE_0: '0', GIT_CONFIG_KEY_1: 'maintenance.auto', GIT_CONFIG_VALUE_1: 'false'});
const started = Date.now();
let failures = 0, cases = 0;
async function group(n, name, fn) {
  if (only.length && !only.includes(n)) return;
  let problems;
  try { problems = (await fn()) ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failures += problems.length; cases++;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${n}. ${name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
const expect = (problems, ok, what) => { if (!ok) problems.push(what); };
const imp = f => import(pathToFileURL(join(K, f)).href);
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), ...env});
const nodeRun = (script, args, {env = {}, cwd = TMP} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)}); return {status: r.status, out: r.stdout, err: r.stderr}; };
const GENV = {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
const G = (repo, args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: GENV});

// ---- the fake OpenSpec CLI: answers from a JSON file beside it ({version, status, apply, fail}); each call logged.
function fakeOpenspec(dir, cfg = {}) {
  mkdirSync(dir, {recursive: true});
  const data = join(dir, 'openspec.json'), bin = join(dir, 'openspec'), log = join(dir, 'calls.log');
  writeFileSync(data, JSON.stringify({version: '1.14.1', status: {}, list: {changes: []}, apply: {}, fail: {}, ...cfg}));
  writeFileSync(bin, `#!/usr/bin/env node
const fs=require('fs');const a=process.argv.slice(2);const d=JSON.parse(fs.readFileSync(${JSON.stringify(data)},'utf8'));
fs.appendFileSync(${JSON.stringify(log)},a.join(' ')+'\\n');
if(d.fail&&d.fail[a[0]]){console.error(d.fail[a[0]]);process.exit(1)}
if(a[0]==='--version'){console.log(d.version);process.exit(0)}
if(a[0]==='list'){console.log(JSON.stringify(d.list));process.exit(0)}
if(a[0]==='status'){const n=a[a.indexOf('--change')+1];const s=d.status[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
if(a[0]==='instructions'){const n=a[a.indexOf('--change')+1];const s=d.apply[n];if(!s){console.error('Change "'+n+'" not found');process.exit(1)}console.log(JSON.stringify(s));process.exit(0)}
process.exit(2);
`);
  chmodSync(bin, 0o755);
  return {bin, data, log, set: c => writeFileSync(data, JSON.stringify({...JSON.parse(readFileSync(data, 'utf8')), ...c}))};
}

// ---- the fixture builder: a scratch repository with change/<name> in its worktree, carried to `plan passed`:
// the approval commit (meaning written: proposal, design, the origin entry), the plan commit (plan written, with its
// readiness trailer) and the plan-passed commit (the review.planning review entry). The fake CLI's status and apply answers
// follow tasks.md. Returns {repo, wt, F, name, os, env, ap, plan, passed, tasks, commit, deliver, revise, review}.
const TASKS = '# Tasks\n\n## 1. Work\n\n- [ ] 1.1 Change a. Proof: node -e 1. Depends on: none. Independent: yes.\n- [ ] 1.2 Change b. Proof: node -e 1. Depends on: none. Independent: yes.\n- [ ] 1.3 Document it. Proof: the README names it. Depends on: 1.1, 1.2.\n';
const head = (n, kind, action, route, extra = '') => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: NAME\naction: ${action}\nroute: ${route}\ndate: 2026-11-23\nsession: s-${n}\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: ${kind} ${n}\n${extra}`;
const ORIGIN = name => `# Change ledger · change ${name}\n\n---\n\n${head(1, 'origin', 'change.propose', 'meaning written', 'idea: one\nitem: none\n').replace('NAME', name).replace('authority: none needed', 'authority: Approve')}\n## Planning only\nnone\n`;
const REVIEW = (name, n, action, route, reviewed, extra = '') => `\n---\n\n${head(n, 'review', action, route, `subject: specs and tasks\ncoverage: new\nrigor: Verification\nresult: pass\n${extra}of: change › tasks v1\n`).replace('NAME', name)}\n## Coverage and rigor\nreviewed commit: ${reviewed}\nbaseline: ${reviewed}\n\n## Isolation\nnone\n\n## Lines\n\n## Limitations\nnone\n`;
const EVIDENCE = (name, n, task, {outcome = 'done', verification = 'pass: proof rerun', action = 'execute.worker', route = 'return'} = {}) => `\n---\n\n${head(n, 'evidence', action, route, `task: ${task}\noutcome: ${outcome}\n`).replace('NAME', name)}\n## Number\nnone\n\n## Claim\ntask ${task}\n\n## Command or observation\nnode -e 1\n\n## Result\npassed\n\n## Path or commit\nnone\n\n## Limitation\nChoices: none\n\n## Verification\n${verification}\n`;
const trailers = (from, route, name, extra = []) => `${route}\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\n${extra.map(l => l + '\n').join('')}Osgk-Target: change/${name}\n`;
const statusOf = (wt, name) => ({changeName: name, schemaName: 'spec-driven', isPlanningComplete: true,
  artifactPaths: Object.fromEntries([['proposal', 'proposal.md'], ['design', 'design.md'], ['tasks', 'tasks.md']].map(([k, f]) => { const abs = join(wt, 'openspec/changes', name, f); return [k, {outputPath: f, resolvedOutputPath: abs, existingOutputPaths: [abs]}]; }))});
let fixtures = 0;
function scratchExecution({name = 'alpha', tasks = TASKS, design = '# Design\n\n## Self-check\nChecked the design against the proposal.\n'} = {}) {
  const dir = join(TMP, `fx-${++fixtures}`), repo = join(dir, 'repo');
  mkdirSync(repo, {recursive: true});
  G(repo, ['init', '-q', '-b', 'main']); writeFileSync(join(repo, 'README.md'), 'scratch\n'); writeFileSync(join(repo, 'a.txt'), 'a\n'); writeFileSync(join(repo, 'b.txt'), 'b\n');
  G(repo, ['add', '.']); G(repo, ['commit', '-qm', 'base']);
  writeFileSync(join(repo, '.git/info/exclude'), '/.osgk-worktrees/\n');
  const wt = join(repo, '.osgk-worktrees', name), F = join(wt, 'openspec/changes', name), rel = f => `openspec/changes/${name}/${f}`;
  G(repo, ['worktree', 'add', '-q', '-b', `change/${name}`, wt, 'main']);
  mkdirSync(F, {recursive: true});
  const commit = (files, message) => {
    for (const [p, text] of Object.entries(files)) { const abs = join(wt, p); mkdirSync(dirname(abs), {recursive: true}); writeFileSync(abs, text); }
    G(wt, ['add', '-A']); G(wt, ['commit', '-qm', message, '--allow-empty']); return G(wt, ['rev-parse', 'HEAD']).trim();
  };
  const ledger = () => readFileSync(join(F, 'ledger.md'), 'utf8');
  let entries = 1;
  const ap = commit({[rel('proposal.md')]: '## Why\nBecause.\n', [rel('design.md')]: design, [rel('ledger.md')]: ORIGIN(name)}, trailers('change.propose', 'meaning written', name));
  const plan = commit({[rel('tasks.md')]: tasks}, trailers('change.write', 'plan written', name, ['Osgk-Readiness: pass']));
  const passed = commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.planning', 'plan passed', plan, 'execution-approved: yes\n')}, trailers('review.planning', 'plan passed', name));
  const os = fakeOpenspec(join(dir, 'os'));
  const boxes = text => text.split('\n').filter(l => /^\s*- \[( |x|X)\] /.test(l)), done = text => boxes(text).filter(l => /\[(x|X)\]/.test(l)).length;
  const sync = () => { const t = readFileSync(join(F, 'tasks.md'), 'utf8'); os.set({status: {[name]: statusOf(wt, name)}, apply: {[name]: {changeName: name, progress: {total: boxes(t).length, complete: done(t), remaining: boxes(t).length - done(t)}, tasks: []}}}); };
  sync();
  const fx = {dir, repo, wt, F, name, os, rel, ap, plan, passed, commit, ledger, sync, env: {OSGK_OPENSPEC_CLI: os.bin}};
  // An evidence entry for each named task, ticked, with the files it changed: the route `tasks done`'s commit.
  fx.deliver = (taskIds, files = {}) => {
    let t = readFileSync(join(F, 'tasks.md'), 'utf8'), l = ledger();
    for (const id of taskIds) { t = t.replace(`- [ ] ${id} `, `- [x] ${id} `); l += EVIDENCE(name, ++entries, id); }
    const c = commit({...files, [rel('tasks.md')]: t, [rel('ledger.md')]: l}, trailers('change.execute', 'tasks done', name)); sync(); return c;
  };
  // A revised plan: tasks.md rewritten by change.write, then passed again.
  fx.revise = newTasks => { const p = commit({[rel('tasks.md')]: newTasks}, trailers('change.write', 'plan written', name, ['Osgk-Readiness: pass']));
    const q = commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.planning', 'plan passed', p, 'execution-approved: yes\n')}, trailers('review.planning', 'plan passed', name)); sync(); return {plan: p, passed: q}; };
  // A review.delivery entry naming the delivery commit it reviewed, left by `route`.
  fx.review = (delivery, route = 'findings') => commit({[rel('ledger.md')]: ledger() + REVIEW(name, ++entries, 'review.delivery', route, delivery).replace('subject: specs and tasks', 'subject: implementation')}, trailers('review.delivery', route, name));
  fx.evidence = (task, o) => EVIDENCE(name, ++entries, task, o);
  return fx;
}

// ---- the stand-in session (check-actions' forms): a fixture session file with a stored state, and its request folder made ready
const A = await imp('bin/lib/session-adapter.mjs'), D = await imp('bin/lib/delivery.mjs'), AC = await imp('bin/action.mjs');
function fixtureSession(dir, {cwd, reference, states = []}) {
  mkdirSync(dir, {recursive: true});
  const lines = [{type: 'session', version: 3, id: reference, timestamp: '2026-11-23T00:00:00.000Z', cwd}];
  let parent = null, n = 0;
  const add = e => { const i = `e${++n}`; lines.push({...e, id: i, parentId: parent}); parent = i; };
  add({type: 'message', message: {role: 'user', content: 'hello'}});
  for (const st of states) add({type: 'custom', customType: 'osgk.session', data: {schema: 'osgk-session/v1', reference, ...st}});
  const file = join(dir, `2026-11-23T00-00-00-000Z_${reference}.jsonl`);
  writeFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
  return file;
}
let sessionsMade = 0;
// A session in `fx`'s worktree with the label `label` and the profile `profile`: {env, me}.
function session(fx, {label = {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'review.planning'}, profile = 'planner'} = {}) {
  const ref = `sess-x-${++sessionsMade}`, dir = join(TMP, `sessions-${sessionsMade}`);
  const env = {OSGK_OPENSPEC_CLI: fx.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd: fx.wt, reference: ref, states: label ? [{label, profile}] : []}), TMPDIR: join(TMP, 'labelled-tmp')};
  const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
  return {env, me: A.caller(env)};
}
const none = () => ({planner: null, sessions: []});
const startExec = (fx, s, o = {}) => { try { return AC.start({action: 'change.execute', slug: fx.name, cwd: o.cwd ?? fx.wt, env: s.env, me: s.me, find: o.find ?? none}); } catch (e) { return {error: e.message}; } };
const cardOf = s => { const dir = A.requestDir(s.me.reference, s.env); return readFileSync(join(dir, D.newestCard(dir)), 'utf8'); };
const runBlockOf = s => { const k = cardOf(s), i = k.indexOf('<!-- run block -->'); return k.slice(i, k.indexOf('\nroutes:', i)); };
// What a refusal must leave unchanged: refs, HEAD, the index and worktree, and the session's request folder (its log).
const unchanged = (fx, s) => JSON.stringify([G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']), G(fx.wt, ['rev-parse', 'HEAD']), G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']), G(fx.wt, ['ls-files', '-s']),
  s ? readdirSync(A.requestDir(s.me.reference, s.env)).sort() : null, s ? readFileSync(s.env.PI_SESSION_FILE, 'utf8') : null]);

// Group 1: the fixture builder itself.
await group(1, 'the fixture: a change at plan passed with its plan commit, review entry and a fake OpenSpec CLI', async () => {
  const p = [], fx = scratchExecution();
  const {planCommitOf} = await imp('bin/lib/change-start.mjs');
  expect(p, planCommitOf(fx.repo, fx.name)?.commit === fx.plan, 'planCommitOf does not find the plan commit');
  const subjects = G(fx.wt, ['log', '--format=%s', 'main..HEAD']).trim().split('\n');
  expect(p, subjects.join('|') === 'plan passed|plan written|meaning written', `unexpected history: ${subjects.join('|')}`);
  expect(p, /route: plan passed/.test(fx.ledger()) && fx.ledger().includes(`reviewed commit: ${fx.plan}`), 'the review entry does not name the plan commit');
  // plan passed's reviewed-commit check (C5 task 11.2, run b-l2: an entry reading "Reviewed commit d3fcfdf88;" was committed
  // by the route, and change.execute then refused no-plan-passed)
  const {reviewedPlanRefusal} = await imp('bin/lib/execute.mjs'), {parseRecord} = await imp('bin/lib/records.mjs');
  const entryWith = line => parseRecord(`# 9 · review\n\nentry: 9\nkind: review\nrecord: change-ledger\naction: review.planning\nroute: plan passed\n\n## Coverage and rigor\n${line}\n`).entries[0];
  expect(p, reviewedPlanRefusal({repo: fx.repo, name: fx.name, drafted: entryWith(`reviewed commit: ${fx.plan}`)}) === null && reviewedPlanRefusal({repo: fx.repo, name: fx.name, drafted: entryWith(`reviewed commit: ${fx.plan.slice(0, 9)}`)}) === null, 'plan passed refuses an entry that names the plan commit');
  const bad = [entryWith(`Reviewed commit ${fx.plan.slice(0, 9)}; no baseline.`), entryWith('reviewed commit: 0000000')].map(e => reviewedPlanRefusal({repo: fx.repo, name: fx.name, drafted: e})?.refusal ?? '');
  expect(p, /^reviewed-commit \(retry-safe\): [^\n]*has no line "reviewed commit: <sha>"/.test(bad[0]) && /^reviewed-commit \(retry-safe\): [^\n]*names the reviewed commit 0000000, not the plan commit/.test(bad[1]) && bad.every(b => b.includes(`reviewed commit: ${fx.plan}`)), `plan passed's reviewed-commit refusals: ${bad.join(' | ').slice(0, 400)}`);
  const st = spawnSync(fx.os.bin, ['instructions', 'apply', '--change', fx.name, '--json'], {encoding: 'utf8'});
  expect(p, JSON.parse(st.stdout).progress.total === 3, 'the fake CLI does not count three tasks');
  const d = fx.deliver(['1.1', '1.2', '1.3'], {'a.txt': 'a2\n'});
  expect(p, /Osgk-Route: tasks done/.test(G(fx.wt, ['log', '-1', '--format=%B', d])), 'deliver makes no tasks done commit');
  expect(p, JSON.parse(spawnSync(fx.os.bin, ['instructions', 'apply', '--change', fx.name, '--json'], {encoding: 'utf8'}).stdout).progress.complete === 3, 'the fake CLI does not follow the ticks');
  expect(p, G(fx.wt, ['status', '--porcelain']).trim() === '', 'the fixture leaves the worktree dirty');
  return p;
});

// Group 2: git-changes (Automated Evidence 6): the porcelain paths with their statuses; nothing written.
await group(2, 'git-changes: porcelain paths with their statuses, untracked files listed one by one, nothing written', async () => {
  const p = [], fx = scratchExecution();
  writeFileSync(join(fx.wt, 'a.txt'), 'changed\n'); mkdirSync(join(fx.wt, 'new'), {recursive: true}); writeFileSync(join(fx.wt, 'new/one.txt'), '1\n'); writeFileSync(join(fx.wt, 'new/two.txt'), '2\n');
  G(fx.wt, ['rm', '-q', 'b.txt']);
  const before = G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']) + G(fx.wt, ['rev-parse', 'HEAD']);
  const r = nodeRun('bin/git-changes.mjs', ['--json'], {cwd: fx.wt});
  expect(p, r.status === 0, `exit ${r.status}: ${r.err}`);
  const got = JSON.parse(r.out).changes.map(c => `${c.status}|${c.path}`).sort();
  expect(p, JSON.stringify(got) === JSON.stringify([' M|a.txt', '??|new/one.txt', '??|new/two.txt', 'D |b.txt'].sort()), `paths: ${JSON.stringify(got)}`);
  const t = nodeRun('bin/git-changes.mjs', ['--repo', fx.wt]);
  expect(p, /changed and untracked paths \(4\):/.test(t.out) && /\?\? new\/one\.txt/.test(t.out), `text form: ${t.out.slice(0, 200)}`);
  expect(p, before === G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']) + G(fx.wt, ['rev-parse', 'HEAD']), 'git-changes changed the worktree or HEAD');
  G(fx.wt, ['reset', '-q', '--hard']); G(fx.wt, ['clean', '-qfd']);
  expect(p, JSON.parse(nodeRun('bin/git-changes.mjs', ['--json'], {cwd: fx.wt}).out).changes.length === 0, 'a clean worktree lists changes');
  return p;
});

// Group 3: review-baseline (Automated Evidence 6).
const baseline = (fx, extra = []) => { const r = nodeRun('bin/review-baseline.mjs', [fx.name, '--json', ...extra], {cwd: fx.wt}); return r.status === 0 ? JSON.parse(r.out) : {error: r.err.trim(), status: r.status}; };
const state = fx => G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']) + G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']);
await group(3, 'review-baseline: the plan commit for a first delivery, the changed paths, recordsOnly, nothing written', async () => {
  const p = [], fx = scratchExecution();
  const none = baseline(fx);
  expect(p, none.baseline === fx.plan && none.delivery === null && none.recordsOnly === null, `before a delivery: ${JSON.stringify(none)}`);
  const d = fx.deliver(['1.1', '1.2', '1.3'], {'a.txt': 'a2\n', 'docs/x.md': 'x\n'});
  const s0 = state(fx), r = baseline(fx);
  expect(p, r.kind === 'first delivery' && r.baseline === fx.plan && r.delivery === d, `baseline ${r.baseline}, delivery ${r.delivery}: ${r.error ?? ''}`);
  expect(p, JSON.stringify(r.paths) === JSON.stringify(['a.txt', 'docs/x.md', fx.rel('ledger.md'), fx.rel('tasks.md')]), `paths: ${JSON.stringify(r.paths)}`);
  expect(p, r.recordsOnly === true, 'recordsOnly is not true at the delivery commit itself');
  fx.commit({[fx.rel('ledger.md')]: fx.ledger() + '\n', [fx.rel('units/1.1.md')]: 'entry: 1\n'}, 'records');
  expect(p, baseline(fx).recordsOnly === true, 'recordsOnly is not true after only ledger.md and units/ changed');
  fx.commit({'b.txt': 'b2\n'}, 'more work');
  expect(p, baseline(fx).recordsOnly === false, 'recordsOnly is not false after a code file changed');
  const s1 = state(fx); baseline(fx); nodeRun('bin/review-baseline.mjs', [fx.name], {cwd: fx.wt});
  expect(p, s1 === state(fx) && s0 !== s1, 'review-baseline changed a ref or the worktree');
  const t = nodeRun('bin/review-baseline.mjs', [fx.name], {cwd: fx.repo});
  expect(p, t.status === 0 && /review baseline \(first delivery\)/.test(t.out) && t.out.includes(`- a.txt`), `text form from the main checkout: ${t.err || t.out.slice(0, 200)}`);
  const miss = baseline({...fx, name: 'nothing'});
  expect(p, miss.status === 1 && /^no-change \(stop\)/.test(miss.error), `no change: ${JSON.stringify(miss)}`);
  return p;
});
await group(4, 'review-baseline: a mid-run plan revision keeps the earliest plan passed\'s plan commit; a correction uses the last reviewed delivery', async () => {
  const p = [], fx = scratchExecution();
  fx.commit({'a.txt': 'early work\n', [fx.rel('ledger.md')]: fx.ledger() + fx.evidence('1.1')}, 'work before the revision');
  const rev = fx.revise(TASKS.replace('Change b.', 'Change b differently.'));
  const d = fx.deliver(['1.1', '1.2', '1.3'], {'b.txt': 'b2\n'});
  const r = baseline(fx);
  expect(p, r.baseline === fx.plan && r.baseline !== rev.plan, `after a revision the baseline is ${r.baseline}, not the first plan commit ${fx.plan}`);
  expect(p, r.paths.includes('a.txt') && r.paths.includes('b.txt'), `work delivered before the revision left the diff: ${JSON.stringify(r.paths)}`);
  fx.review(d, 'findings');
  fx.commit({'b.txt': 'b3\n'}, 'correction work');
  const d2 = fx.deliver([], {});
  const c = baseline(fx);
  expect(p, c.kind === 'correction' && c.baseline === d && c.delivery === d2, `correction: ${JSON.stringify({kind: c.kind, baseline: c.baseline, delivery: c.delivery, error: c.error})}`);
  expect(p, JSON.stringify(c.paths) === JSON.stringify(['b.txt', fx.rel('ledger.md')]), `correction paths: ${JSON.stringify(c.paths)}`);
  const none = scratchExecution({name: 'beta'});
  G(none.wt, ['reset', '-q', '--hard', 'HEAD~1']);
  const np = baseline(none);
  expect(p, np.status === 1 && /^no-plan-passed \(stop\)/.test(np.error), `no plan passed: ${JSON.stringify(np)}`);
  return p;
});

// Group 5: change.execute's admission in D2's order, and the label move (task 5.1).
await group(5, 'change.execute admission: no-change, no-plan-passed, plan-moved, preflight-failed, status-unreadable, wrong-checkout; the label moves, profile kept; nothing written on refusal', async () => {
  const p = [];
  const refused = (what, fx, s, re, o) => { const before = unchanged(fx, s), r = startExec(fx, s, o);
    expect(p, r.error && re.test(r.error), `${what}: ${r.error ?? r.output?.slice(0, 160)}`); expect(p, before === unchanged(fx, s), `${what}: the refusal changed a ref, HEAD, the index, the worktree or the session log`); };
  let fx = scratchExecution(), s = session(fx, {label: null});
  refused('no-change', {...fx, name: 'other'}, s, /^no-change \(stop\): there is no branch change\/other/);
  fx = scratchExecution(); G(fx.wt, ['reset', '-q', '--hard', 'HEAD~1']); s = session(fx);
  refused('no-plan-passed', fx, s, /^no-plan-passed \(stop\): no review\.planning entry with route "plan passed" reviewed the current plan commit/);
  fx = scratchExecution(); fx.commit({[fx.rel('tasks.md')]: TASKS.replace('Change a.', 'Change a twice.')}, trailers('change.write', 'plan written', fx.name, ['Osgk-Readiness: pass'])); s = session(fx);
  refused('no-plan-passed after a new plan commit', fx, s, /^no-plan-passed \(stop\)/);
  fx = scratchExecution(); fx.commit({[fx.rel('design.md')]: '# Design\nmoved\n'}, 'design edited'); s = session(fx);
  refused('plan-moved (committed design)', fx, s, /^plan-moved \(stop\): openspec\/changes\/alpha\/design\.md changed after the plan commit/);
  fx = scratchExecution(); writeFileSync(join(fx.F, 'tasks.md'), TASKS + '- [ ] 1.4 Sneaked in. Proof: none.\n'); s = session(fx);
  refused('plan-moved (a task added in the worktree)', fx, s, /^plan-moved \(stop\): openspec\/changes\/alpha\/tasks\.md/);
  fx = scratchExecution(); fx.os.set({version: '1.0.0'}); s = session(fx);
  refused('preflight-failed', fx, s, /^preflight-failed \(stop\)/);
  fx = scratchExecution(); fx.os.set({status: {alpha: {changeName: 'alpha', schemaName: 'spec-driven', isPlanningComplete: true, artifactPaths: {tasks: {outputPath: 'tasks.md'}}}}}); s = session(fx);
  refused('status-unreadable', fx, s, /^status-unreadable \(stop\)/);
  fx = scratchExecution(); s = session(fx);
  refused('wrong-checkout', fx, s, /^wrong-checkout \(stop\): this command runs in .* change\.execute for change alpha runs in the change's worktree/, {cwd: fx.repo});
  // admitted: ticks and records after the plan commit are allowed; the label moves to change.execute with the profile kept
  fx = scratchExecution(); s = session(fx, {profile: 'planner'});
  writeFileSync(join(fx.F, 'tasks.md'), TASKS.replace('- [ ] 1.1', '- [x] 1.1')); appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1'));
  let r = startExec(fx, s);
  expect(p, !r.error, `admitted with a tick and an entry in the worktree: ${r.error}`);
  const st = A.currentState(s.me, s.env).state;
  expect(p, st?.label?.action === 'change.execute' && st?.label?.target === 'change alpha' && st?.profile === 'planner', `the label did not move with the profile kept: ${JSON.stringify(st?.label)} ${st?.profile}`);
  // an executor session beside an open planner session is admitted; a planner session elsewhere refuses a planner
  fx = scratchExecution(); s = session(fx, {profile: 'executor'});
  r = startExec(fx, s, {find: () => ({planner: 'sess-planner', sessions: []})});
  expect(p, !r.error && A.currentState(s.me, s.env).state?.profile === 'executor', `an executor beside the planner: ${r.error}`);
  s = session(fx, {profile: 'planner'});
  r = startExec(fx, s, {find: () => ({planner: 'sess-planner', sessions: []})});
  expect(p, /^planner-session-open/.test(r.error ?? ''), `a second planner session: ${r.error ?? 'admitted'}`);
  return p;
});

// Group 6: the run block and the re-entry reading (task 5.2, Automated Evidence 2).
const SIX = '# Tasks\n\n## 1. Work\n\n' + ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8'].map(i => `- [ ] ${i} Task ${i}. Proof: node -e 1. Depends on: none. Independent: yes.\n`).join('') + '- [ ] 1.9 Task 1.9. Proof: node -e 1. Depends on: 1.1. Isolated: yes.\n';
const stateOf = (block, id) => (new RegExp(`^- ${id.replace('.', '\\.')} (\\S+):`, 'm').exec(block) ?? [])[1] ?? null;
await group(6, 'the run block: the re-entry reading for each state; the tasks\' notes; the chain, plan.progress, git-changes and follow-ups; the change\'s workers waited for or collected', async () => {
  const p = [];
  let fx = scratchExecution({tasks: SIX}), s = session(fx);
  let r = startExec(fx, s), b = r.error ? '' : runBlockOf(s);
  expect(p, !r.error, `a first entry: ${r.error}`);
  expect(p, /re-entry reading \(9 tasks; open 9\):/.test(b), `a first entry has every task open: ${b.slice(b.indexOf('re-entry'), b.indexOf('re-entry') + 120)}`);
  for (const [what, re] of [['the chain at the plan commit', new RegExp(`the chain at the plan commit ${fx.plan.slice(0, 9)}:`)], ['the chain at the tip', /the chain at the tip [0-9a-f]{9} \(the ledger's/], ['plan.progress', /plan\.progress: 0 of 9 ticked; total 9, complete 0/],
    ['git-changes', /git-changes: changed and untracked paths: none/], ['follow-ups', /follow-ups for change alpha \(osgk follow-up list --for "change alpha"\): none open/],
    ['the tasks\' notes', /- 1\.9 · Depends on: 1\.1 · Independent: not given · Isolated: yes/], ['the sessions', /executor and worker sessions of change alpha .*: none/]])
    expect(p, re.test(b), `the run block lacks ${what}`);
  // each state at re-entry
  fx = scratchExecution({tasks: SIX});
  const E = (task, o) => fx.evidence(task, o);
  let t = SIX.replace('- [ ] 1.5', '- [x] 1.5').replace('- [ ] 1.6', '- [x] 1.6').replace('- [ ] 1.7', '- [x] 1.7');
  fx.commit({[fx.rel('tasks.md')]: t, [fx.rel('ledger.md')]: fx.ledger() + E('1.5') + E('1.7', {verification: 'failed: the proof did not run'})}, 'ticks');
  appendFileSync(join(fx.F, 'ledger.md'), E('1.1', {verification: ''}) + E('1.3') + E('1.4', {outcome: 'blocked', verification: ''}) + E('1.8', {outcome: 'partly done', verification: ''}));
  mkdirSync(join(fx.F, 'units'), {recursive: true}); writeFileSync(join(fx.F, 'units', '1.2.md'), E('1.2', {verification: ''}).replace(/^\n---\n\n/, ''));
  s = session(fx); const before = readFileSync(join(fx.F, 'tasks.md'), 'utf8');
  r = startExec(fx, s); b = r.error ? '' : runBlockOf(s);
  expect(p, !r.error, `re-entry: ${r.error}`);
  for (const [id, want] of [['1.1', 'verify'], ['1.2', 'verify'], ['1.3', 'tick-ready'], ['1.4', 'blocked'], ['1.8', 'blocked'], ['1.5', 'done'], ['1.6', 'discrepancy'], ['1.7', 'discrepancy'], ['1.9', 'open']])
    expect(p, stateOf(b, id) === want, `task ${id}: ${stateOf(b, id)}, not ${want}`);
  expect(p, /- 1\.2 verify: entry \d+ \(units\/1\.2\.md\)/.test(b), 'a unit file\'s drafted entry is not read');
  expect(p, /- 1\.4 blocked: .*plan-executable, not to verify-units/.test(b), 'blocked does not go to plan-executable');
  expect(p, /- 1\.6 discrepancy: .*never untick/.test(b) && readFileSync(join(fx.F, 'tasks.md'), 'utf8') === before, 'a discrepancy was unticked or not named');
  expect(p, /git-changes: changed and untracked paths \(2\):/.test(b), `git-changes does not list the drafts: ${(/git-changes: [^\n]*/.exec(b) ?? [''])[0]}`);
  // a revised plan: frozen, revert, superseded
  fx = scratchExecution({tasks: SIX});
  fx.commit({[fx.rel('tasks.md')]: SIX.replace('- [ ] 1.1', '- [x] 1.1'), [fx.rel('ledger.md')]: fx.ledger() + E('1.1') + E('1.2', {verification: ''}).replace('## Result\npassed', '## Result\nsuperseded by the plan revision at entry 9')}, 'tick 1.1; 1.2 stopped');
  fx.revise(SIX.replace('- [ ] 1.1', '- [x] 1.1') + '\n## 2. Unwind 1.2\n\n- [ ] 2.1 Unwind the stopped edit. Proof: node -e 1. Depends on: none.\n');
  s = session(fx); r = startExec(fx, s); b = r.error ? '' : runBlockOf(s);
  expect(p, !r.error, `revised: ${r.error}`);
  for (const [id, want] of [['1.1', 'frozen'], ['2.1', 'revert'], ['1.2', 'superseded'], ['1.3', 'open']]) expect(p, stateOf(b, id) === want, `revised, task ${id}: ${stateOf(b, id)}, not ${want}`);
  expect(p, /revised: 2 plan commits/.test(b), 'the revision is not named');
  // the change's worker sessions (the fake harness's find): a running one waited for, an idle one collected, a closed one read from its file
  fx = scratchExecution({tasks: SIX}); s = session(fx);
  const ws = [{reference: 'w-run', profile: 'worker', unit: '1.1', state: 'running'}, {reference: 'w-idle', profile: 'worker', unit: '1.2,1.3', state: 'idle'}, {reference: 'w-closed', profile: 'worker', unit: '1.4', state: 'closed'}, {reference: 'p', profile: 'planner', state: 'idle'}];
  r = startExec(fx, s, {find: () => ({planner: null, sessions: ws})}); b = r.error ? '' : runBlockOf(s);
  expect(p, /- w-run · worker · unit 1\.1 · running · wait for it \(osgk session wait\), then the record check, before its unit is read; do not hand its unit out again/.test(b), 'the running worker is not waited for');
  expect(p, /- w-idle · worker · unit 1\.2,1\.3 · idle · collect it: the record check, then read its unit; do not hand its unit out again/.test(b), 'the idle worker is not collected');
  expect(p, /- w-closed · worker · unit 1\.4 · closed · closed: read its unit from its unit file only/.test(b) && !/- p · planner/.test(b), 'the closed worker or the planner is shown wrongly');
  // the marks
  const owner = spawnSync(process.execPath, [join(K, 'bin/trace.mjs'), 'owner'], {encoding: 'utf8', cwd: join(K, '..')}).stdout;
  expect(p, !/`change\.execute` are-the-tasks-done 1–11/.test(owner), 'trace.mjs owner still lists are-the-tasks-done 1–11');
  return p;
});

// Group 7: --tick (task 5.3, Automated Evidence 3).
await group(7, '--tick: worker-cannot-tick, no-evidence, not-verified, already-ticked leave tasks.md unchanged; a success ticks one box, prints the counts, commits nothing', async () => {
  const p = [], fx = scratchExecution({tasks: SIX});
  const ex = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'}, profile: 'executor'});
  const wk = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'worker'});
  const T = join(fx.F, 'tasks.md');
  const run = (s, task) => { const cwd = process.cwd(); process.chdir(fx.wt); try { return AC.tickCommand({action: 'change.execute', rest: ['alpha', '--tick', task], ti: 1, env: s.env, me: s.me, cwd: fx.wt}); } catch (e) { return {error: e.message}; } finally { process.chdir(cwd); } };
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.2', {verification: ''}) + fx.evidence('1.3'));
  writeFileSync(T, readFileSync(T, 'utf8').replace('- [ ] 1.4', '- [x] 1.4'));
  for (const [what, s, task, re] of [['worker-cannot-tick', wk, '1.3', /^worker-cannot-tick \(stop\)/], ['no-evidence', ex, '1.1', /^no-evidence \(retry-safe\)/], ['not-verified', ex, '1.2', /^not-verified \(retry-safe\)/], ['already-ticked', ex, '1.4', /^already-ticked \(stop\)/]]) {
    const before = readFileSync(T, 'utf8'), head = G(fx.wt, ['rev-parse', 'HEAD']), r = run(s, task);
    expect(p, r.error && re.test(r.error), `${what}: ${r.error ?? r.out}`);
    expect(p, readFileSync(T, 'utf8') === before && G(fx.wt, ['rev-parse', 'HEAD']) === head, `${what}: tasks.md or HEAD changed`);
  }
  const before = readFileSync(T, 'utf8'), head = G(fx.wt, ['rev-parse', 'HEAD']), r = run(ex, '1.3'), after = readFileSync(T, 'utf8');
  expect(p, !r.error && /ticked 1\.3 .*nothing committed/.test(r.out) && /plan\.progress: 2 of 9 ticked/.test(r.out), `the tick: ${r.error ?? r.out}`);
  const diff = before.split('\n').filter((l, i) => l !== after.split('\n')[i]);
  expect(p, diff.length === 1 && diff[0].startsWith('- [ ] 1.3') && after.includes('- [x] 1.3'), `the tick changed other lines: ${diff.join(' | ')}`);
  expect(p, G(fx.wt, ['rev-parse', 'HEAD']) === head, 'the tick committed');
  // task 11.7 (a): the change name omitted, taken from the session's label; no label, or a label naming an idea, still refuses
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.5'));
  const bare = (s, me = s.me) => { const cwd = process.cwd(); process.chdir(fx.wt); try { return AC.tickCommand({action: 'change.execute', rest: ['--tick', '1.5'], ti: 0, env: s.env, me, cwd: fx.wt}); } catch (e) { return {error: e.message}; } finally { process.chdir(cwd); } };
  const idea = session(fx, {label: {mode: 'GOVERNED', target: 'idea one', action: 'idea.intent'}, profile: 'planner'});
  let b0 = readFileSync(T, 'utf8'), rb = bare(idea);
  expect(p, /^change\.execute needs one change name: this session's label names idea one, not a change\n/.test(rb.error ?? '') && readFileSync(T, 'utf8') === b0, `a tick with no name under an idea label: ${rb.error ?? rb.out}`);
  rb = bare(ex, {reference: null});
  expect(p, /^change\.execute needs one change name: this session has no label to take it from\n/.test(rb.error ?? '') && readFileSync(T, 'utf8') === b0, `a tick with no name and no session: ${rb.error ?? rb.out}`);
  rb = bare(ex);
  expect(p, !rb.error && /ticked 1\.5 .*nothing committed/.test(rb.out) && readFileSync(T, 'utf8').includes('- [x] 1.5'), `a tick with the name from the label: ${rb.error ?? rb.out}`);
  let rm; try { rm = AC.main(['review.delivery'], idea.env); } catch (e) { rm = {error: e.message}; }
  expect(p, /^review\.delivery needs one change name: this session's label names idea one, not a change\n/.test(rm.error ?? ''), `review.delivery with no name under an idea label: ${rm.error ?? rm.out?.slice(0, 120)}`);
  // Change Review round 1 (RF7): review.delivery and execute.worker take the name from a change label, including the planner
  // after `tasks done` (its label in review.delivery for the change) and the executor that hands out a worker
  const named = (action, s) => { try { return AC.nameFromLabel(action, s.env, 'usage', s.me); } catch (e) { return {error: e.message}; } };
  const afterDone = session(fx, {label: {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'review.delivery'}, profile: 'planner'});
  let nm = named('review.delivery', afterDone);
  expect(p, nm === fx.name, `review.delivery's name from the planner's label after tasks done: ${JSON.stringify(nm)}`);
  nm = named('execute.worker', ex);
  expect(p, nm === fx.name, `execute.worker's name from the executor's label: ${JSON.stringify(nm)}`);
  return p;
});

// Group 8: execute.worker here (task 6.1): the packet, record-header commands; return refuses reports-missing, then returns.
const EX = {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'};
const startWorker = (fx, s, unit, o = {}) => { try { return AC.start({action: 'execute.worker', slug: fx.name, unit, cwd: fx.wt, env: s.env, me: s.me, find: o.find ?? none}); } catch (e) { return {error: e.message}; } };
const ret = (fx, s, o = {}) => { try { return AC.route({action: 'execute.worker', routeName: 'return', cwd: fx.wt, env: s.env, me: s.me, find: o.find ?? none, launch: o.launch}); } catch (e) { return {error: e.message}; } };
await group(8, 'execute.worker here: the start block with the packet and record-header commands; return refuses reports-missing, returns a complete unit, commits nothing', async () => {
  const p = [], fx = scratchExecution({tasks: SIX}), s = session(fx, {label: EX, profile: 'executor'});
  let r = startWorker(fx, s, '1.1,1.7');
  const k = r.error ? '' : cardOf(s);
  expect(p, !r.error, `start: ${r.error}`);
  for (const [what, re] of [['the packet heading', /## The packet: unit 1\.1,1\.7/], ['the record-header command', /\.\/osgk record-header --file openspec\/changes\/alpha\/ledger\.md --record change-ledger --kind evidence/], ['task 1.1 (1/2)', /### Task 1\.1 \(1\/2\)\n\ntask: Task 1\.1\. Proof: node -e 1\./], ['the proof', /proof: node -e 1/], ['task 1.7 (2/2)', /### Task 1\.7 \(2\/2\)/], ['the envelope', /effect envelope \(design\.md\):/]])
    expect(p, re.test(k), `the start block lacks ${what}`);
  const st = A.currentState(s.me, s.env).state;
  expect(p, st?.label?.action === 'execute.worker' && st?.unit === '1.1,1.7' && st?.profile === 'executor', `the state: ${JSON.stringify(st)}`);
  expect(p, /^no-such-task/.test(startWorker(fx, session(fx, {label: EX, profile: 'executor'}), '4.4').error ?? ''), 'an unknown task is admitted');
  const head = G(fx.wt, ['rev-parse', 'HEAD']);
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1', {verification: ''}));
  r = ret(fx, s);
  expect(p, /^reports-missing \(retry-safe\): task 1\.7 of unit 1\.1,1\.7/.test(r.error ?? ''), `reports-missing: ${r.error ?? r.output}`);
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.7', {outcome: 'blocked', verification: ''}));
  r = ret(fx, s);
  expect(p, !r.error && /unit 1\.1,1\.7, 1\.1 done \(entry \d+\), 1\.7 blocked/.test(r.output) && /here: the label is back in change\.execute/.test(r.output), `the return: ${r.error ?? r.output?.slice(0, 300)}`);
  expect(p, A.currentState(s.me, s.env).state?.label?.action === 'change.execute' && G(fx.wt, ['rev-parse', 'HEAD']) === head, 'the label is not back, or something was committed');
  return p;
});

// Group 9: execute.worker apart (task 6.2): the unit file, the return to change.execute, the record check and a worker stopped
// without returning.
await group(9, 'execute.worker apart: entries in the unit file, the return to change.execute; the record check\'s lines; a worker stopped without returning is blocked', async () => {
  const p = [], fx = scratchExecution({tasks: SIX});
  const w = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'worker'});
  let r = startWorker(fx, w, '1.1,1.2'); const k = r.error ? '' : cardOf(w);
  expect(p, !r.error && /--file openspec\/changes\/alpha\/units\/1\.1\+1\.2\.md --record change-ledger --kind evidence/.test(k), `the worker's start: ${r.error ?? 'no unit-file command'}`);
  const U = join(fx.F, 'units', '1.1+1.2.md'); mkdirSync(join(fx.F, 'units'), {recursive: true});
  const claim = (task, path) => fx.evidence(task, {verification: ''}).replace('## Path or commit\nnone', `## Path or commit\n${path}`);
  writeFileSync(U, claim('1.1', 'a.txt').replace(/^\n---\n\n/, ''));
  const calls = [], launch = {doReturn: (argv) => { calls.push(argv); return {result: 'delivered', reference: 'exec-1'}; }};
  r = ret(fx, w, {launch});
  expect(p, /^reports-missing .*units\/1\.1\+1\.2\.md/.test(r.error ?? '') && !calls.length, `apart, reports-missing: ${r.error ?? r.output}`);
  appendFileSync(U, claim('1.2', 'c.txt'));
  r = ret(fx, w, {launch});
  expect(p, !r.error && /apart: return delivered exec-1/.test(r.output) && calls[0]?.includes('change.execute'), `apart, the return: ${r.error ?? r.output}`);
  // the record check: the worker's record wrote a.txt and b.txt; its entries claim a.txt and c.txt
  const rec = join(TMP, 'worker-record.jsonl');
  writeFileSync(rec, [{type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', name: 'write', arguments: {path: join(fx.wt, 'a.txt')}}, {type: 'toolCall', name: 'edit', arguments: {path: join(fx.wt, 'b.txt')}}, {type: 'toolCall', name: 'write', arguments: {path: join(fx.wt, 'openspec/changes/alpha/units/1.1+1.2.md')}}]}}].map(x => JSON.stringify(x)).join('\n') + '\n');
  const ex = session(fx, {label: EX, profile: 'executor'});
  const ws = [{reference: 'w-a', profile: 'worker', unit: '1.1,1.2', state: 'idle', file: rec}, {reference: 'w-b', profile: 'worker', unit: '1.3', state: 'closed'}];
  r = startExec(fx, ex, {find: () => ({planner: null, sessions: ws})}); const b = r.error ? '' : runBlockOf(ex);
  for (const [what, re] of [['the heading', /record check of w-a \(unit 1\.1,1\.2; osgk session read w-a, then git-changes\):/], ['written', /- written by its record \(write and edit calls; shell writes are not shown\): a\.txt, b\.txt\n/],
    ['claimed', /- claimed by its entries \(Path or commit\): a\.txt, c\.txt\n/], ['written, not claimed', /- written, not claimed: b\.txt\n/], ['claimed, not written', /- claimed, not written: c\.txt\n/], ['returned', /- returned: every task of the unit has an entry with an outcome/],
    ['the stopped worker', /record check of w-b \(unit 1\.3[^\n]*\n- its record cannot be read[^\n]*\n[^\n]*\n- stopped without returning: task 1\.3 has no entry with an outcome; a blocked return\. After a temporary cause \(a rate limit\) hand the unit to one fresh worker/]])
    expect(p, re.test(b), `the record check lacks ${what}: ${b.slice(b.indexOf('record check'), b.indexOf('record check') + 700)}`);
  // the wait prints it too (C5 task 11.2, run b-l2: the executor collected its workers by `session wait` and read their units
  // without the record check, which only a fresh `change.execute <name>` printed)
  const S = await imp('bin/session.mjs');
  const wr = S.workerRecordCheck('w-a', () => ({profile: 'worker', unit: '1.1,1.2', label: {target: 'change alpha', action: 'execute.worker'}, place: fx.wt, record: rec})) ?? '';
  expect(p, /^record check of w-a \(unit 1\.1,1\.2; osgk session read w-a, then git-changes\):\n- written by its record [^\n]*: a\.txt, b\.txt\n/.test(wr) && /- returned: every task of the unit has an entry with an outcome/.test(wr), `the wait's record check: ${wr.slice(0, 400) || 'none'}`);
  expect(p, S.workerRecordCheck('ex-1', () => ({profile: 'executor', label: {target: 'change alpha'}, place: fx.wt})) === null && S.workerRecordCheck('r-1', () => ({profile: 'worker', unit: '1.1', label: {target: 'idea one'}, place: fx.wt})) === null, 'the wait prints a record check for a session that is not a change\'s worker');
  const owner = spawnSync(process.execPath, [join(K, 'bin/trace.mjs'), 'owner'], {encoding: 'utf8', cwd: join(K, '..')}).stdout;
  expect(p, !/`change\.execute` (next-tasks|do-here) /.test(owner), 'trace.mjs owner still lists next-tasks or do-here');
  return p;
});

// Group 10: the fold (task 6.3): two unit files folded in task order, numbered on, removed; the result parses and validates.
await group(10, 'the fold: two unit files into the change ledger in task order, numbered on from the ledger, removed; check-records parses the result', async () => {
  const p = [], fx = scratchExecution({tasks: SIX}), R = await imp('bin/lib/records.mjs'), X = await imp('bin/lib/execute.mjs');
  const L = join(fx.F, 'ledger.md'), before = readFileSync(L, 'utf8'), last = Math.max(...[...before.matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1])));
  mkdirSync(join(fx.F, 'units'), {recursive: true});
  const one = (t, n) => fx.evidence(t, {verification: ''}).replace(/^\n---\n\n/, '').replace(/^entry: \d+$/m, `entry: ${n}`);
  writeFileSync(join(fx.F, 'units', '1.10.md'), one('1.8', 1));
  writeFileSync(join(fx.F, 'units', '1.2+1.3.md'), one('1.2', 1) + '\n---\n\n' + one('1.3', 2));
  const f = X.applyFold(fx.wt, 'alpha'), after = readFileSync(L, 'utf8'), es = R.parseRecord(after).entries;
  const tail = es.slice(-3).map(e => [R.numberOf(e), R.get(e, 'task')].join(':'));
  expect(p, f?.added === 3 && JSON.stringify(tail) === JSON.stringify([`${last + 1}:1.2`, `${last + 2}:1.3`, `${last + 3}:1.8`]), `the fold's order and numbers: ${JSON.stringify(tail)}`);
  expect(p, after.startsWith(before.trimEnd()), 'the earlier entries changed');
  expect(p, !existsSync(join(fx.F, 'units', '1.2+1.3.md')) && !existsSync(join(fx.F, 'units', '1.10.md')), 'the unit files were not removed');
  const errs = R.validateRecord(R.parseRecord(after), R.catalogue());
  expect(p, !errs.length, `the folded ledger does not validate: ${JSON.stringify(errs).slice(0, 300)}`);
  expect(p, X.foldUnits(fx.wt, 'alpha') === null, 'a second fold found unit files');
  return p;
});

// Group 11: execution-stop (task 7.1, Automated Evidence 4), with fake sessions.
await group(11, 'execution-stop: sessions closed; a stopped unit\'s own edits discarded and nothing else; shared and shell-written paths kept and listed; ticks and entries stand; superseded; the disposition line; nothing live, nothing changed; clean after the transition commit', async () => {
  const p = [], ES = await imp('bin/execution-stop.mjs'), fx = scratchExecution({tasks: SIX});
  // A session of the list with no record file is looked up through Paseo; the check names a stand-in that finds nothing (exit 1,
  // as `paseo inspect` of an unknown session), so no check call reaches the real Paseo CLI, which cost about 1.7 s a call.
  const noPaseo = join(TMP, 'no-paseo'); writeFileSync(noPaseo, '#!/bin/sh\nexit 1\n'); chmodSync(noPaseo, 0o755);
  const penv = {...process.env, OSGK_PASEO_CLI: noPaseo};
  // a committed tick and entry; a disposition entry naming task 1.2 (drafted in the ledger)
  fx.commit({[fx.rel('tasks.md')]: SIX.replace('- [ ] 1.1', '- [x] 1.1'), [fx.rel('ledger.md')]: fx.ledger() + fx.evidence('1.1')}, 'tick 1.1');
  const n = Math.max(...[...readFileSync(join(fx.F, 'ledger.md'), 'utf8').matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1;
  appendFileSync(join(fx.F, 'ledger.md'), `\n---\n\nentry: ${n}\nkind: review disposition\naction: review.dispose\nroute: correct plan\n\n## Disposition\n\nRevise task 1.2: the plan was wrong.\n`);
  // worker A (unit 1.2) wrote a.txt (own), new.txt (own, untracked) and shared.txt (claimed by worker B's drafted entry)
  // worker B (unit 1.3) is idle and wrote nothing recorded; shell.txt was written by no record
  writeFileSync(join(fx.wt, 'a.txt'), 'A edited\n'); writeFileSync(join(fx.wt, 'new.txt'), 'new\n'); writeFileSync(join(fx.wt, 'shared.txt'), 'shared\n'); writeFileSync(join(fx.wt, 'shell.txt'), 'shell\n');
  mkdirSync(join(fx.F, 'units'), {recursive: true});
  writeFileSync(join(fx.F, 'units', '1.2.md'), fx.evidence('1.2', {outcome: 'partly done', verification: ''}).replace(/^\n---\n\n/, ''));
  writeFileSync(join(fx.F, 'units', '1.3.md'), fx.evidence('1.3', {verification: ''}).replace(/^\n---\n\n/, '').replace('## Path or commit\nnone', '## Path or commit\nshared.txt'));
  const recA = join(TMP, 'stop-a.jsonl');
  writeFileSync(recA, JSON.stringify({type: 'message', message: {role: 'assistant', content: ['a.txt', 'new.txt', 'shared.txt'].map(f => ({type: 'toolCall', name: 'write', arguments: {path: join(fx.wt, f)}}))}}) + '\n');
  const ss = [{reference: 'exec-1', profile: 'executor', state: 'idle'}, {reference: 'w-a', profile: 'worker', unit: '1.2', state: 'running', file: recA}, {reference: 'w-b', profile: 'worker', unit: '1.3', state: 'idle'}, {reference: 'w-old', profile: 'worker', unit: '1.4', state: 'closed'}, {reference: 'plan', profile: 'planner', state: 'idle'}];
  const closed = [], tasksBefore = readFileSync(join(fx.F, 'tasks.md'), 'utf8'), b0 = readFileSync(join(fx.wt, 'b.txt'), 'utf8');
  // nothing live: nothing changes, and it says so
  const quiet = unchanged(fx);
  let r = ES.runStop({env: penv, name: 'alpha', disposition: String(n), cwd: fx.wt, find: () => ({sessions: ss.filter(s => s.state === 'closed' || s.profile === 'planner')}), close: ref => { closed.push(ref); return {ok: true}; }});
  expect(p, r.live === false && /nothing is executing, so nothing was changed/.test(r.output) && unchanged(fx) === quiet && !closed.length, `nothing live: ${r.output}`);
  r = ES.runStop({env: penv, name: 'alpha', disposition: String(n), cwd: fx.wt, find: () => ({sessions: ss}), close: ref => { closed.push(ref); return {ok: true}; }});
  expect(p, !r.refusal && JSON.stringify(closed) === JSON.stringify(['exec-1', 'w-a', 'w-b']), `closed: ${r.refusal ?? JSON.stringify(closed)}`);
  expect(p, readFileSync(join(fx.wt, 'a.txt'), 'utf8') === 'a\n' && !existsSync(join(fx.wt, 'new.txt')), 'the stopped unit\'s own edits were not discarded');
  expect(p, existsSync(join(fx.wt, 'shared.txt')) && existsSync(join(fx.wt, 'shell.txt')) && readFileSync(join(fx.wt, 'b.txt'), 'utf8') === b0, 'a shared, shell-written or other path was discarded');
  expect(p, JSON.stringify(r.discarded) === JSON.stringify(['a.txt', 'new.txt']) && JSON.stringify(r.shared) === JSON.stringify(['shared.txt']) && JSON.stringify(r.unattributed) === JSON.stringify(['shell.txt']), `the lists: ${JSON.stringify([r.discarded, r.shared, r.unattributed])}`);
  expect(p, readFileSync(join(fx.F, 'tasks.md'), 'utf8') === tasksBefore, 'a tick changed');
  const L = readFileSync(join(fx.F, 'ledger.md'), 'utf8');
  const e12 = L.split(/\n---\n/).find(b => /^task: 1\.2$/m.test(b)) ?? '', e13 = L.split(/\n---\n/).find(b => /^task: 1\.3$/m.test(b)) ?? '';
  expect(p, /^outcome: partly done$/m.test(e12) && new RegExp(`## Result\\nsuperseded by the plan revision at entry ${n}\\npassed`).test(e12), `the 1.2 entry: ${e12}`);
  expect(p, e13 && !/superseded/.test(e13), 'the 1.3 entry was marked superseded, or lost');
  expect(p, L.split(/\n---\n/).some(b => /^task: 1\.1$/m.test(b) && /^pass: proof rerun$/m.test(b)), 'the committed 1.1 entry changed');
  const disp = L.split(/\n---\n/).find(b => new RegExp(`^entry: ${n}$`, 'm').test(b)) ?? '';
  expect(p, new RegExp(`## Execution stop\\n\\nexecution stopped at ${G(fx.wt, ['rev-parse', 'HEAD']).trim().slice(0, 9)} \\(execution-stop at entry ${n}\\); stopped units: 1\\.2; 1\\.3; sessions closed: exec-1 \\(executor\\), w-a \\(worker\\), w-b \\(worker\\)`).test(disp)
    && /kept, shared with another unit's drafted entry [^:]*: shared\.txt/.test(disp) && /kept, not attributed by a record [^:]*: shell\.txt/.test(disp) && /discarded \(the stopped units' own edits\): a\.txt, new\.txt/.test(disp), `the disposition entry: ${disp}`);
  expect(p, !existsSync(join(fx.F, 'units', '1.2.md')) && !existsSync(join(fx.F, 'units', '1.3.md')), 'the unit files were not folded');
  // the staged transition commit: everything remaining; the worktree is then clean
  G(fx.wt, ['add', '-A']); G(fx.wt, ['commit', '-qm', 'transition']);
  expect(p, G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']).trim() === '', 'the worktree is not clean after the transition commit');
  expect(p, /^no-such-entry/.test(ES.runStop({env: penv, name: 'alpha', disposition: '999', cwd: fx.wt, find: () => ({sessions: ss}), close: () => ({ok: true})}).refusal ?? ''), 'an unknown disposition entry was not refused');
  // Change Review round 1 (RF5): a worker the executor starts between the first look and the executor's close is found by the
  // next look and closed too; the executor is closed first
  const fy = fx, m = Math.max(...[...readFileSync(join(fy.F, 'ledger.md'), 'utf8').matchAll(/^entry: (\d+)$/gm)].map(x => Number(x[1]))) + 1;
  appendFileSync(join(fy.F, 'ledger.md'), `\n---\n\nentry: ${m}\nkind: review disposition\naction: review.dispose\nroute: correct plan\n\n## Disposition\n\nRevise task 1.2.\n`);
  let looks = 0; const late = [], ex1 = {reference: 'exec-2', profile: 'executor', state: 'running'}, wl = {reference: 'w-late', profile: 'worker', unit: '1.2', state: 'running'};
  r = ES.runStop({env: penv, name: 'alpha', disposition: String(m), cwd: fy.wt, find: () => ({sessions: ++looks === 1 ? [ex1] : [ex1, wl]}), close: ref => { late.push(ref); return {ok: true}; }});
  expect(p, !r.refusal && JSON.stringify(late) === JSON.stringify(['exec-2', 'w-late']) && looks === 3 && /stopped units: 1\.2; sessions closed: exec-2 \(executor\), w-late \(worker\)/.test(readFileSync(join(fy.F, 'ledger.md'), 'utf8')), `a worker started during the stop: ${r.refusal ?? JSON.stringify(late)} looks ${looks} ${readFileSync(join(fy.F, 'ledger.md'), 'utf8').split('\n').find(l => /stopped units/.test(l)) ?? 'no stop line'}`);
  return p;
});

// Group 12: review.delivery's admission and run block (task 8.1, design D8).
await group(12, 'review.delivery: no-delivery, tasks-open, delivery-moved, dirty-worktree refused with nothing changed; a drafted review entry admitted; the run block for an apart and a here delivery', async () => {
  const p = [], RV = {mode: 'GOVERNED', target: 'change alpha', action: 'review.delivery'};
  const startRev = (fx, s) => { try { return AC.start({action: 'review.delivery', slug: fx.name, cwd: fx.wt, env: s.env, me: s.me, find: none}); } catch (e) { return {error: e.message}; } };
  const refused = (fx, code, why) => { const s = session(fx, {label: RV}), u = unchanged(fx, s), r = startRev(fx, s); expect(p, new RegExp(`^${code} \\(stop\\)`).test(r.error ?? '') && unchanged(fx, s) === u, `${why}: ${r.error ?? 'admitted'}`); };
  let fx = scratchExecution();
  refused(fx, 'no-delivery', 'no tasks done commit');
  // tasks-open: a tasks done commit with a task unticked
  fx.deliver(['1.1']); refused(fx, 'tasks-open', 'an unticked task at the delivery commit');
  // a full delivery (apart: no session trailer), then a code change after it
  fx = scratchExecution(); const ids = [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
  const del = fx.deliver(ids, {'a.txt': 'delivered\n'});
  fx.commit({'b.txt': 'moved\n'}, 'later'); refused(fx, 'delivery-moved', 'a code change after the delivery commit');
  fx = scratchExecution(); const del2 = fx.deliver(ids, {'a.txt': 'delivered\n'});
  writeFileSync(join(fx.wt, 'b.txt'), 'dirty\n'); refused(fx, 'dirty-worktree', 'an uncommitted code change');
  G(fx.wt, ['checkout', '--', 'b.txt']);
  // a drafted review.delivery entry is allowed; the run block (apart)
  appendFileSync(join(fx.F, 'ledger.md'), REVIEW(fx.name, 99, 'review.delivery', 'pending', del2).replace(/^\n?---\n\n/, '\n---\n\n'));
  let s = session(fx, {label: RV}), r = startRev(fx, s);
  expect(p, !r.error, `a drafted review entry was refused: ${r.error}`);
  let b = r.error ? '' : runBlockOf(s);
  expect(p, new RegExp(`review baseline \\(first delivery\\): ${fx.plan}`).test(b) && b.includes(`the chain at the delivery commit ${del2.slice(0, 9)}:`) && /git-changes: changed and untracked paths/.test(b)
    && /review\.coverage: new/.test(b) && /the intent's done items/.test(b) && /was made by: no Osgk-Session trailer/.test(b) && !/not independent/.test(b) && /a\.txt/.test(b), `the apart block: ${b}`);
  // here: the tasks done commit carries this session's reference
  fx = scratchExecution(); s = session(fx, {label: RV});
  let t = readFileSync(join(fx.F, 'tasks.md'), 'utf8'); for (const id of ids) t = t.replace(`- [ ] ${id} `, `- [x] ${id} `);
  const del3 = fx.commit({'a.txt': 'here\n', [fx.rel('tasks.md')]: t}, trailers('change.execute', 'tasks done', fx.name, [`Osgk-Session: planner ${s.me.reference}`])); fx.sync();
  r = startRev(fx, s); b = r.error ? '' : runBlockOf(s);
  expect(p, !r.error && new RegExp(`was made by: planner ${s.me.reference}`).test(b) && /this review is not independent \(review\.isolation, In the same context as the work\)/.test(b), `the here block: ${r.error ?? b}`);
  void del; void del3;
  return p;
});

// Group 13: the routes of change.execute and review.delivery (task 9.2, design D9), with a fake launch.
function toolResult(file, text) {
  const lines = readFileSync(file, 'utf8').trimEnd().split('\n'), last = JSON.parse(lines.at(-1)), id = `tr${lines.length}`;
  appendFileSync(file, JSON.stringify({type: 'message', id, parentId: last.id ?? null, message: {role: 'toolResult', content: [{type: 'text', text}]}}) + '\n');
}
function readAll(s, action) {
  const dir = A.requestDir(s.me.reference, s.env), m = D.splitBodies(readFileSync(join(dir, D.newestCard(dir)), 'utf8')).length;
  for (let n = 1; n <= m; n++) toolResult(s.me.file ?? s.env.PI_SESSION_FILE, D.partOf(s.me.reference, n, action, s.env));
}
await group(13, 'the routes: tasks done (tasks-open, no-tests-entry; here continues to review.delivery; apart returns with the direction), blocked here hands to review.dispose and apart returns (C6 D7), delivery passed, findings and blocked hand to review.dispose (C6 D7)', async () => {
  const p = [], calls = [];
  const launch = {doReturn: (args) => { calls.push(args); return {result: 'delivered', reference: 'plan-1'}; }, startRun: () => ({r: {result: 'refused', problems: []}})};
  const ids = fx => [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
  const go = (fx, s, action, routeName, find = none) => { try { return AC.route({action, routeName, cwd: fx.wt, env: s.env, me: s.me, find, launch}); } catch (e) { return {error: e.message}; } };
  const ready = (fx, profile) => { const s = session(fx, {label: EX, profile}); const r = startExec(fx, s); if (r.error) p.push(`start: ${r.error}`); else readAll(s, 'change.execute'); return s; };
  const tickAll = fx => { let t = readFileSync(join(fx.F, 'tasks.md'), 'utf8'); for (const id of ids(fx)) t = t.replace(`- [ ] ${id} `, `- [x] ${id} `); writeFileSync(join(fx.F, 'tasks.md'), t); };
  const msg = (fx, c) => G(fx.wt, ['log', '-1', '--format=%B', c]);
  // tasks done, here (the planner): tasks-open, then no-tests-entry, then the commit with the code, the fold and review.delivery's card
  let fx = scratchExecution(), s = ready(fx, 'planner'), head = G(fx.wt, ['rev-parse', 'HEAD']);
  writeFileSync(join(fx.wt, 'a.txt'), 'delivered\n');
  let r = go(fx, s, 'change.execute', 'tasks done');
  expect(p, /^tasks-open \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `tasks-open: ${r.error ?? r.output}`);
  tickAll(fx); r = go(fx, s, 'change.execute', 'tasks done');
  expect(p, /^no-tests-entry \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `no-tests-entry: ${r.error ?? r.output}`);
  // task 11.7 (b): the refusal prints the exact command that records the tests entry, and where it goes
  expect(p, (r.error ?? '').includes('in the change ledger itself, not in a unit file: ./osgk record-header --file openspec/changes/alpha/ledger.md --record change-ledger --kind evidence --task none --outcome done --source '), `no-tests-entry names no command: ${r.error}`);
  mkdirSync(join(fx.F, 'units'), {recursive: true}); writeFileSync(join(fx.F, 'units', '1.1.md'), fx.evidence('1.1').replace(/^\n---\n\n/, ''));
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('none', {action: 'change.execute', route: 'pending'}));
  r = go(fx, s, 'change.execute', 'tasks done');
  let m = r.commit ? msg(fx, r.commit) : '';
  expect(p, r.commit && /\nOsgk-From: change\.execute\nOsgk-Route: tasks done\n/.test(m) && G(fx.wt, ['show', '--name-only', '--format=', r.commit]).includes('a.txt'), `tasks done here, the commit: ${r.error ?? m}`);
  expect(p, r.commit && !existsSync(join(fx.F, 'units', '1.1.md')) && /^task: 1\.1$/m.test(G(fx.wt, ['show', `${r.commit}:${fx.rel('ledger.md')}`])) && /folded: 1 unit entry/.test(r.output), `the fold: ${r.output}`);
  expect(p, r.next && /review\.delivery/.test(r.next.output ?? '') && !calls.length, `here continues to review.delivery: ${(r.output ?? '').slice(-400)}`);
  expect(p, G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']).trim() === '', 'the worktree is not clean after tasks done');
  // tasks done, apart (an executor; the planner session elsewhere): the return carries --direction route <commit>
  fx = scratchExecution(); s = ready(fx, 'executor'); tickAll(fx); appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('none', {action: 'change.execute', route: 'pending'}));
  const elsewhere = () => ({planner: 'plan-1', sessions: [{reference: 'plan-1', profile: 'planner', state: 'idle', label: {target: 'change alpha'}}]});
  r = go(fx, s, 'change.execute', 'tasks done', elsewhere);
  const ra = calls.at(-1) ?? [];
  expect(p, r.commit && ra.includes('--direction') && ra[ra.indexOf('--direction') + 1] === `route ${r.commit}` && ra[ra.indexOf('--action') + 1] === 'review.delivery' && /your turn ends/.test(r.output), `tasks done apart: ${r.error ?? r.output} ${JSON.stringify(ra)}`);
  // Execute escalation 4: readTasks reads D.n documentation tasks
  { const ts = readTasks('- [ ] 1.1 a\n- [x] D.1 doc\n- [ ] D.12. doc two\n'); expect(p, ts.map(t => `${t.id}:${t.done}`).join(' ') === '1.1:false D.1:true D.12:false', `readTasks D.n: ${JSON.stringify(ts)}`); }
  // blocked: refused without a drafted blocker entry (an entry already in HEAD does not count), nothing committed
  fx = scratchExecution(); s = ready(fx, 'planner'); calls.length = 0; head = G(fx.wt, ['rev-parse', 'HEAD']);
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1', {outcome: 'done', action: 'change.execute', route: 'pending'}));
  r = go(fx, s, 'change.execute', 'blocked');
  expect(p, /^no-blocker-entry \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head && !calls.length, `blocked without a blocker entry: ${r.error ?? r.output}`);
  // blocked: here hands to review.dispose (C6 D7); apart returns, then stops
  fx = scratchExecution(); s = ready(fx, 'planner'); calls.length = 0;
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1', {outcome: 'blocked', action: 'change.execute', route: 'pending'}));
  r = go(fx, s, 'change.execute', 'blocked');
  expect(p, r.commit && (!/not-built/.test(r.output) && /\nrun: review\.dispose · target change alpha|start review\.dispose once the refusal is cleared/.test(r.output)) && !calls.length, `blocked here: ${r.error ?? r.output}`);
  fx = scratchExecution(); s = ready(fx, 'executor');
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1', {outcome: 'blocked', action: 'change.execute', route: 'pending'}));
  r = go(fx, s, 'change.execute', 'blocked', elsewhere);
  const rb = calls.at(-1) ?? [];
  expect(p, r.commit && rb[rb.indexOf('--direction') + 1] === `route ${r.commit}` && /your turn ends: review\.dispose for change alpha continues in that session/.test(r.output), `blocked apart: ${r.error ?? r.output}`);
  // review.delivery: delivery passed, findings and blocked stop not-built (C6); a code change in the route commit is refused
  for (const [route, to] of [['delivery passed', 'change.complete'], ['findings', 'review.dispose'], ['blocked', 'review.dispose']]) {
    fx = scratchExecution(); fx.deliver(ids(fx));
    const sr = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'review.delivery'}});
    let st; try { st = AC.start({action: 'review.delivery', slug: fx.name, cwd: fx.wt, env: sr.env, me: sr.me, find: none}); readAll(sr, 'review.delivery'); } catch (e) { p.push(`review.delivery start: ${e.message}`); continue; }
    appendFileSync(join(fx.F, 'ledger.md'), REVIEW(fx.name, 98, 'review.delivery', route === 'delivery passed' ? route : 'pending', G(fx.wt, ['rev-parse', 'HEAD']).trim()));
    r = go(fx, sr, 'review.delivery', route);
    // C6 D7: delivery passed continues to change.complete in the planner session (task 5.1); review.dispose is task 8.1's
    if (to === 'change.complete') { expect(p, r.commit && /run: change\.complete · target change alpha/.test(r.output) && !/not-built/.test(r.output) && /\nOsgk-From: review\.delivery\nOsgk-Route: delivery passed\n/.test(msg(fx, r.commit)), `${route}: ${r.error ?? r.output}`); continue; }
    expect(p, r.commit && (!/not-built/.test(r.output) && /\nrun: review\.dispose · target change alpha|start review\.dispose once the refusal is cleared/.test(r.output)) && new RegExp(`\\nOsgk-From: review\\.delivery\\nOsgk-Route: ${route}\\n`).test(msg(fx, r.commit)), `${route}: ${r.error ?? r.output}`);
  }
  return p;
});

// Group 14: the plan's Execution direction (task 10.3, design D14): printed in the run block in full, or "none"; carried in a unit's packet.
await group(14, 'the Execution direction: the run block prints the section in full, or "Execution direction: none"; a unit packet carries it', async () => {
  const p = [], EXL = await imp('bin/lib/execute.mjs');
  const block = fx => EXL.executionBlock({repo: fx.repo, wt: fx.wt, name: fx.name, tip: G(fx.wt, ['rev-parse', 'HEAD']).trim(), plan: fx.plan, plans: [fx.plan], env: fx.env});
  let fx = scratchExecution(), b = block(fx);
  expect(p, /\nExecution direction: none\n/.test(b), `with no section: ${b.slice(0, 300)}`);
  writeFileSync(join(fx.F, 'design.md'), '# Design\n\n## Execution direction\n\nnone\n\n## Self-check\nok\n');
  expect(p, /\nExecution direction: none\n/.test(block(fx)), 'a section reading none is printed as a direction');
  const DIR = '## Execution direction\n\nThe owner (origin entry 1): "execute apart, with two workers in parallel, two in all, each unit two tasks".\nExecutor pair: claude-bridge/claude-opus-5-5 low';
  writeFileSync(join(fx.F, 'design.md'), `# Design\n\n${DIR}\n\n## Self-check\nok\n`); b = block(fx);
  expect(p, b.includes(`Execution direction (design.md; the owner's quoted words bind, the planner's realisation follows them: follow it, ./osgk rule sessions.orchestration):\n${DIR}\n`) && !/Self-check/.test(b), `the section in full: ${b.slice(0, 600)}`);
  const pk = EXL.unitPacket(fx.wt, fx.name, '1.1,1.2'), k = pk.ok ? EXL.renderPacket(pk, {name: fx.name, here: false}) : '';
  expect(p, pk.direction === DIR && k.endsWith(`execution direction (design.md):\n${DIR}`), `the packet: ${k.slice(-400)}`);
  expect(p, JSON.stringify(EXL.directionPair(DIR)) === '{"model":"claude-bridge/claude-opus-5-5","thinking":"low"}' && EXL.directionPair('The owner: two workers.') === null, 'directionPair');
  // Change Review round 1 (RF8): only the explicit line names the executor's pair; a worker-only model line never does
  expect(p, EXL.directionPair('Workers on claude-bridge/claude-haiku-5-5 low; the executor keeps its default.') === null && EXL.directionPair('executor: claude-bridge/claude-opus-5-5 low.') === null
    && JSON.stringify(EXL.directionPair('- **Executor pair:** `claude-bridge/claude-opus-5-5 high`')) === '{"model":"claude-bridge/claude-opus-5-5","thinking":"high"}', 'directionPair reads only the Executor pair line');
  return p;
});

// Groups 15 and 16: review.dispose (C6 task 8.2, design D6 and D8; Automated Evidence 6). A delivered change with a review.delivery
// review entry holding one open line; a planner session labelled review.dispose (with a unit in its state when `unit`).
const DISP = (name, n, {route, reach, round = '1 of the current count; stopped at the limit: no', of = 'review 3 line 1', coverage = 'bounded', heading = 'review 3 line 1 · the wording is wrong', roundText = 'Round 1.'}) =>
  `\n---\n\n${head(n, 'review disposition', 'review.dispose', route, `of: ${of}\nreach: ${reach}\ncoverage: ${coverage}\nround: ${round}\n`).replace('NAME', name)}\n## Round\n${roundText}\n\n## Lines\n\n### ${heading}\nof: ${of}\n- **Disposition**: accepted, the wording differs from the approved text\n- **Class and reach**: fidelity; ${reach}; bounded\n\n## Owner direction\nnone\n\n## Route\n${route}.\n`;
const OPEN_REVIEW = (name, n, reviewed) => REVIEW(name, n, 'review.delivery', 'findings', reviewed, '').replace('subject: specs and tasks', 'subject: implementation').replace('result: pass', 'result: findings')
  .replace('## Lines\n', '## Lines\n\n### the wording is wrong\nof: change › tasks v1\n- **Step and product**: the README\n- **Reference**: task 1.3\n- **Result**: open: the README wording differs; evidence: a.txt; smallest remedy: reword it\n');
const ids3 = fx => [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
function disposeFx({unit = null, approved = true} = {}) {
  const fx = scratchExecution(), delivery = fx.deliver(ids3(fx));   // entries 3–5: the evidence
  if (!approved) fx.commit({[fx.rel('ledger.md')]: fx.ledger().replace(/execution-approved: yes/g, 'execution-approved: no')}, 'test: no execution approval');
  fx.commit({[fx.rel('ledger.md')]: fx.ledger() + OPEN_REVIEW(fx.name, 6, delivery)}, trailers('review.delivery', 'findings', fx.name));
  const ref = `sess-d-${++sessionsMade}`, dir = join(TMP, `sessions-${sessionsMade}`), label = {mode: 'GOVERNED', target: `change ${fx.name}`, action: 'review.dispose'};
  const env = {OSGK_OPENSPEC_CLI: fx.os.bin, PI_SESSION_ID: ref, PI_SESSION_FILE: fixtureSession(dir, {cwd: fx.wt, reference: ref, states: [{label, profile: 'planner', ...(unit ? {unit} : {})}]}), TMPDIR: join(TMP, 'labelled-tmp')};
  const rd = A.requestDir(ref, env); mkdirSync(rd, {recursive: true}); writeFileSync(join(rd, 'ready'), 'osgk-session-store/1\n');
  return {fx, s: {env, me: A.caller(env)}};
}
const dgo = (x, routeName, o = {}) => { try { return AC.route({action: 'review.dispose', routeName, cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none, launch: {doReturn: () => ({result: 'delivered'}), startRun: () => ({r: {result: 'refused', problems: []}}), close: () => ({ok: true})}, ...o}); } catch (e) { return {error: e.message}; } };
const dstart = x => { try { const r = AC.start({action: 'review.dispose', slug: x.fx.name, cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none}); readAll(x.s, 'review.dispose'); return r; } catch (e) { return {error: e.message}; } };
const draft = (x, o) => appendFileSync(join(x.fx.F, 'ledger.md'), DISP(x.fx.name, 7, o));
const tipOf = x => G(x.fx.wt, ['rev-parse', 'HEAD']).trim();

await group(15, 'review.dispose: the start, no-disposition, the reach, the round count, execution-stop, rework\'s approval and --where, resume', async () => {
  const p = [];
  // the start prints the open lines, their source kept apart, with their records
  let x = disposeFx(), r = dstart(x), card = r.error ? '' : cardOf(x.s);
  expect(p, !r.error && /open lines addressed to review\.dispose for change alpha \(1\), by source:\nreview findings \(1\):\n- change-ledger entry 6 [^\n]*line 1, review\.delivery: the wording is wrong/.test(card) && /owner feedback written as a line \(0\)/.test(card)
    && /the records they concern:/.test(card) && /the approvals: origin entry 1/.test(card) && /ledger-query rounds:/.test(card) && /ledger-query execution-approval:/.test(card), `the start: ${r.error ?? card.slice(0, 600)}`);
  // no-disposition; then reach-mismatch; then round-mismatch: each refused, nothing committed
  let t0 = tipOf(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^no-disposition \(retry-safe\)/.test(r.error ?? '') && tipOf(x) === t0, `no-disposition: ${r.error ?? r.output}`);
  draft(x, {route: 'rework', reach: 'delivery'}); r = dgo(x, 'correct plan');
  expect(p, /^reach-mismatch \(retry-safe\)/.test(r.error ?? '') && tipOf(x) === t0, `reach-mismatch: ${r.error ?? r.output}`);
  writeFileSync(join(x.fx.F, 'ledger.md'), x.fx.ledger().replace(/(entry: 7[\s\S]*?)round: 1 of/, '$1round: 2 of')); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^round-mismatch \(form\)/.test(r.error ?? '') && tipOf(x) === t0, `round-mismatch: ${r.error ?? r.output}`);
  // rework needs --where; with it, one commit with its trailers and the handoff to change.execute here, the line pasted as an open item
  writeFileSync(join(x.fx.F, 'ledger.md'), x.fx.ledger().replace(/(entry: 7[\s\S]*?)round: 2 of/, '$1round: 1 of')); r = dgo(x, 'rework');
  expect(p, /^missing-option \(retry-safe\): the route "rework" needs/.test(r.error ?? ''), `rework without --where: ${r.error ?? r.output}`);
  r = dgo(x, 'rework', {where: 'here'});
  const m = r.commit ? G(x.fx.wt, ['log', '-1', '--format=%B', r.commit]) : '';
  expect(p, r.commit && /\nOsgk-From: review\.dispose\nOsgk-Route: rework\n/.test(m) && /review\.dispose: disposition entry 7, reach delivery, round 1/.test(r.output) && r.next?.label?.action === 'change.execute'
    && /routed line: review 3 line 1 · the wording is wrong \(fidelity; delivery; bounded\) from change ledger entry 7/.test(r.output), `rework here: ${r.error ?? r.output?.slice(-800)}`);
  // no-execution-approval: the plan passed with execution-approved: no
  x = disposeFx({approved: false}); dstart(x); draft(x, {route: 'rework', reach: 'delivery'}); t0 = tipOf(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^no-execution-approval \(stop\)/.test(r.error ?? '') && tipOf(x) === t0, `no-execution-approval: ${r.error ?? r.output}`);
  // correct plan: execution-stop first, this session's own unit recorded and not discarded, then change.write here
  x = disposeFx({unit: '1.2'}); dstart(x); draft(x, {route: 'correct plan', reach: 'plan'}); writeFileSync(join(x.fx.wt, 'b.txt'), 'half-done\n'); r = dgo(x, 'correct plan');
  const led = r.commit ? G(x.fx.wt, ['show', `${r.commit}:${x.fx.rel('ledger.md')}`]) : '';
  expect(p, r.commit && /execution-stop/.test(r.output) && /this session's own unit 1\.2 is recorded on entry 7/.test(r.output) && /## Execution stop\n\nthis session's own unit 1\.2 was executing here/.test(led)
    && readFileSync(join(x.fx.wt, 'b.txt'), 'utf8') === 'half-done\n' && /\nOsgk-Route: correct plan\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && r.next?.label?.action === 'change.write', `correct plan: ${r.error ?? r.output?.slice(-800)}`);
  // resume: back to the raising action (the drafted of names review entry 6, which review.delivery wrote)
  x = disposeFx(); dstart(x); draft(x, {route: 'resume', reach: 'none', of: 'review 6 line 1', heading: 'review 6 line 1 · the wording is wrong'}); r = dgo(x, 'resume');
  expect(p, r.commit && /\nOsgk-Route: resume\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && r.next?.label?.action === 'review.delivery', `resume: ${r.error ?? r.output?.slice(-600)}`);
  // revise objective: execution-stop, then the label moves to the origin idea (idea one) for idea.intent
  x = disposeFx(); dstart(x); draft(x, {route: 'revise objective', reach: 'objective'}); r = dgo(x, 'revise objective');
  expect(p, r.commit && /\nOsgk-Route: revise objective\n/.test(G(x.fx.wt, ['log', '-1', '--format=%B', r.commit])) && /execution-stop/.test(r.output) && r.next?.label?.target === 'idea one' && r.next?.label?.action === 'idea.intent', `revise objective: ${r.error ?? r.output?.slice(-900)}`);
  // --continue belongs to review.dispose
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cont: 'go on', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } })();
  expect(p, /^bad-option|label-elsewhere/.test(r.error ?? ''), `--continue elsewhere: ${r.error ?? r.output}`);
  return p;
});

// Group 17: the round cases (Automated Evidence 6): a new count after owner feedback, the third
// unattended round, the same finding returning, and --continue continuing the same count.
await group(17, 'review.dispose round count: owner direction opens a new count; the third unattended round and a returning finding stop; --continue continues the count', async () => {
  const p = [];
  // two earlier dispositions of the count (rounds 1 and 2), committed, each naming a review line; then a new open line
  const withRounds = (rounds, heading = 'review 9 line 1 · another wording') => {
    const x = disposeFx(); let n = 6;
    for (let k = 1; k <= rounds; k++) x.fx.commit({[x.fx.rel('ledger.md')]: x.fx.ledger() + DISP(x.fx.name, ++n, {route: 'rework', reach: 'delivery', round: `${k} of the current count; stopped at the limit: no`, of: `review ${k === 1 ? 6 : n - 1} line 1`, heading: `review ${k === 1 ? 6 : n - 1} line 1 · round ${k}`})}, trailers('review.dispose', 'rework', x.fx.name));
    x.fx.commit({[x.fx.rel('ledger.md')]: x.fx.ledger() + OPEN_REVIEW(x.fx.name, ++n, tipOf(x))}, trailers('review.delivery', 'findings', x.fx.name));
    x.n = n; return x;
  };
  const d = (x, o) => appendFileSync(join(x.fx.F, 'ledger.md'), DISP(x.fx.name, x.n + 1, {route: 'rework', reach: 'delivery', of: `review ${x.n} line 1`, heading: `review ${x.n} line 1 · a third wording`, ...o}));
  // the third unattended round: refused, owner-action, nothing committed
  let x = withRounds(2), st = dstart(x); d(x, {round: '3 of the current count; stopped at the limit: yes'}); let t0 = tipOf(x), r = dgo(x, 'rework', {where: 'here'});
  expect(p, !st.error && /^round-limit \(owner-action\)/.test(r.error ?? '') && tipOf(x) === t0, `the third round: ${st.error ?? ''} ${r.error ?? r.output}`);
  // --continue: the owner's words continue the same count (round 3), recorded in the Round section, and the route commits
  r = dgo(x, 'rework', {where: 'here', cont: 'carry on with one more round'});
  expect(p, r.commit && /round 3, continued past the limit/.test(r.output) && G(x.fx.wt, ['show', `${r.commit}:${x.fx.rel('ledger.md')}`]).includes('The owner continued the count past the limit: "carry on with one more round" (--continue).'), `--continue: ${r.error ?? r.output?.slice(-500)}`);
  // owner direction opens a new count at 1
  x = withRounds(2); dstart(x); d(x, {round: '1 of the current count; stopped at the limit: no', roundText: 'new count: feedback "reword it as the owner said" (message 2026-11-24 10:02)'}); r = dgo(x, 'rework', {where: 'here'});
  expect(p, r.commit && /round 1/.test(r.output), `a new count after owner feedback: ${r.error ?? r.output?.slice(-500)}`);
  // the same finding returns after its correction (round 2): refused
  x = withRounds(1); dstart(x); d(x, {round: '2 of the current count; stopped at the limit: yes', heading: `review 6 line 1 · round 1`}); t0 = tipOf(x); r = dgo(x, 'rework', {where: 'here'});
  expect(p, /^round-limit \(owner-action\)/.test(r.error ?? '') && tipOf(x) === t0, `the same finding returns: ${r.error ?? r.output}`);
  return p;
});

// Group 16: the no-model chain of D8 in one planner session: rework --where here → change.execute (the line as an open item;
// rework-lines-open until an evidence entry names the line) → execute.worker's work recorded here → tasks done → review.delivery →
// delivery passed → change.complete's start.
await group(16, 'D8: a delivery wording fix from rework --where here through change.execute, review.delivery and delivery passed to change.complete\'s start, in one session', async () => {
  const p = [], x = disposeFx(); dstart(x); draft(x, {route: 'rework', reach: 'delivery'});
  let r = dgo(x, 'rework', {where: 'here'});
  if (!r.commit) return [`rework: ${r.error ?? r.output}`];
  readAll(x.s, 'change.execute');
  writeFileSync(join(x.fx.wt, 'README.md'), 'reworded\n');
  appendFileSync(join(x.fx.F, 'ledger.md'), x.fx.evidence('none', {action: 'change.execute', route: 'pending'}).replace(/entry: \d+/, 'entry: 8'));
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } })();
  expect(p, /^rework-lines-open \(retry-safe\): the rework line entry 7 review 3 line 1 has no later evidence entry/.test(r.error ?? ''), `rework-lines-open: ${r.error ?? r.output}`);
  appendFileSync(join(x.fx.F, 'ledger.md'), x.fx.evidence('1.3', {action: 'change.execute', route: 'pending'}).replace(/entry: \d+/, 'entry: 9').replace('source: s', 'source: disposition entry 7, review 3 line 1'));
  r = (() => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } })();
  expect(p, r.commit && r.next?.label?.action === 'review.delivery', `tasks done: ${r.error ?? r.output?.slice(-500)}`);
  if (!r.commit) return p;
  readAll(x.s, 'review.delivery');
  appendFileSync(join(x.fx.F, 'ledger.md'), REVIEW(x.fx.name, 10, 'review.delivery', 'delivery passed', tipOf(x)).replace('subject: specs and tasks', 'subject: implementation'));
  r = (() => { try { return AC.route({action: 'review.delivery', routeName: 'delivery passed', cwd: x.fx.wt, env: x.s.env, me: x.s.me, find: none}); } catch (e) { return {error: e.message}; } })();
  expect(p, r.commit && /run: change\.complete · target change alpha/.test(r.output ?? ''), `delivery passed → change.complete: ${r.error ?? r.output?.slice(-500)}`);
  return p;
});

rmSync(TMP, {recursive: true, force: true});
const secs = ((Date.now() - started) / 1000).toFixed(1);
console.log(`${cases} case group${cases === 1 ? '' : 's'}, ${failures} problem${failures === 1 ? '' : 's'}, ${secs} s`);
if (Date.now() - started > 60000) { console.log('FAIL the run took more than 60 seconds'); failures++; }
process.exit(failures ? 1 : 0);
