// The six profiles and the one rule that picks a role's profile (capabilities/model-selection.md; docs/hand-over.md, "Models").
// This file holds names and the rule only: no model or effort is set here (the kit's config/model-roles.yaml sets them), and it reads no file,
// so that the plan check and the settings reader can both use the list without a cycle. models.mjs reads the settings and applies the pick.

// Weakest to strongest. Each is a model and an effort in the settings; the order is the kit's.
export const PROFILES = ['cheap-executor', 'executor', 'normal-planner', 'strong-planner', 'normal-architect', 'strong-architect'];
// The profiles a task or research runs on; none of them takes in requests.
export const EXECUTORS = ['cheap-executor', 'executor'];
// The efforts, weakest to strongest, as the launcher (Paseo) lists them. One list in the kit.
export const EFFORTS = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max'];

export const profileRank = name => PROFILES.indexOf(name);
const RATINGS = ['low', 'middle', 'high'];
const word = v => String(typeof v === 'object' && v !== null ? v.rating : v ?? '').trim().toLowerCase();
// The ratings as {risk, openness, reach} words, or null when the work has none. A rating that is not low, middle or high reads as high (as `follows` reads it).
export function ratingWords(x) {
  if (!x || x.present === false) return null;
  const given = ['risk', 'openness', 'reach'].filter(f => x[f] !== undefined && x[f] !== null && word(x[f]) !== '');
  if (!given.length) return null;
  return Object.fromEntries(['risk', 'openness', 'reach'].map(f => [f, RATINGS.includes(word(x[f])) ? word(x[f]) : 'high']));
}
const FIXED = {planner: 'strong-planner', 'delivery-reviewer': 'strong-planner', 'plan-reviewer': 'strong-architect', worker: 'executor'};
const unrated = 'no ratings yet: the kit\'s fixed profile for this role';

// The planner's profile from openness and reach only: the normal planner when both are low or one is middle and the other low, the strong
// architect when both are high, the strong planner otherwise.
export function plannerProfile(ratings) {
  const r = ratingWords(ratings);
  if (!r) return {profile: FIXED.planner, why: unrated};
  const lows = [r.openness, r.reach].filter(x => x === 'low').length, mids = [r.openness, r.reach].filter(x => x === 'middle').length;
  const profile = lows === 2 || (lows === 1 && mids === 1) ? 'normal-planner' : r.openness === 'high' && r.reach === 'high' ? 'strong-architect' : 'strong-planner';
  return {profile, why: `the ratings: openness ${r.openness}, reach ${r.reach} (the planner follows these two only)`};
}
// The profile of a role and the reason for it. `ratings`: the work's ratings (or null: a plan from before them, or research before the first look);
// `taskProfile`: {name, reason} from a task's `Profile:` line. Roles without a profile (the live check) give null.
export function pickProfile(role, {ratings = null, taskProfile = null} = {}) {
  if (!(role in FIXED)) return null;
  if (role === 'worker') {
    if (taskProfile) {
      if (!PROFILES.includes(taskProfile.name)) throw new Error(`"${taskProfile.name}" is not a profile; the profiles are ${PROFILES.join(', ')}`);
      return {profile: taskProfile.name, why: `the plan's line on the task${taskProfile.reason ? `: ${taskProfile.reason}` : ''}`};
    }
    return {profile: 'executor', why: 'a task or research runs on the executor'};
  }
  const k = ratingWords(ratings);
  if (!k) return {profile: FIXED[role], why: unrated};
  const planner = plannerProfile(k);
  if (role === 'planner') return planner;
  if (role === 'plan-reviewer') return planner.profile === 'normal-planner'
    ? {profile: 'strong-planner', why: `the plan is a normal planner's (${planner.why.replace(/^the ratings: /, '')}); no plan review runs at low effort`}
    : {profile: 'strong-architect', why: `the plan is above a normal planner's (${planner.why.replace(/^the ratings: /, '')})`};
  return planner.profile === 'normal-planner'
    ? {profile: 'strong-planner', why: 'the planner\'s profile, and at least the strong planner: a review at low effort misses too much'}
    : {profile: planner.profile, why: `the planner's profile (${planner.why.replace(/^the ratings: /, '')})`};
}
// Whether `name` is a profile a project may take in requests on.
export const canTakeIn = name => PROFILES.includes(name) && !EXECUTORS.includes(name);
