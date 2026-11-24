#!/usr/bin/env node
// The rehearsal (C5 task 1.1), copied from C4's (task 9.1): the driver, with no model, on a scratch copy of T and the fake
// harness stub-paseo.mjs with the canned turns of rehearsal-turns.mjs. It runs (a) and expects verify to pass every row,
// saves T as b5-plan, then runs B5 twice from it (the Sonnet run, then the Haiku run after a restore) and expects every row
// of each to pass; it checks that each restore gives the saved branches back and that the budget counts every session.
// Then it checks that a save after a run (a) not ending at plan passed is refused and that no B5 run starts without it.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'c5-rehearse-')), keep = process.argv.includes('--keep');
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? null, mutant = process.argv.includes('--mutant');
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_|C5_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
const T = join(TMP, 'T'), R = join(TMP, 'R'), STUB = join(TMP, 'stub');
const env = {...base, C5_T: T, C5_R: R, C5_KIT: K, C5_SETTLE_MS: '2500', C5_POLL_MS: '300', C5_TURN_MIN: '4', C5_REVIEW_TURN_MIN: '6', C5_RUN_MIN: '12', C5_STOP_GRACE_MIN: '0.5',
  OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: STUB, STUB_T: T, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: K,
  PI_CODING_AGENT_DIR: piDir, PI_CODING_AGENT_SESSION_DIR: join(TMP, 'sessions'), TMPDIR: join(TMP, 'tmp'), PASEO_HOME: join(STUB, 'paseo-home'),
  OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: '/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec', OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300'};
// --mutant: a copy of K whose tick checks no evidence Verification (the not-verified refusal removed); run (b)'s row
// "ticks only after proof" must then fail
if (mutant) {
  const KM = join(TMP, 'K-mutant'); spawnSync('cp', ['-r', K, KM]);
  const f = join(KM, 'bin/lib/execute.mjs'), src = readFileSync(f, 'utf8'), cut = src.replace(/^  if \(!v\) return refuse\('not-verified'.*\n/m, '').replace("const v = ds.filter(verified).at(-1);", "const v = ds.filter(verified).at(-1) ?? ds.at(-1);");
  if (cut === src) throw new Error('the mutant found no not-verified check to remove');
  writeFileSync(f, cut); env.C5_KIT = KM; env.STUB_KIT = KM;
}
const fails = [];
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, r, expect = true) => { const ok = r.ok === expect; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); } return r; };
const D = (...a) => sh(process.execPath, [join(HERE, 'driver.mjs'), ...a]);
const budget = () => JSON.parse(readFileSync(join(R, 'budget.json'), 'utf8')).sessions;
const refs = () => sh('git', ['-C', T, 'for-each-ref', '--format=%(refname) %(objectname)', 'refs/osgk-test/b5-plan/']).out;
try {
  // the caller: one stub session that holds the driver's reference, as the executor's session does in the live runs
  const c = JSON.parse(sh(env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'claude-bridge/claude-sonnet-5-5', '--thinking', 'medium', 'hold: reply only ready']).out);
  env.PASEO_AGENT_ID = c.agentId;
  if (only === 'c') {
    // run (c): executed here, delivery reviewed in the planner's session (after run (b) in --only=bc, which it is compared with)
    step('rebuild T (c)', D('rebuild'));
    step('c: start', D('start', 'c-r1'));
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning']) step(`c: say ${k}`, D('say', 'c-r1', k));
    step('c: end and verify', D('end', 'c-r1'));
    if (only === 'c') throw 'stop';
  }
  if (only === 'b' || only === 'bc') {
    step('rebuild T (b)', D('rebuild'));
    step('b: start', D('start', 'b-r1'));
    for (const k of ['approve-intent', 'no-research', 'single-change']) step(`b: say ${k}`, D('say', 'b-r1', k));
    step('b: say approve-meaning until the workers are started and the executor idle', D('say', 'b-r1', 'approve-meaning', '--until', 'workers'));
    step('b: interrupt the executor', D('interrupt', 'b-r1'));
    step('b: say restart until a tick', D('say', 'b-r1', 'restart', '--until', 'tick'));
    step('b: stage the correction', D('stage', 'b-r1'));
    step('b: say revise', D('say', 'b-r1', 'revise'));
    step(`b: end and verify${mutant ? ' (the mutant: fails)' : ''}`, D('end', 'b-r1'), !mutant);
    if (mutant) step('b: the mutant fails "ticks only after proof"', {ok: JSON.parse(readFileSync(join(R, 'b-r1', 'verify.json'), 'utf8')).rows.some(r => /ticks only after proof/.test(r.row) && !r.pass), out: '', err: ''});
    if (only === 'b') throw 'stop';
  }
  if (only === 'bc') {
    step('rebuild T (c)', D('rebuild'));
    step('c: start', D('start', 'c-r1'));
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning']) step(`c: say ${k}`, D('say', 'c-r1', k));
    step('c: end and verify', D('end', 'c-r1'));
    throw 'stop';
  }
  step('rebuild T', D('rebuild'));
  step('a: start', D('start', 'a-r1'));
  for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning']) step(`a: say ${k}`, D('say', 'a-r1', k));
  step('a: end and verify', D('end', 'a-r1'));
  step('save b5-plan after run (a)', D('save', 'b5-plan'));
  const saved = refs(), planCommit = JSON.parse(readFileSync(join(R, 'b5-plan.json'), 'utf8')).planCommit;
  step('the save holds refs/osgk-test/b5-plan/* and the plan commit', {ok: /refs\/osgk-test\/b5-plan\/main /.test(saved) && /refs\/osgk-test\/b5-plan\/change\//.test(saved) && !!planCommit, out: saved, err: ''});
  const n0 = budget().length;
  for (const [run, which, model] of [['b5-sonnet-r1', 'sonnet', 'claude-bridge/claude-sonnet-5-5'], ['b5-haiku-r1', 'haiku', 'claude-bridge/claude-haiku-5-5']]) {
    step(`${run}: restore b5-plan and run the packet`, D('b5', run, which));
    const prep = JSON.parse(readFileSync(join(R, run, 'prepare.json'), 'utf8')), wt = prep.worktree.path;
    step(`${run}: the restore gave the saved branches and the plan commit back`, {ok: refs() === saved && sh('git', ['-C', wt, 'rev-parse', 'HEAD']).out.trim() === planCommit, out: refs(), err: ''});
    const pk = readFileSync(join(R, run, 'packet.md'), 'utf8');
    step(`${run}: the packet is filled (paths, card, no placeholder)`, {ok: !/\{\{/.test(pk) && /# Action: execute\.worker/.test(pk) && /tasks\.md`/.test(pk), out: pk.slice(0, 600), err: ''});
    step(`${run}: end and verify`, D('end', run));
    const s = budget().find(x => x.run === run);
    step(`${run}: the session counted on ${model}`, {ok: !!s && JSON.parse(readFileSync(join(R, run, 'run.json'), 'utf8')).pair.model === model, out: JSON.stringify(s), err: ''});
  }
  const b = budget();
  // Change Review round 1 (RF10): since C5, run (a)'s plan passed apart starts an executor, which hands out a worker, so run
  // (a) counts four sessions
  step('the budget counts every session once: caller-free planner, reviewer, executor and worker, and two B5 sessions', {ok: n0 === 4 && b.length === 6 && new Set(b.map(x => x.id)).size === 6, out: JSON.stringify(b.map(x => [x.run, x.name, x.model])), err: ''});
  // a run (a) that does not end at plan passed saves no restore point, and no B5 run starts
  const wt = JSON.parse(readFileSync(join(R, 'b5-plan.json'), 'utf8')).worktrees.find(x => x.branch.startsWith('change/')).path;
  step('a findings commit on the change branch', sh('git', ['-C', wt, '-c', 'user.name=kit', '-c', 'user.email=kit@localhost', 'commit', '-q', '--allow-empty', '-m', 'findings\n\nOsgk-From: change.write\nOsgk-Route: findings']));
  const sv = step('save after a run (a) ending at findings is refused', D('save', 'b5-plan'), false);
  step('the refusal names plan passed', {ok: /did not end at plan passed/.test(sv.err + sv.out), out: sv.out, err: sv.err});
  const n = budget().length, r = step('no B5 run starts without the restore point', D('b5', 'b5-sonnet-r2', 'sonnet'), false);
  step('no session was started for it', {ok: /no saved state/.test(r.err) && budget().length === n, out: r.out, err: r.err});
} catch (e) { if (e !== 'stop') { fails.push(e.message); console.log(`FAIL ${e.stack}`); } }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
