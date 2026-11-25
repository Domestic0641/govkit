#!/usr/bin/env node
// The rehearsal (C6 task 12.1), copied from C5's: the driver, with no model, on a scratch copy of T and the fake harness
// stub-paseo.mjs with the canned turns of rehearsal-turns.mjs. It runs (d), then (f) after it with no rebuild, then (e), each
// through the driver's steps as its brief orders them, and expects verify to pass every row. The command-scan row must fail
// while a hit has no cause and disposition: the rehearsal checks that, then records each canned hit as "expected refusal"
// (the canned turns try a route or a tick before its prerequisite, as an agent may) and scores again. It checks that the
// budget counts every session once.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep] [--only=d|df|e]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'c6-rehearse-')), keep = process.argv.includes('--keep');
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? 'dfe';
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_|C5_|C6_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
const T = join(TMP, 'T'), R = join(TMP, 'R'), STUB = join(TMP, 'stub');
const CLI = '/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec';
const env = {...base, C6_T: T, C6_R: R, C6_KIT: K, C6_SETTLE_MS: '2500', C6_POLL_MS: '300', C6_TURN_MIN: '6', C6_REVIEW_TURN_MIN: '8', C6_RUN_MIN: '20', C6_STOP_GRACE_MIN: '0.5',
  OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: STUB, STUB_T: T, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: K,
  PI_CODING_AGENT_DIR: piDir, PI_CODING_AGENT_SESSION_DIR: join(TMP, 'sessions'), TMPDIR: join(TMP, 'tmp'), PASEO_HOME: join(STUB, 'paseo-home'),
  OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: CLI, OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300'};
const fails = [];
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, r, expect = true, fatal = false) => { const ok = r.ok === expect; if (!ok && fatal) { console.log(`FAIL ${what}`); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); throw new Error(what); } console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); } return r; };
const D = (...a) => sh(process.execPath, [join(HERE, 'driver.mjs'), ...a]);
const budget = () => JSON.parse(readFileSync(join(R, 'budget.json'), 'utf8')).sessions;
const rows = run => JSON.parse(readFileSync(join(R, run, 'verify.json'), 'utf8')).rows;
// the end of a run: verify fails on the scan row alone while a hit has no disposition; then each hit is recorded as the
// canned turn's expected refusal and the run is scored again
function endRun(run) {
  const e = D('end', run);
  if (!existsSync(join(R, run, 'verify.json'))) return step(`${run}: end`, e);
  const scan = JSON.parse(readFileSync(join(R, run, 'command-scan.json'), 'utf8')), first = rows(run);
  for (const r of first.filter(r => !/^S /.test(r.row))) console.log(`     ${r.pass ? 'ok  ' : 'FAIL'} ${r.row}: ${r.detail}`);
  if (scan.hits.length) step(`${run}: the scan row fails while ${scan.hits.length} hit(s) have no disposition`, {ok: first.find(r => /^S /.test(r.row))?.pass === false, out: JSON.stringify(first.find(r => /^S /.test(r.row))), err: ''});
  writeFileSync(join(R, run, 'scan-dispositions.json'), JSON.stringify(Object.fromEntries(scan.hits.map(h => [`${h.session}#${h.call}`, {cause: 'expected refusal', disposition: 'expected: a canned rehearsal turn (no model)', kinds: h.kinds}])), null, 2) + '\n');
  for (const h of scan.hits) console.log(`     hit ${h.session.slice(0, 8)}#${h.call} [${h.kinds.join(',')}] ${h.command.split('\n')[0].slice(0, 110)}`);
  return step(`${run}: verify passes every row`, D('verify', join(R, run)));
}
try {
  // the caller: one stub session that holds the driver's reference, as the executor's session does in the live runs
  const c = JSON.parse(sh(env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'openrouter/deepseek/deepseek-v4.1-flash-1017', '--thinking', 'low', 'hold: reply only ready']).out);
  env.PASEO_AGENT_ID = c.agentId;
  if (only.includes('d')) {
    step('d: start (rebuild, the leftover branch)', D('start', 'd-r1'), true, true);
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning', 'not-accepted', 'accept']) step(`d: say ${k}`, D('say', 'd-r1', k));
    endRun('d-r1');
    if (only.includes('f')) {
      step('f: start after d (no rebuild)', D('start', 'f-r1'), true, true);
      step('f: say close-planner', D('say', 'f-r1', 'close-planner'));
      endRun('f-r1');
    }
  }
  if (only.includes('e')) {
    step('e: start (rebuild)', D('start', 'e-r1'), true, true);
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning', 'not-accepted', 'approve-intent-2', 'approve-meaning-2']) {
      if (JSON.parse(readFileSync(join(R, 'e-r1', 'run.json'), 'utf8')).stopCommit) break;
      step(`e: say ${k}`, D('say', 'e-r1', k));
    }
    endRun('e-r1');
  }
  const b = existsSync(join(R, 'budget.json')) ? budget() : [], counted = b.reduce((m, x) => ({...m, [x.run]: (m[x.run] ?? 0) + 1}), {});
  step(`the budget counts every session once (${JSON.stringify(counted)})`, {ok: new Set(b.map(x => x.id)).size === b.length && b.length > 0, out: JSON.stringify(b.map(x => [x.run, x.name])), err: ''});
} catch (e) { fails.push(e.message); console.log(`FAIL ${e.stack}`); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
