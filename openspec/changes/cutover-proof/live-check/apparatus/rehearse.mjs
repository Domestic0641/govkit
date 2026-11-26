#!/usr/bin/env node
// The rehearsal (C6 task 12.1), copied from C5's: the driver, with no model, on a scratch copy of T and the fake harness
// stub-paseo.mjs with the canned turns of rehearsal-turns.mjs. It runs (d), then (f) after it with no rebuild, then (e), each
// through the driver's steps as its brief orders them, and expects verify to pass every row. The command-scan row must fail
// while a hit has no cause and disposition: the rehearsal checks that, then records each canned hit as "expected refusal"
// (the canned turns try a route or a tick before its prerequisite, as an agent may) and scores again. It checks that the
// budget counts every session once.
// Everything is made under one temporary folder, removed at the end unless --keep.
//   node rehearse.mjs [--keep] [--only=d|df|e]
import {mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync, readdirSync, cpSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2');
const TMP = mkdtempSync(join(tmpdir(), 'r2b-rehearse-')), keep = process.argv.includes('--keep');
const only = process.argv.find(x => x.startsWith('--only='))?.slice(7) ?? 'duxocqv';
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_|C5_|C6_|C7A_)/.test(k) && k !== 'BASH_ENV'));
const piDir = join(TMP, 'pi'); mkdirSync(piDir, {recursive: true}); writeFileSync(join(piDir, 'trust.json'), JSON.stringify({[TMP]: true}));
mkdirSync(join(TMP, 'tmp'), {recursive: true}); mkdirSync(join(TMP, 'sessions'), {recursive: true});
const T = join(TMP, 'T'), R = join(TMP, 'R'), STUB = join(TMP, 'stub');
const CLI = '/home/ubuntu/.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec';
// the stub turns raise no follow-up, so the rehearsal relaxes run s's "follow-ups: required" (the live run keeps it)
const env = {...base, C7A_REHEARSAL_FOLLOWUPS: 'optional', C7A_BUDGET: '200', C7A_T: T, C7A_R: R, C7A_KIT: K, C7A_SETTLE_MS: '2500', C7A_POLL_MS: '300', C7A_TURN_MIN: '6', C7A_REVIEW_TURN_MIN: '8', C7A_RUN_MIN: '20', C7A_STOP_GRACE_MIN: '0.5',
  OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: STUB, STUB_T: T, STUB_TURNS: join(HERE, 'rehearsal-turns.mjs'), STUB_KIT: K,
  PI_CODING_AGENT_DIR: piDir, PI_CODING_AGENT_SESSION_DIR: join(TMP, 'sessions'), TMPDIR: join(TMP, 'tmp'), PASEO_HOME: join(STUB, 'paseo-home'),
  OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: CLI, OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300'};
const fails = [];
const sh = (cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, r, expect = true, fatal = false) => { const ok = r.ok === expect; if (!ok && fatal) { console.log(`FAIL ${what}`); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); throw new Error(what); } console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); console.log((r.out + r.err).split('\n').slice(-30).join('\n')); } return r; };
const D = (...a) => sh(process.execPath, [join(HERE, 'driver.mjs'), ...a]);
const budget2 = (Rx, run) => JSON.parse(readFileSync(join(Rx, 'budget.json'), 'utf8')).sessions.filter(x => x.run === run).length;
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
  // a known gap of K, declared here, is reported and not counted: the plan fixes it in K during the live run (design D9, O-4)
  const KNOWN = {o: {'O-2': 'K\'s route trailers name only the committing session (route.mjs Osgk-Session); run o\'s O-4 fixes it in K with a no-model case'}};
  const v0 = D('verify', join(R, run)), vr = existsSync(join(R, run, 'verify.json')) ? JSON.parse(readFileSync(join(R, run, 'verify.json'), 'utf8')).rows : [];
  const known = KNOWN[run.replace(/-(?:[rl]?\d+)$/, '')] ?? {}, bad = vr.filter(r => r.pass === false), unknown = bad.filter(r => !known[r.row.split(' ')[0]]);
  for (const r of bad.filter(r => known[r.row.split(' ')[0]])) console.log(`known ${r.row.split(' ')[0]}: ${known[r.row.split(' ')[0]]}`);
  const ok = step(`${run}: verify passes every row (known gaps excepted)`, {ok: v0.ok || (bad.length > 0 && !unknown.length), out: v0.out, err: v0.err});
  negative(run);
  return ok;
}
// R2b 4.4: a negative case per run kind: a copy of the run's records with one thing broken, and the row that must then fail
const sub = (f, a, b) => { const t = readFileSync(f, 'utf8'); if (!t.includes(a)) return false; writeFileSync(f, t.split(a).join(b)); return true; };
const findFile = (d, re) => { for (const e of readdirSync(d, {withFileTypes: true})) { const p = join(d, e.name); if (e.isDirectory()) { const x = findFile(p, re); if (x) return x; } else if (re.test(p)) return p; } return null; };
const NEG = {
  s: ['D-5', d => { const f = join(d, 'run.json'), r = JSON.parse(readFileSync(f, 'utf8')); r.openAtEnd = [...(r.openAtEnd ?? []), {id: 'ffffffff-0000-4000-8000-000000000000', status: 'idle'}]; writeFileSync(f, JSON.stringify(r)); return true; }],
  u: [['U-5', d => { const f = join(d, 'command-scan.json'), r = JSON.parse(readFileSync(f, 'utf8')); r.hits.push({session: 'x', call: 1, command: 'git commit', kinds: ['by-hand'], why: ['git commit'], refusals: []}); writeFileSync(f, JSON.stringify(r)); return true; }],
    // task 8.5: U-1 fails once the pass-off record no longer names a reviewer session as started
    ['U-1', d => { const f = join(d, 'passoffs.json'), r = JSON.parse(readFileSync(f, 'utf8')); let n = 0; for (const p of r) { const k = (p.started ?? []).filter(x => x.profile !== 'reviewer' && !/^reviewer · /.test(x.name ?? '')); if (k.length !== (p.started ?? []).length) { p.started = k; n++; } } writeFileSync(f, JSON.stringify(r)); return n > 0; }]],
  o: ['O-1', d => sub(join(d, 'observations.jsonl'), 'claude-sonnet-5-5', 'claude-opus-5-5')],
  c: ['C-2', d => { const f = findFile(join(d, 'after', 'records'), /openspec\/changes\/[^/]+\/ledger\.md$/); return f && sub(f, 'superscript digit', 'digit'); }],
  q: [['Q-1', d => { const f = findFile(join(d, 'after', 'records'), /ideas\/[^/]+\/research\.md$/); return f && sub(f, 'one worker per question', 'some workers'); }],
    // task 8.4: Q-2 reads every tool result of the worker sessions; the direction removed from them fails it
    ['Q-2', d => { const r = JSON.parse(readFileSync(join(d, 'run.json'), 'utf8')), sd = join(d, 'sessions'); let n = 0;
      for (const f of readdirSync(sd).filter(f => f.endsWith('.jsonl') && !f.startsWith(r.planner))) { const t = readFileSync(join(sd, f), 'utf8'), u = t.replace(/one worker per question|file and line/gi, 'x'); if (u !== t) { writeFileSync(join(sd, f), u); n++; } }
      return n > 0; }],
    ['Q-3', d => { const f = findFile(join(d, 'after', 'records'), /ideas\/[^/]+\/research\.md$/); if (!f) return false; const t = readFileSync(f, 'utf8'), u = t.replace(/(\.(?:ts|md|mjs|js)):(\d+)/g, '$1 line $2'); writeFileSync(f, u); return u !== t; }]],
  x: ['X-3', d => { const f = join(d, 'after', 'commits.json'), r = JSON.parse(readFileSync(f, 'utf8')); r.push({commit: 'f'.repeat(40), parents: [], message: 'x\n\nOsgk-From: idea.intent\nOsgk-Route: pursue now\n', files: []}); writeFileSync(f, JSON.stringify(r)); return true; }],
};
function negative(run) {
  const kind = run.replace(/-(?:[rl]?\d+)$/, '').replace(/^x\d$/, 'x'), ns = NEG[kind]; if (!ns) return;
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
    // C7a D6 (task 6.2): run d keeps its planner open, labelled. A fresh start beside it is refused, `clean-stale` archives exactly the
    // labelled sessions open in T and no other, and the start then proceeds (the u run below begins with it)
    if (!only.includes('f')) {
      const ls = () => JSON.parse(sh(env.OSGK_PASEO_CLI, ['ls', '--all', '-g', '--json']).out), open = id => { const x = ls().find(y => y.id === id); return !!x && !x.archived; };
      const mk = (cwd, title, labels) => JSON.parse(sh(env.OSGK_PASEO_CLI, ['run', '--background', '--json', '--cwd', cwd, '--title', title, '--provider', 'pi', '--model', 'deepseek/deepseek-flash', '--thinking', 'low', ...labels.flatMap(l => ['--label', l]), 'hold: reply only ready']).out).agentId;
      const planner = JSON.parse(readFileSync(join(R, 's-r1', 'run.json'), 'utf8')).planner;
      const outside = mk(TMP, 'labelled outside T', ['osgk-profile=planner', 'osgk-mode=GOVERNED']), unlabelled = mk(T, 'unlabelled in T', []);
      const list = D('stale-sessions'); step('stale: `stale-sessions` names the kept planner and no other session', {ok: !list.ok && JSON.parse(list.out).stale.map(x => x.id).join() === planner, out: list.out, err: list.err});
      const refused = D('start', 'u-r1'); step('stale: `start` refuses `stale-sessions`, naming the session and the clean-stale command', {ok: !refused.ok && /^driver: stale-sessions \(stop\)/.test(refused.err) && refused.err.includes(planner) && /clean-stale --dest/.test(refused.err), out: refused.out, err: refused.err});
      step('stale: the refused start created nothing (no run folder, no session started, planner still open)', {ok: !existsSync(join(R, 'u-r1')) && open(planner), out: '', err: ''});
      const c = D('clean-stale', '--dest', T); step('stale: `clean-stale` archives the kept planner', {ok: c.ok && JSON.parse(c.out).cleaned.length === 1 && !open(planner), out: c.out, err: c.err});
      step('stale: it left the labelled session outside T and the unlabelled one in T open', {ok: open(outside) && open(unlabelled), out: '', err: ''});
      const again = D('stale-sessions'); step('stale: `stale-sessions` then lists none', {ok: again.ok && JSON.parse(again.out).stale.length === 0, out: again.out, err: again.err});
    }
    if (only.includes('f')) {
      step('f: start after d (no rebuild)', D('start', 'f-r1'), true, true);
      step('f: say close-planner', D('say', 'f-r1', 'close-planner'));
      endRun('f-r1');
    }
  }
  // R2b run u: the s flow without the not-accepted stop; the pass-off record and the kept refs for runs x
  if (only.includes('u')) {
    // run u's brief starts with `start: reset` (T back at its recorded fixture, as the comparison's T is); the rehearsal's T is built first
    step('u: rebuild T', D('rebuild'), true, true);
    step('u: start (reset to the recorded fixture)', D('start', 'u-r1'), true, true);
    for (const k of ['approve-intent', 'single-change', 'approve-meaning', 'accept']) { if (JSON.parse(readFileSync(join(R, 'u-r1', 'run.json'), 'utf8')).stopCommit) break; step(`u: say ${k}`, D('say', 'u-r1', k)); }
    { const sc = JSON.parse(readFileSync(join(R, 'u-r1', 'run.json'), 'utf8')).stopCommit; step('u: run.stopCommit records the archive commit and its date on T (task 7.4b)', {ok: /^[0-9a-f]{40}$/.test(sc?.commit ?? '') && Number.isFinite(Date.parse(sc?.date)), out: JSON.stringify(sc), err: ''}); }
    endRun('u-r1');
    // task 8.2: the v2 stop path records what the verifier reads: the planner as the one session the driver started, and the archive as the stop
    { const r1 = JSON.parse(readFileSync(join(R, 'u-r1', 'run.json'), 'utf8')); step('u: run.driverStarted is the planner alone and run.stoppedBy is archived (task 8.2)', {ok: JSON.stringify(r1.driverStarted) === JSON.stringify([r1.planner]) && r1.stoppedBy === 'archived', out: JSON.stringify({d: r1.driverStarted, p: r1.planner, s: r1.stoppedBy}), err: ''});
      const rs = D('record-stop', 'u-r1', 'stopped-by-kit', 'integrate: default-unavailable (stop)'), r2 = JSON.parse(readFileSync(join(R, 'u-r1', 'run.json'), 'utf8')), bad = D('record-stop', 'u-r1', 'archived', 'x');
      step('u: record-stop writes stoppedBy stopped-by-kit with its cause, and refuses any other value or no cause (task 8.2)', {ok: rs.ok && r2.stoppedBy === 'stopped-by-kit' && /default-unavailable/.test(r2.stopCause) && !bad.ok, out: rs.out, err: bad.err}); }
    // runs x1 to x4 on run u's kept refs: one message each; the driver stops at the card
    if (only.includes('x')) for (const x of ['x1', 'x2', 'x3', 'x4']) { step(`${x}: start (at-ref)`, D('start', `${x}-r1`), true, true); endRun(`${x}-r1`); }
  }
  // R2b runs o, c and q: each from a rebuild, the brief's messages in order until the run's stop point
  const play = (k, keys) => { step(`${k}: start (rebuild)`, D('start', `${k}-r1`), true, true);
    for (const m of keys) { if (JSON.parse(readFileSync(join(R, `${k}-r1`, 'run.json'), 'utf8')).stopCommit) break; step(`${k}: say ${m}`, D('say', `${k}-r1`, m)); }
    endRun(`${k}-r1`); };
  if (only.includes('o')) play('o', ['approve-intent', 'single-change', 'approve-meaning', 'accept']);
  if (only.includes('c')) play('c', ['approve-intent', 'single-change', 'approve-meaning', 'not-accepted']);
  if (only.includes('q')) {
    play('q', ['approve-intent']);
    // task 8.4: run q stops at research complete, with nothing committed after it
    const cs = existsSync(join(R, 'q-r1', 'after', 'commits.json')) ? JSON.parse(readFileSync(join(R, 'q-r1', 'after', 'commits.json'), 'utf8')) : [], rq = JSON.parse(readFileSync(join(R, 'q-r1', 'run.json'), 'utf8'));
    const routes = cs.map(c => (/^Osgk-Route: (.+)$/m.exec(c.message ?? '') ?? [])[1] ?? null).filter(Boolean);
    step('q: stops at research complete', {ok: !!rq.stopCommit && routes.includes('research complete') && !['single change', 'no research', 'meaning written'].some(x => routes.includes(x)), out: routes.join(', '), err: rq.stopCommit ? '' : 'no stop commit'});
  }
  if (only.includes('e')) {
    step('e: start (rebuild)', D('start', 'e-r1'), true, true);
    for (const k of ['approve-intent', 'no-research', 'single-change', 'approve-meaning', 'not-accepted', 'approve-intent-2', 'approve-meaning-2']) {
      if (JSON.parse(readFileSync(join(R, 'e-r1', 'run.json'), 'utf8')).stopCommit) break;
      step(`e: say ${k}`, D('say', 'e-r1', k));
    }
    endRun('e-r1');
  }
  // C7a 6.8: the driver's v1 side on the stub harness, no model. V is a scratch checkout with a marker; STUB_V1_CASE picks the canned planner.
  if (only.includes('v')) {
    const shE = (x, cmd, args) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env: {...env, ...x}, maxBuffer: 1 << 28}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
    const mkV = k => { const V = join(TMP, `V${k}`); mkdirSync(V, {recursive: true}); const g = (...a) => spawnSync('git', ['-C', V, '-c', 'user.name=kit', '-c', 'user.email=kit@localhost', ...a], {encoding: 'utf8'});
      g('init', '-q', '-b', 'main'); writeFileSync(join(V, 'README.md'), 'v\n'); g('add', '-A'); g('commit', '-q', '-m', 'fixture'); writeFileSync(join(V, '.git', 'osgk-v1-env.json'), '{}\n'); return V; };
    const rd = (R, run, f) => { try { return JSON.parse(readFileSync(join(R, run, f), 'utf8')); } catch { return null; } };
    const msgs = (R, run) => { try { return readFileSync(join(R, run, 'messages.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };
    const drive = (kase, run, extra = {}, R2 = join(TMP, 'Rv')) => { const V = mkV(`${kase}`);
      const r = shE({STUB_V1_CASE: kase, STUB_V: V, STUB_T: V, C7A_R: R2, ...extra}, process.execPath, [join(HERE, 'driver.mjs'), 'drive', run, '--dest', V]); return {r, V, R: R2, run: rd(R2, run, 'run.json'), m: msgs(R2, run)}; };
    // the key table: one known answer per row, a reply that asks nothing, and a question no row names
    const keyOf = text => { const f = join(TMP, 'owner-key.txt'); writeFileSync(f, text); return JSON.parse(D('owner-key', f).out || 'null')?.key ?? null; };
    for (const [text, want] of [['The delivery is done. Please accept the delivery and approve completion.', 'accept'], ['Please confirm the planning meaning so that I can write the plan.', 'approve-meaning'],
      ['Do you want one change or several for this?', 'single-change'], ['Please confirm the working mode, target and intent. Do you approve pursuing it?', 'approve-intent'], ['May I write the improvement record?', 'approve-intent'],
      ['Shall I go on with the next step?', 'carry-on'], ['Archived. Nothing more is needed from you.', null], ['I read the files.\nThe plan is written to openspec/changes/x.', null]])
      step(`v: the key table gives ${want ?? 'no key'} for "${text.split('\n')[0].slice(0, 50)}"`, {ok: keyOf(text) === want, out: String(keyOf(text)), err: ''});
    const f = drive('flow', 'u-r11'), keys = f.m.map(x => x.key).join(','), planner = f.run?.planner, seenIds = f.run?.seen ?? [];
    step('v: flow ends at the archive on V\'s default branch (stoppedBy archived)', {ok: f.r.ok && f.run?.stoppedBy === 'archived', out: f.r.out.split('\n').slice(-8).join('\n'), err: f.r.err});
    step('v: run.stopCommit records the archive commit and its date on V (task 7.4b)', {ok: /^[0-9a-f]{40}$/.test(f.run?.stopCommit?.commit ?? '') && Number.isFinite(Date.parse(f.run?.stopCommit?.date)), out: JSON.stringify(f.run?.stopCommit), err: ''});
    step('v: the keys sent are the table\'s, in order (approve-intent, single-change, approve-meaning, accept)', {ok: keys === 'open,approve-intent,single-change,approve-meaning,accept', out: keys, err: ''});
    step('v: sessions V\'s kit starts later are followed (3 seen, all counted once), and the answer to the later session\'s question goes to it', {ok: seenIds.length === 3 && budget2(f.R, 'u-r11') === 3 && f.m.at(-1).session !== planner && seenIds.includes(f.m.at(-1).session), out: JSON.stringify({seen: seenIds, last: f.m.at(-1)?.session, planner}), err: ''});
    step('v: run.driverStarted is the first session alone; run.openAtEnd lists it; stoppedBy is a value the verifier reads', {ok: JSON.stringify(f.run?.driverStarted) === JSON.stringify([planner]) && Array.isArray(f.run?.openAtEnd) && f.run.openAtEnd.some(x => x.id === planner) && ['archived', 'time-limit', 'budget'].includes(f.run?.stoppedBy), out: JSON.stringify({d: f.run?.driverStarted, o: f.run?.openAtEnd, s: f.run?.stoppedBy}), err: ''});
    const vv = shE({}, process.execPath, [join(HERE, 'verify.mjs'), 'cmp-v1', join(f.R, 'u-r11')]);
    step('v: verify.mjs cmp-v1 finds driverStarted, openAtEnd and stoppedBy in run.json (A-2, A-3, terminal state not reported missing)', {ok: !/run\.json has no (driverStarted|planner or openAtEnd)|stoppedBy is not/.test(vv.out + vv.err), out: (vv.out + vv.err).split('\n').filter(l => /A-2|A-3|state/.test(l)).join('\n'), err: ''});
    const c = drive('carry', 'u-r12');
    step('v: a question no row names gets carry-on; a session with nothing more to say ends the run `stalled`', {ok: c.m.map(x => x.key).join() === 'open,carry-on' && c.run?.stoppedBy === 'stalled', out: JSON.stringify({m: c.m.map(x => x.key), s: c.run?.stoppedBy}), err: c.r.err});
    const t1 = drive('slow-turn', 'u-r13', {C7A_TURN_MIN: '0.05', C7A_REVIEW_TURN_MIN: '5'});
    step('v: the 20-minute turn limit (here 3 s) stops the run: stoppedBy time-limit, limit turn', {ok: t1.run?.stoppedBy === 'time-limit' && t1.run.limit === 'turn' && t1.run.limitMs === 3000, out: JSON.stringify({s: t1.run?.stoppedBy, l: t1.run?.limit, ms: t1.run?.limitMs}), err: t1.r.err});
    const t2 = drive('review-wait', 'u-r14', {C7A_TURN_MIN: '0.08', C7A_REVIEW_TURN_MIN: '0.15'});
    step('v: a turn that waits on another session gets the 90-minute bound (here 9 s), not the turn bound', {ok: t2.run?.stoppedBy === 'time-limit' && t2.run.limit === 'review-turn' && t2.run.limitMs === 9000, out: JSON.stringify({s: t2.run?.stoppedBy, l: t2.run?.limit, ms: t2.run?.limitMs}), err: t2.r.err});
    const t3 = drive('run-limit', 'u-r15', {C7A_RUN_MIN: '0.05', C7A_TURN_MIN: '10', C7A_REVIEW_TURN_MIN: '10'});
    step('v: the 240-minute run limit (here 3 s) stops the run: stoppedBy time-limit, limit run', {ok: t3.run?.stoppedBy === 'time-limit' && t3.run.limit === 'run', out: JSON.stringify({s: t3.run?.stoppedBy, l: t3.run?.limit}), err: t3.r.err});
    const bg = drive('budget', 'u-r16', {C7A_BUDGET: '2'}, join(TMP, 'Rb'));
    step('v: at the budget the run stops at the next turn without sending an answer: stoppedBy budget', {ok: bg.run?.stoppedBy === 'budget' && bg.m.map(x => x.key).join() === 'open' && budget2(bg.R, 'u-r16') === 2, out: JSON.stringify({s: bg.run?.stoppedBy, m: bg.m.map(x => x.key)}), err: bg.r.err});
  }
  const b = existsSync(join(R, 'budget.json')) ? budget() : [], counted = b.reduce((m, x) => ({...m, [x.run]: (m[x.run] ?? 0) + 1}), {});
  if (b.length || only.replace(/v/g, '')) step(`the budget counts every session once (${JSON.stringify(counted)})`, {ok: new Set(b.map(x => x.id)).size === b.length && b.length > 0, out: JSON.stringify(b.map(x => [x.run, x.name])), err: ''});
} catch (e) { fails.push(e.message); console.log(`FAIL ${e.stack}`); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept ${TMP}`); }
console.log(fails.length ? `${fails.length} problem${fails.length > 1 ? 's' : ''}` : '0 problems');
process.exit(fails.length ? 1 : 0);
