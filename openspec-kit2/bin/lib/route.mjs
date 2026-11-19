// A route of an action: one call, one commit (C3b design D8, D8a). Node built-ins only; names no harness.
import {readFileSync, writeFileSync, realpathSync} from 'node:fs';
import {join} from 'node:path';
import {git, listDrafts, commitFiles, readAt, ConflictError} from './git-store.mjs';
import {catalogue, parseRecord, validateRecord, serializeRecord, serializeEntry, get, setHeader, numberOf} from './records.mjs';
import {ideasRead} from './state.mjs';
import {DRAFT_LINE} from './follow-ups.mjs';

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

const pieceKey = e => `${get(e, 'record')}#${numberOf(e)}`;
// The entries of `text` that are added or rewritten compared with `before` (null: every entry).
function newEntries(text, before) {
  const old = new Map((before ? parseRecord(before).entries : []).map(e => [numberOf(e), serializeEntry(e)]));
  return parseRecord(text).entries.filter(e => old.get(numberOf(e)) !== serializeEntry(e));
}

// Steps 3-5: the drafts this route commits, checked and filled in memory. Returns {files: [{path, abs, before, after, added}], others}.
export function prepare({repo, slug, label, me, routeName, remote = 'origin'}) {
  const ideas = ideasRead(repo), ref = ideas?.ref ?? null, cat = catalogue();
  const {drafts} = listDrafts({repo, remote});
  const mine = [], others = [];
  for (const d of drafts) {
    if (realpathSync(d.checkout) !== realpathSync(repo)) { others.push(d); continue; }
    const abs = join(repo, d.path), text = readFileSync(abs, 'utf8');
    if (d.kind === 'idea') { (d.path.startsWith(`ideas/${slug}/`) ? mine : others).push({...d, abs, text}); continue; }
    const m = text.match(DRAFT_LINE);
    if (d.committed === 'changed' ? m?.[2] === me : get(parseRecord(text).entries[0] ?? {header: []}, 'session') === me) mine.push({...d, abs, text, draftOf: m?.[1] ?? null});
    else others.push(d);
  }
  const [kind, name] = label.target.split(' '), files = [];
  for (const d of mine) {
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
    if (d.kind === 'idea') for (const e of added) {
      if (get(e, 'action') !== label.action || get(e, kind) !== name) throw refuse('entry-elsewhere', 'retry-safe', `${d.path} entry ${numberOf(e)} names action ${get(e, 'action')} and ${kind} ${get(e, kind) ?? 'none'}, not this label's ${label.action} and ${label.target}. Nothing was committed.`);
    }
    // the fill: route: pending becomes the route's name in each entry new in this commit
    const addedKeys = new Set(added.map(pieceKey));
    for (const e of rec.entries) if (addedKeys.has(pieceKey(e)) && get(e, 'route') === 'pending') setHeader(e, 'route', routeName);
    const after = serializeRecord(rec);
    files.push({path: d.path, abs: d.abs, original: d.text, after, added: newEntries(after, before).map(e => `${get(e, 'record')}/${get(e, 'kind')}`)});
  }
  return {files, others, tip: ideas?.tip ?? null};
}

// Step 7: the message of schema §7.
export function message({action, route, decided, slug, reference, writes}) {
  const head = `${action} → ${route.to}: ${decided.at(-1)?.answer ?? route.name}`;
  const t = [`Osgk-From: ${action}`, `Osgk-Route: ${route.name}`, ...decided.map(d => `Osgk-Decided: ${d.step}=${d.answer}`), `Osgk-To: ${route.to}`, `Osgk-Target: idea/${slug}`, `Osgk-Session: planner ${reference}`, ...(writes.length ? [`Osgk-Writes: ${[...new Set(writes)].join(', ')}`] : [])];
  return `${head}\n\n${t.join('\n')}\n`;
}

// Steps 5 and 7: write the filled drafts and make the one commit; any failure puts the drafts back as they were.
export function commit({repo, files, msg, remote = 'origin', beforeUpdate}) {
  for (const f of files) writeFileSync(f.abs, f.after);
  try { return commitFiles({repo, branch: 'ideas', paths: files.map(f => f.path), message: msg, remote, beforeUpdate}); }
  catch (e) { for (const f of files) writeFileSync(f.abs, f.original); throw e instanceof ConflictError ? refuse('clash', 'retry-safe', `${e.message}`) : e; }
}
