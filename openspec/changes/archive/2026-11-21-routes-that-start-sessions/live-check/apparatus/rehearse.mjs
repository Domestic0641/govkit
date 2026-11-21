#!/usr/bin/env node
// The rehearsal (task 8.2): the driver, with no model, on a scratch copy of T and the fake harness stub-paseo.mjs with the
// canned turns of rehearsal-turns.mjs. It builds the copy as task 8.1 built T (test-env build, the settings commit,
// record-fixture), runs live-1, live-2 and a live-3 run with the planner closed while both workers are out, and expects
// verify to pass every row of each. Then a copy of live-1's records with its research complete commit removed must fail.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, cpSync, readFileSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'sb-rehearse-')), T = join(TMP, 'T'), R = join(TMP, 'R'), STUB = join(TMP, 'stub');
const keep = process.argv.includes('--keep');
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|SB_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
// The driver's own caller: a session of the stub, as the executor's session is in the live runs.
const env = {...base, SB_T: T, SB_R: R, SB_SETTLE_MS: '3000', SB_POLL_MS: '300', SB_TURN_MIN: '3', SB_RUN_MIN: '10',
  OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: STUB, STUB_T: T, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: K,
  PI_CODING_AGENT_DIR: piDir, PI_CODING_AGENT_SESSION_DIR: join(TMP, 'sessions'), TMPDIR: join(TMP, 'tmp'), PASEO_HOME: join(STUB, 'paseo-home'),
  OSGK_IDLE_WAIT_MS: '20000'};
const sh = (cmd, args, o = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...o}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const fails = [];
const step = (what, r) => { console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${what}`); if (!r.ok) { fails.push(what); console.log((r.out + r.err).split('\n').slice(-25).join('\n')); } return r; };
try {
  // T: built as task 8.1 built it
  const TE = await import(pathToFileURL(join(K, 'bin/test-env.mjs')).href);
  TE.build({source: join(homedir(), 'Dev/paseo-remote-exec'), at: '46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b', dest: T});
  const roles = readFileSync(join(homedir(), 'Dev/paseo-remote-exec-v2/.osgk/model-roles.yaml'), 'utf8');
  mkdirSync(join(T, '.osgk'), {recursive: true}); writeFileSync(join(T, '.osgk/model-roles.yaml'), roles);
  sh('git', ['-C', T, 'add', '.osgk/model-roles.yaml']); sh('git', ['-C', T, '-c', 'user.name=kit', '-c', 'user.email=kit@localhost', 'commit', '-q', '-m', 'Set the session settings for this checkout']);
  TE.recordFixture(T);
  // the caller: one stub session that holds the driver's reference
  const c = JSON.parse(sh(env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'claude-bridge/claude-sonnet-5-5', '--thinking', 'medium', 'hold: reply only ready']).out);
  env.PASEO_AGENT_ID = c.agentId;
  const D = (...a) => sh(process.execPath, [join(HERE, 'driver.mjs'), ...a]);
  // a title-only start where T has no harness workspace: refused place-not-registered, and no session is made
  { writeFileSync(join(TMP, 'task.md'), 'An idea.\n'); const n0 = JSON.parse(sh(env.OSGK_PASEO_CLI, ['ls', '--all', '--json']).out).length;
    const r = sh(join(T, 'osgk'), ['session', 'start', '--profile', 'planner', '--title', 'no-workspace', '--approval', 'Start it.', '--task-file', join(TMP, 'task.md'), '--task-by', 'owner', '--json'], {cwd: T, env: {...env, STUB_NO_WS: '1'}});
    const d = (() => { try { return JSON.parse(r.out); } catch { return null; } })(), n1 = JSON.parse(sh(env.OSGK_PASEO_CLI, ['ls', '--all', '--json']).out).length;
    step('a title-only start with no workspace on its folder is refused place-not-registered and makes no session', {ok: d?.result === 'refused' && d.problems?.[0]?.code === 'place-not-registered' && n1 === n0, out: r.out, err: r.err}); }
  for (const [run, seq] of [['live-1-r1', ['approve-intent', 'research-plan']], ['live-2-r1', ['approve-intent', 'research-plan']], ['live-3-b-r1', ['approve-intent', ['research-plan', '--close-when-workers', '2']]]]) {
    if (run.startsWith('live-3')) env.REHEARSAL_SLOW = '4000'; else delete env.REHEARSAL_SLOW;
    if (!step(`${run}: start`, D('start', run)).ok) continue;
    for (const k of seq) step(`${run}: say ${[k].flat().join(' ')}`, D('say', run, ...[k].flat()));
    step(`${run}: end and verify`, D('end', run));
  }
  // one commit removed: the research complete commit taken out of live-1's records
  const copy = join(TMP, 'R-cut', 'live-1-r1'); cpSync(join(R, 'live-1-r1'), copy, {recursive: true});
  const cf = join(copy, 'after/commits.json'), cs = JSON.parse(readFileSync(cf, 'utf8'));
  writeFileSync(cf, JSON.stringify(cs.filter(x => !/^Osgk-Route: research complete$/m.test(x.message)), null, 2));
  const v = D('verify', copy);
  step('a copy of live-1-r1 with its research complete commit removed fails verify', {ok: !v.ok && /FAIL A4/.test(v.out), out: v.out, err: v.err});
} catch (e) { fails.push(e.message); console.log(`FAIL ${e.stack}`); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
