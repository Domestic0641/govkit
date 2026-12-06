// `govkit release <patch|minor|major>`: cuts a release of the kit, a tag govkit-v<major>.<minor>.<patch> on the default branch,
// after the kit's own check has passed, and pushes that tag to the remote named origin and to no other. Run in the kit's repository only.
import {spawnSync} from 'node:child_process';
import {git} from './git-store.mjs';
import {Refusal, refuse} from './refusal.mjs';
import {defaultBranch, projectCheck} from './integrate.mjs';
import {MANIFEST, TAG_RE, sortTags, parseManifest} from './install.mjs';
import {existsSync} from 'node:fs';
import {join} from 'node:path';

const KINDS = ['patch', 'minor', 'major'];
const stop = (code, text) => refuse(code, 'stop', text, 'No release was made.');
const tail = (s, n = 20) => String(s ?? '').replace(/\s+$/, '').split('\n').slice(-n).join('\n');

// The next tag after the highest govkit-v tag; the first is govkit-v0.1.0 whatever the kind.
export function nextTag(tags, kind) {
  const sorted = sortTags(tags);
  if (!sorted.length) return 'govkit-v0.1.0';
  const [, a, b, c] = TAG_RE.exec(sorted.at(-1)).map(Number);
  return kind === 'major' ? `govkit-v${a + 1}.0.0` : kind === 'minor' ? `govkit-v${a}.${b + 1}.0` : `govkit-v${a}.${b}.${c + 1}`;
}

// The default branch a release is cut on: what origin's HEAD names when it is set, else `main` or `master` when the repository has one,
// else the branch of the primary checkout. (The primary checkout's own branch cannot tell a checkout off the default branch.)
function releaseBranch(repo) {
  const head = git(repo, ['symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD'], {soft: true})?.trim();
  if (head) return defaultBranch(repo);
  for (const n of ['main', 'master']) if (git(repo, ['show-ref', '--verify', '--quiet', `refs/heads/${n}`], {soft: true}) !== null) return {name: n};
  return defaultBranch(repo);
}
export function release({repo, kind, say = () => {}}) {
  if (!KINDS.includes(kind)) throw stop('bad-kind', `a release is cut as patch, minor or major (govkit release minor); "${kind}" is none of them.`);
  if (!repo || !existsSync(join(repo, 'govkit', MANIFEST)) || existsSync(join(repo, 'govkit', 'install.json'))) throw stop('not-the-kit', 'release is run in the kit\'s own repository, where govkit/install-manifest.txt is; this folder is not it. A project updates with `bin/govkit update`.');
  const def = releaseBranch(repo);
  if (def.error) throw stop('no-default', `the default branch cannot be found (${def.error}). Run the release on it.`);
  const now = git(repo, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim();
  if (now !== def.name) throw stop('not-the-default-branch', `this checkout is on ${now ?? 'no branch (a detached HEAD)'}, and a release is cut on the default branch ${def.name}. Check out ${def.name} in its own checkout and run the release there.`);
  const dirty = (git(repo, ['status', '--porcelain'], {soft: true}) ?? '').split('\n').filter(l => l && !/^\?\? "?\.govkit\//.test(l));
  if (dirty.length) throw stop('uncommitted', `the checkout has uncommitted changes (${dirty.slice(0, 5).map(l => l.slice(3)).join(', ')}${dirty.length > 5 ? ', …' : ''}). Commit or remove them first: a release is what is committed.`);
  const commit = git(repo, ['rev-parse', 'HEAD']).trim();

  let c;
  try { c = projectCheck(repo, commit); } catch (e) { throw stop('check-failed', e.message); }
  if (c) {
    say(`running the project's check before the release: up to ${c.timeout} s`);
    const [cmd, ...args] = c.command;
    const r = spawnSync(cmd, args, {cwd: repo, timeout: c.timeout * 1000, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe']});
    if (r.error || r.status !== 0) {
      const why = r.error?.code === 'ETIMEDOUT' ? `timed out after ${c.timeout} s` : r.error ? r.error.message : r.signal ? `killed by ${r.signal}` : `exit ${r.status}`;
      const out = tail(`${r.stdout ?? ''}${r.stderr ?? ''}`);
      throw stop('check-failed', `the project's check failed (${c.command.join(' ')}: ${why}), so no release is cut. Fix it and run the release again.${out ? `\n${out}\n` : ''}`);
    }
  } else say('the project has no check in govkit.yaml; none was run');

  let manifest;
  try { manifest = parseManifest(git(repo, ['show', `${commit}:govkit/${MANIFEST}`])); } catch { throw stop('no-manifest', `govkit/${MANIFEST} is not committed on ${def.name}.`); }
  const missing = manifest.filter(p => git(repo, ['cat-file', '-e', `${commit}:govkit/${p}`], {soft: true}) === null);
  if (missing.length) throw stop('manifest-broken', `govkit/${MANIFEST} lists paths that ${def.name} does not hold: ${missing.map(p => `govkit/${p}`).join(', ')}. Add them, or take them out of the list, and commit.`);

  const tags = (git(repo, ['tag', '-l', 'govkit-v*'], {soft: true}) ?? '').split('\n').filter(Boolean), tag = nextTag(tags, kind);
  git(repo, ['tag', '-a', tag, '-m', `govkit ${tag.slice('govkit-v'.length)}`, commit]);
  const out = [`Cut ${tag} at ${commit.slice(0, 9)} on ${def.name}.`];
  if (git(repo, ['remote', 'get-url', 'origin'], {soft: true}) === null) out.push('There is no remote named origin, so the tag stays local. Push it yourself when there is one: git push <remote> ' + tag);
  else {
    const p = spawnSync('git', ['-C', repo, 'push', 'origin', `refs/tags/${tag}`], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0'}});
    if (p.status === 0) out.push(`Pushed ${tag} to origin.`);
    else out.push(`The tag is made here but could not be pushed to origin (${String(p.stderr).trim().split('\n')[0]}). Push it when origin is reachable: git push origin ${tag}`);
  }
  out.push(`Install it in a project from here: bin/govkit install <project folder> --version ${tag}`);
  return {tag, output: out.join('\n') + '\n'};
}
export {Refusal};
