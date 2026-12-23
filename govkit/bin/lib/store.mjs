// Reading and committing records on the records branch. Nothing here touches a working tree.
import {git, readsChanged, branchTip, commitOf, defaultResolution, readAt, listAt, commitFiles, ConflictError} from './git-store.mjs';
import {readConfig} from './config.mjs';
import {RECORDS_BRANCH, RESEARCH_DIR, recordOf, researchFile} from './paths.mjs';
import {appendOnly, parseLedger, serializeLedger} from './records.mjs';
import {refuse} from './refusal.mjs';
import {footEntry, footChanges} from './foot.mjs';

export const RECORDS_PRIVATE = 'private.md';
const PRIVATE_TEXT = 'This records branch is private; do not push it to origin.\n';
export const recordsRemoteOf = rec => rec?.remote === undefined ? 'origin' : rec.remote === 'none' ? null : rec.remote;
// The `records` settings of the default branch. A remote named on its local copy counts before it is pushed, and one named only on the published copy counts too.
const recordsSettings = repo => {
  let ref; try { ref = defaultResolution(repo).ref; } catch { return {}; }
  const local = `refs/heads/${ref.replace(/^origin\//, '')}`, all = [...(commitOf(repo, local) ? [local] : []), ref].map(r => readConfig(repo, r).records);
  return all.find(r => r.remote !== undefined) ?? all[0];
};
const tipOf = (repo, remote) => branchTip(repo, RECORDS_BRANCH, {remote: remote !== undefined ? remote : recordsRemoteOf(recordsSettings(repo))}).tip;
const changes = (path, old, now) => recordOf(path).record !== 'follow-ups' ? appendOnly(old, now ?? '') : old === '' ? [] : footChanges(old, now ?? '');
export function readRecord(repo, path, {remote} = {}) { const tip = tipOf(repo, remote); return tip ? readAt(repo, tip, path) : null; }
export function listRecords(repo, dir, {remote} = {}) { const tip = tipOf(repo, remote); return tip ? listAt(repo, tip, dir) : []; }
export function readRecords(repo, paths, {remote} = {}) {
  const tip = tipOf(repo, remote), out = new Map();
  if (!tip || !paths.length) return out;
  const buf = git(repo, ['cat-file', '--batch'], {input: paths.map(p => `${tip}:${p}\n`).join(''), raw: true, soft: true});
  if (!buf) return out;
  for (let i = 0, off = 0; i < paths.length && off < buf.length; i++) {
    const nl = buf.indexOf(10, off); if (nl < 0) break;
    const head = buf.subarray(off, nl).toString('utf8'); off = nl + 1;
    const m = /^\S+ blob (\d+)$/.exec(head);
    if (!m) continue;
    const len = Number(m[1]); out.set(paths[i], buf.subarray(off, off + len).toString('utf8')); off += len + 1;
  }
  return out;
}
// The research entries as {n, path}, by number: a tree listing, no file is read.
const researchNumber = path => Number(/^research\/(\d+)-/.exec(path)?.[1]);
export const researchIndex = (repo, opts) => listRecords(repo, RESEARCH_DIR, opts).filter(p => recordOf(p)).map(path => ({n: researchNumber(path), path})).sort((a, b) => a.n - b.n);
// The research entries numbered `numbers` that exist, as {n, path, text}, in one read.
export function readResearch(repo, numbers, opts) {
  const found = researchIndex(repo, opts).filter(x => numbers.includes(x.n)), texts = readRecords(repo, found.map(x => x.path), opts);
  return found.map(x => ({...x, text: texts.get(x.path) ?? ''}));
}
// Commits files ({path, content}) to the records branch. A ledger that already exists may only grow (see appendOnly).
// `expect` ({path: text or null}) names files as the caller read them: if one reads otherwise at the tip
// the commit is built on, nothing is committed and a ConflictError names it (another session changed it meanwhile).
export function commitRecords({repo, files, message, afterCheck, expect = {}, remote, markPrivate}) {
  const recs = remote === undefined || markPrivate === undefined ? recordsSettings(repo) : {};
  const useRemote = remote !== undefined ? remote : recordsRemoteOf(recs);
  const addPrivate = markPrivate ?? (recs.remote !== undefined);
  const problems = [];
  for (const f of files) {
    if (!recordOf(f.path)) continue;
    const old = readRecord(repo, f.path, {remote: useRemote});
    if (old !== null) problems.push(...changes(f.path, old, f.content).map(m => `${f.path}: ${m}`));
    else if (f.content !== null) {
      if (recordOf(f.path).record === 'follow-ups') { if (!footEntry(f.content)) problems.push(`${f.path}: it has no "## Record" foot`); }
      else try { parseLedger(f.content); } catch (e) { problems.push(`${f.path}: ${e.message}`); }
    }
  }
  if (problems.length) throw new Error(`a ledger may only be appended to:\n${problems.join('\n')}`);
  const outFiles = addPrivate && !files.some(f => f.path === RECORDS_PRIVATE) && readRecord(repo, RECORDS_PRIVATE, {remote: useRemote}) === null ? [...files, {path: RECORDS_PRIVATE, content: PRIVATE_TEXT}] : files;
  afterCheck?.(); readsChanged();   // a seam for tests: another writer may commit here
  // The tip may move between the check above and the commit: check again against the tip the commit is built on.
  return commitFiles({repo, branch: RECORDS_BRANCH, files: outFiles, message, remote: useRemote, beforeUpdate: ctx => {
    const late = [], latePaths = [];
    for (const f of files) {
      if (!recordOf(f.path)) continue;
      const text = ctx.old ? readAt(repo, ctx.old, f.path) : null;
      const m = changes(f.path, text ?? '', f.content);
      if (m.length) latePaths.push(f.path);
      late.push(...m.map(x => `${f.path}: ${x}`));
    }
    if (late.length) throw new ConflictError(`a ledger may only be appended to (the branch moved while committing):\n${late.join('\n')}`, latePaths);
    // Two sessions may take one research number under different slugs: the second finds the first's file at the tip.
    const taken = ctx.old ? listAt(repo, ctx.old, RESEARCH_DIR) : [];
    const twins = files.filter(f => f.content !== null && recordOf(f.path)?.record === 'research').flatMap(f => taken.filter(p => p !== f.path && researchNumber(p) === researchNumber(f.path)));
    if (twins.length) throw new ConflictError(`another session already filed research entry ${researchNumber(twins[0])} (${twins.join(', ')}); nothing was committed`, twins);
    const moved = Object.entries(expect).filter(([path, text]) => (ctx.old ? readAt(repo, ctx.old, path) : null) !== (text ?? null)).map(([path]) => path);
    if (moved.length) throw new ConflictError(`another session changed ${moved.join(', ')} on the records branch since it was read; nothing was committed`, moved);
  }});
}
// Writes every entry of the legacy `research.md` as its own file and deletes it in one commit ({count}); a no-op without it, refused when `research/` holds files.
export function splitResearch(repo) {
  const text = readRecord(repo, 'research.md'); if (text === null) return {count: 0};
  const {entries} = parseLedger(text), files = entries.map(e => ({path: researchFile(e.number, e.header.find(h => h.key === 'summary')?.value), content: serializeLedger({title: '# Research', entries: [e]}) + '\n'}));
  if (researchIndex(repo).length || new Set(entries.map(e => e.number)).size < entries.length || entries.some(e => e.number === null)) throw refuse('research-split-refused', 'stop', 'research.md on the records branch was not split: research/ already holds entries, or research.md has an unnumbered or repeated entry; settle it by hand, then run the same command again.', 'research.md is unchanged; a kit update made before this is already committed.');
  commitRecords({repo, files: [...files, {path: 'research.md', content: null}], message: `research: split research.md into ${files.length} files`}); return {count: files.length};
}
