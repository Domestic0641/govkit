// Follow-ups (rules/follow-ups.md): work noticed for another target, one file per follow-up on the records branch. The
// command writes it (`add`), the owner settles it (`set`), and the reads (`list`, `show`, and the shared `followUpsOf`)
// serve the inputs of planning and completion's list. A follow-up is for a capability that has a purpose, or for a new one.
// Every write goes through commitRecords, so a follow-up file may only change its `status` and `note` lines once it exists.
import {newEntry, entryDef, validateEntry} from './records.mjs';
import {footEntry, setFoot, titleOf, appendMergedBlock} from './foot.mjs';
import {readRecord, listRecords, commitRecords} from './store.mjs';
import {git, readsChanged, worktreesOf, ConflictError} from './git-store.mjs';
import {NAME, CHANGE_PREFIX, purposeFile, itemFile, followUpFile} from './paths.mjs';
import {refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {branchOf} from './target.mjs';
import {today, sessionOf, capabilityNames} from './inputs.mjs';
import {didYouMean} from './suggest.mjs';
import {RECORD, isKitSource, topOf, real, readRecord as readInstallRecord} from './install.mjs';
import {paseoProjectFolders} from './launch.mjs';
import {candidatesUnder} from './sweep.mjs';
import {spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {join, basename} from 'node:path';
import {homedir} from 'node:os';

export const TARGET_NEW = 'new capability';
const STATUSES = ['offered', 'open', 'taken', 'dropped', 'done', 'merged'];
// `done`: the work is done or overtaken (the note says how); `dropped` is the owner's no. A `dropped` follow-up may be re-marked `done`, for one closed as dropped
// that was in fact done. `merged` is a duplicate the owner folded into another follow-up (`merge`); its note names the one kept.
const MOVES = {offered: ['open', 'dropped', 'done', 'merged'], open: ['taken', 'dropped', 'done', 'merged'], dropped: ['done', 'merged']};
const SECTIONS = {why: '## Why it matters', seen: '## What was seen', quote: "## Owner's words", approach: '## Possible approach', notChecked: '## Not checked'};
// validateEntry reads the template's `for: <capability | new capability>` as an enum, which refuses every named capability.
// The target is checked here instead, so that one message is set aside.

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const text = s => String(s ?? '').trim();
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
const idOf = path => path.replace(/^follow-ups\//, '').replace(/\.md$/, '');
const shortOf = (repo, commit) => git(repo, ['rev-parse', '--short', commit], {soft: true})?.trim() || String(commit).slice(0, 7);
// The moves out of a status, as a sentence's tail: `open, dropped, done or merged`.
const movesText = allowed => allowed.length > 1 ? `${allowed.slice(0, -1).join(', ')} or ${allowed.at(-1)}` : allowed[0] ?? 'nothing';
const targetOf = v => { const s = collapse(v); return s === '' ? '' : s === 'new' || s === TARGET_NEW ? TARGET_NEW : s; };
export const followUpIds = repo => listRecords(repo, 'follow-ups').map(idOf).filter(i => NAME.test(i));

// Every follow-up on the records branch, newest first by date then id: [{id, status, for, seenIn, date, summary, note}].
// A file that is not a title, sections and a foot is left out.
export function followUpsOf(repo) {
  const out = [];
  for (const path of listRecords(repo, 'follow-ups')) {
    const id = idOf(path);
    if (!NAME.test(id)) continue;
    let e;
    e = footEntry(readRecord(repo, path) ?? '');
    if (!e) continue;
    out.push({id, status: hv(e, 'status'), for: hv(e, 'for'), seenIn: hv(e, 'seen-in'), project: hv(e, 'project') || 'none', date: hv(e, 'date'), summary: hv(e, 'summary'), raisedBy: hv(e, 'raised-by') || 'agent', note: hv(e, 'note')});
  }
  return out.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}
// The follow-ups open for any of the capabilities `caps` (a Set of names).
export const openFor = (repo, caps) => followUpsOf(repo).filter(f => f.status === 'open' && caps.has(f.for));
// One line of counts by status, computed from the follow-ups given: `2 offered, 5 open, 1 taken, 0 dropped, 0 done, 0 merged`.
export const countsLine = list => STATUSES.map(s => `${list.filter(f => f.status === s).length} ${s}`).join(', ');

// ---- similar follow-ups: a warning, never a refusal. Two summaries are compared by their significant words (lower-cased,
// punctuation split, the small words of the sentences below dropped): one contains the other, or they share at least half
// of the shorter one's words. A match for the same capability is named first.
const STOPWORDS = new Set(('a an the and or but if of to in on at for with from by as is are was were be been being it its this that these those ' +
  'so then than there here what when where which who whom how not no do does did done can could should would will may might must ' +
  'we you i he she they them our your their my me us all any each every some such more most other another only also just').split(' '));
const wordsOf = summary => collapse(summary).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(w => w !== '' && !STOPWORDS.has(w));
// The open and offered follow-ups a new summary looks like: [{id, status, for, summary, same}] , same-target first.
export function similarOf(summary, list, target) {
  const words = wordsOf(summary), text = words.join(' ');
  if (!words.length) return [];
  const hits = [];
  for (const f of list) {
    if (f.status !== 'open' && f.status !== 'offered') continue;
    const other = wordsOf(f.summary), otherText = other.join(' ');
    if (!other.length) continue;
    const [shorter, longer] = words.length <= other.length ? [words, other] : [other, words];
    const common = shorter.filter(w => longer.includes(w)).length;
    if (text.includes(otherText) || otherText.includes(text) || common * 2 >= shorter.length) hits.push({...f, same: f.for === target});
  }
  return hits.sort((a, b) => Number(b.same) - Number(a.same));
}
// The warning's lines, printed before the commit line: what looks the same, and how to join it to the one kept.
export function similarWarning(hits) {
  if (!hits.length) return '';
  const one = hits.length === 1;
  return `warning: ${one ? 'a follow-up is' : `${hits.length} follow-ups are`} already open or offered and may be the same:\n${hits.map(h => `- ${h.id} · ${h.status} · for ${h.for} · ${h.summary}`).join('\n')}\nIt is filed anyway. If it duplicates one, the owner may merge them: govkit follow-up merge <id> --into <kept-id> --owner "<their words>".\n`;
}

// Whether the item has a file on the records branch (a delivered or dropped item's file stays).
const itemExists = (repo, item) => NAME.test(item) && readRecord(repo, itemFile(item)) !== null;

// The file's text for a new follow-up: its title (the summary), the template's sections with the given words, and the foot that newEntry writes.
function entryText(kitRoot, header, bodies) {
  const made = newEntry(kitRoot, 'follow-ups', 'follow-up', header).replace(/^- entry: \?$/m, '- entry: 1');
  const def = entryDef(kitRoot, 'follow-ups', 'follow-up'), foot = made.slice(made.indexOf('\n## Record\n') + 1);
  const byHeading = Object.fromEntries(Object.entries(SECTIONS).map(([k, h]) => [h, bodies[k]]));
  return `# ${header.summary}\n\n${def.sections.map(h => `${h}\n${byHeading[h]}`).join('\n\n')}\n\n${foot}`;
}

// ---- add
// The target of a follow-up: a capability that has a purpose, or `new`. Throws a refusal naming the repair.
export function checkTarget(repo, value) {
  const target = targetOf(value);
  if (!target) throw refuse('no-capability', 'retry-safe', '--for is required: a capability name, or new.', NOTHING_WRITTEN);
  if (target !== TARGET_NEW && (!NAME.test(target) || readRecord(repo, purposeFile(target)) === null))
    throw refuse('no-capability', 'retry-safe', `there is no purpose for ${target} on the records branch (${NAME.test(target) ? purposeFile(target) : 'capabilities/<name>/purpose.md'}); use the name of a capability that has one, or new when the work is for one that does not exist yet.`, NOTHING_WRITTEN);
  return target;
}
// The plan the follow-up was seen in: given, else the change's branch, else direct work.
export function seenInOf(repo, value) {
  let seenIn = collapse(value);
  if (seenIn === '') { const b = branchOf(repo); seenIn = b?.startsWith(CHANGE_PREFIX) ? b.slice(CHANGE_PREFIX.length) : 'direct work'; }
  if (seenIn !== 'direct work' && !NAME.test(seenIn)) throw refuse('bad-name', 'retry-safe', `--seen-in "${seenIn}" is neither a plan's name nor "direct work".`, NOTHING_WRITTEN);
  return seenIn;
}
// `follow-up add` with flags is the short form, for a follow-up of one line or two; a longer one goes through a draft: govkit record new <plan|-> follow-up.
// ---- a follow-up for the kit, filed from a project
// The kit's repositories this host holds: folders under ~/Dev (two levels) and Paseo's projects, in the main checkout. {found: [folders], looked: [text]}.
function kitCheckouts(env) {
  const dev = join(env.HOME || homedir(), 'Dev'), looked = [`${dev} (two levels)`], found = new Map();
  const consider = f => {
    const top = topOf(f); if (!top || real(top) !== real(f)) return;
    const main = worktreesOf(top)[0]?.path ?? top;
    if (isKitSource(main)) found.set(real(main), main);
  };
  if (existsSync(dev)) for (const f of candidatesUnder(dev)) consider(f);
  const paseo = paseoProjectFolders(env);
  if (paseo.ok) { looked.push("Paseo's projects"); for (const f of paseo.folders) if (existsSync(f)) consider(f); } else looked.push(`Paseo's projects (not readable: ${paseo.why})`);
  return {found: [...found.values()], looked};
}
// The kit's checkout the install record's source names: its origin is the source, or (a kit with no origin, installed from its folder) its folder is.
const kitFor = (found, source) => source ? found.find(f => { const o = git(f, ['remote', 'get-url', 'origin'], {soft: true})?.trim() || f; return o === source || real(o) === real(source); }) : undefined;
function addInKit(ctx, opts) {
  const top = topOf(ctx.repo) ?? ctx.repo, env = ctx.env ?? process.env;
  if (isKitSource(top)) throw refuse('bad-option', 'retry-safe', '--kit is for a project that has the kit installed; this is the kit itself, so file it here without --kit.', NOTHING_WRITTEN);
  let source = ''; try { source = readInstallRecord(top)?.source ?? ''; } catch { /* no record: the kit is found by place alone */ }
  const {found, looked} = kitCheckouts(env);
  const kit = kitFor(found, source), launcher = kit && join(kit, 'bin', 'govkit');
  if (!kit) throw refuse('no-kit', 'retry-safe', `the kit's repository${source ? ` (${source})` : ''} was not found; looked in ${looked.join(' and ')}${found.length ? `, and the kit checkouts found there have a different origin` : ''}. Put it under ~/Dev, or add its folder to Paseo's projects, or file the follow-up there with: bin/govkit follow-up add --project ${basename(top)} …`, NOTHING_WRITTEN);
  const flag = (k, v) => v === undefined || v === '' ? [] : [`--${k}`, String(v)];
  const args = ['follow-up', 'add', '--for', String(opts.for ?? ''), '--summary', String(opts.summary ?? ''), '--why', String(opts.why ?? ''), '--seen', String(opts.seen ?? ''), ...flag('approach', opts.approach), ...flag('not-checked', opts.notChecked), ...flag('owner', opts.owner), '--project', basename(top)];
  readsChanged();
  const r = existsSync(launcher) ? spawnSync(launcher, args, {cwd: kit, encoding: 'utf8', env}) : spawnSync(process.execPath, [join(kit, 'govkit', 'bin', 'govkit.mjs'), ...args], {cwd: kit, encoding: 'utf8', env});
  if (r.error || r.status !== 0) throw refuse('kit-refused', 'retry-safe', `the kit at ${kit} refused it: ${String(r.stderr || r.stdout || r.error?.message).trim().split('\n')[0]}`, NOTHING_WRITTEN);
  return {output: `Filed in the kit at ${kit}:\n${r.stdout}`};
}
export function add(ctx, opts = {}) {
  if (opts.kit) return addInKit(ctx, opts);
  const {repo} = ctx, target = checkTarget(repo, opts.for), summary = text(opts.summary);
  if (summary === '' || /\n/.test(summary)) throw refuse('bad-summary', 'retry-safe', '--summary is required, and it is one line.', NOTHING_WRITTEN);
  const why = text(opts.why), seen = text(opts.seen);
  if (why === '') throw refuse('missing', 'retry-safe', '--why is required: how this bears on the target.', NOTHING_WRITTEN);
  if (seen === '') throw refuse('missing', 'retry-safe', '--seen is required: what happened, with the commit, file or entry that shows it.', NOTHING_WRITTEN);
  const project = collapse(opts.project) || 'none';
  const r = commitFollowUp(ctx, {target, summary, project, seenIn: project === 'none' ? seenInOf(repo, opts.seenIn) : 'direct work', owner: collapse(opts.owner), bodies: {why, seen, approach: text(opts.approach) || 'none', notChecked: text(opts.notChecked) || 'none'}});
  return {...r, output: r.output + 'This is the short form, for a follow-up of a line or two; for more text: govkit record new <plan|-> follow-up.\n'};
}
// The checked follow-up written to the records branch in its own commit: `bodies` {why, seen, approach, notChecked} (and quote), the owner's words (status open) or none (offered).
export function commitFollowUp(ctx, {target, summary, seenIn, owner, bodies, project = 'none'}) {
  const {repo, kitRoot, env} = ctx, status = owner ? 'open' : 'offered';
  const slug = summary.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');
  if (slug === '') throw refuse('bad-summary', 'retry-safe', 'the follow-up needs a letter or a digit in its first line, to name it by.', NOTHING_WRITTEN);
  const stem = `${slug}-${today().replace(/-/g, '')}`, base = git(repo, ['rev-parse', '--short', 'HEAD'], {soft: true})?.trim() || 'none';
  bodies = {quote: owner ? `"${owner}"` : 'none yet', ...bodies};
  const header = {action: 'follow-up', route: 'none', date: today(), session: sessionOf(env),
    authority: owner || 'none needed', base, summary, for: target, 'seen-in': seenIn, project, 'raised-by': owner ? 'owner' : 'agent', status, note: ''};
  // Compared before anything is written, so a duplicate is named while the file can still be merged with it.
  const warning = similarWarning(similarOf(summary, followUpsOf(repo), target));
  const problems = validateEntry(kitRoot, footEntry(entryText(kitRoot, header, bodies)));
  if (problems.length) throw refuse('draft-invalid', 'retry-safe', `${problems[0]}.`, NOTHING_WRITTEN);
  for (let attempt = 1; attempt <= 3; attempt++) {
    let id = stem, n = 1;
    while (readRecord(repo, followUpFile(id)) !== null) id = `${stem}-${++n}`;
    try {
      const done = commitRecords({repo, files: [{path: followUpFile(id), content: entryText(kitRoot, header, bodies)}], message: `follow-up: ${id} (${target})`});
      return {output: warning + `follow-up: ${id} · ${status} · for ${target}\ncommit: ${shortOf(repo, done.commit)} on records: follow-ups/${id}.md\n${status === 'offered' ? `It is offered: ${seenIn === 'direct work' ? 'it was seen outside a plan, so the owner is asked about it at the next planning intent stop, unless a plan asks first' : `the owner is asked about it at the acceptance of plan ${seenIn}`}.\n` : ''}`, id};
    } catch (e) {
      if (!(e instanceof ConflictError)) throw e;
      if (attempt === 3) throw refuse('clash', 'retry-safe', `another session changed the follow-ups on the records branch at the same time (${String(e.message).split('\n')[0]}); run the command again.`);
    }
  }
}

// ---- the improvements a worker's result names
// The bullets under "What could be improved" in an entry's body, each `<summary> · why: … · seen: … · for: <capability>` (a missing part is tolerated): [{summary, why, seen, target, line}].
// "none" and a bullet that names a follow-up that exists (by its id) are not improvements to file.
export function improvementsOf(body, known = []) {
  const m = /^## What could be improved\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(body ?? '');
  if (!m) return [];
  const out = [];
  for (const raw of m[1].split('\n')) {
    const line = /^\s*[-*] (.*\S)\s*$/.exec(raw)?.[1];
    if (!line || /^none\b/i.test(line) || known.some(id => line.includes(id))) continue;
    const parts = line.split(' · ').map(x => x.trim()), part = k => parts.find(x => x.toLowerCase().startsWith(`${k}:`))?.slice(k.length + 1).trim() ?? '';
    const summary = collapse(parts.filter(x => !/^(why|seen|for):/i.test(x))[0] ?? ''), why = part('why'), seen = part('seen'), target = part('for');
    if (summary) out.push({summary, why, seen, target, line});
  }
  return out;
}
// Files each improvement of the returned entries as an offered follow-up of the plan; returns the output lines. A failure to file one is reported, not thrown:
// the result is already taken.
export function fileImprovements(ctx, {entries, plan}) {
  const {repo} = ctx, lines = [], names = capabilityNames(repo);
  const have = followUpsOf(repo), seenIn = plan && NAME.test(plan) ? plan : 'direct work';
  for (const e of entries) for (const x of improvementsOf(e.body, have.map(f => f.id))) {
    if (have.some(f => f.seenIn === seenIn && f.summary === x.summary)) continue;
    const target = names.includes(x.target) ? x.target : TARGET_NEW;   // the capability the bullet names in its `for:` part, exactly; else new
    try {
      const r = commitFollowUp(ctx, {target: checkTarget(repo, target), summary: x.summary, seenIn, owner: '', bodies: {why: x.why || 'the worker gave no reason', seen: x.seen || 'the worker gave no evidence', approach: 'none', notChecked: 'none'}});
      have.push({id: r.id, seenIn, summary: x.summary});
      lines.push(`filed follow-up: ${r.id} · offered · for ${target === TARGET_NEW ? 'new' : target}: ${x.summary}`);
    } catch (err) { lines.push(`could not file "${x.summary}": ${String(err.message).split('\n')[0]}`); }
  }
  return lines;
}

// ---- set
// One or several follow-ups to one status in one commit: `ids`, or `plan` (every follow-up that plan raised that can make the move).
export function set(ctx, opts = {}) {
  const {repo} = ctx, status = collapse(opts.status), known = followUpIds(repo), owner = collapse(opts.owner), item = collapse(opts.item), plan = opts.plan === undefined ? undefined : collapse(opts.plan);
  const ids = plan === undefined ? [...new Set((opts.ids ?? (opts.id === undefined ? [] : [opts.id])).map(collapse))] : followUpsOf(repo).filter(f => f.seenIn === plan && (MOVES[f.status] ?? []).includes(status)).map(f => f.id);
  if (!ids.length) throw refuse('no-such-follow-up', 'retry-safe', plan === undefined ? 'name a follow-up id, or --plan <name>.' : `plan ${plan} raised no follow-up that can move to ${status || 'no status'} (govkit follow-up list --plan ${plan}).`, NOTHING_WRITTEN);
  let note;
  if (status !== 'taken') {
    if (item) throw refuse('bad-option', 'retry-safe', `--item is for taken only, and this move is to ${status}.`, NOTHING_WRITTEN);
    if (!owner) throw refuse('needs-owner', 'owner-action', `${status} is decided by the owner; ask them, then pass their words: --owner "<their words>".`, NOTHING_WRITTEN);
    note = `${status}: ${owner}`;
  } else {
    if (!item) throw refuse('needs-item', 'retry-safe', '--item <id> is required for taken: the wanted item that took the follow-up.', NOTHING_WRITTEN);
    if (!itemExists(repo, item)) {
      const found = listRecords(repo, 'items').map(p => p.replace(/^items\//, '').replace(/\.md$/, ''));
      throw refuse('no-such-item', 'retry-safe', `there is no item "${item}" on the records branch; the items are ${found.join(', ') || 'none'}${didYouMean(item, found)}.`, NOTHING_WRITTEN);
    }
    note = `taken: ${item}${owner ? ` (the owner said: ${owner})` : ''}`;
  }
  const files = [], lines = [];
  for (const id of ids) {   // every id is checked before anything is written
    const raw = NAME.test(id) ? readRecord(repo, followUpFile(id)) : null;
    if (raw === null) throw refuse('no-such-follow-up', 'retry-safe', `there is no follow-up "${id}"${didYouMean(id, known)}; the follow-ups are ${known.join(', ') || 'none'}.`, NOTHING_WRITTEN);
    const e = footEntry(raw) ?? {header: []}, cur = hv(e, 'status'), allowed = MOVES[cur] ?? [];
    if (!allowed.includes(status)) throw refuse('bad-move', 'stop', `follow-up ${id} is ${cur}; it can move to ${movesText(allowed)}, not to ${status || 'no status'}.`, NOTHING_WRITTEN);
    files.push({path: followUpFile(id), content: setFoot(setFoot(raw, 'status', status), 'note', note)});
    lines.push(`follow-up: ${id} · ${status} · for ${hv(e, 'for')}`);
  }
  try {
    const done = commitRecords({repo, files, message: `follow-up: ${ids.join(', ')} ${status}`});
    return {output: `${lines.join('\n')}\ncommit: ${shortOf(repo, done.commit)} on records: ${ids.map(id => `follow-ups/${id}.md`).join(', ')}\n`, id: ids[0], ids, status};
  } catch (err) {
    if (err instanceof ConflictError) throw refuse('clash', 'retry-safe', `a follow-up changed on the records branch at the same time (${String(err.message).split('\n')[0]}); run the command again.`, NOTHING_COMMITTED);
    throw err;
  }
}


// ---- merge
// The lines a merge carries from the follow-up folded away: its title, then its sections with their headings demoted below the block's.
function mergedLines(raw) {
  const e = footEntry(raw) ?? {header: [], body: ''}, out = [titleOf(raw) || hv(e, 'summary') || 'none'];
  for (const l of String(e.body).split('\n')) {
    if (/^# /.test(l)) continue;   // its title is carried once, above
    if (/^## /.test(l)) out.push(`### ${l.slice(3)}`);
    else if (!/^> /.test(l)) out.push(l);
  }
  while (out.length > 1 && !out.at(-1).trim()) out.pop();
  while (out.length > 1 && !out[1].trim()) out.splice(1, 1);
  return out;
}
// `follow-up merge <id>… --into <kept-id>`: each named duplicate joins the kept follow-up as a `## Merged from <id>` block, and is marked `merged` with the redirect.
// The owner's words are required: this is their decision about which one to keep, as `set` is theirs. Nothing is written unless every id and the target pass.
export function merge(ctx, opts = {}) {
  const {repo} = ctx, into = collapse(opts.into), owner = collapse(opts.owner), known = followUpIds(repo);
  const ids = [...new Set((opts.ids ?? (opts.id === undefined ? [] : [opts.id])).map(collapse))];
  if (!ids.length) throw refuse('no-such-follow-up', 'retry-safe', `name the follow-up ids to merge, with --into <kept-id>; the follow-ups are ${known.join(', ') || 'none'}.`, NOTHING_WRITTEN);
  if (!into) throw refuse('missing', 'retry-safe', '--into <kept-id> is required: the follow-up the others merge into.', NOTHING_WRITTEN);
  if (!owner) throw refuse('needs-owner', 'owner-action', "a merge is the owner's decision about which one to keep; ask them, then pass their words: --owner \"<their words>\".", NOTHING_WRITTEN);
  const read = id => {
    const raw = NAME.test(id) ? readRecord(repo, followUpFile(id)) : null;
    if (raw === null) throw refuse('no-such-follow-up', 'retry-safe', `there is no follow-up "${id}"${didYouMean(id, known)}; the follow-ups are ${known.join(', ') || 'none'}.`, NOTHING_WRITTEN);
    return raw;
  };
  const keptRaw = read(into), kept = footEntry(keptRaw) ?? {header: []}, keptStatus = hv(kept, 'status');
  if (!['open', 'offered'].includes(keptStatus)) throw refuse('bad-target', 'stop', `follow-up ${into} is ${keptStatus || 'in no status'}; the one kept is open or offered, not ${keptStatus || 'that'}.`, NOTHING_WRITTEN);
  const files = [], lines = [];
  let content = keptRaw;
  for (const id of ids) {
    if (id === into) throw refuse('bad-target', 'stop', `follow-up ${into} cannot be merged into itself; name another follow-up to keep.`, NOTHING_WRITTEN);
    const raw = read(id), e = footEntry(raw) ?? {header: []}, cur = hv(e, 'status'), allowed = MOVES[cur] ?? [];
    if (!allowed.includes('merged')) throw refuse('bad-move', 'stop', `follow-up ${id} is ${cur}; it can move to ${movesText(allowed)}, not to merged.`, NOTHING_WRITTEN);
    files.push({path: followUpFile(id), content: setFoot(setFoot(raw, 'status', 'merged'), 'note', `merged: ${into} (the owner said: ${owner})`)});
    content = appendMergedBlock(content, id, mergedLines(raw));
    lines.push(`follow-up: ${id} · merged · into ${into}`);
  }
  files.push({path: followUpFile(into), content});
  try {
    const done = commitRecords({repo, files, message: `follow-up: ${ids.join(', ')} merged into ${into}`});
    return {output: `${lines.join('\n')}\ncommit: ${shortOf(repo, done.commit)} on records: ${files.map(f => f.path).join(', ')}\n`, id: into, ids, status: 'merged'};
  } catch (err) {
    if (err instanceof ConflictError) throw refuse('clash', 'retry-safe', `a follow-up changed on the records branch at the same time (${String(err.message).split('\n')[0]}); run the command again.`, NOTHING_COMMITTED);
    throw err;
  }
}

// ---- list and show
export function list(ctx, opts = {}) {
  const want = {for: opts.for === undefined ? undefined : targetOf(opts.for), status: opts.status === undefined ? undefined : collapse(opts.status), plan: opts.plan === undefined ? undefined : collapse(opts.plan)};
  if (want.status !== undefined && !STATUSES.includes(want.status)) throw refuse('bad-status', 'retry-safe', `--status is one of ${STATUSES.join(', ')}, not "${want.status}".`, NOTHING_WRITTEN);
  // A merged follow-up is a redirect to the one that was kept: it is listed only when its status is asked for.
  const items = followUpsOf(ctx.repo).filter(f => (want.for === undefined || f.for === want.for) && (want.status === undefined ? f.status !== 'merged' : f.status === want.status) && (want.plan === undefined || f.seenIn === want.plan));
  const lines = items.map(f => `- ${f.id}${f.raisedBy === 'owner' ? ' [owner]' : ''} · ${f.status} · for ${f.for} · seen in ${f.seenIn} · ${f.summary}`);
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', items};
}
export function show(ctx, opts = {}) {
  const id = collapse(opts.id), ids = followUpIds(ctx.repo), raw = NAME.test(id) ? readRecord(ctx.repo, followUpFile(id)) : null;
  if (raw === null) throw refuse('no-such-follow-up', 'retry-safe', `there is no follow-up "${id}"${didYouMean(id, ids)}; the follow-ups are ${ids.join(', ') || 'none'}.`, NOTHING_WRITTEN);
  const out = raw.endsWith('\n') ? raw : raw + '\n', e = footEntry(raw);
  if (!e || hv(e, 'status') !== 'merged') return {output: out};
  const towards = /^merged: ([a-z0-9][a-z0-9-]*)/.exec(hv(e, 'note'))?.[1];
  return {output: out + (towards ? `merged: ${towards} (see ${followUpFile(towards)})\n` : 'merged: the note does not name the follow-up kept\n')};
}
