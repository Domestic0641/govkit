// Checks for execution and delivery review (C5 design D11): the helpers git-changes and review-baseline, and (as they are
// built) change.execute, execute.worker, execution-stop, review.delivery and their routes. Needs no model, no Paseo daemon and
// no network: OpenSpec is a fake CLI (OSGK_OPENSPEC_CLI), and every file is made in a temporary folder removed at the end.
// Runs alone in under 60 seconds. Usage: node bin/check-execute.mjs [--no-time-limit] [<group number>…]   Exit 1 on any
// problem. --no-time-limit skips the 60 s check at the end and still prints the seconds; check-all passes it when the run
// has other checkers, so that check-execute runs in its parallel set (the 60 s limit is then checked by "check-all execute"
// or a direct run).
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
import {fakePaseo} from './check-lib/fake-paseo.mjs';
import {openspecMemo} from './check-lib/openspec-memo.mjs';
import {fileURLToPath, pathToFileURL} from 'node:url';

const K = join(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2).map(Number).filter(Boolean);
// Only the plain word counts: a group argument never carries it, and the respawn above passes it on with the rest.
const noTimeLimit = process.argv.slice(2).includes('--no-time-limit');
const TMP = mkdtempSync(join(tmpdir(), 'osgk-check-execute-'));
// The scratch repositories need no automatic maintenance: git's gc and maintenance after each commit only cost time here.
Object.assign(process.env, {GIT_CONFIG_COUNT: '2', GIT_CONFIG_KEY_0: 'gc.auto', GIT_CONFIG_VALUE_0: '0', GIT_CONFIG_KEY_1: 'maintenance.auto', GIT_CONFIG_VALUE_1: 'false'});
// No group reaches the live Paseo (a live `paseo ls` costs about 1.5 s a call): the checker's default is the fake Paseo, which a group's own OSGK_PASEO_CLI replaces.
const FAKE_PASEO = fakePaseo(join(TMP, 'fake-paseo')).bin; process.env.OSGK_PASEO_CLI = FAKE_PASEO;
// Likewise the real `openspec` (about 1 s a start) answers a repeated read once per run, through the stand-in of check-lib/openspec-memo.mjs; a group's own OSGK_OPENSPEC_CLI replaces it.
const MEMO_OPENSPEC = openspecMemo(join(TMP, 'openspec-memo')).bin; if (MEMO_OPENSPEC) process.env.OSGK_OPENSPEC_CLI = MEMO_OPENSPEC;
// Pi's session files are read from an empty fixture folder, never the real ~/.pi/agent/sessions (thousands of files): the default of every group, which a group's own PI_CODING_AGENT_SESSION_DIR replaces.
const FAKE_SESSIONS = join(TMP, 'pi-sessions'); mkdirSync(FAKE_SESSIONS, {recursive: true}); process.env.PI_CODING_AGENT_SESSION_DIR = FAKE_SESSIONS;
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
const cleanEnv = (env = {}) => ({...Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k))), OSGK_PASEO_CLI: FAKE_PASEO, ...(MEMO_OPENSPEC ? {OSGK_OPENSPEC_CLI: MEMO_OPENSPEC} : {}), PI_CODING_AGENT_SESSION_DIR: FAKE_SESSIONS, ...env});
const nodeRun = (script, args, {env = {}, cwd = TMP} = {}) => { const r = spawnSync(process.execPath, [join(K, script), ...args], {encoding: 'utf8', cwd, env: cleanEnv(env)}); return {status: r.status, out: r.stdout, err: r.stderr}; };
const GENV = {...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'};
const G = (repo, args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8', env: GENV});

const A = await imp('bin/lib/session-adapter.mjs'), D = await imp('bin/lib/delivery.mjs'), AC = await imp('bin/action.mjs');
// The delivered-change fixture builder (scratchExecution), the fake OpenSpec CLI and the stand-in sessions: shared with check-complete.
const {fakeOpenspec, TASKS, head, REVIEW, EVIDENCE, trailers, statusOf, scratchExecution, fixtureSession, session, none, startExec, cardOf, runBlockOf, unchanged, toolResult, readAll} = (await imp('bin/check-lib/delivered-fixture.mjs')).deliveredFixtures(TMP);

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
  fx.review(d, 'delivery passed');
  fx.commit({'b.txt': 'b3\n'}, 'correction work');
  const d2 = fx.deliver([], {});
  const c = baseline(fx);
  expect(p, c.kind === 'correction' && c.baseline === d && c.delivery === d2, `correction: ${JSON.stringify({kind: c.kind, baseline: c.baseline, delivery: c.delivery, error: c.error})}`);
  expect(p, JSON.stringify(c.paths) === JSON.stringify(['b.txt', fx.rel('ledger.md')]), `correction paths: ${JSON.stringify(c.paths)}`);
  // a later findings entry whose lines were left whole to the isolated review (not assessed) is no baseline: the passed entry's delivery is
  fx.review(d2, 'findings', ['read-delivery', 'review-delivery', 'documents-match-plan', 'outcome-evidenced'].map(l => `\n### ${l}\n- **Result**: pass (not assessed: left whole to the isolated review)\n`).join(''));
  const nb = baseline(fx);
  expect(p, nb.kind === 'correction' && nb.baseline === d && /entry \d+ \(delivery passed\)/.test(nb.baselineFrom), `a findings entry after a passed one: ${JSON.stringify({kind: nb.kind, baseline: nb.baseline, from: nb.baselineFrom})}`);
  const onlyFindings = scratchExecution({name: 'gamma'});
  onlyFindings.deliver(['1.1', '1.2', '1.3'], {'b.txt': 'g\n'}); onlyFindings.review(G(onlyFindings.wt, ['rev-parse', 'HEAD']).trim(), 'findings');
  const of = baseline(onlyFindings);
  expect(p, of.kind === 'first delivery' && of.baseline === onlyFindings.plan, `only findings entries: ${JSON.stringify({kind: of.kind, baseline: of.baseline, plan: onlyFindings.plan})}`);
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
  // C6 D9 return 1: each executor restart is printed with its reason
  r = startExec(fx, s, {find: () => ({planner: null, sessions: [{reference: 'x-old', profile: 'executor', state: 'closed', coveredBy: 'plan passed at abc1234'}, {reference: 'x-new', profile: 'executor', state: 'running', coveredBy: 'plan passed at abc1234', restartReason: 'the first executor ran out of context'}]})}); b = r.error ? '' : runBlockOf(s);
  expect(p, /- x-new · executor · running · restart: the first executor ran out of context/.test(b) && /executor restarts under a plan passed: \n- x-new restarted: the first executor ran out of context \(plan passed at abc1234\)/.test(b), `the restarts: ${r.error ?? b.slice(b.indexOf('executor and worker'), b.indexOf('executor and worker') + 500)}`);
  r = startExec(fx, s, {find: () => ({planner: null, sessions: ws})}); b = r.error ? '' : runBlockOf(s);
  expect(p, /executor restarts under a plan passed: none/.test(b), 'no restarts is not said');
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
  // C7a D10 (Automated Evidence 10): --done writes the entry (outcome done, the header from the label) and ticks, in one call; a body failing
  // body-form, a Verification not beginning "pass" and an apart unit's task are refused with nothing written and nothing ticked
  const bodyFile = join(fx.wt, 'done-body.md'), mkBody = (o = {}) => ['Number', 'Claim', 'Command or observation', 'Result', 'Path or commit', 'Limitation', 'Verification'].filter(h => !(o.drop ?? []).includes(h)).map(h => `## ${h}\n${h === 'Verification' ? o.verification ?? 'pass: the proof was rerun and matched' : h === 'Claim' ? 'task done in one call' : 'none'}\n`).join('\n');
  const doneRun = (s, task, o = {}, find = () => ({sessions: []})) => { const cwd = process.cwd(); process.chdir(fx.wt); try { return AC.doneCommand({action: 'change.execute', rest: [...(o.name ? [o.name] : []), '--done', task, '--body-file', bodyFile], di: o.name ? 1 : 0, env: s.env, me: s.me, cwd: fx.wt, find}); } catch (e) { return {error: e.message}; } finally { process.chdir(cwd); } };
  const L = join(fx.F, 'ledger.md'), snapDone = () => [readFileSync(T, 'utf8'), readFileSync(L, 'utf8'), G(fx.wt, ['rev-parse', 'HEAD'])].join('\u0000');
  for (const [what, task, o, re, s0, find] of [
    ['body-form', '1.7', {drop: ['Result']}, /^body-form \(form\)/, ex],
    ['a Verification not beginning pass', '1.7', {verification: 'fail: it did not match'}, /^not-verified \(retry-safe\)/, ex],
    ['an apart unit', '1.9', {}, /^unit-handed-apart \(stop\): task 1\.9 belongs to a unit handed to worker session w-9/, ex, () => ({sessions: [{profile: 'worker', unit: '1.9', reference: 'w-9', state: 'running'}]})],
    ['a worker session', '1.7', {}, /^worker-cannot-tick \(stop\)/, wk],
    ['an already ticked task', '1.4', {}, /^already-ticked \(stop\)/, ex]]) {
    writeFileSync(bodyFile, mkBody(o)); const b4 = snapDone(), rr = doneRun(s0, task, {}, find);
    expect(p, rr.error && re.test(rr.error) && snapDone() === b4, `--done, ${what}: ${rr.error ?? rr.out} | unchanged: ${snapDone() === b4}`);
  }
  writeFileSync(bodyFile, mkBody()); const h0 = G(fx.wt, ['rev-parse', 'HEAD']);
  const rd = doneRun(ex, '1.7'), ledger7 = readFileSync(L, 'utf8').split(/^entry: /m).at(-1), tk = readFileSync(T, 'utf8');
  expect(p, !rd.error && /^wrote evidence entry \d+ \(change-ledger › evidence, task 1\.7, outcome done\)/.test(rd.out) && /ticked 1\.7 /.test(rd.out) && /^kind: evidence$/m.test(ledger7) && /^task: 1\.7$/m.test(ledger7) && /^outcome: done$/m.test(ledger7)
    && ledger7.includes(`session: ${ex.me.reference}\n`) && ledger7.includes('action: change.execute\n') && tk.includes('- [x] 1.7') && !tk.includes('- [x] 1.8') && G(fx.wt, ['rev-parse', 'HEAD']) === h0, `--done writes the entry and ticks: ${rd.error ?? rd.out} | ${ledger7.slice(0, 300)}`);
  const rd2 = doneRun(ex, '1.7'); expect(p, /^already-ticked \(stop\)/.test(rd2.error ?? ''), `--done again: ${rd2.error ?? rd2.out}`);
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

// Group 8: the in-session worker path is closed (R2b D4; Change Review round 1, Review Findings 3 and 4): execute.worker, start
// and return, refuses worker-only outside a worker session; a return of entries drafted in another session refuses
// unit-elsewhere; tasks done refuses unit-taken-by-caller when another session drafts a started worker's task (run c's C-4 path).
const EX = {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'};
const startWorker = (fx, s, unit, o = {}) => { try { return AC.start({action: 'execute.worker', slug: fx.name, unit, cwd: fx.wt, env: s.env, me: s.me, find: o.find ?? none}); } catch (e) { return {error: e.message}; } };
const ret = (fx, s, o = {}) => { try { return AC.route({action: 'execute.worker', routeName: 'return', cwd: fx.wt, env: s.env, me: s.me, find: o.find ?? none, launch: o.launch}); } catch (e) { return {error: e.message}; } };
await group(8, 'the in-session worker path: worker-only for start and return outside a worker session, unit-elsewhere, unit-taken-by-caller (C-4), nothing written', async () => {
  const p = [], fx = scratchExecution({tasks: SIX}), s = session(fx, {label: EX, profile: 'executor'});
  const snap = () => G(fx.wt, ['rev-parse', 'HEAD']) + G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']) + JSON.stringify(A.currentState(s.me, s.env).state);
  let before = snap(), r = startWorker(fx, s, '1.1,1.7');
  expect(p, /^worker-only \(retry-safe\): .*do-here.*Nothing was written\.$/s.test(r.error ?? '') && snap() === before, `start in an executor session: ${r.error ?? 'admitted'}`);
  // a return from a session whose label is execute.worker but whose profile is not worker (the old here-return)
  const h = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'executor'});
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1').replace(/^session: .*$/m, `session: ${h.me.reference}`));
  const hb = G(fx.wt, ['rev-parse', 'HEAD']) + G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']);
  r = ret(fx, h);
  expect(p, /^worker-only \(retry-safe\): .*do-here/s.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) + G(fx.wt, ['status', '--porcelain=v1', '--untracked-files=all']) === hb, `the here-return: ${r.error ?? r.output}`);
  // unit-elsewhere: a worker returns a unit whose entries another session drafted
  const w = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'worker'});
  r = startWorker(fx, w, '1.2');
  expect(p, !r.error, `the worker's start: ${r.error}`);
  mkdirSync(join(fx.F, 'units'), {recursive: true}); writeFileSync(join(fx.F, 'units', '1.2.md'), fx.evidence('1.2', {verification: ''}).replace(/^\n---\n\n/, '').replace(/^session: .*$/m, 'session: someone-else'));
  const calls = [], launch = {doReturn: (argv) => { calls.push(argv); return {result: 'delivered', reference: 'exec-1'}; }};
  r = ret(fx, w, {launch});
  expect(p, /^unit-elsewhere \(stop\): unit 1\.2 was taken in another session/.test(r.error ?? '') && !calls.length, `unit-elsewhere: ${r.error ?? r.output}`);
  // the worker's own return is unchanged
  writeFileSync(join(fx.F, 'units', '1.2.md'), fx.evidence('1.2', {verification: ''}).replace(/^\n---\n\n/, '').replace(/^session: .*$/m, `session: ${w.me.reference}`));
  r = ret(fx, w, {launch});
  expect(p, !r.error && /apart: return delivered exec-1/.test(r.output), `the worker's own return: ${r.error ?? r.output}`);
  // C-4: the planner takes a started worker's task, drafting its entry in ledger.md under its own session; tasks done refuses
  const fc = scratchExecution(), pl = session(fc, {label: EX, profile: 'planner'}), sr = startExec(fc, pl);
  if (sr.error) p.push(`C-4 start: ${sr.error}`); else readAll(pl, 'change.execute');
  let t = readFileSync(join(fc.F, 'tasks.md'), 'utf8').replace(/^- \[ \] /gm, '- [x] '); writeFileSync(join(fc.F, 'tasks.md'), t);
  appendFileSync(join(fc.F, 'ledger.md'), fc.evidence('1.2', {action: 'change.execute', route: 'pending'}).replace(/^session: .*$/m, `session: ${pl.me.reference}`));
  appendFileSync(join(fc.F, 'ledger.md'), fc.evidence('none', {action: 'change.execute', route: 'pending'}));
  const ws = state => () => ({planner: pl.me.reference, sessions: [{reference: 'w-c4', profile: 'worker', unit: '1.2', state}]});
  const go = find => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: fc.wt, env: pl.env, me: pl.me, find, launch}); } catch (e) { return {error: e.message}; } };
  const ch = G(fc.wt, ['rev-parse', 'HEAD']);
  r = go(ws('closed'));
  expect(p, /^unit-taken-by-caller \(stop\): task 1\.2 .*unit handed to worker w-c4/.test(r.error ?? '') && G(fc.wt, ['rev-parse', 'HEAD']) === ch, `C-4 path: ${r.error ?? r.output}`);
  return p;
});

// Group 9: execute.worker apart (task 6.2): the unit file, the return to change.execute, the record check and a worker stopped
// without returning.
await group(9, 'execute.worker apart: entries in the unit file, the return to change.execute; the record check\'s lines; a worker stopped without returning is blocked', async () => {
  const p = [], fx = scratchExecution({tasks: SIX});
  const w = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'worker'});
  let r = startWorker(fx, w, '1.1,1.2'); const k = r.error ? '' : cardOf(w);
  expect(p, !r.error && /--file openspec\/changes\/alpha\/units\/1\.1\+1\.2\.md --kind evidence --task <number> --outcome <done\|partly done\|blocked> --body-file -/.test(k) && !/--record|--source|--purpose|--authority|--summary/.test(k.slice(k.indexOf('Draft one evidence entry'), k.indexOf('Then:'))), `the worker's start: ${r.error ?? 'no unit-file command'}`);
  const U = join(fx.F, 'units', '1.1+1.2.md'); mkdirSync(join(fx.F, 'units'), {recursive: true});
  const claim = (task, path) => fx.evidence(task, {verification: ''}).replace('## Path or commit\nnone', `## Path or commit\n${path}`).replace(/^session: .*$/m, `session: ${w.me.reference}`);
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
await group(13, 'the routes: tasks done (tasks-open, no-tests-entry; here continues to review.delivery; apart returns with the direction), blocked here hands to review.dispose and apart returns (C6 D7), delivery passed, findings and blocked hand to review.dispose (C6 D7)', async () => {
  const p = [], calls = [];
  const launch = {doReturn: (args) => { calls.push(args); return {result: 'delivered', reference: 'plan-1'}; }, startRun: () => ({r: {result: 'refused', problems: []}})};
  const ids = fx => [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
  const go = (fx, s, action, routeName, find = none) => { try { return AC.route({action, routeName, cwd: fx.wt, env: s.env, me: s.me, find, launch}); } catch (e) { return {error: e.message}; } };
  const ready = (fx, profile) => { const s = session(fx, {label: EX, profile}); const r = startExec(fx, s); if (r.error) p.push(`start: ${r.error}`); else readAll(s, 'change.execute'); return s; };
  // a box ticked by hand, with no verified entry (runs u-2 and c-2); tickAll ticks as --tick would, each task with its verified entry
  const handTick = fx => { let t = readFileSync(join(fx.F, 'tasks.md'), 'utf8'); for (const id of ids(fx)) t = t.replace(`- [ ] ${id} `, `- [x] ${id} `); writeFileSync(join(fx.F, 'tasks.md'), t); };
  const tickAll = fx => { for (const id of ids(fx)) appendFileSync(join(fx.F, 'ledger.md'), fx.evidence(id, {action: 'change.execute', route: 'pending'})); handTick(fx); };
  const msg = (fx, c) => G(fx.wt, ['log', '-1', '--format=%B', c]);
  // tasks done, here (the planner): tasks-open, then no-tests-entry, then the commit with the code, the fold and review.delivery's card
  let fx = scratchExecution(), s = ready(fx, 'planner'), head = G(fx.wt, ['rev-parse', 'HEAD']);
  writeFileSync(join(fx.wt, 'a.txt'), 'delivered\n');
  let r = go(fx, s, 'change.execute', 'tasks done');
  expect(p, /^tasks-open \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `tasks-open: ${r.error ?? r.output}`);
  // R2b 8.11: tasks ticked by editing tasks.md, with no verified evidence entry, are refused (tick-unverified), nothing committed
  { const before = readFileSync(join(fx.F, 'tasks.md'), 'utf8'); handTick(fx); r = go(fx, s, 'change.execute', 'tasks done');
    expect(p, /^tick-unverified \(retry-safe\): tasks 1\.1, 1\.2, 1\.3 are ticked/.test(r.error ?? '') && /--tick <task>/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `tick-unverified: ${r.error ?? r.output}`);
    writeFileSync(join(fx.F, 'tasks.md'), before); }
  tickAll(fx); r = go(fx, s, 'change.execute', 'tasks done');
  expect(p, /^no-tests-entry \(retry-safe\)/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `no-tests-entry: ${r.error ?? r.output}`);
  // task 11.7 (b): the refusal prints the exact command that records the tests entry, and where it goes
  expect(p, (r.error ?? '').includes('in the change ledger itself, not in a unit file. ./osgk record-header --file openspec/changes/alpha/ledger.md --kind evidence --task none --outcome done --summary '), `no-tests-entry names no command: ${r.error}`);
  // task 6.1: the printed call, run as given with a body, is accepted (the source, purpose and authority derived); the ledger is put back
  { const lp = join(fx.F, 'ledger.md'), keep = readFileSync(lp, 'utf8');
    const rr = spawnSync(process.execPath, [join(K, 'bin/record.mjs'), 'write', '--file', 'openspec/changes/alpha/ledger.md', '--kind', 'evidence', '--task', 'none', '--outcome', 'done', '--summary', 'tests pass', '--action', 'change.execute', '--route', 'pending', '--body-file', '-'], {cwd: fx.wt, env: {...process.env, ...s.env}, encoding: 'utf8', input: '## Number\nnone\n\n## Claim\nthe tests pass\n\n## Command or observation\nnode check\n\n## Result\nok\n\n## Verification\npass: ran\n'});
    expect(p, rr.status === 0 && /wrote entry \d+ \(change-ledger › evidence\)/.test(rr.stdout), `the printed tests-entry call: ${rr.stdout}${rr.stderr}`.slice(0, 400)); writeFileSync(lp, keep); }
  mkdirSync(join(fx.F, 'units'), {recursive: true}); writeFileSync(join(fx.F, 'units', '1.1.md'), fx.evidence('1.1').replace(/^\n---\n\n/, ''));
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('none', {action: 'change.execute', route: 'pending'}));
  appendFileSync(join(fx.F, 'tasks.md'), '  \n\n\n');   // C7a D9: tasks done strips the change's Markdown it commits
  r = go(fx, s, 'change.execute', 'tasks done');
  expect(p, r.commit && !/[ \t]$/m.test(G(fx.wt, ['show', `${r.commit}:${fx.rel('tasks.md')}`])) && !G(fx.wt, ['show', `${r.commit}:${fx.rel('tasks.md')}`]).endsWith('\n\n') && /^trailing whitespace removed: .*tasks\.md \(\d+ lines?\)$/m.test(r.output ?? ''), `tasks done strips trailing whitespace: ${r.error ?? r.output}`);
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
  // review.delivery (C6 D7): delivery passed continues to change.complete, findings and blocked to review.dispose; a code change in the route commit is refused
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
  // delivery passed checks the reviewed commit: no line, or another commit, is refused with the branch tip unchanged (a line naming the delivery commit is the case above)
  for (const [what, fix, want] of [['no line', e => e.replace(/^reviewed commit: .*\n/m, ''), /has no line "reviewed commit: <sha>"/], ['another commit', e => e.replace(/^reviewed commit: .*$/m, 'reviewed commit: 0000000'), /names the reviewed commit 0000000, not the delivery commit/]]) {
    fx = scratchExecution(); fx.deliver(ids(fx));
    const sr = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'review.delivery'}}), tip = G(fx.wt, ['rev-parse', 'HEAD']).trim();
    try { AC.start({action: 'review.delivery', slug: fx.name, cwd: fx.wt, env: sr.env, me: sr.me, find: none}); readAll(sr, 'review.delivery'); } catch (e) { p.push(`review.delivery start (${what}): ${e.message}`); continue; }
    appendFileSync(join(fx.F, 'ledger.md'), fix(REVIEW(fx.name, 98, 'review.delivery', 'delivery passed', tip)));
    r = go(fx, sr, 'review.delivery', 'delivery passed');
    expect(p, /^reviewed-commit \(retry-safe\)/.test(r.error ?? '') && want.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === tip, `delivery passed, ${what}: ${r.error ?? r.output}`);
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

// R2b D4 (Automated Evidence 11): no worker ritual when one session does the work. A single-session execution reaches tasks done
// with change.execute's own evidence entries and no execute.worker start or card; an apart unit keeps the ritual; a mixed
// execution admits both kinds of entry; every stop and blocked condition of the worker card is in do-here's text.
await group(15, 'no worker ritual: a single-session execution, an apart unit unchanged, a mixed execution, the worker card\'s conditions in do-here', async () => {
  const p = [], X = await imp('bin/lib/execute.mjs'), F = await imp('bin/lib/framework.mjs');
  const ids = fx => [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1]);
  const launch = {doReturn: () => ({result: 'delivered', reference: 'plan-1'}), startRun: () => ({r: {result: 'refused', problems: []}})};
  const go = (fx, s) => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: fx.wt, env: s.env, me: s.me, find: none, launch}); } catch (e) { return {error: e.message}; } };
  const cards = s => { const d = A.requestDir(s.me.reference, s.env); return existsSync(d) ? D.cardFiles(d).map(f => readFileSync(join(d, f), "utf8")) : []; };
  const run = (what, split) => {
    const fx = scratchExecution(), s = session(fx, {label: EX, profile: 'planner'});
    let r = startExec(fx, s); if (r.error) { p.push(`${what}: start: ${r.error}`); return; } readAll(s, 'change.execute');
    writeFileSync(join(fx.wt, 'a.txt'), 'delivered\n');
    const all = ids(fx), here = split ? all.slice(0, 1) : all, apart = split ? all.slice(1) : [];
    for (const id of here) appendFileSync(join(fx.F, 'ledger.md'), fx.evidence(id, {action: 'change.execute', route: 'pending'}));
    if (apart.length) { mkdirSync(join(fx.F, 'units'), {recursive: true}); writeFileSync(join(fx.F, 'units', `${apart.join('+')}.md`), apart.map(id => fx.evidence(id)).join('').replace(/^\n---\n\n/, '')); }
    appendFileSync(join(fx.F, 'tasks.md'), ' \t\n\n\n');   // C7a D9: --tick leaves tasks.md with no trailing whitespace
    const outs = [];
    for (const id of all) { const t = X.tick({wt: fx.wt, name: fx.name, task: id, profile: 'planner', env: s.env}); outs.push(t.output ?? ''); expect(p, t.ok, `${what}: tick ${id}: ${t.message ?? ''}`); }
    { const tt = readFileSync(join(fx.F, 'tasks.md'), 'utf8'); expect(p, !/[ \t]$/m.test(tt) && !/\n\n$/.test(tt) && /^trailing whitespace removed: .*tasks\.md \(\d+ lines?\)$/m.test(outs[0]) && outs.slice(1).every(o => !/trailing whitespace removed/.test(o)), `${what}: --tick and trailing whitespace: ${JSON.stringify(tt.slice(-40))} | ${outs[0].split('\n')[0]}`); }
    appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('none', {action: 'change.execute', route: 'pending'}));
    r = go(fx, s);
    expect(p, !!r.commit, `${what}: tasks done: ${r.error ?? r.output}`);
    if (!r.commit) return;
    const led = G(fx.wt, ['show', `${r.commit}:${fx.rel('ledger.md')}`]), ev = led.split('\n---\n').filter(x => /^kind: evidence$/m.test(x));
    for (const id of here) expect(p, ev.some(x => new RegExp(`^task: ${id.replace('.', '\\.')}$`, 'm').test(x) && /^action: change\.execute$/m.test(x) && /^route: tasks done$/m.test(x)), `${what}: the here entry for ${id} is not committed under change.execute`);
    for (const id of apart) expect(p, ev.some(x => new RegExp(`^task: ${id.replace('.', '\\.')}$`, 'm').test(x) && /^action: execute\.worker$/m.test(x)), `${what}: the apart entry for ${id} is not folded in`);
    expect(p, !existsSync(join(fx.F, 'units')) || !readdirSync(join(fx.F, 'units')).length, `${what}: unit files left`);
    if (!split) expect(p, !cards(s).some(c => /## The packet: unit/.test(c)) && !ev.some(x => /^action: execute\.worker$/m.test(x)), `${what}: an execute.worker card or entry`);
  };
  run('a single session', false);
  run('a mixed execution', true);
  // an apart unit keeps the ritual: the worker's packet names its unit file and the return
  { const fx = scratchExecution({tasks: SIX}), w = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'execute.worker'}, profile: 'worker'});
    const r = startWorker(fx, w, '1.1'), k = r.error ? '' : cardOf(w);
    expect(p, !r.error && /--file openspec\/changes\/alpha\/units\/1\.1\.md --kind evidence --task <number>/.test(k) && /Then: `\.\/osgk execute\.worker --route return`\./.test(k), `an apart unit: ${r.error ?? 'the ritual changed'}`); }
  // the worker card's stops and blocked conditions are in do-here's text, as F has them
  const doc = F.load(K), worker = doc.actions.find(a => a.id === 'execute.worker'), ce = doc.actions.find(a => a.id === 'change.execute');
  const wtext = [worker.fields.Purpose, ...worker.steps.map(x => x.text)].join('\n'), dh = ce.steps.find(x => x.label === 'do-here').text;
  const CONDITIONS = ["A failing attempt is corrected under `recovery.bounded` within the task's scope", 'never reconstructed from context', 'only the owner can make', 'ever change the plan', 'ever omit or redefine an approved requirement, task, safeguard, document or proof obligation', 'belongs to another target'];
  for (const c of CONDITIONS) { expect(p, wtext.includes(c) || worker.routes.some(r => (r.info ?? []).some(i => i.detail.includes(c))), `the worker card no longer says "${c}"`); expect(p, dh.includes(c), `do-here lacks the worker card's "${c}"`); }
  expect(p, !/\.\/osgk execute\.worker <name> --unit <tasks>` in this session/.test(dh), 'do-here still starts execute.worker in this session');
  return p;
});

// R2b D5 (Automated Evidence 12): the follow-ups check runs once, on the tasks done route. A new open follow-up refuses
// follow-up-new (stop), naming it and the blocked route, with nothing committed; none passes, and so does one a disposition names.
await group(16, 'follow-ups once: tasks done refuses follow-up-new with a new open follow-up, nothing committed; passes with none, and with one a disposition entry names', async () => {
  const p = [], X = await imp('bin/lib/execute.mjs'), FU = await imp('bin/lib/follow-ups.mjs');
  const launch = {doReturn: () => ({result: 'delivered', reference: 'plan-1'}), startRun: () => ({r: {result: 'refused', problems: []}})};
  const go = (fx, s) => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: fx.wt, env: s.env, me: s.me, find: none, launch}); } catch (e) { return {error: e.message}; } };
  const NOTE = FU.HEADINGS.map(h => `## ${h}\nnot checked\n`).join('\n');
  const prepared = () => {
    const fx = scratchExecution(), s = session(fx, {label: EX, profile: 'planner'});
    const r = startExec(fx, s); if (r.error) p.push(`start: ${r.error}`); else readAll(s, 'change.execute');
    writeFileSync(join(fx.wt, 'a.txt'), 'delivered\n');
    for (const id of [...readFileSync(join(fx.F, 'tasks.md'), 'utf8').matchAll(/^- \[ \] (\S+) /gm)].map(m => m[1])) { appendFileSync(join(fx.F, 'ledger.md'), fx.evidence(id, {action: 'change.execute', route: 'pending'})); X.tick({wt: fx.wt, name: fx.name, task: id, profile: 'planner', env: s.env}); }
    appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('none', {action: 'change.execute', route: 'pending'}));
    return {fx, s};
  };
  const add = fx => FU.addFollowUp({repo: fx.wt, for: `change ${fx.name}`, slug: 'noticed-thing', summary: 'a thing noticed', noteText: NOTE, owner: 'owner: keep it', header: {change: fx.name, action: 'change.execute', route: 'pending', session: 's-1', source: 's', purpose: 'p', base: 'abc1234'}});
  // a new open follow-up
  let {fx, s} = prepared(); const tip = G(fx.wt, ['rev-parse', 'HEAD']); let fu;
  try { fu = add(fx); } catch (e) { p.push(`add: ${e.message}`); return p; }
  let r = go(fx, s);
  expect(p, /^follow-up-new \(stop\)/.test(r.error ?? '') && (r.error ?? '').includes(fu.id) && /--route blocked/.test(r.error ?? '') && /Nothing was committed\./.test(r.error ?? ''), `follow-up-new: ${r.error ?? r.output}`);
  expect(p, G(fx.wt, ['rev-parse', 'HEAD']) === tip, 'something was committed under follow-up-new');
  // one a disposition entry names: passes
  expect(p, X.followUpCheck({repo: fx.repo, wt: fx.wt, name: fx.name}) !== null, 'the check passes before the disposition names it');
  const named = readFileSync(join(fx.F, 'ledger.md'), 'utf8');
  const disp = `\n---\n\n${head(90, 'review disposition', 'review.dispose', 'pending').replace('NAME', fx.name)}\n## Disposition\n${fu.id}\n`;
  writeFileSync(join(fx.F, 'ledger.md'), named + disp);
  const d = X.followUpCheck({repo: fx.repo, wt: fx.wt, name: fx.name});
  writeFileSync(join(fx.F, 'ledger.md'), named);
  expect(p, d === null, `a follow-up a disposition entry names is still refused: ${d}`);
  // none: tasks done commits
  ({fx, s} = prepared()); r = go(fx, s);
  expect(p, !!r.commit, `with no follow-up, tasks done: ${r.error ?? r.output}`);
  return p;
});

// Group 17: C7a D4 (Automated Evidence 4): a unit file removed by hand is found at tasks done and at execution-stop.
await group(17, 'unit-file-missing: tasks done and execution-stop name a removed unit file and the restore command, and commit nothing', async () => {
  const p = [], ES = await imp('bin/execution-stop.mjs');
  const noPaseo = join(TMP, 'no-paseo-17'); writeFileSync(noPaseo, '#!/bin/sh\nexit 1\n'); chmodSync(noPaseo, 0o755);
  const penv = {...process.env, OSGK_PASEO_CLI: noPaseo};
  const prep = () => { const fc = scratchExecution({tasks: SIX}), pl = session(fc, {label: EX, profile: 'planner'}), sr = startExec(fc, pl); if (sr.error) p.push(`start: ${sr.error}`); else readAll(pl, 'change.execute'); return {fc, pl}; };
  const snap = fc => G(fc.wt, ['rev-parse', 'HEAD']) + G(fc.wt, ['status', '--porcelain=v1', '--untracked-files=all']);
  const go = (x, state = 'closed') => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: x.fc.wt, env: x.pl.env, me: x.pl.me, find: () => ({planner: x.pl.me.reference, sessions: [{reference: 'w-m', profile: 'worker', unit: '1.2', state}]}), launch: {doReturn: () => ({result: 'delivered'})}}); } catch (e) { return {error: e.message}; } };
  const U = 'openspec/changes/alpha/units/1.2.md', MISSING = /^unit-file-missing \(stop\): unit 1\.2 \(worker session w-m\) has no unit file openspec\/changes\/alpha\/units\/1\.2\.md and no entry in the committed change ledger/;
  // one fixture for the four tasks-done cases: a refusal leaves nothing changed, so each case builds on the last
  let x = prep(), b = snap(x.fc), r = go(x);
  expect(p, MISSING.test(r.error ?? '') && /Nothing was committed\.$/.test(r.error) && snap(x.fc) === b, `no file, no entries: ${r.error ?? r.output}`);
  // a committed unit file deleted in the worktree: the restore command is named
  x.fc.commit({[x.fc.rel('units/1.2.md')]: x.fc.evidence('1.2', {verification: ''}).replace(/^\n---\n\n/, '')}, 'a committed unit file');
  rmSync(join(x.fc.F, 'units', '1.2.md')); b = snap(x.fc); r = go(x);
  expect(p, MISSING.test(r.error ?? '') && r.error.includes(`git checkout -- ${U}`) && snap(x.fc) === b, `committed file deleted: ${r.error ?? r.output}`);
  // the file restored, or the unit's entries already in the ledger: not this refusal
  G(x.fc.wt, ['checkout', '--', U]); r = go(x); expect(p, !/unit-file-missing/.test(r.error ?? ''), `the file present: ${r.error ?? r.output}`);
  G(x.fc.wt, ['rm', '-qf', '--', U]); appendFileSync(join(x.fc.F, 'ledger.md'), x.fc.evidence('1.2', {action: 'change.execute', route: 'pending'}));
  // F7 (Change Review round 1): entries drafted by hand in the worktree's ledger, uncommitted, do not satisfy D4 (called directly:
  // through the route, unit-taken-by-caller refuses such a draft first); committed, they do
  const EU = await imp('bin/lib/execute.mjs'), W17 = [{profile: 'worker', unit: '1.2', reference: 'w-m'}];
  b = snap(x.fc);
  expect(p, MISSING.test(EU.unitFileMissing(x.fc.wt, 'alpha', W17) ?? '') && snap(x.fc) === b, `the unit's entries only drafted in the worktree ledger: ${EU.unitFileMissing(x.fc.wt, 'alpha', W17)}`);
  x.fc.commit({[x.fc.rel('ledger.md')]: readFileSync(join(x.fc.F, 'ledger.md'), 'utf8')}, 'the unit entries, committed');
  expect(p, EU.unitFileMissing(x.fc.wt, 'alpha', W17) === null, `the unit's entries in the committed ledger: ${EU.unitFileMissing(x.fc.wt, 'alpha', W17)}`);
  // execution-stop: the same check before anything is closed; a worker that has written nothing is not stopped from stopping
  const stopFx = () => { const fx = scratchExecution({tasks: SIX}); const n = Math.max(...[...readFileSync(join(fx.F, 'ledger.md'), 'utf8').matchAll(/^entry: (\d+)$/gm)].map(m => Number(m[1]))) + 1;
    appendFileSync(join(fx.F, 'ledger.md'), `\n---\n\nentry: ${n}\nkind: review disposition\naction: review.dispose\nroute: correct plan\n\n## Disposition\n\nRevise task 1.2.\n`); return {fx, n}; };
  const runStop = ({fx, n}, ss, closed) => ES.runStop({env: penv, name: 'alpha', disposition: String(n), cwd: fx.wt, find: () => ({sessions: ss}), close: ref => { closed.push(ref); return {ok: true}; }});
  const W = {reference: 'w-m', profile: 'worker', unit: '1.2', state: 'running'};
  let st = stopFx(), closed = [];
  st.fx.commit({[st.fx.rel('units/1.2.md')]: st.fx.evidence('1.2', {verification: ''}).replace(/^\n---\n\n/, '')}, 'a committed unit file'); rmSync(join(st.fx.F, 'units', '1.2.md'));
  b = snap({wt: st.fx.wt}); r = runStop(st, [W], closed);
  expect(p, /^unit-file-missing \(stop\): .*git checkout -- openspec\/changes\/alpha\/units\/1\.2\.md.*Nothing was changed\.$/.test(r.refusal ?? '') && !closed.length && snap({wt: st.fx.wt}) === b, `execution-stop, committed file deleted: ${r.refusal ?? r.output}`);
  st = stopFx(); const rec = join(TMP, 'stop-17.jsonl');
  writeFileSync(rec, JSON.stringify({type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', name: 'write', arguments: {path: join(st.fx.wt, U)}}]}}) + '\n');
  r = runStop(st, [{...W, file: rec}], closed);
  expect(p, /^unit-file-missing \(stop\): unit 1\.2 \(worker session w-m\)/.test(r.refusal ?? '') && !closed.length, `execution-stop, a file its record shows it wrote: ${r.refusal ?? JSON.stringify(closed)}`);
  r = runStop(st, [W], closed);
  expect(p, !r.refusal && JSON.stringify(closed) === JSON.stringify(['w-m']), `execution-stop, a worker that wrote nothing: ${r.refusal ?? JSON.stringify(closed)}`);
  return p;
});

// Group 18: change guard-uncommitted-work-at-ticks: the entry snapshot, the touched-dirt refusal and the scope refusal.
await group(18, 'dirty at entry: the snapshot saves uncommitted work outside the change folder; dirt-touched and out-of-scope refuse ticks and tasks done, restore commands work', async () => {
  const p = [], X = await imp('bin/lib/execute.mjs'), CP = await imp('bin/lib/change-place.mjs');
  const fx = scratchExecution({design: '# Design\n\nFiles and state it may change: `a.txt`, `lib/`.\n\n## Self-check\nok\n'});
  const ex = session(fx, {label: {mode: 'GOVERNED', target: 'change alpha', action: 'change.execute'}, profile: 'executor'});
  const snapOf = () => { try { return JSON.parse(readFileSync(G(fx.wt, ['rev-parse', '--path-format=absolute', '--git-path', 'osgk/dirty-at-entry/alpha.json']).trim(), 'utf8')); } catch { return null; } };
  const T = join(fx.F, 'tasks.md');
  const tick = id => X.tick({wt: fx.wt, name: 'alpha', task: id, profile: 'planner', env: ex.env});
  const state = () => [readFileSync(T, 'utf8'), G(fx.wt, ['rev-parse', 'HEAD'])].join('\0');
  // 1.1: a tracked file modified and an untracked file, both outside the change folder; a change-folder edit is not recorded
  writeFileSync(join(fx.wt, 'b.txt'), 'dirty b\n'); writeFileSync(join(fx.wt, 'new.txt'), 'untracked\n'); mkdirSync(join(fx.F, 'evidence'), {recursive: true}); writeFileSync(join(fx.F, 'evidence', 'note.txt'), 'note\n');
  expect(p, snapOf() === null && X.dirtCheck({wt: fx.wt, name: 'alpha'}) === null, 'a check with no snapshot file must return null');
  { const r0 = startExec(fx, ex); if (r0.error) p.push(`start: ${r0.error}`); else readAll(ex, 'change.execute'); }   // the run block takes the snapshot
  const s1 = X.entrySnapshot({wt: fx.wt, name: 'alpha', plan: fx.plan}), sf = snapOf();
  expect(p, JSON.stringify(Object.keys(s1.files).sort()) === JSON.stringify(['b.txt', 'new.txt']) && s1.plan === fx.plan && JSON.stringify(sf) === JSON.stringify(s1), `the snapshot: ${JSON.stringify(s1)}`);
  for (const id of Object.values(s1.files)) { let ok = true; try { G(fx.wt, ['cat-file', '-e', id]); } catch { ok = false; } expect(p, ok, `blob ${id} not found`); }
  writeFileSync(join(fx.wt, 'b.txt'), 'edited after entry\n');   // a second entry keeps the first record, byte for byte
  const raw = () => readFileSync(G(fx.wt, ['rev-parse', '--path-format=absolute', '--git-path', 'osgk/dirty-at-entry/alpha.json']).trim(), 'utf8'), r0 = raw();
  X.entrySnapshot({wt: fx.wt, name: 'alpha', plan: fx.plan}); expect(p, raw() === r0, 'a second entry changed the snapshot file');
  const blockOf = () => X.executionBlock({repo: fx.repo, wt: fx.wt, name: 'alpha', tip: G(fx.wt, ['rev-parse', 'HEAD']).trim(), plan: fx.plan, env: ex.env});
  expect(p, /dirty at entry: 2 file\(s\) saved \(restore with git cat-file blob <id> > <path>\)/.test(blockOf()), 'the run block line');
  // 1.2: a tick is refused while a saved file is changed, and accepted after the printed restore command
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.1', {action: 'change.execute', route: 'pending'}));
  const before = state(), r = tick('1.1');
  expect(p, !r.ok && /^dirt-touched \(stop\): b\.txt \(restore: git cat-file blob [0-9a-f]+ > 'b\.txt'\)/.test(r.message) && !/new\.txt/.test(r.message) && state() === before, `dirt-touched on --tick: ${r.message}`);
  const cmd = /restore: (git cat-file blob [0-9a-f]+ > 'b\.txt')\)/.exec(r.message)[1];
  execFileSync('sh', ['-c', cmd], {cwd: fx.wt});
  expect(p, readFileSync(join(fx.wt, 'b.txt'), 'utf8') === 'dirty b\n', 'the restore command did not restore the entry content');
  expect(p, tick('1.1').ok, 'a tick after the restore was refused');
  // 1.3: scope. 1.2 is refused for a stray file, accepted when an evidence entry names it, and for a file under a design directory
  mkdirSync(join(fx.wt, 'lib'), {recursive: true}); writeFileSync(join(fx.wt, 'lib/x.js'), 'x\n'); writeFileSync(join(fx.wt, 'stray.txt'), 's\n');
  appendFileSync(join(fx.F, 'ledger.md'), fx.evidence('1.2', {action: 'change.execute', route: 'pending'}));
  const b2 = state(), r2 = tick('1.2');
  expect(p, !r2.ok && /^out-of-scope \(retry-safe\): stray\.txt changed but is named neither/.test(r2.message) && !/lib\/x\.js/.test(r2.message) && state() === b2, `out-of-scope on --tick: ${r2.message}`);
  const L = join(fx.F, 'ledger.md');
  const led = readFileSync(L, 'utf8'), at = led.lastIndexOf('## Path or commit\nnone');
  writeFileSync(L, led.slice(0, at) + '## Path or commit\nstray.txt: the task needed it' + led.slice(at + '## Path or commit\nnone'.length));
  expect(p, tick('1.2').ok, `a tick with the path named in the evidence entry: ${tick('1.2').message}`);
  // tasks done: the same two refusals commit nothing, and the passing run prints the claimed line
  appendFileSync(L, fx.evidence('1.3', {action: 'change.execute', route: 'pending'}) + fx.evidence('none', {action: 'change.execute', route: 'pending'}));
  expect(p, tick('1.3').ok, 'tick 1.3');
  const go = () => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: fx.wt, env: ex.env, me: ex.me, find: none, launch: {doReturn: () => ({result: 'delivered', reference: 'plan-1'}), startRun: () => ({r: {result: 'refused', problems: []}})}}); } catch (e) { return {error: e.message}; } };
  const head = G(fx.wt, ['rev-parse', 'HEAD']);
  writeFileSync(join(fx.wt, 'b.txt'), 'touched again\n');
  let g = go(); expect(p, /^dirt-touched \(stop\): b\.txt .*Nothing was committed\.$/.test(g.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `tasks done dirt-touched: ${g.error ?? g.output}`);
  execFileSync('sh', ['-c', cmd], {cwd: fx.wt}); writeFileSync(join(fx.wt, 'other.txt'), 'o\n');
  g = go(); expect(p, /^out-of-scope \(retry-safe\): other\.txt changed/.test(g.error ?? '') && /Nothing was committed\.$/.test(g.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']) === head, `tasks done out-of-scope: ${g.error ?? g.output}`);
  rmSync(join(fx.wt, 'other.txt'));
  g = go(); expect(p, !g.error && /^claimed in evidence: stray\.txt \(entry \d+\)$/m.test(g.output ?? ''), `tasks done passes and prints the claimed line: ${g.error ?? g.output}`);
  // a path with a space and a single quote: the printed restore command, run through sh, restores that file only
  { const odd = "sp ace's.txt", fp = join(fx.wt, odd); writeFileSync(fp, 'odd entry\n'); writeFileSync(join(fx.wt, 'sp.txt'), 'decoy\n');
    X.entrySnapshot({wt: fx.wt, name: 'alpha-quote', plan: fx.plan}); writeFileSync(fp, 'odd changed\n');
    const m = X.dirtCheck({wt: fx.wt, name: 'alpha-quote'}), c = /restore: (git cat-file blob [0-9a-f]+ > 'sp ace'\\''s\.txt')\)/.exec(m ?? '')?.[1];
    expect(p, !!c, `quoted restore command for a path with a space and a quote: ${m}`);
    if (c) { execFileSync('sh', ['-c', c], {cwd: fx.wt}); expect(p, readFileSync(fp, 'utf8') === 'odd entry\n' && readFileSync(join(fx.wt, 'sp.txt'), 'utf8') === 'decoy\n', 'the quoted restore command restored the wrong file'); } }
  // designPaths: the heading form and the inline form
  expect(p, JSON.stringify(CP.designPaths('## Files and state it may change\n\n`a/b.js`, `c.md`\n\n## Next\n`d.md`\n')) === JSON.stringify(['a/b.js', 'c.md']), 'designPaths, heading form');
  expect(p, JSON.stringify(CP.designPaths('x\n\nFiles and state it may change: `a/b.js`, `c.md`, and this folder.\n\nSee `d.md`.\n')) === JSON.stringify(['a/b.js', 'c.md']), 'designPaths, inline form');
  return p;
});

// Group 19: change execution-guards-own-workers: the guards count only the change's own sessions, not the parent idea's.
await group(19, 'own workers only: an idea worker is neither refused nor closed nor listed; a change worker and an unlabelled one still are', async () => {
  const p = [], X = await imp('bin/lib/execute.mjs'), ES = await imp('bin/lib/execution-stop.mjs');
  const fx = scratchExecution({tasks: SIX});
  const IW = {reference: 'w-idea', profile: 'worker', unit: 'baseline-measurement', state: 'closed', label: {target: 'idea demo'}};
  const CW = {reference: 'w-chg', profile: 'worker', unit: '1.2', state: 'closed', label: {target: 'change alpha'}};
  const NW = {reference: 'w-none', profile: 'worker', unit: '1.2', state: 'closed', label: null};
  // (a) the change worker is named, the idea worker is not
  let m = X.unitFileMissing(fx.wt, 'alpha', [IW, CW]) ?? '';
  expect(p, /unit 1\.2 \(worker session w-chg\)/.test(m) && !m.includes('baseline-measurement'), `(a) both workers: ${m}`);
  // (b) the idea worker alone: no refusal from any of the three checks
  expect(p, X.unitFileMissing(fx.wt, 'alpha', [IW]) === null, '(b) unitFileMissing refused the idea worker');
  expect(p, AC.unitTakenCheck(fx.wt, 'alpha', [IW]) === null, '(b) unitTakenCheck refused the idea worker');
  const t = AC.tasksDoneCheck(fx.wt, 'alpha', [IW]);
  expect(p, !/baseline-measurement|w-idea/.test(t ?? ''), `(b) tasksDoneCheck: ${t}`);
  // (c) a worker whose label cannot be read is still counted
  m = X.unitFileMissing(fx.wt, 'alpha', [NW]) ?? '';
  expect(p, /^unit-file-missing \(stop\): unit 1\.2 \(worker session w-none\)/.test(m), `(c) unlabelled worker: ${m}`);
  // (d) execution-stop closes no idea session, and with only it live says nothing is executing
  const closed = [], r = ES.executionStop({wt: fx.wt, name: 'alpha', disposition: '1', sessions: [{...IW, state: 'running'}], close: ref => { closed.push(ref); return {ok: true}; }});
  expect(p, !closed.length && /no executor or worker session/.test(r.output ?? ''), `(d) execution-stop: ${r.output ?? r.refusal} closed ${JSON.stringify(closed)}`);
  // (e) the run block does not list the idea worker
  const b = X.executionBlock({repo: fx.repo, wt: fx.wt, name: 'alpha', tip: G(fx.wt, ['rev-parse', 'HEAD']).trim(), plan: fx.plan, env: fx.env, sessions: () => [IW, CW], recordOf: () => null});
  expect(p, !b.includes('w-idea') && b.includes('w-chg'), '(e) the run block named the idea worker or missed the change worker');
  return p;
});

// Group 20: route commits are the change's own (change execution-guards-own-workers, design decision 5): another change's
// plan passed commit merged into this branch's history is neither listed nor taken as the review baseline.
await group(20, "route commits are the change's own: another change's route commits in the branch history are ignored", async () => {
  const p = [], GC = await imp('bin/lib/git-changes.mjs'), X = await imp('bin/lib/execute.mjs'), fx = scratchExecution();
  const own = G(fx.wt, ['rev-list', '--reverse', `main..change/${fx.name}`]).trim().split('\n');
  G(fx.wt, ['reset', '-q', '--hard', 'main']);
  G(fx.wt, ['commit', '-q', '--allow-empty', '-m', trailers('review.planning', 'plan passed', 'other')]);
  const foreign = G(fx.wt, ['rev-parse', 'HEAD']).trim();
  G(fx.wt, ['cherry-pick', '--allow-empty', '--keep-redundant-commits', ...own]);
  const plan = G(fx.wt, ['log', '-1', '--format=%H', '--grep=^Osgk-Route: plan written$']).trim();
  const rc = GC.routeCommits(fx.repo, fx.name);
  expect(p, rc.length === 3 && !rc.some(c => c.commit === foreign), `(a) routeCommits: ${JSON.stringify(rc)}`);
  let b; try { b = GC.reviewBaseline(fx.repo, fx.name); } catch (e) { b = {error: e.message}; }
  expect(p, b.baseline === fx.plan && b.kind === 'first delivery', `(b) reviewBaseline: ${JSON.stringify(b).slice(0, 300)}`);
  expect(p, X.planPassed(fx.repo, fx.name, G(fx.wt, ['rev-parse', 'HEAD']).trim()).plan === plan, '(c) the plan-commit lookup missed the own plan written commit');
  return p;
});

// Group 21 (task 4.1 of change kit-breaking-defect-fixes): tasks done makes a trial merge of the qualified default into the delivery, so a clash shows before the delivery review.
await group(21, 'tasks done: a trial merge of the default refuses default-conflict with the paths and moves nothing; an unrelated default change passes it', async () => {
  const p = [], XE = await imp('bin/lib/execute.mjs');
  const go = (fx, s) => { try { return AC.route({action: 'change.execute', routeName: 'tasks done', cwd: fx.wt, env: s.env, me: s.me, find: none, launch: {doReturn: () => ({result: 'delivered', reference: 'x'}), startRun: () => ({r: {result: 'refused', problems: []}})}}); } catch (e) { return {error: e.message}; } };
  const ready = fx => { const s = session(fx, {label: EX, profile: 'planner'}); const r = startExec(fx, s); if (r.error) p.push(`start: ${r.error}`); else readAll(s, 'change.execute'); return s; };
  const onDefault = (fx, file, text) => { const cur = G(fx.repo, ['rev-parse', '--abbrev-ref', 'HEAD']).trim(); writeFileSync(join(fx.repo, file), text); G(fx.repo, ['add', file]); G(fx.repo, ['commit', '-qm', `default: ${file}`]); return cur; };
  // (a) both sides changed the same file
  let fx = scratchExecution(), s = ready(fx);
  writeFileSync(join(fx.wt, 'clash.txt'), 'branch side\n'); G(fx.wt, ['add', 'clash.txt']); G(fx.wt, ['commit', '-qm', 'branch: clash.txt']);
  onDefault(fx, 'clash.txt', 'default side\n');
  const tip = G(fx.wt, ['rev-parse', 'HEAD']).trim(), log = G(fx.wt, ['log', '--format=%H']), refs = G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']);
  let r = go(fx, s);
  expect(p, /^default-conflict \(blocked\):/.test(r.error ?? '') && /clash\.txt/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === tip && G(fx.wt, ['log', '--format=%H']) === log && G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']) === refs, `a clash with the default: ${r.error ?? r.output}`);
  // (b) the default changed an unrelated file: the trial merge is clean, and the file is not in the delivery's scope check
  fx = scratchExecution(); s = ready(fx); onDefault(fx, 'unrelated.txt', 'other change\n');
  r = go(fx, s);
  expect(p, !/default-conflict/.test(r.error ?? '') && /^tasks-open/.test(r.error ?? ''), `an unrelated default change passes the trial merge: ${r.error ?? r.output}`);
  const sc = XE.scopeCheck({wt: fx.wt, name: fx.name});
  expect(p, !sc || !/unrelated\.txt/.test(sc), `scopeCheck names the default's file: ${sc}`);
  // (c) the clashing file is only staged on the branch: the trial merge tests the delivery (the index), not HEAD
  fx = scratchExecution(); s = ready(fx);
  writeFileSync(join(fx.wt, 'staged-clash.txt'), 'branch side\n'); G(fx.wt, ['add', 'staged-clash.txt']);
  onDefault(fx, 'staged-clash.txt', 'default side\n');
  const tip3 = G(fx.wt, ['rev-parse', 'HEAD']).trim(), refs3 = G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']);
  r = go(fx, s);
  expect(p, /^default-conflict \(blocked\):/.test(r.error ?? '') && /staged-clash\.txt/.test(r.error ?? '') && G(fx.wt, ['rev-parse', 'HEAD']).trim() === tip3 && G(fx.repo, ['for-each-ref', '--format=%(refname) %(objectname)']) === refs3, `a staged-only clash: ${r.error ?? r.output}`);
  return p;
});

// Group 22 (change fewer-mechanical-steps, decision 3): change.execute --status prints the task state without the card.
await group(22, 'change.execute --status: the ticked count and the next task; no file, ref or label changes; every task ticked prints no next task', async () => {
  const p = [], fx = scratchExecution(), s = session(fx, {label: null});
  const status = (me = s.me, env = s.env) => { const cwd = process.cwd(); process.chdir(fx.wt); try { return AC.execStatusCommand({action: 'change.execute', rest: ['alpha', '--status'], si: 1, env, me, cwd: fx.wt}); } catch (e) { return {error: e.message}; } finally { process.chdir(cwd); } };
  const T = join(fx.F, 'tasks.md'), before = unchanged(fx, s), labelBefore = JSON.stringify(A.currentState(s.me, s.env).state?.label ?? null);
  let r = status();
  const ts = readFileSync(T, 'utf8'), open = [...ts.matchAll(/^- \[ \] (\d+\.\d+) /gm)].map(m => m[1]);
  expect(p, !r.error && r.exit === 0 && /^plan\.progress: 0 of \d+ ticked/m.test(r.out) && new RegExp(`^next: ${open[0].replace('.', '\\.')} `, 'm').test(r.out), `the count and the next task: ${r.error ?? r.out}`);
  expect(p, unchanged(fx, s) === before && JSON.stringify(A.currentState(s.me, s.env).state?.label ?? null) === labelBefore, 'status changed a file, a ref or the label');
  writeFileSync(T, ts.replace(/- \[ \]/g, '- [x]'));
  r = status();
  expect(p, !r.error && /^plan\.progress: (\d+) of \1 ticked/m.test(r.out) && /^next: none \(every task is ticked\)$/m.test(r.out) && !/^next: \d/m.test(r.out), `every task ticked: ${r.error ?? r.out}`);
  r = AC.execStatusCommand ? (() => { try { return AC.execStatusCommand({action: 'change.complete', rest: ['alpha', '--status'], si: 1, env: s.env, me: s.me, cwd: fx.wt}); } catch (e) { return {error: e.message}; } })() : {};
  expect(p, /^--status belongs to change\.execute or change\.complete/.test(r.error ?? ''), `another action: ${r.error ?? r.out}`);
  // --run and --step belong to change.complete: change.execute refuses them and prints no task state
  for (const f of ['--run', '--step']) {
    const cwd = process.cwd(); process.chdir(fx.wt); let o;
    try { o = await Promise.resolve().then(() => AC.main(['change.execute', 'alpha', f], s.env)).then(x => ({out: x.out}), e => ({error: e.message})); } finally { process.chdir(cwd); }
    expect(p, o.error && !/plan\.progress/.test(o.error), `change.execute alpha ${f} is refused with no task state: ${o.error ?? o.out}`);
  }
  return p;
});

rmSync(TMP, {recursive: true, force: true});
const secs = ((Date.now() - started) / 1000).toFixed(1);
console.log(`${cases} case group${cases === 1 ? '' : 's'}, ${failures} problem${failures === 1 ? '' : 's'}, ${secs} s`);
if (!noTimeLimit && Date.now() - started > 60000) { console.log('FAIL the run took more than 60 seconds'); failures++; }
process.exit(failures ? 1 : 0);
