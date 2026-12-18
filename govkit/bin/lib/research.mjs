// Committed research entries on the records branch: capability matching, listing, showing by number, and one-command dispatch.
import {readFileSync, writeFileSync} from 'node:fs';
import {dirname} from 'node:path';
import {readRecord} from './store.mjs';
import {parseLedger, newEntry, isInstruction} from './records.mjs';
import {RESEARCH_FILE} from './paths.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {matchCapabilities, collapse, asList} from './research-core.mjs';
import {recordNew, recordSubmit} from './record-cmd.mjs';
import {hand} from './action.mjs';
import {handWait} from './hand.mjs';
import {handStandaloneResearch} from './hand-standalone.mjs';
import {readStart, sha1} from './target.mjs';
import {today, sessionOf, defaultOrHead, shortRef, primaryTop} from './inputs.mjs';
export {matchCapabilities};

const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();

// The committed research entries, optionally only those whose `concerns` names `for` as a whole token.
// `entries` is the parsed list; `output` is one line each: `#n  kind  date  summary`.
export function listResearch(repo, opts = {}) {
  let ledger;
  try { ledger = parseLedger(readRecord(repo, RESEARCH_FILE) ?? ''); }
  catch (e) { throw refuse('no-such-research', 'retry-safe', `the research file cannot be read: ${String(e.message).split('\n')[0]}.`, NOTHING_WRITTEN); }
  const cap = opts.for === undefined || opts.for === null ? '' : collapse(opts.for);
  const entries = ledger.entries.filter(e => cap === '' || matchCapabilities(hv(e, 'concerns'), [cap]));
  const lines = entries.map(e => `#${e.number ?? '?'}  ${hv(e, 'kind')}  ${hv(e, 'date')}  ${hv(e, 'summary')}`);
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', entries};
}

// Full entry text for one or more research entry numbers, separated as in the ledger. Throws no-such-research
// for an invalid number, a missing entry, or a ledger that cannot be parsed.
export function showResearch(repo, ids) {
  let entries;
  try { entries = parseLedger(readRecord(repo, RESEARCH_FILE) ?? '').entries; }
  catch (e) { throw refuse('no-such-research', 'retry-safe', `the research file cannot be read: ${String(e.message).split('\n')[0]}.`, NOTHING_WRITTEN); }
  const known = entries.filter(e => Number.isInteger(e.number)).map(e => e.number).sort((a, b) => a - b);
  const wanted = asList(ids);
  if (!wanted.length) throw refuse('no-such-research', 'retry-safe', 'name at least one research entry number to show.', NOTHING_WRITTEN);
  const picked = [];
  for (const raw of wanted) {
    const s = collapse(raw);
    if (!/^\d+$/.test(s)) throw refuse('no-such-research', 'retry-safe', `"${s}" is not a research entry number; the entries are ${known.join(', ') || 'none'}.`, NOTHING_WRITTEN);
    const n = Number(s), found = entries.find(e => e.number === n);
    if (!found) throw refuse('no-such-research', 'retry-safe', `there is no research entry ${n}; the entries are ${known.join(', ') || 'none'}.`, NOTHING_WRITTEN);
    picked.push(found.raw);
  }
  return {output: picked.join('\n\n---\n\n') + '\n'};
}

function fillSections(text, values) {
  const lines = text.split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    out.push(l);
    if (/^## /.test(l) && values[l] !== undefined) {
      while (i + 1 < lines.length && isInstruction(lines[i + 1])) i++;
      out.push(values[l]);
    }
  }
  return out.join('\n');
}

// Build a standalone research question entry and delegate hand-over to handStandaloneResearch (no change, no recordNew/recordSubmit).
export function dispatchStandaloneResearch(ctx, {question, where, concerns, budget, wait = false, timeout} = {}) {
  const q = String(question ?? '').trim();
  if (!q) throw refuse('bad-question', 'retry-safe', 'give a question to research.', NOTHING_WRITTEN);
  const {repo, kitRoot, env} = ctx;
  const top = primaryTop(repo);
  const c = collapse(concerns ?? '') || 'research';
  const summary = collapse(q);
  const raw = newEntry(kitRoot, 'research', 'question', {
    action: 'standalone',
    route: 'standalone',
    date: today(),
    session: sessionOf(env),
    base: shortRef(top, defaultOrHead(top)),
    authority: 'none needed',
    summary,
    concerns: c,
  });
  const questionRaw = fillSections(raw, {
    '## Question': q,
    '## Where to look': String(where ?? '').trim() || 'repository surfaces related to this work',
    '## Budget and stop': String(budget ?? '').trim() || 'bounded single-question research; stop when the decision is settled',
    '## Handed to': 'handed to a standalone research worker via govkit research',
  });
  return handStandaloneResearch(ctx, {questionRaw, summary, wait, timeout, concerns: c});
}

// Record one question in research.question.md, validate/submit its receipt, and hand it to a research worker.
export function dispatchResearch(ctx, {name, question, where, concerns, budget, wait = false, timeout} = {}) {
  if (name === undefined || name === null || String(name).trim() === '') {
    return dispatchStandaloneResearch(ctx, {question, where, concerns, budget, wait, timeout});
  }
  const q = String(question ?? '').trim();
  if (!q) throw refuse('bad-question', 'retry-safe', 'give a question to research.', NOTHING_WRITTEN);
  const {repo, kitRoot, env} = ctx;
  const {path} = recordNew(ctx, {name, kind: 'question'});
  const dir = dirname(path), started = readStart(dir), existing = readFileSync(path, 'utf8');
  const untouched = Boolean(started?.drafts?.['research.question.md'] && sha1(existing) === started.drafts['research.question.md'].sha1) || existing.trim() === '';
  const raw = newEntry(kitRoot, 'research', 'question', {
    action: started.action,
    route: 'pending',
    date: today(),
    session: sessionOf(env),
    base: shortRef(repo, defaultOrHead(repo)),
    summary: collapse(q),
    concerns: collapse(concerns ?? '') || name,
  });
  const entryText = fillSections(raw, {
    '## Question': q,
    '## Where to look': String(where ?? '').trim() || 'repository surfaces related to this work',
    '## Budget and stop': String(budget ?? '').trim() || 'bounded single-question research; stop when the decision is settled',
    '## Handed to': 'handed to a research worker via govkit research',
  });
  const nextText = untouched ? entryText : `${existing.replace(/\n*$/, '\n')}\n---\n\n${entryText}`;
  writeFileSync(path, nextText);
  let pos;
  try {
    pos = parseLedger(nextText).entries.length;
    const sub = recordSubmit(ctx, {name, kind: 'question'});
    if (!sub.complete) throw refuse('incomplete-record', 'retry-safe', sub.output.trim(), NOTHING_WRITTEN);
  } catch (e) {
    writeFileSync(path, existing);
    throw e;
  }
  let res;
  try {
    res = hand(ctx, {name, unit: 'research', questions: String(pos), wait});
  } catch (e) {
    const retry = `question ${pos} recorded in research.question.md; retry with: govkit hand ${name} --unit research --questions ${pos}`;
    if (e instanceof Refusal) throw new Refusal(`${e.message} ${retry}`, e.exit);
    throw refuse('launch-failed', 'stop', `${String(e?.message ?? e).split('\n')[0]}.`, retry);
  }
  if (wait && res.id) {
    const w = handWait(ctx, {id: res.id, ...(timeout !== undefined ? {timeout} : {})});
    return {...res, output: res.output + w.output, pos};
  }
  return {...res, pos};
}
