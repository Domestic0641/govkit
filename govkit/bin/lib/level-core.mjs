// Pure rating reason, validation, ratchet, and rewrite helpers. No I/O imports.
import {FACTORS, RATINGS, parsePlan} from './plan.mjs';
import {hv, collapse} from './target-core.mjs';
import {namedFilesIn} from './gates-core.mjs';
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

// Whether the owner set this rating: a `level` entry with their words names factor and rating together, and the reason carries those words.
export function ownerSet(factor, rating, reason, entries = []) {
  return (entries ?? []).some(e => {
    const authority = hv(e, 'authority').trim();
    if (hv(e, 'kind') !== 'owner-answer' || hv(e, 'action') !== 'level' || hv(e, 'route') !== 'owner-override' || !authority || /^(none|none needed|agent)\b/i.test(authority)) return false;
    if (!String(reason ?? '').includes(`set by the owner: ${authority}`)) return false;
    // Only the list of ratings ahead of the owner's words counts, never the words themselves.
    return (e.body ?? '').split('\n').some(l => l.startsWith('- ') && l.includes(OWNER_MARK) && l.slice(2, l.indexOf(' · ')).split(', ').includes(`${factor} ${rating}`));
  });
}

// What is wrong with a reach or a risk below the minimum of the files written, one text for each such rating. `minimums` is the
// project's setting, or null. A missing or unknown rating is checkPlan's to report.
export function ratingProblems({name, ratings = {}, files = [], entries = [], minimums}) {
  return ['reach', 'risk'].flatMap(factor => {
    const {rating, reason = ''} = ratings?.[factor] ?? {};
    if (!RATINGS.includes(rating)) return [];
    // The highest need first: a file named at two levels keeps the higher one.
    const above = (minimums?.[factor] ?? []).filter(m => RATINGS.indexOf(m.minimum) > RATINGS.indexOf(rating)).sort((a, b) => RATINGS.indexOf(b.minimum) - RATINGS.indexOf(a.minimum));
    const needs = above.flatMap(m => namedFilesIn(files, [m.path]).map(file => ({file, minimum: m.minimum})));
    const hit = [...new Set(needs.map(n => n.file))];
    if (!hit.length || ownerSet(factor, rating, reason, entries)) return [];
    const min = needs[0].minimum, more = hit.length > 3 ? ` and ${hit.length - 3} more` : '', one = hit.length === 1;
    return [`${LABEL[factor]} is ${rating}, but ${hit.slice(0, 3).join(', ')}${more} ${one ? 'needs' : 'need'} a higher one: govkit.yaml sets ${one ? 'its minimum' : 'their highest minimum'} at ${min}. Raise it: govkit level ${name} ${factor} ${min} --why "<reason>". Only the owner can keep it lower: govkit level ${name} ${factor} ${rating} --owner "<their words>".`];
  });
}

export function ratchetFloorFromHistory(commits = [], ledgerEntries = [], seedFloor = null) {
  const floor = {};
  const applySeed = src => { if (!src) return; for (const f of FACTORS) { const raw = typeof src[f] === 'string' ? src[f] : src[f]?.rating; if (RATINGS.includes(raw) && (!floor[f] || RATINGS.indexOf(raw) > RATINGS.indexOf(floor[f]))) floor[f] = raw; } };
  applySeed(seedFloor);
  for (const c of commits) for (const f of FACTORS) {
    const r = c.ratings?.[f]?.rating; if (!RATINGS.includes(r)) continue;
    if (!floor[f] || RATINGS.indexOf(r) > RATINGS.indexOf(floor[f])) { floor[f] = r; continue; }
    if (RATINGS.indexOf(r) < RATINGS.indexOf(floor[f])) {
      const reason = c.ratings?.[f]?.reason ?? '';
      if (ownerSet(f, r, reason, ledgerEntries)) floor[f] = r;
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
