// `govkit level <plan> risk|openness|reach <low|middle|high> [… more] | simple  [--owner "<words>" | --why "<reason>"]`: for a plan with ratings, sets one or several of its
// ratings, or (with the owner's words) writes the owner's word for the simple path as a Path line and leaves the ratings as they are. Before the change is open it writes the
// plan draft, which the planner may set to any rating (a rating set so is firm: the first-guess mark goes). Once it is open an agent's lower is refused, a raise is committed on
// its own with its reason, and the owner's words set any rating, recorded on its line; the approval of the Meaning stands (the rating lines are not part of it). The commit's
// trailer `Govkit-Level` names what was set and the words; the routes look for the owner's words there (checkRatingsHeld, action.mjs).
// `govkit level <plan> in-place "<the look or command that will show the edit right>"` | `govkit level <plan> in-place off`: marks simple work as done in place by this
// session, or takes the mark off. The mark is kept in the start record of the drafts folder. It is refused unless all three ratings are low, and when an item drafted or
// wanted for the work adds, changes or removes a requirement. Taking it off is refused while the change's folder holds an edit. A raise of any rating takes it off.
// `govkit level <plan> <check|review|challenge> [--owner "<words>" | --why "<reason>"]`: for a plan with a Review line, sets the level of the plan review on that line.
// The owner may change it with one word, up or down, at any stop. An agent may only raise it, and says why. The change is made in the plan's file in the
// worktree and is committed by the next route; it is not a change of the Meaning, so the owner's approval of it stands. It is recorded in the plan's own
// Why line (" · set by the owner: <words>" or " · raised: <reason>") and in the commit's trailer `Govkit-Level` which names the new level and the words.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {LEVELS, RATINGS, FACTORS, parsePlan, parseItem, withoutLevel, phaseOneRatingsLine, phaseOneRatingsOf, inPlaceEligible, researchLine, follows} from './plan.mjs';
import {itemsHoldText, kitTextOf, standardsFor, readItem} from './inputs.mjs';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {seedDuePlanSections, parseLedger} from './records.mjs';
import {findingsOf, readLedger, draftFindings} from './finding.mjs';
import {planFile, planLedger, itemFile, NAME, CHANGE_PREFIX} from './paths.mjs';
import {git, readAt} from './git-store.mjs';
import {readRecord} from './store.mjs';
import {sessionOf} from './inputs.mjs';
import {standingText} from './models.mjs';
import {standing} from './models.mjs';
import {canStartPlanner, startPlanner, plannerNotStarted} from './hand.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, collapse, draftDir, readStart, updateStart, hasBranch, changeFolder, hv} from './target.mjs';

const oneLine = (s, flag) => { const v = collapse(s); if (v === '' || /[\r\n]/.test(String(s)) || /[<>]/.test(v)) throw refuse('bad-words', 'retry-safe', `${flag} is one line of plain words, with no "<" or ">".`, NOTHING_WRITTEN); return v; };

// The plan text with its Review line set to `level` and `note` added to the end of its Why (a Why line is made when there is none).
function rewrite(text, level, note) {
  const lines = text.split('\n'), end = lines.findIndex(l => /^## /.test(l)), top = i => end < 0 || i < end;
  const at = lines.findIndex((l, i) => top(i) && /^(Review|Independent review):/.test(l));
  if (at < 0) return null;
  lines[at] = `Review: ${level}`;
  const w = lines.findIndex((l, i) => top(i) && /^Why:/.test(l));
  if (w < 0) lines.splice(at + 1, 0, `Why: ${note.replace(/^ · /, '')}`);
  else { let j = w; while (top(j + 1) && lines[j + 1].trim()) j++; lines[j] += note; }
  return lines.join('\n');
}

const LABEL = {risk: 'Risk', openness: 'Openness', reach: 'Reach'}, OWNER_MARK = ' · set by the owner: ';
// The words after `govkit level <plan>`: {simple} or {changes: [{factor, rating}]}. Refuses what is not one of the forms.
function readForm(words) {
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

// The plan text with the rating lines of `changes` set (each rewritten as one line; `reasonOf(factor, old)` gives its reason) or, for `simple`, a Path line after the last of them.
function rewriteRatings(text, form, reasonOf, words) {
  const lines = text.split('\n'), end = lines.findIndex(l => /^## /.test(l)), top = i => end < 0 || i < end, parsed = parsePlan(text).ratings;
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
// The profile the work calls for, the session's, and what follows; a session that cannot be placed is told and not stopped.
const standingTextSafe = (ctx, plan, ratings) => { try { return standingText(ctx, plan, ratings); } catch (e) { return `The profile the work calls for could not be worked out: ${String(e.message).split('\n')[0]}.`; } };
// At the first look of work that goes to a planner at the yes (beyond simple, or simple work not done in place), on a host that can start one: the profile the planner will start on, and nothing put to this session (the planner is started at the yes, on that profile).
const plannerStartsLine = (ctx, ratings) => { try { const st = standing(ctx, ratings), m = st.calledModel; return `The planner starts on the ${st.called} (${m.model} · ${m.thinking}): ${st.calledWhy}. This session is not stopped for it, and nothing is put to the owner from it.`; } catch (e) { return `The profile the planner will start on could not be worked out: ${String(e.message).split('\n')[0]}.`; } };
// A plan with ratings: the plan draft before the change is open, the plan of the change after.
function setRatings(ctx, t, stage, {words, owner, why}) {
  const {repo} = ctx, rel = planFile(t.name), file = stage === 'open' ? join(repo, rel) : join(draftDir(repo, t, stage), 'plan.md');
  const form = readForm(words);
  let text; try { text = readFileSync(file, 'utf8'); } catch { throw refuse('no-plan-draft', 'retry-safe', `the plan of ${t.label} has no draft to set a rating in: govkit draft ${t.name} plan --items <id>.`, NOTHING_WRITTEN); }
  if (stage === 'open') {
    const head = readAt(repo, 'HEAD', rel);
    if (head === null || withoutLevel(head) !== withoutLevel(text)) throw refuse('plan-changed', 'stop', `the plan of ${t.label} has changes that are not committed; a rating is changed on the committed plan. Take the route that commits them first.`, NOTHING_WRITTEN);
  }
  const k = parsePlan(text).ratings;
  if (owner === undefined && why === undefined) throw refuse('no-reason', 'retry-safe', 'give --owner "<their words>" for the owner\'s change, or --why "<reason>" as the agent.', NOTHING_WRITTEN);
  const ownerWords = owner === undefined ? undefined : oneLine(owner, '--owner');
  if (form.simple) {
    if (ownerWords === undefined) throw refuse('simple-needs-owner', 'stop', 'only the owner says that work takes the simple path; ask them, and give their words with --owner.', NOTHING_WRITTEN);
    if (k.path.simple && k.path.words === ownerWords) return {output: `${t.label} already takes the simple path on those words.\n`};
    const out = rewriteRatings(text, form, null, ownerWords);
    if (out === null) throw refuse('no-rating-line', 'stop', `the plan of ${t.label} has no rating lines to put the Path line after.`, NOTHING_WRITTEN);
    return finish(ctx, t, stage, file, rel, out, {before: text, head: 'simple', note: `${OWNER_MARK}${ownerWords}`, said: `Path of ${t.label}: simple, on the owner's words; the ratings are as they were.`});
  }
  const reasons = ratingReasons(form.changes, why, owner);
  const now = f => RATINGS.indexOf(k[f].rating), todo = form.changes.filter(c => stage !== 'open' ? (k[c.factor].rating !== c.rating || k[c.factor].guess) : k[c.factor].rating !== c.rating);
  for (const c of form.changes) if (!k[c.factor].line) throw refuse('no-rating-line', 'stop', `the plan of ${t.label} has no ${LABEL[c.factor]} line to change.`, NOTHING_WRITTEN);
  if (stage === 'open' && ownerWords === undefined)
    for (const c of todo) if (RATINGS.indexOf(c.rating) < now(c.factor)) throw refuse('lower-needs-owner', 'stop', `${c.factor} is rated ${k[c.factor].rating}; only the owner may lower it to ${c.rating}. Ask them, and give their words with --owner.`, NOTHING_WRITTEN);
  if (!todo.length) return {output: `${form.changes.map(c => `${c.factor} is already ${c.rating}`).join('; ')} for ${t.label}.\n`};
  const reasonOf = (f, old) => stage !== 'open' ? reasons[f]
    : [old, ownerWords !== undefined ? reasons[f] : `raised: ${reasons[f]}`].filter(Boolean).join(' · ');
  const out = rewriteRatings(text, {changes: todo}, reasonOf);
  if (out === null) throw refuse('no-rating-line', 'stop', `the plan of ${t.label} has no rating line to change.`, NOTHING_WRITTEN);
  const moves = todo.map(c => `${c.factor} ${k[c.factor].rating || 'none'} → ${c.rating}`).join(', ');
  // After the yes, what a raise calls for is said at once: a raise off the simple path makes the plan review next and the owner is told; a raise of openness after a passed plan review makes a re-check due.
  const after = [];
  if (stage === 'open') {
    if (follows(parsePlan(text)).way === 'review-first' && follows(parsePlan(out)).way === 'ask-first' && !hasPlanApproval(repo, t))
      after.push('The plan is now ask-first: it must be put to the owner before its review, and nothing is built until they approve it.');
    if (follows(parsePlan(text)).path === 'simple' && follows(parsePlan(out)).path !== 'simple')
      after.push('This takes the work off the simple path: the plan review is next, by a fresh reviewer, and the reviewed plan is put to the owner before more is built. Tell the owner now; they accept at the end.');
    if (todo.some(c => c.factor === 'openness' && RATINGS.indexOf(c.rating) > Math.max(RATINGS.indexOf(k.openness.rating), 0) && c.rating !== 'low') && reviewPassed(ctx.repo, t))
      after.push('A re-check of the plan is due: review it again, answering whether the research is enough and whether a better way exists, and cite a research entry; execute is refused until it is recorded.');
  }
  const raisedAny = todo.some(c => RATINGS.indexOf(c.rating) > now(c.factor)), dir = draftDir(repo, t, stage);
  let written = out;
  if (raisedAny && (parsePlan(out).ratings.path.inPlace || readStart(dir)?.inPlace)) {
    written = dropPathLine(out);
    if (readStart(dir)?.inPlace) updateStart(dir, cur => withoutMark(cur));
    after.unshift(MARK_OFF);
  }
  after.push(standingTextSafe(ctx, t.name, parsePlan(written).ratings));
  return finish(ctx, t, stage, file, rel, written, {before: text, head: todo.map(c => `${c.factor} ${c.rating}`).join(', '), note: ownerWords !== undefined ? `${OWNER_MARK}${ownerWords}` : ` · raised: ${todo.map(c => `${c.factor}: ${reasons[c.factor]}`).join('; ')}`, said: `Ratings of ${t.label}: ${moves}.`, after});
}
// Writes the plan text; before the change is open that is the draft (nothing is committed), after it a commit of its own with the `Govkit-Level` trailer.
// Whether the plan's ledger on the branch holds an approval entry.
const hasPlanApproval = (repo, t) => { try { return parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries.some(e => hv(e, 'kind') === 'approval'); } catch { return false; } };
// Whether a plan review has passed on the change's branch.
const reviewPassed = (repo, t) => !!(git(repo, ['log', '-1', '--format=%H', '--all-match', '--grep=^Govkit-Action: plan-review$', '--grep=^Govkit-Route: passed$', `--grep=^Govkit-Target: ${t.label}$`, 'HEAD'], {soft: true}) ?? '').trim();
function finish(ctx, t, stage, file, rel, out, {before, head, note, said, after = []}) {
  const {repo} = ctx;
  const dir = draftDir(repo, t, stage), started = readStart(dir), plan = parsePlan(out);
  const options = {requirementText: itemsHoldText(repo, plan), kitText: kitTextOf(repo)};
  const next = follows({...plan, ...options}), {way} = next;
  const switched = follows({...parsePlan(before), ...options}).way !== way;
  if (stage !== 'intent' && switched) {
    if (stage !== 'open') out = seedDuePlanSections(ctx.kitRoot, out, next.holds);
    if (started?.check || (way !== 'review-first' && started?.reviewFirst))
      updateStart(dir, cur => { const next = {...cur}; delete next.check; if (way !== 'review-first') delete next.reviewFirst; return next; });
    const passed = way === 'review-first' && reviewPassed(repo, t);
    const hasOpenFindings = [...findingsOf(readLedger(repo, t.name)), ...draftFindings(dir)].some(f => f.status === 'open');
    after.push(renderCard(load(ctx.kitRoot), 'planning', ctx.kitRoot, {planning: {phase: 2, way, reviewPassed: passed, hasOpenFindings}, standards: standardsFor(out)}));
  }
  writeFileSync(file, out);
  if (stage !== 'open') return {output: `${said} Written in the plan draft; check it again before the owner is asked.\n${after.map(l => l + '\n').join('')}`};
  const message = `level: ${head} (${t.label})\n\nGovkit-Level: ${head}${note}\nGovkit-Session: ${sessionOf(ctx.env)}\n`;
  git(repo, ['add', '--', rel]);
  git(repo, ['commit', '-q', '-F', '-', '--', rel], {input: message});
  return {output: `${said} Committed on its own; the Meaning's approval is not touched.\n${after.map(l => l + '\n').join('')}`};
}

// Phase 1 ratings go in the start record until a plan draft exists.
function setPhaseOneRatings(ctx, t, stage, {words, owner, why}) {
  const {repo} = ctx, dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label) throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  const form = readForm(words);
  if (form.simple) throw refuse('bad-form', 'retry-safe', 'Phase 1 rates risk, openness and reach.', NOTHING_WRITTEN);
  const reasons = ratingReasons(form.changes, why, owner);
  const look = {...phaseOneRatingsOf(started), ...Object.fromEntries(form.changes.map(c => [c.factor, {rating: c.rating, reason: reasons[c.factor]}]))};
  const complete = FACTORS.every(f => look[f]?.rating), allLow = FACTORS.every(f => look[f]?.rating === 'low');
  const unmark = Boolean(started.inPlace) && !allLow;
  updateStart(dir, cur => {
    const next = {...(cur ?? started), phaseOneRatings: look};
    if (unmark) delete next.inPlace;
    delete next.check;
    return next;
  });
  const profile = complete ? stage === 'intent' ? plannerStartsLine(ctx, look) : standingTextSafe(ctx, t.name, look) : '';
  return {output: [phaseOneRatingsLine(look), ...(complete ? [researchLine(look), profile] : []),
    ...(unmark ? [MARK_OFF, ...plannerAfterMark(ctx, t, stage)] : [])].join('\n') + '\n'};
}

// ---- the mark of work done in place
// When the mark comes off work whose place the owner's yes made with no planner (the meaning stage, its yes to what is wanted recorded), the work goes on as
// simple work, or beyond it after a raise: its planner is started in the change's folder now, as at a yes to work that is not done in place.
function plannerAfterMark(ctx, t, stage) {
  const {repo} = ctx, started = readStart(draftDir(repo, t, stage));
  if (stage !== 'meaning' || !hasBranch(repo, t.name) || !started?.itemYes?.words || started.inPlace) return [];
  const look = phaseOneRatingsOf(started), wt = changeFolder(repo, t.name), items = started.items ?? [];
  const simple = !!look && follows({risk: look.risk?.rating, openness: look.openness?.rating, reach: look.reach?.rating}).path === 'simple';
  let p; try { p = startPlanner(ctx, {t, wt, items, firstLook: look, owner: started.itemYes.words, simple}); } catch (e) { p = {ok: false, state: 'failed', why: String(e?.message ?? e).split('\n')[0]}; }
  if (p.ok) return [...p.lines, `This session writes nothing more for ${t.name}: its planner owns it from here.`];
  if (p.state === 'cannot') return [`planner: not started (${p.why}); this session carries on as the planner of ${simple ? 'simple work' : 'the work'}: cd ${wt}, then govkit start planning ${t.name}`];
  return plannerNotStarted(t, wt, items, p);
}
const MARK_OFF = 'The mark of work done in place is taken off: the work now goes to a planner, who writes its tasks.';
const withoutMark = o => { const x = {...(o ?? {})}; delete x.inPlace; return x; };
// The plan text without its Path line (and the indented lines that run on from it).
function dropPathLine(text) {
  const lines = text.split('\n'), end = lines.findIndex(l => /^## /.test(l)), at = lines.findIndex((l, i) => (end < 0 || i < end) && /^Path:/.test(l));
  if (at < 0) return text;
  let j = at; while (j + 1 < lines.length && (end < 0 || j + 1 < end) && /^[ \t]+\S/.test(lines[j + 1])) j++;
  lines.splice(at, j - at + 1);
  return lines.join('\n');
}
// Item drafts override committed items for the pre-ask check.
const draftedItems = dir => { let names = []; try { names = readdirSync(dir); } catch { /* none */ }
  return new Map(names.filter(n => /^item\.[^.]+\.md$/.test(n)).map(n => [n.slice(5, -3), parseItem(readFileSync(join(dir, n), 'utf8'))])); };

// What the change's folder holds that is not the kit's own drafts: the paths of its uncommitted edits.
const editsIn = folder => (git(folder, ['status', '--porcelain', '--untracked-files=all'], {soft: true}) ?? '').split('\n').filter(Boolean).map(l => l.slice(3)).filter(p => !/^"?\.govkit\//.test(p));
function markInPlace(ctx, t, stage, {words, owner, why, items}) {
  const {repo} = ctx, form = 'in-place "<the look or command that will show the edit right>", or in-place off';
  if (owner !== undefined || why !== undefined) throw refuse('bad-form', 'retry-safe', `the mark takes no --owner or --why; give ${form}.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage), started = readStart(dir);
  if (words.length === 1 && String(words[0]).toLowerCase() === 'off') {
    if (!started?.inPlace) return {output: `${t.label} is not marked as done in place; nothing was written.\n`};
    if (hasBranch(repo, t.name)) {
      const folder = changeFolder(repo, t.name), edits = editsIn(folder);
      if (edits.length) throw refuse('edit-in-folder', 'stop', `the folder of ${t.label} (${folder}) holds an edit (${edits.join(', ')}); put the edit back first (git restore, and remove a new file), so the folder is as it was cut, then take the mark off.`, NOTHING_WRITTEN);
    }
    updateStart(dir, cur => withoutMark(cur ?? started));
    return {output: [MARK_OFF.replace('taken off', `taken off ${t.label}`), ...plannerAfterMark(ctx, t, stage)].map(l => `${l}\n`).join('')};
  }
  const check = collapse(words.join(' '));
  if (!check || /[\r\n]/.test(words.join(' ')) || /[<>]/.test(check)) throw refuse('bad-form', 'retry-safe', `the mark names the look or command that will show the edit right, in one line of plain words with no "<" or ">"; give ${form}.`, NOTHING_WRITTEN);
  if (!started || started.action !== 'planning' || started.target !== t.label) throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  let draft = null; try { draft = readFileSync(join(dir, 'plan.md'), 'utf8'); } catch { /* none */ }
  const plan = draft === null ? null : parsePlan(draft), look = phaseOneRatingsOf(started);
  const rated = plan?.ratings?.present ? Object.fromEntries(FACTORS.map(f => [f, plan.ratings[f].rating])) : look ? Object.fromEntries(FACTORS.map(f => [f, look[f]?.rating])) : null;
  if (!rated) throw refuse('no-phase-one-ratings', 'retry-safe', `${t.label} has no ratings yet; rate risk, openness and reach with one --why per factor before marking the work in place.`, NOTHING_WRITTEN);
  if (!FACTORS.every(f => rated[f] === 'low')) throw refuse('in-place-not-low', 'stop', `work is done in place only when all three ratings are low, and ${t.label} is rated ${FACTORS.map(f => `${f} ${rated[f] ?? '?'}`).join(', ')}; it goes to a planner.`, NOTHING_WRITTEN);
  const drafted = draftedItems(dir);
  const wanted = items === undefined ? (started.items?.length ? started.items : plan?.items?.length ? plan.items : [...drafted.keys()]) : items.split(',').map(id => id.trim());
  const selected = wanted.map(id => drafted.get(id) ?? (NAME.test(id) ? readItem(readRecord(repo, itemFile(id)))?.parsed : null));
  if (selected.some(item => !item)) throw refuse('unknown-starting-item', 'retry-safe', 'Each starting item must be drafted or already wanted.', NOTHING_WRITTEN);
  if (selected.length && !inPlaceEligible(rated, selected))
    throw refuse('in-place-requirement', 'stop', 'Select the items starting now with --items; none may add, change or remove a requirement.', NOTHING_WRITTEN);
  if (started.inPlace?.check === check) return {output: `${t.label} is already marked as done in place, shown right by: ${check}.\n`};
  updateStart(dir, cur => ({...(cur ?? started), inPlace: {check}}));
  // The session makes the edit itself, with no planner: it is held to the planner's profile the ratings call for.
  return {output: `${t.label} is marked as done in place by this session, shown right by: ${check}. Put a command first in backticks for the kit to run, or perform the recorded manual look before closing. A raise of any rating takes the mark off; so does: govkit level ${t.name} in-place off\n${canStartPlanner(ctx.launcher) ? `No planner is started for it, so this session is held to the planner's profile: ${standingTextSafe(ctx, t.name, plan?.ratings?.present ? plan.ratings : look)}\n` : ''}`};
}

// `words`: what follows the plan's name (`level` alone, for a plan with a Review line, is the one word).
export function level(ctx, {name, level: want, words, owner, why, items}) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t), given = words ?? (want === undefined ? [] : [want]);
  if (String(given[0] ?? '').toLowerCase() === 'in-place') return markInPlace(ctx, t, stage, {words: given.slice(1), owner, why, items});
  if (stage !== 'open') {   // intent or meaning: the plan draft, else the first look, in the drafts folder of that stage
    let draft = null; try { draft = readFileSync(join(draftDir(repo, t, stage), 'plan.md'), 'utf8'); } catch { /* absent */ }
    if (draft !== null && parsePlan(draft).ratings.present) { checkout(repo, t, NOTHING_WRITTEN, stage); return setRatings(ctx, t, stage, {words: given, owner, why}); }
    if (draft === null) { checkout(repo, t, NOTHING_WRITTEN, stage); return setPhaseOneRatings(ctx, t, stage, {words: given, owner, why}); }
  } else {
    const text = (() => { try { return readFileSync(join(repo, planFile(t.name)), 'utf8'); } catch { return ''; } })();
    if (parsePlan(text).ratings.present) { checkout(repo, t, NOTHING_WRITTEN, 'open'); return setRatings(ctx, t, 'open', {words: given, owner, why}); }
  }
  want = given[0];
  if (stage !== 'open') throw refuse('not-open', 'stop', `the level is on the plan of an open change, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet` : `there is no branch for ${t.label}`}; before it is open, the planner writes the Review line in the plan draft.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  if (!LEVELS.includes(want)) throw refuse('bad-level', 'retry-safe', `the level is one of ${LEVELS.join(', ')}, not "${want ?? ''}".`, NOTHING_WRITTEN);
  const rel = planFile(t.name), file = join(repo, rel), text = readFileSync(file, 'utf8'), head = readAt(repo, 'HEAD', rel);
  if (head === null || withoutLevel(head) !== withoutLevel(text)) throw refuse('plan-changed', 'stop', `the plan of ${t.label} has changes that are not committed; the level is changed on the committed plan. Take the route that commits them first.`, NOTHING_WRITTEN);
  const now = parsePlan(text).review.level || 'review';
  if (owner === undefined && why === undefined) throw refuse('no-reason', 'retry-safe', 'give --owner "<their words>" for the owner\'s change, or --why "<reason>" to raise the level as the agent.', NOTHING_WRITTEN);
  if (now === want) return {output: `The level of ${t.label} is already ${want}.\n`};
  const lower = LEVELS.indexOf(want) < LEVELS.indexOf(now);
  if (owner === undefined && lower) throw refuse('lower-needs-owner', 'stop', `the level is ${now}; only the owner may lower it to ${want}. Ask them, and give their words with --owner.`, NOTHING_WRITTEN);
  const note = owner !== undefined ? ` · set by the owner: ${oneLine(owner, '--owner')}` : ` · raised: ${oneLine([].concat(why).join('; '), '--why')}`;
  const out = rewrite(text, want, note);
  if (out === null) throw refuse('no-review-line', 'stop', `the plan of ${t.label} has no Review line to change.`, NOTHING_WRITTEN);
  writeFileSync(file, out);
  const message = `level: ${want} (${t.label})\n\nGovkit-Level: ${want}${note}\nGovkit-Session: ${sessionOf(ctx.env)}\n`;
  git(repo, ['add', '--', rel]);
  git(repo, ['commit', '-q', '-F', '-', '--', rel], {input: message});
  return {output: `Level of ${t.label}: ${now} → ${want}. Committed on its own; the Meaning's approval is not touched.\n`};
}

// ---- `govkit hold <plan> [go] --owner "<their words>"`: the owner holds approved work, or lets it go ahead. Each is a commit on the open change's branch that holds
// only the trailer `Govkit-Hold: held: <words>` or `Govkit-Hold: go: <words>`; it changes no file and is no route. `nextOf` reads the newest one (action.mjs).
// The hold of a change: {state: 'held' | 'go', words} from the newest commit on its branch with a hold trailer; null when it has none.
export function holdOf(repo, t) {
  if (!hasBranch(repo, t.name)) return null;
  const out = git(repo, ['log', '-1', '--format=%B', '--grep=^Govkit-Hold: ', `refs/heads/${CHANGE_PREFIX}${t.name}`], {soft: true}) ?? '';
  const m = /^Govkit-Hold: (held|go)(?:: (.*))?$/m.exec(out);
  return m ? {state: m[1], words: (m[2] ?? '').trim()} : null;
}
// What the next command says of held work, in its own shape.
export const heldLine = (t, held) => `${t.label} is held by the owner (\"${held.words}\"): nothing is built until they say to go ahead; then run: govkit hold ${t.name} go --owner "<their words>".`;
export function hold(ctx, {name, go = false, owner}) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t);
  if (stage !== 'open') throw refuse('not-open', 'stop', `a hold is put on an open change, and ${stage === 'meaning' ? `the plan of ${t.label} is not approved yet (nothing is committed on ${CHANGE_PREFIX}${t.name} before it is)` : `there is no branch ${CHANGE_PREFIX}${t.name}`}; the owner's yes opens it (govkit open).`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  if (owner === undefined) throw refuse('owner-needed', 'stop', `only the owner holds work or lets it go ahead; ask them, and give their words with --owner "<their words>".`, NOTHING_WRITTEN);
  const words = oneLine(owner, '--owner'), now = holdOf(repo, t);
  if (go && now?.state !== 'held') return {output: `${t.label} is not held; nothing was written.\n`};
  if (!go && now?.state === 'held') return {output: `${t.label} is already held by the owner (\"${now.words}\"); nothing was written.\n`};
  const state = go ? 'go' : 'held', message = `hold: ${state} (${t.label})\n\nGovkit-Hold: ${state}: ${words}\nGovkit-Session: ${sessionOf(ctx.env)}\n`;
  const head = git(repo, ['rev-parse', 'HEAD']).trim(), tree = git(repo, ['rev-parse', 'HEAD^{tree}']).trim();
  const commit = git(repo, ['commit-tree', tree, '-p', head, '-F', '-'], {input: message}).trim();
  git(repo, ['update-ref', '-m', `hold: ${state}`, 'HEAD', commit, head]);
  return {output: go ? `${t.label} is released on the owner's words; the build can start: govkit next ${t.name}.\n` : `${t.label} is held on the owner's words; the plan is still written and reviewed, and nothing is built until they say to go ahead: govkit hold ${t.name} go --owner "<their words>".\n`};
}
