// `govkit level <plan> <check|review|challenge> [--owner "<words>" | --why "<reason>"]`: sets the level of the plan review on the plan's Review line.
// The owner may change it with one word, up or down, at any stop. An agent may only raise it, and says why. The change is made in the plan's file in the
// worktree and is committed by the next route; it is not a change of the Meaning, so the owner's approval of it stands. It is recorded in the plan's own
// Why line (" · set by the owner: <words>" or " · raised: <reason>") and in the commit's trailer `Govkit-Level` which names the new level and the words.
import {readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {LEVELS, parsePlan, withoutLevel} from './plan.mjs';
import {planFile} from './paths.mjs';
import {git, readAt} from './git-store.mjs';
import {sessionOf} from './inputs.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {targetOf, stageOf, checkout, collapse} from './target.mjs';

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

export function level(ctx, {name, level: want, owner, why}) {
  const {repo} = ctx, t = targetOf(name);
  if (stageOf(repo, t) !== 'open') throw refuse('not-open', 'stop', `the level is on the plan of an open change, and there is no branch for ${t.label}; before it is open, the planner writes the Review line in the plan draft.`, NOTHING_WRITTEN);
  checkout(repo, t, NOTHING_WRITTEN, 'open');
  if (!LEVELS.includes(want)) throw refuse('bad-level', 'retry-safe', `the level is one of ${LEVELS.join(', ')}, not "${want ?? ''}".`, NOTHING_WRITTEN);
  const rel = planFile(t.name), file = join(repo, rel), text = readFileSync(file, 'utf8'), head = readAt(repo, 'HEAD', rel);
  if (head === null || withoutLevel(head) !== withoutLevel(text)) throw refuse('plan-changed', 'stop', `the plan of ${t.label} has changes that are not committed; the level is changed on the committed plan. Take the route that commits them first.`, NOTHING_WRITTEN);
  const now = parsePlan(text).review.level || 'review';
  if (owner === undefined && why === undefined) throw refuse('no-reason', 'retry-safe', 'give --owner "<their words>" for the owner\'s change, or --why "<reason>" to raise the level as the agent.', NOTHING_WRITTEN);
  if (now === want) return {output: `The level of ${t.label} is already ${want}.\n`};
  const lower = LEVELS.indexOf(want) < LEVELS.indexOf(now);
  if (owner === undefined && lower) throw refuse('lower-needs-owner', 'stop', `the level is ${now}; only the owner may lower it to ${want}. Ask them, and give their words with --owner.`, NOTHING_WRITTEN);
  const note = owner !== undefined ? ` · set by the owner: ${oneLine(owner, '--owner')}` : ` · raised: ${oneLine(why, '--why')}`;
  const out = rewrite(text, want, note);
  if (out === null) throw refuse('no-review-line', 'stop', `the plan of ${t.label} has no Review line to change.`, NOTHING_WRITTEN);
  writeFileSync(file, out);
  const message = `level: ${want} (${t.label})\n\nGovkit-Level: ${want}${note}\nGovkit-Session: ${sessionOf(ctx.env)}\n`;
  git(repo, ['add', '--', rel]);
  git(repo, ['commit', '-q', '-F', '-', '--', rel], {input: message});
  return {output: `Level of ${t.label}: ${now} → ${want}. Committed on its own; the Meaning's approval is not touched.\n`};
}
