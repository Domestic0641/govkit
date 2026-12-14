// Completion's integration: build the merge apart in a scratch worktree, move the default branch to it, publish as the
// policy says, and clean up. Git runs with argument arrays, never a shell. Every function leaves no scratch worktree behind.
import {runProjectCheck} from './check-lock.mjs';
import {mkdtempSync, rmSync, realpathSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {git, GitError, defaultResolution, codeId, commitOf} from './git-store.mjs';
import {readConfig, parseConfig, CONFIG_FILE, POLICIES} from './config.mjs';
import {projectInputs, trustedSettings} from './verification-inputs.mjs';
import {CHANGE_PREFIX} from './paths.mjs';

const firstLine = e => String(e?.stderr || e?.message || e || '').trim().split('\n')[0];
const sha = commitOf;
const isAncestor = (repo, a, b) => git(repo, ['merge-base', '--is-ancestor', a, b], {soft: true}) !== null;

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

function worktrees(repo) {
  const out = git(repo, ['worktree', 'list', '--porcelain'], {soft: true}) ?? '';
  return out.split('\n\n').filter(Boolean).map(block => ({
    path: /^worktree (.+)$/m.exec(block)?.[1],
    branch: /^branch (.+)$/m.exec(block)?.[1] ?? null,
  })).filter(w => w.path);
}

function completionCommit(repo, base, plan) {
  const out = git(repo, ['log', '-F', `--grep=Govkit-Target: plan ${plan}`, '--format=%H%x00%B%x1e', base], {soft: true}) ?? '';
  for (const rec of out.split('\x1e')) {
    const [id, body = ''] = rec.replace(/^\n/, '').split('\x00');
    const lines = new Set(body.split('\n').map(l => l.trim()));
    if (id && ['Govkit-Action: completion', 'Govkit-Route: accepted', `Govkit-Target: plan ${plan}`].every(t => lines.has(t))) return id.trim();
  }
  return null;
}

function removeWorktree(repo, dir, parent) {
  let detail = 'removed';
  if (git(repo, ['worktree', 'remove', '--force', dir], {soft: true}) === null) detail = `git worktree remove failed for ${dir}`;
  try { rmSync(parent, {recursive: true, force: true}); } catch { /* left for the OS */ }
  git(repo, ['worktree', 'prune'], {soft: true});
  return detail;
}

const tail = (s, n = 20) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');

// ---- build the merge in a scratch worktree; the default branch does not move
// `change({dir, plan, base, tip})` edits the merged tree before the check; what it returns as `delivered` comes back untouched.
// `covered(expected, {code, base, settings})`: the recorded pass that full-candidate coverage validates for the actual merged
// code (`codeId`, without the plan's folder, before `change`) and the effective trusted settings at this merge boundary, or null.
// A covered merge does not run the project's check again. `say(line)` is told before the check starts. `reviewBase` is the
// plan-review commit the candidate inputs were recorded against.
// `check` is 'none' (not run), 'passed', 'covered', or the no-check line (`no check: <why>`, `no check named`); `code` and
// `base` name what the check passed on, and `inputs` is the project input record it covered.
export function buildMerge({repo, plan, message, change, runCheck = true, covered, say, tmp, reviewBase = null}) {
  const def = defaultBranch(repo);
  if (def.error) return {ok: false, code: 'no-default', detail: def.error};
  const base = sha(repo, `refs/heads/${def.name}`);
  const tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${plan}`);
  if (!tip) return {ok: false, code: 'no-branch', detail: `the branch ${CHANGE_PREFIX}${plan} does not exist`};
  if (isAncestor(repo, tip, base)) {
    const done = completionCommit(repo, base, plan);
    if (done) return {ok: true, already: true, merge: done};
  }
  const parent = realpathSync(mkdtempSync(join(tmp ?? tmpdir(), 'kit-merge-'))), dir = join(parent, 'tree');
  const fail = (code, detail) => { removeWorktree(repo, dir, parent); return {ok: false, code, detail}; };
  try {
    git(repo, ['worktree', 'add', '--detach', dir, base]);
    if (git(dir, ['merge', '--no-ff', '--no-commit', tip], {soft: true}) === null) {
      const paths = (git(dir, ['diff', '--name-only', '--diff-filter=U'], {soft: true}) ?? '').split('\n').filter(Boolean);
      git(dir, ['merge', '--abort'], {soft: true});
      return fail('merge-conflict', paths);
    }
    const code = codeId(repo, plan, git(dir, ['write-tree']).trim());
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
          const r = runProjectCheck(repo, c, dir, say), out = tail(r.out);
          if (!r.ok) return fail('check-failed', `${c.command.join(' ')}: ${r.why}${out ? `\n${out}` : ''}`);
          check = 'passed';
        }
      }
    }
    git(dir, ['commit', '--no-verify', '-F', '-'], {input: message});
    const merge = git(dir, ['rev-parse', 'HEAD']).trim(), tree = git(dir, ['rev-parse', 'HEAD^{tree}']).trim();
    const cleanup = removeWorktree(repo, dir, parent);
    return {ok: true, merge, base, tip, tree, delivered, check, code, inputs, cleanup};
  } catch (e) {
    return fail('git-failed', firstLine(e));
  }
}

// ---- read-only readiness: evaluate the pinned candidate merge without touching the project
// The merge is made in a temporary bare repository whose objects are the project's, through an alternates file, with its own refs,
// index and worktree. Nothing of the project's is written: no object, ref, index entry or worktree. `{ok}` or `{ok: false, code,
// detail}`, where a conflict names the paths.
export function previewMerge({repo, plan, tmp}) {
  const def = defaultBranch(repo);
  if (def.error) return {ok: false, code: 'no-default', detail: def.error};
  const base = sha(repo, `refs/heads/${def.name}`), tip = sha(repo, `refs/heads/${CHANGE_PREFIX}${plan}`);
  if (!base) return {ok: false, code: 'no-default', detail: `${def.name} has no commit`};
  if (!tip) return {ok: false, code: 'no-branch', detail: `the branch ${CHANGE_PREFIX}${plan} does not exist`};
  const common = git(repo, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim();
  const parent = realpathSync(mkdtempSync(join(tmp ?? tmpdir(), 'kit-preflight-')));
  const bare = join(parent, 'repo'), tree = join(parent, 'tree');
  const drop = () => { try { rmSync(parent, {recursive: true, force: true}); } catch { /* left for the OS */ } };
  try {
    git(parent, ['init', '-q', '--bare', bare]);
    writeFileSync(join(bare, 'objects', 'info', 'alternates'), `${join(common, 'objects')}\n`);
    git(parent, ['--git-dir', bare, 'fetch', '-q', '--no-tags', common, '+refs/heads/*:refs/heads/*']);
    git(parent, ['--git-dir', bare, 'worktree', 'add', '--detach', tree, base]);
    if (git(tree, ['merge', '--no-ff', '--no-commit', tip], {soft: true}) === null) {
      const paths = (git(tree, ['diff', '--name-only', '--diff-filter=U'], {soft: true}) ?? '').split('\n').filter(Boolean);
      drop();
      return {ok: false, code: 'merge-conflict', detail: paths};
    }
    drop();
    return {ok: true, base, tip};
  } catch (e) {
    drop();
    return {ok: false, code: 'git-failed', detail: firstLine(e)};
  }
}

// ---- move the default branch from base to merge
export function advance({repo, base, merge}) {
  const def = defaultBranch(repo);
  if (def.error) return {ok: false, code: 'no-default', detail: def.error};
  const ref = `refs/heads/${def.name}`, now = sha(repo, ref);
  if (now !== base) return {ok: false, code: 'default-moved', detail: `${def.name} is at ${now}, not ${base}`};
  const wt = worktrees(repo).find(w => w.branch === ref);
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
export function publish({repo, policy, branches = [], deleteRemote = []}) {
  const r = {pushed: [], failed: [], deleted: [], skipped: null};
  try {
    if (!POLICIES.includes(policy) || policy === 'manual') { r.skipped = 'the policy is manual'; return r; }
    if (git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) { r.skipped = 'there is no remote origin'; return r; }
    const remoteTip = b => (git(repo, ['ls-remote', 'origin', `refs/heads/${b}`], {soft: true}) ?? '').split(/\s/)[0] || null;
    for (const b of branches) {
      const local = sha(repo, `refs/heads/${b}`);
      if (!local) { r.failed.push({branch: b, why: 'no local branch'}); continue; }
      try { git(repo, ['push', 'origin', `refs/heads/${b}:refs/heads/${b}`]); } catch (e) { r.failed.push({branch: b, why: firstLine(e)}); continue; }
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
        if (!isAncestor(repo, t, pushedDefault)) { r.failed.push({branch: b, why: 'not deleted: not merged into the pushed default branch'}); continue; }
        try { git(repo, ['push', 'origin', '--delete', b]); r.deleted.push(b); } catch (e) { r.failed.push({branch: b, why: `delete failed: ${firstLine(e)}`}); }
      }
    }
  } catch (e) { r.failed.push({branch: null, why: firstLine(e)}); }
  return r;
}

// ---- remove the change's worktree and local branch
export function cleanup({repo, plan, force = false}) {
  const r = {removed: [], kept: []}, branch = `${CHANGE_PREFIX}${plan}`;
  try {
    const wt = worktrees(repo).find(w => w.branch === `refs/heads/${branch}`);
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
      else { r.removed.push(wt.path); git(repo, ['worktree', 'prune'], {soft: true}); }
    }
    if (sha(repo, `refs/heads/${branch}`)) {
      try { git(repo, ['branch', force ? '-D' : '-d', branch]); r.removed.push(branch); } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
    }
  } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
  return r;
}
