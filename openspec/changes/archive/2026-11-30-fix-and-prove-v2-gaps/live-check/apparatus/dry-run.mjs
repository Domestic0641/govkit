#!/usr/bin/env node
// The dry run of each side with no model (cutover-proof task 7.5): the stub harness (stub-paseo.mjs, rehearsal-turns.mjs) on scratch copies of
// the real test checkouts T (~/Dev/paseo-remote-exec-v2) and V (~/Dev/paseo-remote-exec-v1b) with copies of their bare origins, so that the
// real ones, their origins and their Paseo projects are never touched. Per side: the `before` snapshot of the checkout (v1-env.mjs
// snapshot), the driver's start (v2) or drive (v1) with the D15 key table answering the stub's owner stops, the driver's `end` (the run's own
// `before` and `after` snapshots, the session files, the scan), then v1-env `clean --before` and a second snapshot, which must equal the
// `before` one (v1-env `same`). Prints one line per check; exits 1 when one fails.
//   node dry-run.mjs [--keep] [--only=v1|v2]
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, readdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2'), keep = process.argv.includes('--keep');
const only = (process.argv.find(x => x.startsWith('--only=')) ?? '--only=v1,v2,v2-local').slice(7).split(',');
const REAL = {T: join(homedir(), 'Dev/paseo-remote-exec-v2'), V: join(homedir(), 'Dev/paseo-remote-exec-v1b')};
const TMP = mkdtempSync(join(tmpdir(), 'c7a-dry-')), fails = [];
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_|C5_|C6_|C7A_)/.test(k) && k !== 'BASH_ENV'));
const CLI = process.env.OSGK_OPENSPEC_CLI ?? join(homedir(), '.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec');
const sh = (env, cmd, args, o = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...o}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, ok, detail = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); if (detail) console.log(String(detail).split('\n').slice(-14).join('\n')); } return ok; };
const jf = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };

function scratch(side, noOrigin = false) {
  const d = join(TMP, noOrigin ? `${side}-local` : side), src = REAL[side === 'v1' ? 'V' : 'T'], co = join(d, side === 'v1' ? 'V' : 'T'), bare = `${co}-origin.git`;
  mkdirSync(d, {recursive: true});
  sh(base, 'cp', ['-a', src, co]); sh(base, 'cp', ['-a', `${src}-origin.git`, bare]);
  sh(base, 'git', ['-C', co, 'remote', 'set-url', 'origin', bare]);
  const mf = join(co, '.git', side === 'v1' ? 'osgk-v1-env.json' : 'osgk-test-env.json'), m = jf(mf);
  if (side === 'v1') { m.origin = bare; m.fixture.origin = bare; } else m.fixture.remote.url = bare;
  if (noOrigin) { sh(base, 'git', ['-C', co, 'remote', 'remove', 'origin']); m.fixture.remote = null; }
  writeFileSync(mf, JSON.stringify(m, null, 2));
  const pi = join(d, 'pi'); mkdirSync(pi, {recursive: true}); writeFileSync(join(pi, 'trust.json'), JSON.stringify({[TMP]: true}));
  for (const x of ['tmp', 'sessions', 'R']) mkdirSync(join(d, x), {recursive: true});
  const env = {...base, C7A_REHEARSAL_FOLLOWUPS: 'optional', C7A_BUDGET: '60', C7A_T: co, C7A_R: join(d, 'R'), C7A_KIT: K, C7A_SETTLE_MS: '2500', C7A_POLL_MS: '300', C7A_TURN_MIN: '6', C7A_REVIEW_TURN_MIN: '8', C7A_RUN_MIN: '20', C7A_STOP_GRACE_MIN: '5',
    OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: join(d, 'stub'), STUB_T: co, STUB_V: co, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: K, PI_CODING_AGENT_DIR: pi, PI_CODING_AGENT_SESSION_DIR: join(d, 'sessions'),
    TMPDIR: join(d, 'tmp'), PASEO_HOME: join(d, 'stub', 'paseo-home'), OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: CLI, OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300', ...(side === 'v1' ? {STUB_V1_CASE: 'flow'} : {})};
  // the caller: one stub session that holds the driver's reference, as the executor's session does in the live runs
  const c = JSON.parse(sh(env, env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', TMP, '--title', 'executor', '--provider', 'pi', '--model', 'x', '--thinking', 'low', 'hold: reply only ready']).out);
  env.PASEO_AGENT_ID = c.agentId;
  return {d, co, bare, env, R: env.C7A_R, fixture: sh(env, 'git', ['-C', co, 'rev-parse', 'main']).out.trim()};
}
const V1E = (s, ...a) => sh(s.env, process.execPath, [join(HERE, 'v1-env.mjs'), ...a]), DRV = (s, ...a) => sh(s.env, process.execPath, [join(HERE, 'driver.mjs'), ...a]);
const snap = (s, name) => { const f = join(s.d, `${name}.json`); const r = V1E(s, 'snapshot', '--dest', s.co, '--out', f); return {r, f, j: jf(f)}; };
function finish(s, side, run, label, {archiveOnMain = true} = {}) {
  const dir = join(s.R, run), runJ = jf(join(dir, 'run.json'));
  // the stub makes no real change, so the comparison's K rows cannot pass here; `end` is read for having run and written verify.json
  const e = DRV(s, 'end', run); step(`${label}: driver end ran (the after snapshot, session files, scan, verify.json)`, existsSync(join(dir, 'verify.json')) && existsSync(join(dir, 'command-scan.json')) && !/driver: /.test(e.err), e.out + e.err);
  step(`${label}: the run's own before and after snapshots exist (commits.json, refs.txt, worktrees.txt)`, ['before', 'after'].every(n => ['commits.json', 'refs.txt', 'worktrees.txt'].every(f => existsSync(join(dir, n, f)))));
  { const sc = jf(join(dir, 'run.json'))?.stopCommit, onMain = !archiveOnMain || (sc?.commit && sh(s.env, 'git', ['-C', s.co, 'merge-base', '--is-ancestor', sc.commit, 'main']).ok);
    step(`${label}: the run recorded its stop commit with a date${archiveOnMain ? ', and it is on the default branch (the archive there)' : ' (the stub\'s canned turns end at the archived route on the change branch, so it is not on main)'}`, /^[0-9a-f]{40}$/.test(sc?.commit ?? '') && !!sc?.date && onMain, JSON.stringify(sc)); }
  const before = jf(join(s.d, `${side}-before.json`)), after = snap(s, `${side}-after-run`);
  const tip = sh(s.env, 'git', ['-C', s.co, 'rev-parse', 'main']).out.trim(), nb = sh(s.env, 'git', ['-C', s.co, 'branch', '--format=%(refname:short)']).out.split('\n').filter(Boolean).length;
  step(archiveOnMain ? `${label}: the run moved the default branch (tip ${tip.slice(0, 9)}, the fixture ${s.fixture.slice(0, 9)})` : `${label}: the run left a change branch for clean to remove (${nb} branches)`, after.r.ok && (archiveOnMain ? tip !== s.fixture : nb > before.branches.length), after.r.err);
  const c = V1E(s, 'clean', '--dest', s.co, '--before', join(s.d, `${side}-before.json`)); step(`${label}: clean removes what the run added (branches, worktrees, workspaces, origin refs)`, c.ok, c.out + c.err);
  const fin = snap(s, `${side}-final`); const same = V1E(s, 'same', '--a', join(s.d, `${side}-before.json`), '--b', fin.f);
  step(`${label}: the snapshot after clean equals the before one`, same.ok && same.out.trim() === 'same', same.out + JSON.stringify(JSON.parse(c.out || '{}').left ?? {}));
  const rs = V1E(s, 'reset', '--dest', s.co), after2 = snap(s, `${side}-reset`);
  step(`${label}: reset puts the default branch and its origin back at the fixture (the tips equal the before ones)`, rs.ok && JSON.stringify(after2.j.tips) === JSON.stringify(before.tips) && sh(s.env, 'git', ['-C', s.co, 'rev-parse', 'main']).out.trim() === s.fixture && same.ok, rs.out + rs.err);
  return runJ;
}
try {
  for (const [id, noOrigin] of [['v2', false], ['v2-local', true]]) if (only.includes(id)) {
    const s = scratch('v2', noOrigin), run = noOrigin ? 'u-r93' : 'u-r91'; console.log(`-- ${id}: scratch T ${s.co}${noOrigin ? ' with its origin removed (the stub\'s canned turns merge only without one)' : ''}`);
    const b = snap(s, 'v2-before'); step(`${id}: before snapshot of T (workspace, branches${noOrigin ? '' : ', origin refs'})`, b.r.ok && b.j?.branches?.includes('main') && (noOrigin || b.j.originRefs.length >= 1), b.r.err);
    const st = DRV(s, 'start', run); step(`${id}: driver start u (T reset to its recorded fixture; the planner started)`, st.ok && jf(join(s.R, run, 'prepare.json'))?.reset?.at === b.j.tips?.['refs/heads/main'] || (noOrigin && st.ok), st.out + st.err);
    if (st.ok) {
      for (const k of ['approve-intent', 'single-change', 'approve-meaning', 'accept']) { if (jf(join(s.R, run, 'run.json'))?.stopCommit) break; const r = DRV(s, 'say', run, k); step(`${id}: say ${k}`, r.ok, r.out + r.err); }
      const msgs = readFileSync(join(s.R, run, 'messages.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l).key);
      step(`${id}: the keys sent are the table's, in order`, msgs.join(',') === 'open,approve-intent,single-change,approve-meaning,accept', msgs.join(','));
      finish(s, 'v2', run, id, {archiveOnMain: noOrigin});
    }
  }
  if (only.includes('v1')) {
    const s = scratch('v1'), run = 'r1-v1-9'; console.log(`-- v1 side: scratch V ${s.co}`);
    const b = snap(s, 'v1-before'); step('v1: before snapshot of V', b.r.ok && b.j?.branches?.includes('main'), b.r.err);
    const dr = DRV(s, 'drive', run, '--dest', s.co); step('v1: driver drive (the key table answers the stub planner; ends at the archive)', dr.ok && jf(join(s.R, run, 'run.json'))?.stoppedBy === 'archived', dr.out + dr.err);
    if (dr.ok) {
      const msgs = readFileSync(join(s.R, run, 'messages.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l).key);
      step('v1: the keys sent are the table\'s, in order', msgs.join(',') === 'open,approve-intent,single-change,approve-meaning,accept', msgs.join(','));
      finish(s, 'v1', run, 'v1');
    }
  }
} catch (e) { step(`dry run: ${e.message}`, false, e.stack); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept: ${TMP}`); }
console.log(`${fails.length} problem${fails.length === 1 ? '' : 's'}`); process.exit(fails.length ? 1 : 0);
