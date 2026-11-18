// Checks for the record layer (bin/lib/records.mjs, git-store.mjs, state.mjs, view.mjs, follow-ups.mjs): the record
// grammar, the writer, the Git storage, the derived states, the grouped view and the follow-up helper.
// Prints one line per section, `ok   <name>` or `FAIL <name>: <problem>`, then `<n> problems`; exits 1 on any failure.
// All Git work happens in a new folder under the system temporary directory, removed at the end unless --keep.
// Usage: node bin/check-records.mjs [--keep]
import {readFileSync, readdirSync, statSync, mkdtempSync, rmSync, writeFileSync, mkdirSync, existsSync, realpathSync} from 'node:fs';
import {join, dirname, relative} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {git, changeBranches, archiveBranches, readChangeFile, archivedChange, readAt, listAt, branchTip, defaultRef, listDrafts, DRAFTS_LIMIT, commitFiles, publishBranch, ConflictError} from './lib/git-store.mjs';
import {addFollowUp, listFollowUps, pointFollowUp, doneFollowUp, dropFollowUp, HEADINGS} from './lib/follow-ups.mjs';
import {buildView, renderView, parseOf} from './lib/view.mjs';
import {sequenceStatus} from './lib/state.mjs';
import {render} from './sequence-status.mjs';
import {loadChange, loadChanges, changeNames, itemStatus, changeState, ideaState, ledgerFacts, latestSequence, itemMatches} from './lib/state.mjs';
import {catalogue, parseRecord, serializeRecord, validateRecord, get, numberOf, body, appendEntry, buildEntry, K} from './lib/records.mjs';

// The check must not depend on the user's Git configuration, and must have an identity.
Object.assign(process.env, {GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'Check', GIT_AUTHOR_EMAIL: 'check@example.invalid', GIT_COMMITTER_NAME: 'Check', GIT_COMMITTER_EMAIL: 'check@example.invalid'});
const keep = process.argv.includes('--keep');
const cat = catalogue();
const tmp = realpathSync(mkdtempSync(join(tmpdir(), 'check-records-')));
const sections = [];
const section = (n, name, fn) => sections.push({n, name, fn});
const read = p => readFileSync(join(K, p), 'utf8');
const files = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : [p]; });
const rel = p => relative(K, p);


// ---- scratch Git repositories: everything lives under `tmp`
const g = (cwd, ...a) => git(cwd, a).trim();
const inside = p => { const r = relative(tmp, realpathSync(p)); return r !== '' && !r.startsWith('..') && !r.startsWith('/'); };
// The one place a push target is checked: the remote's URL must be a path inside the temporary folder (design D12).
export function pushGuard(repo, remote) {
  const url = git(repo, ['remote', 'get-url', '--push', remote]).trim();
  if (!url.startsWith('/') || !existsSync(url) || !inside(url)) throw new Error(`push refused: remote "${remote}" is ${url}, not a path inside the temporary folder`);
  return url;
}
function bareRepo(name) { const p = join(tmp, name); mkdirSync(p, {recursive: true}); git(p, ['init', '--bare', '-q', '-b', 'main']); return p; }
// A new working repository with a bare `origin` inside the temporary folder.
function scratchRepo(name) {
  const p = join(tmp, name), bare = bareRepo(`${name}.git`);
  mkdirSync(p, {recursive: true}); git(p, ['init', '-q', '-b', 'main']); git(p, ['remote', 'add', 'origin', bare]);
  return p;
}
// Every clone the check (or the executor, while debugging) makes: clone, then at once give `origin` a bare repository inside
// the temporary folder (a new one, or the shared one given as `origin`), before any other command. `source` is itself inside the temporary folder or this repository (read only).
function scratchClone(source, name, {noLocal = true, origin} = {}) {
  const p = join(tmp, name);
  execFileSync('git', ['clone', '-q', ...(noLocal ? ['--no-local'] : []), source, p], {stdio: 'pipe'});
  const bare = origin ?? bareRepo(`${name}.git`);   // `origin`: an existing bare repository inside the temporary folder, shared with other clones
  git(p, ['remote', 'set-url', 'origin', bare]);
  if (!inside(git(p, ['remote', 'get-url', 'origin']).trim())) throw new Error('scratch clone: origin is not inside the temporary folder');
  return p;
}
const revParseLocal = (r, ref) => git(r, ['rev-parse', '--verify', '--quiet', ref], {soft: true});
function commitFile(repo, path, text, msg = `add ${path}`) {
  mkdirSync(join(repo, dirname(path)), {recursive: true}); writeFileSync(join(repo, path), text);
  git(repo, ['add', '--', path]); git(repo, ['commit', '-q', '-m', msg]); return g(repo, 'rev-parse', 'HEAD');
}
const ledgerFor = change => appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change}}).text;

// sample values for the writer, one per fixed key
const SAMPLE = {action: 'a.action', route: 'a route', session: 'sess-1', source: 'src', purpose: 'why', authority: 'none needed', base: 'abc1234', summary: 'one line'};
const sampleProps = def => Object.fromEntries(def.props.map(p => [p.name, p.values[0] ?? `${p.name} value`]));
const sampleSpec = def => ({record: def.record, kind: def.kind, target: def.record === 'follow-ups' ? {idea: 'sample'} : {[def.targetKey]: 'sample'}, fields: {...SAMPLE, date: '2026-01-02'}, props: sampleProps(def), ...(def.record === 'follow-ups' ? {number: '2026-01-02-sample'} : {})});

// 1. templates round-trip
section(1, 'templates round-trip: all 17 entries are written, read back and written again unchanged', () => {
  const problems = [];
  if (cat.defs.size !== 17) problems.push(`expected 17 entries with a kit template, found ${cat.defs.size}`);
  for (const def of cat.defs.values()) {
    const name = `${def.record} › ${def.kind}`;
    try {
      const spec = sampleSpec(def), {text} = appendEntry(cat, null, spec), rec = parseRecord(text);
      if (serializeRecord(rec) !== text) problems.push(`${name}: writing the parsed file again gives different bytes`);
      for (const m of validateRecord(rec, cat)) problems.push(`${name}: ${m}`);
      const e = rec.entries[0];
      for (const [k, v] of Object.entries({...spec.fields, ...spec.props})) if (get(e, k) !== v) problems.push(`${name}: field "${k}" reads back as "${get(e, k)}", written "${v}"`);
      const heads = body(e).split('\n').filter(l => /^## /.test(l));
      if (heads.join('|') !== def.sections.join('|')) problems.push(`${name}: headings ${heads.join(', ')} differ from the template's ${def.sections.join(', ')}`);
      const t = parseRecord(read(def.template)).entries[0], tmpl = validateRecord({entries: [t]}, cat, {template: true});
      for (const m of tmpl) problems.push(`${name} (template): ${m}`);
      const want = def.record === 'follow-ups' ? [...def.order.slice(0, 3), 'idea', ...def.order.slice(3)] : def.order;   // a follow-up names its target (idea or change) after `record`, or none
      if (t.header.map(h => h.key).join() !== want.join()) problems.push(`${name}: template header keys (${t.header.map(h => h.key).join(', ')}) differ from the writer's order (${want.join(', ')})`);
    } catch (e) { problems.push(`${name}: ${e.message}`); }
  }
  return problems;
});

// 2. the examples round-trip
section(2, 'examples round-trip: every example entry parses, validates and writes back unchanged', () => {
  const problems = [];
  for (const f of files(join(K, 'templates/examples')).filter(f => !f.endsWith('timeline.md'))) {
    const text = readFileSync(f, 'utf8');
    let rec;
    try { rec = parseRecord(text); } catch (e) { problems.push(`${rel(f)}: ${e.message}`); continue; }
    if (serializeRecord(rec) !== text) problems.push(`${rel(f)}: writing the parsed file again gives different bytes`);
    for (const m of validateRecord(rec, cat)) problems.push(`${rel(f)}: ${m}`);
    for (const e of rec.entries) {
      const def = cat.def(get(e, 'record'), get(e, 'kind'));
      if (!def) continue;
      const have = e.header.map(h => h.key), want = def.order.filter(k => have.includes(k));
      if (have.join() !== want.join()) problems.push(`${rel(f)}: entry ${numberOf(e)} header keys are not in the writer's order (${have.join(', ')} against ${want.join(', ')})`);
      if (e.header.some(h => h.raw !== `${h.key}: ${h.value}` && !(h.value === '' && h.raw === `${h.key}:`))) problems.push(`${rel(f)}: entry ${numberOf(e)} has a header line that is not "key: value"`);
    }
  }
  return problems;
});

// 3. refusals
section(3, 'refusals: a duplicate key, an undeclared property, the old report kind and a duplicate item field are refused, each naming the key', () => {
  const problems = [], refused = (name, text, want) => {
    let errs;
    try { errs = validateRecord(parseRecord(text), cat); } catch (e) { errs = [e.message]; }
    if (!errs.some(m => m.includes(want))) problems.push(`${name}: expected an error naming ${want}, got ${errs.length ? errs.join(' / ') : 'none'}`);
  };
  const addAfter = (text, anchor, line) => { if (!text.includes(anchor)) throw new Error(`anchor "${anchor}" not found`); return text.replace(anchor, anchor + '\n' + line); };
  const origin = read('templates/examples/change-ledger/origin.md');
  const summaryLine = origin.split('\n').find(l => l.startsWith('summary: '));
  refused('kind twice', addAfter(origin, summaryLine, 'kind: origin'), '"kind"');
  refused('undeclared property', addAfter(origin, summaryLine, 'bogus: 1'), '"bogus"');
  const report = read('templates/examples/research/report.md');
  refused('old report kind', addAfter(report, report.split('\n').find(l => l.startsWith('basis: ')), 'kind: supplied'), '"kind"');
  refused('undeclared value', report.replace(/^basis: .*$/m, 'basis: guessed'), '"basis"');
  const seq = read('templates/examples/idea/sequence.md'), r1 = seq.split('\n').find(l => l.startsWith('result: '));
  refused('duplicate item field', seq.replace(r1, r1 + '\n' + r1), '"result"');
  refused('unknown record', origin.replace('record: change-ledger', 'record: nowhere'), 'nowhere');
  refused('unknown kind', origin.replace('kind: origin', 'kind: invented'), 'invented');
  refused('missing fixed key', origin.replace(/^session: .*\n/m, ''), '"session"');
  return problems;
});

// 4. numbering and versions
section(4, 'numbering and versions: ledger entries get 1, 2, 3; the next idea artifact entry is version 4; refusals', () => {
  const problems = [], def = cat.def('change-ledger', 'evidence');
  let text = null;
  const nums = [];
  for (let i = 0; i < 3; i++) { const r = appendEntry(cat, text, {...sampleSpec(def), target: {change: 'c1'}}); text = r.text; nums.push(r.number); }
  if (nums.join() !== '1,2,3') problems.push(`ledger numbers are ${nums.join()}, expected 1,2,3`);
  if (!text.startsWith('# Change ledger · change c1 · `openspec/changes/c1/ledger.md`\n\n---\n\n# 1 · evidence')) problems.push('new file title or first heading is not the one the run examples use');
  if (parseRecord(text).entries.map(numberOf).join() !== '1,2,3') problems.push('numbers do not read back as 1,2,3');
  const idea = read('templates/examples/idea-run.md'), r4 = appendEntry(cat, idea, sampleSpec(cat.def('idea', 'intent')));
  if (r4.number !== 4) problems.push(`next idea artifact version is ${r4.number}, expected 4 (versions 1 to 3 in idea-run.md)`);
  if (!r4.text.includes('\n---\n\n# version 4 · intent · a.action / a route\n')) problems.push('the version heading is not "# version 4 · intent · …"');
  if (serializeRecord(parseRecord(r4.text)) !== r4.text) problems.push('the appended idea file does not round-trip');
  const fresh = appendEntry(cat, null, sampleSpec(cat.def('idea', 'sequence')));
  if (fresh.number !== 1 || !fresh.text.startsWith('# Idea artifact · idea sample · `ideas/sample/idea.md`')) problems.push('a new idea artifact does not start at version 1 with its title');
  const single = appendEntry(cat, null, sampleSpec(cat.def('follow-ups', 'follow-up')));
  if (single.text.includes('---') || single.text.startsWith('#')) problems.push('a follow-up file must be the entry alone, with no title or heading');
  // refusals of the writer
  const bad = (name, spec, want, existing = null) => { try { appendEntry(cat, existing, spec); problems.push(`${name}: not refused`); } catch (e) { if (!e.message.includes(want)) problems.push(`${name}: refused, but the message "${e.message}" does not name ${want}`); } };
  const ok = sampleSpec(def);
  bad('line break', {...ok, fields: {...ok.fields, summary: 'a\nb'}}, 'summary');
  bad('missing field', {...ok, fields: {...ok.fields, session: undefined}}, 'session');
  bad('undeclared property', {...ok, props: {...ok.props, bogus: 'x'}}, 'bogus');
  bad('fixed key as property', {...ok, props: {...ok.props, kind: 'x'}}, 'kind');
  bad('undeclared value', {...sampleSpec(cat.def('research', 'report')), props: {basis: 'guessed'}}, 'basis');
  bad('no target', {...ok, target: {}}, 'change');
  bad('unknown entry', {...ok, kind: 'nonsense'}, 'nonsense');
  return problems;
});

// 5. change branch read
section(5, 'change branch read: ledgers on unmerged local and published-only branches are read without a checkout', () => {
  const problems = [], repo = scratchRepo('s5');
  commitFile(repo, 'README.md', 'scratch\n');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['remote', 'set-head', 'origin', 'main']);
  const branchWith = (name, push) => { git(repo, ['switch', '-q', '-c', `change/${name}`]); commitFile(repo, `openspec/changes/${name}/ledger.md`, ledgerFor(name)); if (push) git(repo, ['push', '-q', 'origin', `change/${name}`]); git(repo, ['switch', '-q', 'main']); };
  branchWith('x', true);                               // local and published, then a newer local commit
  git(repo, ['switch', '-q', 'change/x']); const xLocal = commitFile(repo, 'openspec/changes/x/note.md', 'more\n'); git(repo, ['switch', '-q', 'main']);
  branchWith('y', true); git(repo, ['branch', '-q', '-D', 'change/y']);   // published only
  branchWith('z', false); git(repo, ['merge', '-q', '--ff-only', 'change/z']);   // merged
  git(repo, ['switch', '-q', '-c', 'archive/change/w']); commitFile(repo, 'openspec/changes/w/ledger.md', ledgerFor('w')); git(repo, ['push', '-q', 'origin', 'archive/change/w']); git(repo, ['switch', '-q', 'main']);
  commitFile(repo, 'openspec/changes/archive/2026-01-05-q/ledger.md', ledgerFor('q'), 'archive q');
  commitFile(repo, 'openspec/changes/v/ledger.md', ledgerFor('v'), 'a change folder on the default ref, no branch');   // round 3: not active, not read
  branchWith('b', false); git(repo, ['branch', '-q', 'archive/change/b', 'change/b']);   // round 3: both branches -> active
  git(repo, ['branch', '-q', 'archive/change/m', 'change/z']);   // an archive branch alone (its change/ branch removed) -> withdrawn
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['fetch', '-q', 'origin']);   // the default ref is the published main
  // a dirty working tree and index, to prove the readers leave them alone
  writeFileSync(join(repo, 'untracked.txt'), 'u\n'); writeFileSync(join(repo, 'staged.txt'), 's\n'); git(repo, ['add', 'staged.txt']);
  const snap = () => [g(repo, 'status', '--porcelain=v2', '--branch'), g(repo, 'ls-files', '-s'), g(repo, 'rev-parse', 'HEAD'), g(repo, 'symbolic-ref', 'HEAD')].join('\n');
  const before = snap();
  const bs = changeBranches(repo), by = Object.fromEntries(bs.map(b => [b.name, b]));
  if (bs.map(b => b.name).join() !== 'b,x,y,z') problems.push(`change branches are ${bs.map(b => b.name).join()}, expected b,x,y,z (archive/change/w is not one)`);
  if (!by.x?.local || !by.x?.published || !by.x?.differ || by.x?.merged) problems.push(`x: expected local and published tips that differ, unmerged: ${JSON.stringify(by.x)}`);
  if (by.y?.local !== null || !by.y?.published || by.y?.merged) problems.push(`y: expected a published-only unmerged branch: ${JSON.stringify(by.y)}`);
  if (!by.z?.merged) problems.push('z: expected merged');
  const rx = readChangeFile(repo, 'x', 'ledger.md'), ry = readChangeFile(repo, 'y', 'ledger.md');
  if (rx.map(r => r.source).join() !== 'local,published') problems.push(`x ledger is read from ${rx.map(r => r.source).join()}, expected local,published (they differ)`);
  if (rx[0]?.tip !== xLocal || rx.some(r => r.text !== ledgerFor('x'))) problems.push('x ledger read has the wrong tip or text');
  if (ry.length !== 1 || ry[0].source !== 'published' || ry[0].text !== ledgerFor('y')) problems.push(`y ledger: expected one published read, got ${JSON.stringify(ry.map(r => r.source))}`);
  const rz = readChangeFile(repo, 'z', 'ledger.md');
  if (rz.length !== 1 || rz[0].text !== ledgerFor('z')) problems.push(`z (merged) ledger: ${JSON.stringify(rz.map(r => r.source))}`);
  if (archivedChange(repo, 'q') !== 'openspec/changes/archive/2026-01-05-q') problems.push('archived change q not found');
  if (readChangeFile(repo, 'q', 'ledger.md')[0]?.source !== 'archive') problems.push('q ledger is not read from the archive');
  if (readChangeFile(repo, 'w', 'ledger.md').length) problems.push('archive/change/w was read as change w');
  if (readChangeFile(repo, 'v', 'ledger.md').length) problems.push('the change folder on the default ref (no branch) was read');
  // round 3 (owner, A): withdrawn comes from archive/change/<name>; a folder on the default ref is not active; both branches -> active
  const ab = archiveBranches(repo);
  if (ab.map(b => b.name).join() !== 'b,m,w' || !ab.find(b => b.name === 'w')?.local || !ab.find(b => b.name === 'w')?.published || !ab.find(b => b.name === 'b')?.local || ab.find(b => b.name === 'm')?.published) problems.push(`archive branches are ${JSON.stringify(ab)}, expected b (local), m (local), w (local and published)`);
  const stateOf = n => loadChange(repo, n).state;
  const states = Object.fromEntries(['q', 'v', 'w', 'x', 'y', 'z', 'b', 'm', 'nope'].map(n => [n, stateOf(n)]));
  if (JSON.stringify(states) !== JSON.stringify({q: 'archived', v: 'unknown', w: 'withdrawn', x: 'active', y: 'active', z: 'unknown', b: 'active', m: 'withdrawn', nope: 'unknown'})) problems.push(`change states are ${JSON.stringify(states)}`);
  const lw = loadChange(repo, 'w');
  if (lw.origin !== null || lw.completed || lw.reads.length) problems.push(`a withdrawn change's ledger was read: ${JSON.stringify(lw)}`);
  const names = changeNames(repo).join();
  if (names !== 'b,m,q,w,x,y,z') problems.push(`change names are ${names}, expected b,m,q,w,x,y,z (withdrawn included, the folder-only v not)`);
  if (readAt(repo, 'main', 'nope.md') !== null) problems.push('readAt of a missing path is not null');
  if (listAt(repo, 'change/x', 'openspec/changes/x').join() !== 'openspec/changes/x/ledger.md,openspec/changes/x/note.md') problems.push('listAt of change/x is wrong');
  if (defaultRef(repo) !== 'origin/main') problems.push('default ref is not origin/main from refs/remotes/origin/HEAD');
  if (branchTip(repo, 'change/y').source !== 'published') problems.push('branchTip of a published-only branch is not published');
  const nodef = scratchRepo('s5-nodefault'); commitFile(nodef, 'a', 'a');
  try { changeBranches(nodef); problems.push('no default branch: not refused'); } catch (e) { if (!/default branch unknown/.test(e.message)) problems.push(`no default branch: wrong message "${e.message}"`); }
  if (snap() !== before) problems.push('status, index or HEAD changed during the reads');
  return problems;
});

// 6. guarded commit
section(6, 'guarded commit: a moved tip is retried, a same-path write is a conflict, a clone with only origin/ideas starts no new root, a checked-out branch is refused', () => {
  const problems = [], repo = scratchRepo('s6'), draft = (r, p, text) => { mkdirSync(join(r, dirname(p)), {recursive: true}); writeFileSync(join(r, p), text); };
  commitFile(repo, 'README.md', 'scratch\n'); git(repo, ['push', '-q', 'origin', 'main']);
  const files = (r, ref) => listAt(r, ref, 'ideas').sort().join();
  // retry: another commit lands on ideas between our commit object and our ref update
  draft(repo, 'ideas/a/idea.md', 'A\n'); draft(repo, 'ideas/b/idea.md', 'B\n');
  const first = commitFiles({repo, branch: 'ideas', paths: ['ideas/a/idea.md'], message: 'first\n'});
  if (first.parent !== null || first.attempts !== 1) problems.push(`the first commit on a new branch should have no parent and take one attempt: ${JSON.stringify(first)}`);
  let other;
  const r1 = commitFiles({repo, branch: 'ideas', paths: ['ideas/b/idea.md'], message: 'second\n\nbody line\n', beforeUpdate: ({attempt}) => {
    if (attempt === 1) { draft(repo, 'ideas/c/idea.md', 'C\n'); other = commitFiles({repo, branch: 'ideas', paths: ['ideas/c/idea.md'], message: 'other session\n'}).commit; } } });
  if (r1.attempts !== 2) problems.push(`retry: expected 2 attempts, got ${r1.attempts}`);
  if (r1.parent !== other || g(repo, 'rev-parse', 'refs/heads/ideas^') !== other) problems.push('retry: the result is not a child of the commit that moved the tip');
  if (files(repo, 'refs/heads/ideas') !== 'ideas/a/idea.md,ideas/b/idea.md,ideas/c/idea.md') problems.push(`retry: ideas holds ${files(repo, 'refs/heads/ideas')}`);
  if (g(repo, 'log', '-1', '--format=%B', 'refs/heads/ideas').trim() !== 'second\n\nbody line') problems.push('retry: the commit message was changed');
  if (commitFiles({repo, branch: 'ideas', paths: ['ideas/b/idea.md'], message: 'again\n'}).unchanged !== true) problems.push('an unchanged path should commit nothing');
  // conflict: another session writes the same path with other content
  draft(repo, 'ideas/d/idea.md', 'draft D\n');
  const tipBefore = g(repo, 'rev-parse', 'refs/heads/ideas');
  let err = null, theirs;
  try {
    commitFiles({repo, branch: 'ideas', paths: ['ideas/d/idea.md'], message: 'mine\n', beforeUpdate: ({attempt}) => {
      if (attempt === 1) { draft(repo, 'ideas/d/idea.md', 'their D\n'); theirs = commitFiles({repo, branch: 'ideas', paths: ['ideas/d/idea.md'], message: 'theirs\n'}).commit; draft(repo, 'ideas/d/idea.md', 'draft D\n'); } } });
  } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/d/idea.md')) problems.push(`conflict: expected a ConflictError naming ideas/d/idea.md, got ${err?.message ?? 'success'}`);
  if (readFileSync(join(repo, 'ideas/d/idea.md'), 'utf8') !== 'draft D\n') problems.push('conflict: the draft changed');
  if (g(repo, 'rev-parse', 'refs/heads/ideas') !== theirs || theirs === tipBefore) problems.push('conflict: the branch is not as the other session left it');
  // round 3: a file another session changed and then changed back still counts as touched (P's rule: rebuild only when the new commits touch none of the paths)
  draft(repo, 'ideas/f/idea.md', 'F0\n'); commitFiles({repo, branch: 'ideas', paths: ['ideas/f/idea.md'], message: 'f0\n'});
  draft(repo, 'ideas/f/idea.md', 'F mine\n');
  const tipF = g(repo, 'rev-parse', 'refs/heads/ideas'); let backTip; err = null;
  try {
    commitFiles({repo, branch: 'ideas', paths: ['ideas/f/idea.md'], message: 'mine f\n', beforeUpdate: ({attempt}) => {
      if (attempt === 1) for (const text of ['F other\n', 'F0\n']) { draft(repo, 'ideas/f/idea.md', text); backTip = commitFiles({repo, branch: 'ideas', paths: ['ideas/f/idea.md'], message: `f ${text.trim()}\n`}).commit; }
      draft(repo, 'ideas/f/idea.md', 'F mine\n'); } });
  } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/f/idea.md')) problems.push(`changed and changed back: expected a ConflictError naming ideas/f/idea.md, got ${err?.message ?? 'success'}`);
  if (!backTip || g(repo, 'rev-parse', 'refs/heads/ideas') !== backTip || backTip === tipF) problems.push('changed and changed back: the branch is not as the other session left it');
  if (readFileSync(join(repo, 'ideas/f/idea.md'), 'utf8') !== 'F mine\n') problems.push('changed and changed back: the draft changed');
  // round 3: another session writing the same content to a path we also write is a touch too
  draft(repo, 'ideas/g/idea.md', 'same\n'); err = null;
  try { commitFiles({repo, branch: 'ideas', paths: ['ideas/g/idea.md'], message: 'mine g\n', beforeUpdate: ({attempt}) => { if (attempt === 1) commitFiles({repo, branch: 'ideas', paths: ['ideas/g/idea.md'], message: 'theirs g\n'}); } }); } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/g/idea.md')) problems.push(`same content written by another session: expected a ConflictError, got ${err?.message ?? 'success'}`);
  // a clone that has only origin/ideas: the parent is that tip, no new root
  git(repo, ['push', '-q', 'origin', 'ideas']);
  const clone = scratchClone(join(tmp, 's6.git'), 's6-clone');
  if (revParseLocal(clone, 'refs/heads/ideas')) problems.push('clone: expected no local ideas branch');
  draft(clone, 'ideas/e/idea.md', 'E\n');
  const rc = commitFiles({repo: clone, branch: 'ideas', paths: ['ideas/e/idea.md'], message: 'from the clone\n'});
  const pub = g(clone, 'rev-parse', 'refs/remotes/origin/ideas');
  if (rc.parent !== pub || g(clone, 'rev-parse', 'refs/heads/ideas^') !== pub) problems.push('clone: the parent is not the origin/ideas tip');
  if (g(clone, 'rev-list', '--max-parents=0', 'refs/heads/ideas').split('\n').length !== 1) problems.push('clone: a new root commit was created');
  if (!files(clone, 'refs/heads/ideas').includes('ideas/a/idea.md') || !files(clone, 'refs/heads/ideas').includes('ideas/e/idea.md')) problems.push('clone: the new commit lost earlier files');
  // a branch checked out in a worktree is refused, and no ref moves
  git(repo, ['branch', '-q', 'change/x', 'main']); const wt = join(tmp, 's6-wt'); git(repo, ['worktree', 'add', '-q', wt, 'change/x']);
  draft(repo, 'f.md', 'f\n');
  for (const [name, b, where] of [['linked worktree', 'change/x', wt], ['main worktree', 'main', repo]]) {
    const before = g(repo, 'rev-parse', `refs/heads/${b}`);
    try { commitFiles({repo, branch: b, paths: ['f.md'], message: 'no\n'}); problems.push(`${name}: not refused`); }
    catch (e) { if (!e.message.includes(where)) problems.push(`${name}: the message does not name ${where}: ${e.message}`); }
    if (g(repo, 'rev-parse', `refs/heads/${b}`) !== before) problems.push(`${name}: a ref moved`);
  }
  try { commitFiles({repo, branch: 'ideas', paths: ['missing.md'], message: 'x\n'}); problems.push('a missing path was not refused'); } catch (e) { if (!/missing\.md/.test(e.message)) problems.push('missing path: message does not name it'); }
  return problems;
});

// 7. publish retry
section(7, 'publish retry: a rejected push is fetched, rebuilt and pushed without force; conflicts, hook refusals and outside remotes stop', () => {
  const problems = [], publish = (repo, extra = {}) => publishBranch({repo, remote: 'origin', beforePush: ({repo: r, remote}) => pushGuard(r, remote), ...extra});
  const draft = (r, p, text) => { mkdirSync(join(r, dirname(p)), {recursive: true}); writeFileSync(join(r, p), text); };
  const as = (name, fn) => { const keepEnv = [process.env.GIT_AUTHOR_NAME, process.env.GIT_AUTHOR_EMAIL, process.env.GIT_AUTHOR_DATE]; Object.assign(process.env, {GIT_AUTHOR_NAME: name, GIT_AUTHOR_EMAIL: `${name.toLowerCase()}@example.invalid`}); try { return fn(); } finally { process.env.GIT_AUTHOR_NAME = keepEnv[0]; process.env.GIT_AUTHOR_EMAIL = keepEnv[1]; if (keepEnv[2] === undefined) delete process.env.GIT_AUTHOR_DATE; else process.env.GIT_AUTHOR_DATE = keepEnv[2]; } };
  const commitIdeas = (repo, path, text, msg) => { draft(repo, path, text); return commitFiles({repo, branch: 'ideas', paths: [path], message: msg}); };
  const seed = scratchRepo('s7seed'), shared = join(tmp, 's7seed.git');
  commitFile(seed, 'README.md', 'seed\n'); git(seed, ['push', '-q', 'origin', 'main']);
  commitIdeas(seed, 'ideas/seed.md', 'seed\n', 'seed ideas\n'); git(seed, ['push', '-q', 'origin', 'refs/heads/ideas:refs/heads/ideas']);
  const A = scratchClone(shared, 's7a', {origin: shared}), B = scratchClone(shared, 's7b', {origin: shared});
  // retry: B publishes first; A's push is rejected, fetched, rebuilt and pushed
  commitIdeas(B, 'ideas/b.md', 'B\n', 'from B\n'); const rb = publish(B);
  if (rb.attempts !== 1 || rb.rebuilt !== 0) problems.push(`B: a fast-forward publish should take one attempt: ${JSON.stringify(rb)}`);
  process.env.GIT_AUTHOR_DATE = '1700000000 +0100';
  const mineBefore = as('Alice', () => commitIdeas(A, 'ideas/a.md', 'A\n', 'from A\n\nsecond paragraph\n').commit);
  delete process.env.GIT_AUTHOR_DATE;
  const bTip = g(shared, 'rev-parse', 'refs/heads/ideas'), ra = publish(A);
  if (ra.attempts !== 2 || ra.rebuilt !== 1) problems.push(`A: expected 2 attempts and 1 rebuilt commit: ${JSON.stringify(ra)}`);
  const tip = g(shared, 'rev-parse', 'refs/heads/ideas');
  if (g(shared, 'merge-base', '--is-ancestor', bTip, tip) !== '' ) problems.push('A: the remote history was rewritten');
  if (listAt(shared, 'refs/heads/ideas', 'ideas').sort().join() !== 'ideas/a.md,ideas/b.md,ideas/seed.md') problems.push(`A: the remote ideas holds ${listAt(shared, 'refs/heads/ideas', 'ideas').join()}`);
  const info = g(shared, 'log', '-1', '--format=%an|%ae|%ad|%B', '--date=raw', 'refs/heads/ideas');
  if (!info.startsWith('Alice|alice@example.invalid|1700000000 +0100|from A\n\nsecond paragraph')) problems.push(`A: message, author or author date not kept: ${JSON.stringify(info)}`);
  if (g(shared, 'rev-parse', 'refs/heads/ideas^') !== bTip) problems.push('A: the rebuilt commit is not a child of B\'s tip');
  if (g(A, 'rev-parse', 'refs/heads/ideas') !== tip || tip === mineBefore) problems.push('A: the local branch is not the rebuilt tip');
  // same path: B publishes ideas/same.md, A (stale) changes it too
  commitIdeas(B, 'ideas/same.md', 'B same\n', 'B same\n'); publish(B);
  const aLocal = commitIdeas(A, 'ideas/same.md', 'A same\n', 'A same\n').commit, remoteBefore = g(shared, 'rev-parse', 'refs/heads/ideas');
  let err = null; try { publish(A); } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/same.md')) problems.push(`conflict: expected a ConflictError naming ideas/same.md, got ${err?.message ?? 'success'}`);
  if (g(shared, 'rev-parse', 'refs/heads/ideas') !== remoteBefore) problems.push('conflict: the remote moved');
  if (g(A, 'rev-parse', 'refs/heads/ideas') !== aLocal) problems.push('conflict: the local commits changed');
  // round 3: a path the remote changed and changed back is touched, so the publish stops (P's rule; the blobs are equal at both ends)
  const E = scratchClone(shared, 's7e', {origin: shared}), F = scratchClone(shared, 's7f', {origin: shared});
  commitIdeas(E, 'ideas/back.md', 'V0\n', 'back V0\n'); publish(E); git(F, ['fetch', '-q', 'origin']);
  const fLocal = commitIdeas(F, 'ideas/back.md', 'V1\n', 'back V1 from F\n').commit;
  commitIdeas(E, 'ideas/back.md', 'V9\n', 'back V9\n'); commitIdeas(E, 'ideas/back.md', 'V0\n', 'back V0 again\n'); publish(E);
  const eRemote = g(shared, 'rev-parse', 'refs/heads/ideas'); err = null; try { publish(F); } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/back.md')) problems.push(`changed and changed back: expected a ConflictError naming ideas/back.md, got ${err?.message ?? 'success'}`);
  if (g(shared, 'rev-parse', 'refs/heads/ideas') !== eRemote || g(F, 'rev-parse', 'refs/heads/ideas') !== fLocal) problems.push('changed and changed back: the remote or the local commits moved');
  // a fresh clone with only origin/ideas commits and publishes: a fast-forward
  const C = scratchClone(shared, 's7c', {origin: shared}); const cBefore = g(shared, 'rev-parse', 'refs/heads/ideas');
  commitIdeas(C, 'ideas/c.md', 'C\n', 'from C\n'); const rc = publish(C);
  if (rc.attempts !== 1 || g(shared, 'rev-parse', 'refs/heads/ideas^') !== cBefore) problems.push(`C: not a fast-forward publish: ${JSON.stringify(rc)}`);
  // histories with no common commit: disjoint paths are rebuilt and published, the same path is a conflict
  const shared2 = bareRepo('s7-two.git'), mk = name => { const r = scratchRepo(name); git(r, ['remote', 'set-url', 'origin', shared2]); return r; };
  const D1 = mk('s7d1'), D2 = mk('s7d2'), D3 = mk('s7d3');
  commitIdeas(D1, 'ideas/x.md', 'X\n', 'D1 root\n'); publish(D1);
  commitIdeas(D2, 'ideas/y.md', 'Y\n', 'D2 root\n'); const r2 = publish(D2);
  if (r2.attempts !== 2 || r2.rebuilt !== 1 || listAt(shared2, 'refs/heads/ideas', 'ideas').sort().join() !== 'ideas/x.md,ideas/y.md') problems.push(`no merge base, disjoint paths: ${JSON.stringify(r2)}, remote holds ${listAt(shared2, 'refs/heads/ideas', 'ideas').join()}`);
  if (g(shared2, 'rev-list', '--max-parents=0', 'refs/heads/ideas').split('\n').length !== 1) problems.push('no merge base: the remote now has two roots');
  commitIdeas(D3, 'ideas/x.md', 'other X\n', 'D3 root\n'); err = null; try { publish(D3); } catch (e) { err = e; }
  if (!(err instanceof ConflictError) || !err.paths?.includes('ideas/x.md')) problems.push(`no merge base, same path: expected a ConflictError naming ideas/x.md, got ${err?.message ?? 'success'}`);
  // a refusal that is not a rejected fetch-first push is not retried
  const hookRepo = bareRepo('s7-hook.git'); writeFileSync(join(hookRepo, 'hooks/pre-receive'), '#!/bin/sh\necho nope >&2\nexit 1\n', {mode: 0o755});
  const H = scratchRepo('s7h'); git(H, ['remote', 'set-url', 'origin', hookRepo]); commitIdeas(H, 'ideas/h.md', 'H\n', 'H\n');
  let n = 0; err = null; try { publish(H, {beforePush: ({repo, remote}) => { n++; pushGuard(repo, remote); }}); } catch (e) { err = e; }
  if (!err || !/remote rejected|not retried/.test(err.message) || n !== 1) problems.push(`hook refusal: expected one attempt and a stop, got ${n} attempts and "${err?.message ?? 'success'}"`);
  // the push guard: a remote outside the temporary folder is refused before Git runs
  const outside = mkdtempSync(join(tmpdir(), 'outside-')); git(outside, ['init', '--bare', '-q']);
  try {
    const O = scratchRepo('s7o'); commitIdeas(O, 'ideas/o.md', 'O\n', 'O\n'); git(O, ['remote', 'set-url', 'origin', outside]);
    err = null; try { publish(O); } catch (e) { err = e; }
    if (!err || !/push refused/.test(err.message)) problems.push(`push guard: an outside remote was not refused (${err?.message ?? 'success'})`);
    if (git(outside, ['for-each-ref'], {soft: true}).trim() !== '') problems.push('push guard: something reached the outside remote');
    git(O, ['remote', 'set-url', 'origin', 'https://example.invalid/x.git']); err = null; try { publish(O); } catch (e) { err = e; }
    if (!err || !/push refused/.test(err.message)) problems.push('push guard: a URL remote was not refused');
  } finally { rmSync(outside, {recursive: true, force: true}); }
  return problems;
});

// 8. sequence status replay
let replayOutput = '', draftsOutput = '';
section(8, 'sequence status replay: roadmap action-framework at 001383614 (B1, B1b, B3, C1 delivered; P, C2 underway; eleven not started; the dropped item dropped)', () => {
  const problems = [], BASE = '001383614', root = join(K, '..');
  const clone = scratchClone(root, 's8');   // origin is repointed at a bare repository in tmp at once, before any other command
  git(clone, ['switch', '-q', '-C', 'main', BASE]);
  for (const b of git(clone, ['for-each-ref', '--format=%(refname:short)', 'refs/heads/']).split('\n').filter(x => x && x !== 'main')) git(clone, ['branch', '-q', '-D', b]);
  for (const r of git(clone, ['for-each-ref', '--format=%(refname)', 'refs/remotes/']).split('\n').filter(Boolean)) git(clone, ['update-ref', '-d', r]);
  if (g(clone, 'branch', '--format=%(refname:short)') !== 'main') problems.push('clone: expected only the branch main');
  const road = g(clone, 'show', `${BASE}:roadmaps/action-framework/roadmap.md`);
  const items = [];
  for (const m of road.matchAll(/^### ([A-Za-z0-9]+)\. (.+)\n\n- \*\*Status:\*\* (.+)$/gm)) {
    const done = m[3].match(/^Done; \[([^\]]+)\]\(([^)]+)\)/);
    items.push({n: items.length + 1, id: m[1], title: m[2].trim(), change: done?.[1] ?? null, archive: done ? done[2].replace(/^(\.\.\/)+/, '').replace(/\/$/, '') : null});
  }
  if (items.length !== 17) problems.push(`the roadmap has ${items.length} items, expected 17`);
  const draft = (p, text) => { mkdirSync(join(clone, dirname(p)), {recursive: true}); writeFileSync(join(clone, p), text); };
  const withItems = (text, body) => text.replace(/^## Items\n\n/m, `## Items\n\n${body}\n`);
  const seqBody = list => list.map(i => `### ${i.n}. ${i.id}. ${i.title}\nresult: ${i.title}\n${i.dropped ? `dropped: ${i.dropped}\n` : ''}`).join('\n');
  const idea = (slug, list) => {
    let t = appendEntry(cat, null, {...sampleSpec(cat.def('idea', 'intent')), target: {idea: slug}, props: {}}).text;
    t = appendEntry(cat, t, {...sampleSpec(cat.def('idea', 'sequence')), target: {idea: slug}, props: {}}).text;
    const at = t.lastIndexOf('# version 2');
    return t.slice(0, at) + withItems(t.slice(at), seqBody(list));
  };
  draft('ideas/action-framework/idea.md', idea('action-framework', items));
  commitFiles({repo: clone, branch: 'ideas', paths: ['ideas/action-framework/idea.md'], message: 'sequence for action-framework\n'});
  // delivered items: an origin and a completion entry in the archived ledger, committed on main
  const paths = [];
  for (const i of items.filter(x => x.change)) {
    let t = appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change: i.change}, props: {idea: 'action-framework', item: String(i.n)}}).text;
    t = appendEntry(cat, t, {...sampleSpec(cat.def('change-ledger', 'completion')), target: {change: i.change}}).text;
    draft(`${i.archive}/ledger.md`, t); paths.push(`${i.archive}/ledger.md`);
  }
  git(clone, ['add', '--', ...paths]); git(clone, ['commit', '-q', '-m', 'ledgers of the delivered changes']);
  // underway items: origin entries on change branches, never checked out
  for (const [name, id] of [['build-ledger-layer', 'C2'], ['adopt-placement-decision', 'P']]) {
    git(clone, ['branch', '-q', `change/${name}`, 'main']);
    const path = `openspec/changes/${name}/ledger.md`, item = items.find(x => x.id === id);
    draft(path, appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change: name}, props: {idea: 'action-framework', item: String(item.n)}}).text);
    commitFiles({repo: clone, branch: `change/${name}`, paths: [path], message: `origin entry of ${name}\n`});
    rmSync(join(clone, path), {force: true});
  }
  pushGuard(clone, 'origin'); git(clone, ['push', '-q', 'origin', 'refs/heads/change/adopt-placement-decision:refs/heads/change/adopt-placement-decision']);
  git(clone, ['fetch', '-q', 'origin']); git(clone, ['branch', '-q', '-D', 'change/adopt-placement-decision']);
  if (revParseLocal(clone, 'refs/heads/change/adopt-placement-decision') || !revParseLocal(clone, 'refs/remotes/origin/change/adopt-placement-decision')) problems.push('P branch: expected it to exist only as origin/change/adopt-placement-decision');
  if (g(clone, 'rev-parse', '--abbrev-ref', 'HEAD') !== 'main') problems.push('the clone left main');
  // a second, synthetic sequence with a dropped item
  const syn = [{n: 1, id: 'S1', title: 'Kept'}, {n: 2, id: 'S2', title: 'Dropped', dropped: '2026-11-18, not needed'}];
  draft('ideas/synthetic/idea.md', idea('synthetic', syn));
  commitFiles({repo: clone, branch: 'ideas', paths: ['ideas/synthetic/idea.md'], message: 'synthetic sequence\n'});
  const r = sequenceStatus(clone, {defaultRef: 'main'}), seq = r.sequences.find(x => x.idea === 'action-framework'), sy = r.sequences.find(x => x.idea === 'synthetic');
  const want = id => ['B1', 'B1b', 'B3', 'C1'].includes(id) ? 'delivered' : ['P', 'C2'].includes(id) ? 'underway' : 'not started';
  for (const i of items) {
    const got = seq?.items.find(x => x.number === i.n);
    if (got?.status !== want(i.id)) problems.push(`${i.id}: ${got?.status}, expected ${want(i.id)}`);
    if (want(i.id) !== 'not started' && !got?.changes.length) problems.push(`${i.id}: no change named`);
  }
  const cnt = st => seq?.items.filter(x => x.status === st).length;
  if (cnt('delivered') !== 4 || cnt('underway') !== 2 || cnt('not started') !== 11) problems.push(`counts: ${cnt('delivered')} delivered, ${cnt('underway')} underway, ${cnt('not started')} not started`);
  const nameOf = id => seq?.items.find(x => x.number === items.find(y => y.id === id).n)?.changes.map(c => c.name).join();
  if (nameOf('P') !== 'adopt-placement-decision' || nameOf('C2') !== 'build-ledger-layer') problems.push(`underway changes: P ${nameOf('P')}, C2 ${nameOf('C2')}`);
  if (sy?.items.find(x => x.number === 2)?.status !== 'dropped' || sy?.items.find(x => x.number === 1)?.status !== 'not started') problems.push(`synthetic: ${JSON.stringify(sy?.items.map(x => x.status))}`);
  if (!r.ideas?.tip || !seq?.items.every(i => i.changes.every(c => c.reads.every(x => x.tip)))) problems.push('the commits read are not shown');
  // the command prints it and the clone is unchanged by the read
  const before = g(clone, 'for-each-ref', '--format=%(refname) %(objectname)') + g(clone, 'status', '--porcelain', '--untracked-files=no');
  const out = execFileSync('node', [join(K, 'bin/sequence-status.mjs'), '--repo', clone, '--default', 'main'], {encoding: 'utf8'});
  if (before !== g(clone, 'for-each-ref', '--format=%(refname) %(objectname)') + g(clone, 'status', '--porcelain', '--untracked-files=no')) problems.push('sequence-status changed refs or the working tree');
  if (out !== render(r) + '\n') problems.push('the command output differs from the library render');
  const js = JSON.parse(execFileSync('node', [join(K, 'bin/sequence-status.mjs'), '--repo', clone, '--default', 'main', '--idea', 'synthetic', '--json'], {encoding: 'utf8'}));
  if (js.sequences.length !== 1 || js.sequences[0].idea !== 'synthetic') problems.push('--idea and --json did not select one sequence');
  replayOutput = out;
  return problems;
});

// 9. grouped view
section(9, 'grouped view: every row of D8\'s table holds for the examples; the of: grammar; unresolved and external references', () => {
  const problems = [], load = n => ({path: `templates/examples/${n}`, text: read(`templates/examples/${n}`)});
  const cl = buildView([load('change-ledger-run.md')]).files[0];
  const il = buildView([load('idea-ledger-run.md'), load('idea-run.md'), load('research-run.md')]);
  const ledger = il.files[0], art = il.files[1], res = il.files[2];
  const nums = xs => xs.map(c => c.entry).join(',');
  const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); };
  const e = (f, n) => f.entries.find(x => x.number === n);
  eq('evidence by task', cl.evidenceByTask, {1: [4], 2: [5], 3: [6], none: [7]});
  eq('entry 2 is cited by entry 3', nums(e(cl, 2).citedBy), '3');
  for (const n of [4, 5, 6]) eq(`entry ${n} is cited by 8 and 9`, nums(e(cl, n).citedBy), '8,9');
  eq('entry 7 is cited by entry 8', nums(e(cl, 7).citedBy), '8');
  eq('entry 8 is cited by entry 9', nums(e(cl, 8).citedBy), '9');
  eq('change › tasks v1 is cited by entries 2, 3 and 8', nums(cl.external.find(x => x.text === 'change › tasks v1')?.citedBy ?? []), '2,3,8');
  eq('idea › intent v3 is cited by entries 4 and 6', nums(e(art, 3).citedBy), '4,6');
  eq('idea › sequence v2 is cited by entries 3 and 4', nums(e(art, 2).citedBy), '3,4');
  eq('intent v3 supersedes intent v1', [e(art, 3).supersedes, e(art, 1).supersededBy], [['intent v1'], ['intent v3']]);
  // the examples are not corrected by this check: every row held as D8 wrote it
  // review lines, the entry itself, and entries cited from another file
  const c3 = e(cl, 2).citedBy[0];
  if (!c3.header || !c3.lines.includes('plan-faithful')) problems.push(`entry 2 is cited by entry 3's header and its plan-faithful line: ${JSON.stringify(c3)}`);
  if (!art.entries.every(x => x.citedBy.every(c => c.path !== art.path))) problems.push('a version is listed as cited by itself');
  if (e(res, 3).supersedes.length) problems.push('report 3 names no earlier report (Supersedes: none)');
  // the grammar
  const g1 = parseOf('change › specs v1, tasks v1, drafts v1 against proposal v1, design v1; idea › intent v3');
  eq('names carry and trailing words are kept', [g1[0].refs.map(r => r.text), g1[0].tail, g1[1].refs.map(r => r.text)], [['change › specs v1', 'change › tasks v1', 'change › drafts v1'], 'against proposal v1, design v1', ['idea › intent v3']]);
  eq('research list takes the name before it', parseOf('research › plan 2, report 3')[0].refs.map(r => [r.name, r.entry]), [['plan', 2], ['report', 3]]);
  eq('plural names and bare numbers', parseOf('research › reports 1, 3')[0].refs.map(r => [r.name, r.entry]), [['report', 1], ['report', 3]]);
  eq('trailing words after a version', parseOf('change › tasks v1 task 3')[0].tail, 'task 3');
  eq('entry list with a ledger, ranges and a note', (s => [s.ledger, s.numbers, s.notes])(parseOf('idea-ledger entries 2 to 4, 6 (why)')[0]), ['idea-ledger', [2, 3, 4, 6], ['why']]);
  eq('en dash range, no ledger', (s => [s.ledger, s.numbers])(parseOf('entries 4–6')[0]), [null, [4, 5, 6]]);
  eq('a note holding a comma', (s => [s.numbers, s.notes])(parseOf('entry 8 (review.delivery, the outcome-evidenced line)')[0]), [[8], ['review.delivery, the outcome-evidenced line']]);
  eq('review line', parseOf('review 3 line 2')[0], {type: 'line', entry: 3, line: '2'});
  eq('anything else is text', parseOf('the delivery at d8e4f21')[0], {type: 'text', text: 'the delivery at d8e4f21'});
  eq('a bad entry list is text, not an error', parseOf('entries four')[0].type, 'text');
  eq('unresolved text is listed on the entry', e(cl, 8).unresolved.includes('the delivery at d8e4f21'), true);
  // supersession from a Supersedes section
  const sup = buildView([{path: 'r.md', text: read('templates/examples/research-run.md').replace(/(# 3 · report[\s\S]*?## Supersedes\n)none/, '$1report 1')}]).files[0];
  eq('a report that names an earlier one supersedes it', [e(sup, 3).supersedes, e(sup, 1).supersededBy], [['report 1'], ['report 3']]);
  // a view of two files resolves references across them
  if (ledger.external.some(x => x.text === 'idea › intent v1')) problems.push('idea › intent v1 should resolve to idea-run.md');
  return problems;
});

// 10. follow-ups across branches and clones
section(10, 'follow-ups: add in a worktree, commit with commitFiles, list from main and a second clone, every filter, every verb changes only its header lines', () => {
  const problems = [], repo = scratchRepo('s10'), wt = join(tmp, 's10-wt'), O = {defaultRef: 'main'}, bareDir = join(tmp, 's10.git');
  commitFile(repo, 'README.md', 'scratch\n'); git(repo, ['push', '-q', 'origin', 'main']);
  commitFile(repo, 'openspec/changes/archive/2026-01-01-old-done/proposal.md', 'archived\n');   // an archived change at the default ref
  git(repo, ['branch', '-q', 'archive/change/gone', 'main']);   // round 3: a withdrawn change (its change/ branch is gone)
  git(repo, ['worktree', 'add', '-q', '-b', 'change/x', wt]);
  commitFile(wt, 'openspec/changes/x/ledger.md', ledgerFor('x'), 'origin of x');   // change x is active: an unmerged branch with its own commit
  const note = HEADINGS.map(h => `## ${h}\n${h === 'Primary target' ? 'a target' : 'text'}\n`).join('\n');
  const hdr = {action: 'a.b', route: 'r', session: 's', source: 'src', purpose: 'p', base: 'abc1234', date: '2026-11-18'};
  const add = (where, target, slug, owner, extra = {}) => addFollowUp({repo: where, for: target, slug, summary: `about ${slug}`, noteText: note, owner, header: {...hdr, ...extra}, opts: O}).id;
  const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); };
  const ids = l => l.map(x => x.id).sort();
  // the ideas branch holds a live idea and a closed idea
  const ideaFiles = (slug, closing) => {
    let idea = appendEntry(cat, null, {...sampleSpec(cat.def('idea', 'intent')), target: {idea: slug}, props: {}}).text, led = null;
    if (closing) led = appendEntry(cat, null, {...sampleSpec(cat.def('idea-ledger', 'disposition')), target: {idea: slug}, props: {outcome: closing, target: 'none'}}).text;
    mkdirSync(join(repo, `ideas/${slug}`), {recursive: true}); writeFileSync(join(repo, `ideas/${slug}/idea.md`), idea);
    if (led) writeFileSync(join(repo, `ideas/${slug}/ledger.md`), led);
    return [`ideas/${slug}/idea.md`, ...(led ? [`ideas/${slug}/ledger.md`] : [])];
  };
  commitFiles({repo, branch: 'ideas', paths: [...ideaFiles('live', null), ...ideaFiles('shut', 'withdrawn')], message: 'two ideas\n'});
  // add in the worktree: no owner words -> unconfirmed; the main checkout cannot see the draft (G10)
  const f1 = add(wt, 'change old-done', 'one', null, {change: 'x'});
  if (listFollowUps({repo: wt, filters: {unconfirmed: true}, opts: O}).length !== 1 || !listFollowUps({repo: wt, opts: O})[0].uncommitted) problems.push('the draft is not listed as uncommitted in its worktree');
  eq('main sees the worktree draft before the commit, marked uncommitted with its checkout', listFollowUps({repo, opts: O}).map(x => [x.uncommitted, x.checkout]), [[true, wt]]);   // round 3, B (G10 closed)
  const more = [['idea shut', 'two', 'yes'], ['idea ghost', 'three', 'yes'], ['new idea: a thing', 'four', 'yes'], ['change x', 'five', 'yes'], ['idea live', 'six', 'yes'], ['idea live', 'seven', null], ['change old-done', 'eight', 'yes'], ['change gone', 'nine', 'yes']];
  const id = {one: f1}; for (const [t, slug, owner] of more) id[slug] = add(wt, t, slug, owner, slug === 'six' ? {idea: 'live'} : {});
  const paths = Object.values(id).map(i => `follow-ups/${i}.md`);
  commitFiles({repo: wt, branch: 'ideas', paths, message: 'follow-ups from change/x\n'});
  const L = (r, f = {}) => ids(listFollowUps({repo: r, filters: f, opts: O}));
  eq('main lists all committed, none uncommitted', [L(repo).length, listFollowUps({repo, opts: O}).some(x => x.uncommitted)], [9, false]);
  eq('--unconfirmed from the main checkout', L(repo, {unconfirmed: true}), ids([{id: id.one}, {id: id.seven}]));
  eq('--for', L(repo, {for: 'idea live'}), [id.six]);                         // seven is unconfirmed, so not open
  eq('--for a change', L(repo, {for: 'change x'}), [id.five]);
  eq('--origin', L(repo, {origin: 'change x'}), [id.one]);
  eq('--origin idea', L(repo, {origin: 'idea live'}), [id.six]);
  eq('--new-idea', L(repo, {newIdea: true}), [id.four]);
  eq('--orphaned: closed idea, no such idea, archived change, withdrawn change', L(repo, {orphaned: true}), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  // verbs change only the header lines D9 names
  const headerOf = t => t.split('\n## ')[0].split('\n'), bodyOf = t => t.slice(t.indexOf('\n## '));
  const lines = (path) => readFileSync(path, 'utf8');
  const changed = (before, after) => { const a = headerOf(before), b = headerOf(after); if (a.length !== b.length) return ['length']; return a.flatMap((l, i) => l === b[i] ? [] : [l.split(':')[0]]); };
  const before1 = git(repo, ['show', `refs/heads/ideas:follow-ups/${id.one}.md`]);
  const r1 = pointFollowUp({repo, id: id.one, destination: 'idea live', owner: 'point it at live', date: '2026-11-19', opts: O}), p1 = lines(r1.path);
  eq('point: copied the committed file; header lines changed', [r1.copied, changed(before1, p1)], [true, ['authority', 'for', 'status', 'note']]);
  if (bodyOf(p1) !== bodyOf(before1)) problems.push('point changed the body');
  if (!p1.includes('authority: point it at live') || !p1.includes('status: open') || !p1.includes('note: pointed from change old-done to idea live on 2026-11-19: "point it at live"')) problems.push(`point: header is ${headerOf(p1).filter(l => /^(authority|status|note|for):/.test(l)).join(' | ')}`);
  const p1b = lines(pointFollowUp({repo, id: id.one, destination: 'idea live', owner: 'again', opts: O}).path);
  eq('pointing at the same target adds no clause and keeps the authority', [headerOf(p1b).find(l => l.startsWith('note:')), headerOf(p1b).find(l => l.startsWith('authority:'))], [headerOf(p1).find(l => l.startsWith('note:')), 'authority: point it at live']);
  const p1c = lines(pointFollowUp({repo, id: id.one, destination: 'new idea: other', owner: 'elsewhere', date: '2026-11-20', opts: O}).path);
  if ((headerOf(p1c).find(l => l.startsWith('note:')).match(/ · /g) ?? []).length !== 1 || !p1c.includes('pointed from idea live to new idea: other on 2026-11-20')) problems.push('a second pointing should append one clause to the one note line (G1)');
  const before2 = git(repo, ['show', `refs/heads/ideas:follow-ups/${id.five}.md`]);
  const r2 = doneFollowUp({repo, id: id.five, by: 'change x', ref: 'entry 3', opts: O}), p2 = lines(r2.path);
  eq('done: header lines changed', changed(before2, p2), ['status', 'note']);
  if (bodyOf(p2) !== bodyOf(before2) || !p2.includes('status: done') || !p2.includes('note: done: change x, entry 3')) problems.push('done: body or header wrong');
  const before3 = git(repo, ['show', `refs/heads/ideas:follow-ups/${id.four}.md`]);
  const p3 = lines(dropFollowUp({repo, id: id.four, owner: 'not worth it', opts: O}).path);
  eq('drop: header lines changed', changed(before3, p3), ['status', 'note']);
  if (bodyOf(p3) !== bodyOf(before3) || !p3.includes('status: dropped') || !p3.includes('note: dropped: "not worth it"')) problems.push('drop: body or header wrong');
  for (const [name, fn] of [['point', () => pointFollowUp({repo, id: id.four, destination: 'idea live', owner: 'x', opts: O})], ['done', () => doneFollowUp({repo, id: id.five, by: 'change x', ref: 'r', opts: O})], ['drop', () => dropFollowUp({repo, id: id.four, owner: 'x', opts: O})], ['point with no words', () => pointFollowUp({repo, id: id.six, destination: 'idea live', owner: '', opts: O})], ['an unknown id', () => dropFollowUp({repo, id: 'no-such', owner: 'x', opts: O})], ['a bad target', () => pointFollowUp({repo, id: id.six, destination: 'nowhere', owner: 'x', opts: O})]])
    { try { fn(); problems.push(`${name}: not refused`); } catch { /* refused */ } }
  eq('the draft now differs from the committed file', listFollowUps({repo, opts: O}).filter(x => x.uncommitted).map(x => x.id).sort(), ids([{id: id.one}, {id: id.five}, {id: id.four}]));
  // filters after the verbs (drafts count): one is now for a new idea, five is done, four is dropped
  eq('--new-idea after the verbs', L(repo, {newIdea: true}), [id.one]);
  eq('--for a change after done', L(repo, {for: 'change x'}), []);
  eq('--orphaned after the verbs', L(repo, {orphaned: true}), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  // commit the drafts, publish, and list from a second clone that has only origin/ideas
  commitFiles({repo, branch: 'ideas', paths: [id.one, id.five, id.four].map(i => `follow-ups/${i}.md`), message: 'pointed, done, dropped\n'});
  // the worktree's old copies of the three follow-ups now differ from what was committed from the main checkout: listed, with their checkout
  eq('the worktree\'s three stale copies are listed as uncommitted in the worktree', listFollowUps({repo, opts: O}).filter(x => x.uncommitted).map(x => [x.id, x.checkout]).sort(), [id.one, id.five, id.four].map(i => [i, wt]).sort());
  for (const i of [id.one, id.five, id.four]) rmSync(join(wt, 'follow-ups', `${i}.md`));
  if (listFollowUps({repo, opts: O}).some(x => x.uncommitted)) problems.push('after the commit and the removal of the stale copies no draft should differ');
  publishBranch({repo, remote: 'origin', beforePush: ({repo: r, remote}) => pushGuard(r, remote)});
  const clone = scratchClone(bareDir, 's10-clone', {origin: bareDir});
  if (revParseLocal(clone, 'refs/heads/ideas')) problems.push('the second clone should have only origin/ideas');
  eq('the second clone lists all nine', [L(clone).length, listFollowUps({repo: clone, opts: O}).filter(x => x.uncommitted).length], [9, 0]);
  eq('second clone: --unconfirmed', L(clone, {unconfirmed: true}), [id.seven]);
  eq('second clone: --new-idea', L(clone, {newIdea: true}), [id.one]);
  eq('second clone: --orphaned', L(clone, {orphaned: true}), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  eq('second clone: --for idea live', L(clone, {for: 'idea live'}), [id.six]);
  // the command prints the same ids
  const cli = execFileSync('node', [join(K, 'bin/follow-up.mjs'), 'list', '--repo', clone, '--default', 'main', '--orphaned', '--json'], {encoding: 'utf8'});
  eq('the command: --orphaned --json', JSON.parse(cli).map(x => x.id).sort(), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  // ---- drafts across worktrees (round 3, B; Automated Evidence 10): listDrafts, `record.mjs drafts`, `follow-up list`, `sequence-status`
  const wt2 = join(tmp, 's10-wt2'), wt3 = join(tmp, 's10-wt3'), w = (r, p, text) => { mkdirSync(join(r, dirname(p)), {recursive: true}); writeFileSync(join(r, p), text); };
  const node = (script, ...a) => execFileSync('node', [join(K, 'bin', script), ...a], {encoding: 'utf8'});
  let t = readFileSync(join(repo, 'ideas/live/idea.md'), 'utf8');   // a sequence for idea live, committed, so sequence-status has something to print
  t = appendEntry(cat, t, {...sampleSpec(cat.def('idea', 'sequence')), target: {idea: 'live'}, props: {}}).text;
  const at = t.lastIndexOf('# version 2'); t = t.slice(0, at) + t.slice(at).replace(/^## Items\n\n/m, '## Items\n\n### 1. Item one\nresult: one\n\n');
  w(repo, 'ideas/live/idea.md', t); w(repo, 'ideas/live/notes.md', 'v1\n');
  commitFiles({repo, branch: 'ideas', paths: ['ideas/live/idea.md', 'ideas/live/notes.md'], message: 'sequence for live\n'});
  eq('a clean tree: no drafts', listDrafts({repo}).drafts.length, 0);
  git(repo, ['worktree', 'add', '-q', '--detach', wt2]); git(repo, ['worktree', 'add', '-q', '-b', 'change/gone2', wt3]); rmSync(wt3, {recursive: true, force: true});   // wt3: registered, folder missing
  w(repo, 'ideas/live/notes.md', 'v2\n');                      // changed, in the main checkout
  w(wt2, 'ideas/live/deep/extra.md', 'extra\n');               // new, nested, in a detached worktree
  w(wt2, 'follow-ups/notes.txt', 'not a follow-up\n');         // not *.md: ignored
  const ten = add(wt2, 'idea live', 'ten', 'yes');             // a new follow-up draft in wt2
  pointFollowUp({repo: wt2, id: id.six, destination: 'idea shut', owner: 'a', opts: O}); pointFollowUp({repo, id: id.six, destination: 'idea ghost', owner: 'b', opts: O});   // two different drafts of one id
  const name = c => c === repo ? 'main' : c === wt2 ? 'wt2' : c;
  const sum = d => d.drafts.map(x => `${x.kind}|${x.path}|${name(x.checkout)}|${x.branch}|${x.committed}`).sort();
  const dr = listDrafts({repo});
  eq('listDrafts before the commit', sum(dr), [`follow-up|follow-ups/${id.six}.md|main|main|changed`, `follow-up|follow-ups/${id.six}.md|wt2|detached|changed`, `follow-up|follow-ups/${ten}.md|wt2|detached|new`, 'idea|ideas/live/deep/extra.md|wt2|detached|new', 'idea|ideas/live/notes.md|main|main|changed'].sort());
  eq('listDrafts: the checkout it could not read', dr.unreadable.map(u => u.checkout), [wt3]);
  const lst = listFollowUps({repo, opts: O}), six = lst.filter(x => x.id === id.six);
  eq('follow-up list: two different drafts of one id are both listed, each with its checkout', six.map(x => [name(x.checkout), x.for, x.uncommitted]).sort(), [['main', 'idea ghost', true], ['wt2', 'idea shut', true]]);
  eq('follow-up list: a draft from another worktree', lst.filter(x => x.id === ten).map(x => [name(x.checkout), x.status, x.uncommitted]), [['wt2', 'open', true]]);
  const flText = node('follow-up.mjs', 'list', '--repo', repo, '--default', 'main');
  if (!flText.includes(`[uncommitted in ${wt2}]`) || !flText.includes(DRAFTS_LIMIT) || !flText.includes(`not readable: ${wt3}`)) problems.push('follow-up list: the text lacks an uncommitted mark, the host-limit line or the unreadable checkout');
  const seqR = sequenceStatus(repo, O), seqLive = seqR.sequences.find(x => x.idea === 'live');
  eq('sequence-status: the idea\'s drafts are findings and the status is unchanged', [seqLive?.items.map(x => x.status), seqLive?.drafts.map(d => `${d.path}|${name(d.checkout)}`).sort()], [['not started'], ['ideas/live/deep/extra.md|wt2', 'ideas/live/notes.md|main']]);
  const seqText = node('sequence-status.mjs', '--repo', repo, '--default', 'main');
  if (!seqText.includes(`  uncommitted: ideas/live/notes.md in ${repo}`) || !seqText.includes(`  uncommitted: ideas/live/deep/extra.md in ${wt2}`) || !seqText.includes(DRAFTS_LIMIT)) problems.push('sequence-status: the text lacks the finding lines or the host-limit line');
  const before = {text: node('record.mjs', 'drafts', '--repo', repo), json: JSON.parse(node('record.mjs', 'drafts', '--repo', repo, '--json'))};
  if (before.json.drafts.length !== 5 || before.json.unreadable.length !== 1 || before.json.limit !== DRAFTS_LIMIT || !before.text.includes(DRAFTS_LIMIT)) problems.push(`record.mjs drafts before the commit: ${before.json.drafts.length} drafts, ${before.json.unreadable.length} unreadable`);
  // commit them: the other worktrees' copies of the pointed follow-up are dropped (they would be stale), the main checkout's is committed
  for (const d of [wt, wt2]) rmSync(join(d, 'follow-ups', `${id.six}.md`));
  commitFiles({repo, branch: 'ideas', paths: ['ideas/live/notes.md', `follow-ups/${id.six}.md`], message: 'notes and a pointed follow-up\n'});
  commitFiles({repo: wt2, branch: 'ideas', paths: ['ideas/live/deep/extra.md', `follow-ups/${ten}.md`], message: 'from wt2\n'});
  const after = {text: node('record.mjs', 'drafts', '--repo', repo), json: JSON.parse(node('record.mjs', 'drafts', '--repo', repo, '--json'))};
  if (after.json.drafts.length !== 0 || !after.text.startsWith('no uncommitted drafts.') || after.json.unreadable.length !== 1) problems.push(`record.mjs drafts after the commit: ${after.json.drafts.length} drafts`);
  if (listFollowUps({repo, opts: O}).some(x => x.uncommitted) || node('sequence-status.mjs', '--repo', repo, '--default', 'main').includes('uncommitted:')) problems.push('after the commit a follow-up or a finding line is still uncommitted');
  eq('after the commit the pointed id is one row', listFollowUps({repo, opts: O}).filter(x => x.id === id.six).map(x => x.for), ['idea ghost']);
  const bare = scratchRepo('s10-noideas'); w(bare, 'ideas/a/idea.md', 'x\n');
  eq('no ideas branch anywhere: every draft is new', sum(listDrafts({repo: bare})), [`idea|ideas/a/idea.md|${bare}|main|new`]);
  draftsOutput = `$ node bin/record.mjs drafts --repo <scratch>   (before the commit)\n${before.text.split(tmp).join('<tmp>')}\n\n$ node bin/record.mjs drafts --repo <scratch>   (after the commit)\n${after.text.split(tmp).join('<tmp>')}`;
  return problems;
});

// 11. derived states
section(11, 'derived states: every row of D6 has a fixture, and every undetermined result names a gap listed in design-gaps.md', () => {
  const problems = [], same = (name, got, want) => { for (const [k, v] of Object.entries(want)) if (JSON.stringify(got[k]) !== JSON.stringify(v)) problems.push(`${name}: ${k} is ${JSON.stringify(got[k])}, expected ${JSON.stringify(v)} (${JSON.stringify(got)})`); };
  // the gaps listed in design-gaps.md (active change folder, or its archive folder after completion)
  const root = join(K, '..'), cands = [join(root, 'openspec/changes/build-ledger-layer/design-gaps.md'), ...(existsSync(join(root, 'openspec/changes/archive')) ? readdirSync(join(root, 'openspec/changes/archive')).filter(d => d.endsWith('-build-ledger-layer')).map(d => join(root, 'openspec/changes/archive', d, 'design-gaps.md')) : [])];
  const gapFile = cands.find(existsSync), listed = gapFile ? [...readFileSync(gapFile, 'utf8').matchAll(/^## (G\d+)\./gm)].map(m => m[1]) : [];
  if (!gapFile) problems.push('design-gaps.md not found in the change folder or its archive');
  const gapsSeen = new Set(), seenGap = r => { if (r.state === 'undetermined' || r.status === 'undetermined' || r.gap) { gapsSeen.add(r.gap); if (!listed.includes(r.gap)) problems.push(`result names gap ${r.gap}, which design-gaps.md does not list (${listed.join(', ')})`); } return r; };
  // sequence item status
  const item = (n, name, fields = {}) => ({number: n, name, fields});
  const ch = (name, o, completed) => ({name, state: 'active', completed, origin: o === null ? null : {idea: 'i', item: o}, reads: []});
  same('not started', seenGap(itemStatus('i', item(1, 'First'), [ch('c', '2', false), ch('d', null, false)])), {status: 'not started', changes: []});
  same('underway by number', seenGap(itemStatus('i', item(1, 'First'), [ch('c', '1', false)])), {status: 'underway'});
  same('delivered by heading text', seenGap(itemStatus('i', item(1, 'First'), [ch('c', '1. First', true)])), {status: 'delivered'});
  same('another idea does not name it', seenGap(itemStatus('i', item(1, 'First'), [{...ch('c', '1', true), origin: {idea: 'other', item: '1'}}])), {status: 'not started'});
  same('dropped', seenGap(itemStatus('i', item(2, 'Second', {dropped: '2026-01-01, not needed'}), [])), {status: 'dropped'});
  same('dropped but named', seenGap(itemStatus('i', item(2, 'Second', {dropped: 'x'}), [ch('c', '2', false)])), {status: 'dropped', changes: [{name: 'c', state: 'active', completed: false, reads: []}]});
  same('two changes agree', seenGap(itemStatus('i', item(1, 'First'), [ch('c', '1', true), ch('d', '1', true)])), {status: 'delivered'});
  same('two changes disagree (G6)', seenGap(itemStatus('i', item(1, 'First'), [ch('c', '1', true), ch('d', '1', false)])), {status: 'undetermined', gap: 'G6'});
  if (!itemMatches(item(3, 'A'), '3. A') || itemMatches(item(3, 'A'), 'A') || itemMatches(item(3, 'A'), '3.A')) problems.push('itemMatches: the forms accepted are not the number and the heading text');
  // change state
  same('archived', seenGap(changeState({archived: true, branch: {merged: true}, withdrawn: true})), {state: 'archived'});
  same('active: unmerged branch', seenGap(changeState({archived: false, branch: {merged: false}, withdrawn: false})), {state: 'active'});
  same('active: both branches (change/ unmerged, archive/change/ exists)', seenGap(changeState({archived: false, branch: {merged: false}, withdrawn: true})), {state: 'active'});
  same('withdrawn: only an archive branch', seenGap(changeState({archived: false, branch: undefined, withdrawn: true})), {state: 'withdrawn'});
  same('withdrawn: the change/ branch is merged and an archive branch exists', seenGap(changeState({archived: false, branch: {merged: true}, withdrawn: true})), {state: 'withdrawn'});
  same('unknown: a merged branch alone', seenGap(changeState({archived: false, branch: {merged: true}, withdrawn: false})), {state: 'unknown'});
  same('unknown: nothing found', seenGap(changeState({archived: false, branch: undefined, withdrawn: false})), {state: 'unknown'});
  if (changeState({archived: false, branch: undefined, withdrawn: false}).gap) problems.push('an unknown change state should name no gap: G4 is closed');
  // an item named only by a withdrawn change is not started: the withdrawn change's ledger is not read, so it names nothing
  same('item named only by a withdrawn change', seenGap(itemStatus('i', item(1, 'First'), [{name: 'w', state: 'withdrawn', completed: false, origin: null, reads: []}])), {status: 'not started', changes: []});
  // idea state
  const ledger = list => { let text = null; for (const [kind, props] of list) text = appendEntry(cat, text, {...sampleSpec(cat.def('idea-ledger', kind)), props: {...sampleProps(cat.def('idea-ledger', kind)), ...props}}).text; return text ? parseRecord(text).entries : []; };
  const disp = (outcome, target = 'none') => ['disposition', {outcome, target}];
  const st = (list, hasIntent = true, naming = []) => seenGap(ideaState({ledgerEntries: ledger(list), hasIntent, naming}));
  for (const o of ['withdrawn', 'absorbed', 'superseded']) same(`closed: ${o}`, st([disp(o)]), {state: 'closed', outcome: o, closing: true});
  same('realized', st([disp('realized', 'change c @ abc')]), {state: 'realized', closing: false});
  same('not started', st([['review', {}]]), {state: 'not started', changes: []});
  same('started', st([], true, [{name: 'c', state: 'active'}]), {state: 'started'});
  same('became lists its target', st([disp('became', 'change c @ abc')], true, [{name: 'c', state: 'active'}]), {state: 'started', became: [{outcome: 'became', target: 'change c @ abc', entry: 1}]});
  same('no intent (G5)', st([], false), {state: 'undetermined', gap: 'G5'});
  same('closed without an intent entry', st([disp('withdrawn')], false), {state: 'closed'});
  same('different outcomes (G11)', st([disp('withdrawn'), disp('realized')]), {state: 'undetermined', gap: 'G11'});
  same('the same outcome twice', st([disp('withdrawn'), disp('withdrawn')]), {state: 'closed', outcome: 'withdrawn'});
  // facts from a ledger and the latest sequence
  const origin = appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change: 'c'}, props: {idea: 'i', item: '3'}}).text;
  const done = appendEntry(cat, origin, sampleSpec(cat.def('change-ledger', 'completion'))).text;
  same('ledger facts: origin only', ledgerFacts(origin), {origin: {idea: 'i', item: '3', change: 'c', entry: 1}, completed: false});
  same('ledger facts: with completion', ledgerFacts(done), {completed: true});
  const seq = latestSequence(read('templates/examples/idea-run.md'), cat);
  if (seq?.version !== 2 || seq.items.length < 1) problems.push(`latest sequence of idea-run.md: ${JSON.stringify(seq && {version: seq.version, items: seq.items.length})}, expected version 2 with items`);
  const used = new Set(readdirSync(join(K, 'bin/lib')).flatMap(f => [...readFileSync(join(K, 'bin/lib', f), 'utf8').matchAll(/\bG(\d+)\b/g)].map(m => `G${m[1]}`)));
  for (const u of used) if (!listed.includes(u)) problems.push(`bin/lib names ${u}, which design-gaps.md does not list`);
  for (const g of ['G1', 'G2', 'G3', 'G5', 'G6', 'G7', 'G8', 'G9', 'G11', 'G12']) if (!used.has(g)) problems.push(`no code path in bin/lib names ${g}`);
  for (const g of ['G5', 'G6', 'G11']) if (!gapsSeen.has(g)) problems.push(`no fixture returns undetermined with gap ${g}`);
  return problems;
});

// ---- run
const only = process.argv.filter(a => /^--section=\d+$/.test(a)).map(a => Number(a.slice(10)));
let failed = 0;
for (const s of sections.sort((a, b) => a.n - b.n)) {
  if (only.length && !only.includes(s.n)) continue;
  let problems;
  try { problems = s.fn() ?? []; } catch (e) { problems = [`threw: ${e.stack?.split('\n').slice(0, 3).join(' | ') ?? e.message}`]; }
  failed += problems.length;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${s.n}. ${s.name}${problems.length ? ` (${problems.length})` : ''}`);
  for (const p of problems) console.log(`       ${p}`);
}
if (keep) console.log(`kept ${tmp}`); else rmSync(tmp, {recursive: true, force: true});
if (process.argv.includes('--show') && replayOutput) console.log(replayOutput);
if (process.argv.includes('--show') && draftsOutput) console.log(draftsOutput);
console.log(`${failed} problems`);
process.exit(failed ? 1 : 0);
