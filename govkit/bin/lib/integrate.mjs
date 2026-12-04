// Completion's integration: build the merge apart in a scratch worktree, move the default branch to it, publish as the
// policy says, and clean up. Git runs with argument arrays, never a shell. Every function leaves no scratch worktree behind.
import {spawnSync} from 'node:child_process';
import {mkdtempSync, rmSync, realpathSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {git, GitError, defaultResolution} from './git-store.mjs';
import {parseReadableYaml} from './yaml.mjs';
import {CHANGE_PREFIX} from './paths.mjs';

const POLICIES = ['manual', 'balanced', 'always'];
const firstLine = e => String(e?.stderr || e?.message || e || '').trim().split('\n')[0];
const sha = (repo, ref) => git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
const isAncestor = (repo, a, b) => git(repo, ['merge-base', '--is-ancestor', a, b], {soft: true}) !== null;

// ---- the publication policy
export function policyOf(agentsText) {
  if (!agentsText) return 'manual';
  const lines = String(agentsText).split('\n'), i = lines.findIndex(l => /^## Repository publication policy\s*$/.test(l));
  if (i < 0) return 'manual';
  for (const l of lines.slice(i + 1)) {
    if (/^#{1,6} /.test(l)) break;
    const m = /^Policy:\s*(\S+)\s*$/.exec(l.trim());
    if (/^Policy:/.test(l.trim())) return m && POLICIES.includes(m[1]) ? m[1] : 'manual';
  }
  return 'manual';
}

// ---- the project's check: govkit.yaml at a ref (a commit, branch or tree id), read with git
export function projectCheck(repo, ref) {
  const text = git(repo, ['cat-file', 'blob', `${ref}:govkit.yaml`], {soft: true});
  if (text === null) return null;
  const bad = why => new Error(`govkit.yaml (at ${ref}) is malformed: ${why}`);
  let doc;
  try { doc = parseReadableYaml(text); } catch (e) { throw bad(e.message); }
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw bad('not a mapping');
  if (!('check' in doc)) return null;
  const c = doc.check;
  if (!c || typeof c !== 'object' || Array.isArray(c)) throw bad('check is not a mapping');
  if (!Array.isArray(c.command) || !c.command.length || !c.command.every(x => typeof x === 'string' && x)) throw bad('check.command is not a list of strings');
  const timeout = c.timeout === undefined ? 600 : c.timeout;
  if (!Number.isInteger(timeout) || timeout <= 0) throw bad('check.timeout is not a whole number of seconds');
  return {command: c.command, timeout};
}

// ---- the default branch's local name
function defaultBranch(repo) {
  let ref;
  try { ref = defaultResolution(repo).ref; } catch (e) { return {error: firstLine(e)}; }
  let name = ref.replace(/^refs\/heads\//, '');
  const remotes = (git(repo, ['remote'], {soft: true}) ?? '').split('\n').filter(Boolean);
  for (const r of remotes) {
    for (const p of [`refs/remotes/${r}/`, `${r}/`]) {
      if (name.startsWith(p) && git(repo, ['show-ref', '--verify', '--quiet', `refs/remotes/${r}/${name.slice(p.length)}`], {soft: true}) !== null) name = name.slice(p.length);
    }
  }
  if (git(repo, ['show-ref', '--verify', '--quiet', `refs/heads/${name}`], {soft: true}) === null) return {error: `the default branch ${ref} has no local branch ${name}`};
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
export function buildMerge({repo, plan, capability, message, change, runCheck = true, tmp}) {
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
    let delivered;
    try { delivered = change?.({dir, capability, plan})?.delivered ?? null; } catch (e) { return fail('change-failed', e?.message ?? String(e)); }
    git(dir, ['add', '-A']);
    let check = 'none';
    if (runCheck !== false) {
      const tree = git(dir, ['write-tree']).trim();
      let c;
      try { c = projectCheck(repo, tree); } catch (e) { return fail('check-failed', e.message); }
      if (c) {
        const [cmd, ...args] = c.command;
        const r = spawnSync(cmd, args, {cwd: dir, timeout: c.timeout * 1000, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe']});
        const out = tail(`${r.stdout ?? ''}${r.stderr ?? ''}`);
        if (r.error || r.status !== 0) {
          const why = r.error?.code === 'ETIMEDOUT' ? `timed out after ${c.timeout} s` : r.error ? r.error.message : r.signal ? `killed by ${r.signal}` : `exit ${r.status}`;
          return fail('check-failed', `${c.command.join(' ')}: ${why}${out ? `\n${out}` : ''}`);
        }
        check = 'passed';
      }
    }
    git(dir, ['commit', '--no-verify', '-F', '-'], {input: message});
    const merge = git(dir, ['rev-parse', 'HEAD']).trim(), tree = git(dir, ['rev-parse', 'HEAD^{tree}']).trim();
    const cleanup = removeWorktree(repo, dir, parent);
    return {ok: true, merge, base, tip, tree, delivered: {added: delivered?.added ?? [], changed: delivered?.changed ?? [], removed: delivered?.removed ?? []}, check, cleanup};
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
export function cleanup({repo, plan}) {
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
      if (dirty.length) r.kept.push({what: wt.path, why: `uncommitted or untracked: ${dirty.slice(0, 5).map(l => l.slice(3)).join(', ')}${dirty.length > 5 ? ', …' : ''}`});
      else if (git(repo, ['worktree', 'remove', '--force', wt.path], {soft: true}) === null) r.kept.push({what: wt.path, why: 'git worktree remove failed'});
      else { r.removed.push(wt.path); git(repo, ['worktree', 'prune'], {soft: true}); }
    }
    if (sha(repo, `refs/heads/${branch}`)) {
      try { git(repo, ['branch', '-d', branch]); r.removed.push(branch); } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
    }
  } catch (e) { r.kept.push({what: branch, why: firstLine(e)}); }
  return r;
}
