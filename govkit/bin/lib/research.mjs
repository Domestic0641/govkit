// Committed research entries on the records branch: capability matching, listing, showing by number, and one-command dispatch.
import {planAt} from './git-store.mjs';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {listRecordEntries, researchIndex, readResearch} from './store.mjs';
import {RESEARCH_DIR} from './paths.mjs';
import {parseLedger, newEntry, isInstruction, validateDraft, validateEntry, withoutInstructions} from './records.mjs';
import {prepareResearchCommitEntries} from './hand-core.mjs';
import {Refusal, refuse, NOTHING_WRITTEN, NOTHING_COMMITTED} from './refusal.mjs';
import {hand, handStandaloneResearch} from './hand.mjs';
import {handWait, commitResearch} from './hand-takein.mjs';
import {validateResearchProfile} from './hand-core.mjs';
import {hv, collapse} from './target-core.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {primaryTop, today, sessionOf, defaultOrHead, shortRef} from './inputs.mjs';

const asList = v => v === undefined || v === null ? [] : typeof v === 'string' ? [v] : [...v];
// Whole-token match of a capability or topic name in `concerns` (hyphens and underscores stay inside a token: `notes` does not match `notes-extra`).
export function matchCapabilities(concerns, caps) {
  const tokens = new Set((collapse(concerns).toLowerCase().match(/[a-z0-9][a-z0-9_-]*/gi) ?? []));
  if (!tokens.size) return false;
  return asList(caps).some(c => { const t = collapse(c).toLowerCase(); return t !== '' && tokens.has(t); });
}

// The research entries, optionally only those whose `concerns` names `for` as a whole token; `output` is `#n  kind  date  summary` each.
const entryOf = text => parseLedger(text).entries[0];
export function listResearch(repo, opts = {}) {
  const cap = collapse(opts.for);
  let entries;
  try { entries = readResearch(repo, null).map(x => entryOf(x.text)).filter(e => e && (cap === '' || matchCapabilities(hv(e, 'concerns'), [cap]))); } catch (e) { throw refuse('no-such-research', 'retry-safe', `the research entries cannot be read: ${String(e.message).split('\n')[0]}.`, NOTHING_WRITTEN); }
  const lines = entries.map(e => `#${e.number ?? '?'}  ${hv(e, 'kind')}  ${hv(e, 'date')}  ${hv(e, 'summary')}`);
  return {output: (lines.length ? lines : ['none']).join('\n') + '\n', entries};
}

// One line for each cited number, lowest first, whether or not the entry is there to read.
export function citedLines(repo, numbers) {
  if (!numbers.length) return [];
  const wanted = [...new Set(numbers)].sort((a, b) => a - b), texts = new Map(readResearch(repo, wanted).map(x => [x.n, x.text]));
  return wanted.map(n => {
    if (!texts.has(n)) return `- #${n} · no such entry on records`;
    let summary = '';
    try { const e = entryOf(texts.get(n)); summary = e ? hv(e, 'summary') : ''; } catch { /* said below */ }
    return `- #${n} · ${summary || 'the entry cannot be read'} · govkit research show ${n}`;
  });
}

// Full entry text for research entry numbers, as in the ledger; no-such-research for an invalid or missing number or an unreadable file.
export function showResearch(repo, ids) {
  const resEntries = listRecordEntries(repo, RESEARCH_DIR);
  const known = researchIndex(repo, {entries: resEntries}).map(x => x.n), wanted = asList(ids), no = why => refuse('no-such-research', 'retry-safe', why, NOTHING_WRITTEN);
  if (!wanted.length) throw no('name at least one research entry number to show.');
  const numbers = wanted.map(raw => {
    const s = collapse(raw);
    if (!/^\d+$/.test(s)) throw no(`"${s}" is not a research entry number; the entries are ${known.join(', ') || 'none'}.`);
    if (!known.includes(Number(s))) throw no(`there is no research entry ${Number(s)}; the entries are ${known.join(', ') || 'none'}.`);
    return Number(s);
  });
  const texts = new Map(readResearch(repo, numbers, {entries: resEntries}).map(x => [x.n, x.text]));
  try { return {output: numbers.map(n => entryOf(texts.get(n)).raw).join('\n\n---\n\n') + '\n'}; } catch (e) { throw no(`the research entries cannot be read: ${String(e.message).split('\n')[0]}.`); }
}

const NOTE_SHAPE = `\nRequired note shape:\n\`\`\`markdown\nentry: 1\nkind: note\nrecord: research\nbase: <commit>\nsummary: <one-line answer>\nconcerns: <topic>\n\n## Question\n<question>\n\n## What was read\n<paths>\n\n## Answer\n<answer>\n\`\`\`\n`;
// Files a hand-written file's `note`/`report` entries as research entries, printing `#n` each; nothing is committed if one is invalid.
export function addResearch(ctx, {file, concerns}) {
  const {repo, kitRoot, env} = ctx, options = {date: today(), session: sessionOf(env), concerns: collapse(concerns ?? '') || null, action: 'standalone', route: 'standalone'};
  let reports;
  try { reports = parseLedger(withoutInstructions(readFileSync(String(file), 'utf8'))).entries.map(e => e.raw); } catch (e) { throw refuse('bad-file', 'retry-safe', `${file} cannot be read as entries: ${String(e.message).split('\n')[0]}.${NOTE_SHAPE}`, NOTHING_COMMITTED); }
  const problems = prepareResearchCommitEntries(1, [], reports, options).reports.flatMap((raw, i) => { const e = parseLedger(raw).entries[0]; return ['note', 'report'].includes(hv(e, 'kind')) ? validateEntry(kitRoot, e) : [`entry ${i + 1}: research add files only note or report entries`]; });
  if (problems.length || !reports.length) throw refuse('draft-invalid', 'retry-safe', `${problems.join('; ') || `${file} holds no entry`}.${NOTE_SHAPE}`, NOTHING_COMMITTED);
  const numbers = commitResearch(repo, {questions: [], reports, what: 'add', ...options}); return {output: numbers.map(n => `#${n}\n`).join(''), numbers};
}

// The capability names a change's `### Capability:` blocks hold, as research's default `concerns`; `research` when it has none.
function changeConcerns(repo, name) {
  let text = ''; try { text = planAt(repo, 'HEAD', name) ?? ''; } catch { /* none */ }
  return [...new Set([...text.matchAll(/^### Capability: *(\S+)/gm)].map(m => m[1]))].join(', ') || 'research';
}

function fillSections(text, values) {
  const lines = text.split('\n'), out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]; out.push(l);
    if (/^## /.test(l) && values[l] !== undefined) {
      while (i + 1 < lines.length && isInstruction(lines[i + 1])) i++;
      out.push(values[l]);
    }
  }
  return out.join('\n');
}

// A research question entry, its sections filled from the caller's words: {raw, text}.
function questionEntry(kitRoot, header, {question, where, budget, taskProfile, standalone = false}) {
  const raw = newEntry(kitRoot, 'research', 'question', header);
  const handedTo = `handed to a ${standalone ? 'standalone ' : ''}research worker via govkit research${taskProfile ? `\nProfile: ${taskProfile.name}: ${taskProfile.reason}` : ''}`;
  return {raw, text: fillSections(raw, {
    '## Question': question,
    '## Where to look': String(where ?? '').trim() || 'repository surfaces related to this work',
    '## Budget and stop': String(budget ?? '').trim() || 'bounded single-question research; stop when the decision is settled',
    '## Handed to': handedTo,
  })};
}

// One question to a research worker. Without a change name it is standalone research, committed on the records branch when it
// returns; with one it is recorded in the change's research.question.md, its receipt checked, and handed to a research worker.
export function dispatchResearch(ctx, {name, question, where, concerns, budget, profile, why, wait = false, timeout} = {}) {
  const q = String(question ?? '').trim();
  if (!q) throw refuse('bad-question', 'retry-safe', 'give a question to research.', NOTHING_WRITTEN);
  const taskProfile = validateResearchProfile({profile, why});
  const {repo, kitRoot, env} = ctx, words = {question: q, where, budget, taskProfile};
  if (name === undefined || name === null || String(name).trim() === '') {
    const top = primaryTop(repo), c = collapse(concerns ?? '') || 'research', summary = collapse(q);
    const {text} = questionEntry(kitRoot, {action: 'standalone', route: 'standalone', date: today(), session: sessionOf(env), base: shortRef(top, defaultOrHead(top)), authority: 'none needed', summary, concerns: c}, {...words, standalone: true});
    return handStandaloneResearch(ctx, {questionRaw: text, summary, wait, timeout, concerns: c});
  }
  const t = targetOf(name), stage = stageOf(repo, t);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.target !== t.label) throw refuse('not-started', 'retry-safe', `no action was started for ${t.label}; run govkit start planning ${t.name} first.`, NOTHING_WRITTEN);
  const path = join(dir, 'research.question.md');
  mkdirSync(dir, {recursive: true});
  const existing = existsSync(path) ? readFileSync(path, 'utf8') : '';
  const untouched = !existing.trim() || !validateDraft(kitRoot, existing).complete;
  const {text: entryText} = questionEntry(kitRoot, {action: started.action, route: 'pending', date: today(), session: sessionOf(env), base: shortRef(repo, defaultOrHead(repo)), summary: collapse(q), concerns: collapse(concerns ?? '') || changeConcerns(repo, name)}, words);
  const nextText = untouched ? entryText : `${existing.replace(/\n*$/, '\n')}\n---\n\n${entryText}`;
  const check = validateDraft(kitRoot, nextText);
  if (!check.complete) throw refuse('incomplete-record', 'retry-safe', check.problems.join('; '), NOTHING_WRITTEN);
  writeFileSync(path, check.text);
  updateStart(dir, cur => ({
    ...(cur ?? started),
    drafts: {...(cur?.drafts ?? {}), 'research.question.md': {path}},
    receipts: {...(cur?.receipts ?? {}), 'research.question.md': {kind: 'question', complete: true}},
  }));
  const pos = parseLedger(check.text).entries.length;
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
