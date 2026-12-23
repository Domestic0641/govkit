// Difficulty tiers, worker slots and the rule that picks a role's slot (capabilities/model-selection.md).
// Holds names and the pick rule only: no model or effort is set here (config/model-roles.yaml sets them), and it reads no file,
// so that the plan check and settings reader can both use the list without a cycle. models.mjs reads settings and applies the pick.

export const TIERS = ['low', 'medium', 'high'];
export const TIER_ROLES = ['planner', 'reviewer'];
export const TASK_WORKERS = ['executor', 'strong-executor'];
export const DEFAULT_TASK_WORKER = 'strong-executor';
export const WORKERS = [...TASK_WORKERS];
export const SLOTS = [...TIERS.flatMap(t => TIER_ROLES.map(r => `${t}.${r}`)), ...WORKERS];
export const TASK_SLOTS = [...SLOTS];
// The efforts, weakest to strongest, as the launcher (Paseo) lists them. One list in the kit.
export const EFFORTS = ['minimal', 'low', 'medium', 'high', 'xhigh', 'max'];

export const tierRank = slot => TIERS.indexOf(String(slot ?? '').split('.')[0]);
export const RATINGS = ['low', 'middle', 'high'];
const word = v => String(typeof v === 'object' && v !== null ? v.rating : v ?? '').trim().toLowerCase();
// The ratings as {risk, openness, reach} words, or null when the work has none. A rating that is not low, middle or high reads as high.
export function ratingWords(x) {
  if (!x || x.present === false) return null;
  const given = ['risk', 'openness', 'reach'].filter(f => x[f] !== undefined && x[f] !== null && word(x[f]) !== '');
  if (!given.length) return null;
  return Object.fromEntries(['risk', 'openness', 'reach'].map(f => [f, RATINGS.includes(word(x[f])) ? word(x[f]) : 'high']));
}
const FIXED = {planner: 'low.planner', 'delivery-reviewer': 'low.reviewer', 'plan-reviewer': 'low.reviewer', worker: DEFAULT_TASK_WORKER};
const unrated = 'no ratings yet: the kit\'s default slot for this role';

// Difficulty tier from openness and reach only: max(openness, reach) (`low` when both are `low`, `medium` when the higher is `middle`, `high` when either is `high`).
export function pickTier(ratings) {
  const r = ratingWords(ratings);
  if (!r) return {tier: 'low', why: unrated};
  const tier = r.openness === 'high' || r.reach === 'high' ? 'high' : r.openness === 'middle' || r.reach === 'middle' ? 'medium' : 'low';
  return {tier, why: `the ratings: openness ${r.openness}, reach ${r.reach} (the tier follows these two only)`};
}
// The slot of a role and the reason for it. `ratings`: the work's ratings (or null); `taskProfile`: {name, reason} from a task's `Profile:` line.
// Roles without a slot (the live check) give null.
export function pickSlot(role, {ratings = null, taskProfile = null, unit = null} = {}) {
  if (!(role in FIXED)) return null;
  if (role === 'worker') {
    if (unit === 'research') {
      if (taskProfile?.name === 'strong-executor' && String(taskProfile.reason ?? '').trim()) {
        return {slot: 'strong-executor', why: `the research question's line: ${String(taskProfile.reason).trim()}`};
      }
      return {slot: 'executor', why: 'a research hand-over runs on the executor'};
    }
    if (taskProfile) {
      if (!TASK_SLOTS.includes(taskProfile.name)) throw new Error(`"${taskProfile.name}" is not a slot; the task slots are ${TASK_SLOTS.join(', ')}`);
      return {slot: taskProfile.name, why: `the plan's line on the task${taskProfile.reason ? `: ${taskProfile.reason}` : ''}`};
    }
    return {slot: DEFAULT_TASK_WORKER, why: `a task runs on ${DEFAULT_TASK_WORKER} by default`};
  }
  const k = ratingWords(ratings);
  if (!k) return {slot: FIXED[role], why: unrated};
  const {tier, why} = pickTier(k);
  if (role === 'planner') return {slot: `${tier}.planner`, why};
  if (role === 'plan-reviewer') return {slot: `${tier}.reviewer`, why};
  return {slot: `${tier}.reviewer`, why: `the reviewer's slot (${why.replace(/^the ratings: /, '')})`};
}
