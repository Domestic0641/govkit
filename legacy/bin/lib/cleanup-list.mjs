// osgk cleanup list (C6 design D5): the read-only inventory of leftovers that `sessions.cleanup` lists for the owner. It
// composes branch-cleanup's inventory, the open sessions of closed targets with the finished target's planner, the orphaned
// follow-ups, the proposed ideas whose origin closed, and the closed sessions whose process still runs. Each item: what it is, why it looks finished, one recommendation and
// the exact command that applies a yes. It changes no ref, file or session. Node built-ins only.
import {existsSync, realpathSync} from 'node:fs';
import {homedir} from 'node:os';
import {cleanupBranches, worktrees} from './branch-cleanup.mjs';
import {listFollowUps} from './follow-ups.mjs';
import {loadChanges, resolveTarget, ideasRead} from './state.mjs';
import {git} from './git-store.mjs';
import {readSession} from '../session.mjs';
import {hostOpen, hostByTarget, askedOwner, withPaseoCache, archivedRunning} from './session-adapter.mjs';

export const SCHEMA = 'osgk-cleanup-list/v1';
const realOf = p => { try { return realpathSync(p); } catch { return p; } };
const short = c => (c ?? 'none').slice(0, 9);
const q = s => `"${String(s).replace(/"/g, '\\"')}"`;

// opts: {repo, for: <change name> | null, open (() -> the open sessions [{reference, state, profile, label, name}]), env}
// The whole listing runs inside the per-command Paseo cache (it changes nothing), so each read-only Paseo call is made once.
export const cleanupList = args => withPaseoCache(() => cleanupListRead(args));
function cleanupListRead({repo, for: name = null, open = null, env = process.env, procRoot = '/proc'}) {
  const items = [], primary = worktrees(git(repo, ['rev-parse', '--show-toplevel']).trim())[0].path;
  const inv = cleanupBranches({repo: primary, dryRun: true, sessions: {inPlace: () => [], close: () => ({result: 'refused'})}, env});
  const own = name ? `change/${name}` : null, ro = inv.defaultBranch ? {defaultRef: `refs/heads/${inv.defaultBranch}`} : {};
  // 1. branches and worktrees
  for (const c of inv.candidates) {
    if (c.branch === own) { items.push({kind: 'branch', what: `${c.branch} at ${short(c.tip)}${c.worktree ? `, worktree ${c.worktree}` : ''}`, why: 'the branch this completion integrates', recommendation: 'removed by the operation\'s own cleanup at integration', command: null}); continue; }
    if (c.merged) items.push({kind: 'branch', what: `${c.branch} at ${short(c.tip)}${c.worktree ? `, worktree ${c.worktree}` : ''}`, why: `merged into ${inv.defaultBranch}`, recommendation: 'remove', branch: c.branch, command: `osgk branch-cleanup --local-only --release ${c.branch} --owner-words ${q('<words>')}`});
    else items.push({kind: 'branch', what: `${c.branch} at ${short(c.tip)}${c.worktree ? `, worktree ${c.worktree}` : ''}`, why: `not merged into ${inv.defaultBranch}`, recommendation: 'keep: an unmerged branch is never removed', command: null});
  }
  for (const t of worktrees(primary).slice(1)) {
    if (t.branch && git(primary, ['rev-parse', '-q', '--verify', `refs/heads/${t.branch}`], {soft: true}) !== null) continue;
    if (t.branch && inv.candidates.some(c => c.branch === t.branch)) continue;
    items.push({kind: 'worktree', what: `worktree ${t.path}${t.branch ? ` (branch ${t.branch} is gone)` : ` (detached at ${short(t.tip)})`}`, why: t.branch ? 'its branch is gone' : 'it holds no branch', recommendation: existsSync(t.path) ? 'remove it once nothing in it is needed' : 'prune it: the folder is missing', command: existsSync(t.path) ? `git -C ${q(primary)} worktree remove ${q(t.path)}` : `git -C ${q(primary)} worktree prune`});
  }
  // 2. open sessions of closed targets, with the finished target's planner
  let changes = []; try { changes = loadChanges(primary, ro); } catch { /* none readable */ }
  // the host's open sessions: one listing; a label is read for each open session whose place is this repository's primary
  // checkout or one of its worktrees (T's planners run in the primary checkout, D5), and for the --for change one labelled search
  const merged = c => inv.candidates.some(b => b.branch === `change/${c}` && b.merged);
  let opened = [];
  try {
    if (open) opened = open();
    else {
      const host = hostOpen(env), here = new Set(worktrees(primary).map(t => realOf(t.path))), live = new Set(host.map(h => h.reference)), seen = new Set();
      const add = ref => { if (live.has(ref) && !seen.has(ref)) { seen.add(ref); opened.push(readSession(ref, undefined, env, {reply: false})); } };
      for (const h of host) if (here.has(realOf(String(h.place ?? '').replace(/^~(?=\/)/, homedir())))) add(h.reference);
      if (name) for (const ref of hostByTarget(`change ${name}`, env, primary)) add(ref);
    }
  } catch { /* no host */ }
  for (const s of opened) {
    if (!['running', 'idle'].includes(s.state)) continue;
    const m = /^change (.+)$/.exec(s.label?.target ?? ''); if (!m) continue;
    const c = changes.find(x => x.name === m[1]), state = c?.state;
    if (!(m[1] === name || ['archived', 'withdrawn'].includes(state) || merged(m[1]))) continue;
    const planner = s.profile === 'planner';
    items.push({kind: 'session', what: `${planner ? 'planner ' : ''}session ${s.reference}${s.name ? ` (${s.name})` : ''} of change ${m[1]}`, why: m[1] === name ? 'the target this completion finishes' : `change ${m[1]} is ${state ?? 'merged'}`,
      recommendation: planner ? 'close it once cleanup has reported' : s.state === 'running' ? 'keep until its turn ends, then close it' : 'close it', session: s.reference, command: `osgk session close ${s.reference} --owner-words ${q('<words>')}`});
  }
  // 3. orphaned follow-ups; 4. proposed ideas whose origin closed and that nothing took up
  let fus = []; try { fus = listFollowUps({repo: primary, filters: {orphaned: true}, opts: ro}); } catch { /* no ideas branch */ }
  for (const x of fus) items.push({kind: 'follow-up', what: `follow-up ${x.id} for ${x.for}: ${x.summary}`, why: 'its destination is closed, archived or unknown', recommendation: 'point it at an open target, or drop it', command: `osgk follow-up point ${x.id} "<idea or change>" --owner-words "<words>" | osgk follow-up drop ${x.id} --owner "<words>"`});
  let ideasRef = null; try { ideasRef = ideasRead(primary, ro); } catch { /* none */ }
  let props = []; try { props = ideasRef ? listFollowUps({repo: primary, filters: {newIdea: true}, opts: ro}) : []; } catch { /* none */ }
  for (const x of props) {
    const [kind, ...rest] = String(x.origin ?? '').split(' '); if (!['idea', 'change'].includes(kind)) continue;
    let t; try { t = resolveTarget(primary, kind, rest.join(' '), ro, {changes, ideas: ideasRef}); } catch { continue; }
    const closed = kind === 'change' ? ['archived', 'withdrawn'].includes(t.state) : t.closing === true;
    if (closed) items.push({kind: 'proposed idea', what: `proposed idea ${x.for.replace(/^new idea: /, '')} (follow-up ${x.id})`, why: `its origin ${x.origin} has closed and nothing took it up`, recommendation: 'drop it, or keep it for a new idea', command: `osgk follow-up drop ${x.id} --owner "<words>"`});
  }
  // 5. closed sessions whose process still runs (the adapter finds them): listed, never signalled
  items.push(...archivedRunning(procRoot, env));
  return {schema: SCHEMA, for: name, defaultBranch: inv.defaultBranch, items, note: 'read-only: nothing was changed; each item is removed only on your answer naming it'};
}
// The list is the kit's question for each branch and session it names (owner-stops-by-turn, decision 1): the ask is noted for the
// session that relays the list, so that one owner answer to it lets each command pass. Called by the commands that print the list to
// the owner, never by the library functions above.
export function recordCleanupAsks(items, reference, env = process.env) {
  for (const x of items) {
    if (x.kind === 'branch' && x.command && x.branch) askedOwner(reference, `release-${x.branch}`, env);
    else if (x.kind === 'session' && x.session) askedOwner(reference, `close-${x.session}`, env);
  }
}
export function renderCleanupList(r) {
  if (!r.items.length) return `cleanup list${r.for ? ` (for change ${r.for})` : ''}: nothing left over. ${r.note}`;
  return [`cleanup list${r.for ? ` (for change ${r.for})` : ''}: ${r.items.length} item${r.items.length > 1 ? 's' : ''}. ${r.note}`,
    ...r.items.map((x, i) => `${i + 1}. ${x.kind} · ${x.what}\n   why: ${x.why}\n   recommendation: ${x.recommendation}${x.command ? `\n   applies a yes: ${x.command}` : ''}`)].join('\n');
}
