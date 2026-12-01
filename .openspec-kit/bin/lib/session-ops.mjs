// The logic of the session interface (framework.md, command session; design D1, D3 to D7): the checks of `start`, the
// packet, the launch decision, the overlap check, the place, and the decisions of `return`, `send`, `wait` and `close`.
// Pure where it can be: Git, the adapter and time are passed in. Names no harness.
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {load} from './framework.mjs';
import {withTargetLock, TargetBusy} from './target-lock.mjs';
import {lineageOf} from './action-admission.mjs';
import {worktreePlace} from './change-place.mjs';
export {TargetBusy};

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
let catalogue = null;
const doc = () => (catalogue ??= load(KIT));
// The profiles of F's catalogue, and its action ids.
export const PROFILES = doc().profiles.map(p => p.id);
export const actionIds = () => doc().actions.map(a => a.id);

// The launch decision (design D3's table). `call`: {approval, coveredBy, escalationApproval, tier, pairSource, stronger}.
// Returns {start: true} or {start: false, code, fix}. One fixed rule (K2 D11): a covered launch starts; an escalation asks.
export const THINKING_ORDER = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
// The owner acts and the launches each covers (moved from F's rule `sessions.launches`, Sb D7), printed when a launch that
// none of them covers is refused.
export const LAUNCH_ACTS = `A launch rests on one owner act, and each act covers only the launches listed for it:
| Owner act | Launches it covers |
|---|---|
| The approved meaning of a change | a fresh planner session for the change, when a route needs one. A planner session that it would replace is closed only on the owner's yes that names it |
| The approved meaning of a change, once its plan has passed review; or, after "plan only", the owner's word to start the plan | every launch the plan names: execution, its workers, its reviews and the returns to the planner session |
| An approved orchestration | every launch it names |
| Entering an action, or approving a route into one | that action's session, and the workers and reviewers its steps start |
| A request to start a session ("start a session for X") | that launch, with the task text the agent writes from the request |
| The owner's yes at \`change.complete\`'s acceptance | the completion worker for that change (\`--covered-by "change.complete owner-acceptance yes"\`) |
| A yes to a stated launch, or an approved escalation | that launch |`;
export function launchDecision(call) {
  const text = v => typeof v === 'string' && v.trim().length > 0;
  if (((call.tier ?? 'default') !== 'default' || call.stronger) && !text(call.escalationApproval)) {
    return {start: false, code: 'escalation-not-approved', fix: 'a tier above default, or a pair stronger than the one named, needs --escalation-approval "<owner\'s words>"'};
  }
  if (call.pairSource === 'owner' && !text(call.approval)) return {start: false, code: 'launch-not-approved', fix: 'an owner-named pair needs --approval "<owner\'s words>": the owner\'s words are the approval'};
  // owner-stops-by-turn, decision 1: --approval is the record and the owner's turn is the approval. `ownerTurn` is {pass, readable, looked}
  // from ownerTurnAfterAsk; a call that gives none (a validation) is judged on its form only.
  const turnFails = text(call.approval) && call.ownerTurn && !call.ownerTurn.pass;
  if (turnFails && (call.pairSource === 'owner' || !text(call.coveredBy))) return {start: false, code: 'launch-not-approved', turn: true, fix: `the owner has not answered since the kit asked for this launch${call.ownerTurn.readable ? '' : ` (this session's record could not be read: looked for ${call.ownerTurn.looked})`}: ask the owner to approve it, then run the same call again with their words in --approval`};
  if (text(call.approval) || text(call.coveredBy)) return {start: true};
  return {start: false, code: 'launch-not-approved', fix: `pass --approval "<owner's words>" or --covered-by "<owner act>", naming one act of this table:\n${LAUNCH_ACTS}`};
}
// Whether a named pair is stronger than the role's: only judged for the same model, by its thinking level.
export function stronger(named, rolePair) {
  if (!named || !rolePair || named.model !== rolePair.model) return false;
  return THINKING_ORDER.indexOf(named.thinking) > THINKING_ORDER.indexOf(rolePair.thinking);
}

// The one place that takes the target lock (Sb design D3). The three claimants (an action command's start, `session start
// --profile planner`, and `session return`'s lookup through its fresh start) and the route command call it around their
// lookup and their claim. Re-entrant: a call that already holds the lock goes on. Throws TargetBusy after the wait.
export function claimPlanner(repo, target, fn, {env = process.env} = {}) {   // locks under the lineage's idea name (C4 D1)
  return withTargetLock(repo, lineageOf(repo, target).key, fn, {env});
}

// ---- start: the call (design D4) ----
export const START_VALUED = ['--direction', '--profile', '--target', '--action', '--title', '--model', '--thinking', '--pair-source', '--tier',
  '--escalation-approval', '--approval', '--covered-by', '--place', '--task-file', '--task-by', '--replaces', '--unit', '--reason',
  '--ceiling', '--from-follow-up', '--fresh-for', '--slug', '--restart-reason', '--key'];
export const START_FLAGS = ['--wait', '--json'];
export const PAIR_SOURCES = ['plan', 'orchestration', 'owner'];
const RECOVERY = {form: 'retry-safe', approval: 'owner-action', state: 'stop'};
const CLASS = {'unknown-option': 'form', 'bad-target': 'form', 'bad-profile': 'form', 'bad-action': 'form', 'missing-option': 'form',
  'pair-unavailable': 'state', 'no-profile': 'state', 'launch-not-approved': 'approval', 'escalation-not-approved': 'approval',
  'roles-unreadable': 'approval', 'label-names-another-change': 'state', overlap: 'state', 'place-missing': 'state',
  'place-not-registered': 'state', 'place-ambiguous': 'state', 'no-caller-reference': 'state', 'host-memory': 'state',
  'default-branch-unknown': 'state', 'adapter-not-built': 'state', 'not-built': 'state', 'target-busy': 'form',
  'bad-option': 'form', 'not-committed': 'form', 'no-such-follow-up': 'form', unconfirmed: 'approval', 'not-open': 'state', 'no-such-task': 'form', 'already-ticked': 'state', 'no-unit': 'form',
  'executor-in-turn': 'form', 'restart-reason-needed': 'form'};
export const recoveryOf = code => RECOVERY[CLASS[code] ?? 'state'];

// The distance between two option names (Levenshtein).
export function distance(a, b) {
  const d = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// The one known option within two letters of an unknown one, or null when none or several are.
export function nearestOption(name, known = [...START_VALUED, ...START_FLAGS]) {
  const near = known.filter(k => distance(name, k) <= 2);
  return near.length === 1 ? near[0] : null;
}

// Parses the call into ordered [option, value] items, keeping misspellings. {items, problems}.
export function parseStart(argv) {
  const items = [], problems = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { problems.push({code: 'unknown-option', fix: `"${a}" is not an option; remove it`, correct: {drop: items.length}}); items.push([a, undefined, i]); continue; }
    const known = START_VALUED.includes(a) || START_FLAGS.includes(a);
    const target = known ? a : nearestOption(a);
    const valued = START_VALUED.includes(target ?? '') || (!target && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--'));
    const value = valued ? argv[i + 1] : undefined;
    if (valued) i++;
    if (!known) problems.push({code: 'unknown-option', fix: target ? `${a} is not an option; did you mean ${target}?` : `${a} is not an option; remove it`,
      correct: target ? {rename: [items.length, target]} : {drop: items.length}});
    else if (valued && (value === undefined || value.startsWith('--'))) problems.push({code: 'missing-option', fix: `${a} needs a value`});
    items.push([a, value, i]);
  }
  const o = {};
  for (const [k, v] of items) {
    const name = START_VALUED.includes(k) || START_FLAGS.includes(k) ? k : nearestOption(k);
    if (!name) continue;
    o[name.slice(2)] = START_FLAGS.includes(name) ? true : v;
  }
  return {items, options: o, problems};
}
const q = v => /^[A-Za-z0-9_./:@=+-]+$/.test(v) ? v : `"${String(v).replace(/(["\\$`])/g, '\\$1')}"`;
// One corrected call: every option of the call with its value unchanged; only what a problem names is changed or added.
// The corrected call as [option, value, added] triples (values as given; `added` marks a value the correction supplies, a
// placeholder as written for the reader), or null when no problem carries a correction.
function correctedPairs(items, problems) {
  const out = items.map(([k, v]) => [k, v]), drop = new Set(), add = [];
  for (const p of problems) {
    const c = p.correct; if (!c) continue;
    if (c.rename) out[c.rename[0]][0] = c.rename[1];
    if (c.drop !== undefined) drop.add(c.drop);
    if (c.add) add.push(c.add);
    if (c.remove) out.forEach(([k], i) => { if (k === c.remove) drop.add(i); });
  }
  if (!problems.some(p => p.correct)) return null;
  const pairs = out.filter((_, i) => !drop.has(i)).map(([k, v]) => [k, v, false]);
  for (const [k, v] of add) if (!pairs.some(([o]) => o === k)) pairs.push([k, v, true]);
  return pairs;
}
// The same call as an argument list, for checking it: an added value loses the quotes written around it, and keeps its angle
// brackets, so a placeholder is recognised by its leading "<".
export function correctedArgs(items, problems) {
  const pairs = correctedPairs(items, problems); if (pairs === null) return null;
  return pairs.flatMap(([k, v, added]) => v === undefined ? [k] : [k, added ? String(v).replace(/^"(.*)"$/, '$1') : v]);
}
export function correctedCall(command, items, problems) {
  const pairs = correctedPairs(items, problems); if (pairs === null) return null;
  return [command, ...pairs.flatMap(([k, v, added]) => v === undefined ? [k] : [k, added ? v : q(v)])].join(' ');
}

// ---- start: what is derived from Git (design D4) ----
// {repo, primary, worktrees: [{path, branch, head}], defaultBranch, recorded, problem}
export function deriveRepo(gitRun, cwd) {
  const top = gitRun(cwd, ['rev-parse', '--show-toplevel'])?.trim();
  if (!top) return {problem: {code: 'place-not-registered', fix: `${cwd} is not in a Git checkout; run the call in the project's repository`}};
  const wt = [], blocks = (gitRun(top, ['worktree', 'list', '--porcelain']) ?? '').split('\n\n');
  for (const b of blocks) {
    const path = /^worktree (.+)$/m.exec(b)?.[1]; if (!path) continue;
    wt.push({path, head: /^HEAD (\w+)$/m.exec(b)?.[1] ?? null, branch: /^branch refs\/heads\/(.+)$/m.exec(b)?.[1] ?? null});
  }
  const r = {repo: top, primary: wt[0]?.path ?? top, worktrees: wt, defaultBranch: null, recorded: false};
  let head = gitRun(top, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])?.trim();
  if (!head && gitRun(top, ['remote', 'get-url', 'origin'])?.trim()) {
    // The remote advertises it: record it, as F allows (`git remote set-head origin --auto`).
    if (gitRun(top, ['remote', 'set-head', 'origin', '--auto']) !== null) { head = gitRun(top, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])?.trim(); r.recorded = !!head; }
  }
  if (head) r.defaultBranch = head.replace(/^origin\//, '');
  else {
    // As qualifiedDefault takes it (Sb D6, decision 2): the branch the primary checkout has checked out; none for a detached HEAD.
    const b = gitRun(r.primary, ['symbolic-ref', '--short', '-q', 'HEAD'])?.trim();
    if (b) { r.defaultBranch = b; r.defaultFrom = 'primary checkout'; }
  }
  return r;
}
// The place a session runs in (design D4, "The place"), and the branch and commit of the packet.
export function placeFor({profile, target, place}, d, gitRun, exists) {
  const kind = target?.split(' ')[0], name = target?.split(' ')[1];
  const tip = b => gitRun(d.repo, ['rev-parse', '--verify', '--quiet', `refs/heads/${b}^{commit}`])?.trim() || null;
  const out = {branch: null, commit: null, place: null, problems: []};
  if (kind === 'change') { out.branch = `change/${name}`; out.commit = tip(out.branch); }
  else if (d.defaultBranch) { out.branch = d.defaultBranch; out.commit = tip(d.defaultBranch) ?? gitRun(d.repo, ['rev-parse', `origin/${d.defaultBranch}`])?.trim() ?? null; }
  if (kind === 'change' && !out.commit && !place && profile !== 'planner') { out.problems.push({code: 'place-missing', fix: `${out.branch} has no local branch; create the change's branch and its worktree first`}); return out; }
  if (kind === 'change' && !out.commit) out.problems.push({code: 'place-missing', fix: `${out.branch} has no local branch; create the change's branch first`});
  if (place) {
    if (!exists(place)) out.problems.push({code: 'place-missing', fix: `${place} does not exist`});
    else {
      const m = d.worktrees.filter(w => w.path === place || realOr(w.path) === realOr(place));
      if (!m.length) out.problems.push({code: 'place-not-registered', fix: `${place} is not a registered worktree or checkout of ${d.repo}`});
      else if (m.length > 1) out.problems.push({code: 'place-ambiguous', fix: `${place} matches ${m.length} worktrees`});
      else out.place = m[0].path;
    }
    return out;
  }
  if (!target) { out.place = d.repo; return out; }
  if (profile === 'planner' || kind === 'idea') {
    const primary = d.worktrees[0];
    if (profile === 'planner' && kind === 'change' && d.defaultBranch && primary?.branch !== d.defaultBranch) {
      out.problems.push({code: 'place-not-registered', fix: `the primary checkout ${d.primary} is on ${primary?.branch ?? 'a detached HEAD'}, not ${d.defaultBranch}; a planner session runs there only while it is on the default branch, or pass --place`});
    } else out.place = d.primary;
    return out;
  }
  const m = d.worktrees.filter(w => w.branch === out.branch);
  if (!m.length) out.problems.push({code: 'place-missing', fix: `no registered worktree is on ${out.branch}; add one (git worktree add) or pass --place`});
  else if (m.length > 1) out.problems.push({code: 'place-ambiguous', fix: `${m.length} worktrees are on ${out.branch}: ${m.map(w => w.path).join(', ')}; pass --place`});
  else out.place = m[0].path;
  return out;
}
import {realpathSync} from 'node:fs';
const realOr = p => { try { return realpathSync(p); } catch { return p; } };

// ---- start: the packet (design D4, "The packet") ----
// kind: start | send | return | notice. f: {from, target, action, repo, branch, commit, approval, coveredBy, pair,
// pairSource, place, task, taskBy, title, commitOfResult, note, unit}. With a unit, the packet names it and the entry line
// runs the action for that unit. A packet with no task text names the command that enters
// the action on its last line.
export function composePacket(kind, f) {
  const lines = [`[osgk session ${kind}] from ${f.from ?? 'unknown'}`];
  if (f.target) lines.push(`target: ${f.target}`, `action: ${f.action ?? 'none'}`);
  if (f.target && f.unit) lines.push(`unit: ${f.unit}`);
  else if (f.title) lines.push(`title: ${f.title}`);
  if (f.repo) lines.push(`repository: ${f.repo}`);
  if (f.branch) lines.push(`branch: ${f.branch}`);
  if (f.commit) lines.push(`commit: ${f.commit}`);
  if (f.place) lines.push(`place: ${f.place}`);
  if (f.approval) lines.push(`approval: the owner's words: "${f.approval}"`);
  else if (f.coveredBy) lines.push(`covered by: ${f.coveredBy}`);
  if (f.escalationApproval) lines.push(`escalation approval: the owner's words: "${f.escalationApproval}"`);
  if (f.pair) lines.push(`pair: ${f.pair.model} ${f.pair.thinking} (from ${f.pairSource})`);
  if (f.commitOfResult) lines.push(`result: commit ${f.commitOfResult}`);
  if (f.note) lines.push(f.note);
  if (f.task) lines.push(`task (written by the ${f.taskBy === 'owner' ? 'owner' : 'agent'}):`, f.task.trimEnd());
  else if (f.action && f.unit && /^idea \S+$/.test(f.target ?? '')) lines.push(`enter the action: ./osgk ${f.action} ${f.target.split(' ')[1]} --unit ${f.unit}`);
  else if (f.action && f.unit && /^change \S+$/.test(f.target ?? '')) lines.push(...(f.unitPacket ? ['', f.unitPacket, ''] : []), `enter the action: ./osgk ${f.action} ${f.target.slice(7)} --unit ${f.unit}`);
  // K2 D9 (2b.5 Finding 1): the completion worker enters the action itself, from the change's worktree, not the static card
  else if (f.action === 'change.complete' && /^change \S+$/.test(f.target ?? '') && f.repo) lines.push(`enter the action: cd ${worktreePlace(f.repo, f.target.slice(7))} && ./osgk change.complete ${f.target.slice(7)}`);
  else if (f.action) lines.push(`enter the action: ./osgk rule ${f.action}`);
  return lines.join('\n');
}

// The action a route leads to: the route named `route` of action `action` in F's catalogue. null when either is unknown.
export function routeLeadsTo(action, route) {
  const a = doc().actions.find(x => x.id === action);
  return a?.routes.find(r => r.name === route)?.to ?? null;
}
