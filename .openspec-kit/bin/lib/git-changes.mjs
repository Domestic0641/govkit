// The helpers git-changes and review-baseline (C5 design D7). Read-only: Git reads only, nothing written. Node built-ins only.
import {git, revParse, readAt} from './git-store.mjs';
import {parseRecord, get, numberOf, body, sectionLines} from './records.mjs';

// git-changes: `git status --porcelain=v1 --untracked-files=all` in the worktree, as {path, status[, from]} pairs.
export function gitChanges(wt) {
  const out = git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all']), parts = out.split('\0'), r = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]; if (!p) continue;
    const status = p.slice(0, 2), path = p.slice(3);
    if (/[RC]/.test(status)) { r.push({path, status, from: parts[++i]}); continue; }
    r.push({path, status});
  }
  return r;
}
export const renderChanges = cs => cs.length ? [`changed and untracked paths (${cs.length}):`, ...cs.map(c => `${c.status} ${c.from ? `${c.from} -> ` : ''}${c.path}`)].join('\n') : 'changed and untracked paths: none (the worktree is clean)';

// The commits of change/<name> carrying the route trailers, oldest first: {commit, from, route}. Only this change's own:
// the branch's history also holds other changes' route commits merged in from main, which carry their own Osgk-Target.
export function routeCommits(repo, name) {
  const out = git(repo, ['log', '--reverse', '--format=%H%x00%B%x01', `refs/heads/change/${name}`], {soft: true}) ?? '';
  return out.split('\x01').map(c => c.trim()).filter(Boolean).map(c => { const [commit, msg = ''] = c.split('\0');
    return {commit, from: (/^Osgk-From: (.+)$/m.exec(msg) ?? [])[1] ?? null, route: (/^Osgk-Route: (.+)$/m.exec(msg) ?? [])[1] ?? null, target: (/^Osgk-Target: (.+)$/m.exec(msg) ?? [])[1]?.trim() ?? null}; })
    .filter(c => c.from && c.target === `change/${name}`).map(({commit, from, route}) => ({commit, from, route}));
}
const reviewedOf = e => (/^reviewed commit:\s*([0-9a-f]{7,40})\b/mi.exec(sectionLines(body(e), 'Coverage and rigor').join('\n')) ?? [])[1] ?? null;
const RECORDS = name => p => p === `openspec/changes/${name}/ledger.md` || p.startsWith(`openspec/changes/${name}/units/`);

// review-baseline: the baseline (the last review.delivery entry's delivery commit for a correction; otherwise the plan commit
// the earliest `plan passed` reviewed), the delivery commit (the last `tasks done` commit), the paths changed between them,
// and recordsOnly (whether the tip differs from the delivery commit only in the change ledger and units/).
export function reviewBaseline(repo, name) {
  const tip = revParse(repo, `refs/heads/change/${name}`);
  if (!tip) throw new Error(`no-change (stop): there is no branch change/${name}`);
  const rc = routeCommits(repo, name), entries = parseRecord(readAt(repo, tip, `openspec/changes/${name}/ledger.md`) ?? '').entries;
  const delivery = rc.filter(c => c.from === 'change.execute' && c.route === 'tasks done').at(-1)?.commit ?? null;
  const lastReview = entries.filter(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.delivery').at(-1);
  let baseline, kind, from;
  if (lastReview && reviewedOf(lastReview)) { baseline = revParse(repo, reviewedOf(lastReview)); kind = 'correction'; from = `the delivery commit review.delivery entry ${numberOf(lastReview)} reviewed`; }
  else {
    const first = rc.find(c => c.from === 'review.planning' && c.route === 'plan passed');
    if (!first) throw new Error(`no-plan-passed (stop): change/${name} has no plan passed commit, so it has no review baseline`);
    const e = parseRecord(readAt(repo, first.commit, `openspec/changes/${name}/ledger.md`) ?? '').entries.filter(x => get(x, 'kind') === 'review' && get(x, 'action') === 'review.planning' && /plan passed/.test(get(x, 'route') ?? '')).at(-1);
    baseline = e && reviewedOf(e) ? revParse(repo, reviewedOf(e)) : null;
    if (!baseline) throw new Error(`baseline-unreadable (stop): the review entry of the plan passed commit ${first.commit.slice(0, 9)} names no readable reviewed commit`);
    kind = 'first delivery'; from = `the plan commit the earliest plan passed (${first.commit.slice(0, 9)}, entry ${numberOf(e)}) reviewed`;
  }
  const names = (a, b) => (git(repo, ['diff', '--name-only', '-z', a, b]) ?? '').split('\0').filter(Boolean);
  const paths = delivery ? names(baseline, delivery) : [];
  const recordsOnly = delivery ? names(delivery, tip).every(RECORDS(name)) : null;
  return {change: name, kind, baseline, baselineFrom: from, delivery, tip, paths, recordsOnly};
}
export function renderBaseline(r) {
  return [`review baseline (${r.kind}): ${r.baseline} · ${r.baselineFrom}`,
    `delivery commit: ${r.delivery ?? 'none (no tasks done commit)'}`, `branch tip: ${r.tip}`,
    `records only since the delivery commit: ${r.recordsOnly === null ? 'not applicable' : r.recordsOnly ? 'yes' : 'no'}`,
    `paths changed from the baseline to the delivery commit (${r.paths.length}):`, ...r.paths.map(p => `- ${p}`)].join('\n');
}
