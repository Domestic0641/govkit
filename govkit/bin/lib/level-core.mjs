// Pure rating reason, validation, ratchet, and rewrite helpers. No I/O imports.
import {FACTORS, RATINGS, parsePlan} from './plan.mjs';
import {hv, collapse} from './target-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';

export const LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'}, OWNER_MARK = ' · set by the owner: ';
export const oneLine = (s, flag) => { const v = collapse(s); if (v === '' || /[\r\n]/.test(String(s)) || /[<>]/.test(v)) throw refuse('bad-words', 'retry-safe', `${flag} is one line of plain words, with no "<" or ">".`, NOTHING_WRITTEN); return v; };

export function readForm(words) {
  const bad = why => refuse('bad-form', 'retry-safe', `${why}; give risk|openness|reach <low|middle|high> (one or more).`, NOTHING_WRITTEN);
  const w = words.map(x => String(x).toLowerCase());
  if (!w.length) throw bad('nothing to set');
  const changes = [];
  for (let i = 0; i < w.length; i += 2) {
    if (!FACTORS.includes(w[i])) throw bad(`"${words[i]}" is not risk, openness or reach`);
    if (!RATINGS.includes(w[i + 1])) throw bad(`the rating of ${w[i]} is one of ${RATINGS.join(', ')}, not "${words[i + 1] ?? ''}"`);
    if (changes.some(c => c.factor === w[i])) throw bad(`${w[i]} is given twice`);
    changes.push({factor: w[i], rating: w[i + 1]});
  }
  return {changes};
}

export function ratingReasons(changes, why, owner) {
  const supplied = why === undefined ? [] : [].concat(why);
  if (supplied.length !== changes.length && !(owner !== undefined && supplied.length === 0))
    throw refuse('no-reason', 'retry-safe', 'give one --why for each factor, in the same order as the factors.', NOTHING_WRITTEN);
  const said = owner === undefined ? '' : `set by the owner: ${oneLine(owner, '--owner')}`;
  return Object.fromEntries(changes.map(({factor}, i) => [factor, [supplied.length ? oneLine(supplied[i], '--why') : '', said].filter(Boolean).join(' · ')]));
}

function ratingsRange(lines) {
  const start = lines.findIndex(l => /^##[ \t]+Ratings & models[ \t]*$/i.test(l));
  if (start < 0) return () => false;
  let end = lines.findIndex((l, i) => i > start && /^#{1,2}[ \t]+/.test(l));
  if (end < 0) end = lines.length;
  return i => i > start && i < end;
}

export function ratchetFloorFromHistory(commits = [], ledgerEntries = [], seedFloor = null) {
  const ownerOverrides = (ledgerEntries ?? []).filter(e =>
    hv(e, 'kind') === 'owner-answer' && hv(e, 'action') === 'level' && hv(e, 'route') === 'owner-override' && hv(e, 'authority') && !/^(none|none needed|agent)\b/i.test(hv(e, 'authority').trim())
  ).map(e => ({authority: hv(e, 'authority').trim(), body: e.body ?? ''}));
  const floor = {};
  const applySeed = src => { if (!src) return; for (const f of FACTORS) { const raw = typeof src[f] === 'string' ? src[f] : src[f]?.rating; if (RATINGS.includes(raw) && (!floor[f] || RATINGS.indexOf(raw) > RATINGS.indexOf(floor[f]))) floor[f] = raw; } };
  applySeed(seedFloor);
  for (const c of commits) for (const f of FACTORS) {
    const r = c.ratings?.[f]?.rating; if (!RATINGS.includes(r)) continue;
    if (!floor[f] || RATINGS.indexOf(r) > RATINGS.indexOf(floor[f])) { floor[f] = r; continue; }
    if (RATINGS.indexOf(r) < RATINGS.indexOf(floor[f])) {
      const reason = c.ratings?.[f]?.reason ?? '';
      if (ownerOverrides.some(o => reason.includes(`set by the owner: ${o.authority}`) && o.body.includes(`${f} `) && o.body.includes(r))) floor[f] = r;
    }
  }
  return floor;
}

export function rewriteRatings(text, form, reasonOf) {
  const lines = text.split('\n'), top = ratingsRange(lines), parsed = parsePlan(text).ratings;
  const span = label => { const at = lines.findIndex((l, i) => top(i) && new RegExp(`^${label}:`).test(l)); if (at < 0) return null; let j = at; while (top(j + 1) && /^[ \t]+\S/.test(lines[j + 1])) j++; return [at, j]; };
  for (const {factor, rating} of form.changes) {
    const at = span(LABEL[factor]); if (!at) return null;
    lines.splice(at[0], at[1] - at[0] + 1, `${LABEL[factor]}: ${rating}: ${reasonOf(factor, parsed[factor].reason)}`);
  }
  return lines.join('\n');
}
