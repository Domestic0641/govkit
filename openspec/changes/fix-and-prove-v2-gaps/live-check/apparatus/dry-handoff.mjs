#!/usr/bin/env node
// The early hand-off dry run (fix-and-prove-v2-gaps task 3.1, D10): the repaired driver's `drive` on a scratch copy of T under the stub harness, no model.
// It shows that (1) the first session's message is the shared open message plus the entry command, (2) the driver follows the first session's hand-off to
// the planner the kit starts in the idea's workspace and sends the owner's reply there, (3) a question asked after the stop commit is still answered, by the
// owner policy, and (4) every decision is logged with the stop text that matched. Prints one line per check; exits 1 when one fails.
//   node dry-handoff.mjs [--keep]
import {mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(HERE, '../../../../../openspec-kit2'), keep = process.argv.includes('--keep');
const TMP = mkdtempSync(join(tmpdir(), 'r1-dry-')), fails = [];
const base = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_|STUB_|C4_|C5_|C6_|C7A_)/.test(k) && k !== 'BASH_ENV'));
const CLI = process.env.OSGK_OPENSPEC_CLI ?? join(homedir(), '.local/share/osgk/rt/1.14.1-8cbddcd0529b472c7896e7a950a6a0c90da57029d7b89e43b8f96d7b0aaffdbc/node_modules/.bin/openspec');
const sh = (env, cmd, args, o = {}) => { const r = spawnSync(cmd, args, {encoding: 'utf8', env, maxBuffer: 1 << 28, ...o}); return {ok: r.status === 0, out: r.stdout ?? '', err: r.stderr ?? ''}; };
const step = (what, ok, detail = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) { fails.push(what); if (detail) console.log(String(detail).split('\n').slice(-14).join('\n')); } return ok; };
const jf = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const jl = f => existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
try {
  const d = join(TMP, 'v2'), co = join(d, 'T'), bare = `${co}-origin.git`; mkdirSync(d, {recursive: true});
  const pi = join(d, 'pi'); mkdirSync(pi, {recursive: true}); writeFileSync(join(pi, 'trust.json'), JSON.stringify({[TMP]: true}));
  for (const x of ['tmp', 'sessions', 'R']) mkdirSync(join(d, x), {recursive: true});
  const env = {...base, C7A_BUDGET: '60', C7A_T: co, C7A_R: join(d, 'R'), C7A_KIT: K, C7A_SETTLE_MS: '2500', C7A_POLL_MS: '300', C7A_TURN_MIN: '6', C7A_REVIEW_TURN_MIN: '8', C7A_RUN_MIN: '20', C7A_STOP_GRACE_MIN: '2',
    OSGK_PASEO_CLI: join(HERE, 'stub-paseo.mjs'), STUB_HOME: join(d, 'stub'), STUB_T: co, STUB_V: co, STUB_TURNS: join(HERE, 'handoff-turns.mjs'), STUB_KIT: K, PI_CODING_AGENT_DIR: pi, PI_CODING_AGENT_SESSION_DIR: join(d, 'sessions'),
    TMPDIR: join(d, 'tmp'), PASEO_HOME: join(d, 'stub', 'paseo-home'), OSGK_IDLE_WAIT_MS: '20000', OSGK_OPENSPEC_CLI: CLI, OSGK_DISPATCH_CALL_MS: '4000', OSGK_DISPATCH_STEP_MS: '300'};
  // the scratch T is built fresh with the kit under test installed (driver.mjs rebuild: test-env build --replace and the settings commit), so the hand-off the kit starts is the one of K
  const rb = sh(env, process.execPath, [join(HERE, 'driver.mjs'), 'rebuild']); step('the scratch T is built with the kit installed (no origin)', rb.ok && existsSync(join(co, '.git', 'osgk-test-env.json')), rb.err + rb.out);
  const run = 'r1-v2-9', dir = join(env.C7A_R, run), tip0 = sh(env, 'git', ['-C', co, 'rev-parse', 'main']).out.trim();
  const dr = sh(env, process.execPath, [join(HERE, 'driver.mjs'), 'drive', run, '--dest', co], {timeout: 900000}); console.log(dr.out.split('\n').filter(l => /sent|handoff|archived|stopCommit|stoppedBy/.test(l)).join('\n'));
  const R = jf(join(dir, 'run.json')), msgs = jl(join(dir, 'messages.jsonl')), dec = jl(join(dir, 'owner-decisions.jsonl'));
  step('v2: drive ran to its end', dr.ok && !!R, dr.err + dr.out.slice(-1500));
  const open = existsSync(join(dir, 'msg-open.md')) ? readFileSync(join(dir, 'msg-open.md'), 'utf8') : '';
  const v1 = readFileSync(join(HERE, '../briefs/run-r1.md'), 'utf8').split('\n## open\n')[1].split('\n## ')[0].trim();
  step('the open message is the shared message plus the entry command', open.trim() === v1.replace(/ ?\{entry\}/, ' Start with `./osgk idea.intent reserved-zero-ports`.'), open);
  step('the first session is not the planner: the driver followed the hand-off', (R?.handoffs ?? []).length === 1 && R.handoffs[0].to !== R.handoffs[0].from, JSON.stringify(R?.handoffs));
  const toPlanner = msgs.filter(x => x.key !== 'open' && x.session === R?.planner);
  step('the owner replies went to the new planner, none to the idle first session', toPlanner.length >= 2 && msgs.filter(x => x.key !== 'open' && x.session === R?.handoffs?.[0]?.from).length === 0, JSON.stringify(msgs.map(x => [x.key, (x.session ?? '').slice(0, 8)])));
  step('the stop commit is the archive on the default branch', !!R?.stopCommit?.commit && sh(env, 'git', ['-C', co, 'merge-base', '--is-ancestor', R.stopCommit.commit, 'main']).ok && R.stopCommit.commit !== tip0, JSON.stringify(R?.stopCommit));
  const after = (R?.messages ?? []).filter(x => x.afterStop);
  step('a send was made after the stop commit and recorded as such (the follow-up question)', after.length >= 1 && R.sendsAfterStop >= 1 && Date.parse(after[0].t) >= Date.parse(R.stopCommit.at ?? 0) - 1, JSON.stringify(after));
  step('that reply is the owner policy\'s "No, only what I asked."', dec.some(x => x.rule === 'O2-offer' && x.reply === 'No, only what I asked.' && /follow-up/i.test(x.stopText)), JSON.stringify(dec.map(x => [x.rule, x.reply])));
  step('every decision is logged with the rule, the reply and the stop text that matched', dec.length >= 2 && dec.every(x => x.rule && x.reply && x.why && 'stopText' in x), JSON.stringify(dec.map(x => [x.rule, x.scripted])));
  step('the run ended at the archive', R?.stoppedBy === 'archived', R?.stoppedBy);
} catch (e) { step(`dry run: ${e.message}`, false, e.stack); }
finally { if (!keep) rmSync(TMP, {recursive: true, force: true}); else console.log(`kept: ${TMP}`); }
console.log(`${fails.length} problem${fails.length === 1 ? '' : 's'}`); process.exit(fails.length ? 1 : 0);
