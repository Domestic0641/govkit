// Completion's integration: build the merge apart in a scratch worktree, move the default branch to it, publish as the
// policy says, and clean up. Git runs with argument arrays, never a shell. Every function leaves no scratch worktree behind.
import {runProjectCheck, formatProjectCheckFailure} from './check-lock.mjs';
import {mkdtempSync, rmSync, rmdirSync, realpathSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {git, defaultResolution, codeId, commitOf, worktreesOf, isAncestor, readAt} from './git-store.mjs';
import {readConfig, parseConfig, CONFIG_FILE, POLICIES} from './config.mjs';
import {projectInputs, trustedSettings} from './verification-inputs.mjs';
import {CHANGE_PREFIX, RECORDS_BRANCH} from './paths.mjs';
import {RECORDS_PRIVATE} from './store.mjs';
import {featureSets} from './test-times.mjs';
import {completionOfTip} from './inputs.mjs';
import {MANUAL} from './complete-core.mjs';

export const firstLine = e => String(e?.stderr || e?.message || e || '').trim().split('\n')[0];
const sha = commitOf;

// ---- the publication policy and the project's check: govkit.yaml at a ref (config.mjs). Both throw ConfigError when it is
// malformed.
export const policyOf = (repo, ref) => readConfig(repo, ref).publication;
export const projectCheck = (repo, ref) => readConfig(repo, ref).check;
// What is said when the settings name no check command: the reason when check.none gives one, else that none is named.
export const noCheckLine = cfg => cfg.noCheck ? `no check: ${cfg.noCheck}` : 'no check named';

// ---- the default branch's local name
export function defaultBranch(repo) {
  let ref;
  try { ref = defaultResolution(repo).ref; } catch (e) { return {error: firstLine(e)}; }
  let name = ref.replace(/^refs\/heads\//, '');
  const remotes = (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const r of remotes) {
    for (const p of [`refs/remotes/${r}/`, `${r}/`]) {
      if (name.startsWith(p) && commitOf(repo, `refs/remotes/${r}/${name.slice(p.length)}`) !== null) name = name.slice(p.length);
    }
  }
  if (commitOf(repo, `refs/heads/${name}`) === null) return {error: `the default branch ${ref} has no local branch ${name}`};
  return {name};
}

// Removes this worktree alone: a prune would also drop every other worktree whose folder is away for now. When Git refuses because the
// folder is damaged, a second remove, once the folder is gone, clears its entry.
export function removeWorktree(repo, dir, parent) {
  const remove = () => git(repo, ['worktree', 'remove', '--force', dir], {soft: true}) !== null, first = remove();
  try { rmSync(parent, {recursive: true, force: true}); } catch { /* left for the OS */ }
  return first || remove() ? 'removed' : `git worktree remove failed for ${dir}`;
}

// ---- build the merge in a scratch worktree; the default branch does not move
// `change({dir, plan, base, tip})` edits the merged tree before the check; what it returns as `delivered` comes back untouched.
// `covered(expected, {code, base, settings})`: the recorded pass that full-candidate coverage validates for the actual merged
// code (`codeId`, without the plan's folder, before `change`) and the effective trusted settings at this merge boundary, or null.
// A covered merge does not run the project's check again. `say(line)` is told before the check starts. `reviewBase` is the
// plan-review commit the candidate inputs were recorded against.
// `check` is 'none' (not run), 'passed', 'covered', or the no-check line (`no check: <why>`, `no check named`); `code` and
// `base` name what the check passed on, and `inputs` is the project input record it covered.
export function buildMerge({repo, plan, message, change, runCheck = true, covered, say, tmp, reviewBase = null, clock, spawn}) {
  const def = defaultBranch(repo);
  if (def.error) return {ok: false, code: 'no-default', detail: def.error};
  const base = sha(repo, `refs/heads/${def.name}`);
  const tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${plan}`);
  if (!tip) return {ok: false, code: 'no-branch', detail: `the branch ${CHANGE_PREFIX}${plan} does not exist`};
  const done = completionOfTip(repo, base, plan, tip);
  if (done) return {ok: true, already: true, merge: done};
  const parent = realpathSync(mkdtempSync(join(tmp ?? tmpdir(), 'kit-merge-'))), dir = join(parent, 'tree');
  const fail = (code, detail) => { removeWorktree(repo, dir, parent); return {ok: false, code, detail}; };
  try {
    git(repo, ['worktree', 'add', '--detach', dir, base]);
    if (git(dir, ['merge', '--squash', tip], {soft: true}) === null) {
      const paths = (git(dir, ['diff', '--name-only', '--diff-filter=U'], {soft: true}) ?? '').split('\n').filter(Boolean);
      git(dir, ['reset', '--merge'], {soft: true});
      return fail('merge-conflict', paths);
    }
    const code = codeId(repo, plan, git(dir, ['write-tree']).trim());
    // The change's own code, read before requirements and records are written: it decides which feature sets run.
    const merged = git(dir, ['diff', '--cached', '--name-only', '--no-renames', '-z', base]).split('\0').filter(f => f && !f.startsWith(`plans/${plan}/`));
    let delivered;
    try { delivered = change?.({dir, plan, base, tip})?.delivered ?? null; } catch (e) { return fail(e?.govkitCode ?? 'change-failed', e?.message ?? String(e)); }
    git(dir, ['add', '-A']);
    let check = 'none', inputs = null;
    if (runCheck !== false) {
      // The project's check settings are the trusted default branch's, never the candidate's own copy.
      const trusted = trustedSettings(repo);
      let c, cfg;
      try { cfg = parseConfig(trusted.text, `${CONFIG_FILE} (at ${trusted.ref})`); c = cfg.check; } catch (e) { return fail('check-failed', e.message); }
      inputs = projectInputs(repo, {name: plan, base: reviewBase, snapshot: code, settings: trusted.text});
      if (!c) check = noCheckLine(cfg);
      else {
        const pass = covered?.(inputs, {code, base, settings: trusted.text});
        if (pass) check = 'covered';
        else {
          say?.(`running the project's check: up to ${c.timeout} s expected, stopped at ${c.ceiling} s`);
          const r = runProjectCheck(repo, c, dir, say, {sets: c.feature ? featureSets(merged, c.feature.sets).run : [], clock, spawn});
          if (!r.ok) return fail('check-failed', `${r.command}: ${r.why}\n${formatProjectCheckFailure(r, dir)}`);
          check = 'passed';
        }
      }
    }
    git(dir, ['commit', '--no-verify', '-F', '-'], {input: `${message.trimEnd()}\nGovkit-Tip: ${tip}\n`});
    const merge = git(dir, ['rev-parse', 'HEAD']).trim(), tree = git(dir, ['rev-parse', 'HEAD^{tree}']).trim();
    const cleanup = removeWorktree(repo, dir, parent);
    return {ok: true, merge, base, tip, tree, delivered, check, code, inputs, cleanup};
  } catch (e) {
    return fail('git-failed', firstLine(e));
  }
}

// ---- move the default branch from base to merge
export function advance({repo, base, merge}) {
  const def = defaultBranch(repo);
  if (def.error) return {ok: false, code: 'no-default', detail: def.error};
  const ref = `refs/heads/${def.name}`, now = sha(repo, ref);
  if (now !== base) return {ok: false, code: 'default-moved', detail: `${def.name} is at ${now}, not ${base}`};
  const wt = worktreesOf(repo).find(w => w.branch === def.name);
  if (wt) {
    const dirty = git(wt.path, ['status', '--porcelain', '--untracked-files=no'], {soft: true});
    if (dirty === null || dirty.trim()) return {ok: false, code: 'primary-dirty', detail: dirty === null ? `cannot read the status of ${wt.path}` : `${wt.path} has changes:\n${dirty.trimEnd()}`};
    try { git(wt.path, ['merge', '--ff-only', merge]); } catch (e) {
      if (sha(repo, ref) !== base) return {ok: false, code: 'default-moved', detail: firstLine(e)};
      return {ok: false, code: 'primary-dirty', detail: e.stderr || firstLine(e)};
    }
    return {ok: true, how: 'fast-forward'};
  }
  try { git(repo, ['update-ref', ref, merge, base]); } catch (e) { return {ok: false, code: 'default-moved', detail: firstLine(e)}; }
  return {ok: true, how: 'ref'};
}

// ---- publish under the policy
const pushUrls = (repo, remote) => (git(repo, ['remote', 'get-url', '--push', '--all', remote], {soft: true}) ?? '').split('\n').map(l => l.trim()).filter(Boolean);
// An address as host and path in lower case, so that spellings of one repository compare equal (a host may ignore case, and a false match only holds a push back).
const normAddr = (repo, raw) => addrOf(repo, raw).toLowerCase();
const bareAddr = s => s.replace(/\/+$/, '').replace(/\.git$/, '').replace(/\/+$/, '');
// A path goes to the system as written, as Git does: Node's own resolving would drop `..` before following links. Git also finds `x.git` when asked for `x`.
const realAddr = path => { for (const p of [path, `${path}.git`]) try { return bareAddr(realpathSync.native(p)); } catch { /* not there */ } return bareAddr(resolve(path)); };
const addrOf = (repo, raw) => {
  const s = String(raw ?? '').trim().replace(/\/+$/, '');
  if (!s) return '';
  const scp = /^(?:[^@/:]+@)?([^:/]+):(.+)$/.exec(s);
  if (scp && !s.includes('://')) return bareAddr(`${scp[1]}/${scp[2].replace(/^\/+/, '')}`);
  const file = /^file:\/\/[^/]*(\/.*)$/i.exec(s);
  try { if (file) return realAddr(decodeURIComponent(file[1])); const u = new URL(s); return bareAddr(`${u.hostname}/${u.pathname.replace(/^\/+/, '')}`); } catch { return realAddr(s.startsWith('/') ? s : `${repo}/${s}`); }
};
// Why records may not go to this remote, or null.
const recordsRefusal = (repo, remote, urls) => {
  if (!urls.length) return `there is no remote ${remote}`;
  if (urls.length > 1) return `remote ${remote} has ${urls.length} push addresses; records were not pushed`;
  const orig = [...pushUrls(repo, 'origin'), ...(git(repo, ['remote', 'get-url', '--all', 'origin'], {soft: true}) ?? '').split('\n').filter(Boolean)].map(u => normAddr(repo, u));
  return orig.includes(normAddr(repo, urls[0])) ? `remote ${remote} has the same address as origin; records were not pushed` : null;
};
export function publish({repo, policy, branches = [], deleteRemote = [], remote = 'origin'}) {
  const r = {pushed: [], failed: [], deleted: [], skipped: null};
  try {
    const urls = pushUrls(repo, remote);
    // Before the policy, so that `manual` never suggests a push that would be refused.
    r.skipped = remote !== 'origin' && branches.includes(RECORDS_BRANCH) ? recordsRefusal(repo, remote, urls) : null;
    if (r.skipped) return r;
    if (!POLICIES.includes(policy) || policy === 'manual') { r.skipped = MANUAL; return r; }
    if (!urls.length) { r.skipped = `there is no remote ${remote}`; return r; }
    const remoteTip = b => (git(repo, ['ls-remote', remote, `refs/heads/${b}`], {soft: true}) ?? '').split(/\s/)[0] || null;
    for (const b of branches) {
      const local = sha(repo, `refs/heads/${b}`);
      if (!local) { r.failed.push({branch: b, why: 'no local branch'}); continue; }
      if (remote === 'origin' && b === RECORDS_BRANCH && readAt(repo, local, RECORDS_PRIVATE) !== null) { r.failed.push({branch: b, why: `refused: ${RECORDS_PRIVATE} is on ${RECORDS_BRANCH}; never pushed to origin`}); continue; }
      try { git(repo, ['push', remote, `refs/heads/${b}:refs/heads/${b}`]); } catch (e) { r.failed.push({branch: b, why: firstLine(e)}); continue; }
      const now = remoteTip(b);
      if (now === local) r.pushed.push(b); else r.failed.push({branch: b, why: `the remote reads ${now ?? 'nothing'} after the push`});
    }
    if (deleteRemote.length) {
      const def = defaultBranch(repo), name = def.name ?? branches[0];
      const pushedDefault = name && r.pushed.includes(name) ? remoteTip(name) : null;
      for (const b of deleteRemote) {
        const t = remoteTip(b);
        if (!t) continue;
        if (!pushedDefault) { r.failed.push({branch: b, why: 'not deleted: the default branch was not pushed'}); continue; }
        const merged = isAncestor(repo, t, pushedDefault) || (b.startsWith(CHANGE_PREFIX) && Boolean(completionOfTip(repo, pushedDefault, b.slice(CHANGE_PREFIX.length), t)));
        if (!merged) { r.failed.push({branch: b, why: 'not deleted: not merged into the pushed default branch'}); continue; }
        try { git(repo, ['push', remote, '--delete', b]); r.deleted.push(b); } catch (e) { r.failed.push({branch: b, why: `delete failed: ${firstLine(e)}`}); }
      }
    }
  } catch (e) { r.failed.push({branch: null, why: firstLine(e)}); }
  return r;
}

// ---- remove the change's worktree and local branch
export function cleanup({repo, plan, force = false}) {
  const r = {removed: [], kept: []}, branch = `${CHANGE_PREFIX}${plan}`;
  try {
    const wt = worktreesOf(repo).find(w => w.branch === branch);
    if (wt) {
      const status = git(wt.path, ['status', '--porcelain', '--untracked-files=all', '--ignored'], {soft: true});
      const own = [`.govkit/drafts/plan-${plan}/`, '.govkit/hand/'];
      const dirty = status === null ? ['(status unreadable)'] : status.split('\n').filter(Boolean).filter(l => {
        const path = l.slice(3).replace(/^"|"$/g, '');
        if (l.startsWith('?? ')) return !own.some(p => path.startsWith(p));
        if (l.startsWith('!! ')) return !path.startsWith('.govkit/');
        return true;
      });
      if (dirty.length && !force) r.kept.push({what: wt.path, why: `uncommitted or untracked: ${dirty.slice(0, 5).map(l => l.slice(3)).join(', ')}${dirty.length > 5 ? ', …' : ''}`});
      else if (git(repo, ['worktree', 'remove', '--force', wt.path], {soft: true}) === null) r.kept.push({what: wt.path, why: 'git worktree remove failed'});
      else { r.removed.push(wt.path); git(repo, ['worktree', 'prune'], {soft: true}); try { rmdirSync(wt.path); } catch { /* gone, or not empty: left as it is */ } }
    }
    const tip = sha(repo, `refs/heads/${branch}`);
    if (tip) {
      const def = defaultBranch(repo), defTip = def.name ? sha(repo, `refs/heads/${def.name}`) : null;
      const completed = defTip ? Boolean(completionOfTip(repo, defTip, plan, tip)) : false;
      try { git(repo, ['branch', (force || completed) ? '-D' : '-d', branch]); r.removed.push(branch); } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
    }
  } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
  return r;
}
