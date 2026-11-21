// osgk reviewer-dispatch <name> (change change-write-and-planning-review, design D6, D7). Run by review.planning's presiding
// agent after it has drafted the review entry's first line. It decides isolation (review.isolation) from the records; when the
// review is isolated it checks the guards, builds the packet from structured fields only, snapshots the repository and starts
// one reviewer session (`session start --profile reviewer`) with the packet as its first prompt.
// Usage: node bin/reviewer-dispatch.mjs <name> [--owner-request "<owner's words>"] [--feedback-file <file>]
//          [--approval "<owner's words>"] [--poll] [--repo <path>] [--json]
// Exit codes: 0 in context, started, or a result collected; 1 refused or failed; 2 bad usage.
import {pathToFileURL} from 'node:url';
import {realpathSync, readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {resolve, join} from 'node:path';
import * as DP from './lib/dispatch.mjs';
import {worktreeVerify} from './lib/change-place.mjs';
import {placement} from './lib/action-admission.mjs';
import {startRun} from './session.mjs';

export const USAGE = 'usage: osgk reviewer-dispatch <name> [--owner-request "<owner\'s words>"] [--feedback-file <file>] [--approval "<owner\'s words>"] [--poll] [--repo <path>] [--json]';
const VALUED = ['owner-request', 'feedback-file', 'approval', 'repo'], FLAGS = ['poll', 'json'];
export const NO_CHANGE = 'Change nothing in the worktree until the final result: the post-check compares it with the snapshot taken before the start.';

export function parse(argv) {
  const o = {}, pos = [];
  for (let i = 0; i < argv.length; i++) {
    const m = /^--(.+)$/.exec(argv[i]);
    if (!m) { pos.push(argv[i]); continue; }
    if (FLAGS.includes(m[1])) o[m[1]] = true;
    else if (VALUED.includes(m[1]) && argv[i + 1] !== undefined) o[m[1]] = argv[++i];
    else return {bad: `unknown or incomplete option ${argv[i]}`};
  }
  return pos.length === 1 ? {name: pos[0], o} : {bad: 'one change name is needed'};
}

// One call. {result: 'in-context' | 'started' | 'refused' | 'failed', lines, …}. `start` is session start's startRun.
export function dispatch(argv, {env = process.env, cwd = process.cwd(), start = startRun, now = () => new Date()} = {}) {
  const p = parse(argv);
  if (p.bad) return {result: 'usage', lines: [p.bad, USAGE]};
  const {name, o} = p;
  try {
    const primary = placement(o.repo ? resolve(cwd, o.repo) : cwd).primary, wt = worktreeVerify(primary, name).path;
    if (o.poll) return {result: 'refused', lines: ['not-built (stop): --poll waits on the open dispatch, which task 5.3 builds']};
    const d = DP.decide({repo: primary, wt, name, ownerRequest: o['owner-request'] ?? null});
    if (!d.isolate) return {result: 'in-context', lines: ['in context: run the six review steps here', `coverage ${d.first.coverage}, rigor ${d.first.rigor}; no isolating reason holds (review.isolation)`]};
    const round = DP.guards({name, d, env});
    const feedback = o['feedback-file'] !== undefined ? readFileSync(resolve(cwd, o['feedback-file']), 'utf8') : null;
    const pk = DP.buildPacket({repo: primary, name, d, feedback});
    const dir = DP.dispatchDir(name, env); mkdirSync(dir, {recursive: true, mode: 0o700});
    const n = DP.readDispatch(name, env).dispatches.length + 1, packetFile = join(dir, `packet-${n}.md`);
    writeFileSync(packetFile, pk.text, {mode: 0o600});
    const snap = DP.snapshot(wt);
    const args = ['--profile', 'reviewer', '--target', `change ${name}`, '--action', 'review.worker', '--task-file', packetFile, '--task-by', 'agent',
      ...(o.approval !== undefined ? ['--approval', o.approval] : ['--covered-by', `review.planning entered for change ${name}, step read-plan (review.isolation)`])];
    const {r} = start(args, {env, cwd: wt});
    const rec = {n, baseline: d.first.baseline, reviewed: d.first.reviewed, entry: d.first.entry, round, reasons: d.reasons, packet: packetFile, snapshot: snap,
      started: now().toISOString(), reference: r.reference ?? null, pair: r.pair ?? null, startedBy: env.PASEO_AGENT_ID ?? null, profile: 'reviewer', target: `change ${name}`};
    const data = DP.readDispatch(name, env);
    if (r.result !== 'started') {   // a failed attempt is recorded, and does not count
      data.dispatches.push({...rec, state: 'failed', failure: r.result === 'refused' ? r.problems.map(x => x.code).join(', ') : `uncertain: ${r.detail}`}); DP.writeDispatch(name, data, env);
      const lines = r.result === 'refused' ? r.problems.map(x => `${x.code} (start-refused): ${x.fix}`) : [`start-uncertain (stop): ${r.detail}; settle it with: osgk session read ${r.reference ?? '<reference>'}`];
      return {result: 'failed', lines: [...lines, 'A technical failure: retry once after a credible correction within your authority; otherwise stop and ask the owner to choose a retry or the review in context.']};
    }
    data.dispatches.push({...rec, state: 'open'}); DP.writeDispatch(name, data, env);
    return {result: 'started', reference: r.reference, lines: [`isolated: ${d.reasons.join('; ')}`, `round ${round}; reviewer ${r.reference} (${r.pair}) started on packet ${packetFile}`,
      `packet parts: ${pk.parts.join(' · ')}`, NO_CHANGE, `continue with: osgk reviewer-dispatch ${name} --poll`]};
  } catch (e) {
    if (e instanceof DP.Refusal) return {result: 'refused', lines: [e.message]};
    return {result: 'refused', lines: [`refused (stop): ${e.message.split('\n')[0]}`]};
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2);
  if (argv.includes('--help') || argv[0] === 'help') { console.log(USAGE); process.exit(0); }
  const r = dispatch(argv);
  console.log(argv.includes('--json') ? JSON.stringify(r, null, 2) : r.lines.join('\n'));
  process.exit(r.result === 'usage' ? 2 : ['in-context', 'started', 'collected'].includes(r.result) ? 0 : 1);
}
