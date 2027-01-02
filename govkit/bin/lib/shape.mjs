// Reads the plan, the ledger and the reviewed commit for a delivery review's `## Shape`. The rules are in shape-core.mjs.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, readLedger, validateDraft, withoutInstructions} from './records.mjs';
import {git, codeTree, commitOf, planAt, readAt} from './git-store.mjs';
import {defaultOrHead} from './inputs.mjs';
import {parsePlan} from './plan.mjs';
import {parseShape, parseAnswer, shapeLines, pureFilesOf, reportedPureOf, pureListOf, extraPureOf, reconcilePure, leftAnswers, latestShapeAnswers, answerForm, answerProblems, changedLineRanges} from './shape-core.mjs';
import {standingReviews} from './deliver-core.mjs';
import {deliveryReviewDue} from './plan-state.mjs';
import {normalResult} from './hand-core.mjs';
import {joinFindings, reviewFindingProblems} from './finding-core.mjs';
import {hv} from './target-core.mjs';
import {hands, checkouts} from './hand-store.mjs';
import {reviewReadiness, reviewBase} from './deliver.mjs';
import {lengthAt} from './change-report.mjs';
import {targetOf, draftDir, readStart} from './target.mjs';

const shapeAt = (repo, name, ref = 'HEAD') => parseShape(parsePlan(planAt(repo, ref, name) ?? '').intent?.targetShape);
const touchedAt = (repo, name, ref) => {
  const base = reviewBase(repo, targetOf(name));
  if (!base || !commitOf(repo, base)) return null;
  const files = (git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, base), codeTree(repo, ref)], {soft: true}) ?? '').split('\0').filter(Boolean);
  return files.filter(f => !f.startsWith(`plans/${name}/`));
};
// `checkText` gives the text of the delivery check, read only where the plan names pure modules.
const pureAt = (repo, name, ref, checkText) => {
  const pureFiles = pureFilesOf(parsePlan(planAt(repo, ref, name) ?? ''));
  if (!pureFiles.length) return null;
  const missingFiles = pureFiles.filter(p => lengthAt(repo, ref, p) === undefined);
  return {pureFiles, missingFiles, reported: reportedPureOf(checkText()), touched: touchedAt(repo, name, ref)};
};
const lastStandingRev = ledger => standingReviews(ledger).filter(e => ['findings', 'passed'].includes(hv(e, 'route'))).at(-1);
// On a delivery-fix check (bounded), scope `## Shape` to modules changed since the last standing review's base plus any module whose last answer was `not met` and not left by the owner.
function scopedModules(repo, name, ref, shape, ledger, left) {
  const last = lastStandingRev(ledger);
  const from = last ? hv(last, 'base') : '';
  if (!last || !from || !commitOf(repo, from)) return null;
  const due = deliveryReviewDue(repo, targetOf(name), {ledger});
  if (due === 'first' || due === 'intent') return null;
  const changed = (git(repo, ['diff', '--name-only', '-z', '--no-renames', codeTree(repo, from), codeTree(repo, ref)], {soft: true}) ?? '').split('\0').filter(Boolean);
  const changedMods = shape.modules.filter(m => changed.some(f => f === m.path || f.startsWith(`${m.path}/`))).map(m => m.path);
  const notMetMods = latestShapeAnswers(ledger).filter(a => a.verdict === 'not met' && !left.some(x => x.path === a.path && x.rule === a.rule)).map(a => a.path);
  return shape.modules.map(m => m.path).filter(p => changedMods.includes(p) || notMetMods.includes(p));
}
// The check the review was handed with, whatever its time limit; never the returned entry's own copy of it.
function storedCheck(repo, name, kitRoot) {
  const t = targetOf(name), held = readStart(draftDir(repo, t, 'open'))?.deliverCheck ?? null;
  return reviewReadiness(repo, t, {held, kitRoot}).dc?.text ?? '';
}
const ledgerOf = (repo, name) => { try { return parseLedger(readLedger(repo, name)).entries; } catch { return []; } };
const entryOf = text => { try { return parseLedger(withoutInstructions(joinFindings(text))).entries[0] ?? null; } catch { return null; } };

const lengthsAt = (repo, ref, paths) => Object.fromEntries(paths.map(p => [p, lengthAt(repo, ref, p)]));

const pureGapFindings = (rec, name) => [
  rec.missing.length && `- [open] agreed: purity check file missing (${rec.missing.join(', ')}) · in use: a pure module could read files or the network and the check would not see it · instead: restore the check file and re-run \`govkit deliver-check ${name}\``,
  rec.sourceMismatch.length && `- [open] agreed: reported pure-list source mismatches ## Purity rules (${rec.sourceMismatch.join(', ')}) · in use: a pure module could read files or the network and the check would not see it · instead: align the check report source with ## Purity rules`,
  rec.uncovered.length && `- [open] agreed: pure module uncovered by check report (${rec.uncovered.join(', ')}) · in use: a pure module could read files or the network and the check would not see it · instead: add the module to the purity check and re-run`,
].filter(Boolean);

// The reviewer's form with the lines of the answers in its `## Shape`; unchanged where no shape was agreed. The kit has filled `entry` with the check.
export function reviewForm(repo, name, entry, {bounded = false} = {}) {
  const shape = shapeAt(repo, name);
  if (!shape.modules.length) return entry;
  const ledger = ledgerOf(repo, name), left = leftAnswers(ledger), lastRev = lastStandingRev(ledger);
  const scoped = bounded ? scopedModules(repo, name, 'HEAD', shape, ledger, left) : null;
  const absent = shape.modules.map(m => m.path).filter(p => lengthAt(repo, 'HEAD', p) === undefined);
  const pure = pureAt(repo, name, 'HEAD', () => entry);
  const lines = answerForm(shape, left, absent, pure, scoped, lastRev?.number ?? null).join('\n');
  let out = entry.replace(/^## Shape\n(?:>.*\n)*/m, head => `${head}${lines}\n`);
  const rec = pure ? reconcilePure({shape, ...pure}) : null;
  if (rec?.needsFinding) out = out.replace(/^## Findings\n(?:>.*\n)*/m, head => `${head}${pureGapFindings(rec, name).join('\n')}\n`);
  return out;
}

const changedAt = (repo, base, places) => {
  const uniq = [...new Set(places)], mb = uniq.length && base && commitOf(repo, base) && git(repo, ['merge-base', defaultOrHead(repo), base], {soft: true})?.trim();
  const diff = mb ? git(repo, ['diff', '-U0', '--no-renames', mb, base, '--', ...uniq], {soft: true}) : null; return diff === null ? null : changedLineRanges(diff);
};
const TOP_DECL = /^(?:export\s+(?:default\s+)?)?(?:async\s+)?(?:function\*?|class|const|let|var|def|func|fn|type|interface|struct|impl)\b/;
const namedAtOf = (repo, base, cache = new Map()) => p => {
  if (!p || p === 'missing' || !base) return '';
  const ls = cache.get(p.path) ?? cache.set(p.path, (readAt(repo, base, p.path) ?? '').split('\n')).get(p.path);
  let i = Math.min(ls.length - 1, Math.max(0, p.from - 1)); while (i > 0 && !TOP_DECL.test(ls[i])) i--; return ls.slice(i, p.to).join('\n');
};
function shapeProblemsAt(ctx, {repo, name, shape, entry}) {
  const base = hv(entry, 'base'), places = shapeLines(entry.body).flatMap(parseAnswer).map(a => a.place?.path).filter(p => p && !p.startsWith('/') && !p.split('/').includes('..'));
  const ledger = ledgerOf(repo, name), left = leftAnswers(ledger), prevEntry = lastStandingRev(ledger)?.number ?? null;
  const scoped = scopedModules(repo, name, base, shape, ledger, left);
  return answerProblems({shape, body: entry.body, lines: lengthsAt(repo, base, [...new Set([...shape.modules.map(m => m.path), ...places])]), left, name, pure: pureAt(repo, name, base, () => storedCheck(repo, name, ctx.kitRoot)), scoped, prevEntry, changed: changedAt(repo, base, places), namedAt: namedAtOf(repo, base)});
}
// `validateDraft` for a delivery review, with the answers on shape judged at the entry's `base` where a shape was agreed.
export function checkedReview(ctx, {repo, name, text}) {
  const shape = shapeAt(repo, name), agreed = shape.modules.length > 0;
  const checked = validateDraft(ctx.kitRoot, joinFindings(text), {shape: agreed}), entry = entryOf(checked.text);
  const bad = entry ? reviewFindingProblems(entry.body, 'delivery-review') : [];
  const found = [...bad, ...(agreed && entry ? shapeProblemsAt(ctx, {repo, name, shape, entry}) : [])];
  const problems = [...checked.problems, ...found];
  return {...checked, agreed, complete: !problems.length, problems, rows: [...checked.rows, ...found.map(m => ({name: '(the draft)', status: `wrong: ${m}`, unnamed: true}))]};
}

// Why a draft's answers are not those a reviewer returned, or null. A result already filed in the ledger backs no new draft.
function draftTamper(repo, name, text) {
  const back = [...hands(checkouts(repo))].filter(x => x.h?.plan === name && x.h.unit === 'delivery-review' && x.h.state === 'returned' && x.h.taken && existsSync(join(x.d, 'result.md')))
    .sort((a, b) => String(a.h.started).localeCompare(String(b.h.started))).at(-1);
  const head = back?.h.head ? commitOf(repo, back.h.head) : null;
  const filed = head && ledgerOf(repo, name).some(e => hv(e, 'kind') === 'delivery-review' && hv(e, 'base') && commitOf(repo, hv(e, 'base')) === head);
  const returned = head && !filed ? entryOf(normalResult(readFileSync(join(back.d, 'result.md'), 'utf8')) ?? '') : null;
  if (!returned) return 'the answers on shape are a reviewer\'s: no returned delivery review backs this draft. Remove the draft and run `govkit advance` again';
  const draft = entryOf(text), now = shapeLines(draft?.body), then = shapeLines(returned.body);
  const changed = now.find((l, i) => l !== then[i]) ?? then[now.length];
  if (changed) return `this answer on shape is not as the reviewer wrote it: ${changed}. Restore it and use \`govkit finding settle\`.`;
  if (pureListOf(draft?.body) !== pureListOf(returned.body)) return 'the reported pure list on shape is not as the reviewer wrote it. Restore it.';
  const nowExtra = extraPureOf(draft?.body), thenExtra = extraPureOf(returned.body);
  const changedExtra = nowExtra.find((l, i) => l !== thenExtra[i]) ?? thenExtra[nowExtra.length];
  if (changedExtra) return `this Extra pure line on shape is not as the reviewer wrote it: ${changedExtra}. Restore it.`;
  return commitOf(repo, hv(draft, 'base')) === head ? null : 'the draft\'s "base" is not the commit the reviewer read. Restore it.';
}

// A returned delivery review as `advance` takes it: {checked, tamper}. `inDrafts`: it was read from the drafts, not from the returned result.
export function returnedReview(ctx, {repo, name, text, inDrafts}) {
  const checked = checkedReview(ctx, {repo, name, text});
  return {checked, tamper: checked.agreed && inDrafts ? draftTamper(repo, name, text) : null};
}
