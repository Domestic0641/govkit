// The size of the kit's text, and the list of limits that holds it (`text-limits.txt` in the kit's folder).
// An entry is a file of the kit's text (`file cards/planning.md`) or a card as `govkit start` prints it (`card planning intent`), measured in
// bytes of UTF-8. File loading and the reads of `measure` live here; the pure functions live in text-size-core.mjs.
import {readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync, mkdtempSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {readAt, listAt, commitOf} from './git-store.mjs';
import {load} from './framework.mjs';
import {renderCard, renderStatic} from './render.mjs';
import {renderInputs} from './start-inputs.mjs';
import {follows, LEVELS} from './plan.mjs';
import {LIST_FILE, START_LIST_FILE, LIST_PATH, FOLDERS, bytes, sorted, formatList, parseList, compare, clean, findSpan} from './text-size-core.mjs';
export {
  LIST_FILE, START_LIST_FILE, LIST_PATH, wordsOf, formatList, parseList, compare, isClean, isWithinLimits, hasShrinkWarnings, lower,
  changes, changed, changesText, describe, changesBetween, changeLines, isKitText, isKitTextFolder,
  proofSizes,
} from './text-size-core.mjs';

// The ways a card can be printed: the work's ratings (and whether its items hold requirement text) change which steps a card holds.
const PATHS = [{}, {risk: 'low', openness: 'low', reach: 'middle'}, {risk: 'low', openness: 'low', reach: 'low', inPlace: true},
  {risk: 'low', openness: 'middle', reach: 'low'}, {risk: 'middle', openness: 'low', reach: 'low'}]
  .flatMap(p => [false, true].map(requirementText => ({...p, requirementText})));
const FLAGS = [false, true];
const planningVariants = {
  intent: FLAGS.map(hasOpenFindings => ({view: 'intent', hasOpenFindings})),
  expanded: FLAGS.flatMap(delta => FLAGS.flatMap(hasOpenFindings => FLAGS.map(correctionDue => ({view: 'expanded', delta, hasOpenFindings, correctionDue})))),
};
const STANDARDS = ['code-design', 'documentation', 'test-operations', 'testing'];

// The card entries: [name, the sizes of the card over each of its paths]. The largest of them is the entry's size.
function cardSizes(doc, kitRoot) {
  const size = (action, o, paths = PATHS) => Math.max(...paths.map(p => bytes(renderCard(doc, action, kitRoot, {...o, follows: p.risk ? follows(p) : (p.requirementText ? follows({requirementText: true}) : undefined)})))), out = new Map();
  for (const [key, variants] of Object.entries(planningVariants)) {
    out.set(`card planning ${key}`, Math.max(...variants.map(planning => bytes(renderCard(doc, 'planning', kitRoot, {planning})))));
  }
  for (const level of LEVELS) out.set(`card plan-review ${level}`, size('plan-review', {level, standards: STANDARDS}));
  out.set('card delivery-review whole', size('delivery-review', {standards: STANDARDS}));
  out.set('card completion whole', size('completion', {}));
  out.set('card execute whole', size('execute', {standards: STANDARDS}));
  out.set('card worker research', bytes(renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards: [], given: []})));
  out.set('card worker review', bytes(renderCard(doc, 'worker', kitRoot, {whole: true, only: [], standards: STANDARDS, given: []})));
  out.set('card always block', bytes(renderStatic(doc)));
  return out;
}
const mdFiles = (kitRoot, dir) => !existsSync(join(kitRoot, dir)) ? [] : readdirSync(join(kitRoot, dir), {recursive: true}).map(String).filter(f => f.endsWith('.md')).map(f => `${dir}/${f}`);

// A fixed multi-capability fixture for measuring `start` output, pinned to one date and session and touching no repository, disk or clock.
const START_PLAN = `# Plan: p1

Items: alpha, beta

## Executive summary
- Two items deliver the capability changes.

## Meaning
- Notes can be searched and exported.

## Tasks

### 1. Do the thing
- Body of the first task.
`;
const START_ITEM = `# Alpha

## Capability: notes
### No requirement changes
It serves notes.
`;
function startFixture(action, stage) {
  const planning = action === 'planning';
  return {
    action, name: 'p1', stage: planning ? stage : 'open', full: false,
    target: 'plan p1', date: '2026-12-14', session: 's1',
    next: {action: 'planning', why: 'the work goes on'},
    request: null, touched: ['notes', 'search', 'export'],
    capabilities: [
      {name: 'notes', whatItIs: 'keeps notes.', requirements: [{n: 1, name: 'Notes survive'}, {n: 2, name: 'Notes are searched'}]},
      {name: 'search', whatItIs: 'searches notes.', requirements: [{n: 1, name: 'Search finds notes'}]},
      {name: 'export', whatItIs: 'exports notes.', requirements: [{n: 1, name: 'Exports keep notes'}]},
    ],
    wantedItems: [
      '- alpha: search notes — ready · touches notes, search · depends on nothing',
      '- beta: export notes — ready · touches notes, export · depends on alpha',
    ],
    followUps: [
      {id: 'f-notes', status: 'open', for: 'notes', raisedBy: 'owner', summary: 'Notes follow-up', note: 'n1', seenIn: 'direct work', project: 'none'},
      {id: 'f-search', status: 'open', for: 'search', raisedBy: 'agent', summary: 'Search follow-up', note: 'n2', seenIn: 'direct work', project: 'none'},
      {id: 'f-export', status: 'open', for: 'export', raisedBy: 'agent', summary: 'Export follow-up', note: 'n3', seenIn: 'direct work', project: 'none'},
      {id: 'f-other', status: 'open', for: 'other', raisedBy: 'agent', summary: 'Other follow-up', note: '', seenIn: 'direct work', project: 'none'},
      {id: 'f-offer', status: 'offered', for: 'notes', raisedBy: 'agent', summary: 'Offered follow-up', note: '', seenIn: 'direct work', project: 'none'},
    ],
    offeredFollowUps: [{id: 'f-offer', for: 'notes', seenIn: 'direct work', project: 'none', summary: 'Offered follow-up'}],
    research: {
      readable: true, total: 4, names: ['p1', 'alpha', 'beta'],
      entries: [
        {number: 1, kind: 'report', date: '2026-12-01', summary: 'Notes report', status: 'answered', outcome: 'kept', concerns: 'notes', flag: false},
        {number: 2, kind: 'note', date: '2026-12-02', summary: 'Search note', status: 'answered', outcome: 'kept', concerns: 'search', flag: false},
        {number: 3, kind: 'report', date: '2026-12-03', summary: 'Export report', status: 'answered', outcome: 'kept', concerns: 'export', flag: false},
        {number: 4, kind: 'note', date: '2026-12-04', summary: 'Other note', status: 'answered', outcome: 'kept', concerns: 'other', flag: false},
      ],
    },
    openPlans: [{plan: 'p0', items: ['beta'], files: ['a.txt']}],
    projectRules: {rules: ['rule one'], read: [{path: 'docs/a.md', missing: false}]},
    plan: stage === 'intent' && planning ? null : {path: '/repo/plans/p1/plan.md', text: START_PLAN},
    planItems: {ids: ['alpha', 'beta'], items: [{id: 'alpha', text: START_ITEM, drafted: false}, {id: 'beta', text: START_ITEM, drafted: false}], scenarios: ['| alpha | shown |']},
    kitText: null, findings: [], rounds: "Rounds since the owner's last answer: 0.",
    changedFiles: ['- a.txt · task 1'],
    requirements: [
      {cap: 'notes', text: '# notes\n'},
      {cap: 'search', text: '# search\n'},
      {cap: 'export', text: '# export\n'},
    ],
    cited: [1, 2],
  };
}
// The six start entries: the inputs a stage reads plus the card it prints, in bytes. The card is the largest one the stage can print.
function startSizes(doc, kitRoot) {
  const out = new Map(), planningCard = key => Math.max(...planningVariants[key].map(planning => bytes(renderCard(doc, 'planning', kitRoot, {planning}))));
  const add = (name, action, stage, options = {}) => out.set(name, bytes(renderInputs(startFixture(action, stage))) + bytes(renderCard(doc, action, kitRoot, options)));
  for (const [key, stage] of [['intent', 'intent'], ['expanded', 'open']]) out.set(`start planning ${key}`, bytes(renderInputs(startFixture('planning', stage))) + planningCard(key));
  add('start plan-review whole', 'plan-review', 'open', {standards: STANDARDS});
  add('start execute whole', 'execute', 'open', {standards: STANDARDS});
  add('start delivery-review whole', 'delivery-review', 'open', {standards: STANDARDS});
  add('start completion whole', 'completion', 'open', {});
  return out;
}

// The size of every entry of the kit at `kitRoot`: a Map from the entry's name to its bytes, sorted by name. `doc` is the loaded kit
// (`load(kitRoot)`); a test passes one it has changed in memory.
export function measure(kitRoot, doc = load(kitRoot)) {
  const sizes = new Map(FOLDERS.flatMap(d => mdFiles(kitRoot, d)).map(f => [`file ${f}`, bytes(readFileSync(join(kitRoot, f), 'utf8'))]));
  for (const [k, v] of cardSizes(doc, kitRoot)) sizes.set(k, v);
  for (const [k, v] of startSizes(doc, kitRoot)) sizes.set(k, v);
  return sorted(sizes);
}
// The lists at `kitRoot` together (file and card limits in text-limits.txt, start limits in start-limits.txt), or null when the kit has none.
export function readList(kitRoot) {
  const files = [LIST_FILE, START_LIST_FILE].map(f => join(kitRoot, f)).filter(f => existsSync(f));
  if (!files.length) return null;
  const out = new Map();
  for (const f of files) for (const [k, v] of parseList(readFileSync(f, 'utf8'))) out.set(k, v);
  return sorted(out);
}
// Split the list back into its two files: start entries in start-limits.txt, the rest in text-limits.txt.
export function writeList(kitRoot, limits) {
  const text = new Map(), start = new Map();
  for (const [k, v] of limits ?? []) (k.startsWith('start ') ? start : text).set(k, v);
  writeFileSync(join(kitRoot, LIST_FILE), formatList(text));
  writeFileSync(join(kitRoot, START_LIST_FILE), formatList(start));
}

// Does the repository at `root` keep a list of limits for its kit text (only the kit's own repository does)?
export const keepsSizeList = root => existsSync(join(root, LIST_PATH));

// The kit's limits as the list holds them at `ref` of `repo` (file and card limits with start limits), or null when the kit keeps no list there.
function listAtRef(repo, ref) {
  const texts = [LIST_PATH, `govkit/${START_LIST_FILE}`].map(p => readAt(repo, ref, p)).filter(t => t != null);
  return texts.length ? sorted(new Map(texts.flatMap(t => [...parseList(t)]))) : null;
}
// The exact limit changes a plan's `Kit text proof` rows ({file, change: 'add' | 'remove', sentence}) make to the kit text on `ref`: the kit
// there is copied apart, each add row appended to its file and each remove row cut from it, and every `file`, `card` and `start` entry measured
// before and after. Against the list at `ref`: a limit the planned size goes over is `raised` ({name, from, to} with `to` the planned size), an
// entry with no line is `added` ({name, size}), a line whose entry is gone is `removed`. An entry the rows leave as it was is left out.
// Null with no rows or no list at `ref`. Cached by the commit `ref` names and rows.
const projections = new Map();
export function projectedLimits(repo, ref, rows) {
  const edits = (rows ?? []).filter(r => ['add', 'remove'].includes(String(r.change ?? '').trim().toLowerCase()));
  const limits = edits.length ? listAtRef(repo, ref) : null;
  if (!limits) return null;
  const key = `${repo}\0${commitOf(repo, ref) ?? ref}\0${JSON.stringify(edits.map(r => [r.file, r.change, r.sentence]))}`;
  if (projections.has(key)) return structuredClone(projections.get(key));
  const tmp = mkdtempSync(join(tmpdir(), 'govkit-projected-'));
  try {
    for (const f of listAt(repo, ref, 'govkit').filter(f => !f.startsWith('govkit/bin/'))) {
      const text = readAt(repo, ref, f);
      if (text == null) continue;
      mkdirSync(dirname(join(tmp, f)), {recursive: true});
      writeFileSync(join(tmp, f), text);
    }
    const root = join(tmp, 'govkit'), before = measure(root);
    for (const row of edits) {
      const path = join(tmp, clean(row.file)), kind = String(row.change).trim().toLowerCase();
      let text = existsSync(path) ? readFileSync(path, 'utf8') : '';
      if (kind === 'add') text += String(row.sentence).replace(/\\\|/g, '|');
      else { const span = findSpan(text, row.sentence); if (span) text = text.slice(0, span.start) + text.slice(span.end); }
      mkdirSync(dirname(path), {recursive: true});
      writeFileSync(path, text);
    }
    const after = measure(root), r = compare(after, limits), moved = name => !before.has(name) || before.get(name) !== after.get(name);
    const out = {
      raised: r.over.filter(x => moved(x.name)).map(x => ({name: x.name, from: x.limit, to: x.size})),
      added: r.missing.filter(x => moved(x.name)).map(x => ({name: x.name, size: x.size})),
      removed: r.stale.filter(x => before.has(x.name)).map(x => ({name: x.name, limit: x.limit})),
    };
    projections.set(key, out);
    return structuredClone(out);
  } finally { rmSync(tmp, {recursive: true, force: true}); }
}
