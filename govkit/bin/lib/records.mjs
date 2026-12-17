// Entries of a ledger file. A ledger file is an optional title block, then entries separated by a line that is exactly
// `---` with a blank line on each side. An entry is a header block of `key: value` lines, starting with `entry: <n>`,
// then a blank line, then the body in Markdown. Writing a parsed ledger back gives the same bytes.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {templateOf} from './render.mjs';
import {
  SEP, COMMAND_MARK, isInstruction, sectionsOf, answerOf, withoutInstructions,
  parseLedger, serializeLedger, OPTIONAL, SHORT_SECTIONS, REQUIRED, questionHeading, dueText,
  sharedGuidance, appendEntry, listEntries, appendOnly,
  entryDef as coreEntryDef, questionsOf as coreQuestionsOf, sectionsFor as coreSectionsFor,
  dueSections as coreDueSections, dueOf as coreDueOf, seedDuePlanSections as coreSeedDuePlanSections,
  dueBlocks as coreDueBlocks, dueBlocksOf as coreDueBlocksOf, templateConditionProblems as coreTemplateConditionProblems,
  newEntry as coreNewEntry, validateEntry as coreValidateEntry,
} from './records-core.mjs';
export {
  SEP, COMMAND_MARK, isInstruction, sectionsOf, answerOf, withoutInstructions,
  parseLedger, serializeLedger, OPTIONAL, SHORT_SECTIONS, REQUIRED, questionHeading, dueText,
  sharedGuidance, appendEntry, listEntries, appendOnly,
} from './records-core.mjs';

const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const headerKeys = kitRoot => readFileSync(join(kitRoot, 'records', 'header.md'), 'utf8').replace(/\r\n/g, '\n').split('\n').filter(l => KEY.test(l)).map(l => KEY.exec(l)[1]);
const OWN_KIT = join(import.meta.dirname, '..', '..');
export const HEADER_KEYS = headerKeys(OWN_KIT);
const reviewQuestions = def => def.record === 'plan-ledger' && ['plan-review', 'delivery-review'].includes(def.kind);

// ---- the definition of one kind of entry, from its template
export function entryDef(kitRoot, record, kind) {
  const info = load(kitRoot).information.find(i => i.id === record);
  return coreEntryDef(record, kind, info, templateOf(kitRoot, record, kind));
}

export const questionsOf = (kitRoot, kind) => coreQuestionsOf(load(kitRoot), kind);

export function sectionsFor(kitRoot, def, level, holds) {
  return coreSectionsFor(def, level, holds, reviewQuestions(def) ? questionsOf(kitRoot, def.kind) : new Map());
}

export function dueSections(kitRoot, record, kind, holds) {
  const def = entryDef(kitRoot, record, kind);
  return coreDueSections(def, holds, reviewQuestions(def) ? questionsOf(kitRoot, def.kind) : new Map());
}
export function dueOf(kitRoot, plan, kitText = false) {
  if (!plan?.ratings?.present) return null;
  const def = entryDef(kitRoot, 'plan', 'meaning');
  return coreDueOf(plan, kitText, def, reviewQuestions(def) ? questionsOf(kitRoot, def.kind) : new Map());
}

export const PLAN_ENTRY_KINDS = ['intent', 'meaning', 'tasks', 'delivery'];

export function seedDuePlanSections(kitRoot, text, holds) {
  const template = kind => ({text: templateOf(kitRoot, 'plan', kind), def: entryDef(kitRoot, 'plan', kind)});
  const templates = {
    get intent() { return template('intent'); },
    get meaning() { return template('meaning'); },
    get tasks() { return template('tasks'); },
    get delivery() { return template('delivery'); },
  };
  return coreSeedDuePlanSections(text, holds, templates);
}

export function dueBlocks(kitRoot, record, kind, holds) {
  return coreDueBlocks(templateOf(kitRoot, record, kind), entryDef(kitRoot, record, kind), holds);
}
export const dueBlocksOf = (kitRoot, plan, kitText = false) => plan?.ratings?.present
  ? coreDueBlocksOf(plan, kitText, entryDef(kitRoot, 'plan', 'tasks'), templateOf(kitRoot, 'plan', 'tasks')) : null;

export function templateConditionProblems(kitRoot) {
  const entries = [], doc = load(kitRoot);
  for (const r of doc.information) for (const e of r.entries ?? []) {
    let def; try { def = entryDef(kitRoot, r.id, e.name); } catch { def = null; }
    entries.push({record: r.id, kind: e.name, def});
    if (r.id === 'plan' && existsSync(join(kitRoot, 'records', 'change.md')) && existsSync(join(kitRoot, 'records', 'plan.md'))) {
      const legacy = readFileSync(join(kitRoot, 'records', 'plan.md'), 'utf8').replace(/\r\n/g, '\n').split('\n');
      const kind = legacy.findIndex(l => l.trim() === `## Entry kind: ${e.name}`);
      if (kind >= 0) {
        let i = kind + 1;
        while (i < legacy.length && !/^\s*(`{3,}|~{3,})/.test(legacy[i]) && !/^## /.test(legacy[i])) i++;
        const open = legacy[i]?.match(/^\s*(`{3,}|~{3,})/);
        if (open) {
          let j = i + 1; while (j < legacy.length && !(legacy[j].trim().startsWith(open[1]) && /^\s*[`~]+\s*$/.test(legacy[j]))) j++;
          entries.push({record: r.id, kind: e.name, def: coreEntryDef(r.id, e.name, r, legacy.slice(i + 1, j).join('\n').trimEnd())});
        }
      }
    }
  }
  return coreTemplateConditionProblems(entries);
}

export function newEntry(kitRoot, record, kind, header = {}, options = {}) {
  const def = entryDef(kitRoot, record, kind);
  return coreNewEntry({keys: headerKeys(kitRoot), def, templateText: templateOf(kitRoot, record, kind),
    questions: reviewQuestions(def) ? questionsOf(kitRoot, def.kind) : new Map()}, header, options);
}

export function validateEntry(kitRoot, entry, holds) {
  const value = k => (entry.header.find(h => h.key === k)?.value ?? '').trim();
  let def = null, defError = null;
  try { def = entryDef(kitRoot, value('record'), value('kind')); } catch (e) { defError = e; }
  return coreValidateEntry(entry, holds, {keys: headerKeys(kitRoot), def, defError,
    questions: def && reviewQuestions(def) ? questionsOf(kitRoot, def.kind) : new Map()});
}
