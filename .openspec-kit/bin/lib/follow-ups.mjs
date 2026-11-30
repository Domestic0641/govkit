// The follow-up helper's library (design D9): add, list. Drafts are the files under follow-ups/ in a working tree; `add`, `point`,
// `done` and `drop` use the current checkout's, and `list` reads every registered worktree's (listDrafts, D5). Committed follow-ups are the files under follow-ups/ at the `ideas` tip D5 chooses. Nothing here commits (F, `follow-up`, Effects).
import {readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {catalogue, parseRecord, serializeRecord, validateRecord, buildEntry, get, body, setHeader} from './records.mjs';
import {listAt, readAt, git, listDrafts, DRAFTS_LIMIT} from './git-store.mjs';
import {ideasRead, loadChanges, resolveTarget} from './state.mjs';

export const HEADINGS = ['Primary target', 'Why it matters', "Owner's intent", 'What happened', 'Evidence', 'Related targets', 'Likely cause', 'Possible fix', 'Not checked'];
const FOR = /^(?:idea [a-z0-9][a-z0-9-]*|change [a-z0-9][a-z0-9-]*|new idea: \S.*)$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const checkTarget = t => { if (!FOR.test(t ?? '')) throw new Error(`"${t ?? ''}" is not a target: use "idea <slug>", "change <name>" or "new idea: <working name>"`); return t; };
export const draftDir = repo => join(repo, 'follow-ups');
const toplevel = repo => git(repo, ['rev-parse', '--show-toplevel']).trim();
const today = () => new Date().toISOString().slice(0, 10);

// The nine headings, in order and no others, each a line `## <heading>`.
export function checkNote(text) {
  const found = text.split('\n').filter(l => /^## /.test(l)).map(l => l.slice(3).trim());
  if (found.join('\u0000') !== HEADINGS.join('\u0000')) throw new Error(`the note must have exactly these headings, in this order: ${HEADINGS.map(h => `## ${h}`).join(', ')}; it has ${found.length ? found.map(h => `## ${h}`).join(', ') : 'none'}`);
  return text.replace(/\s+$/, '') + '\n';
}
const committedIds = (repo, opts) => {
  const ideas = ideasRead(repo, opts);
  return ideas ? listAt(repo, ideas.ref, 'follow-ups').filter(p => /^follow-ups\/[^/]+\.md$/.test(p)).map(p => p.slice(11, -3)) : [];
};
const draftIds = repo => existsSync(draftDir(repo)) ? readdirSync(draftDir(repo)).filter(f => f.endsWith('.md')).map(f => f.slice(0, -3)) : [];

// add: writes the draft file and returns {id, path}. G3 and G9: the header (including `route`) comes from the caller, not from a session label.
// `header`: idea|change, action, route, session, source, purpose, base, date.
export function addFollowUp({repo, for: target, slug, summary, noteText, owner, header = {}, opts = {}}) {
  const top = toplevel(repo), cat = catalogue();
  checkTarget(target);
  if (!SLUG.test(slug ?? '')) throw new Error(`the slug "${slug ?? ''}" must be lowercase words joined by hyphens`);
  if (!summary || /[\r\n]/.test(summary)) throw new Error('--summary needs one line');
  if (header.idea && header.change) throw new Error('a follow-up names an idea or a change where it was noticed, not both');
  const note = checkNote(noteText ?? '');
  const date = header.date ?? today(), otherDrafts = listDrafts({repo, remote: opts.remote}).drafts.filter(d => d.kind === 'follow-up').map(d => d.path.slice(11, -3));
  const taken = new Set([...draftIds(top), ...otherDrafts, ...committedIds(repo, opts)]);
  let id = `${date}-${slug}`;
  for (let n = 2; taken.has(id); n++) id = `${date}-${slug}-${n}`;
  const fields = {action: header.action, route: header.route, session: header.session, source: header.source, purpose: header.purpose, base: header.base, date, summary, authority: owner ? owner : 'none yet'};
  const text = buildEntry(cat, {record: 'follow-ups', kind: 'follow-up', target: header.idea ? {idea: header.idea} : header.change ? {change: header.change} : null, fields, props: {for: target, status: owner ? 'open' : 'unconfirmed', note: ''}, number: id});
  const head = text.slice(0, text.indexOf('\n## ')).replace(/\n*$/, '\n\n');
  const full = head + note;
  const errs = validateRecord(parseRecord(full), cat);
  if (errs.length) throw new Error(errs[0]);
  mkdirSync(draftDir(top), {recursive: true});
  const path = join(draftDir(top), `${id}.md`);
  writeFileSync(path, full, {flag: 'wx'});
  return {id, path};
}

// One follow-up as a flat object from its file text.
export function readFollowUp(text, id) {
  const e = parseRecord(text).entries[0], h = k => get(e, k) ?? '';
  return {id, summary: h('summary'), origin: h('idea') ? `idea ${h('idea')}` : h('change') ? `change ${h('change')}` : null, action: h('action'), for: h('for'), status: h('status'), authority: h('authority'), note: h('note'), date: h('date'), body: body(e)};
}
// G8: nothing here detects that another session changed a committed follow-up after a draft was copied; the commit's same-path check
// (commitFiles) is the only guard.
// Committed follow-ups and drafts together (D9). Every committed follow-up is a row. Each draft (a file that differs from the committed
// one, or has none) is a row beside it, `uncommitted` and carrying its checkout; a stale copy (D5) is no draft and is ignored here.
// Every filter judges each row by its own header lines. The array has a non-enumerable `unreadable` property: the checkouts listDrafts could not read.
export function listFollowUps({repo, filters = {}, opts = {}}) {
  const ideas = ideasRead(repo, opts), found = listDrafts({repo, remote: opts.remote}), rows = [];
  if (ideas) for (const p of listAt(repo, ideas.ref, 'follow-ups').filter(p => /^follow-ups\/[^/]+\.md$/.test(p))) rows.push({id: p.slice(11, -3), text: readAt(repo, ideas.ref, p), committed: true});
  for (const d of found.drafts.filter(d => d.kind === 'follow-up')) {
    let text; try { text = readFileSync(join(d.checkout, d.path), 'utf8'); } catch { continue; }   // gone since it was listed
    rows.push({id: d.path.slice(11, -3), text, committed: false, checkout: d.checkout});
  }
  let list = rows.sort((a, b) => a.id.localeCompare(b.id) || Number(b.committed) - Number(a.committed))
    .map(r => ({...readFollowUp(r.text, r.id), uncommitted: !r.committed, source: r.committed ? 'committed' : 'draft', ...(r.checkout ? {checkout: r.checkout} : {})}));
  const f = filters;
  if (f.for) list = list.filter(x => x.status === 'open' && x.for === f.for);
  if (f.origin) list = list.filter(x => x.origin === f.origin);
  if (f.newIdea) list = list.filter(x => x.status === 'open' && x.for.startsWith('new idea:'));
  if (f.unconfirmed) list = list.filter(x => x.status === 'unconfirmed');
  if (f.orphaned) {
    const ctx = {changes: loadChanges(repo, opts), ideas};
    list = list.filter(x => {
      if (x.status !== 'open' || x.for.startsWith('new idea:')) return false;
      const [kind, ...rest] = x.for.split(' '), t = resolveTarget(repo, kind, rest.join(' '), opts, ctx);
      return kind === 'change' ? ['archived', 'withdrawn', 'unknown'].includes(t.state) : t.closing === true || t.state === 'unknown';   // G7: a realized idea is not closing
    });
  }
  return Object.defineProperty(list, 'unreadable', {value: found.unreadable});
}
export function renderList(list) {
  const tail = [...(list.unreadable ?? []).map(u => `not readable: ${u.checkout} (${u.reason})`), DRAFTS_LIMIT];
  const rows = list.length ? list.map(x => `${x.id}${x.uncommitted ? ` [uncommitted in ${x.checkout}]` : ''} · ${x.status} · for ${x.for} · from ${x.origin ?? 'outside GOVERNED'} · ${x.summary}${x.authority !== 'none yet' ? `\n    owner: ${x.authority}` : ''}`) : ['no follow-ups.'];
  return [...rows, ...tail].join('\n');
}

// ---- point, done, drop (design D9): change only the header lines named there, in the draft; the body is never touched.
// G1: `note` is one header line, so each addition is a clause appended with " · ".
const NOTE_SEP = ' · ';
// G12: the design does not say what point, done or drop do to a follow-up that is already done or dropped, or to an unconfirmed one for done;
// interim: point, done and drop refuse a done or dropped follow-up; done accepts an unconfirmed one.
function draftFor(repo, id, opts) {   // the draft's path and text; a committed file is first copied into the drafts
  const top = toplevel(repo), path = join(draftDir(top), `${id}.md`), here = relative(top, path).split(sep).join('/');
  const isStale = listDrafts({repo, remote: opts.remote}).stale.some(s => s.checkout === top && s.path === here);   // a stale copy counts as no draft (CR1-1)
  const ideas = ideasRead(repo, opts), text = ideas ? readAt(repo, ideas.ref, `follow-ups/${id}.md`) : null;
  // a file left in the checkout by an earlier commit of the same text is no draft (as action.mjs's route elsewhere): copy it
  // afresh so that it carries its draft line and the route commits it (R2b round 2, run s-3)
  const here0 = existsSync(path) && !isStale ? readFileSync(path, 'utf8') : null;
  if (here0 !== null && !(text !== null && here0 === text)) return {path, text: here0, copied: false};
  if (text === null) throw new Error(`no follow-up "${id}" in the drafts or on the ideas branch`);
  mkdirSync(draftDir(top), {recursive: true});
  return {path, text, copied: true, of: ideas.tip};
}
// C3b D8a: a draft made from a committed file gets one first line naming the ideas commit it was copied at and the session.
export const draftLine = (of, by) => `<!-- osgk-draft: of ${of} by ${by} -->`;
export const DRAFT_LINE = /^<!-- osgk-draft: of ([0-9a-f]{7,40}) by (\S+) -->\n/;
function change({repo, id, opts = {}, apply, session = 'none'}) {
  const d = draftFor(repo, id, opts), rec = parseRecord(d.text), e = rec.entries[0];
  if (!e) throw new Error(`${id}: not a follow-up file`);
  apply(e);
  const out = serializeRecord(rec), errs = validateRecord(parseRecord(out), catalogue());
  if (errs.length) throw new Error(errs[0]);
  writeFileSync(d.path, d.copied ? `${draftLine(d.of, session)}\n${out}` : out);
  return {id, path: d.path, copied: d.copied, status: get(e, 'status'), for: get(e, 'for'), note: get(e, 'note')};
}
const addClause = (e, clause) => { const n = get(e, 'note'); setHeader(e, 'note', n ? n + NOTE_SEP + clause : clause); };
const words = (v, what) => { if (!v?.trim() || /[\r\n]/.test(v)) throw new Error(`${what} needs the owner's words on one line`); return v.trim(); };

export function pointFollowUp({repo, id, destination, owner, date = today(), opts = {}, session}) {
  checkTarget(destination); words(owner, 'point');
  return change({repo, id, opts, session, apply(e) {
    const old = get(e, 'for'), status = get(e, 'status');
    if (status === 'done' || status === 'dropped') throw new Error(`${id} is ${status}; only an unconfirmed or open follow-up is pointed`);
    if (status === 'unconfirmed') setHeader(e, 'authority', owner.trim());
    setHeader(e, 'for', destination); setHeader(e, 'status', 'open');
    if (old !== destination) addClause(e, `pointed from ${old} to ${destination} on ${date}: "${owner.trim()}"`);
  }});
}
export function doneFollowUp({repo, id, by, ref, opts = {}, session}) {
  checkTarget(by); if (!ref?.trim() || /[\r\n]/.test(ref)) throw new Error('done needs --ref, one line');
  return change({repo, id, opts, session, apply(e) {
    if (get(e, 'status') === 'done' || get(e, 'status') === 'dropped') throw new Error(`${id} is already ${get(e, 'status')}`);
    setHeader(e, 'status', 'done'); addClause(e, `done: ${by}, ${ref.trim()}`);
  }});
}
export function dropFollowUp({repo, id, owner, opts = {}, session}) {
  words(owner, 'drop');
  return change({repo, id, opts, session, apply(e) {
    if (get(e, 'status') === 'done' || get(e, 'status') === 'dropped') throw new Error(`${id} is already ${get(e, 'status')}`);
    setHeader(e, 'status', 'dropped'); addClause(e, `dropped: "${owner.trim()}"`);
  }});
}
