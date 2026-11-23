// Checks for execution and delivery review (C5 design D11): the helpers git-changes and review-baseline, and (as they are
// built) change.execute, execute.worker, execution-stop, review.delivery and their routes. Needs no model, no Paseo daemon and
// no network: OpenSpec is a fake CLI (OSGK_OPENSPEC_CLI), and every file is made in a temporary folder removed at the end.
// Runs alone in under 60 seconds. Usage: node bin/check-execute.mjs [<group number>…]   Exit 1 on any problem.
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, chmodSync} from 'node:fs';
import {execFileSync, spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-execute-'));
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
function scratchExecution({name = 'alpha', tasks = TASKS} = {}) {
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
  const ap = commit({[rel('proposal.md')]: '## Why\nBecause.\n', [rel('design.md')]: '# Design\n', [rel('ledger.md')]: ORIGIN(name)}, trailers('change.propose', 'meaning written', name));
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

// Group 1: the fixture builder itself.
await group(1, 'the fixture: a change at plan passed with its plan commit, review entry and a fake OpenSpec CLI', async () => {
  const p = [], fx = scratchExecution();
  const {planCommitOf} = await imp('bin/lib/change-start.mjs');
  expect(p, planCommitOf(fx.repo, fx.name)?.commit === fx.plan, 'planCommitOf does not find the plan commit');
  const subjects = G(fx.wt, ['log', '--format=%s', 'main..HEAD']).trim().split('\n');
  expect(p, subjects.join('|') === 'plan passed|plan written|meaning written', `unexpected history: ${subjects.join('|')}`);
  expect(p, /route: plan passed/.test(fx.ledger()) && fx.ledger().includes(`reviewed commit: ${fx.plan}`), 'the review entry does not name the plan commit');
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

rmSync(TMP, {recursive: true, force: true});
const secs = ((Date.now() - started) / 1000).toFixed(1);
console.log(`${cases} case group${cases === 1 ? '' : 's'}, ${failures} problem${failures === 1 ? '' : 's'}, ${secs} s`);
if (Date.now() - started > 60000) { console.log('FAIL the run took more than 60 seconds'); failures++; }
process.exit(failures ? 1 : 0);
