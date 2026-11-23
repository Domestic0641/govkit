#!/usr/bin/env node
// The rehearsal (task 9.1): the driver, with no model, on a scratch copy of T and the fake harness stub-paseo.mjs with the
// canned turns of rehearsal-turns.mjs. It runs (a), saves, (b) after a rebuild, then c1, c2 and c3 each after a restore,
// and expects verify to pass every row of each. Then run (a) again on a fresh T built from a copy of K whose readiness hook
// is removed (BEFORE_COMMIT's `change.write/plan written` in bin/action.mjs): the readiness row must fail.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep] [--only a,b,c1,c2,c3,mutant]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, cpSync, readFileSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'c4-rehearse-')), keep = process.argv.includes('--keep');
const oi = process.argv.indexOf('--only'), only = oi > 0 ? process.argv[oi + 1].split(',') : null, want = x => !only || only.includes(x);
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
const setup = (tag, kit) => {
  const T = join(TMP, `T-${tag}`), R = join(TMP, `R-${tag}`), STUB = join(TMP, `stub-${tag}`);
  return {...base, C4_T: T, C4_R: R, C4_KIT: kit, C4_SETTLE_MS: '2500', C4_POLL_MS: '300', C4_TURN_MIN: '4', C4_REVIEW_TURN_MIN: '6', C4_RUN_MIN: '12', C4_STOP_GRACE_MIN: '0.5',
    OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: STUB, STUB_T: T, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: kit,
    PI_CODING_AGENT_DIR: piDir, PI_CODING_AGENT_SESSION_DIR: join(TMP, 'sessions'), TMPDIR: join(TMP, 'tmp'), PASEO_HOME: join(STUB, 'paseo-home'),
    OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: '/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec', OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300'};
};
const fails = [];
const sh = (env, cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, r, expect = true) => { const ok = r.ok === expect; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); } return r; };
// the caller: one stub session that holds the driver's reference, as the executor's session does in the live runs
const caller = env => { const c = JSON.parse(sh(env, env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'claude-bridge/claude-sonnet-5-5', '--thinking', 'medium', 'hold: reply only ready']).out); env.PASEO_AGENT_ID = c.agentId; };
const D = (env, ...a) => sh(env, process.execPath, [join(HERE, 'driver.mjs'), ...a]);
const RUNS = {a: ['approve-intent', 'no-research', 'single-change', 'approve-meaning'], b: ['approve-intent', 'no-research', 'single-change', 'approve-meaning-plan-only'], c1: [], c2: [], c3: ['approve-revision']};
function play(env, run, expectPass = true) {
  if (!step(`${run}: start`, D(env, 'start', `${run}-r1`)).ok) return null;
  for (const k of RUNS[run]) step(`${run}: say ${k}`, D(env, 'say', `${run}-r1`, k));
  const v = D(env, 'end', `${run}-r1`);
  step(`${run}: end and verify${expectPass ? '' : ' (expected to fail)'}`, v, expectPass);
  return v;
}
try {
  const env = setup('main', K); caller(env);
  step('rebuild T', D(env, 'rebuild'));
  if (want('a')) { play(env, 'a'); step('save after run (a)', D(env, 'save')); }
  for (const run of ['b', 'c1', 'c2', 'c3']) if (want(run)) play(env, run);
  if (want('mutant')) {
    // the mutant: a copy of K whose `plan written` route runs no readiness
    const KM = join(TMP, 'K-mutant'); cpSync(K, KM, {recursive: true, filter: s => !/\/node_modules(\/|$)/.test(s)});
    const f = join(KM, 'bin/action.mjs'), t = readFileSync(f, 'utf8');
    const cut = t.replace(/(  'change\.write\/plan written': \(\{repo, wt, name, files, tip, env\}\) => \{\n)[\s\S]*?\n  \},\n/, '$1    return null;   // the rehearsal\'s mutant: the readiness hook removed\n  },\n');
    if (cut === t) throw new Error('the mutant: the readiness hook was not found in bin/action.mjs');
    writeFileSync(f, cut);
    const em = setup('mutant', KM); caller(em);
    step('rebuild the mutant T', D(em, 'rebuild'));
    const v = play(em, 'a', false);
    step('the mutant fails the readiness row A2', {ok: !!v && /FAIL A2 /.test(v.out), out: v?.out ?? '', err: v?.err ?? ''});
  }
} catch (e) { fails.push(e.message); console.log(`FAIL ${e.stack}`); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
