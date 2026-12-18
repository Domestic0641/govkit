// Pure rating reason, validation, merge, and hold-text helpers from level.mjs. No I/O imports.
import {FACTORS, RATINGS, parsePlan} from './plan.mjs';
import {isChangeFormat} from './change-artifact.mjs';
import {hv} from './target-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {collapse} from './target-core.mjs';

export const oneLine = (s, flag) => { const v = collapse(s); if (v === '' || /[\r\n]/.test(String(s)) || /[<>]/.test(v)) throw refuse('bad-words', 'retry-safe', `${flag} is one line of plain words, with no "<" or ">".`, NOTHING_WRITTEN); return v; };

// The plan text with its Review line set to `level` and `note` added to the end of its Why (a Why line is made when there is none).
export function rewrite(text, level, note) {
  const lines = text.split('\n'), end = lines.findIndex(l => /^## /.test(l)), top = i => end < 0 || i < end;
  const at = lines.findIndex((l, i) => top(i) && /^(Review|Independent review):/.test(l));
  if (at < 0) return null;
  lines[at] = `Review: ${level}`;
  const w = lines.findIndex((l, i) => top(i) && /^Why:/.test(l));
  if (w < 0) lines.splice(at + 1, 0, `Why: ${note.replace(/^ · /, '')}`);
  else { let j = w; while (top(j + 1) && lines[j + 1].trim()) j++; lines[j] += note; }
  return lines.join('\n');
}

export const LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'}, OWNER_MARK = ' · set by the owner: ';
// The words after `govkit level <plan>`: {simple} or {changes: [{factor, rating}]}. Refuses what is not one of the forms.
export function readForm(words) {
  const form = 'risk|openness|reach <low|middle|high> (one or more), or simple (with --owner)', bad = why => refuse('bad-form', 'retry-safe', `${why}; give ${form}.`, NOTHING_WRITTEN);
  const w = words.map(x => String(x).toLowerCase());
  if (w.length === 0) throw bad('nothing to set');
  if (w.includes('simple')) { if (w.length > 1) throw bad('simple stands alone: the ratings are left as they were rated'); return {simple: true}; }
  const changes = [];
  for (let i = 0; i < w.length; i += 2) {
    if (!FACTORS.includes(w[i])) throw bad(`"${words[i]}" is not risk, openness or reach`);
    if (!RATINGS.includes(w[i + 1])) throw bad(`the rating of ${w[i]} is one of ${RATINGS.join(', ')}, not "${words[i + 1] ?? ''}"`);
    if (changes.some(c => c.factor === w[i])) throw bad(`${w[i]} is given twice`);
    changes.push({factor: w[i], rating: w[i + 1]});
  }
  return {changes};
}
// A multi-factor rating never copies a single agent reason to every factor.
export function ratingReasons(changes, why, owner) {
  const supplied = why === undefined ? [] : [].concat(why);
  if (supplied.length !== changes.length && !(owner !== undefined && supplied.length === 0))
    throw refuse('no-reason', 'retry-safe', 'give one --why for each factor, in the same order as the factors.', NOTHING_WRITTEN);
  const said = owner === undefined ? '' : `set by the owner: ${oneLine(owner, '--owner')}`;
  return Object.fromEntries(changes.map(({factor}, i) => [factor,
    [supplied.length ? oneLine(supplied[i], '--why') : '', said].filter(Boolean).join(' · ')]));
}

// Line-index predicate covering the rating block: inside `## Ratings & models` for change.md, or above the first `## ` for legacy format.
export function ratingsRange(lines, text) {
  if (isChangeFormat(text)) {
    const start = lines.findIndex(l => /^##[ \t]+Ratings & models[ \t]*$/i.test(l));
    if (start < 0) return () => false;
    let end = lines.findIndex((l, i) => i > start && /^#{1,2}[ \t]+/.test(l));
    if (end < 0) end = lines.length;
    return i => i > start && i < end;
  }
  const end = lines.findIndex(l => /^## /.test(l));
  return i => end < 0 || i < end;
}

// Extract persisted Phase 1 seed ratings from plan-ledger header (`phase1-ratings: ...`) or `route: phase1-seed` entries.
export function phaseOneSeedFromLedger(ledgerEntries = [], ledgerText = '') {
  const seed = {};
  const hdr = /^phase1-ratings:\s*(.+)$/m.exec(String(ledgerText ?? ''));
  if (hdr) {
    for (const f of FACTORS) {
      const m = new RegExp(`\\b${f}=(low|middle|high)\\b`, 'i').exec(hdr[1]);
      if (m) seed[f] = m[1].toLowerCase();
    }
  }
  for (const e of ledgerEntries ?? []) {
    if (hv(e, 'kind') !== 'owner-answer' || hv(e, 'action') !== 'level' || hv(e, 'route') !== 'phase1-seed') continue;
    for (const f of FACTORS) {
      const m = new RegExp(`^- ${f}:\\s*(low|middle|high)\\b`, 'mi').exec(e.body ?? '');
      if (m) seed[f] = m[1].toLowerCase();
    }
  }
  return seed;
}

// Compute the monotonic post-Gate-0 ratchet floor for each factor from branch commits and ledger entries (never trusting trailers alone).
export function ratchetFloorFromHistory(commits = [], ledgerEntries = [], seedFloor = null) {
  const ownerOverrides = (ledgerEntries ?? []).filter(e =>
    hv(e, 'kind') === 'owner-answer' && hv(e, 'action') === 'level' && hv(e, 'route') === 'owner-override'
    && hv(e, 'authority') && !/^(none|none needed|agent)\b/i.test(hv(e, 'authority').trim())
  ).map(e => ({authority: hv(e, 'authority').trim(), body: e.body ?? ''}));
  const floor = {};
  const applySeed = src => {
    if (!src) return;
    for (const f of FACTORS) {
      const raw = typeof src[f] === 'string' ? src[f] : src[f]?.rating;
      if (RATINGS.includes(raw) && (!floor[f] || RATINGS.indexOf(raw) > RATINGS.indexOf(floor[f]))) floor[f] = raw;
    }
  };
  applySeed(phaseOneSeedFromLedger(ledgerEntries));
  applySeed(seedFloor);
  for (const c of commits) {
    for (const f of FACTORS) {
      const r = c.ratings?.[f]?.rating;
      if (!RATINGS.includes(r)) continue;
      if (!floor[f] || RATINGS.indexOf(r) > RATINGS.indexOf(floor[f])) { floor[f] = r; continue; }
      if (RATINGS.indexOf(r) < RATINGS.indexOf(floor[f])) {
        const reason = c.ratings?.[f]?.reason ?? '';
        const authorized = ownerOverrides.some(o => reason.includes(`set by the owner: ${o.authority}`) && o.body.includes(`${f} `) && o.body.includes(r));
        if (authorized) floor[f] = r;
      }
    }
  }
  return floor;
}

// The plan text with the rating lines of `changes` set (each rewritten as one line; `reasonOf(factor, old)` gives its reason) or, for `simple`, a Path line after the last of them.
export function rewriteRatings(text, form, reasonOf, words) {
  const lines = text.split('\n'), top = ratingsRange(lines, text), parsed = parsePlan(text).ratings;
  const span = label => { const at = lines.findIndex((l, i) => top(i) && new RegExp(`^${label}:`).test(l)); if (at < 0) return null; let j = at; while (top(j + 1) && /^[ \t]+\S/.test(lines[j + 1])) j++; return [at, j]; };
  if (form.simple) {
    const old = span('Path'), line = `Path: simple: ${words}`;
    if (old) lines.splice(old[0], old[1] - old[0] + 1, line);
    else { const last = Math.max(...FACTORS.map(f => span(LABEL[f])?.[1] ?? -1)); if (last < 0) return null; lines.splice(last + 1, 0, line); }
    return lines.join('\n');
  }
  for (const {factor, rating} of form.changes) {
    const at = span(LABEL[factor]); if (!at) return null;
    lines.splice(at[0], at[1] - at[0] + 1, `${LABEL[factor]}: ${rating}: ${reasonOf(factor, parsed[factor].reason)}`);
  }
  return lines.join('\n');
}

export const MARK_OFF = 'The mark of work done in place is taken off: the work now goes to a planner, who writes its tasks.';
export const withoutMark = o => { const x = {...(o ?? {})}; delete x.inPlace; return x; };
// The plan text without its Path line (and the indented lines that run on from it).
export function dropPathLine(text) {
  const lines = text.split('\n'), top = ratingsRange(lines, text), at = lines.findIndex((l, i) => top(i) && /^Path:/.test(l));
  if (at < 0) return text;
  let j = at; while (j + 1 < lines.length && top(j + 1) && /^[ \t]+\S/.test(lines[j + 1])) j++;
  lines.splice(at, j - at + 1);
  return lines.join('\n');
}

// What the next command says of held work, in its own shape.
export const heldLine = (t, held) => `${t.label} is held by the owner (\"${held.words}\"): nothing is built until they say to go ahead; then run: govkit hold ${t.name} go --owner "<their words>".`;
// The hold of a change from the message of its newest hold commit: {state: 'held' | 'go', words} or null.
export function holdFromText(out) {
  const m = /^Govkit-Hold: (held|go)(?:: (.*))?$/m.exec(out ?? '');
  return m ? {state: m[1], words: (m[2] ?? '').trim()} : null;
}
