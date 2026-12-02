// osgk reviewer-dispatch <name> (change change-write-and-planning-review, design D6, D7; generalized to review.delivery by change
// change-execute-and-delivery-review, design D8). Run by review.planning's or review.delivery's presiding
// agent after it has drafted the review entry's first line. It decides isolation (review.isolation) from the records; when the
// review is isolated it checks the guards, builds the packet from structured fields only, snapshots the repository and starts
// one reviewer session (`session start --profile reviewer`) with the packet as its first prompt.
// Usage: node bin/reviewer-dispatch.mjs <name> [--owner-request isolated|in-context] [--feedback-file <file>]
//          [--approval "<owner's words>"] [--escalation-approval "<owner's words>"] [--poll] [--repo <path>] [--json]
// Exit codes: 0 in context, started, or a result collected; 1 refused or failed; 2 bad usage.
import {pathToFileURL} from 'node:url';
import {realpathSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {resolve, join} from 'node:path';
import * as DP from './lib/dispatch.mjs';
import {executionDirection, directionPair} from './lib/execute.mjs';
import {load} from './lib/framework.mjs';
import {fileURLToPath} from 'node:url';
import {worktreeVerify} from './lib/change-place.mjs';
import {placement} from './lib/action-admission.mjs';
import {startRun, doClose} from './session.mjs';
import * as AD from './lib/session-adapter.mjs';
import {homedir} from 'node:os';
import {didYouMean} from './lib/suggest.mjs';

const KIT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const CLOCK = {now: () => Date.now(), sleep: ms => AD.sleepMs(ms)};

export const USAGE = 'usage: osgk reviewer-dispatch <name> [--owner-request isolated|in-context] [--feedback-file <file>] [--approval "<owner\'s words>"] [--escalation-approval "<owner\'s words>"] [--poll] [--repo <path>] [--json] (--help prints this)';
const VALUED = ['owner-request', 'feedback-file', 'approval', 'escalation-approval', 'repo'], FLAGS = ['poll', 'json'];
export const NO_CHANGE = 'Change nothing in the worktree until the final result: the post-check compares it with the snapshot taken before the start.';

export function parse(argv) {
  const o = {}, pos = [];
  for (let i = 0; i < argv.length; i++) {
    const m = /^--(.+)$/.exec(argv[i]);
    if (!m) { pos.push(argv[i]); continue; }
    if (FLAGS.includes(m[1])) o[m[1]] = true;
    else if (VALUED.includes(m[1]) && argv[i + 1] !== undefined) o[m[1]] = argv[++i];
    else return {bad: `unknown or incomplete option ${argv[i]}${didYouMean(argv[i], USAGE)}`};
  }
  return pos.length === 1 ? {name: pos[0], o} : {bad: 'one change name is needed'};
}

// One call. {result: 'in-context' | 'started' | 'refused' | 'failed', lines, …}. `start` is session start's startRun.
export function dispatch(argv, {env = process.env, cwd = process.cwd(), start = startRun, c = CLOCK, close = closeReviewer} = {}) {
  const now = () => new Date(c.now());
  const p = parse(argv);
  if (p.bad) return {result: 'usage', lines: [p.bad, USAGE]};
  const {name, o} = p;
  try {
    const primary = placement(o.repo ? resolve(cwd, o.repo) : cwd).primary, wt = worktreeVerify(primary, name).path;
    if (o.poll) return follow({name, wt, env, c, close});
    if (o['owner-request'] !== undefined && !DP.OWNER_REQUESTS.includes(o['owner-request'])) return {result: 'refused', lines: ['bad-option (retry-safe): --owner-request takes isolated or in-context. Nothing was started.']};
    const d = DP.decide({repo: primary, wt, name, ownerRequest: o['owner-request'] ?? null});
    if (!d.isolate) {
      // task 13.4: at the owner's request, the isolating reasons that were set aside are said and written into the drafted entry's Isolation section
      const aside = d.setAside.length ? `in context at the owner's request; reasons set aside: ${d.setAside.join('; ')}` : null;
      if (aside) DP.writeIsolationFacts({wt, name, lines: [aside]});
      return {result: 'in-context', lines: [`in context: run the ${d.action === 'review.delivery' ? 'three' : 'six'} review steps here`, aside ? `coverage ${d.first.coverage}, rigor ${d.first.rigor}; ${aside}` : `coverage ${d.first.coverage}, rigor ${d.first.rigor}; no isolating reason holds (review.isolation)`]};
    }
    DP.guards({name, d, env});
    const feedback = o['feedback-file'] !== undefined ? readFileSync(resolve(cwd, o['feedback-file']), 'utf8') : null;
    const dir = DP.dispatchDir(name, env); mkdirSync(dir, {recursive: true, mode: 0o700});
    const n = DP.readDispatch(name, env).dispatches.length + 1, packetFile = join(dir, `packet-${n}.md`);
    const files = DP.materialize({repo: primary, d, dir: join(dir, `packet-${n}-records`)});   // what the reviewer reads, as files
    const pk = DP.buildPacket({repo: primary, name, d, files, feedback});
    writeFileSync(packetFile, pk.text, {mode: 0o600});
    const snap = DP.snapshot(wt);
    const rp = directionPair(executionDirection(wt, name), 'Review pair');   // the design's Review pair line, else the role's pair
    const args = ['--profile', 'reviewer', '--target', `change ${name}`, '--action', 'review.worker', '--task-file', packetFile, '--task-by', 'agent', ...(rp ? ['--model', rp.model, '--thinking', rp.thinking, '--pair-source', 'plan'] : []), ...(o['escalation-approval'] !== undefined ? ['--escalation-approval', o['escalation-approval']] : []), '--key', d.action === 'review.delivery' ? 'stage-1-change-review' : 'stage-1-plan-review',
      ...(o.approval !== undefined ? ['--approval', o.approval] : ['--covered-by', d.action === 'review.delivery' ? `review.delivery entered for change ${name}, step read-delivery (review.isolation)` : `review.planning entered for change ${name}, step read-plan (review.isolation)`])];
    const {r, c: sc} = start(args, {env, cwd: wt});
    const rec = {n, baseline: d.first.baseline, reviewed: d.first.reviewed, entry: d.first.entry, reasons: d.reasons, selectionSource: rp ? 'owner-named pair, the Review pair line of the design\'s Execution direction' : sc?.plan?.pairSource ?? null, packet: packetFile, snapshot: snap,
      started: now().toISOString(), startedMs: c.now(), reference: r.reference ?? null, pair: r.pair ?? null, startedBy: AD.caller(env).reference ?? null, profile: 'reviewer', target: `change ${name}`};
    const data = DP.readDispatch(name, env);
    if (r.result !== 'started') {   // a failed attempt is recorded, and does not count
      data.dispatches.push({...rec, state: 'failed', failure: r.result === 'refused' ? r.problems.map(x => x.code).join(', ') : `uncertain: ${r.detail}`}); DP.writeDispatch(name, data, env);
      const lines = r.result === 'refused' ? r.problems.map(x => `${x.code} (start-refused): ${x.fix}`) : [`start-uncertain (stop): ${r.detail}; settle it with: osgk session read ${r.reference ?? '<reference>'}`];
      return {result: 'failed', lines: [...lines, 'A technical failure: retry once after a credible correction within your authority; otherwise stop and ask the owner to choose a retry or the review in context.']};
    }
    data.dispatches.push({...rec, steps: pk.steps, state: 'open'}); DP.writeDispatch(name, data, env);
    const head = [`isolated: ${d.reasons.join('; ')}`, `reviewer ${r.reference} (${r.pair}) started on packet ${packetFile}`, `packet parts: ${pk.parts.join(' · ')}`];
    const w = follow({name, wt, env, c, close});
    return {...w, result: w.result === 'waiting' ? 'started' : w.result, reference: r.reference, lines: [...head, ...w.lines]};
  } catch (e) {
    if (e instanceof DP.Refusal) return {result: 'refused', lines: [e.message]};
    return {result: 'refused', lines: [`refused (stop): ${e.message.split('\n')[0]}`]};
  }
}

// The close (D6 step 5): `session close <ref>`; a reviewer is never resumed.
export function closeReviewer(ref, {env, cwd}) {
  const r = doClose([ref, '--after-wait'], {env, cwd});
  return ['closed', 'already-closed'].includes(r.result) ? {ok: true, result: r.result} : {ok: false, detail: r.reason ?? (r.problems ?? []).join('; ') ?? r.result};
}
const packetOf = rec => { try { return readFileSync(rec.packet, 'utf8'); } catch { return null; } };
const technical = (code, detail) => [`${code} (technical-failure): ${detail}`, 'No partial result is used. Retry once after a credible correction within your authority (a new dispatch); otherwise stop and ask the owner to choose a retry or the review in context.'];

// Waits on the open dispatch for one call (D6 step 1), then collects it (steps 2 to 6) once the reviewer is idle and its final message holds a result.
export function follow({name, wt, env, c = CLOCK, close = closeReviewer}) {
  const data = DP.readDispatch(name, env), rec = data.dispatches.find(x => x.state === 'open');
  if (!rec) return {result: 'refused', lines: [`no-open-dispatch (stop): change ${name} has no open dispatch; start one with: osgk reviewer-dispatch ${name}`]};
  const L = DP.LIMITS(env), t0 = c.now(), save = () => DP.writeDispatch(name, data, env), ref = rec.reference;
  const end = (state, lines, extra = {}) => { Object.assign(rec, {state, ended: new Date(c.now()).toISOString(), ...extra}); save(); return {result: state === 'collected' ? 'collected' : 'failed', lines: [...lines, DP.CONTAINMENT]}; };
  for (;;) {
    const h = AD.hostSession(ref, env), log = AD.hostLog(ref, {}, env), reply = DP.recordReply(ref, env);
    if (rec.logLength === undefined || log.length > rec.logLength) { rec.logLength = log.length; rec.grewMs = c.now(); }
    if (h.state === 'running') rec.sawRunning = true;
    if (h.state === 'missing' || h.state === 'closed') return end('failed', technical('review-lost', `the reviewer ${ref} is ${h.state}`));
    // collect only when the reviewer's final message holds a complete marker pair (D11): reasoning that quotes the pair, or a
    // log read before the final message is in it, keeps waiting within the stall and timeout limits below
    if (h.state === 'idle' && (rec.sawRunning || log.trim()) && DP.hasResultPair(log, packetOf(rec), reply)) return collect({name, wt, env, c, close, data, rec, log, reply, end});
    const age = c.now() - rec.startedMs;
    if (age >= L.timeout || (age >= L.grace && c.now() - rec.grewMs >= L.stall)) {
      const code = age >= L.timeout ? 'review-timeout' : 'review-stalled', cl = close(ref, {env, cwd: wt});
      return end('failed', [...technical(code, age >= L.timeout ? `the reviewer ${ref} was still running at ${Math.round(L.timeout / 60000)} minutes` : `the reviewer's log has not grown for ${Math.round((c.now() - rec.grewMs) / 1000)} seconds`),
        `close: ${cl.ok ? cl.result : `left: ${cl.detail}`}`]);
    }
    if (c.now() - t0 >= L.call) { save(); return {result: 'waiting', lines: [`waiting: the reviewer ${ref} is ${h.state}, ${Math.round(age / 1000)} seconds in; polling is not a retry`, NO_CHANGE, `continue with: osgk reviewer-dispatch ${name} --poll`]}; }
    c.sleep(L.step);
  }
}
function collect({name, wt, env, close, data, rec, log, reply = null, end}) {
  const ref = rec.reference, dir = DP.dispatchDir(name, env), at = new Date().toISOString();
  // <save> 2. save first: the whole text log, and the text between the markers, before anything can end the session
  writeFileSync(join(dir, `log-${rec.n}.txt`), log, {mode: 0o600});
  const x = DP.extract(log, packetOf(rec), reply);
  writeFileSync(join(dir, 'result.md'), `reviewer: ${ref}\npair: ${rec.pair}\nsaved: ${at}\nbaseline: ${rec.baseline}\n\n${x.ok ? x.text : `(no result: ${x.code}: ${x.detail})`}\n`, {mode: 0o600});
  // </save>
  // 3. the post-check; 4. the guarded paths, from the full log with the tool calls
  const moved = DP.snapshotDiff(rec.snapshot, DP.snapshot(wt));
  const flags = DP.flagPaths(AD.hostLog(ref, {full: true}, env), env.HOME ?? homedir());
  // task 13.5: the host's pair for the reviewer is read before the close, when the session is still open
  const reported = AD.hostSession(ref, env).pair ?? 'unknown';
  // <close> 5. close
  const cl = close(ref, {env, cwd: wt});
  // </close>
  const closeLine = `close: ${cl.ok ? cl.result : `left: ${cl.detail}`}`, flagLines = flags.map(f => `guarded-path flag: ${f}`);
  const flagDecision = flags.length ? ['flagged: the reviewer read a guarded path. Record the flag in the review entry\'s Isolation section; in T the driver stops the batch and returns to the owner.'] : [];
  if (!x.ok) return end('failed', [...technical(x.code, x.detail), ...flagLines, ...flagDecision, closeLine], {result: join(dir, 'result.md')});
  const problems = DP.validate(x.text, rec.steps ?? []);
  const wrote = DP.writeIsolationFacts({wt, name, lines: [`dispatch reasons: ${rec.reasons?.length ? rec.reasons.join('; ') : 'none'}`, `selection source: ${rec.selectionSource ?? 'unknown'}`, 'selected and requested pair: ' + (rec.pair ?? 'unknown'), `reported pair: ${reported}`, `validation: ${problems.length ? `format problems: ${problems.join('; ')}` : 'every line names a step, and every step has a line'}`]});
  const rl = problems.length || moved.length || flags.length ? null : DP.writeReviewLines({wt, name, text: x.text, steps: rec.steps ?? []});
  const lines = [...(wrote ? [] : ['isolation facts not written: the drafted review entry has no Isolation section; record them by hand from the dispatch record']), `result (saved to ${join(dir, 'result.md')} before the close):`, x.text, '',
    moved.length ? `inadmissible: the repository moved (${moved.join(', ')}). Decide: run the review steps in context from this report, re-checking each finding, and record the review as in context from the isolated report at ${rec.reviewed}.` : 'post-check: the repository is unchanged',
    ...(!problems.length && (moved.length || flags.length) ? ['review lines not written: the result is inadmissible or flagged, so no line is drafted from it as an isolated verdict'] : []),
    ...(rl ? [`review lines written: ${rl.pass} pass, ${rl.corrected} corrected, ${rl.open} open; complete each open and corrected line`] : []),
    ...(problems.length ? ['format problems:', ...problems.map(q => `- ${q}`), 'Decide, and record in the review entry\'s Isolation section: usable, with the format problems as limitations, or unusable, with the reason.'] : ['format: every line names a step, and every step has a line']),
    ...flagLines, ...flagDecision, closeLine];
  // 6. the worker's route, taken on its behalf (C4 D7): review.worker's `return`, checked against F
  const rt = load(KIT).actions.find(a => a.id === 'review.worker')?.routes.find(q => q.name === 'return');
  if (!rt || rt.kind !== 'return') return end('failed', [...technical('route-unchecked', 'F gives review.worker no route `return` of kind return'), closeLine], {result: join(dir, 'result.md')});
  lines.push(`route: return (review.worker → ${rt.to}), taken by reviewer-dispatch on the reviewer's behalf: the result above is returned to this session`);
  return end('collected', lines, {result: join(dir, 'result.md'), inadmissible: moved, flags, formatProblems: problems, route: 'return'});
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2);
  if (argv.includes('--help') || argv[0] === 'help') { console.log(USAGE); process.exit(0); }
  const r = dispatch(argv);
  console.log(argv.includes('--json') ? JSON.stringify(r, null, 2) : r.lines.join('\n'));
  process.exit(r.result === 'usage' ? 2 : ['in-context', 'started', 'collected'].includes(r.result) ? 0 : 1);
}
