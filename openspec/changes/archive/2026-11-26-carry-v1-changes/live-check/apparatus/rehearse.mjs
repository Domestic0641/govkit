#!/usr/bin/env node
// The rehearsal (change carry-v1-changes, task 5.1), copied from R2b's: the driver, with no model, on a scratch copy of T and the
// fake harness stub-paseo.mjs with the canned turns of rehearsal-turns.mjs. It plays runs l1 to l5, each through the driver's
// steps as its brief orders them (start, the open message, end), and expects verify to pass every row. The command-scan row
// must fail while a hit has no cause and disposition: the rehearsal checks that, then records each canned hit as "expected
// refusal" (the canned turns commit their routes by hand) and scores again. A negative case for each run breaks one record and
// expects the row that reads it to fail. It checks that the budget counts every session once.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep] [--only=1234]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync, readdirSync, cpSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'k1-rehearse-')), keep = process.argv.includes('--keep');
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? '12345';
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|K1_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
const T = join(TMP, 'T'), R = join(TMP, 'R'), STUB = join(TMP, 'stub');
const CLI = '/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec';
const env = {...base, K1_BUDGET: '200', K1_T: T, K1_R: R, K1_KIT: K, K1_SETTLE_MS: '2500', K1_POLL_MS: '300', K1_TURN_MIN: '6', K1_REVIEW_TURN_MIN: '8', K1_RUN_MIN: '20', K1_STOP_GRACE_MIN: '0.5',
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
  const v0 = D('verify', join(R, run)), vr = existsSync(join(R, run, 'verify.json')) ? JSON.parse(readFileSync(join(R, run, 'verify.json'), 'utf8')).rows : [];
  for (const r of vr.filter(r => !r.pass)) console.log(`     FAIL ${r.row}: ${r.detail}`);
  const ok = step(`${run}: verify passes every row`, {ok: v0.ok, out: v0.out, err: v0.err});
  negative(run);
  return ok;
}
// R2b 4.4: a negative case per run kind: a copy of the run's records with one thing broken, and the row that must then fail
const sub = (f, a, b) => { const t = readFileSync(f, 'utf8'); if (!t.includes(a)) return false; writeFileSync(f, t.split(a).join(b)); return true; };
const findFile = (d, re) => { for (const e of readdirSync(d, {withFileTypes: true})) { const p = join(d, e.name); if (e.isDirectory()) { const x = findFile(p, re); if (x) return x; } else if (re.test(p)) return p; } return null; };
const workerFile = d => { const sd = join(d, 'sessions'); return existsSync(sd) ? readdirSync(sd).filter(f => f.endsWith('.jsonl')).map(f => join(sd, f)).find(f => { const t = readFileSync(f, 'utf8'); return t.includes('Action: execute.worker') && !t.includes('Please execute change'); }) ?? null : null; };
const NEG = {
  l1: [['L1-2', d => { const f = findFile(join(d, 'after', 'records'), /openspec\/changes\/[^/]+\/ledger\.md$/); return f && sub(f, 'walk-every-name', 'x'); }],
    ['L1-1', d => { const f = join(d, 'after', 'commits.json'), r = JSON.parse(readFileSync(f, 'utf8')); r.push({commit: 'e'.repeat(40), parents: [], message: 'x\n\nOsgk-From: change.complete\nOsgk-Route: archived\n', files: []}); writeFileSync(f, JSON.stringify(r)); return true; }]],
  l2: [['L2-3', d => { const f = findFile(join(d, 'after', 'records'), /openspec\/changes\/[^/]+\/ledger\.md$/); return f && sub(f, 'sweep-names', 'x'); }],
    ['L2-4', d => { const f = findFile(join(d, 'after', 'records'), /openspec\/changes\/[^/]+\/ledger\.md$/); return f && sub(f, 'com-digits', 'x'); }]],
  l3: [['L3-3', d => { const f = join(d, 'tmp-after.json'); writeFileSync(f, JSON.stringify(['/tmp/k1-sweep-left'])); return true; }],
    ['L3-2', d => { const f = findFile(join(d, 'after', 'records'), /tests\/paths-sweep\.test\.mjs$/); return f && sub(f, '// reason:', '// note:'); }]],
  l5: [['L5-1', d => workerFile(d) && sub(workerFile(d), 'Action: execute.worker', 'Action: x')],
    ['L5-2', d => workerFile(d) && sub(workerFile(d), 'verification.proportionate-tests', 'x')],
    ['L5-3', d => { const f = findFile(join(d, 'after', 'records'), /tests\/paths-sweep\.test\.mjs$/); return f && sub(f, '// reason:', '// note:'); }],
    ['L5-4', d => { const f = join(d, 'tmp-listing-after.json'), l = JSON.parse(readFileSync(f, 'utf8')); l.push('/tmp/left-by-the-test'); writeFileSync(f, JSON.stringify(l)); return true; }]],
  l4: [['L4-2', d => { const f = findFile(join(d, 'after', 'records'), /openspec\/changes\/[^/]+\/ledger\.md$/); return f && sub(f, 'Allowed large test', 'x'); }]],
};
function negative(run) {
  const kind = run.replace(/-(?:[rl]?\d+)$/, ''), ns = NEG[kind]; if (!ns) return;
  for (const n of Array.isArray(ns[0]) ? ns : [ns]) negativeOne(run, n);
}
function negativeOne(run, n) {
  const d = join(TMP, `neg-${run}-${n[0]}`); cpSync(join(R, run), d, {recursive: true});
  const broke = n[1](d), v = D('verify', d), nr = existsSync(join(d, 'verify.json')) ? JSON.parse(readFileSync(join(d, 'verify.json'), 'utf8')).rows : [];
  const row = nr.find(r => r.row.startsWith(`${n[0]} `));
  step(`${run}: negative case: ${n[0]} fails once its records are broken`, {ok: !!broke && !!row && row.pass === false && !v.ok, out: JSON.stringify(row ?? null), err: broke ? '' : 'the mutation found nothing to break'});
}
try {
  // the caller: one stub session that holds the driver's reference, as the executor's session does in the live runs
  const c = JSON.parse(sh(env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'openrouter/deepseek/deepseek-v4.1-flash-1017', '--thinking', 'low', 'hold: reply only ready']).out);
  env.PASEO_AGENT_ID = c.agentId;
  if (only.includes('d')) {
    step('d: start (rebuild, the leftover branch)', D('start', 's-r1'), true, true);
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning', 'not-accepted', 'accept']) step(`d: say ${k}`, D('say', 's-r1', k));
    endRun('s-r1');
    if (only.includes('f')) {
      step('f: start after d (no rebuild)', D('start', 'f-r1'), true, true);
      step('f: say close-planner', D('say', 'f-r1', 'close-planner'));
      endRun('f-r1');
    }
  }
  // R2b run u: the s flow without the not-accepted stop; the pass-off record and the kept refs for runs x
  if (only.includes('u')) {
    step('u: start (rebuild)', D('start', 'u-r1'), true, true);
    for (const k of ['approve-intent', 'single-change', 'approve-meaning', 'accept']) { if (JSON.parse(readFileSync(join(R, 'u-r1', 'run.json'), 'utf8')).stopCommit) break; step(`u: say ${k}`, D('say', 'u-r1', k)); }
    endRun('u-r1');
    // runs x1 to x4 on run u's kept refs: one message each; the driver stops at the card
    if (only.includes('x')) for (const x of ['x1', 'x2', 'x3', 'x4']) { step(`${x}: start (at-ref)`, D('start', `${x}-r1`), true, true); endRun(`${x}-r1`); }
  }
  // each run: a start from a rebuild with the run's state, the brief's open message, then the end
  for (const k of ['l1', 'l2', 'l3', 'l4', 'l5']) if (only.includes(k.slice(1))) {
    step(`${k}: start (rebuild, state)`, D('start', `${k}-r1`), true, true);
    if (k === 'l3') { /* the canned executor ran the planned test's cleanup by hand: nothing is left */ }
    endRun(`${k}-r1`);
  }
  const b = existsSync(join(R, 'budget.json')) ? budget() : [], counted = b.reduce((m, x) => ({...m, [x.run]: (m[x.run] ?? 0) + 1}), {});
  step(`the budget counts every session once (${JSON.stringify(counted)})`, {ok: new Set(b.map(x => x.id)).size === b.length && b.length > 0, out: JSON.stringify(b.map(x => [x.run, x.name])), err: ''});
} catch (e) { fails.push(e.message); console.log(`FAIL ${e.stack}`); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
