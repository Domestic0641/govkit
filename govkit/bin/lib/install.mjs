// Install the kit in a project, update it to a later release, and say which version a project holds.
//   install({project, version, cwd})       run from the kit's repository: copies a release into <project>/govkit/
//   update({project, version, from})       run from the project: finds the release, then the release's own code applies it
//   applyUpdate({project, release})        the release's code: every check and read first, then the writes
//   versionOf({project})                   the installed version, its source and the kit files that differ
// A release is a tag `govkit-v<major>.<minor>.<patch>` of the kit's repository; it holds the paths of govkit/install-manifest.txt.
// Nothing here commits anything. The project's govkit.yaml, capabilities/, records branch and the text of AGENTS.md outside the
// kit's two markers are never changed once they exist.
import {readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync, statSync, readdirSync, lstatSync, realpathSync, chmodSync, rmdirSync} from 'node:fs';
import {join, dirname, resolve, relative} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {git} from './git-store.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';

export const MANIFEST = 'install-manifest.txt', RECORD = 'govkit/install.json', LAUNCHER = 'bin/govkit', SETTINGS = 'govkit.yaml', IGNORE = '/.govkit/';
export const TAG_RE = /^govkit-v(\d+)\.(\d+)\.(\d+)$/;
export const BEGIN = '<!-- BEGIN GOVKIT STATIC RULES (from `node govkit/bin/render.mjs --static`; do not edit here) -->';
export const END = '<!-- END GOVKIT STATIC RULES -->';
const BEGIN_AT = '<!-- BEGIN GOVKIT STATIC RULES';
export const DEFAULT_SETTINGS = '# govkit settings. publication: manual | balanced | always. See govkit/design.md for the others (check, review, actions).\npublication: manual\n';
export const LAUNCHER_TEXT = `#!/bin/sh
# govkit, for this project: runs the kit's files in this project's own govkit/ folder.
# In a change's worktree it runs that worktree's copy. Do not edit it: it is written by the install.
dir=$(cd "$(dirname "$0")/.." && pwd)
exec node "$dir/govkit/bin/govkit.mjs" "$@"
`;
const HEAD = [
  'Run the kit as `bin/govkit` from the project\'s top folder or from a change\'s worktree. Where a card or a message says `govkit …`, run `bin/govkit …`.',
  '`bin/govkit help` lists its commands; `bin/govkit status` and `bin/govkit next` say where things stand.',
  'Run every `bin/govkit` command plainly: never pipe, cut or redirect its output (no `| head`, `| tail`, `| grep`, `2>&1 |`, `>` to a file). Its output is instructions that must reach you whole.',
  'The files under `govkit/` are the kit\'s: do not edit them. They change only through `bin/govkit update`, which refuses when one was edited.',
].join('\n');

export const sha256 = data => createHash('sha256').update(data).digest('hex');
const firstLine = e => String(e?.stderr || e?.message || e || '').trim().split('\n')[0];
const tagKey = t => { const m = TAG_RE.exec(t); return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null; };
export const compareTags = (a, b) => { const x = tagKey(a), y = tagKey(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
export const sortTags = tags => tags.filter(t => TAG_RE.test(t)).sort(compareTags);
export const parseManifest = text => String(text).split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
const stop = (code, text, tail = NOTHING_WRITTEN) => refuse(code, 'stop', text, tail);

// ---- the rules block of AGENTS.md
// Where the block is in a text: {none: true}, {problem}, or {start, end} (end is past the END line's newline). A marker counts only at the start of a line.
export function locateBlock(text) {
  const lines = String(text).split('\n'), begins = [], ends = [];
  let at = 0;
  const starts = lines.map(l => { const s = at; at += l.length + 1; return s; });
  lines.forEach((l, i) => { if (l.startsWith(BEGIN_AT)) begins.push(i); else if (l.trim() === END) ends.push(i); });
  if (begins.length > 1 || ends.length > 1) return {problem: `it holds ${begins.length > 1 ? 'two BEGIN markers' : 'two END markers'} of the kit's rules block`};
  if (!begins.length && !ends.length) return {none: true};
  if (!begins.length || !ends.length) return {problem: `the ${begins.length ? 'END' : 'BEGIN'} marker of the kit's rules block is missing`};
  if (ends[0] < begins[0]) return {problem: 'the END marker of the kit\'s rules block comes before its BEGIN marker'};
  return {start: starts[begins[0]], end: Math.min(String(text).length, starts[ends[0]] + lines[ends[0]].length + 1)};
}
// The block's text for the given rendered static rules.
export const blockText = rules => `${BEGIN}\n${HEAD}\n\n${String(rules).trim()}\n${END}\n`;
// A text with its block written (added at the top when there is none). Throws a Refusal when a marker is missing or doubled.
export function withBlock(text, block, where = 'AGENTS.md') {
  const at = locateBlock(text);
  if (at.problem) throw stop('markers-broken', `${where}: ${at.problem}. Fix ${where} by hand so that it holds both markers once (or neither), then run the command again.`);
  if (at.none) return text ? `${block}\n${text}` : block;
  return text.slice(0, at.start) + block + text.slice(at.end);
}
export const blockOf = text => { const at = locateBlock(text); return at.start === undefined ? null : text.slice(at.start, at.end); };

// ---- a release, unpacked
const isKitSource = top => existsSync(join(top, 'govkit', MANIFEST)) && !existsSync(join(top, RECORD));
const topOf = folder => git(folder, ['rev-parse', '--show-toplevel'], {soft: true})?.trim() || null;
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };

// The files of a release as {path (from the project's top), buf, mode}, read in full from an unpacked govkit/ folder.
export function readRelease(dir, tag) {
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
export function fetchRelease(source, version, tmp) {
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
const recordOf = ({tag, commit, source, files, block}) => JSON.stringify({version: tag, source, commit, files: Object.fromEntries(files.map(f => [f.path, sha256(f.buf)]).sort(([a], [b]) => (a < b ? -1 : 1))), block: sha256(block)}, null, 2) + '\n';
const readRecord = project => {
  const f = join(project, RECORD);
  if (!existsSync(f)) return null;
  try {
    const r = JSON.parse(readFileSync(f, 'utf8'));
    if (typeof r.version !== 'string' || typeof r.source !== 'string' || typeof r.block !== 'string' || !r.files || typeof r.files !== 'object') throw new Error('it lacks a field');
    return r;
  } catch (e) { throw stop('record-unreadable', `${RECORD} cannot be read (${firstLine(e)}). It is written by the install; restore it from git (\`git checkout -- ${RECORD}\`) and run this again.`, 'Nothing was changed.'); }
};
const writeAll = (project, files) => {
  for (const f of files) {
    const to = join(project, f.path);
    mkdirSync(dirname(to), {recursive: true});
    writeFileSync(to, f.buf); chmodSync(to, f.mode);
  }
};
const hasLine = (text, line) => text.split('\n').some(l => l.trim() === line);
const withIgnore = text => hasLine(text, IGNORE) ? null : `${text}${text && !text.endsWith('\n') ? '\n' : ''}${IGNORE}\n`;
const COMMIT_NOTE = 'Nothing is committed. Commit it on the default branch before a change is opened: a change\'s worktree is made from that branch, so a change opened first would not have the kit.';

// ---- install
export function install({project, version, cwd}) {
  const root = resolve(project ?? '');
  if (!project || !existsSync(root) || !statSync(root).isDirectory()) throw stop('no-folder', `${project ?? '(none)'} is not a folder. Give the project's top folder: bin/govkit install <project folder>.`);
  const kitTop = topOf(cwd);
  if (!kitTop || !isKitSource(kitTop)) throw stop('not-the-kit', 'install is run from the kit\'s own repository, where releases are cut, and this folder is not it. Run it from the kit\'s repository: bin/govkit install <project folder>.');
  const top = topOf(root);
  if (!top || real(top) !== real(root)) throw stop('not-a-checkout-top', `${root} is not the top folder of a git checkout. Run \`git init\` there, or give the project's top folder.`);
  if (existsSync(join(root, RECORD))) throw stop('already-installed', `govkit is already installed in ${root} (${RECORD} exists). To bring it to a later release, run \`bin/govkit update\` in the project.`);
  const old = ['.openspec-kit', 'osgk'].filter(p => existsSync(join(root, p)));
  if (old.length) throw stop('old-kit', `${root} holds the old kit (${old.join(', ')}). govkit does not install over it: moving a project from the old kit is a separate step, which this command does not do. Nothing was written.`);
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
    writeFileSync(join(root, RECORD), recordOf({tag: rel.tag, commit: rel.commit, source, files, block})); written.push(RECORD);
    return {tag: rel.tag, written, output: `Installed ${rel.tag} in ${root}. Written (${written.length}):\n${written.map(w => `  ${w}`).join('\n')}\n${COMMIT_NOTE}\n`};
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}

// ---- update
const openChanges = project => (git(project, ['for-each-ref', '--format=%(refname:short)', 'refs/heads/change/'], {soft: true}) ?? '').split('\n').filter(Boolean);
const projectTop = folder => { const top = topOf(folder); if (!top) throw stop('not-a-checkout', 'this folder is not inside a git checkout. Run the command in the project.', 'Nothing was changed.'); return top; };

// The installed command: finds the release and unpacks it whole outside the project, then runs that release's own update code on the project.
export function update({project, version, from}) {
  const top = projectTop(project), rec = readRecord(top);
  if (!rec) throw stop('not-installed', `govkit is not installed here (no ${RECORD}). Install it from the kit's repository: bin/govkit install <project folder>.`, 'Nothing was changed.');
  const source = from ?? rec.source, tmp = mkdtempSync(join(tmpdir(), 'govkit-update-'));
  try {
    const rel = fetchRelease(source, version, tmp);
    if (rel.tag === rec.version) throw stop('already-current', `this project is already at ${rec.version}${version ? '' : ', the latest release of ' + source}. Nothing to update.`, 'Nothing was changed.');
    const r = spawnSync(process.execPath, [join(rel.dir, 'bin', 'govkit.mjs'), 'update', '--apply', rel.dir, '--release', rel.tag, '--commit', rel.commit, '--from', source], {cwd: top, encoding: 'utf8', maxBuffer: 1 << 26});
    if (r.error) throw stop('update-failed', `the release's update code could not run (${r.error.message}).`, 'Nothing was changed.');
    if (r.status !== 0) throw new Refusal(String(r.stderr).trim() || `failed (stop): the release's update code stopped with exit ${r.status}. Nothing was changed.`, r.status);
    return {output: r.stdout};
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}

// The release's own code. Every check and read happens before the first write.
export function applyUpdate({project, dir, tag, commit, source}) {
  const top = projectTop(project), rec = readRecord(top), none = 'Nothing was changed.';
  if (!rec) throw stop('not-installed', `govkit is not installed here (no ${RECORD}).`, none);
  if (!TAG_RE.test(rec.version) || !TAG_RE.test(tag)) throw stop('bad-version', `cannot compare ${rec.version} with ${tag}.`, none);
  if (tag === rec.version) throw stop('already-current', `this project is already at ${tag}. Nothing to update.`, none);
  if (compareTags(tag, rec.version) < 0) throw stop('not-later', `${tag} is earlier than ${rec.version}, which is installed. An update goes to a later release; give a later one with --version.`, none);
  const problems = [];
  const bad = Object.entries(rec.files).filter(([p, h]) => { const f = join(top, p); return !existsSync(f) || sha256(readFileSync(f)) !== h; }).map(([p]) => p + (existsSync(join(top, p)) ? ' (edited)' : ' (missing)'));
  if (bad.length) problems.push(`these kit files differ from the installed release ${rec.version}: ${bad.join(', ')}. Restore them (\`git checkout -- <file>\`), or move your change out of the kit's files, then run the update again.`);
  const agents = join(top, 'AGENTS.md'), agentsText = existsSync(agents) ? readFileSync(agents, 'utf8') : null;
  if (agentsText === null) problems.push('AGENTS.md is missing, so the kit\'s rules block cannot be checked. Restore it from git.');
  else {
    const at = locateBlock(agentsText);
    if (at.problem) problems.push(`AGENTS.md: ${at.problem}. Fix it by hand so that it holds both markers once, then run the update again.`);
    else if (at.none) problems.push('AGENTS.md has no kit rules block. Restore it from git (the block between the kit\'s two markers).');
    else if (sha256(blockOf(agentsText)) !== rec.block) problems.push('the kit\'s rules block in AGENTS.md was edited. Restore it from git, or move your text outside the two markers, then run the update again.');
  }
  const open = openChanges(top);
  if (open.length) problems.push(`a change is open (${open.join(', ')}). Finish it or drop it first: an update would change the kit under it.`);
  if (problems.length) throw new Refusal(`update-refused (stop): ${problems.join(' ')} ${none}`);

  const files = readRelease(dir, tag), block = blockText(renderRules(dir, tag));
  const next = new Set(files.map(f => f.path)), dropped = Object.keys(rec.files).filter(p => !next.has(p));
  const text = withBlock(agentsText, block);
  const record = recordOf({tag, commit, source, files, block});
  for (const p of dropped) rmSync(join(top, p), {force: true});
  for (const p of dropped) for (let d = dirname(join(top, p)); d !== join(top, 'govkit') && d.startsWith(top); d = dirname(d)) { try { rmdirSync(d); } catch { break; } }
  writeAll(top, files);
  writeFileSync(agents, text);
  const written = [...files.map(f => f.path), 'AGENTS.md'];
  if (!existsSync(join(top, LAUNCHER))) { writeAll(top, [{path: LAUNCHER, buf: Buffer.from(LAUNCHER_TEXT), mode: 0o755}]); written.push(LAUNCHER); }
  writeFileSync(join(top, RECORD), record); written.push(RECORD);
  return {output: `Updated ${rec.version} to ${tag}. Written (${written.length}), removed (${dropped.length}):\n${written.map(w => `  ${w}`).join('\n')}${dropped.length ? `\n${dropped.map(w => `  removed ${w}`).join('\n')}` : ''}\n${COMMIT_NOTE}\n`};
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
  return {output: `${rec.version} (commit ${rec.commit.slice(0, 9)}), installed from ${rec.source}\n${differ.length ? `These differ from the release: ${differ.join(', ')}. Restore them from git before an update.` : 'Every kit file and the rules block match the release.'}\n`};
}
