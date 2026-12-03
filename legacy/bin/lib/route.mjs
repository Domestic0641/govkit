// A route of an action: one call, one commit (C3b design D8, D8a). Node built-ins only; names no harness.
import {readFileSync, writeFileSync, realpathSync, rmSync, mkdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {git, listDrafts, commitFiles, readAt, ConflictError, excludeSpecs} from './git-store.mjs';
import {catalogue, parseRecord, validateRecord, serializeRecord, serializeEntry, get, setHeader, numberOf, sectionLines, body as bodyOf, LINE_MARKER} from './records.mjs';
import {ideasRead} from './state.mjs';
import {DRAFT_LINE, listFollowUps} from './follow-ups.mjs';
import {hostSession} from './session-adapter.mjs';

const refuse = (code, cls, text) => Object.assign(new Error(`${code} (${cls}): ${text}`), {refusal: true});

// Step 2: the Osgk-Decided lines and the deciding answer. given: {step: answer} from --decided.
export function decide(route, given = {}) {
  const by = new Map();
  for (const d of route.decided ?? []) if (d.answer) by.set(d.label, [...(by.get(d.label) ?? []), d.answer]);
  for (const step of Object.keys(given)) if (!by.has(step)) throw refuse('bad-decided', 'retry-safe', `route "${route.name}" has no deciding step "${step}"; its steps: ${[...by.keys()].join(', ') || 'none'}. Nothing was committed.`);
  const lines = [];
  for (const [step, answers] of by) {
    if (answers.length === 1) { if (given[step] !== undefined && given[step] !== answers[0]) throw refuse('bad-decided', 'retry-safe', `--decided ${step}=${given[step]} is not this route's answer "${answers[0]}". Nothing was committed.`); lines.push({step, answer: answers[0]}); continue; }
    if (given[step] === undefined) throw refuse('needs-decided', 'retry-safe', `route "${route.name}" needs --decided ${step}=<${answers.join(' | ')}>. Nothing was committed.`);
    if (!answers.includes(given[step])) throw refuse('bad-decided', 'retry-safe', `--decided ${step}=${given[step]} is not one of: ${answers.join(', ')}. Nothing was committed.`);
    lines.push({step, answer: given[step]});
  }
  return lines;
}

// The trial's refusal of an empty Self-check section (trial design D5, item 1): the section is there and holds no line of text.
const emptySelfCheck = (where, what = '') => refuse('self-check-empty', 'retry-safe', `${where} has an empty "## Self-check" section${what}. Write what you checked, what is uncertain, and how the result differs from what the owner approved, under that heading. Nothing was committed.`);
const hasText = lines => lines.some(l => l.trim() !== '');
// K3 D2: the "## Owner answers" section of the record that carries approved meaning. The first line is the stop's main approval
// (`approval: answered: "<words>"`); then one line for each question asked at the approval stop and each addition offered, ending in `answered: "<the owner's words>"` or `dropped`; the single word `none` when there was none.
// Returns the refusal's reason, or null when the section is good. It cannot tell whether the quoted words truly answer the question.
const ownerAnswersProblem = (lines, done = null) => {
  if (lines === null) return 'has no "## Owner answers" section';
  const used = lines.map(l => l.trim()).filter(Boolean);
  if (!used.length) return 'has an empty "## Owner answers" section';
  const none = used.length === 1 && used[0] === 'none';   // `none` still meets the done-list check below: a listed nice-to-have item with no owner words is refused
  if (none && done === null) return null;
  if (!none) {
    const bad = used.find(l => !/(?:answered: "[^"\n]+"|dropped)$/.test(l));
    if (bad) return `has a line in "## Owner answers" that ends in neither \`answered: "<the owner's words>"\` nor \`dropped\`: ${bad.slice(0, 160)}`;
    // K3 D2 rework: the first line is the stop's main approval (form only: the words are never compared or judged, owner-stops-by-turn task 8.1).
    // A line the approval accepted as recommended may carry the approval's words.
    if (!/^approval: answered: "[^"\n]+"$/.test(used[0])) return `has a first line in "## Owner answers" that is not the main approval, written \`approval: answered: "<the owner's words>"\`: ${used[0].slice(0, 160)}`;
  }
  // K3 D2 second rework: a line about a done item names it `done item <n>`. Where the record holds the done list (the intent), `dropped` means removed from it, and a listed nice-to-have needs its own answer.
  if (done === null) return null;
  const items = done.map(l => /^\s*(\d+)\.\s.*?\((must-have|nice-to-have)\)/.exec(l)).filter(Boolean).map(m => ({n: m[1], nice: m[2] === 'nice-to-have'}));
  const about = n => used.slice(1).filter(l => new RegExp(`^done item ${n}\\b`, 'i').test(l));
  const kept = items.find(i => about(i.n).some(l => /dropped$/.test(l)));
  if (kept) return `has a line "done item ${kept.n} … dropped" but done item ${kept.n} is still in the "## Definition of done" list: dropped means removed from the list`;
  const bare = items.find(i => i.nice && !about(i.n).some(l => /answered: "[^"\n]+"$/.test(l)));
  return bare ? `has no line \`done item ${bare.n} …: answered: "<the owner's words>"\` for the nice-to-have done item ${bare.n}` : null;
};
const ownerAnswersRefusal = (where, why) => refuse('owner-answers', 'retry-safe', `${where} ${why}. Under that heading write first the main approval as approval: answered: "<the owner's words>", then one line for each question asked at the approval stop and each addition offered, ending in answered: "<the owner's words that answer it>" or dropped; write none when there was none. A line the approval accepted as recommended may carry the approval's words; a point presented without a recommendation is asked again, alone, or dropped. Write a line about a done item as done item <n> …; dropped means removed from the list. Nothing was committed.`);
const sectionOrNull = (text, name) => new RegExp(`^## ${name}\\s*$`, 'm').test(text) ? sectionLines(text, name) : null;

const pieceKey = e => `${get(e, 'record')}#${numberOf(e)}`;
// The entries of `text` that are added or rewritten compared with `before` (null: every entry).
function newEntries(text, before) {
  const norm = e => serializeEntry(e).replace(/\s+$/, '');   // the last entry of a file has no separator after it
  const old = new Map((before ? parseRecord(before).entries : []).map(e => [numberOf(e), norm(e)]));
  return parseRecord(text).entries.filter(e => old.get(numberOf(e)) !== norm(e));
}

// Steps 3-5: the drafts this route commits, checked and filled in memory. Returns {files: [{path, abs, before, after, added}], others}.
// folded (Sb D2, idea.research's research complete): {text, files} from research-units' fold: research.md's text with the unit
// files' entries, and the unit files, which are left out of the commit; the unit files' and the workers' follow-up files'
// research.execute entries for the same idea are accepted.
// also: other sessions whose drafts the route commits as its own (K2 D9 item 3: change.complete's worker takes the drafts of
// the change's planner sessions, open, replaced or closed).
// owner-stops-by-turn, task 9.3: sessionState(ref) is the harness's state for a session ('missing' when it does not know it).
export function prepare({repo, slug, label, me, routeName, remote = 'origin', folded = null, also = [], forChange = null, env = process.env, sessionState = ref => { try { const h = hostSession(ref, env, {listed: true}); return h.state === 'missing' && h.answered === false ? 'unknown' : h.state; } catch { return 'unknown'; } }}) {
  const ours = s => s === me || also.includes(s);
  const ideas = ideasRead(repo), ref = ideas?.ref ?? null, cat = catalogue();
  const {drafts} = listDrafts({repo, remote});
  const mine = [], others = [], warnings = [], researchPath = `ideas/${slug}/research.md`;
  if (folded && !drafts.some(d => d.path === researchPath && realpathSync(d.checkout) === realpathSync(repo))) drafts.push({kind: 'idea', path: researchPath, checkout: repo, committed: 'changed'});
  for (const d of drafts) {
    // task 9.2: a follow-up draft of the change in another checkout (the primary one) is read from its own checkout and
    // committed with the route; any other draft there is not this session's
    const foreign = realpathSync(d.checkout) !== realpathSync(repo);
    if (foreign && !(d.kind === 'follow-up' && !drafts.some(o => o.path === d.path && realpathSync(o.checkout) === realpathSync(repo)))) { others.push(d); continue; }
    const abs = join(repo, d.path), src = foreign ? join(d.checkout, d.path) : null;
    let text; try { text = readFileSync(src ?? abs, 'utf8'); } catch (e) { if (!foreign) throw e; warnings.push({id: d.path.replace(/^follow-ups\//, '').replace(/\.md$/, ''), reason: `it could not be read in ${d.checkout}`}); continue; }
    if (folded?.files.includes(d.path)) continue;
    // task 9.3: the writing session of a follow-up draft and whether the draft names this route's target as its origin or destination
    const writer = d.kind === 'follow-up' ? (DRAFT_LINE.exec(text)?.[2] ?? (() => { try { return get(parseRecord(text.replace(DRAFT_LINE, '')).entries[0] ?? {header: []}, 'session') ?? null; } catch { return null; } })()) : null;
    const [tk, tn] = label.target.split(' '), rx = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const aboutTarget = d.kind === 'follow-up' && (new RegExp(`^${tk}: ${rx(tn)}$`, 'm').test(text) || new RegExp(`^for: ${tk} ${rx(tn)}$`, 'm').test(text));
    const closedState = writer && !ours(writer) && aboutTarget ? sessionState(writer) : null;
    const closedDraft = closedState === 'closed' || closedState === 'missing';
    if (foreign && !forChange && !closedDraft) { others.push({...d, session: writer, sessionState: closedState ?? (writer && ours(writer) ? 'this session' : null)}); continue; }
    if (d.kind === 'idea') { (d.path.startsWith(`ideas/${slug}/`) ? mine : others).push({...d, abs, text, ...(folded && d.path === researchPath ? {text: folded.text, original: text} : {})}); continue; }
    const m = text.match(DRAFT_LINE), first = d.committed === 'new' ? (() => { try { return parseRecord(text).entries[0] ?? null; } catch { return null; } })() : null;
    const workers = folded && first && get(first, 'action') === 'research.execute' && get(first, 'idea') === slug;
    // task 2.4: change.complete also commits every follow-up draft that names the change as its origin or its destination, whichever session wrote it
    const names = forChange && d.kind === 'follow-up' && (new RegExp(`^change: ${forChange.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm').test(text) || new RegExp(`^for: change ${forChange.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm').test(text));
    if (!foreign && (workers || (d.committed === 'changed' ? ours(m?.[2]) : ours(get(parseRecord(text).entries[0] ?? {header: []}, 'session'))))) mine.push({...d, abs, text, draftOf: m?.[1] ?? null});
    else if (names || closedDraft) mine.push({...d, abs, src, text, draftOf: m?.[1] ?? null, extra: true});
    else others.push({...d, session: writer, sessionState: closedState});
  }
  const [kind, name] = label.target.split(' '), files = [];
  for (const d of mine) {
   try {
    const body = d.draftOf ? d.text.replace(DRAFT_LINE, '') : d.text;
    let rec; try { rec = parseRecord(body); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${d.path}: ${e.message}. Nothing was committed.`); }
    // task 3.4's live run: an entry whose body holds another entry's header (a missing `---` line) parses as one entry and validates
    const merged = rec.entries.find(e => /^(entry|version): \S+$/m.test(e.rest.join('\n')));
    if (merged) throw refuse('draft-invalid', 'retry-safe', `${d.path}: entry ${numberOf(merged)} holds a second entry header; the separator line (---) between two entries is missing. Nothing was committed.`);
    const errs = validateRecord(rec, cat);
    if (errs.length) throw refuse('draft-invalid', 'retry-safe', `${d.path}: ${errs[0]}. Nothing was committed.`);
    const before = ref ? readAt(repo, ref, d.path) : null;
    if (d.draftOf && ideas?.tip) {   // D8a: the follow-up check
      const moved = git(repo, ['log', '--format=%h', `${d.draftOf}..${ideas.tip}`, '--', `:(literal)${d.path}`]).split('\n').filter(Boolean);
      if (moved.length) throw refuse('follow-up-moved', 'retry-safe', `${d.path} was changed on ideas by ${moved.join(', ')} after this draft was copied at ${d.draftOf.slice(0, 9)}; read it again and apply the change again. Nothing was committed.`);
    }
    const added = newEntries(body, before);
    if (d.kind === 'idea') for (const e of added) if (cat.def(get(e, 'record'), get(e, 'kind'))?.sections.includes('## Self-check') && !hasText(sectionLines(bodyOf(e), 'Self-check')))
      throw emptySelfCheck(`${d.path} entry ${numberOf(e)} (${get(e, 'record')} ${get(e, 'kind')})`);
    // K3 D2: the intent entry that idea.intent writes carries its Owner answers section (only the two routes that write it)
    if (d.kind === 'idea' && label.action === 'idea.intent' && ['pursue now', 'left for now'].includes(routeName)) for (const e of added) if (get(e, 'record') === 'idea' && get(e, 'kind') === 'intent') {
      const why = ownerAnswersProblem(sectionOrNull(bodyOf(e), 'Owner answers'), sectionOrNull(bodyOf(e), 'Definition of done'));
      if (why) throw ownerAnswersRefusal(`${d.path} entry ${numberOf(e)} (idea intent)`, why);
    }
    if (d.kind === 'idea') for (const e of added) {
      if (folded && get(e, 'action') === 'research.execute' && get(e, kind) === name) continue;
      if (get(e, 'action') !== label.action || get(e, kind) !== name) throw refuse('entry-elsewhere', 'retry-safe', `${d.path} entry ${numberOf(e)} names action ${get(e, 'action')} and ${kind} ${get(e, kind) ?? 'none'}, not this label's ${label.action} and ${label.target}. Nothing was committed.`);
    }
    // the fill: route: pending becomes the route's name in each entry new in this commit
    const addedKeys = new Set(added.map(pieceKey));
    for (const e of rec.entries) if (addedKeys.has(pieceKey(e)) && get(e, 'route') === 'pending') setHeader(e, 'route', routeName);
    const after = serializeRecord(rec);
    const fresh = newEntries(after, before);
    files.push({path: d.path, abs: d.abs, src: d.src ?? null, original: d.original ?? d.text, after, added: fresh.map(e => `${get(e, 'record')}/${get(e, 'kind')}`), entries: fresh.map(e => ({kind: `${get(e, 'record')}/${get(e, 'kind')}`, outcome: get(e, 'outcome') ?? null, text: serializeEntry(e)}))});
   } catch (e) {
    if (!d.extra || !e.refusal) throw e;
    warnings.push({id: d.path.replace(/^follow-ups\//, '').replace(/\.md$/, ''), reason: String(e.message).replace(/ Nothing was committed\.?$/, '')});
   }
  }
  return {files, others, tip: ideas?.tip ?? null, warnings};
}

// Step 7: the message of schema §7.
// started: the sessions the committing session started for the target that no commit names yet (R2b O-2), each an
// Osgk-Started trailer, so that every session of a run is found from the commits.
// context: the Osgk-Context line's value when the route settled a reset (Sb D1; S §7), else null.
export function message({action, route, decided, slug, reference, writes, target = `idea/${slug}`, context = null, direction = null, destination = null, started = [], profile = 'planner'}) {
  const head = `${action} → ${route.to}: ${decided.at(-1)?.answer ?? route.name}`;
  const t = [`Osgk-From: ${action}`, `Osgk-Route: ${route.name}`, ...decided.map(d => `Osgk-Decided: ${d.step}=${d.answer}`), `Osgk-To: ${route.to}`, `Osgk-Target: ${target}`, `Osgk-Session: ${profile} ${reference}`, ...started.map(x => `Osgk-Started: ${x.profile ?? 'session'} ${x.reference}`), ...(direction ? [`Osgk-Direction: ${direction}`] : []), ...(destination ? [`Osgk-Destination: ${destination}`] : []), ...(context ? [`Osgk-Context: ${context}`] : []), ...(writes.length ? [`Osgk-Writes: ${[...new Set(writes)].join(', ')}`] : [])];
  return `${head}\n\n${t.join('\n')}\n`;
}

// Steps 5 and 7: write the filled drafts and make the one commit; any failure puts the drafts back as they were.
// The commits a route makes, kept for its output (change fewer-mechanical-steps, decision 2): `commit: <id> on <branch>` and `paths: ...`.
const made = [];
export const routeCommits = {
  reset: () => { made.length = 0; },
  noted: (repo, commit, branch) => { made.push({repo, commit, branch}); return commit; },
  // The lines that end a route's output: one pair per commit, from Git, or `commit: none`.
  lines: () => made.length ? made.flatMap(c => [`commit: ${c.commit} on ${c.branch}`, `paths: ${(git(c.repo, ['show', '--no-renames', '--name-only', '--format=', c.commit], {soft: true}) ?? '').split('\n').filter(Boolean).join(', ') || 'none'}`]) : ['commit: none'],
};
export function commit({repo, files, msg, remote = 'origin', beforeUpdate}) {
  for (const f of files) { mkdirSync(dirname(f.abs), {recursive: true}); writeFileSync(f.abs, f.after); }
  try { const c = commitFiles({repo, branch: 'ideas', paths: files.map(f => f.path), message: msg, remote, beforeUpdate}); routeCommits.noted(repo, c.commit, 'ideas'); return c; }
  catch (e) { for (const f of files) { if (f.src) rmSync(f.abs, {force: true}); else writeFileSync(f.abs, f.original); } throw e instanceof ConflictError ? refuse('clash', 'retry-safe', `${e.message}`) : e; }
}

// ---- change.propose's route `meaning written` (design D9): commit 1 on change/<name> in its worktree, then commit 2 on ideas.
// The change folder's uncommitted files in the worktree, checked and filled in memory. Refuses when the worktree holds another
// change's files. Returns {files: [{path, abs, original, after, added}], dirty}.
// all (C5 D9: change.execute's routes): the delivered work outside the change folder is committed with it.
export function prepareChange({wt, name, label, routeName, all = false, ownerAnswers = false}) {
  const st = git(wt, ['status', '--porcelain=v1', '-z', '--untracked-files=all']).split('\0').filter(Boolean).map(l => l.slice(3));
  const folder = `openspec/changes/${name}/`, cat = catalogue();
  const foreign = st.filter(p => p.startsWith('openspec/changes/') && !p.startsWith(folder));
  if (foreign.length) throw refuse('worktree-holds-other', 'stop', `the worktree ${wt} holds files of another change: ${foreign.join(', ')}. Only ${folder} is committed there. Nothing was committed.`);
  const files = [];
  // the design of the change holds a Self-check section with text (trial design D5, item 1)
  let design = null; try { design = readFileSync(join(wt, folder, 'design.md'), 'utf8'); } catch {}
  if (design === null || !hasText(sectionLines(design, 'Self-check'))) throw emptySelfCheck(`${folder}design.md in ${wt}`, design === null ? ' (the file is missing)' : '');
  if (ownerAnswers) { const why = ownerAnswersProblem(sectionOrNull(design, 'Owner answers')); if (why) throw ownerAnswersRefusal(`${folder}design.md in ${wt}`, why); }   // K3 D2: change.propose's route meaning written only
  for (const path of st.filter(p => p.startsWith(folder))) {
    const abs = join(wt, path); let text; try { text = readFileSync(abs, 'utf8'); } catch { files.push({path, abs, deleted: true, added: []}); continue; }
    if (path !== `${folder}ledger.md`) { files.push({path, abs, original: text, after: text, added: []}); continue; }
    let rec; try { rec = parseRecord(text); } catch (e) { throw refuse('draft-invalid', 'retry-safe', `${path}: ${e.message}. Nothing was committed.`); }
    const errs = validateRecord(rec, cat);
    if (errs.length) throw refuse('draft-invalid', 'retry-safe', `${path}: ${errs[0]}. Nothing was committed.`);
    const before = git(wt, ['cat-file', 'blob', `HEAD:${path}`], {soft: true});
    const added = newEntries(text, before), keys = new Set(added.map(pieceKey));
    // task 3.2: a review line the dispatch wrote and the agent has not completed
    for (const e of added) if (get(e, 'kind') === 'review' && serializeEntry(e).includes(LINE_MARKER)) throw refuse('line-incomplete', 'retry-safe', `${path} entry ${numberOf(e)} (review) still holds the marker ${LINE_MARKER}: complete each open and corrected review line (its Step and product, Reference and Result), remove the marker, and take the route again. Nothing was committed.`);
    const mine = a => a === label.action || (['change.execute', 'review.dispose'].includes(label.action) && a === 'execute.worker');   // C5 D3: folded unit entries; C6 D6: folded by execution-stop
    for (const e of added) if (!mine(get(e, 'action')) || get(e, 'change') !== name) throw refuse('entry-elsewhere', 'retry-safe', `${path} entry ${numberOf(e)} names action ${get(e, 'action')} and change ${get(e, 'change') ?? 'none'}, not ${label.action} and change ${name}. Nothing was committed.`);
    for (const e of rec.entries) if (keys.has(pieceKey(e)) && get(e, 'route') === 'pending') setHeader(e, 'route', routeName);
    const after = serializeRecord(rec);
    files.push({path, abs, original: text, after, added: newEntries(after, before).map(e => `${get(e, 'record')}/${get(e, 'kind')}`)});
  }
  if (all) for (const path of st.filter(p => !p.startsWith(folder) && !p.startsWith('openspec/changes/'))) files.push({path, abs: join(wt, path), deleted: true, work: true, added: []});
  return {files};
}
// Commit 1: stages only the change folder in the worktree and commits it there. Any failure puts the files back.
export function commitChange({wt, name, files, msg, all = false, exclude = []}) {
  const spec = all ? ['.', ...excludeSpecs(exclude)] : [`openspec/changes/${name}/`];
  for (const f of files) if (!f.deleted) writeFileSync(f.abs, f.after);
  try {
    git(wt, ['add', '-A', '--', ...spec]);
    git(wt, ['commit', '-q', '-m', msg, '--', ...spec]);
    return routeCommits.noted(wt, git(wt, ['rev-parse', 'HEAD']).trim(), `change/${name}`);
  } catch (e) {
    for (const f of files) if (!f.deleted) writeFileSync(f.abs, f.original);
    git(wt, ['reset', '-q', '--', ...spec], {soft: true});
    throw refuse('commit-failed', 'stop', `the commit on change/${name} failed: ${e.message.split('\n')[0]}. Nothing was committed.`);
  }
}
// Writes the approval commit's id into the `became` disposition's target line drafted as `target: change <name>`.
export function fillBecame(files, name, commit) {
  let n = 0;
  for (const f of files) {
    const re = new RegExp(`^target: change ${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm');
    if (/\/ledger\.md$/.test(f.path) && re.test(f.after)) { f.after = f.after.replace(re, `target: change ${name} @ ${commit}`); n++; }
  }
  return n;
}
// Task 6.1 (decision 6): the complete call that writes one entry, with the options the command derives left out (the record, the
// target, the action, the route, the session, the base; for evidence also the source, purpose and authority).
export const recordCall = (file, kind, opts, {body = true} = {}) => `./osgk record-header --file ${file} --kind ${kind} ${opts}${body ? ' --body-file - <<\'BODY\' ... BODY' : ''}`.replace(/\s+/g, ' ');
// change.propose's route `meaning written` refuses an unfinished change (design D9): before any write, the change ledger's
// origin entry naming the idea (read from the approval commit once it exists, else from the worktree) and the idea's `became`
// disposition drafted as `target: change <name>` (or, after commit 2, committed on ideas with the approval commit filled in).
// Returns null, or the refusal's message.
const entriesOf = text => { try { return parseRecord(text ?? '').entries; } catch { return []; } };
export function changeRecordsMissing({repo, wt, name, slug, files, approval, ideasRef}) {
  const ledger = `openspec/changes/${name}/ledger.md`;
  const originText = approval ? git(wt, ['cat-file', 'blob', `${approval}:${ledger}`], {soft: true}) : (() => { try { return readFileSync(join(wt, ledger), 'utf8'); } catch { return null; } })();
  const hasOrigin = entriesOf(originText).some(e => get(e, 'kind') === 'origin' && get(e, 'idea') === slug);
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const drafted = new RegExp(`^target: change ${esc}$`, 'm'), filled = new RegExp(`^target: change ${esc} @ [0-9a-f]{7,40}$`, 'm'); // any approval commit of the change: a corrected meaning makes a later one
  const became = (text, re) => entriesOf(text).some(e => get(e, 'kind') === 'disposition' && get(e, 'outcome') === 'became' && re.test(serializeEntry(e)));
  const hasBecame = files.some(f => /\/ledger\.md$/.test(f.path) && became(f.after ?? f.text, drafted))
    || (approval && ideasRef && became(readAt(repo, ideasRef, `ideas/${slug}/ledger.md`), filled));
  const missing = [];
  if (!hasOrigin) missing.push(`- the change ledger's origin entry, naming idea ${slug}: in ${ledger} in the change's worktree ${wt}. Write it there with ${recordCall(ledger, 'origin', `--summary "<summary>" --source "<source>" --purpose "<purpose>" --authority "<authority>" --item <item or none> --planning-only "<the owner's 'plan only' words, or none>"`)}`);
  if (!hasBecame) missing.push(`- the idea's became disposition, with outcome: became and the line "target: change ${name}": in ideas/${slug}/ledger.md in the primary checkout ${repo}. Write it there with ${recordCall(`ideas/${slug}/ledger.md`, 'disposition', `--outcome became --target "change ${name}" --summary "<summary>" --source "<source>" --purpose "<purpose>" --authority "<authority>"`, {body: false})}`);
  if (!missing.length) return null;
  return [`change-records-missing (retry-safe): the route "meaning written" needs the records that write-meaning writes, and ${missing.length === 2 ? 'both are' : 'one is'} missing. Nothing was committed on either branch.`, ...missing, 'Then run the route again.'].join('\n');
}

// R2b D1: the idea cannot close as `became` while a follow-up it raised (origin `idea <slug>`) is unconfirmed (F `follow-ups`,
// "Before a close"). Read through the follow-up library, committed and drafted. Returns null, or the refusal's message.
export function becameUnconfirmed({repo, slug}) {
  // a draft supersedes the committed copy of the same id: the route commits that draft (R2b round 2, run s-2)
  const latest = new Map();
  for (const x of listFollowUps({repo, filters: {origin: `idea ${slug}`}})) if (!latest.has(x.id) || x.uncommitted) latest.set(x.id, x);
  const open = [...latest.values()].filter(x => x.status === 'unconfirmed');
  if (!open.length) return null;
  const ids = [...new Set(open.map(x => x.id))];
  return [`follow-up-unconfirmed (stop): idea ${slug} cannot close as became while ${ids.length === 1 ? 'a follow-up it raised is' : 'follow-ups it raised are'} unconfirmed: ${ids.join(', ')}. Settle each first, with the owner's words:`,
    ...ids.map(id => `- confirm it for a target: ./osgk follow-up point ${id} "<idea <slug>|change <name>|new idea: <name>>" --owner "<owner's words>"; or drop it: ./osgk follow-up drop ${id} --owner "<owner's words>"`),
    'Then run the route again. Nothing was committed.'].join('\n');
}
