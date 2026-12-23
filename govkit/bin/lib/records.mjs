// Entries of a ledger file. A ledger file is an optional title block, then entries separated by a line that is exactly
// `---` with a blank line on each side. An entry is a header block of `key: value` lines, starting with `entry: <n>`,
// then a blank line, then the body in Markdown. Writing a parsed ledger back gives the same bytes.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {templateOf} from './render.mjs';
import {planLedger} from './paths.mjs';
import {roundsSince as coreRoundsSince} from './finding-core.mjs';
import {
  withoutInstructions, parseLedger,
  entryDef as coreEntryDef,
  seedDuePlanSections as coreSeedDuePlanSections,
  newEntry as coreNewEntry, validateEntry as coreValidateEntry,
} from './records-core.mjs';
export {
  SEP, COMMAND_MARK, isInstruction, withoutInstructions, parseLedger, serializeLedger, REQUIRED, dueText,
  sharedGuidance, appendEntry, appendOnly,
} from './records-core.mjs';

const KEY = /^([a-z][a-z-]*):(?: (.*))?$/s;
const headerKeys = kitRoot => readFileSync(join(kitRoot, 'records', 'header.md'), 'utf8').replace(/\r\n/g, '\n').split('\n').filter(l => KEY.test(l)).map(l => KEY.exec(l)[1]);

// ---- the definition of one kind of entry, from its template
export function entryDef(kitRoot, record, kind) {
  const info = load(kitRoot).information.find(i => i.id === record);
  return coreEntryDef(record, kind, info, templateOf(kitRoot, record, kind));
}


export function seedDuePlanSections(kitRoot, text, holds) {
  const template = kind => ({text: templateOf(kitRoot, 'plan', kind), def: entryDef(kitRoot, 'plan', kind)});
  return coreSeedDuePlanSections(text, holds, {get meaning() { return template('meaning'); }, get tasks() { return template('tasks'); }});
}

export function newEntry(kitRoot, record, kind, header = {}, options = {}) {
  const def = entryDef(kitRoot, record, kind);
  return coreNewEntry({keys: headerKeys(kitRoot), def, templateText: templateOf(kitRoot, record, kind)}, header, options);
}

export function validateEntry(kitRoot, entry, holds) {
  const value = k => (entry.header.find(h => h.key === k)?.value ?? '').trim();
  let def = null, defError = null;
  try { def = entryDef(kitRoot, value('record'), value('kind')); } catch (e) { defError = e; }
  return coreValidateEntry(entry, holds, {keys: headerKeys(kitRoot), def, defError});
}

// Validate a ledger draft text directly (no receipt cache): strips instructions and runs validateEntry on each entry.
export function validateDraft(kitRoot, text, holds = null) {
  const clean = withoutInstructions(String(text ?? ''));
  let parsed;
  try { parsed = parseLedger(clean); } catch (e) { return {complete: false, problems: [String(e.message).split('\n')[0]], rows: [{name: '(the draft)', status: `wrong: ${String(e.message).split('\n')[0]}`, unnamed: true}], text: clean}; }
  if (!parsed.entries.length) return {complete: false, problems: ['draft has no entry'], rows: [{name: '(the draft)', status: 'missing', unnamed: true}], text: clean};
  const problems = parsed.entries.flatMap(e => validateEntry(kitRoot, e, holds));
  const rows = problems.map(m => ({name: '(the draft)', status: `wrong: ${m}`, unnamed: true}));
  return {complete: problems.length === 0, problems, rows, text: clean};
}

// Read-only ledger state shared by the routes and findings: the ledger text of a plan and the rounds counted from it.
export const readLedger = (repo, plan) => { try { return readFileSync(join(repo, planLedger(plan)), 'utf8'); } catch { return ''; } };
export const roundsSince = text => coreRoundsSince(parseLedger, text);
