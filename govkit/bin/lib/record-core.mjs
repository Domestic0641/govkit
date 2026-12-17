// Pure record kinds, text composition, ledger validation and gate decisions from record-cmd.mjs. No I/O imports.
import {parseLedger, sectionsOf, answerOf, SHORT_SECTIONS} from './records-core.mjs';
import {hv, setHeader} from './target-core.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {NAME} from './paths.mjs';

export const PURPOSE_FIELDS = ['What it is', 'Why it exists', 'Who uses it, and for what', 'Scope', 'Success'];
// The ledger kinds: the name `record` takes → [record, entry kind, the file of the draft].
export const LEDGER = {
  approval: ['plan-ledger', 'approval'], 'plan-review': ['plan-ledger', 'plan-review'], recheck: ['plan-ledger', 'plan-review'], evidence: ['plan-ledger', 'evidence'],
  'delivery-review': ['plan-ledger', 'delivery-review'], completion: ['plan-ledger', 'completion'], 'intent-approval': ['governance-ledger', 'approval'],
  question: ['research', 'question'], report: ['research', 'report'], note: ['research', 'note'],
};
export const KINDS = [...Object.keys(LEDGER), 'item', 'purpose', 'plan', 'follow-up'];
// A delivery review's short re-check keeps the command's two mechanical sections before the short judgment sections.
export const DELIVERY_SHORT_SECTIONS = ['## Proofs run', '## Mechanical check', ...SHORT_SECTIONS];
export const DRAFT_FILE = /^(item|purpose)\.([a-z0-9][a-z0-9-]*)\.md$/;
export const fileOf = (kind, id) => kind === 'item' || kind === 'purpose' ? `${kind}.${id}.md` : kind === 'plan' ? 'change.md' : `${LEDGER[kind][0]}.${LEDGER[kind][1]}.md`;
// The kind (and id) a draft file is submitted as.
export function kindOfFile(file) {
  const m = DRAFT_FILE.exec(file);
  if (m) return {kind: m[1], id: m[2]};
  if (file === 'change.md' || file === 'plan.md') return {kind: 'plan'};
  const k = Object.entries(LEDGER).find(([n, [r, e]]) => n !== 'recheck' && `${r}.${e}.md` === file);
  return k ? {kind: k[0]} : null;
}
export const submitLine = (name, file) => { const k = kindOfFile(file); return k ? `govkit record submit ${name} ${k.kind}${k.id ? ` --id ${k.id}` : ''}` : null; };

export const bad = (code, text, cls = 'retry-safe') => refuse(code, cls, text, NOTHING_WRITTEN);
export const followName = name => { if (name !== '-' && !NAME.test(name)) throw bad('bad-name', `"${name}" is neither a plan's name nor "-" for direct work.`); };

// ---- what is wrong, with its fix. A row is one section or one header field: {name, status, field?, key?, section?, label?, unnamed?}.
// status: `ok`, `missing`, `still the template's text`, or `wrong: <why>`. Every row that is not ok prints its status, the instruction
// of that section or field (the text `record new` printed), and the command that answers it.
export const STILL = "still the template's text", PLACEHOLDER = /still holds the placeholder|a placeholder is still/;
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const countOf = rows => { const bad = rows.filter(r => r.status !== 'ok'), f = bad.filter(r => r.field).length; return [bad.length - f && plural(bad.length - f, 'section'), f && plural(f, 'field')].filter(Boolean).join(', '); };
// Problems ({name, what, ...row properties}) put into the rows of the same name; one with no row of its name is a row of its own.
export function merge(rows, problems) {
  for (const {name, what, ...o} of problems) {
    const r = rows.find(x => x.name === name), status = PLACEHOLDER.test(what) ? STILL : `wrong: ${what}`;
    if (!r) rows.push({name, status, ...o});
    else if (r.status === 'ok' || r.status === STILL) r.status = r.status === STILL ? STILL : status;
    else if (r.status.startsWith('wrong: ') && !r.status.includes(what)) r.status += `; ${what}`;
  }
  return rows;
}
export const unquoted = t => t.replace(/ \(written by the command\)$/, '').replace(/^<(.*)>$/s, '$1');
export const idArg = id => id ? ` --id ${id}` : '';
export const answerCommand = cmd => `edit the draft, then govkit record submit ${cmd}`;
// The lines for the rows: every row, or only those not ok; each one not ok followed by its instruction and the command that answers it.
export function rowLinesFor({name, kind, rows, all = true, cmd = name}, instructionOf = () => '') {
  const out = [];
  for (const r of rows) {
    if (r.status === 'ok') { if (all) out.push(`${r.name}: ok`); continue; }
    out.push(`${r.name}: ${r.status}`);
    const say = instructionOf(r);
    if (say) out.push(`  instruction: ${say.split('\n').join('\n    ')}`);
    out.push(`  answer: ${answerCommand(cmd)}`);
  }
  return out;
}

// A short re-check entry: the review's header with reviewer "same context", and the short sections.
// A delivery-review re-check also keeps the command's Proofs run and Mechanical check sections.
export function recheckTextFrom(text, {delivery = false, shortBody = '', reviewer = ''} = {}) {
  const head = text.slice(0, text.indexOf('\n## '));
  let kind = ''; try { kind = hv(parseLedger(text).entries[0], 'kind'); } catch { /* absent */ }
  if (!delivery && kind !== 'delivery-review') return `${setHeader(head, 'reviewer', reviewer)}\n\n${shortBody}\n`;
  const secs = sectionsOf(text.slice(text.indexOf('\n## ') + 1));
  const keep = ['## Proofs run', '## Mechanical check'].map(h => { const s = secs.find(x => x.heading === h); return s ? [s.heading, ...s.lines].join('\n').replace(/\n+$/, '') : h; });
  return `${setHeader(head, 'reviewer', reviewer)}\n\n${[...keep, shortBody].join('\n\n')}\n`;
}

// A review draft that holds the short sections of a re-check in the planner's context.
export const headsOfText = text => sectionsOf(text.slice(text.indexOf('\n\n') + 1)).map(x => x.heading);
export const sameReviewer = text => /^reviewer: same context/m.test(text);
export const isPlanShort = text => sameReviewer(text) && JSON.stringify(headsOfText(text)) === JSON.stringify(SHORT_SECTIONS);
export const isDeliveryShort = text => sameReviewer(text) && JSON.stringify(headsOfText(text)) === JSON.stringify(DELIVERY_SHORT_SECTIONS);
export const isShort = text => isPlanShort(text) || isDeliveryShort(text);

// The ledger validation of an entry, allowing the delivery-review short re-check's Proofs run and Mechanical check sections.
export function validateLedgerEntryWith(validate, entry, holds) {
  const kind = hv(entry, 'kind'), secs = sectionsOf(entry.body), heads = secs.map(x => x.heading);
  const deliveryShort = kind === 'delivery-review' && /^same context\b/.test(hv(entry, 'reviewer')) && JSON.stringify(heads) === JSON.stringify(DELIVERY_SHORT_SECTIONS);
  if (!deliveryShort) return validate(entry, holds);
  const body = secs.filter(x => !['## Proofs run', '## Mechanical check'].includes(x.heading)).map(x => [x.heading, ...x.lines].join('\n')).join('\n');
  const out = validate({...entry, body}, holds);
  for (const h of ['## Proofs run', '## Mechanical check']) {
    const s = secs.find(x => x.heading === h);
    if (!s || answerOf(s.lines) === '') out.push(`entry ${entry.number ?? '?'}: section "${h}" is empty`);
  }
  return out;
}

export const FOLLOW_SECTIONS = ['Why it matters', 'What was seen', 'Possible approach', 'Not checked'];
export const WHO = {owner: 'confirmed by owner', proof: 'confirmed by proof'};

// The reviewer line of a review made in the calling context: the model of the session, or "model unknown".
export const reviewerLineFrom = model => `same context · ${model ?? 'model unknown'}`;

// ---- the route's gate: pure receipt checks and the refusal text
export const gateNeedsValidation = (receipt, text, sha1Fn) => !receipt || receipt.sha1 !== sha1Fn(text);
export const receiptOfResult = (got, id) => ({label: got.label, id, complete: got.complete, left: got.rows.filter(x => x.status !== 'ok')});
export const gateRefusal = (problems, tail) => refuse('record-incomplete', 'retry-safe', `${problems.length === 1 ? 'a record is' : `${problems.length} records are`} incomplete.\n${problems.join('\n')}\nGive each what it asks, then take the route again.`, tail);
