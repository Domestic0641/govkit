// `govkit level <plan> risk|openness|reach <low|middle|high> [...] [--owner "<words>" | --why "<reason>"]`
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {RATINGS, FACTORS, parsePlan, phaseOneRatingsLine, phaseOneRatingsOf, researchLine} from './plan.mjs';
import {resolveDraftIn, sessionOf, today, shortRef} from './inputs.mjs';
import {parseLedger, newEntry, appendEntry, validateEntry, withoutInstructions} from './records.mjs';
import {planLedger} from './paths.mjs';
import {resolveArtifactAt} from './change-artifact.mjs';
import {hashSections} from './section-hash.mjs';
import {git, asCommand, readAt} from './git-store.mjs';
import {standingText, standing} from './models.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart} from './target.mjs';
import {oneLine, LABEL, OWNER_MARK, readForm, ratingReasons, rewriteRatings, ratchetFloorFromHistory, ownerSet} from './level-core.mjs';
import {approvalStands, isRealOwner} from './plan-state-core.mjs';
import {hv, isIntentYes} from './target-core.mjs';
import {minimumProblems} from './gate-snapshot.mjs';
export {ratingReasons} from './level-core.mjs';

const standingTextSafe = (ctx, plan, ratings) => { try { return standingText(ctx, plan, ratings); } catch (e) { return `The tier slot could not be worked out: ${String(e.message).split('\n')[0]}.`; } };
const plannerStartsLine = (ctx, ratings) => { try { const st = standing(ctx, ratings), m = st.calledModel, tier = st.called.split('.')[0]; return `The planner starts on the ${tier} tier's ${st.called} (${m.provider && m.provider !== 'pi' ? `${m.provider} · ` : ''}${m.model} · ${m.thinking}): ${st.calledWhy}.`; } catch (e) { return `The tier slot could not be worked out: ${String(e.message).split('\n')[0]}.`; } };
const readWorktree = (root, rel) => { try { return readFileSync(join(root, rel), 'utf8'); } catch { return null; } };
const openArtifact = (repo, name) => resolveArtifactAt((_r, p) => readWorktree(repo, p), 'worktree', name);
const headArtifact = (repo, name) => resolveArtifactAt((r, p) => readAt(repo, r, p), 'HEAD', name);

export function branchRatchetFloor(repo, t, rel) {
  const shas = (git(repo, ['log', '--reverse', '--format=%H', 'HEAD', '--', rel], {soft: true}) ?? '').split('\n').filter(Boolean);
  const commits = shas.map(c => ({commit: c, ratings: parsePlan(readAt(repo, c, rel) ?? '').ratings}));
  let entries = [];
  try { entries = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries; } catch { /* none */ }
  const started = readStart(draftDir(repo, t, 'open')) ?? readStart(draftDir(repo, t, 'meaning'));
  return ratchetFloorFromHistory(commits, entries, started ? phaseOneRatingsOf(started) : null);
}

// Only the owner lowers a rating: refuses a change below the rating's floor (`minOf` gives its index, or -1 for none).
function refuseLowering(changes, minOf) {
  for (const c of changes) {
    const min = minOf(c.factor);
    if (min >= 0 && RATINGS.indexOf(c.rating) < min) throw refuse('lower-needs-owner', 'stop', `${c.factor} is rated ${RATINGS[min]}; only the owner may lower it to ${c.rating}.`, NOTHING_WRITTEN);
  }
}

const APPROVED = [h => h.intent, h => h.plan.meaning, h => h.plan.exceptions, h => h.plan.tasks];
const ledgerAtHead = (repo, name) => { try { return parseLedger(readAt(repo, 'HEAD', planLedger(name)) ?? '').entries; } catch { return []; } };
const planYesOf = entries => entries.findLast(e => hv(e, 'kind') === 'approval' && !isIntentYes(e));

// Whether an uncommitted plan may still be rated: its ratings are as committed, and no section the owner approved was edited.
function editAllowsRating(repo, name, committed, text) {
  if (committed === null) return false;
  if (committed === text) return true;
  try {
    const a = hashSections(committed), b = hashSections(text);
    return a.ratings === b.ratings && (!planYesOf(ledgerAtHead(repo, name)) || APPROVED.every(part => part(a) === part(b)));
  } catch { return false; }
}

function recordLevelLedger(ctx, t, head, note, out, before) {
  const {repo, kitRoot, env} = ctx, isOwner = note.startsWith(OWNER_MARK);
  let raw = newEntry(kitRoot, 'plan-ledger', 'owner-answer', {plan: t.name, action: 'level', route: isOwner ? 'owner-override' : 'raised', date: today(), session: sessionOf(env), base: shortRef(repo, 'HEAD'), authority: isOwner ? note.slice(OWNER_MARK.length).trim() : 'none needed', summary: `level: ${head} (${t.label})`});
  const lines = [`- ${head}${note}`, `- ratings before: ${before}`, `- ratings: ${hashSections(out).ratings}`].join('\n');
  raw = withoutInstructions(raw.replace(/(^## Rounds answered\n)([\s\S]*?)(?=\n## |(?![\s\S]))/m, (_a, h) => `${h}${lines}\n`));
  const bad = validateEntry(kitRoot, parseLedger(raw).entries[0]);
  if (bad.length) throw refuse('draft-invalid', 'retry-safe', `the level ledger entry: ${bad[0]}.`, NOTHING_WRITTEN);
  const lpRel = planLedger(t.name), lp = join(repo, lpRel);
  writeFileSync(lp, appendEntry(existsSync(lp) ? readFileSync(lp, 'utf8') : `# Plan ledger: ${t.name}\n`, raw));
  return lpRel;
}

// What the change of rating does to the owner's approval of the plan; nothing is said when the owner has approved none.
function approvalLine(repo, name, reachOnly, out) {
  const entries = ledgerAtHead(repo, name), yes = planYesOf(entries);
  if (!yes || !isRealOwner(yes)) return '';
  return reachOnly && approvalStands(yes, entries.slice(entries.indexOf(yes) + 1), out) ? " The plan's approval stands." : ' The owner is asked to approve the plan again.';
}

function finish(ctx, t, stage, file, rel, out, {head, note, said, after = [], before, unfinished, reachOnly}) {
  const {repo} = ctx;
  writeFileSync(file, out);
  if (stage !== 'open') return {output: `${said} Written in the plan draft; check it again before the owner is asked.\n${after.map(l => l + '\n').join('')}`};
  const lpRel = recordLevelLedger(ctx, t, head, note, out, before);
  git(repo, ['add', '--', rel, lpRel]);
  git(repo, ['commit', '-q', '-F', '-', '--', rel, lpRel], {input: `level: ${head} (${t.label})\n\nGovkit-Level: ${head}${note}\nGovkit-Session: ${sessionOf(ctx.env)}\n`});
  const along = unfinished ? ' The unfinished text in the plan file was committed with it.' : '';
  return {output: `${said} Committed on its own.${along}${approvalLine(repo, t.name, reachOnly, out)}\n${after.map(l => l + '\n').join('')}`};
}

function setRatings(ctx, t, stage, {words, owner, why}) {
  const {repo} = ctx, found = stage === 'open' ? openArtifact(repo, t.name) : resolveDraftIn(draftDir(repo, t, stage));
  if (!found) throw refuse('no-plan-draft', 'retry-safe', `the plan of ${t.label} has no draft to set a rating in.`, NOTHING_WRITTEN);
  const rel = found.path, file = stage === 'open' ? join(repo, rel) : found.path, text = found.text, form = readForm(words);
  const committed = stage === 'open' ? headArtifact(repo, t.name)?.text ?? null : null;
  if (stage === 'open' && !editAllowsRating(repo, t.name, committed, text)) throw refuse('plan-changed', 'stop', `the plan of ${t.label} has uncommitted changes to its ratings or to a section the owner approved; commit them or put them back first.`, NOTHING_WRITTEN);
  const k = parsePlan(text).ratings;
  if (owner === undefined && why === undefined) throw refuse('no-reason', 'retry-safe', 'give --owner "<their words>" or --why "<reason>".', NOTHING_WRITTEN);
  const ownerWords = owner === undefined ? undefined : oneLine(owner, '--owner');
  const reasons = ratingReasons(form.changes, why, owner), now = f => RATINGS.indexOf(k[f].rating);
  for (const c of form.changes) if (!k[c.factor].line) throw refuse('no-rating-line', 'stop', `the plan of ${t.label} has no ${LABEL[c.factor]} line.`, NOTHING_WRITTEN);
  // On an open change the owner's words are recorded also for a rating that stays, unless they already hold it.
  const held = stage === 'open' && ownerWords !== undefined ? ledgerAtHead(repo, t.name) : null;
  const todo = form.changes.filter(c => stage !== 'open' ? (k[c.factor].rating !== c.rating || k[c.factor].guess) : k[c.factor].rating !== c.rating || (held && !ownerSet(c.factor, c.rating, k[c.factor].reason, held)));
  const asked = Object.fromEntries(form.changes.filter(c => c.factor !== 'openness').map(c => [c.factor, c.rating]));
  if (stage === 'open' && ownerWords === undefined && Object.keys(asked).length) {
    const low = minimumProblems(repo, {name: t.name, plan: parsePlan(text), asked});
    if (low.length) throw refuse('rating-below-minimum', 'stop', low.join(' '), NOTHING_WRITTEN);
  }
  if (ownerWords === undefined) {
    if (stage === 'open') {
      const floor = branchRatchetFloor(repo, t, rel);
      refuseLowering(todo, f => Math.max(now(f), RATINGS.indexOf(floor[f])));
    } else if (stage === 'meaning') {
      const started = readStart(draftDir(repo, t, stage)), look = phaseOneRatingsOf(started), overrides = started?.phaseOneOverrides ?? {};
      refuseLowering(todo, f => RATINGS.indexOf(overrides[f]?.rating ?? look[f]?.rating));
    }
  } else if (stage === 'meaning') {
    updateStart(draftDir(repo, t, stage), cur => ({...(cur ?? {}), phaseOneOverrides: {...(cur?.phaseOneOverrides ?? {}), ...Object.fromEntries(todo.map(c => [c.factor, {rating: c.rating, authority: ownerWords}]))}}));
  }
  if (!todo.length) return {output: `${form.changes.map(c => `${c.factor} is already ${c.rating}`).join('; ')} for ${t.label}.\n`};
  const out = rewriteRatings(text, {changes: todo}, (f, old) => stage !== 'open' ? reasons[f] : [old, ownerWords !== undefined ? reasons[f] : `raised: ${reasons[f]}`].filter(Boolean).join(' · '));
  if (out === null) throw refuse('no-rating-line', 'stop', `the plan of ${t.label} has no rating line.`, NOTHING_WRITTEN);
  const after = [];
  after.push(standingTextSafe(ctx, t.name, parsePlan(out).ratings));
  return finish(ctx, t, stage, file, rel, out, {head: todo.map(c => `${c.factor} ${c.rating}`).join(', '), note: ownerWords !== undefined ? `${OWNER_MARK}${ownerWords}` : ` · raised: ${todo.map(c => `${c.factor}: ${reasons[c.factor]}`).join('; ')}`, said: `Ratings of ${t.label}: ${todo.map(c => `${c.factor} ${k[c.factor].rating || 'none'} → ${c.rating}`).join(', ')}.`, after, before: stage === 'open' ? hashSections(text).ratings : null, unfinished: stage === 'open' && committed !== text, reachOnly: todo.every(c => c.factor === 'reach')});
}

function setPhaseOneRatings(ctx, t, stage, {words, owner, why}) {
  const {repo} = ctx, dir = draftDir(repo, t, stage), started = readStart(dir);
  if (!started || started.action !== 'planning' || started.target !== t.label) throw refuse('not-started', 'retry-safe', `planning was not started for ${t.label}; run: govkit start planning ${t.name}.`, NOTHING_WRITTEN);
  const form = readForm(words);
  const existing = phaseOneRatingsOf(started);
  if (stage === 'meaning' && owner === undefined) {
    const overrides = started?.phaseOneOverrides ?? {};
    refuseLowering(form.changes, f => RATINGS.indexOf(overrides[f]?.rating ?? existing[f]?.rating));
  }
  const reasons = ratingReasons(form.changes, why, owner);
  const look = {...existing, ...Object.fromEntries(form.changes.map(c => [c.factor, {rating: c.rating, reason: reasons[c.factor]}]))};
  updateStart(dir, cur => { const n = {...(cur ?? started), phaseOneRatings: look}; delete n.check; return n; });
  const complete = FACTORS.every(f => look[f]?.rating);
  return {output: [phaseOneRatingsLine(look), ...(complete ? [researchLine(look), stage === 'intent' ? plannerStartsLine(ctx, look) : standingTextSafe(ctx, t.name, look)] : [])].join('\n') + '\n'};
}

const levelInCommand = asCommand(level); export {levelInCommand as level};
function level(ctx, {name, level: want, words, owner, why}) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t), given = words ?? (want === undefined ? [] : [want]);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  if (stage !== 'open') {
    const draft = resolveDraftIn(draftDir(repo, t, stage))?.text ?? null;
    return draft !== null && parsePlan(draft).ratings.present ? setRatings(ctx, t, stage, {words: given, owner, why}) : setPhaseOneRatings(ctx, t, stage, {words: given, owner, why});
  }
  return setRatings(ctx, t, 'open', {words: given, owner, why});
}
