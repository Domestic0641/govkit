// Install the kit in a project, update it to a later release, and say which version a project holds.
//   install({project, version, cwd})       run from the kit's repository: copies a release into <project>/govkit/
//   update({project, version, from})       run from the project: finds the release, then the release's own code applies it
//   applyUpdate({project, release})        the release's code: every check and read first, then the writes
//   versionOf({project})                   the installed version, its source and the kit files that differ
// A release is a tag `govkit-v<major>.<minor>.<patch>` of the kit's repository; it holds the paths of govkit/install-manifest.txt.
// An install commits nothing. An update commits what it wrote on the default branch (and pushes it only as the publication policy says), then
// merges the default branch into each open change, skipping the busy ones. The project's govkit.yaml, capabilities/, records branch and the text
// of AGENTS.md outside the kit's two markers are never changed once they exist.
import {readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync, statSync, readdirSync, lstatSync, realpathSync, chmodSync, rmdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {git, isAncestor, listAt} from './git-store.mjs';
import {COVERS_FORM, namedFiles, missingFile} from './covers-core.mjs';
import {splitResearch} from './store.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {defaultBranch, publish, firstLine} from './integrate.mjs';
import {readConfig, parseConfig} from './config.mjs';
import {BLOCK_NOTICE} from './render.mjs';
import {endedOn, worktreeOf, primaryTop} from './inputs.mjs';
import {draftsDir, CHANGE_PREFIX} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {runningFolders} from './launch.mjs';
import {hostFile} from './models-core.mjs';

import {MANIFEST, RECORD, LAUNCHER, SETTINGS, IGNORE, TAG_RE, BEGIN, END, HEAD, DEFAULT_SETTINGS, LAUNCHER_TEXT, compareTags, sortTags, parseManifest, locateBlock, withBlock, blockOf} from './install-core.mjs';
export {MANIFEST, RECORD, LAUNCHER, TAG_RE, sortTags, parseManifest} from './install-core.mjs';
const sha256 = data => createHash('sha256').update(data).digest('hex');
const stop = (code, text, tail = NOTHING_WRITTEN) => refuse(code, 'stop', text, tail);

// The block's text for the given rendered static rules: the visible notice first (once, whether or not the release's rules carry it), then the head.
const blockText = rules => {
  const body = String(rules).trim();
  return `${BEGIN}\n${BLOCK_NOTICE}\n\n${HEAD}\n\n${body.startsWith(BLOCK_NOTICE) ? body.slice(BLOCK_NOTICE.length).trim() : body}\n${END}\n`;
};

// ---- a release, unpacked
export const isKitSource = top => existsSync(join(top, 'govkit', MANIFEST)) && !existsSync(join(top, RECORD));
export const topOf = folder => git(folder, ['rev-parse', '--show-toplevel'], {soft: true})?.trim() || null;
export const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };

// The files of a release as {path (from the project's top), buf, mode}, read in full from an unpacked govkit/ folder.
function readRelease(dir, tag) {
  const mf = join(dir, MANIFEST);
  if (!existsSync(mf)) throw stop('release-broken', `the release ${tag} has no govkit/${MANIFEST}, so it cannot be installed.`, NOTHING_WRITTEN);
  const files = [];
  const walk = rel => {
    const full = join(dir, rel), st = lstatSync(full);
    if (st.isDirectory()) { for (const n of readdirSync(full).sort()) walk(`${rel}/${n}`); }
    else if (st.isFile()) files.push({path: `govkit/${rel}`, buf: readFileSync(full), mode: st.mode & 0o111 ? 0o755 : 0o644});
  };
  for (const p of parseManifest(readFileSync(mf, 'utf8'))) {
    if (!existsSync(join(dir, p))) throw stop('release-broken', `the release ${tag} lists govkit/${p} in govkit/${MANIFEST} but does not hold it.`);
    walk(p);
  }
  return files;
}
// The rules the release renders, from the release's own code.
function renderRules(dir, tag) {
  const r = spawnSync(process.execPath, [join(dir, 'bin', 'render.mjs'), '--static'], {encoding: 'utf8', maxBuffer: 1 << 26});
  if (r.status !== 0 || !r.stdout.trim()) throw stop('release-broken', `the release ${tag} could not render its rules (${firstLine(r.stderr) || `exit ${r.status}`}).`);
  return r.stdout;
}
// Finds a release of a kit repository (a folder or an address) and unpacks what it holds into `tmp`, whole, outside any project. Nothing of the
// kit's history or tags reaches a project: a bare clone in `tmp` is read, then removed with it.
function fetchRelease(source, version, tmp) {
  const bare = join(tmp, 'kit.git');
  const c = spawnSync('git', ['clone', '--quiet', '--bare', source, bare], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0'}});
  if (c.status !== 0) throw stop('kit-unreadable', `the kit's repository ${source} could not be read (${firstLine(c.stderr) || `exit ${c.status}`}). Check the address, or give the right one with --from <repository> (a folder or an address).`);
  const tags = sortTags((git(bare, ['tag', '-l', 'govkit-v*'], {soft: true}) ?? '').split('\n').filter(Boolean));
  if (!tags.length) throw stop('no-release', `the kit's repository ${source} has no release (no tag govkit-v<major>.<minor>.<patch>). Cut one there with \`bin/govkit release minor\`, then run this again.`);
  if (version !== undefined && !TAG_RE.test(version)) throw stop('bad-version', `"${version}" is not a release name. A release is named like govkit-v0.1.0; the kit's repository has ${tags.join(', ')}.`);
  if (version !== undefined && !tags.includes(version)) throw stop('no-such-release', `the kit's repository has no release ${version}; it has ${tags.join(', ')}.`);
  const tag = version ?? tags.at(-1), commit = git(bare, ['rev-parse', `${tag}^{commit}`]).trim();
  let list;
  try { list = parseManifest(git(bare, ['show', `${commit}:govkit/${MANIFEST}`])); } catch { throw stop('release-broken', `the release ${tag} has no govkit/${MANIFEST}, so it cannot be installed. Install an earlier or later release (--version <tag>).`); }
  for (const p of list) if (git(bare, ['cat-file', '-e', `${commit}:govkit/${p}`], {soft: true}) === null) throw stop('release-broken', `the release ${tag} lists govkit/${p} but does not hold it.`);
  const out = join(tmp, 'release');
  mkdirSync(out);
  const tar = spawnSync('git', ['-C', bare, 'archive', '--format=tar', commit, ...list.map(p => `govkit/${p}`)], {maxBuffer: 1 << 30});
  if (tar.status !== 0) throw stop('kit-unreadable', `the release ${tag} could not be unpacked (${firstLine(tar.stderr)}).`);
  const x = spawnSync('tar', ['-x', '-C', out], {input: tar.stdout});
  if (x.status !== 0) throw stop('kit-unreadable', `the release ${tag} could not be unpacked (${firstLine(x.stderr)}). The host needs \`tar\`.`);
  return {tag, commit, tags, dir: join(out, 'govkit')};
}

// The record of an install, from the release and the block written.
const recordOf = ({tag, commit, source, files, block}) => JSON.stringify({version: tag, source, commit, launcher: sha256(LAUNCHER_TEXT), files: Object.fromEntries(files.map(f => [f.path, sha256(f.buf)]).sort(([a], [b]) => (a < b ? -1 : 1))), block: sha256(block)}, null, 2) + '\n';
export const readRecord = project => {
  const f = join(project, RECORD);
  if (!existsSync(f)) return null;
  try {
    const r = JSON.parse(readFileSync(f, 'utf8'));
    if (typeof r.version !== 'string' || typeof r.source !== 'string' || typeof r.block !== 'string' || !r.files || typeof r.files !== 'object') throw new Error('it lacks a field');
    return r;
  } catch (e) { throw stop('record-unreadable', `${RECORD} cannot be read (${firstLine(e)}). It is written by the install; restore it from git (\`git checkout -- ${RECORD}\`) and run this again.`, 'Nothing was changed.'); }
};
// The launcher is the kit's when its text is the recorded one (by hash), or, with no hash recorded, the kit's own.
const launcherOk = (text, rec) => (rec.launcher ? sha256(text) === rec.launcher : text === LAUNCHER_TEXT);
const writeAll = (project, files) => {
  for (const f of files) {
    const to = join(project, f.path);
    mkdirSync(dirname(to), {recursive: true});
    writeFileSync(to, f.buf); chmodSync(to, f.mode);
  }
};
const hasLine = (text, line) => text.split('\n').some(l => l.trim() === line);
const withIgnore = text => hasLine(text, IGNORE) ? null : `${text}${text && !text.endsWith('\n') ? '\n' : ''}${IGNORE}\n`;
// Said at the end of an install or an update when the settings name neither a check command nor check.none. A notice, never a refusal.
const NO_CHECK_NOTICE = 'This project names no check: nothing is run before a merge, and no code rule is enforced here. In govkit.yaml, under "check:", name one (a "command:" list) or say why there is none (none: "<why>").';
export const STARTER_NOTICE = 'New in the kit, all optional: govkit.yaml takes check.feature (feature tests) and cleanup (a cleanup offer), and govkit/examples/python/ holds starter files.';
const hasStarters = paths => paths.some(p => p.startsWith('govkit/examples/python/'));
const HOOKS_NOTE = 'The project\'s commit hooks were not run for this commit, because it holds only the kit\'s files.';
const namesNoCheck = cfg => !cfg.check && !cfg.noCheck;
const COMMIT_NOTE = 'Nothing is committed. Commit it on the default branch before a change is opened: a change\'s worktree is made from that branch, so a change opened first would not have the kit.';

// ---- install
export function install({project, version, cwd, env = process.env}) {
  const root = resolve(project ?? '');
  if (!project || !existsSync(root) || !statSync(root).isDirectory()) throw stop('no-folder', `${project ?? '(none)'} is not a folder. Give the project's top folder: bin/govkit install <project folder>.`);
  const kitTop = topOf(cwd);
  if (!kitTop || !isKitSource(kitTop)) throw stop('not-the-kit', 'install is run from the kit\'s own repository, where releases are cut, and this folder is not it. Run it from the kit\'s repository: bin/govkit install <project folder>.');
  const top = topOf(root);
  if (!top || real(top) !== real(root)) throw stop('not-a-checkout-top', `${root} is not the top folder of a git checkout. Run \`git init\` there, or give the project's top folder.`);
  if (existsSync(join(root, RECORD))) throw stop('already-installed', `govkit is already installed in ${root} (${RECORD} exists). To bring it to a later release, run \`bin/govkit update\` in the project.`);
  const common = f => real(git(f, ['rev-parse', '--path-format=absolute', '--git-common-dir']).trim());
  if (common(root) === common(kitTop) || isKitSource(root)) throw stop('target-is-the-kit', `${root} is the kit's own repository; a project is installed from it, never into it. Give another project's folder.`);
  const launcher = join(root, LAUNCHER);
  if (existsSync(join(root, 'govkit'))) throw stop('govkit-not-the-kits', `${root}/govkit exists but is not an install of the kit (it has no ${RECORD}). Move it away or remove it, then run the install again.`);
  if (existsSync(launcher) && readFileSync(launcher, 'utf8') !== LAUNCHER_TEXT) throw stop('launcher-not-the-kits', `${root}/${LAUNCHER} exists and is not the kit's launcher. Move it away or remove it, then run the install again.`);
  const agents = join(root, 'AGENTS.md'), agentsText = existsSync(agents) ? readFileSync(agents, 'utf8') : '';
  const at = locateBlock(agentsText);
  if (at.problem) throw stop('markers-broken', `AGENTS.md: ${at.problem}. Fix it by hand so that it holds both markers once (or neither), then run the install again.`);

  const tmp = mkdtempSync(join(tmpdir(), 'govkit-install-'));
  try {
    const rel = fetchRelease(kitTop, version, tmp), files = readRelease(rel.dir, rel.tag);
    const block = blockText(renderRules(rel.dir, rel.tag));
    const origin = git(kitTop, ['remote', 'get-url', 'origin'], {soft: true})?.trim();
    const source = origin || kitTop, written = [];
    writeAll(root, files); written.push(...files.map(f => f.path));
    writeAll(root, [{path: LAUNCHER, buf: Buffer.from(LAUNCHER_TEXT), mode: 0o755}]); written.push(LAUNCHER);
    writeFileSync(agents, withBlock(agentsText, block)); written.push('AGENTS.md');
    if (!existsSync(join(root, SETTINGS))) { writeFileSync(join(root, SETTINGS), DEFAULT_SETTINGS); written.push(SETTINGS); }
    const gi = join(root, '.gitignore'), ig = withIgnore(existsSync(gi) ? readFileSync(gi, 'utf8') : '');
    if (ig !== null) { writeFileSync(gi, ig); written.push('.gitignore'); }
    const host = hostFile(env), starter = join(rel.dir, 'config', 'starter-model-roles.yaml');
    if (host && !existsSync(host) && existsSync(starter)) { mkdirSync(dirname(host), {recursive: true}); writeFileSync(host, readFileSync(starter)); written.push(host); }
    writeFileSync(join(root, RECORD), recordOf({tag: rel.tag, commit: rel.commit, source, files, block})); written.push(RECORD);
    let notice = '';
    try { if (namesNoCheck(parseConfig(readFileSync(join(root, SETTINGS), 'utf8')))) notice = `${NO_CHECK_NOTICE}\n`; } catch { /* settings the kit cannot read are reported where they are used */ }
    if (hasStarters(written)) notice += `${STARTER_NOTICE}\n`;
    return {tag: rel.tag, written, output: `Installed ${rel.tag} in ${root}. Written (${written.length}):\n${written.map(w => `  ${w}`).join('\n')}\n${COMMIT_NOTE}\n${notice}`};
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}

// ---- update
const projectTop = folder => { const top = topOf(folder); if (!top) throw stop('not-a-checkout', 'this folder is not inside a git checkout. Run the command in the project.', 'Nothing was changed.'); return top; };

// The default branch's name: what origin's HEAD names when it is set, else `main` or `master` when the repository has one, else the branch the
// primary checkout is on. (The primary checkout's own branch cannot tell a checkout that is off the default branch.)
export function releaseBranch(repo) {
  const head = git(repo, ['symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD'], {soft: true})?.trim();
  if (head) return defaultBranch(repo);
  for (const n of ['main', 'master']) if (git(repo, ['show-ref', '--verify', '--quiet', `refs/heads/${n}`], {soft: true}) !== null) return {name: n};
  return defaultBranch(repo);
}
const sha = (repo, ref) => git(repo, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`], {soft: true})?.trim() || null;
const outside = (lines) => lines.filter(l => l && !/^\?\? "?\.govkit\//.test(l));
const dirtyOf = folder => outside((git(folder, ['status', '--porcelain'], {soft: true}) ?? '').split('\n'));
// The open changes: a change branch with commits not on the default branch that holds a govkit plan (committed, or in its worktree) whose plan has not
// ended. Every other change branch (merged, with no plan, ended) is left alone. [{plan, branch, tip, worktree}]
function openChanges(top, def) {
  const out = [], base = sha(top, `refs/heads/${def}`);
  for (const ref of (git(top, ['for-each-ref', '--format=%(refname)', `refs/heads/${CHANGE_PREFIX}`], {soft: true}) ?? '').split('\n').filter(Boolean)) {
    const branch = ref.slice('refs/heads/'.length), plan = branch.slice(CHANGE_PREFIX.length), tip = sha(top, ref);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(plan) || !tip || (base && isAncestor(top, tip, base))) continue;
    const wt = worktreeOf(top, branch);
    const hasArtifactAt = (readFn, ref) => { try { return resolveArtifactAt(readFn, ref, plan) !== null; } catch { return true; } };
    const holdsPlan = hasArtifactAt((r, p) => git(top, ['cat-file', '-e', `${r}:${p}`], {soft: true}) !== null ? '' : null, tip)
      || (wt && (hasArtifactAt((_r, p) => existsSync(join(wt, p)) ? '' : null, 'worktree') || existsSync(join(wt, draftsDir(plan)))));
    if (!holdsPlan || endedOn(top, ref, plan)) continue;
    out.push({plan, branch, tip, worktree: wt});
  }
  return out;
}
// Merges the default branch into one open change: {merged: true} / {already: true} / {skip: <reason>}. A conflict, uncommitted changes and a running
// agent leave the branch and worktree as they were.
function bringAlong(top, def, c, running, message) {
  const ref = `refs/heads/${c.branch}`, tip = sha(top, ref), defTip = sha(top, `refs/heads/${def}`);
  if (isAncestor(top, defTip, tip)) return {already: true};
  if (c.worktree) {
    const dirty = dirtyOf(c.worktree);
    if (dirty.length) return {skip: `uncommitted changes in its worktree (${dirty.slice(0, 3).map(l => l.slice(3)).join(', ')}${dirty.length > 3 ? ', …' : ''})`};
    if (running.ok) {
      const inside = running.folders.find(f => { const a = real(f), w = real(c.worktree); return a === w || a.startsWith(w + '/'); });
      if (inside) return {skip: `an agent is running in its worktree (${inside})`};
    }
  }
  const mt = spawnSync('git', ['-C', top, 'merge-tree', '--write-tree', '--no-messages', tip, defTip], {encoding: 'utf8'});
  if (mt.status !== 0) return {skip: mt.status === 1 ? 'the merge conflicts' : `the merge could not be tried (${firstLine(mt.stderr)})`};
  if (c.worktree) {
    const m = spawnSync('git', ['-C', c.worktree, 'merge', '--no-edit', '-m', message, defTip], {encoding: 'utf8', env: {...process.env, GIT_TERMINAL_PROMPT: '0'}});
    if (m.status !== 0) { git(c.worktree, ['merge', '--abort'], {soft: true}); return {skip: `the merge in its worktree failed (${firstLine(m.stderr || m.stdout)})`}; }
    return {merged: true};
  }
  const tree = mt.stdout.trim().split('\n')[0];
  const made = git(top, ['commit-tree', tree, '-p', tip, '-p', defTip, '-m', message], {soft: true})?.trim();
  if (!made || git(top, ['update-ref', ref, made, tip], {soft: true}) === null) return {skip: 'the branch could not be moved'};
  return {merged: true};
}

// The installed command: finds the release and unpacks it whole outside the project, then runs that release's own update code on the project.
export function update({project, version, from}) {
  const top = projectTop(project), rec = readRecord(top);
  if (!rec) throw stop('not-installed', `govkit is not installed here (no ${RECORD}). Install it from the kit's repository: bin/govkit install <project folder>.`, 'Nothing was changed.');
  const source = from ?? rec.source, tmp = mkdtempSync(join(tmpdir(), 'govkit-update-'));
  try {
    const rel = fetchRelease(source, version, tmp);
    const r = spawnSync(process.execPath, [join(rel.dir, 'bin', 'govkit.mjs'), 'update', '--apply', rel.dir, '--release', rel.tag, '--commit', rel.commit, '--from', source], {cwd: top, encoding: 'utf8', maxBuffer: 1 << 26});
    if (r.error) throw stop('update-failed', `the release's update code could not run (${r.error.message}).`, 'Nothing was changed.');
    if (r.status !== 0) throw new Refusal(String(r.stderr).trim() || `failed (stop): the release's update code stopped with exit ${r.status}. Nothing was changed.`, r.status);
    return {output: r.stdout};
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}

// Why `check.covers` at `ref` will not do (it is absent, or names a file that ref lacks), or null.
function uncovered(top, ref, covers) {
  if (!covers) return 'it has no check.covers';
  return namedFiles(covers).filter(f => !listAt(top, ref, f).includes(f)).map(missingFile).join('; ') || null;
}

// The release's own code. Every check and read happens before the first write.
export function applyUpdate({project, dir, tag, commit, source, env = process.env}) {
  const top = projectTop(project), rec = readRecord(top), none = 'Nothing was changed.';
  if (!rec) throw stop('not-installed', `govkit is not installed here (no ${RECORD}).`, none);
  if (!TAG_RE.test(rec.version) || !TAG_RE.test(tag)) throw stop('bad-version', `cannot compare ${rec.version} with ${tag}.`, none);
  if (compareTags(tag, rec.version) < 0) throw stop('not-later', `${tag} is earlier than ${rec.version}, which is installed. An update goes to a later release; give a later one with --version.`, none);
  const current = tag === rec.version;
  const problems = [];
  if (real(primaryTop(top)) !== real(top)) problems.push(`this is a linked worktree, not the project's main checkout (${primaryTop(top)}). Run the update there.`);
  const def = releaseBranch(top);
  if (def.error) problems.push(`the default branch cannot be found (${def.error}).`);
  else {
    const now = git(top, ['symbolic-ref', '--short', '-q', 'HEAD'], {soft: true})?.trim();
    if (now !== def.name) problems.push(`the main checkout is on ${now ?? 'no branch (a detached HEAD)'}, and an update is committed on the default branch ${def.name}. Check out ${def.name} there first.`);
  }
  const dirty = dirtyOf(top);
  if (dirty.length) problems.push(`the main checkout has uncommitted changes (${dirty.slice(0, 5).map(l => l.slice(3)).join(', ')}${dirty.length > 5 ? ', …' : ''}). Commit or remove them first: an update is committed.`);
  const bad = Object.entries(rec.files).filter(([p, h]) => { const f = join(top, p); return !existsSync(f) || sha256(readFileSync(f)) !== h; }).map(([p]) => p + (existsSync(join(top, p)) ? ' (edited)' : ' (missing)'));
  if (bad.length) problems.push(`these kit files differ from the installed release ${rec.version}: ${bad.join(', ')}. Restore them (\`git checkout -- <file>\`), or move your change out of the kit's files, then run the update again.`);
  const launcher = join(top, LAUNCHER);
  if (existsSync(launcher) && !launcherOk(readFileSync(launcher, 'utf8'), rec)) problems.push(`the launcher ${LAUNCHER} was edited. Restore it (\`git checkout -- ${LAUNCHER}\`), then run the update again; an update replaces it.`);
  const agents = join(top, 'AGENTS.md'), agentsText = existsSync(agents) ? readFileSync(agents, 'utf8') : null;
  if (agentsText === null) problems.push('AGENTS.md is missing, so the kit\'s rules block cannot be checked. Restore it from git.');
  else {
    const at = locateBlock(agentsText);
    if (at.problem) problems.push(`AGENTS.md: ${at.problem}. Fix it by hand so that it holds both markers once, then run the update again.`);
    else if (at.none) problems.push('AGENTS.md has no kit rules block. Restore it from git (the block between the kit\'s two markers).');
    else if (sha256(blockOf(agentsText)) !== rec.block) problems.push('the kit\'s rules block in AGENTS.md was edited. Restore it from git, or move your text outside the two markers, then run the update again.');
  }
  let config, unsaid = null;   // unsaid: why the settings do not say what the check covers
  try { config = readConfig(top, `refs/heads/${def.name}`); } catch (e) {
    if (/malformed: check\.covers(?! goes)/.test(e.message)) unsaid = firstLine(e);
    else problems.push(`${firstLine(e)}. Fix it, then run the update again.`);
  }
  if (config?.check) unsaid = uncovered(top, `refs/heads/${def.name}`, config.check.covers);
  if (unsaid) problems.push(`govkit.yaml does not say what the check covers (${unsaid}): \`bin/govkit update\` in the project prints the lines to write and commit on the default branch.`);
  if (problems.length) throw new Refusal(`update-refused (stop): ${problems.join(' ')} ${none}${unsaid ? `\n${COVERS_FORM}` : ''}`);

  const out = [], written = [], dropped = [];
  let committed = false;
  if (!current) {
    const files = readRelease(dir, tag), block = blockText(renderRules(dir, tag));
    const next = new Set(files.map(f => f.path));
    dropped.push(...Object.keys(rec.files).filter(p => !next.has(p)));
    const text = withBlock(agentsText, block);
    const record = recordOf({tag, commit, source, files, block});
    for (const p of dropped) rmSync(join(top, p), {force: true});
    for (const p of dropped) for (let d = dirname(join(top, p)); d !== join(top, 'govkit') && d.startsWith(top); d = dirname(d)) { try { rmdirSync(d); } catch { break; } }
    writeAll(top, files);
    writeFileSync(agents, text);
    written.push(...files.map(f => f.path), 'AGENTS.md');
    writeAll(top, [{path: LAUNCHER, buf: Buffer.from(LAUNCHER_TEXT), mode: 0o755}]); written.push(LAUNCHER);
    writeFileSync(join(top, RECORD), record); written.push(RECORD);
    git(top, ['add', '-A', '--', ...written, ...dropped]);
    git(top, ['commit', '--no-verify', '-q', '-m', `govkit: update the kit from ${rec.version} to ${tag}`]);
    committed = true;
    out.push(`Updated ${rec.version} to ${tag} and committed it on ${def.name}. Written (${written.length}), removed (${dropped.length}):\n${written.map(w => `  ${w}`).join('\n')}${dropped.length ? `\n${dropped.map(w => `  removed ${w}`).join('\n')}` : ''}`, HOOKS_NOTE);
    if (!hasStarters(Object.keys(rec.files)) && hasStarters([...next])) out.push(STARTER_NOTICE);
  } else out.push(`This project is already current at ${tag}; nothing to write.`);
  const {count} = splitResearch(top); if (count) out.push(`Split research.md on the records branch into ${count} files, one per entry.`);

  // Each open change takes the default branch in, unless it is busy.
  const changes = openChanges(top, def.name), merged = [], skipped = [];
  let running = {ok: false, folders: []};
  if (changes.some(c => c.worktree)) {
    running = runningFolders(env);
    if (!running.ok) { out.push(`Paseo could not be read (${running.why}), so no change was skipped for a running agent.`); }
  }
  const message = `govkit: merge ${def.name} into ${current ? 'this change' : `this change after the update to ${tag}`}`;
  for (const c of changes) {
    const r = bringAlong(top, def.name, c, running, message);
    if (r.merged) merged.push(c.branch); else if (r.skip) skipped.push(`${c.branch} (${r.skip})`);
  }
  // Publication: the default branch only when this run committed on it, and each merged change branch under always (unless records.remote is set).
  const policy = config.publication, pushed = [], failed = [];
  if (policy !== 'manual') {
    const privateRecords = config.records.remote !== undefined;
    const branches = [...(committed && (policy === 'balanced' || policy === 'always') ? [def.name] : []), ...(policy === 'always' && !privateRecords ? merged : [])];
    if (policy === 'always' && privateRecords && merged.length) out.push('Change branches were not pushed (records.remote is set).');
    if (branches.length) { const p = publish({repo: top, policy, branches}); pushed.push(...p.pushed); failed.push(...p.failed.map(f => `${f.branch} (${f.why})`)); if (p.skipped) out.push(`Nothing was pushed: ${p.skipped}.`); }
  }
  if (merged.length) out.push(`Merged ${def.name} into: ${merged.join(', ')}.`);
  if (skipped.length) out.push(`Skipped (a later update catches them up): ${skipped.join('; ')}.`);
  if (namesNoCheck(config)) out.push(NO_CHECK_NOTICE);   // before the Report line, which stays the last line (the sweep reads it)
  out.push(`Report: ${rec.version} -> ${tag} · merged: ${merged.join(', ') || 'none'} · skipped: ${skipped.join('; ') || 'none'} · pushed: ${pushed.join(', ') || 'none'}${failed.length ? ` · push failed: ${failed.join('; ')}` : ''}`);
  return {output: out.join('\n') + '\n'};
}

// ---- version
export function versionOf({project}) {
  const top = projectTop(project), rec = readRecord(top);
  if (!rec) {
    if (isKitSource(top)) {
      const tags = sortTags((git(top, ['tag', '-l', 'govkit-v*'], {soft: true}) ?? '').split('\n').filter(Boolean));
      return {output: `This is the kit's own repository, the source of releases, not an install. ${tags.length ? `The latest release is ${tags.at(-1)}.` : 'It has no release yet; cut one with `bin/govkit release minor`.'}\n`};
    }
    throw stop('not-installed', `govkit is not installed here (no ${RECORD}). Install it from the kit's repository: bin/govkit install <project folder>.`, 'Nothing was changed.');
  }
  const differ = Object.entries(rec.files).filter(([p, h]) => !existsSync(join(top, p)) || sha256(readFileSync(join(top, p))) !== h).map(([p]) => p);
  const agents = join(top, 'AGENTS.md'), b = existsSync(agents) ? blockOf(readFileSync(agents, 'utf8')) : null;
  if (b === null || sha256(b) !== rec.block) differ.push('AGENTS.md (the kit\'s rules block)');
  const lf = join(top, LAUNCHER);
  if (!existsSync(lf) || !launcherOk(readFileSync(lf, 'utf8'), rec)) differ.push(`${LAUNCHER} (the launcher)`);
  return {output: `${rec.version} (commit ${rec.commit.slice(0, 9)}), installed from ${rec.source}\n${differ.length ? `These differ from the release: ${differ.join(', ')}. Restore them from git before an update.` : 'Every kit file and the rules block match the release.'}\n`};
}
