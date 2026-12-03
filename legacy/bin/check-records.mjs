// Checks for the record layer (bin/lib/records.mjs, git-store.mjs, state.mjs, view.mjs, follow-ups.mjs): the record
// grammar, the writer, the Git storage, the derived states, the grouped view and the follow-up helper.
// Prints one line per section, `ok   <name>` or `FAIL <name>: <problem>`, then `<n> problems`; exits 1 on any failure.
// All Git work happens in a new folder under the system temporary directory, removed at the end unless --keep.
// Usage: node bin/check-records.mjs [--keep]
import {readFileSync, readdirSync, statSync, mkdtempSync, rmSync, writeFileSync, mkdirSync, existsSync, realpathSync, symlinkSync} from 'node:fs';
import {join, dirname, relative} from 'node:path';
import {tmpdir} from 'node:os';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {git, changeBranches, archiveBranches, readChangeFile, archivedChange, readAt, readManyAt, listAt, branchTip, defaultRef, listDrafts, DRAFTS_LIMIT, commitFiles, publishBranch, ConflictError} from './lib/git-store.mjs';
import {addFollowUp, listFollowUps, pointFollowUp, doneFollowUp, dropFollowUp, HEADINGS} from './lib/follow-ups.mjs';
import {buildView, renderView, parseOf} from './lib/view.mjs';
import {sequenceStatus} from './lib/state.mjs';
import {render} from './sequence-status.mjs';
import {loadIdea, loadChange, loadChanges, changeNames, itemStatus, changeState, ideaState, ledgerFacts, latestSequence, itemMatches} from './lib/state.mjs';
import {ideaStateOf} from './idea-state.mjs';
import {chainRead, APPROVAL_TRAILERS} from './lib/chain.mjs';
import {ledgerQuery, resolveTarget, renderResult} from './lib/ledger.mjs';
import {load as loadFramework} from './lib/framework.mjs';
import {contractText, contractHeading, contractBlock} from './lib/contract.mjs';
import {catalogue, parseRecord, serializeRecord, validateRecord, get, numberOf, body, appendEntry, buildEntry, K} from './lib/records.mjs';

// The check must not depend on the user's Git configuration, and must have an identity.
Object.assign(process.env, {GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_AUTHOR_NAME: 'Check', GIT_AUTHOR_EMAIL: 'check@example.invalid', GIT_COMMITTER_NAME: 'Check', GIT_COMMITTER_EMAIL: 'check@example.invalid'});
// No group may reach the live host or the calling session's own record: the commands under test count owner turns from the session they run in (selfRecord), so the caller's PI_ and PASEO_ variables never reach a check.
for (const k of Object.keys(process.env)) if (/^(PI_|PASEO_)/.test(k)) delete process.env[k];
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
  if (defaultRef(nodef) !== git(nodef, ['symbolic-ref', '--short', 'HEAD']).trim()) problems.push('no remote HEAD: the primary checkout\'s branch is not the default (R2b D2.9)');
  git(nodef, ['checkout', '-q', '--detach']);   // R2b D2.9: a detached primary checkout gives no default
  try { changeBranches(nodef); problems.push('no default branch: not refused'); } catch (e) { if (!/default branch unknown/.test(e.message)) problems.push(`no default branch: wrong message "${e.message}"`); }
  if (snap() !== before) problems.push('status, index or HEAD changed during the reads');
  // fast-state-commands: loadChanges reads the archived ledgers in one batch, and answers what loadChange answers name by name
  commitFile(repo, 'openspec/changes/archive/2026-01-06-q2/ledger.md', ledgerFor('q2'), 'archive q2');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['fetch', '-q', 'origin']);
  const batch = () => JSON.stringify(loadChanges(repo)), single = () => JSON.stringify(changeNames(repo).map(n => loadChange(repo, n)));
  if (batch() !== single()) problems.push(`loadChanges differs from loadChange name by name: ${batch()} vs ${single()}`);
  if (!loadChanges(repo).find(c => c.name === 'q2')?.reads.length || loadChanges(repo).find(c => c.name === 'q2').completed) problems.push('q2 should be archived with its ledger read and not completed');
  const done = appendEntry(cat, ledgerFor('q2'), sampleSpec(cat.def('change-ledger', 'completion'))).text;
  commitFile(repo, 'openspec/changes/archive/2026-01-06-q2/ledger.md', done, 'q2 completed');   // the default branch moves
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['fetch', '-q', 'origin']);
  if (!loadChanges(repo).find(c => c.name === 'q2')?.completed) problems.push('after the default branch moved, loadChanges did not return the new ledger of q2');
  if (batch() !== single()) problems.push('after the default branch moved, loadChanges differs from loadChange');
  const tip = g(repo, 'rev-parse', 'origin/main'), qPath = 'openspec/changes/archive/2026-01-05-q/ledger.md', shim = join(tmp, 's5-shim'), calls = join(tmp, 's5-calls');
  mkdirSync(shim, {recursive: true}); writeFileSync(calls, '');
  writeFileSync(join(shim, 'git'), `#!/bin/sh\necho "$*" >> '${calls}'\nexec '${execFileSync('which', ['git'], {encoding: 'utf8'}).trim()}' "$@"\n`, {mode: 0o755});
  const pathWas = process.env.PATH; process.env.PATH = `${shim}:${pathWas}`;
  const many = (() => { try { return readManyAt(repo, tip, [qPath, 'nope.md', 'openspec/changes/archive/2026-01-06-q2/ledger.md']); } finally { process.env.PATH = pathWas; } })();
  const used = readFileSync(calls, 'utf8').split('\n').filter(Boolean);
  if (used.length !== 1 || !/cat-file --batch$/.test(used[0])) problems.push(`readManyAt of three paths should run one cat-file --batch, ran: ${JSON.stringify(used)}`);
  if (many.get('nope.md') !== null || many.get('openspec/changes/archive/2026-01-05-q/ledger.md') !== ledgerFor('q') || readAt(repo, tip, 'openspec/changes/archive/2026-01-05-q/ledger.md') !== ledgerFor('q')) problems.push('readManyAt: a missing path is not null, or a present one is not read as readAt reads it');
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
let replayOutput = '', draftsOutput = '', ledgerOutput = '';
section(8, 'sequence status replay: roadmap action-framework at 001383614 (B1, B1b, B3, C1 delivered; P, C2 underway; eleven not started; the dropped item dropped)', () => {
  const problems = [], BASE = '001383614', root = join(K, '..');
  const clone = scratchClone(root, 's8', {noLocal: false});   // a local clone shares the objects by hard links instead of packing 60 MB again; origin is repointed at a bare repository in tmp at once, before any other command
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
  // after F5 (C4 design D14) the idea ledger is entries 1 (the research review), 2 (sequencing decision) and 3 (disposition)
  eq('idea ledger entries', nums(ledger.entries.map(x => ({entry: x.number}))), '1,2,3');
  eq('idea › intent v1 is cited by entry 1', nums(e(art, 1).citedBy), '1');
  eq('idea › sequence v2 is cited by no entry', nums(e(art, 2).citedBy), '');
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
  const lines = (path) => readFileSync(path, 'utf8').replace(/^<!-- osgk-draft: [^\n]*\n/, '');   // C3b D8a: the draft line of a copied file is checked in check-actions group 6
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
  eq('--new-idea after the verbs: the committed row and the draft row, each by its own header lines', L(repo, {newIdea: true}), ids([{id: id.four}, {id: id.one}]));
  eq('--for a change after done: the committed row is still open; the done draft is not', listFollowUps({repo, filters: {for: 'change x'}, opts: O}).map(x => [x.id, x.uncommitted]), [[id.five, false]]);
  eq('--orphaned after the verbs', L(repo, {orphaned: true}), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  // commit the drafts, publish, and list from a second clone that has only origin/ideas
  commitFiles({repo, branch: 'ideas', paths: [id.one, id.five, id.four].map(i => `follow-ups/${i}.md`), message: 'pointed, done, dropped\n'});
  // Stale copies (Change Review round 1, CR1-1): the worktree still holds the three files it committed first; each equals an earlier committed
  // version of its path, so none is a draft. They are not deleted by hand.
  const staleAt = r => listDrafts({repo: r}).stale.map(x => [x.path.slice(11, -3), x.checkout === wt ? 'wt' : x.checkout]).sort();
  eq('Stale copies: listDrafts gives the three files of the worktree as stale copies and no draft', [staleAt(repo), listDrafts({repo}).drafts.length], [[id.one, id.five, id.four].map(i => [i, 'wt']).sort(), 0]);
  eq('Stale copies: `record.mjs drafts` lists them as stale copies, in the JSON too', [execFileSync('node', [join(K, 'bin/record.mjs'), 'drafts', '--repo', repo], {encoding: 'utf8'}).split('\n').filter(l => l.startsWith('stale copy: ')).sort(), JSON.parse(execFileSync('node', [join(K, 'bin/record.mjs'), 'drafts', '--repo', repo, '--json'], {encoding: 'utf8'})).stale.length],
    [[id.one, id.five, id.four].map(i => `stale copy: follow-ups/${i}.md in ${wt}`).sort(), 3]);
  eq('Stale copies: `follow-up list` shows each committed row once, with its new status', [listFollowUps({repo, opts: O}).filter(x => [id.one, id.five, id.four].includes(x.id)).map(x => [x.id, x.status, x.uncommitted]).sort()], [[[id.five, 'done', false], [id.four, 'dropped', false], [id.one, 'open', false]].sort()]);
  eq('Stale copies: --for, --new-idea and --orphaned read the committed state', [L(repo, {for: 'change x'}), L(repo, {for: 'idea live'}), L(repo, {newIdea: true}), L(repo, {orphaned: true})],
    [[], [id.six], [id.one], ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}])]);
  // point run in the worktree replaces the stale copy with the committed file before it edits
  const stalePoint = pointFollowUp({repo: wt, id: id.one, destination: 'idea live', owner: 'again from the worktree', date: '2026-11-21', opts: O}), sp = lines(stalePoint.path);
  eq('Stale copies: point replaced the stale copy with the committed file (header lines from the commit, then its own)', [stalePoint.copied, sp.includes('pointed from new idea: other to idea live on 2026-11-21'), sp.includes('pointed from idea live to new idea: other on 2026-11-20')], [true, true, true]);
  rmSync(stalePoint.path);   // discard that draft; the other two stale copies stay where they are
  if (listFollowUps({repo, opts: O}).some(x => x.uncommitted)) problems.push('after the commit no follow-up should be uncommitted, with the stale copies left in place');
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
  const fu = (...a) => JSON.parse(execFileSync('node', [join(K, 'bin/follow-up.mjs'), 'list', ...a, '--repo', clone, '--default', 'main', '--json'], {encoding: 'utf8'}));
  const cliObj = JSON.parse(cli);
  eq('the command: --json is the object {followUps, unreadable, limit}', [Object.keys(cliObj), Array.isArray(cliObj.followUps), Array.isArray(cliObj.unreadable), cliObj.limit], [['followUps', 'unreadable', 'limit'], true, true, DRAFTS_LIMIT]);
  eq('the command: --orphaned --json', cliObj.followUps.map(x => x.id).sort(), ids([{id: id.two}, {id: id.three}, {id: id.eight}, {id: id.nine}]));
  // the facts D10's follow-up row names, each through the call that observes it (the facts table in evidence.md names these assertions)
  const fOpen = fu('--for', 'idea live').followUps;
  eq('follow-ups.open: `list --for` gives the open ones for the target, each with id, summary, origin and note', [fOpen.map(x => x.id), fOpen.every(x => x.status === 'open' && x.summary && x.note !== undefined && 'origin' in x)], [[id.six], true]);
  eq('follow-ups.open: an unconfirmed follow-up for the same target is not in it', fu('--for', 'idea live').followUps.some(x => x.id === id.seven), false);
  eq('FN33: every list result carries a status of the four', [...new Set(fu().followUps.map(x => x.status))].sort().every(x => ['unconfirmed', 'open', 'done', 'dropped'].includes(x)), true);
  eq('FN34: `list --origin` gives what a target raised, each with its status', [fu('--origin', 'idea live').followUps.map(x => [x.id, x.status]), fu('--origin', 'change x').followUps.map(x => [x.id, x.status])], [[[id.six, 'open']], [[id.one, 'open']]]);
  eq('FN35: `list --orphaned` counts a withdrawn change, an archived change, a closed idea and a name that matches nothing', fu('--orphaned').followUps.map(x => x.for).sort(), ['change gone', 'change old-done', 'idea ghost', 'idea shut']);
  eq('FN36: `list --new-idea` gives the open follow-ups whose primary target is a new idea', fu('--new-idea').followUps.map(x => x.for), ['new idea: other']);
  eq('FN37: the drafts of `list` are the committed-or-not rows, and the object carries the host limit', [fu().followUps.filter(x => x.uncommitted).length, fu().limit], [0, DRAFTS_LIMIT]);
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
  eq('follow-up list: the committed row and both different drafts of one id are listed, each with its checkout', six.map(x => [name(x.checkout), x.for, x.uncommitted]).sort(), [['main', 'idea ghost', true], ['wt2', 'idea shut', true], [null, 'idea live', false]].sort());
  eq('follow-up list: a draft from another worktree', lst.filter(x => x.id === ten).map(x => [name(x.checkout), x.status, x.uncommitted]), [['wt2', 'open', true]]);
  const flText = node('follow-up.mjs', 'list', '--repo', repo, '--default', 'main');
  if (!flText.includes(`[uncommitted in ${wt2}]`) || !flText.includes(DRAFTS_LIMIT) || !flText.includes(`not readable: ${wt3}`)) problems.push('follow-up list: the text lacks an uncommitted mark, the host-limit line or the unreadable checkout');
  const seqR = sequenceStatus(repo, O), seqLive = seqR.sequences.find(x => x.idea === 'live');
  eq('sequence-status: the idea\'s drafts are findings and the status is unchanged', [seqLive?.items.map(x => x.status), seqLive?.drafts.map(d => `${d.path}|${name(d.checkout)}`).sort()], [['not started'], ['ideas/live/deep/extra.md|wt2', 'ideas/live/notes.md|main']]);
  const seqText = node('sequence-status.mjs', '--repo', repo, '--default', 'main');
  if (!seqText.includes(`  uncommitted: ideas/live/notes.md in ${repo}`) || !seqText.includes(`  uncommitted: ideas/live/deep/extra.md in ${wt2}`) || !seqText.includes(DRAFTS_LIMIT)) problems.push('sequence-status: the text lacks the finding lines or the host-limit line');
  const before = {text: node('record.mjs', 'drafts', '--repo', repo), json: JSON.parse(node('record.mjs', 'drafts', '--repo', repo, '--json'))};
  if (before.json.drafts.length !== 5 || before.json.unreadable.length !== 1 || before.json.limit !== DRAFTS_LIMIT || !before.text.includes(DRAFTS_LIMIT)) problems.push(`record.mjs drafts before the commit: ${before.json.drafts.length} drafts, ${before.json.unreadable.length} unreadable`);
  // commit them. The worktree `wt` keeps its older copy of the pointed follow-up: it becomes a stale copy, with no hand deletion.
  // wt2's pointed copy is a different draft that was never committed; it is discarded by hand, as an owner would.
  rmSync(join(wt2, 'follow-ups', `${id.six}.md`));
  commitFiles({repo, branch: 'ideas', paths: ['ideas/live/notes.md', `follow-ups/${id.six}.md`], message: 'notes and a pointed follow-up\n'});
  commitFiles({repo: wt2, branch: 'ideas', paths: ['ideas/live/deep/extra.md', `follow-ups/${ten}.md`], message: 'from wt2\n'});
  const after = {text: node('record.mjs', 'drafts', '--repo', repo), json: JSON.parse(node('record.mjs', 'drafts', '--repo', repo, '--json'))};
  if (after.json.drafts.length !== 0 || !after.text.startsWith('no uncommitted drafts.') || after.json.unreadable.length !== 1 || after.json.stale.length !== 3 || !after.text.includes(`stale copy: follow-ups/${id.six}.md in ${wt}`)) problems.push(`record.mjs drafts after the commit: ${after.json.drafts.length} drafts, ${after.json.stale.length} stale copies`);
  if (listFollowUps({repo, opts: O}).some(x => x.uncommitted) || node('sequence-status.mjs', '--repo', repo, '--default', 'main').includes('uncommitted:')) problems.push('after the commit a follow-up or a finding line is still uncommitted');
  eq('after the commit the pointed id is one row', listFollowUps({repo, opts: O}).filter(x => x.id === id.six).map(x => x.for), ['idea ghost']);
  // ---- Automated Evidence 10 as the plan words it (Change Review round 1, CR1-2): an idea draft in the primary checkout and a follow-up
  // draft in the `change/x` worktree; every command runs from a worktree on `change/y`, before and after the commit.
  const wy = join(tmp, 's10-wy'), ward = add(wt, 'idea live', 'eleven', 'yes');
  git(repo, ['worktree', 'add', '-q', '-b', 'change/y', wy]);
  w(repo, 'ideas/live/notes.md', 'v3\n');
  const fromY = {drafts: JSON.parse(node('record.mjs', 'drafts', '--repo', wy, '--json')), text: node('record.mjs', 'drafts', '--repo', wy),
    list: listFollowUps({repo: wy, opts: O}), seq: sequenceStatus(wy, O).sequences.find(x => x.idea === 'live'), seqText: node('sequence-status.mjs', '--repo', wy, '--default', 'main')};
  eq('from change/y: record.mjs drafts lists the idea draft and the follow-up draft, each with its checkout', fromY.drafts.drafts.map(d => `${d.path}|${name(d.checkout) === wt ? 'change/x worktree' : name(d.checkout)}`).sort(), [`follow-ups/${ward}.md|change/x worktree`, 'ideas/live/notes.md|main'].sort());
  if (!fromY.text.includes(`follow-up follow-ups/${ward}.md in ${wt}`) || !fromY.text.includes(`idea ideas/live/notes.md in ${repo}`)) problems.push('from change/y: the drafts text lacks a draft or its checkout');
  eq('from change/y: follow-up list gives the follow-up draft as uncommitted, with its checkout', fromY.list.filter(x => x.uncommitted).map(x => [x.id, x.checkout]), [[ward, wt]]);
  eq('from change/y: sequence-status prints the idea draft as a finding and the status is unchanged', [fromY.seq.items.map(x => x.status), fromY.seq.drafts.map(d => d.path), fromY.seqText.includes(`  uncommitted: ideas/live/notes.md in ${repo}`)], [['not started'], ['ideas/live/notes.md'], true]);
  eq('from change/y: the stale copies are no finding (neither a draft row nor a sequence finding)', [fromY.seqText.includes('follow-ups/'), fromY.drafts.stale.length > 0], [false, true]);
  commitFiles({repo, branch: 'ideas', paths: ['ideas/live/notes.md'], message: 'notes v3\n'}); commitFiles({repo: wt, branch: 'ideas', paths: [`follow-ups/${ward}.md`], message: 'a follow-up from change/x\n'});
  const afterY = {drafts: JSON.parse(node('record.mjs', 'drafts', '--repo', wy, '--json')), list: listFollowUps({repo: wy, opts: O}), seqText: node('sequence-status.mjs', '--repo', wy, '--default', 'main')};
  eq('from change/y after the commit: none is uncommitted', [afterY.drafts.drafts.length, afterY.list.some(x => x.uncommitted), afterY.seqText.includes('uncommitted:'), afterY.list.filter(x => x.id === ward).length], [0, false, false, 1]);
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
  // an item's `change:` line (fast-state-commands): delivered only for a change archived without a ledger; an origin entry always wins
  const old = (state, reads = []) => ({name: 'c-old', state, completed: false, origin: null, reads});
  const withChange = item(1, 'First', {change: 'c-old'});
  same('change: line, archived without a ledger: delivered', seenGap(itemStatus('i', withChange, [old('archived')])), {status: 'delivered', changes: [{name: 'c-old', state: 'archived', completed: false, reads: []}]});
  same('change: line, the change is not archived: not started, with the note', seenGap(itemStatus('i', withChange, [old('active')])), {status: 'not started', changes: [], note: 'change: c-old ignored: not a change archived without a ledger'});
  same('change: line, archived with a ledger: not started, with the note', seenGap(itemStatus('i', withChange, [old('archived', [{source: 'archive', tip: 't', ref: 'r'}])])), {status: 'not started', note: 'change: c-old ignored: not a change archived without a ledger'});
  same('change: line, no such change: not started, with the note', seenGap(itemStatus('i', withChange, [])), {status: 'not started', note: 'change: c-old ignored: not a change archived without a ledger'});
  same('change: line, an origin entry names the item: underway', seenGap(itemStatus('i', withChange, [old('archived'), ch('c-new', '1', false)])), {status: 'underway', changes: [{name: 'c-new', state: 'active', completed: false, reads: []}]});
  // idea state
  const ledger = list => { let text = null; for (const [kind, props] of list) text = appendEntry(cat, text, {...sampleSpec(cat.def('idea-ledger', kind)), props: {...sampleProps(cat.def('idea-ledger', kind)), ...props}}).text; return text ? parseRecord(text).entries : []; };
  const disp = (outcome, target = 'none') => ['disposition', {outcome, target}];
  const st = (list, intentEntered = true, naming = []) => seenGap(ideaState({ledgerEntries: ledger(list), intentEntered, naming}));
  for (const o of ['withdrawn', 'absorbed', 'superseded']) same(`closed: ${o}`, st([disp(o)]), {state: 'closed', outcome: o, closing: true});
  same('realized', st([disp('realized', 'change c @ abc')]), {state: 'realized', closing: false});
  same('not started', st([['review', {}]]), {state: 'not started', changes: []});
  same('started', st([], true, [{name: 'c', state: 'active'}]), {state: 'started'});
  same('became lists its target', st([disp('became', 'change c @ abc')], true, [{name: 'c', state: 'active'}]), {state: 'started', became: [{outcome: 'became', target: 'change c @ abc', entry: 1}]});
  same('no intent (G5)', st([], false), {state: 'undetermined', gap: 'G5'});
  same('closed without an intent entry', st([disp('withdrawn')], false), {state: 'closed'});
  same('different outcomes (G11)', st([disp('withdrawn'), disp('realized')]), {state: 'undetermined', gap: 'G11'});
  same('the same outcome twice', st([disp('withdrawn'), disp('withdrawn')]), {state: 'closed', outcome: 'withdrawn'});
  // an unknown change's ledger is not read (Change Review round 1, CR1-4): a merged change/<name> branch with no archive folder is `unknown`,
  // and its origin entry makes neither the item `underway` nor the idea `started`
  {
    const r = scratchRepo('s11-unknown'), O11 = {defaultRef: 'main'};
    commitFile(r, 'README.md', 'x\n'); git(r, ['push', '-q', 'origin', 'main']);
    git(r, ['checkout', '-q', '-b', 'change/m']);
    commitFile(r, 'openspec/changes/m/ledger.md', appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change: 'm'}, props: {idea: 'i', item: '1'}}).text, 'origin of m');
    git(r, ['checkout', '-q', 'main']); git(r, ['merge', '-q', '--ff-only', 'change/m']);
    const ideaText = appendEntry(cat, null, {...sampleSpec(cat.def('idea', 'intent')), target: {idea: 'i'}, props: {}}).text;
    mkdirSync(join(r, 'ideas/i'), {recursive: true}); writeFileSync(join(r, 'ideas/i/idea.md'), ideaText);
    commitFiles({repo: r, branch: 'ideas', paths: ['ideas/i/idea.md'], message: 'idea i\n'});
    same('unknown: a merged branch and no archive folder', loadChange(r, 'm', O11), {state: 'unknown', origin: null, completed: false, reads: []});
    same('the idea is not started by an unknown change', loadIdea(r, 'i', O11), {state: 'not started', changes: []});
  }
  // facts from a ledger and the latest sequence
  const origin = appendEntry(cat, null, {...sampleSpec(cat.def('change-ledger', 'origin')), target: {change: 'c'}, props: {idea: 'i', item: '3'}}).text;
  const done = appendEntry(cat, origin, sampleSpec(cat.def('change-ledger', 'completion'))).text;
  same('ledger facts: origin only', ledgerFacts(origin), {origin: {idea: 'i', item: '3', change: 'c', entry: 1}, completed: false});
  same('ledger facts: with completion', ledgerFacts(done), {completed: true});
  const seq = latestSequence(read('templates/examples/idea-run.md'), cat);
  if (seq?.version !== 2 || seq.items.length < 1) problems.push(`latest sequence of idea-run.md: ${JSON.stringify(seq && {version: seq.version, items: seq.items.length})}, expected version 2 with items`);
  const used = new Set(readdirSync(join(K, 'bin/lib')).flatMap(f => [...readFileSync(join(K, 'bin/lib', f), 'utf8').matchAll(/\bG(\d+)\b/g)].map(m => `G${m[1]}`)));
  for (const u of used) if (!listed.includes(u)) problems.push(`bin/lib names ${u}, which design-gaps.md does not list`);
  for (const g of ['G1', 'G2', 'G3', 'G5', 'G6', 'G7', 'G8', 'G9', 'G11', 'G12', 'G14', 'G17']) if (!used.has(g)) problems.push(`no code path in bin/lib names ${g}`);
  for (const g of ['G5', 'G6', 'G11']) if (!gapsSeen.has(g)) problems.push(`no fixture returns undetermined with gap ${g}`);
  return problems;
});

// 12. the contract each command prints, and the edits to F (round 6, Q6-1 option 1; design D10; Automated Evidence 8)
const COMMANDS_12 = ['record-header', 'sequence-status', 'follow-up', 'ledger-query', 'chain-reader', 'idea-state'];
const SCRIPT_12 = {'record-header': 'record.mjs', 'sequence-status': 'sequence-status.mjs', 'follow-up': 'follow-up.mjs', 'ledger-query': 'ledger-query.mjs', 'chain-reader': 'chain-reader.mjs', 'idea-state': 'idea-state.mjs'};
// Runs a K script and returns its streams and exit code; never throws.
function run12(script, args, cwd = K) {
  try { return {code: 0, out: execFileSync('node', [join(K, 'bin', script), ...args], {encoding: 'utf8', cwd, stdio: ['ignore', 'pipe', 'pipe']}), err: ''}; }
  catch (e) { return {code: e.status, out: e.stdout?.toString() ?? '', err: e.stderr?.toString() ?? ''}; }
}
// F's Definition of a command after its first paragraph (the card), read here from the parsed F and not through lib/contract.mjs.
function fContract(id) {
  const paras = (loadFramework(K).commands.find(c => c.id === id)?.fields.Definition ?? '').trim().split(/\n[ \t]*\n/);
  if (/^\*\*Not built yet\.\*\*/.test(paras[0])) paras.shift();
  return paras.slice(1).join('\n\n').trim();
}
section(12, 'contract printing and F edits: each command prints its Definition after the first paragraph at use; the six commands are marked built', () => {
  const problems = [], eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: ${JSON.stringify(got).slice(0, 200)}, expected ${JSON.stringify(want).slice(0, 200)}`); };
  const heading = id => contractHeading(id);
  // ---- a scratch repository for the commands that read one
  const repo = scratchRepo('s12'); commitFile(repo, 'README.md', 'x\n');
  // ---- the contract text is F's own words, read at run time
  for (const id of COMMANDS_12) eq(`contractText(${id}) is F's Definition after the first paragraph`, contractText(id), fContract(id));
  eq('record-header\'s contract is its "In a session" paragraph (C3b)', contractText('record-header').startsWith('**In a session.**'), true);
  eq('sequence-status has no contract paragraph at W1', contractText('sequence-status'), '');
  if (!contractText('follow-up').startsWith('**`add`.**')) problems.push('follow-up: the contract does not start at the paragraph after the card');
  // the same result before and after the "Not built yet" paragraph is removed (a copy of F with the paragraph added or removed)
  {
    const f = readFileSync(join(K, 'framework.md'), 'utf8'), head = f.indexOf('## follow-up · Follow-up'), at = f.indexOf('**Definition:**\n', head) + '**Definition:**\n'.length;
    const mark = '**Not built yet.** Until it is built, an action that needs it cannot go on: stop and report it.\n\n';
    const bare = f.slice(at).startsWith(mark) ? f.slice(0, at) + f.slice(at + mark.length) : f.slice(0, at) + f.slice(at), marked = bare.slice(0, at) + mark + bare.slice(at);
    for (const [name, text] of [['without', bare], ['with', marked]]) {
      const dir = join(tmp, `s12-f-${name}`); mkdirSync(dir, {recursive: true}); writeFileSync(join(dir, 'framework.md'), text);
      eq(`contractText(follow-up) on a copy of F ${name} the "Not built yet" paragraph`, contractText('follow-up', dir), fContract('follow-up'));
    }
  }
  // ---- where each command prints it: usage (help, --help, and with the usage line on exit 2), after the output, after a refusal's first line; nothing more with --json
  const printsAt = (id, name, text) => {   // the contract block follows the text, or is absent for a command without one
    const block = contractBlock(id);
    if (block ? !text.includes(`${block}`) : text.includes('Contract (')) problems.push(`${id}: ${name} ${block ? 'lacks the contract' : 'prints a contract line'}`);
    return block;
  };
  for (const id of ['record-header', 'sequence-status', 'follow-up']) {
    const sc = SCRIPT_12[id], pre = id === 'record-header' ? ['write'] : id === 'follow-up' ? ['list'] : [], repoArgs = ['--repo', repo, '--default', 'main'];
    const block = contractBlock(id);
    for (const h of ['help', '--help']) { const r = run12(sc, [h]); if (r.code !== 0) problems.push(`${id} ${h}: exit ${r.code}`); printsAt(id, `${h} usage`, r.out); }
    if (id !== 'record-header') {   // exit 2: unknown option; the usage line and the contract follow the cause
      const r = run12(sc, [...pre, '--nope', ...repoArgs]); if (r.code !== 2) problems.push(`${id} --nope: exit ${r.code}, expected 2`);
      if (!r.err.includes('usage:')) problems.push(`${id} exit 2: no usage line`);
      printsAt(id, 'exit 2 usage', r.err);
    }
    // readable output: the output's own lines first, one blank line, then the contract
    if (id !== 'record-header') {
      const plain = run12(sc, [...pre, ...repoArgs, '--json']), r = run12(sc, [...pre, ...repoArgs]);
      if (r.code !== 0) problems.push(`${id}: readable run exit ${r.code} (${r.err.split('\n')[0]})`);
      if (block) { const i = r.out.indexOf(`\n\n${heading(id)}\n`); if (i < 0 || r.out.slice(i + 2).trimEnd() !== block) problems.push(`${id}: the readable output does not end with one blank line and the contract`); }
      else if (r.out.includes('Contract (')) problems.push(`${id}: the readable output prints a contract line`);
      if (plain.code !== 0 || plain.out.includes('Contract (')) problems.push(`${id} --json: exit ${plain.code} or a contract line`);
      else { try { JSON.parse(plain.out); } catch { problems.push(`${id} --json is not JSON`); } }
    }
  }
  // a refusal: the first stderr line names the cause, the contract follows it; with --json nothing more
  {
    const r = run12('follow-up.mjs', ['done', 'no-such-id', '--by', 'idea x', '--ref', 'entry 1', '--repo', repo, '--default', 'main']);
    const lines = r.err.split('\n');
    if (r.code !== 1) problems.push(`follow-up refusal: exit ${r.code}, expected 1`);
    if (!lines[0] || lines[0].startsWith('Contract (')) problems.push('follow-up refusal: the first stderr line is not the cause');
    if (lines[1] !== heading('follow-up') || r.err.split('\n').slice(1).join('\n').trimEnd() !== contractBlock('follow-up')) problems.push('follow-up refusal: the contract does not follow the first line');
    const j = run12('follow-up.mjs', ['done', 'no-such-id', '--by', 'idea x', '--ref', 'entry 1', '--repo', repo, '--default', 'main', '--json']);
    if (j.code !== 1 || j.err.trimEnd().includes('\n') || j.err.includes('Contract (')) problems.push('follow-up refusal --json: not one line');
    const w = run12('record.mjs', ['write']);
    if (w.code !== 1 || w.err.split('\n')[0].startsWith('Contract (') || w.err.split('\n').slice(1).join('\n').trimEnd() !== contractBlock('record-header')) problems.push(`record.mjs write refusal: ${JSON.stringify(w.err)}`);
    const o = run12('record.mjs', ['read', join(K, 'templates/examples/idea-run.md')]);   // not an F command: nothing more
    if (o.code !== 0 || o.out.includes('Contract (')) problems.push('record.mjs read prints a contract line or fails');
    const s = run12('sequence-status.mjs', ['--repo', join(tmp, 'no-such-repo')]);
    if (s.code !== 1 || s.err.includes('Contract (')) problems.push(`sequence-status refusal: exit ${s.code}`);
  }
  // ---- the edits to F (design D10, b): the six commands are not marked "Not built yet" and each Kit source names its script
  {
    const F = loadFramework(K), cmd = id => F.commands.find(c => c.id === id);
    for (const id of COMMANDS_12) {
      const c = cmd(id), kit = c?.fields['Kit source'] ?? '';
      if (!c) { problems.push(`F has no command ${id}`); continue; }
      if (/\*\*Not built yet\.\*\*/.test(c.fields.Definition)) problems.push(`${id}: the "Not built yet" paragraph is still in the Definition`);
      const want = `Built by change \`build-ledger-layer\` (roadmap \`action-framework\`, item C2) as \`openspec-kit2/bin/${SCRIPT_12[id]}\`, which removed the "Not built yet" paragraph (owner, 2026-11-18, Plan Review round 6, Q6-1).`;
      if (!kit.includes(want)) problems.push(`${id}: the Kit source does not hold the sentence for ${SCRIPT_12[id]}`);
      if (kit.split('Built by change `build-ledger-layer`').length !== 2) problems.push(`${id}: the Kit source has the build sentence ${kit.split('Built by change `build-ledger-layer`').length - 1} times`);
    }
    // the mark stays on a command this change does not build
    // C6 D7: checkpoint-publish is built (task 10.1); its Definition holds no "Not built yet" paragraph and its Kit source the sentence
    const cp = cmd('checkpoint-publish');
    if (/\*\*Not built yet\.\*\*/.test(cp?.fields.Definition ?? '')) problems.push('checkpoint-publish still holds its "Not built yet" paragraph');
    if (!(cp?.fields['Kit source'] ?? '').includes('Built by change `change-complete-and-review-dispose` (roadmap `action-framework`, item C6, design D2) as `openspec-kit2/bin/checkpoint-publish.mjs`')) problems.push('checkpoint-publish: the Kit source does not hold the built-by sentence');
  }
  // ---- the edits to F (design D10, c): the draft reader in `follow-up` is settled; the same pointer in `routing.focus` stays (gap G18)
  {
    const F = readFileSync(join(K, 'framework.md'), 'utf8'), fu = loadFramework(K).commands.find(c => c.id === 'follow-up'), def = fu.fields.Definition, kit = fu.fields['Kit source'];
    const count = (t, x) => t.split(x).length - 1;
    const one = 'It finds them by reading, without writing, the `follow-ups/` folder of the primary checkout and of every registered worktree of the repository on this host, and names the checkout each draft is in; a draft on another host, or in a clone that is not a worktree of the repository, is not seen, and `list` says so.';
    const two = 'It reads them as `list` does: the `ideas/` and `follow-ups/` folders of the primary checkout and of every registered worktree on this host, without writing, with the same limit.';
    const three = 'The first of those two, how the next action finds the uncommitted drafts, is settled by change `build-ledger-layer` (roadmap item C2, which the roadmap\'s reconciliation of P gave it; owner, 2026-11-18, Plan Review round 3, B, and round 6, Q6-1): every registered worktree on this host is read. Publication under the repository policy is not settled there (command `checkpoint-publish`).';
    if (count(def, one) !== 1 || count(def, two) !== 1) problems.push('follow-up: the two replacement sentences are not each in the Definition once');
    if (count(kit, 'under the repository policy. ' + three) !== 1) problems.push('follow-up: the Kit source does not carry the appended text right after "…under the repository policy."');
    if (def.includes('A1d') && /left open for roadmap item A1d/.test(def)) problems.push('follow-up: a "left open for roadmap item A1d" sentence is still in the Definition');
    if (count(F, 'left open for roadmap item A1d') !== 1 || !/\*\*Governed commits\.\*\*[^\n]*left open for roadmap item A1d/.test(F)) problems.push('F: the one remaining "left open for roadmap item A1d" is not the routing.focus sentence (gap G18)');
  }
  // ---- the entry guard (Change Review round 1, CR1-3): each of the five commands prints its output when run through a symlink and from a
  // path that contains a space. A symlink is resolved by node, so the guard compares real paths.
  {
    const dir = join(tmp, 's12 guard dir'), link = join(tmp, 's12-guard-link'); mkdirSync(dir, {recursive: true});
    rmSync(link, {force: true, recursive: true}); symlinkSync(join(K, 'bin'), link, 'dir');
    for (const [name, args] of [['follow-up', ['help']], ['sequence-status', ['--help']], ['ledger-query', ['help']], ['chain-reader', ['help']], ['idea-state', ['help']]]) {
      mkdirSync(join(dir, 'bin'), {recursive: true}); rmSync(join(dir, `${name}-link.mjs`), {force: true}); symlinkSync(join(K, 'bin', `${name}.mjs`), join(dir, `${name}-link.mjs`));
      for (const [how, path] of [['a symlinked folder', join(link, `${name}.mjs`)], ['a symlink to the file, in a folder with a space', join(dir, `${name}-link.mjs`)]]) {
        const r = spawnSync('node', [path, ...args], {encoding: 'utf8'});
        if (!r.stdout.includes('usage')) problems.push(`${name} printed no usage through ${how}: stdout ${JSON.stringify(r.stdout.slice(0, 80))}, stderr ${JSON.stringify(r.stderr.slice(0, 80))}`);
      }
    }
  }
  return problems;
});

// 13. the ledger query (design D10; Automated Evidence 9)
section(13, 'ledger query: target resolution, both ledgers, --at, the order rule (G14), the seven queries and the refusals', () => {
  const problems = [], eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: ${JSON.stringify(got)?.slice(0, 240)}, expected ${JSON.stringify(want).slice(0, 240)}`); };
  const repo = scratchRepo('s13'); commitFile(repo, 'README.md', 'scratch\n');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['remote', 'set-head', 'origin', 'main']);
  const atTime = (iso, fn) => { const old = process.env.GIT_COMMITTER_DATE; process.env.GIT_COMMITTER_DATE = iso; try { return fn(); } finally { if (old === undefined) delete process.env.GIT_COMMITTER_DATE; else process.env.GIT_COMMITTER_DATE = old; } };
  const w = (r, path, text) => { mkdirSync(join(r, dirname(path)), {recursive: true}); writeFileSync(join(r, path), text); };
  // one entry appended to a ledger text; a prop given as null is left out; `sections`: the text of named sections of the new entry
  const add = (text, record, kind, target, {date = '2026-01-02', action = 'a.action', route = 'a route', base = 'abc1234', props = {}, sections = {}} = {}) => {
    const def = cat.def(record, kind), all = {...sampleProps(def), ...props};
    for (const k of Object.keys(all)) if (all[k] === null) delete all[k];
    let t = appendEntry(cat, text, {...sampleSpec(def), target, fields: {...SAMPLE, date, action, route, base}, props: all}).text;
    for (const [name, content] of Object.entries(sections)) { const i = t.lastIndexOf(`\n## ${name}\n`), j = t.indexOf('\n## ', i + 5); t = t.slice(0, i) + `\n## ${name}\n\n${content}\n` + (j < 0 ? '' : t.slice(j)); }
    return t;
  };
  const cl = (text, kind, o) => add(text, 'change-ledger', kind, {change: o.change}, o), il = (text, kind, o) => add(text, 'idea-ledger', kind, {idea: o.idea}, o);
  const dline = (n, disp, cr) => `### finding ${n}\nof: review 2 line ${n}\n- **Source**: a step\n- **Assessment**: x\n- **Disposition**: ${disp}\n- **Class and reach**: ${cr}`;
  const rlines = n => Array.from({length: n}, (_, i) => `### step ${i + 1} · checked\nof: entry ${i + 1}\n- **Result**: pass`).join('\n\n');
  const baseSha = '0123456789abcdef0123456789abcdef01234567';
  const q = (query, o = {}) => ledgerQuery(repo, query, o);
  const refused = (name, fn, re) => { try { fn(); problems.push(`${name}: not refused`); } catch (e) { if (!re.test(e.message)) problems.push(`${name}: refused with "${e.message}", expected ${re}`); } };
  const nums = r => r.entries.map(e => `${e.ledger === 'change-ledger' ? 'c' : 'i'}${e.number}`);
  // ---- change c1: an active local branch; its origin names idea bar. Commit A holds entries 1 to 3, commit B entries 4 to 8.
  const P1 = 'openspec/changes/c1/ledger.md', c = {change: 'c1'};
  let t1 = cl(null, 'origin', {...c, date: '2026-01-01', props: {idea: 'bar', item: '1'}});
  t1 = cl(t1, 'review', {...c, date: '2026-01-01', action: 'review.planning', base: baseSha, props: {'execution-approved': 'held', of: 'change › tasks v1'}, sections: {Lines: rlines(2)}});
  t1 = cl(t1, 'review disposition', {...c, date: '2026-01-02', action: 'review.dispose', route: 'correct plan', props: {of: 'review 2 lines 1, 2, 3', round: '1 of the current count; stopped at the limit: no', coverage: 'bounded', reach: 'plan'},
    sections: {Lines: [dline(1, 'accepted — narrow it', 'substance; plan; change.update — add X'), dline(2, 'rejected — not needed', 'fidelity; plan; change.update — nothing'), dline(3, 'narrowed (part of it)', 'substance; delivery; change.execute — do Y')].join('\n\n')}});
  git(repo, ['switch', '-q', '-c', 'change/c1']);
  const A = atTime('2026-01-10T09:00:00Z', () => commitFile(repo, P1, t1, 'c1 ledger, entries 1 to 3'));
  const bl = {task: '2.1', step: 's', of: 'none', safety: 'no', stop: 'none'};
  t1 = cl(t1, 'blocker', {...c, date: '2026-01-03', action: 'change.execute', props: bl});
  t1 = cl(t1, 'blocker', {...c, date: '2026-01-03', action: 'change.execute', props: bl});
  t1 = cl(t1, 'review disposition', {...c, date: '2026-01-04', action: 'review.dispose', route: 'rework', props: {of: 'blocker 5', round: '2 of the current count; stopped at the limit: yes', coverage: 'effectively new', reach: 'none'}});
  t1 = cl(t1, 'review', {...c, date: '2026-01-03', action: 'review.delivery', props: {'execution-approved': null, of: 'entry 6'}, sections: {Lines: rlines(3)}});
  t1 = cl(t1, 'acceptance', {...c, date: '2026-01-06', action: 'change.complete', props: {of: 'entry 7', approved: 'yes', realized: 'not asked'}, sections: {Accepted: '1. Done item one: accepted on evidence 3.'}});
  const B = atTime('2026-01-10T10:00:00Z', () => commitFile(repo, P1, t1, 'c1 ledger, entries 4 to 8'));
  git(repo, ['switch', '-q', 'main']);
  // ---- idea ledgers on the ideas branch: bar (named by c1's origin), solo, empty; two more for the name rules
  let bar = il(null, 'review', {idea: 'bar', date: '2026-01-02', action: 'idea.review', props: {of: 'idea › intent v1'}, sections: {Lines: rlines(1)}});
  bar = il(bar, 'review disposition', {idea: 'bar', date: '2026-01-04', action: 'review.dispose', route: 'rework', props: {of: 'entry 1', round: '7 of the current count; stopped at the limit: no', coverage: 'bounded', reach: 'none'}});
  let solo = il(null, 'review', {idea: 'solo', date: '2026-01-02', action: 'idea.review', props: {of: 'idea › intent v1'}, sections: {Lines: rlines(4)}});
  solo = il(solo, 'review disposition', {idea: 'solo', date: '2026-01-03', action: 'review.dispose', route: 'rework', props: {of: 'entry 1', round: '1 of the current count; stopped at the limit: no', coverage: 'bounded', reach: 'none'}});
  solo = il(solo, 'review disposition', {idea: 'solo', date: '2026-01-03', action: 'review.dispose', route: 'rework', props: {of: 'entry 1', round: '2 of the current count; stopped at the limit: no', coverage: 'bounded', reach: 'none'}});
  const empty = il(null, 'disposition', {idea: 'empty', date: '2026-01-02', action: 'idea.close', props: {outcome: 'withdrawn', target: 'none'}});
  const dupIdea = il(null, 'disposition', {idea: 'dup', date: '2026-01-02', action: 'idea.close', props: {outcome: 'withdrawn', target: 'none'}});
  for (const [n, t] of [['bar', bar], ['solo', solo], ['empty', empty], ['dup', dupIdea]]) w(repo, `ideas/${n}/ledger.md`, t);
  const ideasTip = atTime('2026-01-10T11:00:00Z', () => commitFiles({repo, branch: 'ideas', paths: ['bar', 'solo', 'empty', 'dup'].map(n => `ideas/${n}/ledger.md`), message: 'idea ledgers\n'}).commit);
  // ---- c2 archived on the default branch; c3 withdrawn (archive branch only); dup is both a change and an idea
  const cl2 = (k, o, t = null) => cl(t, k, {change: 'c2', ...o});
  let t2 = cl2('origin', {date: '2026-01-01', props: {idea: 'solo', item: '2'}}); t2 = cl2('review', {date: '2026-01-02', props: {of: 'change › tasks v1'}, sections: {Lines: rlines(2)}}, t2);
  t2 = cl2('acceptance', {date: '2026-01-03', action: 'change.complete', props: {of: 'entry 2', approved: 'yes', realized: 'no'}, sections: {Accepted: '1. Item: accepted.'}}, t2);
  const archTip = commitFile(repo, 'openspec/changes/archive/2026-01-05-c2/ledger.md', t2, 'archive c2'); git(repo, ['push', '-q', 'origin', 'main']);
  git(repo, ['switch', '-q', '-c', 'archive/change/c3']); const c3tip = commitFile(repo, 'openspec/changes/c3/ledger.md', cl(null, 'origin', {change: 'c3', date: '2026-01-01', props: {idea: 'none', item: 'none'}}), 'c3 withdrawn'); git(repo, ['switch', '-q', 'main']);
  git(repo, ['switch', '-q', '-c', 'change/dup']); commitFile(repo, 'openspec/changes/dup/ledger.md', cl(null, 'origin', {change: 'dup', date: '2026-01-01', props: {idea: 'none', item: 'none'}}), 'dup'); git(repo, ['switch', '-q', 'main']);
  git(repo, ['fetch', '-q', 'origin']);
  const snap = () => [g(repo, 'status', '--porcelain=v2', '--branch'), g(repo, 'ls-files', '-s'), g(repo, 'rev-parse', 'HEAD'), g(repo, 'symbolic-ref', 'HEAD')].join('\n');
  let before = snap();
  // ---- targets
  eq('target: change c1', resolveTarget(repo, 'change c1'), {kind: 'change', name: 'c1'});
  eq('target: a bare change', resolveTarget(repo, 'c1'), {kind: 'change', name: 'c1'});
  eq('target: a bare idea', resolveTarget(repo, 'bar'), {kind: 'idea', name: 'bar'});
  eq('target: idea solo', resolveTarget(repo, 'idea solo'), {kind: 'idea', name: 'solo'});
  refused('target: a bare name that is both', () => resolveTarget(repo, 'dup'), /both a change and an idea/);
  refused('target: a bare name that is neither', () => resolveTarget(repo, 'nosuch'), /neither a change nor an idea/);
  refused('target: idea c1', () => resolveTarget(repo, 'idea c1'), /cannot be resolved/);
  refused('target: change bar', () => resolveTarget(repo, 'change bar'), /cannot be resolved/);
  eq('target: change dup is a change', resolveTarget(repo, 'change dup'), {kind: 'change', name: 'dup'});
  // ---- both ledgers, with the path and the commit each was read at
  const r0 = q('rounds', {target: 'c1'});
  eq('c1 reads its own ledger from the branch tip and the idea ledger at the ideas tip', r0.ledgers.map(l => [l.ledger, l.path, l.commit, l.source]), [['change-ledger', P1, B, 'local'], ['idea-ledger', 'ideas/bar/ledger.md', ideasTip, 'local']]);
  eq('an idea target reads its own ledger only', q('rounds', {target: 'idea solo'}).ledgers.map(l => l.path), ['ideas/solo/ledger.md']);
  const k2 = q('kind', {target: 'c2', kind: 'origin'});
  eq('an archived change is read from its archive folder at the default ref, and its idea ledger', [k2.ledgers.map(l => [l.ledger, l.path, l.commit]), nums(k2)], [[['change-ledger', 'openspec/changes/archive/2026-01-05-c2/ledger.md', archTip], ['idea-ledger', 'ideas/solo/ledger.md', ideasTip]], ['c1']]);
  const k3 = q('kind', {target: 'c3', kind: 'origin'});
  eq('a withdrawn change is read from archive/change/<name>', [k3.ledgers.map(l => [l.path, l.commit]), nums(k3)], [[['openspec/changes/c3/ledger.md', c3tip]], ['c1']]);
  eq('every entry names its ledger path and commit', q('kind', {target: 'c1', kind: 'blocker'}).entries.map(e => [e.path, e.commit]), [[P1, B], [P1, B]]);
  // ---- --at replaces the target's own ledger only
  eq('--at: the change ledger is read at commit A (entries 1 to 3)', [q('rounds', {target: 'c1', at: A}).ledgers[0].commit, nums(q('kind', {target: 'c1', kind: 'review disposition', at: A}))], [A, ['c3', 'i2']]);
  eq('--at: the idea ledger stays at the ideas tip', q('rounds', {target: 'c1', at: A}).ledgers[1].commit, ideasTip);
  eq('--at: blockers do not exist at A', nums(q('kind', {target: 'c1', kind: 'blocker', at: A})), []);
  eq('--at: an idea target reads its ledger at the commit', q('rounds', {target: 'solo', at: ideasTip}).ledgers[0].commit, ideasTip);
  refused('--at: not a commit', () => q('rounds', {target: 'c1', at: 'nosuchref'}), /does not resolve/);
  // ---- the order rule: date, then the entry number in one ledger (solo), then the ledger changed in the later commit (G14)
  const solo2 = q('rounds', {target: 'solo'});
  eq('order: one ledger, same date, the higher number', [solo2.round, solo2.previous.ledger, solo2.previous.number], [3, 'idea-ledger', 3]);
  const tie = q('rounds', {target: 'c1'});
  eq('order: same date in two ledgers, the idea ledger changed in the later commit (11:00 after 10:00)', [tie.round, tie.previous.ledger, tie.previous.number], [8, 'idea-ledger', 2]);
  const t1b = cl(t1, 'evidence', {...c, date: '2026-01-03', props: {}});
  git(repo, ['switch', '-q', 'change/c1']); atTime('2026-01-10T12:00:00Z', () => commitFile(repo, P1, t1b, 'c1 ledger, an evidence entry')); git(repo, ['switch', '-q', 'main']);
  before = snap();
  const tie2 = q('rounds', {target: 'c1'});
  eq('order: the change ledger changed in the later commit (12:00)', [tie2.round, tie2.previous.ledger, tie2.previous.number], [3, 'change-ledger', 6]);
  eq('rounds: none recorded is round 1 and no previous', [q('rounds', {target: 'empty'}).round, q('rounds', {target: 'empty'}).previous], [1, null]);
  // ---- --kind and --of
  eq('kind review: both ledgers, in date order', nums(q('kind', {target: 'c1', kind: 'review'})), ['c2', 'i1', 'c7']);
  eq('kind origin', nums(q('kind', {target: 'c1', kind: 'origin'})), ['c1']);
  eq('kind review --of the baseline (full hash)', nums(q('kind', {target: 'c1', kind: 'review', of: baseSha})), ['c2']);
  eq('kind review --of a shorter prefix of the base', nums(q('kind', {target: 'c1', kind: 'review', of: baseSha.slice(0, 9)})), ['c2']);
  eq('kind blocker --of a commit that the short base is a prefix of', nums(q('kind', {target: 'c1', kind: 'blocker', of: 'abc1234ffffffff'})), ['c4', 'c5']);
  eq('kind review --of a commit no entry names: an answer, not a refusal', nums(q('kind', {target: 'c1', kind: 'review', of: 'fedcba9876'})), []);
  eq('kind --of review N line M, among the lines a disposition lists', nums(q('kind', {target: 'c1', kind: 'review disposition', of: 'review 2 line 2'})), ['c3']);
  eq('kind --of entry N', nums(q('kind', {target: 'c1', kind: 'acceptance', of: 'entry 7'})), ['c8']);
  eq('kind --of entries a to b overlaps', nums(q('kind', {target: 'c1', kind: 'acceptance', of: 'entries 6 to 8'})), ['c8']);
  eq('kind --of an artifact entry', nums(q('kind', {target: 'c1', kind: 'review', of: 'change › tasks v1'})), ['c2']);
  eq('kind --of entry N where only a blocker reference names N: no match, no refusal', nums(q('kind', {target: 'c1', kind: 'review disposition', of: 'entry 5'})), []);  refused('kind: a kind neither ledger declares', () => q('kind', {target: 'c1', kind: 'nonsense'}), /neither ledger/);
  refused('kind: --of names no entry', () => q('kind', {target: 'c1', kind: 'review', of: 'entry 99'}), /no entry 99/);
  refused('kind: --of is neither a reference nor a commit', () => q('kind', {target: 'c1', kind: 'review', of: 'some words'}), /neither an entry reference nor a commit/);
  refused('kind: no --kind', () => q('kind', {target: 'c1'}), /needs --kind/);
  refused('an unknown query', () => q('frobnicate', {target: 'c1'}), /unknown query/);
  // ---- next-finding
  eq('next-finding: the latest review entry has 3 lines', [q('next-finding', {target: 'c1'}).next, q('next-finding', {target: 'c1'}).entry.number], [4, 7]);
  eq('next-finding --entry 2 (2 lines)', q('next-finding', {target: 'c1', entry: '2'}).next, 3);
  eq('next-finding: an idea with a review entry of 4 lines', q('next-finding', {target: 'solo'}).next, 5);
  eq('next-finding: no review entry', [q('next-finding', {target: 'empty'}).next, q('next-finding', {target: 'empty'}).entry], [1, null]);
  refused('next-finding --entry: not a review entry', () => q('next-finding', {target: 'c1', entry: '3'}), /no review entry 3/);
  // ---- coverage
  eq('coverage of a review disposition entry', q('coverage', {target: 'c1', positional: '3'}).coverage, 'bounded');
  refused('coverage: a review entry', () => q('coverage', {target: 'c1', positional: '2'}), /not a review disposition/);
  refused('coverage: no such entry', () => q('coverage', {target: 'c1', positional: '99'}), /no entry 99/);
  refused('coverage: no number', () => q('coverage', {target: 'c1'}), /needs an entry number/);
  // ---- acceptance and execution-approval (change targets)
  const acc = q('acceptance', {target: 'c1'});
  eq('acceptance: the latest entry, whole, with its results', [acc.entry.number, acc.entry.header.approved, acc.entry.body.includes('## Accepted'), acc.results], [8, 'yes', true, '1. Done item one: accepted on evidence 3.']);
  eq('acceptance: none recorded', q('acceptance', {target: 'c3'}).entry, null);
  refused('acceptance on an idea', () => q('acceptance', {target: 'idea solo'}), /for a change/);
  eq('execution-approval: the latest review entry that has the property (entry 7 has none)', [q('execution-approval', {target: 'c1'}).entry.number, q('execution-approval', {target: 'c1'}).value], [2, 'held']);
  eq('execution-approval: none', q('execution-approval', {target: 'c3'}).entry, null);
  refused('execution-approval on an idea', () => q('execution-approval', {target: 'idea solo'}), /for a change/);
  // ---- open-items (interim form, G14)
  const oi = (action, o = {}) => q('open-items', {target: 'c1', action, ...o});
  eq('open-items change.update: the accepted line only (the rejected one and the other action are not)', oi('change.update').routed.map(x => [x.disposition.number, x.line]), [[3, 'finding 1']]);
  eq('open-items change.update: each routed line carries its disposition, of and class and reach', oi('change.update').routed.map(x => [x.of, x.classAndReach]), [['review 2 line 1', 'substance; plan; change.update — add X']]);
  eq('open-items change.execute at A: the narrowed line counts, there is no entry of the action yet', oi('change.execute', {at: A}).routed.map(x => [x.disposition.number, x.line]), [[3, 'finding 3']]);
  eq('open-items change.execute: only dispositions later than its latest entry (entry 5) count', [oi('change.execute').since.number, oi('change.execute').routed.length], [5, 0]);
  eq('open-items change.execute: the blocker a later disposition names is closed, the other is open', oi('change.execute').blockers.map(b => b.number), [4]);
  eq('open-items: another action has none', [oi('review.planning').routed.length, oi('review.planning').blockers.length], [0, 0]);
  refused('open-items: no action', () => q('open-items', {target: 'c1'}), /needs --action/);
  // ---- the commands: usage and output print the contract; nothing more with --json; a refusal keeps one line first
  const cli = (...a) => run12('ledger-query.mjs', [...a, '--repo', repo]), block = contractBlock('ledger-query');
  for (const h of ['help', '--help']) { const r = run12('ledger-query.mjs', [h]); if (r.code !== 0 || !r.out.includes(block) || !r.out.startsWith('usage:')) problems.push(`ledger-query ${h}: exit ${r.code} or no usage and contract`); }
  const ok = cli('rounds', '--target', 'c1');
  if (ok.code !== 0 || !ok.out.trimEnd().endsWith(`\n\n${block}`.trimEnd()) || ok.out.indexOf(`\n\n${contractHeading('ledger-query')}\n`) < 0) problems.push(`ledger-query readable output: exit ${ok.code}; does not end with a blank line and the contract`);
  const js = cli('rounds', '--target', 'c1', '--json');
  if (js.code !== 0 || js.out.includes('Contract (') || JSON.parse(js.out).round !== 3) problems.push('ledger-query --json: exit, a contract line, or the wrong round');
  const rf = cli('rounds', '--target', 'nosuch'), rl = rf.err.split('\n');
  if (rf.code !== 1 || !/neither a change nor an idea/.test(rl[0]) || rl[1] !== contractHeading('ledger-query') || rf.err.split('\n').slice(1).join('\n').trimEnd() !== block) problems.push(`ledger-query refusal: exit ${rf.code}, first line "${rl[0]}"`);
  const rj = cli('rounds', '--target', 'nosuch', '--json');
  if (rj.code !== 1 || rj.err.includes('Contract (') || rj.err.trimEnd().includes('\n')) problems.push('ledger-query refusal --json: not one line');
  const r2 = cli('rounds', '--target', 'c1', '--nope');
  if (r2.code !== 2 || !r2.err.includes('usage:') || !r2.err.includes(block)) problems.push(`ledger-query exit 2: code ${r2.code}, usage or contract missing`);
  if (snap() !== before) problems.push('status, index or HEAD changed during the reads');
  // the two outputs that evidence.md records (task 11.5)
  const text = (query, o) => { const r = q(query, o); return renderResult(r).split(tmp).join('<tmp>'); };
  ledgerOutput = `$ node bin/ledger-query.mjs rounds --target c1 --repo <scratch>\n${text('rounds', {target: 'c1'})}\n\n$ node bin/ledger-query.mjs --kind review --of ${baseSha} --target c1 --repo <scratch>\n${text('kind', {target: 'c1', kind: 'review', of: baseSha})}`;
  return problems;
});

// 14. the chain reader (design D10; Automated Evidence 11)
section(14, 'chain reader: idea records, change records, the approval commit, proposal and design with changedSince, delivered work, and the contract', () => {
  const problems = [], eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: ${JSON.stringify(got)?.slice(0, 240)}, expected ${JSON.stringify(want).slice(0, 240)}`); };
  const repo = scratchRepo('s14'); commitFile(repo, 'README.md', 'scratch\n');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['remote', 'set-head', 'origin', 'main']);
  const w = (r, path, text) => { mkdirSync(join(r, dirname(path)), {recursive: true}); writeFileSync(join(r, path), text); };
  const add = (text, record, kind, target, {date = '2026-01-02', action = 'a.action', route = 'a route', props = {}} = {}) => {
    const def = cat.def(record, kind);
    return appendEntry(cat, text, {...sampleSpec(def), target, fields: {...SAMPLE, date, action, route}, props: {...sampleProps(def), ...props}}).text;
  };
  const clAdd = (text, kind, change, o = {}) => add(text, 'change-ledger', kind, {change}, o);
  const refused = (name, fn, re) => { try { fn(); problems.push(`${name}: not refused`); } catch (e) { if (!re.test(e.message)) problems.push(`${name}: refused with "${e.message}", expected ${re}`); } };
  const rd = (t, o = {}) => chainRead(repo, t, o);
  // ---- idea bar on the ideas branch: intent versions 1 and 2, a research plan and report, an idea ledger
  let idea = add(null, 'idea', 'intent', {idea: 'bar'}); idea = add(idea, 'idea', 'intent', {idea: 'bar'}, {date: '2026-01-03'});
  let research = add(null, 'research', 'plan', {idea: 'bar'}); research = add(research, 'research', 'report', {idea: 'bar'});
  const iled = add(add(null, 'idea-ledger', 'review', {idea: 'bar'}, {props: {of: 'idea › intent v1'}}), 'idea-ledger', 'disposition', {idea: 'bar'}, {props: {outcome: 'became', target: 'change c1 @ abc'}});
  for (const [f, t] of [['idea.md', idea], ['research.md', research], ['ledger.md', iled]]) w(repo, `ideas/bar/${f}`, t);
  const ideasTip = commitFiles({repo, branch: 'ideas', paths: ['idea.md', 'research.md', 'ledger.md'].map(f => `ideas/bar/${f}`), message: 'idea bar\n'}).commit;
  // ---- change c1: C1 the files, C2 the change.propose entry (the approval commit), C3 a later design, C4 delivered work and ticks, C5 a second change.propose entry
  const F1 = 'openspec/changes/c1', put = (path, text, msg) => commitFile(repo, path, text, msg);
  git(repo, ['switch', '-q', '-c', 'change/c1']);
  let led = clAdd(null, 'origin', 'c1', {props: {idea: 'bar', item: '1'}});
  w(repo, `${F1}/proposal.md`, 'proposal v1\n'); w(repo, `${F1}/design.md`, 'design v1\n'); w(repo, `${F1}/specs/foo/spec.md`, 'spec foo\n'); w(repo, `${F1}/drafts/note.md`, 'a draft\n');
  w(repo, `${F1}/tasks.md`, '# Tasks\n\n- [x] 1.1 First\n- [ ] 1.2 Second\n  - [x] 1.2.1 Nested\n  - [ ] 1.2.2 Other\n');
  git(repo, ['add', '--', F1]); const C1 = put(`${F1}/ledger.md`, led, 'c1: files');
  led = clAdd(led, 'blocker', 'c1', {action: 'change.execute', props: {task: '1.1', step: 's', of: 'none', safety: 'no', stop: 'none'}}); led = clAdd(led, 'review', 'c1', {action: 'review.planning', props: {of: 'change › tasks v1'}});
  led = clAdd(led, 'evidence', 'c1', {action: 'change.propose'});   // the entry of the approval
  const C2 = put(`${F1}/ledger.md`, led, `c1: change.propose entry\n\n${APPROVAL_TRAILERS('c1').join('\n')}\n`);
  const C3 = put(`${F1}/design.md`, 'design v2\n', 'c1: design v2');
  w(repo, 'src/code.txt', 'code\n'); git(repo, ['add', 'src/code.txt']); w(repo, `${F1}/tasks.md`, '# Tasks\n\n- [x] 1.1 First\n- [x] 1.2 Second\n  - [x] 1.2.1 Nested\n  - [x] 1.2.2 Other\n'); git(repo, ['add', '--', F1]);
  git(repo, ['commit', '-q', '-m', 'c1: delivery']); const C4 = g(repo, 'rev-parse', 'HEAD');
  git(repo, ['switch', '-q', 'main']);
  // c4: a change.propose entry, but no commit with the trailers
  git(repo, ['switch', '-q', '-c', 'change/c4']); w(repo, 'openspec/changes/c4/proposal.md', 'p4\n'); w(repo, 'openspec/changes/c4/design.md', 'd4\n'); git(repo, ['add', '--', 'openspec/changes/c4']);
  const C4a = put('openspec/changes/c4/ledger.md', clAdd(clAdd(null, 'origin', 'c4', {props: {idea: 'none', item: 'none'}}), 'evidence', 'c4', {action: 'change.propose'}), 'c4: a change.propose entry, no trailers'); git(repo, ['switch', '-q', 'main']);
  // c2: merged into main as a change folder, then its design changed, then archived by a move
  const F2 = 'openspec/changes/c2', AF2 = 'openspec/changes/archive/2026-01-05-c2';
  w(repo, `${F2}/proposal.md`, 'proposal c2\n'); w(repo, `${F2}/design.md`, 'design c2 v1\n'); git(repo, ['add', '--', F2]);
  const M1 = put(`${F2}/ledger.md`, clAdd(clAdd(null, 'origin', 'c2', {props: {idea: 'none', item: 'none'}}), 'evidence', 'c2', {action: 'change.propose'}), `c2 merged\n\n${APPROVAL_TRAILERS('c2').join('\n')}\n`);
  const M2 = put(`${F2}/design.md`, 'design c2 v2\n', 'c2 design v2');
  mkdirSync(join(repo, 'openspec/changes/archive'), {recursive: true}); git(repo, ['mv', F2, AF2]); git(repo, ['commit', '-q', '-m', 'archive c2']); const M3 = g(repo, 'rev-parse', 'HEAD');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['fetch', '-q', 'origin']);
  const snap = () => [g(repo, 'status', '--porcelain=v2', '--branch'), g(repo, 'ls-files', '-s'), g(repo, 'rev-parse', 'HEAD'), g(repo, 'symbolic-ref', 'HEAD')].join('\n'), before = snap();
  // ---- an active change
  const r = rd('change c1');
  eq('the commit read is the change tip, from the local branch', [r.commit, r.site.source, r.site.folder], [C4, 'local', F1]);
  eq('idea records: the latest intent version, whole, with the commit read', [r.idea.idea, r.idea.commit, r.idea.intent.number, r.idea.intent.path, r.idea.intent.commit, r.idea.intent.body.includes('## Objective')], ['bar', ideasTip, 2, 'ideas/bar/idea.md', ideasTip, true]);
  eq('idea records: every research plan and report, and the idea ledger entries', [r.idea.research.map(e => [e.kind, e.path]), r.idea.ledger.map(e => e.kind)], [[['plan', 'ideas/bar/research.md'], ['report', 'ideas/bar/research.md']], ['review', 'disposition']]);
  eq('change records: every file under specs, every draft, each with path and commit', [r.change.specs.map(s => [s.path, s.commit]), r.change.drafts.map(s => [s.path, s.commit])], [[[`${F1}/specs/foo/spec.md`, C4]], [[`${F1}/drafts/note.md`, C4]]]);
  eq('tasks: every id with its tick, nested ones too', r.change.tasks.tasks.map(t => [t.id, t.done]), [['1.1', true], ['1.2', true], ['1.2.1', true], ['1.2.2', true]]);
  eq('the change ledger entries', [r.change.ledger.path, r.change.ledger.commit, r.change.ledger.entries.map(e => e.kind)], [`${F1}/ledger.md`, C4, ['origin', 'blocker', 'review', 'evidence']]);
  eq('the approval commit is the one with the trailers of meaning written', r.change.approval, C2);
  eq('proposal at the approval commit, unchanged since', [r.change.proposal.approval, r.change.proposal.changedSince, r.change.proposal.record.text, r.change.proposal.record.commit], [C2, false, 'proposal v1\n', C2]);
  eq('design at the approval commit, changed since', [r.change.design.changedSince, r.change.design.record.text, r.change.design.record.commit, r.change.design.current.commit], [true, 'design v1\n', C2, C4]);
  eq('delivered work: files outside the change folder since the merge base', r.change.delivered, ['src/code.txt']);
  // ---- --at
  const r2 = rd('change c1', {at: C2});
  eq('--at C2: the change records at that commit, the idea records at the ideas tip', [r2.commit, r2.idea.commit, r2.change.tasks.tasks.map(t => t.done), r2.change.design.changedSince, r2.change.proposal.changedSince, r2.change.delivered], [C2, ideasTip, [true, false, true, false], false, false, []]);
  const r3 = rd('change c1', {at: C3});
  eq('--at C3: the design has changed since the approval', [r3.change.approval, r3.change.design.changedSince, r3.change.proposal.changedSince], [C2, true, false]);
  const r1 = rd('change c1', {at: C1});
  eq('--at C1: no commit with the trailers yet, so the approval is unknown (G17)', [r1.change.approval, r1.change.proposal.approval, r1.change.proposal.gap, r1.change.proposal.changedSince, r1.change.design.changedSince, r1.change.design.record.text], [null, 'unknown', 'G17', 'undetermined', 'undetermined', 'design v1\n']);
  // a later second change.propose entry: the latest commit that adds one is the approval commit
  git(repo, ['switch', '-q', 'change/c1']); const C5 = put(`${F1}/ledger.md`, clAdd(clAdd(null, 'origin', 'c1', {props: {idea: 'bar', item: '1'}}) && g(repo, 'show', `${C4}:${F1}/ledger.md`).replace(/\n*$/, '\n'), 'evidence', 'c1', {action: 'change.propose', date: '2026-01-09'}), `c1: a second change.propose entry\n\n${APPROVAL_TRAILERS('c1').join('\n')}\n`); git(repo, ['switch', '-q', 'main']);
  const r5 = rd('change c1');
  eq('the latest commit with the trailers is the approval commit', [r5.change.approval, r5.change.design.changedSince, r5.change.design.record.text], [C5, false, 'design v2\n']);
  // ---- no change.propose entry at all
  const r4 = rd('change c4');
  eq('unknown approval: the files are read at the commit read, changedSince is undetermined, G17 is named', [r4.change.approval, r4.change.proposal.gap, r4.change.proposal.changedSince, r4.change.proposal.record.commit, r4.change.design.record.text, r4.commit], [null, 'G17', 'undetermined', C4a, 'd4\n', C4a]);
  // ---- an archived change: the approval is found across the move to the archive path; delivered work is not computed
  const ra = rd('change c2');
  eq('archived: the approval commit is found in the history of both paths', [ra.site.source, ra.site.folder, ra.change.approval, ra.commit], ['archive', AF2, M1, M3]);
  eq('archived: proposal and design at the approval commit; the design changed since', [ra.change.proposal.changedSince, ra.change.proposal.record.text, ra.change.design.changedSince, ra.change.design.record.text, ra.change.design.record.path], [false, 'proposal c2\n', true, 'design c2 v1\n', `${F2}/design.md`]);
  eq('archived: delivered work is not computed, and the result says so', [ra.change.delivered, ra.change.deliveredNote], [null, 'not computed for an archived change']);
  // ---- an idea target
  const ri = rd('idea bar');
  eq('an idea target: the idea records only', [ri.change, ri.idea.intent.number, ri.idea.ledger.length], [null, 2, 2]);
  refused('an unknown target', () => rd('nosuch'), /neither a change nor an idea/);
  refused('--at that is not a commit', () => rd('change c1', {at: 'nosuchref'}), /does not resolve/);
  // ---- the command prints its contract
  const cli = (...a) => run12('chain-reader.mjs', [...a, '--repo', repo]), block = contractBlock('chain-reader');
  for (const h of ['help', '--help']) { const o = run12('chain-reader.mjs', [h]); if (o.code !== 0 || !o.out.includes(block) || !o.out.startsWith('usage:')) problems.push(`chain-reader ${h}: exit ${o.code} or no usage and contract`); }
  const ok = cli('change c1');
  if (ok.code !== 0 || !ok.out.trimEnd().endsWith(`\n\n${block}`) || !ok.out.includes(`approval commit: ${C5.slice(0, 9)}`)) problems.push(`chain-reader readable output: exit ${ok.code}; not the output followed by one blank line and the contract`);
  const js = cli('change c1', '--json');
  if (js.code !== 0 || js.out.includes('Contract (') || JSON.parse(js.out).change.approval !== C5) problems.push('chain-reader --json: exit, a contract line, or the wrong approval');
  const rf = cli('nosuch'), rl = rf.err.split('\n');
  if (rf.code !== 1 || !/neither a change nor an idea/.test(rl[0]) || rf.err.split('\n').slice(1).join('\n').trimEnd() !== block) problems.push(`chain-reader refusal: exit ${rf.code}, first line "${rl[0]}"`);
  const rj = cli('nosuch', '--json');
  if (rj.code !== 1 || rj.err.includes('Contract (') || rj.err.trimEnd().includes('\n')) problems.push('chain-reader refusal --json: not one line');
  const r2x = cli('change c1', '--nope');
  if (r2x.code !== 2 || !r2x.err.includes('usage:') || !r2x.err.includes(block)) problems.push(`chain-reader exit 2: code ${r2x.code}`);
  if (snap() !== before) problems.push('status, index or HEAD changed during the reads');
  return problems;
});

// 15. idea state (design D10; Automated Evidence 11)
section(15, 'idea state: each row of D6 through the command, undetermined with its gap, the entries the state rests on, and the contract', () => {
  const problems = [], eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) problems.push(`${name}: ${JSON.stringify(got)?.slice(0, 240)}, expected ${JSON.stringify(want).slice(0, 240)}`); };
  const repo = scratchRepo('s15'); commitFile(repo, 'README.md', 'scratch\n');
  git(repo, ['push', '-q', 'origin', 'main']); git(repo, ['remote', 'set-head', 'origin', 'main']);
  const w = (path, text) => { mkdirSync(join(repo, dirname(path)), {recursive: true}); writeFileSync(join(repo, path), text); };
  const add = (text, record, kind, target, props = {}) => { const def = cat.def(record, kind); return appendEntry(cat, text, {...sampleSpec(def), target, props: {...sampleProps(def), ...props}}).text; };
  const dispo = (slug, list) => list.reduce((t, [outcome, target]) => add(t, 'idea-ledger', 'disposition', {idea: slug}, {outcome, target}), null);
  const files = [], put = (slug, f, text) => { w(`ideas/${slug}/${f}`, text); files.push(`ideas/${slug}/${f}`); };
  const intent = slug => add(add(null, 'idea', 'intent', {idea: slug}), 'idea', 'intent', {idea: slug});
  put('closed', 'idea.md', intent('closed')); put('closed', 'ledger.md', dispo('closed', [['withdrawn', 'none']]));
  put('real', 'idea.md', intent('real')); put('real', 'ledger.md', dispo('real', [['realized', 'change c @ abc']]));
  put('fresh', 'idea.md', intent('fresh'));
  put('going', 'idea.md', add(intent('going'), 'idea', 'sequence', {idea: 'going'})); put('going', 'ledger.md', dispo('going', [['became', 'change c1 @ abc']]));
  put('nointent', 'ledger.md', add(null, 'idea-ledger', 'review', {idea: 'nointent'}, {of: 'idea › intent v1'}));
  put('mixed', 'idea.md', intent('mixed')); put('mixed', 'ledger.md', dispo('mixed', [['withdrawn', 'none'], ['realized', 'change c @ abc']]));
  const tip = commitFiles({repo, branch: 'ideas', paths: files, message: 'ideas\n'}).commit;
  git(repo, ['switch', '-q', '-c', 'change/c1']); commitFile(repo, 'openspec/changes/c1/ledger.md', add(null, 'change-ledger', 'origin', {change: 'c1'}, {idea: 'going', item: '1'}), 'c1'); git(repo, ['switch', '-q', 'main']);
  git(repo, ['fetch', '-q', 'origin']);
  const snap = () => [g(repo, 'status', '--porcelain=v2', '--branch'), g(repo, 'ls-files', '-s'), g(repo, 'rev-parse', 'HEAD'), g(repo, 'symbolic-ref', 'HEAD')].join('\n'), before = snap();
  const st = s => ideaStateOf(repo, s);
  const pick = (r, ...ks) => ks.map(k => r[k]);
  eq('closed', pick(st('closed'), 'state', 'outcome', 'closing'), ['closed', 'withdrawn', true]);
  eq('realized is not closing', pick(st('real'), 'state', 'closing'), ['realized', false]);
  eq('not started', pick(st('fresh'), 'state', 'changes'), ['not started', []]);
  eq('started, with the change that names it and the became disposition', [st('going').state, st('going').changes.map(c => [c.name, c.state]), st('going').became.map(b => [b.entry, b.target])], ['started', [['c1', 'active']], [[1, 'change c1 @ abc']]]);
  eq('no intent entry: undetermined, G5', pick(st('nointent'), 'state', 'gap'), ['undetermined', 'G5']);
  eq('different outcomes: undetermined, G11', pick(st('mixed'), 'state', 'gap'), ['undetermined', 'G11']);
  eq('a name that matches no idea is unknown', st('nosuch').state, 'unknown');
  eq('the commit read', [st('closed').read.tip, st('closed').read.source], [tip, 'local']);
  eq('rests on: intent versions, sequence versions, disposition entries', [st('going').restsOn], [{intentVersions: [1, 2], sequenceVersions: [3], dispositions: [{entry: 1, outcome: 'became', target: 'change c1 @ abc'}]}]);
  eq('rests on for an idea with two dispositions', st('mixed').restsOn.dispositions.map(d => [d.entry, d.outcome]), [[1, 'withdrawn'], [2, 'realized']]);
  // the same states as section 11's derivation: loadIdea and the command agree
  for (const s of ['closed', 'real', 'fresh', 'going', 'nointent', 'mixed']) { const a = loadIdea(repo, s), b = st(s); if (a.state !== b.state || a.gap !== b.gap) problems.push(`${s}: loadIdea and idea-state disagree`); }
  const cli = (...a) => run12('idea-state.mjs', [...a, '--repo', repo]), block = contractBlock('idea-state');
  for (const h of ['help', '--help']) { const o = run12('idea-state.mjs', [h]); if (o.code !== 0 || !o.out.includes(block) || !o.out.startsWith('usage:')) problems.push(`idea-state ${h}: exit ${o.code} or no usage and contract`); }
  const ok = cli('mixed');
  if (ok.code !== 0 || !ok.out.includes('undetermined (G11') || !ok.out.trimEnd().endsWith(`\n\n${block}`)) problems.push(`idea-state text: exit ${ok.code}; no G11 or no contract at the end`);
  const js = cli('going', '--json');
  if (js.code !== 0 || js.out.includes('Contract (') || JSON.parse(js.out).state !== 'started') problems.push('idea-state --json: exit, a contract line, or the wrong state');
  const g5 = JSON.parse(cli('nointent', '--json').out);
  if (g5.state !== 'undetermined' || g5.gap !== 'G5') problems.push('idea-state --json: G5 not reported');
  const bad = run12('idea-state.mjs', ['--repo', repo]);
  if (bad.code !== 2 || !bad.err.includes('usage:') || !bad.err.includes(block)) problems.push(`idea-state without an idea: exit ${bad.code}`);
  const bad2 = cli('going', '--nope');
  if (bad2.code !== 2) problems.push(`idea-state unknown option: exit ${bad2.code}`);
  if (snap() !== before) problems.push('status, index or HEAD changed during the reads');
  return problems;
});

// R2b D2.4 (Automated Evidence 5): an entry filled from the review template, for review.planning and review.delivery, parses; its
// `reviewed commit` line is read where K reads it (dispatch.firstLine), and its Lines hold one `###` section per card step
import * as DSP from './lib/dispatch.mjs';
import {readLines, reviewedCommit, sectionSha, sectionOrNone, bodyChecked, reviewLines, sectionLines} from './lib/records.mjs';
import {traceRows, draftTrace, traceGaps} from './lib/trace-table.mjs';
section(40, 'the review template: an entry filled from it parses for review.planning and review.delivery, with the reviewed commit and one line per step', () => {
  const problems = [], tmpl = read('templates/change-ledger/review.md'), doc = loadFramework(K);
  if (!/^reviewed commit: <commit>$/m.test(sectionText(tmpl, 'Coverage and rigor'))) problems.push('the template has no "reviewed commit: <commit>" line under Coverage and rigor');
  if (!/^### <step label> · <what was checked>$/m.test(sectionText(tmpl, 'Lines'))) problems.push('the template has no "### <step label>" section under Lines');
  for (const action of ['review.planning', 'review.delivery']) {
    const steps = doc.actions.find(a => a.id === action).steps.map(x => x.label);
    const text = buildEntry(cat, {record: 'change-ledger', kind: 'review', target: {change: 'alpha'}, number: 1, fields: {action, route: 'pending', session: 's', source: 's', purpose: 'p', authority: 'none needed', base: 'abc1234', summary: 'review'}, props: {subject: 'specs and tasks', coverage: 'new', rigor: 'Focused', result: 'pass', of: 'entry 1'}});
    const filled = text.replace('## Coverage and rigor\n', '## Coverage and rigor\nNew coverage, focused rigor; round 1.\nreviewed commit: 1234567abc\nbaseline: 7654321abc\n')
      .replace('## Lines\n', '## Lines\n' + steps.map(l => `### ${l} · the ${l} check\nof: entry 1\n- **Step and product**: ${l} at 1234567\n- **Reference**: the design\n- **Result**: pass\n`).join('\n'));
    let rec; try { rec = parseRecord(filled); } catch (e) { problems.push(`${action}: the filled entry does not parse: ${e.message}`); continue; }
    for (const m of validateRecord(rec, cat)) problems.push(`${action}: ${m}`);
    const e = rec.entries[0], fl = DSP.firstLine(e), lines = readLines(body(e));
    if (fl.reviewed !== '1234567abc') problems.push(`${action}: the reviewed commit reads as ${fl.reviewed}`);
    if (reviewedCommit(e) !== '1234567abc' || sectionSha(e, 'baseline') !== '7654321abc') problems.push(`${action}: reviewedCommit/sectionSha read ${reviewedCommit(e)}/${sectionSha(e, 'baseline')}`);
    if (lines.map(x => x.label).join() !== steps.join() || lines.some(x => x.of !== 'entry 1')) problems.push(`${action}: the lines read as ${lines.map(x => `${x.label}/${x.of}`).join(', ')}, not one per step (${steps.join(', ')})`);
  }
  const other = parseRecord(buildEntry(cat, {record: 'change-ledger', kind: 'review', target: {change: 'alpha'}, number: 1, fields: {action: 'review.planning', route: 'pending', session: 's', source: 's', purpose: 'p', authority: 'none needed', base: 'abc1234', summary: 'review'}, props: {subject: 'specs and tasks', coverage: 'new', rigor: 'Focused', result: 'pass', of: 'entry 1'}}).replace('## Limitations\n', '## Limitations\nreviewed commit: 1234567abc\n')).entries[0];
  if (reviewedCommit(other) !== null) problems.push('reviewedCommit reads a line outside the Coverage and rigor section');
  return problems;
});
function sectionText(t, name) { const i = t.indexOf(`\n## ${name}\n`); if (i < 0) return ''; const j = t.indexOf('\n## ', i + 4); return t.slice(i, j < 0 ? undefined : j); }

// R2b D2.7 (Automated Evidence 7): `osgk record-header --help --record <id>` prints that record's declared properties for each kind
section(41, 'record-header --help --record <id>: each kind of the record with its declared properties and body headings in order; an unknown record named', () => {
  const problems = [], osgk = args => spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'record-header', ...args], {encoding: 'utf8'});
  for (const id of cat.records) for (const args of [['--help', '--record', id], ['--record', id, '--help']]) {
    const r = osgk(args), defs = [...cat.defs.values()].filter(d => d.record === id);
    if (r.status !== 0) { problems.push(`${args.join(' ')}: exit ${r.status} ${r.stderr.split('\n')[0]}`); continue; }
    for (const d of defs) {
      const i = r.stdout.indexOf(`\n  --kind ${d.kind}`); if (i < 0) { problems.push(`${id}: kind ${d.kind} not shown`); continue; }
      const block = r.stdout.slice(i + 1).split('\n  --kind ')[0];
      for (const p of d.props) if (!block.includes(`\n    --${p.name} `)) problems.push(`${id} › ${d.kind}: property ${p.name} not shown`);
      if (d.sections?.length && !block.includes(`\n    body headings, in order (--body-file): ${d.sections.join(', ')}`)) problems.push(`${id} › ${d.kind}: the body headings are not shown in order`);   // R2b task 8.2
    }
  }
  const cov = osgk(['--help', '--record', 'change-ledger']).stdout;
  if (!cov.includes('    --coverage new | bounded | effectively new | unbounded')) problems.push('the review entry\'s coverage values are not shown');
  const bad = osgk(['--help', '--record', 'chnge-ledger']);
  if (bad.status !== 2 || !bad.stderr.startsWith('unknown record "chnge-ledger" (did you mean change-ledger?)')) problems.push(`an unknown record: exit ${bad.status} ${bad.stderr.split('\n')[0]}`);
  const plain = osgk(['--help']);
  if (plain.status !== 0 || !plain.stdout.startsWith('usage:')) problems.push('record-header --help no longer prints the usage');
  return problems;
});

// Task 1.1 (change records-written-by-commands, decisions 3 and 8): `record-header` derives the record and the target from the file's path;
// a given equal value is accepted and reported ignored, a different one refused; an in-session style call with the values still works.
import * as RH from './record.mjs';
function derivedHeaderCases() {   // run by section 42, beside the other record-header cases
  const problems = [], dir = mkdtempSync(join(tmpdir(), 'osgk-s43-'));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  try {
    const file = join(dir, 'openspec/changes/x/ledger.md');
    const call = (extra, f = file) => { const r = RH.run('write', ['--file', f, '--kind', 'evidence', '--task', '1', '--outcome', 'done', '--action', 'change.execute', '--route', 'pending', '--session', 's', '--source', 'src', '--purpose', 'p', '--authority', 'none needed', '--base', 'abc1234', '--summary', 'sum', ...extra], {env, cwd: dir}); return {status: r.status, stdout: r.stdout, stderr: r.stderr}; };
    const a = call([]), ea = a.status === 0 ? parseRecord(readFileSync(file, 'utf8')).entries[0] : null;
    if (!ea || get(ea, 'record') !== 'change-ledger' || get(ea, 'change') !== 'x') problems.push(`(a) no --record: exit ${a.status} ${a.stderr.split('\n')[0]}; record ${ea && get(ea, 'record')}, change ${ea && get(ea, 'change')}`);
    const b = call(['--record', 'idea-ledger']);
    if (b.status !== 1 || !b.stderr.startsWith('derived-differs (retry-safe): --record idea-ledger differs from change-ledger, derived from ')) problems.push(`(b) a different --record: exit ${b.status} ${b.stderr.split('\n')[0]}`);
    const c = call(['--record', 'change-ledger', '--change', 'x']);
    if (c.status !== 0 || !c.stdout.includes('--record: ignored (derived)') || !c.stdout.includes('--change: ignored (derived)')) problems.push(`(c) an equal --record: exit ${c.status} ${c.stderr.split('\n')[0]} ${c.stdout.split('\n').slice(0, 3).join('|')}`);
    const d = call(['--change', 'y']);
    if (d.status !== 1 || !d.stderr.startsWith('derived-differs (retry-safe): --change y differs from x')) problems.push(`(b2) a different --change: exit ${d.status} ${d.stderr.split('\n')[0]}`);
    const e = call(['--record', 'change-ledger', '--change', 'z'], join(dir, 'elsewhere.md'));
    if (e.status !== 0 || /--(record|change): ignored \(derived\)/.test(e.stdout)) problems.push(`(d) a file that derives nothing keeps the old behaviour: exit ${e.status} ${e.stderr.split('\n')[0]}`);
    const n = parseRecord(readFileSync(file, 'utf8')).entries.length;
    if (n !== 2) problems.push(`entries in the ledger: ${n}, expected 2 (a and c)`);
    const rec = readFileSync(join(K, 'bin/record.mjs'), 'utf8');
    if (/const FIXED = \[/.test(rec) || (rec.match(/const SUPPLIED/g) ?? []).length !== 1) problems.push('record.mjs still has its own key list, or lost SUPPLIED');
  } finally { rmSync(dir, {recursive: true, force: true}); }
  return problems;
}

// Task 5.1 (decision 4): what a command knows is drafted; a value the agent gives that equals it is accepted. Records-side cases:
// a disposition's `of`, an acceptance's `of` and `## Delivery commit`, and a trace table's rows.
function draftedFieldCases() {
  const problems = [], dir = mkdtempSync(join(tmpdir(), 'osgk-s44-'));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  try {
    const common = ['--action', 'review.dispose', '--route', 'pending', '--session', 's', '--source', 'src', '--purpose', 'p', '--authority', 'none needed', '--base', 'abc1234', '--summary', 'sum'];
    const call = (file, kind, extra, text) => { const bf = join(dir, 'b.md'); writeFileSync(bf, text); const r = RH.run('write', ['--file', file, '--kind', kind, ...extra, '--body-file', bf], {env, cwd: dir}); return {status: r.status, stderr: r.stderr, stdout: r.stdout}; };
    const last = f => parseRecord(readFileSync(f, 'utf8')).entries.at(-1);
    // (a) a disposition's `of` from the sections' of: lines
    const lines = '## Lines\n### one\nof: review 3 line 2\n- **Source**: s\n\n### two\nof: review 3 line 4\n\n### three\nof: blocker 5\n\n## Route\nr\n';
    const f1 = join(dir, 'openspec/changes/x/ledger.md'), dargs = ['--action', 'review.dispose', '--route', 'correct plan', '--session', 's', '--source', 'src', '--purpose', 'p', '--base', 'abc1234', '--summary', 'sum', '--coverage', 'bounded'];
    let r = call(f1, 'review disposition', dargs, lines), e = r.status === 0 ? last(f1) : null;
    if (!e || get(e, 'of') !== 'review 3 lines 2, 4; blocker 5') problems.push(`(a) of derived: exit ${r.status} ${r.stderr.split('\n')[0]} of ${e && get(e, 'of')}`);
    r = call(f1, 'review disposition', [...dargs, '--of', 'review 3 lines 2, 4; blocker 5'], lines); e = r.status === 0 ? last(f1) : null;
    if (!e || get(e, 'of') !== 'review 3 lines 2, 4; blocker 5') problems.push(`(a) an equal --of is accepted: exit ${r.status} ${r.stderr.split('\n')[0]}`);
    r = call(f1, 'review disposition', [...dargs, '--of', 'review 3'], lines); e = r.status === 0 ? last(f1) : null;
    if (!e || get(e, 'of') !== 'review 3') problems.push(`(a) a given --of that differs is kept: exit ${r.status} ${r.stderr.split('\n')[0]} of ${e && get(e, 'of')}`);
    r = call(f1, 'review disposition', [...dargs, '--of', 'review 9'], '## Lines\n### one\nno of line here\n\n## Route\nr\n');
    if (r.status !== 0 || get(last(f1), 'of') !== 'review 9') problems.push(`(a) sections with no of: line leave --of as given: exit ${r.status} ${r.stderr.split('\n')[0]}`);
    // (b) an acceptance's of and Delivery commit from the delivery review entry
    const sha = 'a'.repeat(40), f2 = join(dir, 'openspec/changes/y/ledger.md'); mkdirSync(dirname(f2), {recursive: true});
    const hdr = (n, kind, action, route, extra) => `entry: ${n}\nkind: ${kind}\nrecord: change-ledger\nchange: y\naction: ${action}\nroute: ${route}\ndate: 2026-12-02\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc1234\nsummary: s\n${extra}`;
    writeFileSync(f2, `# Change ledger · change y\n\n---\n\n${hdr(1, 'origin', 'change.propose', 'meaning written', 'idea: none\nitem: none\nplanning-only: none\n\n## Idea\nx\n\n## Roadmap item\nnone\n')}\n---\n\n${hdr(2, 'review', 'review.delivery', 'delivery passed', `subject: delivery\ncoverage: new\nrigor: Focused\nresult: pass\nof: entries 1, 3\n\n## Coverage and rigor\nreviewed commit: ${sha}\nbaseline: ${'b'.repeat(40)}\n`)}`);
    const aargs = ['--action', 'change.complete', '--route', 'pending', '--session', 's', '--source', 'src', '--purpose', 'p', '--authority', 'the owner: yes', '--base', 'abc1234', '--summary', 'sum', '--approved', 'yes', '--realized', 'not asked', '--local-only-grant', 'not asked', '--pre-integration-check', 'not waived'];
    const acc = '## Accepted\n1. accepted\n\n## Approval\nthe owner: yes\n\n## Realized\nnot asked: other items remain\n';
    r = call(f2, 'acceptance', aargs, acc); e = r.status === 0 ? last(f2) : null;
    const dc = e ? sectionLines(body(e), 'Delivery commit').join('\n').trim() : '';
    if (!e || get(e, 'of') !== 'review 2; evidence 1, 3' || dc !== `${sha}, review entry 2`) problems.push(`(b) acceptance drafted: exit ${r.status} ${r.stderr.split('\n')[0]} of ${e && get(e, 'of')} commit ${dc}`);
    r = call(f2, 'acceptance', [...aargs, '--of', 'review 2; evidence 1, 3'], acc.replace('## Approval', `## Delivery commit\n${sha}, review entry 2\n\n## Approval`)); e = r.status === 0 ? last(f2) : null;
    if (!e || get(e, 'of') !== 'review 2; evidence 1, 3' || (body(e).match(/^## Delivery commit$/gm) ?? []).length !== 1) problems.push(`(b) an equal --of and a given section are accepted once: exit ${r.status} ${r.stderr.split('\n')[0]}`);
    // (c) a trace table's rows, with empty judgment cells; a table already written is kept
    const idea = `# Idea\n\n---\n\nversion: 1\nkind: intent\nrecord: idea\nidea: i\nsummary: s\n\n## Objective\nobj\n\n## Boundaries\nb\n\n## Definition of done\n1. Done 1 (must-have): the first claim — observed by: owner\n\n## Measures of success\n1. Success 1: a measure — confirmed: at completion\n\n## Open questions\n1. Question 1: why? — now\n\n## Evidence at hand\nnone\n`;
    const rows = traceRows(idea, null), want = ['Objective', 'Boundaries', 'Done 1: the first claim', 'Success 1: a measure', 'Question 1: why?', 'Evidence at hand'];
    if (rows.join('|') !== want.join('|')) problems.push(`(c) trace rows: ${JSON.stringify(rows)}`);
    const t = draftTrace('## Summary\nx\n\n## Trace\nrequired.\n\n## Other open items\nnone\n', rows);
    if (!/\| Objective \| \|\n/.test(t) || !/^## Other open items/m.test(t) || traceGaps(`## Trace\n${t.split('## Trace\n')[1]}`).length !== rows.length) problems.push(`(c) the drafted table: ${t}`);
    const kept = '## Trace\n| Part | Where it now lives |\n|---|---|\n| Objective | dropped: "no" |\n';
    if (draftTrace(kept, rows) !== kept) problems.push('(c) a table the agent wrote was changed');
  } finally { rmSync(dir, {recursive: true, force: true}); }
  return problems;
}

// Task 4.1 (decision 7): optional sections, the short pass line, and every archived ledger still valid with the new catalogue.
function optionalSectionCases() {
  const problems = [], cat = catalogue(), def = cat.def('change-ledger', 'evidence');
  const full = `## Number\nnone\n\n## Claim\nc\n\n## Command or observation\no\n\n## Result\npassed\n\n## Path or commit\nnone\n\n## Limitation\nl\n\n## Verification\npass\n`;
  const without = (...hs) => full.split('\n\n').filter(b => !hs.some(h => b.startsWith(h))).join('\n\n');
  const optionals = ['change-ledger/review:## Limitations', 'change-ledger/evidence:## Path or commit', 'change-ledger/evidence:## Limitation', 'change-ledger/completion:## Recovery', 'change-ledger/review disposition:## Owner direction', 'change-ledger/review disposition:## Limitations'];
  const marked = [...cat.defs.entries()].flatMap(([k, d]) => [...(d.optional ?? [])].map(h => `${k}:${h}`)).sort().join('|');
  if (marked !== [...optionals].sort().join('|')) problems.push(`(a) the optional sections: ${marked}`);
  try { bodyChecked(def, without('## Limitation')); } catch (e) { problems.push(`(b) a body without ## Limitation is refused: ${e.message.split('\n')[0]}`); }
  const e1 = {header: [], rest: ['', ...without('## Limitation').split('\n')]};
  if (sectionOrNone(e1, def, '## Limitation').join() !== 'none' || sectionOrNone(e1, def, 'Claim')[0] !== 'c') problems.push(`(b) reads none for a left-out optional section: ${sectionOrNone(e1, def, '## Limitation')}`);
  try { bodyChecked(def, without('## Claim')); problems.push('(c) a body without ## Claim is accepted'); } catch (e) { if (!/the heading "## Claim" is missing/.test(e.message)) problems.push(`(c) the refusal does not name ## Claim: ${e.message.split('\n')[0]}`); }
  try { bodyChecked(def, full.replace('## Limitation', '## Limitations')); problems.push('(c2) a heading not in the template is accepted'); } catch { /* refused */ }
  const short = '### plan-faithful · the plan against the design\nof: plan 1\n- **Result**: pass at 1234567abc, against the design\n\n### done-items · full\nof: plan 1\n- **Step and product**: s\n- **Reference**: r\n- **Result**: open claim\n';
  const e2 = {header: [], rest: ['', '## Lines', ...short.split('\n')]}, ls = reviewLines(e2);
  if (ls.length !== 2 || !ls[0].pass || ls[0].open || ls[1].pass || !ls[1].open) problems.push(`(d) the short pass line reads as pass: ${JSON.stringify(ls)}`);
  const root = join(K, '..', 'openspec/changes/archive');
  let n = 0;
  for (const d of existsSync(root) ? readdirSync(root) : []) {
    const f = join(root, d, 'ledger.md'); if (!existsSync(f)) continue;
    try { const r = parseRecord(readFileSync(f, 'utf8')); for (const e of r.entries) { const errs = validateRecord({entries: [e]}, cat); if (errs.length) problems.push(`(e) ${d}: ${errs[0]}`); if (get(e, 'kind') === 'review') reviewLines(e); } n++; } catch (x) { problems.push(`(e) ${d}: ${x.message}`); }
  }
  if (n === 0) problems.push('(e) no archived ledger was read');
  return problems;
}

// Task 2.1 (decision 1): the evidence defaults, in section 42's scratch repository (a plan commit on change/alpha).
function evidenceDefaultsCases(dir, env) {
  const problems = [], file = join(dir, 'openspec/changes/alpha/ledger.md'), claim = 'a claim line that is long enough to be cut at one hundred and twenty characters, which this one passes, so the rest is dropped from the summary';
  const mk = (claimText, path) => `## Number\nnone\n\n## Claim\n${claimText}\nmore\n\n## Command or observation\nran it\n\n## Result\npassed\n\n${path === null ? '' : `## Path or commit\n${path}\n\n`}## Limitation\nnone\n\n## Verification\npass: ok\n`;
  writeFileSync(join(dir, 'new.txt'), 'n\n');
  const viaFile = (extra, text) => { const f = join(dir, 'body-in.md'); writeFileSync(f, text); const r = RH.run('write', ['--file', file, '--kind', 'evidence', '--task', '3', '--outcome', 'done', '--action', 'change.execute', '--route', 'pending', '--session', 's', '--base', 'abc1234', ...extra, '--body-file', f], {env, cwd: dir}); return r; };
  const last = () => parseRecord(readFileSync(file, 'utf8')).entries.at(-1);
  const a = viaFile([], mk(claim, '')), ea = a.status === 0 ? last() : null;
  if (!ea) problems.push(`defaults: exit ${a.status} ${a.stderr.split('\n')[0]}`);
  else {
    const want = {source: 'task 3 of tasks.md, its proof and the delivered work', purpose: 'record task 3 as done', authority: 'none needed', summary: `task 3 done: ${claim.slice(0, 120)}`};
    for (const [k, v] of Object.entries(want)) if (get(ea, k) !== v) problems.push(`defaults: ${k} is "${get(ea, k)}", expected "${v}"`);
    if (!/## Path or commit\n(?:- .*\n)*- new\.txt\n/.test(body(ea))) problems.push(`defaults: the empty Path or commit was not drafted from the changed paths: ${JSON.stringify(body(ea).slice(body(ea).indexOf('## Path'), body(ea).indexOf('## Path') + 60))}`);
  }
  const b = viaFile(['--summary', 'mine', '--source', 'src'], mk('c', null)), eb = b.status === 0 ? last() : null;
  if (!eb || get(eb, 'summary') !== 'mine' || get(eb, 'source') !== 'src' || get(eb, 'purpose') !== 'record task 3 as done') problems.push(`given values win: exit ${b.status} ${b.stderr.split('\n')[0]}`);
  else if (!/## Path or commit\n(?:- .*\n|none\n)/.test(body(eb))) problems.push('a Path or commit left out was not drafted');
  const c = viaFile([], mk('c', 'src/a.mjs')), ec = c.status === 0 ? last() : null;
  if (!ec || !/## Path or commit\nsrc\/a\.mjs\n/.test(body(ec))) problems.push('a Path or commit the agent wrote was changed');
  return problems;
}
// R2b D3 (Automated Evidence 10): `record-header --body-file <path|->` writes the header and the body in one call; the body's
// level-2 headings must be the template's, in order; without --body-file the command works as before
section(42, 'record-header --body-file: one call, a review entry with ### lines, a missing, extra or misordered heading refused, the call without it unchanged', () => {
  const problems = [], dir = mkdtempSync(join(tmpdir(), 'osgk-s42-'));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI_|PASEO_|OSGK_)/.test(k)));
  const GE = {...env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t'}, G = a => execFileSync('git', ['-C', dir, ...a], {encoding: 'utf8', env: GE}).trim();
  G(['init', '-q', '-b', 'main']); writeFileSync(join(dir, 'x.txt'), 'x\n'); G(['add', 'x.txt']); G(['commit', '-qm', 'base']);
  G(['switch', '-q', '-c', 'change/alpha']); G(['commit', '-q', '--allow-empty', '-m', 'plan written\n\nOsgk-From: change.write\nOsgk-Route: plan written\nOsgk-Target: change/alpha']);
  const planSha = G(['rev-parse', 'HEAD']);
  const w = (file, extra, input) => spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'record-header', '--file', file, '--record', 'change-ledger', '--kind', 'review', '--change', 'alpha', '--action', 'review.planning', '--route', 'pending', '--session', 's', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--base', 'abc1234', '--summary', 'review', '--subject', 'specs and tasks', '--coverage', 'new', '--rigor', 'Focused', '--result', 'pass', '--of', 'entry 1', '--json', ...extra], {encoding: 'utf8', env, cwd: dir, ...(input !== undefined ? {input} : {})});
  const good = '## Coverage and rigor\nNew, focused; round 1.\nreviewed commit: 1234567abc\nbaseline: 7654321abc\n\n## Isolation\nnone\n\n## Lines\n### read-plan · the plan\nof: entry 1\n- **Result**: pass\n\n### objective-sound · the objective\nof: entry 1\n- **Result**: pass\n\n## Limitations\nnone\n';
  // task 12.4: a plan review's two commit lines are written from the plan commit, replacing the hand-written ones
  const want = good.replace('reviewed commit: 1234567abc\nbaseline: 7654321abc', `reviewed commit: ${planSha}\nbaseline: ${planSha}`);
  try {
    // one call, from a file and from standard input
    const bf = join(dir, 'body.md'); writeFileSync(bf, good);
    for (const [what, extra, input] of [['a file', ['--body-file', bf]], ['standard input', ['--body-file', '-'], good]]) {
      const file = join(dir, `l-${what.replace(/ /g, '-')}.md`), r = w(file, extra, input);
      if (r.status !== 0) { problems.push(`${what}: exit ${r.status} ${r.stderr.split('\n')[0]}`); continue; }
      const rec = parseRecord(readFileSync(file, 'utf8')), e = rec.entries[0];
      for (const m of validateRecord(rec, cat)) problems.push(`${what}: ${m}`);
      if (body(e).trim() !== want.trim()) problems.push(`${what}: the body reads back differently`);
      if (get(e, 'coverage') !== 'new' || get(e, 'result') !== 'pass') problems.push(`${what}: the properties are not in the header`);
      if (serializeRecord(rec) !== readFileSync(file, 'utf8')) problems.push(`${what}: the file does not round-trip`);
    }
    // a second entry appended to the same ledger in one call
    { const file = join(dir, 'l-a-file.md'), r = w(file, ['--body-file', bf]); const rec = parseRecord(readFileSync(file, 'utf8'));
      if (r.status !== 0 || rec.entries.length !== 2 || body(rec.entries[1]).trim() !== want.trim()) problems.push(`a second entry: exit ${r.status}, ${rec.entries.length} entries`); }
    // a missing, an extra and a misordered level-2 heading: refused, nothing written
    const bad = [['missing', good.replace('## Isolation\nnone\n\n', ''), 'the heading "## Isolation" is missing'],
      ['extra', good.replace('## Limitations', '## Notes\nx\n\n## Limitations'), 'the heading "## Notes" is not in the template'],
      ['misordered', good.replace('## Isolation\nnone\n\n', '').replace('## Limitations\nnone\n', '## Limitations\nnone\n\n## Isolation\nnone\n'), 'the heading "## Lines" is out of order (expected "## Isolation" here)']];
    for (const [what, text, msg] of bad) {
      const file = join(dir, `bad-${what}.md`), bfile = join(dir, `bad-${what}-body.md`); writeFileSync(bfile, text);
      const r = w(file, ['--body-file', bfile]);
      if (r.status !== 1 || !r.stderr.startsWith(`body-form (form): ${msg}; `) || !r.stderr.split('\n')[0].includes('. Nothing was written.') || existsSync(file)) problems.push(`a ${what} heading: exit ${r.status}, ${r.stderr.split('\n')[0]}, file written: ${existsSync(file)}`);
      // R2b task 8.2: the refusal shows the template's headings and the one-call here-document form
      const heads = cat.def('change-ledger', 'review').sections, form = `./osgk record-header <the same options> --body-file - <<'BODY'\n${heads.map(h => `${h}\n<text>\n`).join('\n')}BODY`;
      if (!r.stderr.includes(`in order: ${heads.join(', ')}.`) || !r.stderr.includes(form)) problems.push(`a ${what} heading: the refusal lacks the headings or the one-call form: ${r.stderr}`);
    }
    // task 12.4: a hand-written baseline: 0000000 is replaced; a change with no plan commit is refused, nothing written
    { const file = join(dir, 'zero.md'), bz = join(dir, 'zero-body.md'); writeFileSync(bz, good.replace('baseline: 7654321abc', 'baseline: 0000000'));
      const r = w(file, ['--body-file', bz]); const e = r.status === 0 ? parseRecord(readFileSync(file, 'utf8')).entries[0] : null;
      if (!e || !body(e).includes(`reviewed commit: ${planSha}\nbaseline: ${planSha}\n`) || body(e).includes('0000000') || body(e).includes('1234567abc')) problems.push(`a hand-written baseline: exit ${r.status} ${r.stderr.split('\n')[0]}`);
      const none = join(dir, 'none.md'), r2 = spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'record-header', '--file', none, '--record', 'change-ledger', '--kind', 'review', '--change', 'beta', '--action', 'review.planning', '--route', 'pending', '--session', 's', '--source', 's', '--purpose', 'p', '--authority', 'none needed', '--base', 'abc1234', '--summary', 'review', '--subject', 'specs and tasks', '--coverage', 'new', '--rigor', 'Focused', '--result', 'pass', '--of', 'entry 1', '--body-file', bz], {encoding: 'utf8', env, cwd: dir});
      if (r2.status !== 1 || !/^baseline-unreadable \(blocked\)/.test(r2.stderr) || !r2.stderr.split('\n')[0].includes('Nothing was written.') || existsSync(none)) problems.push(`no plan commit: exit ${r2.status} ${r2.stderr.split('\n')[0]}, file written: ${existsSync(none)}`); }
    // task 12.4: a review disposition refuses --round, --reach and --authority, writes nothing, and carries the authority pointer without them
    { const disp = (file, extra) => spawnSync(process.execPath, [join(K, 'bin/osgk.mjs'), 'record-header', '--file', file, '--record', 'change-ledger', '--kind', 'review disposition', '--change', 'alpha', '--action', 'review.dispose', '--route', 'rework', '--session', 's', '--source', 's', '--purpose', 'p', '--base', 'abc1234', '--summary', 'd', '--of', 'review 1 line 1', '--coverage', 'bounded', ...extra], {encoding: 'utf8', env, cwd: dir});
      for (const [opt, by] of [['--round', 'the route'], ['--reach', 'the route'], ['--authority', 'record-header']]) {
        const file = join(dir, `disp${opt}.md`), r = disp(file, [opt, 'x']);
        if (r.status !== 1 || !r.stderr.startsWith(`computed (retry-safe): ${opt} is written by ${by}; drop it. Nothing was written.`) || existsSync(file)) problems.push(`${opt} refused: exit ${r.status} ${r.stderr.split('\n')[0]}, file written: ${existsSync(file)}`);
      }
      const file = join(dir, 'disp-plain.md'), r = disp(file, []), e = r.status === 0 ? parseRecord(readFileSync(file, 'utf8')).entries[0] : null;
      if (!e || get(e, 'authority') !== 'the Owner direction section of this entry') problems.push(`a disposition without them: exit ${r.status} ${r.stderr.split('\n')[0]} authority ${e && get(e, 'authority')}`); }
    // without --body-file: the template's empty sections, as before
    { const file = join(dir, 'plain.md'), r = w(file, []); const e = r.status === 0 ? parseRecord(readFileSync(file, 'utf8')).entries[0] : null;
      if (!e || body(e).split('\n').filter(l => l.trim()).join('|') !== cat.def('change-ledger', 'review').sections.join('|')) problems.push(`without --body-file: exit ${r.status} ${r.stderr.split('\n')[0]}`); }
    // task 13.3: a gate review entry that did not get the commit lines says so; one that did, says nothing
    { const SAY = 'reviewed commit and baseline not written: give the body with --body-file and a "## Coverage and rigor" section; record-header then writes both lines';
      const run = (name, extra, input) => { const file = join(dir, `say-${name}.md`), r = w(file, extra, input), e = r.status === 0 ? parseRecord(readFileSync(file, 'utf8')).entries[0] : null; return {r, e}; };
      const said = r => { try { return (JSON.parse(r.stdout).notes ?? []).includes(SAY); } catch { return false; } };   // --json: the line is in "notes"
      const a13 = run('none', []);
      if (!a13.e || !said(a13.r) || /^reviewed commit:/m.test(body(a13.e))) problems.push(`13.3 (a) no --body-file: exit ${a13.r.status}, said ${said(a13.r)}, commit line ${a13.e && /^reviewed commit:/m.test(body(a13.e))}`);
      const noHead = good.replace('## Coverage and rigor\nNew, focused; round 1.\nreviewed commit: 1234567abc\nbaseline: 7654321abc\n\n', '').replace('## Isolation', '## Coverage and rigour\nx\n\n## Isolation');
      const b13 = run('nohead', ['--body-file', '-'], noHead);
      if (b13.r.status === 0 ? !said(b13.r) : false) problems.push(`13.3 (b) body without the heading: not said: ${b13.r.stdout}`);
      if (b13.r.status !== 0 && !/heading/.test(b13.r.stderr)) problems.push(`13.3 (b) body without the heading: exit ${b13.r.status} ${b13.r.stderr.split('\n')[0]}`);
      const c13 = run('ok', ['--body-file', '-'], good);
      if (!c13.e || said(c13.r) || !body(c13.e).includes(`reviewed commit: ${planSha}\nbaseline: ${planSha}\n`)) problems.push(`13.3 (c) with the heading: exit ${c13.r.status}, said ${said(c13.r)}`); }
    problems.push(...evidenceDefaultsCases(dir, env));
  } finally { rmSync(dir, {recursive: true, force: true}); }
  problems.push(...derivedHeaderCases(), ...optionalSectionCases(), ...draftedFieldCases());
  return problems;
});

section(43, 'sequence versions: an item that says "As in version N, item M" takes that item\'s fields; a field beside it wins; a missing version or item is unresolved', () => {
  const problems = [], ent = (v, items) => `---\n\n# ${v} · sequence\n\nversion: ${v}\nkind: sequence\nrecord: idea\nidea: x\naction: idea.propose-sequence\nroute: r\ndate: 2026-12-02\nsession: s\nsource: s\npurpose: p\nauthority: none needed\nbase: abc\nsummary: s\n\n## Roadmap objective\no\n\n## Evidence and constraints\ne\n\n## Simpler alternative considered\ns\n\n## Items\n${items}\n`;
  const text = `# Idea\n\n${ent(1, '### 1. One\nresult: R1\nscope: S1\n\n### 2. Two\nresult: R2\nscope: S2\n')}\n${ent(2, '### 1. One\nAs in version 1, item 1.\n\n### 2. Two\nAs in version 1, item 2.\nscope: S2b\n')}\n${ent(3, '### 1. One\nAs in version 2, item 1.\nchange: c1\n\n### 2. Two\nAs in version 2, item 2; it comes before item 9.\n\n### 3. Three\nAs in version 7, item 3.\n\n### 4. Four\nAs in version 1, item 9.\n\n### 5. Five\nresult: as in version 1, item 1; and more\nscope: own\n')}`;
  const seq = latestSequence(text, cat), it = n => seq.items.find(i => i.number === n);
  if (seq.version !== 3) problems.push(`the latest version is ${seq.version}`);
  if (it(1).fields.result !== 'R1' || it(1).fields.scope !== 'S1' || it(1).fields.change !== 'c1' || it(1).unresolved) problems.push(`a two-step inheritance: ${JSON.stringify(it(1))}`);
  if (it(2).fields.result !== 'R2' || it(2).fields.scope !== 'S2b' || it(2).unresolved) problems.push(`trailing prose after a semicolon, and the field beside the line (via version 2's own field): ${JSON.stringify(it(2))}`);
  if (!/version 7 does not exist/.test(it(3).unresolved ?? '') || Object.keys(it(3).fields).length) problems.push(`a missing version is unresolved: ${JSON.stringify(it(3))}`);
  if (!/item 9 is not in sequence version 1/.test(it(4).unresolved ?? '')) problems.push(`a missing item is unresolved: ${JSON.stringify(it(4))}`);
  if (it(5).unresolved || it(5).fields.result !== 'as in version 1, item 1; and more' || it(5).fields.scope !== 'own') problems.push(`a field value that starts "as in version" is left as written: ${JSON.stringify(it(5))}`);
  const st = itemStatus('x', it(3), []);
  if (st.status !== 'not started' || !/unresolved/.test(st.note ?? '')) problems.push(`the status of an unresolved item: ${JSON.stringify(st)}`);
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
if (process.argv.includes('--show') && ledgerOutput) console.log(ledgerOutput);
console.log(`${failed} problems`);
process.exit(failed ? 1 : 0);
