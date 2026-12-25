// Reads the plan, the ledger and the reviewed commit for a delivery review's `## Shape`. The rules are in shape-core.mjs.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseLedger, readLedger, validateDraft, withoutInstructions} from './records.mjs';
import {git, readAt, commitOf, planAt} from './git-store.mjs';
import {parsePlan} from './plan.mjs';
import {parseShape, parseAnswer, shapeLines, leftAnswers, answerForm, answerProblems} from './shape-core.mjs';
import {normalResult} from './hand-core.mjs';
import {joinFindings} from './finding-core.mjs';
import {hv} from './target-core.mjs';
import {hands, checkouts} from './hand-store.mjs';

const shapeAt = (repo, name) => parseShape(parsePlan(planAt(repo, 'HEAD', name) ?? '').intent?.targetShape);
const ledgerOf = (repo, name) => { try { return parseLedger(readLedger(repo, name)).entries; } catch { return []; } };
const entryOf = text => { try { return parseLedger(withoutInstructions(joinFindings(text))).entries[0] ?? null; } catch { return null; } };

// The number of lines of the file at `ref` (0 for a folder), or nothing when it is not there.
function lengthAt(repo, ref, path) {
  const type = git(repo, ['cat-file', '-t', `${ref}:${path}`], {soft: true})?.trim();
  if (type === 'tree') return 0;
  if (type !== 'blob') return undefined;
  const text = readAt(repo, ref, path);
  return text ? text.replace(/\n$/, '').split('\n').length : 0;
}
const lengthsAt = (repo, ref, paths) => Object.fromEntries(paths.map(p => [p, lengthAt(repo, ref, p)]));

// The reviewer's form with the lines of the answers in its `## Shape`; unchanged where no shape was agreed.
export function reviewForm(repo, name, entry) {
  const shape = shapeAt(repo, name);
  if (!shape.modules.length) return entry;
  const absent = shape.modules.map(m => m.path).filter(p => lengthAt(repo, 'HEAD', p) === undefined);
  const lines = answerForm(shape, leftAnswers(ledgerOf(repo, name)), absent).join('\n');
  return entry.replace(/^## Shape\n(?:>.*\n)*/m, head => `${head}${lines}\n`);
}

// `validateDraft` for a delivery review, with the answers on shape judged at the entry's `base` where a shape was agreed.
export function checkedReview(ctx, {repo, name, text}) {
  const shape = shapeAt(repo, name), agreed = shape.modules.length > 0;
  const checked = validateDraft(ctx.kitRoot, agreed ? joinFindings(text) : text, {shape: agreed}), entry = agreed ? entryOf(checked.text) : null;
  if (!entry) return {...checked, agreed};
  const places = shapeLines(entry.body).map(l => parseAnswer(l)?.place?.path).filter(p => p && !p.startsWith('/') && !p.split('/').includes('..'));
  const lines = lengthsAt(repo, hv(entry, 'base'), [...new Set([...shape.modules.map(m => m.path), ...places])]);
  const found = answerProblems({shape, body: entry.body, lines, left: leftAnswers(ledgerOf(repo, name)), name});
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
  return commitOf(repo, hv(draft, 'base')) === head ? null : 'the draft\'s "base" is not the commit the reviewer read. Restore it.';
}

// A returned delivery review as `advance` takes it: {checked, tamper}. `inDrafts`: it was read from the drafts, not from the returned result.
export function returnedReview(ctx, {repo, name, text, inDrafts}) {
  const checked = checkedReview(ctx, {repo, name, text});
  return {checked, tamper: checked.agreed && inDrafts ? draftTamper(repo, name, text) : null};
}
