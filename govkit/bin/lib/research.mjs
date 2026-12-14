// Committed research entries on the records branch: capability matching, listing and showing by number.
import {readRecord} from './store.mjs';
import {parseLedger} from './records.mjs';
import {RESEARCH_FILE} from './paths.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const hv = (e, k) => (e.header.find(h => h.key === k)?.value ?? '').trim();
const asList = v => v === undefined || v === null ? [] : typeof v === 'string' ? [v] : [...v];
const SEARCH = /[a-z0-9][a-z0-9_-]*/gi;
// Whole-token match: a capability or plan/item name appears in `concerns`, delimited by whitespace or punctuation.
// Hyphens and underscores stay inside a token so a capability name like `notes` does not match `notes-extra`.
export function matchCapabilities(concerns, caps, names = []) {
  const tokens = new Set((collapse(concerns).toLowerCase().match(SEARCH) ?? []));
  if (!tokens.size) return false;
  return [...asList(caps), ...asList(names)].some(c => { const t = collapse(c).toLowerCase(); return t !== '' && tokens.has(t); });
}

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
