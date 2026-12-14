// `govkit record new | show | submit`: one mechanism for every record. `new` makes the draft with its instructions, the agent
// submits its answers, the command checks the structure and gives a receipt, and a route is refused while a record it commits has no
// complete receipt (the gate). Only structure is checked: that a section is answered, that what it names exists, that a cell is filled.
import {existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {templateOf, projectPlanning} from './render.mjs';
import {newEntry, entryDef, parseLedger, validateEntry, sectionsOf, answerOf, withoutInstructions, isInstruction, sectionsFor, dueOf, dueBlocksOf, sharedGuidance, SHORT_SECTIONS, OPTIONAL} from './records.mjs';
import {footEntry} from './foot.mjs';
import {planFile, itemFile, planLedger} from './paths.mjs';
import {readRecord} from './store.mjs';
import {inCommand, readAt, commitOf, git} from './git-store.mjs';
import {recordedCheck, fillDelivery} from './deliver.mjs';
import {parsePlan, checkPlan, checkPlanRefs, follows, tasksPartProblem, planLevel, LEVELS, placeholderIn, renumberSteps, realizesOf, taskSummary, PLAN_FORMAT} from './plan.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, shortRef, planText, requirementsAt, capabilityNames, readItem, templatePlaceholders, projectItems, kitTextOf} from './inputs.mjs';
import {checkItem, checkItems, itemNotes, dropInstructionLines} from './plan.mjs';
import {purposeField, draft, DRAFT_FILE, restoreFoot} from './items.mjs';
import {scenarioRows} from './complete.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {heldBy, remember} from './session.mjs';
import {draftPlan, holdsOfDraft, kitProofOf, planFormatOf} from './action.mjs';
import {checkTarget, seenInOf, commitFollowUp, followUpsOf} from './follow-up.mjs';
import {NAME, CHANGE_PREFIX} from './paths.mjs';
import {sessionModel} from './measure.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart, sha1, collapse, setHeader, hv, ensureExcluded, hasBranch} from './target.mjs';

const PURPOSE_FIELDS = ['What it is', 'Why it exists', 'Who uses it, and for what', 'Scope', 'Success'];
// The ledger kinds: the name `record` takes → [record, entry kind, the file of the draft].
const LEDGER = {
  approval: ['plan-ledger', 'approval'], 'plan-review': ['plan-ledger', 'plan-review'], recheck: ['plan-ledger', 'plan-review'], evidence: ['plan-ledger', 'evidence'],
  'delivery-review': ['plan-ledger', 'delivery-review'], completion: ['plan-ledger', 'completion'], 'intent-approval': ['governance-ledger', 'approval'],
  question: ['research', 'question'], report: ['research', 'report'], note: ['research', 'note'],
};
export const KINDS = [...Object.keys(LEDGER), 'item', 'purpose', 'plan', 'follow-up'];
// A delivery review's short re-check keeps the command's two mechanical sections before the short judgment sections.
const DELIVERY_SHORT_SECTIONS = ['## Proofs run', '## Mechanical check', ...SHORT_SECTIONS];
const fileOf = (kind, id) => kind === 'item' || kind === 'purpose' ? `${kind}.${id}.md` : kind === 'plan' ? 'plan.md' : `${LEDGER[kind][0]}.${LEDGER[kind][1]}.md`;
// The kind (and id) a draft file is submitted as.
export function kindOfFile(file) {
  const m = DRAFT_FILE.exec(file);
  if (m) return {kind: m[1], id: m[2]};
  if (file === 'plan.md') return {kind: 'plan'};
  const k = Object.entries(LEDGER).find(([n, [r, e]]) => n !== 'recheck' && `${r}.${e}.md` === file);
  return k ? {kind: k[0]} : null;
}
export const submitLine = (name, file) => { const k = kindOfFile(file); return k ? `govkit record submit ${name} ${k.kind}${k.id ? ` --id ${k.id}` : ''}` : null; };

const bad = (code, text, cls = 'retry-safe') => refuse(code, cls, text, NOTHING_WRITTEN);
function where(ctx, name) {
  const {repo} = ctx, t = targetOf(name), stage = stageOf(repo, t);
  checkout(repo, t, NOTHING_WRITTEN, stage);
  const dir = draftDir(repo, t, stage);
  return {t, stage, dir, started: readStart(dir)};
}
// The kinds that have a draft now, for a message; what `start` made and `record new` made since.
function draftKinds(ctx, name) {
  try {
    const {stage, dir, started} = where(ctx, name), kinds = (started ? draftFiles(started, dir, stage) : []).map(kindOfFile).filter(Boolean).map(k => k.kind + (k.id ? ` --id ${k.id}` : ''));
    return kinds.length ? `; the kinds with a draft now: ${kinds.join(', ')}` : '; no kind has a draft now';
  } catch { return ''; }
}
const checkKind = (kind, ctx, name) => { if (!KINDS.includes(kind)) throw bad('bad-kind', `"${kind}" is not a record kind; the kinds are ${KINDS.join(', ')}${draftKinds(ctx, name)}.`); };

// ---- what is wrong, with its fix. A row is one section or one header field: {name, status, field?, key?, section?, label?, unnamed?}.
// status: `ok`, `missing`, `still the template's text`, or `wrong: <why>`. Every row that is not ok prints its status, the instruction
// of that section or field (the text `record new` printed), and the command that answers it.
const STILL = "still the template's text", PLACEHOLDER = /still holds the placeholder|a placeholder is still/;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const countOf = rows => { const bad = rows.filter(r => r.status !== 'ok'), f = bad.filter(r => r.field).length; return [bad.length - f && plural(bad.length - f, 'section'), f && plural(f, 'field')].filter(Boolean).join(', '); };
// Problems ({name, what, ...row properties}) put into the rows of the same name; one with no row of its name is a row of its own.
function merge(rows, problems) {
  for (const {name, what, ...o} of problems) {
    const r = rows.find(x => x.name === name), status = PLACEHOLDER.test(what) ? STILL : `wrong: ${what}`;
    if (!r) rows.push({name, status, ...o});
    else if (r.status === 'ok' || r.status === STILL) r.status = r.status === STILL ? STILL : status;
    else if (r.status.startsWith('wrong: ') && !r.status.includes(what)) r.status += `; ${what}`;
  }
  return rows;
}
const unquoted = t => t.replace(/ \(written by the command\)$/, '').replace(/^<(.*)>$/s, '$1');
// The instruction of each field of a ledger entry: the template's line `key: <what>`, else the header's.
function fieldTexts(kitRoot, record, entry) {
  const out = {};
  for (const text of [readFileSync(join(kitRoot, 'records', 'header.md'), 'utf8'), templateOf(kitRoot, record, entry)])
    for (const l of text.split('\n')) { if (/^## /.test(l)) break; const m = /^([a-z][a-z-]*): (<.*>.*)$/.exec(l); if (m) out[m[1]] = unquoted(m[2]); }
  return out;
}
// The instruction of each heading, of any level, of a template, and of the labelled lines before its first heading (`> Review: …`).
// Headings with a placeholder name are keyed `Capability` (a capability section) and `task` (a task); a `# <title: …>` line is `Title`.
function templateNotes(kitRoot, record, entry) {
  const out = {}; let cur = null, keys = [];
  for (const l of templateOf(kitRoot, record, entry).split('\n')) {
    const h = /^(#{1,6}) (.*)$/.exec(l);
    if (h) {
      cur = h[1] === '#' ? 'Title' : /^Capability: /.test(h[2]) ? 'Capability' : /^<n>\./.test(h[2]) ? 'task' : h[2]; keys = [];
      out[cur] = h[1] === '#' ? [unquoted(h[2]).replace(/^title: /, '')] : [];
    } else if (isInstruction(l)) {
      const t = l.slice(2), k = cur === null && /^([A-Z][a-z]+(?:, [A-Z][a-z]+)*): (.*)$/.exec(t);
      if (k) { keys = k[1].split(', '); for (const key of keys) out[key] = out[key]?.length ? [...out[key], k[2]] : [k[2]]; }
      else if (keys.length) for (const key of keys) out[key].push(t);
      else if (cur) out[cur].push(t);
    }
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('\n').trim()]).filter(([, v]) => v));
}
function instructionOf(ctx, kind, r) {
  const {kitRoot} = ctx;
  if (r.unnamed) return '';
  if (kind in LEDGER) {
    const [record, entry] = LEDGER[kind];
    if (r.field) return fieldTexts(kitRoot, record, entry)[r.key] ?? '';
    return (kind === 'recheck' ? shortInstructions(kitRoot)[`## ${r.name}`] : entryDef(kitRoot, record, entry).guidance[`## ${r.name}`] ?? shortInstructions(kitRoot)[`## ${r.name}`]) ?? '';
  }
  const at = kind === 'item' ? [['items', 'item']] : kind === 'purpose' ? [['capability', 'purpose']] : kind === 'plan' ? [['plan', 'meaning'], ['plan', 'tasks']] : [['follow-ups', 'follow-up']];
  const key = r.label ?? r.key ?? r.name;
  for (const [rec, ent] of at) { const v = templateNotes(kitRoot, rec, ent)[key]; if (v) return v; }
  return r.field ? fieldTexts(kitRoot, 'items', 'item')[r.key] ?? '' : '';
}
const idArg = id => id ? ` --id ${id}` : '';
const answerCommand = cmd => `edit the draft, then govkit record submit ${cmd}`;
// The lines for the rows: every row, or only those not ok; each one not ok followed by its instruction and the command that answers it.
export function rowLines(ctx, {name, kind, rows, all = true, cmd = name}) {
  const out = [];
  for (const r of rows) {
    if (r.status === 'ok') { if (all) out.push(`${r.name}: ok`); continue; }
    out.push(`${r.name}: ${r.status}`);
    const say = instructionOf(ctx, kind, r);
    if (say) out.push(`  instruction: ${say.split('\n').join('\n    ')}`);
    out.push(`  answer: ${answerCommand(cmd)}`);
  }
  return out;
}

// ---- what a draft shows: its fields and its sections with their instructions
// The header keys the command writes (header.md) and the template's own.
const commandKeys = (kitRoot, record, entry) => [...`${readFileSync(join(kitRoot, 'records', 'header.md'), 'utf8')}\n${templateOf(kitRoot, record, entry)}`.matchAll(/^([a-z][a-z-]*):.*\(written by the command\)/gm)].map(m => m[1]);
// `instr`: print each section's instruction (the first time a kind is made in a session, or when asked); else the headings only.
function describe(ctx, {name, kind, id, path, only, instr = true, submit = true}) {
  const {kitRoot} = ctx, text = readFileSync(path, 'utf8'), out = [`record: ${kind}${id ? ` ${id}` : ''} for ${name}`, `draft: ${path}`], show = only === 'show';
  if (kind in LEDGER) {
    const [record, entry] = LEDGER[kind], def = entryDef(kitRoot, record, entry), e = parseLedger(text).entries[0];
    const short = kind === 'recheck' || (def.kind === 'delivery-review' ? isDeliveryShort(text) : isPlanShort(text)), secs = sectionsOf(e?.body ?? ''), ins = fieldTexts(kitRoot, record, entry), cmd = commandKeys(kitRoot, record, entry);
    const heads = short ? (def.kind === 'delivery-review' ? DELIVERY_SHORT_SECTIONS : SHORT_SECTIONS) : sectionsFor(kitRoot, def, e && hv(e, 'level'), holdsOfDraft(ctx.repo, targetOf(name), fileOf(kind)));
    const empty = ['summary', ...def.keys].filter((k, i, all) => all.indexOf(k) === i && !cmd.includes(k) && !OPTIONAL.includes(k) && e && (hv(e, k) === '' || /<[^<>]+>/.test(hv(e, k))));
    if (cmd.length) out.push(`filled by the command (leave them): ${cmd.join(', ')}`);
    if (empty.length && instr) out.push('fields to fill:', ...empty.map(k => `- ${k}: ${ins[k] ?? ''}`));
    else if (empty.length) out.push(`fields to fill: ${empty.join(', ')}`);
    if (instr) out.push('shared:', ...sharedGuidance(heads).map(l => `- ${l}`));
    out.push('sections:');
    for (const h of heads) {
      const s = secs.find(x => x.heading === h), answered = s && answerOf(s.lines) !== '', say = short ? shortInstructions(kitRoot)[h] : def.guidance[h];
      out.push('', h);
      if (def.commandFilled.has(h)) out.push('(the command fills it)');
      else if (answered && (show || !instr)) out.push(...s.lines.filter(l => !isInstruction(l)).join('\n').trim().split('\n'));
      else if (instr) out.push(`instruction: ${say}`.split('\n').join('\n  '));
      else out.push('(not answered)');
    }
  } else {
    // `record show` prints the draft; otherwise its section names, with their instructions when `instr` (the path above is where the text is).
    if (show) out.push(instr ? text : withoutInstructions(text));
    else out.push('sections:', ...text.split('\n').filter(l => /^#{1,6} /.test(l) || (instr && isInstruction(l))));
  }
  if (!instr && !show) out.push('', `instructions as before: govkit record show ${name} ${kind}${id ? ` --id ${id}` : ''} --instructions`);
  if (!show && submit) out.push('', `submit: ${kind === 'follow-up' ? `govkit record submit ${name} follow-up` : submitLine(name, fileOf(kind, id))}`);
  return out.join('\n') + '\n';
}
// Once for each kind (and level) in a session: the full instructions the first time; later the headings and a pointer.
function firstTime(ctx, kind, level) {
  const key = level ? `${kind}:${level}` : kind, held = heldBy(ctx).instructions?.[key];
  if (held === 'given') return false;
  remember(ctx, 'instructions', key, 'given');
  return true;
}
// The instructions of the short re-check, from the second block of the plan-review template.
const shortBlock = kitRoot => {
  const text = readFileSync(join(kitRoot, 'records', 'plan-ledger.md'), 'utf8'), at = text.indexOf('## Entry kind: plan-review'), end = text.indexOf('## Entry kind:', at + 1);
  return [...text.slice(at, end < 0 ? undefined : end).matchAll(/^```\n([\s\S]*?)\n```$/gm)][1]?.[1] ?? '';
};
function shortInstructions(kitRoot) {
  const out = {}; let cur = null;
  for (const l of shortBlock(kitRoot).split('\n')) { if (/^## /.test(l)) { cur = l; out[cur] = []; } else if (cur && isInstruction(l)) out[cur].push(l.slice(2)); }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join('\n')]));
}

// The mechanical check a delivery review consumes: the start's own for this commit, else a check recorded in the plan's ledger,
// read as history. Record creation never starts, waits for or replaces a check; with neither, the section stays unanswered and
// the gate refuses it as missing or explicitly pending, so nothing can be recorded as proof.
function mechanical(ctx, t, started, dir) {
  try {
    const {repo} = ctx, head = commitOf(repo, 'HEAD'), held = started?.deliverCheck;
    if (held && held.head === head) return held;
    const es = parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries;
    const e = [...es].reverse().find(x => hv(x, 'kind') === 'delivery-review'), r = e ? recordedCheck(e) : null;
    return r ? {head, state: r.state, proofs: r.proofs, mech: r.mech, openLines: [], text: `# Mechanical delivery check: plan ${t.name}\n\n## Proofs run\n\n${r.proofs}\n\n## Mechanical check\n\n${r.mech}\n`} : null;
  } catch { return null; }
}
// ---- record new
export const recordNew = (...a) => inCommand(() => recordNewRun(...a));
function recordNewRun(ctx, o) {
  const {repo, kitRoot, env} = ctx, {name, kind} = o;
  if (kind === undefined) return newAll(ctx, o);
  checkKind(kind, ctx, name);
  if (kind === 'follow-up') return followNew(ctx, o);
  const w = where(ctx, name), {t, stage, dir} = w;
  if (kind === 'item' || kind === 'purpose') {
    if (o.id === undefined) throw bad('bad-name', `a ${kind} is made with --id <${kind === 'item' ? 'item id' : 'capability'}>.`);
    const r = draft(ctx, {name, kind, id: o.id});
    return {output: r.output + describe(ctx, {name, kind, id: o.id, path: r.path, instr: firstTime(ctx, kind)}), path: r.path};
  }
  if (kind === 'plan') {
    const p = join(repo, planFile(t.name));
    if (stage === 'open' && existsSync(p))
      return {output: `record: plan for ${name}\nplan file: ${p}\nThe Meaning is approved; write the tasks in this file (its Tasks section carries the instructions), then submit: govkit record submit ${name} plan\n`, path: p};
    if (o.items === undefined) throw bad('bad-items', 'a plan is made with --items <id>[,<id>].');
    return {output: draftPlan(ctx, {name, items: o.items}).output, path: join(dir, 'plan.md')};
  }
  const started = w.started;
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}, then govkit record new ${t.name} ${kind}.`);
  const [record, entry] = LEDGER[kind], file = fileOf(kind), path = join(dir, file);
  const a = load(kitRoot).actions.find(x => x.id === started.action);
  if (!a?.records.some(r => r.id === record && r.entry === entry)) {
    const owner = load(kitRoot).actions.filter(x => x.records.some(r => r.id === record && r.entry === entry)).map(x => x.id);
    throw bad('not-started', `${kind} is written in ${owner.join(' or ') || 'no action'}, and ${started.action} is started for ${t.label}; run govkit start ${owner[0] ?? '<action>'} ${t.name} first.`);
  }
  if (record === 'plan-ledger' && stage !== 'open') throw bad('not-open', `the plan's ledger exists once the change is open; ${kind} comes after the owner's yes to the Meaning.`);
  if (kind === 'plan-review' && o.level === 'recheck') return recordNew(ctx, {...o, kind: 'recheck', level: undefined});
  const level = kind === 'plan-review' || kind === 'recheck' ? (kind === 'recheck' ? 'recheck' : o.level ?? planLevel(planText(repo, t.name) ?? '')) : undefined;
  if (level !== undefined && level !== 'recheck' && !LEVELS.includes(level)) throw bad('bad-level', `the level is one of ${LEVELS.join(', ')}, or recheck.`);
  const tracked = started.drafts?.[file], untouched = !existsSync(path) || (tracked && sha1(readFileSync(path, 'utf8')) === tracked.sha1);
  if (existsSync(path) && !untouched) {
    if (o.level !== undefined || o.task !== undefined) throw bad('draft-exists', `the draft ${path} holds answers already; edit it, or delete it to make it again.`);
  } else {
    const rawLevel = level === 'recheck' ? 'check' : level, due = holdsOfDraft(repo, t, file, true);   // before the change is open: the conditions known now, kept with the draft
    let text = newEntry(kitRoot, record, entry, {action: started.action, route: 'pending', date: today(), session: sessionOf(env), base: shortRef(repo, defaultOrHead(repo)), ...(record === 'plan-ledger' ? {plan: t.name} : {}), ...(entry === 'plan-review' ? {level: rawLevel} : {}), ...(o.task !== undefined ? {task: String(o.task)} : {})}, {holds: due});
    if (level === 'recheck') text = recheckText(ctx, text); else text = prefill(ctx, t, entry, text, {task: o.task});
    if (entry === 'delivery-review') text = fillDelivery(text, mechanical(ctx, t, started, dir));
    if (tracked && existsSync(path) && text !== readFileSync(path, 'utf8') && !tracked) throw bad('draft-exists', `the draft ${path} exists.`);
    writeFileSync(path, text);
    updateStart(dir, cur => ({...cur, drafts: {...(cur.drafts ?? {}), [file]: {path, sha1: sha1(text), ...(stage !== 'open' ? {holds: due} : {})}}, ...(cur.receipts?.[file] ? {receipts: Object.fromEntries(Object.entries(cur.receipts).filter(([f]) => f !== file))} : {})}));
  }
  const e = parseLedger(readFileSync(path, 'utf8')).entries[0];
  return {output: describe(ctx, {name, kind, path, instr: firstTime(ctx, kind, level === 'recheck' ? undefined : hv(e, 'level') || undefined)}), path};
}
// ---- what `start` prints of the records: each draft the command made, with its fields and sections (the instructions once for each kind in a
// session), the records that wait on a choice with the exact line that makes them, and the one submit command.
export function startRecords(ctx, t, dir, started, planning) {
  const {kitRoot} = ctx, name = t.name, doc = load(kitRoot), a = planning ? projectPlanning(doc, planning) : doc.actions.find(x => x.id === started.action);
  const files = Object.keys(started.drafts ?? {}).filter(f => kindOfFile(f) && f !== 'plan.md' && existsSync(join(dir, f))), out = ['# Drafts', ''];
  if (!files.length) out.push('The command made no draft for this action.', '');
  for (const f of files) {
    const k = kindOf(dir, f), e = k.kind in LEDGER ? parseLedger(readFileSync(join(dir, f), 'utf8')).entries[0] : null;
    out.push(describe(ctx, {name, kind: k.kind, id: k.id, path: join(dir, f), instr: firstTime(ctx, k.kind, k.kind === 'recheck' ? undefined : e && hv(e, 'level') || undefined), submit: false}).replace(/\n+$/, ''), '');
  }
  const made = new Set(Object.keys(started.drafts ?? {})), kindOfRecord = r => Object.entries(LEDGER).find(([, v]) => v[0] === r.id && v[1] === r.entry)?.[0] ?? r.entry;
  const later = (a?.records ?? []).filter(r => !made.has(`${r.id}.${r.entry}.md`) && !(r.id === 'plan-ledger' && started.stage !== 'open') && !(r.id === 'plan' && started.stage === 'open') && !(r.id === 'governance-ledger' && started.stage === 'open' && planning?.phase !== 2)).map(r => {
    const k = kindOfRecord(r);
    return r.entry === 'purpose' ? `- a purpose: govkit record new ${name} purpose --id <capability>` : r.entry === 'item' ? `- an item: govkit record new ${name} item --id <id>`
      : r.id === 'plan' ? (r.entry === 'meaning' ? `- the plan: govkit record new ${name} plan --items <id>[,<id>]` : null) : r.id === 'research' ? `- research ${r.entry}: govkit record new ${name} ${r.entry}`
      : k in LEDGER ? `- ${k}: govkit record new ${name} ${k}` : null;
  }).filter(Boolean);
  if ([...made].some(f => f === 'plan-ledger.plan-review.md')) later.push(`- another level of the plan review: govkit record new ${name} plan-review --level <check|review|challenge|recheck>`);
  if (later.length) out.push('Made when you choose (each prints its sections and instructions):', ...later, '');
  out.push(`Answer them, then submit them all: govkit record submit ${name}   Nothing is committed until the route.`);
  return out.join('\n') + '\n';
}
// ---- every record of the started action at once: `record new <name>` and `record show <name>` with no kind
const kindsOfStart = (ctx, name) => {
  const {t, stage, dir, started} = where(ctx, name);
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}.`);
  return {t, stage, dir, started, files: draftFiles(started, dir, stage)};
};
// What each file of the draft folder is submitted as: a plan-review draft that holds the short sections of a re-check is a `recheck`.
const kindOf = (dir, file) => { const k = kindOfFile(file); return k.kind === 'plan-review' && isPlanShort(readFileSync(join(dir, file), 'utf8')) ? {...k, kind: 'recheck'} : k; };
function newAll(ctx, o) {
  const {name} = o, {dir, started, files} = kindsOfStart(ctx, name), ledger = files.filter(f => !DRAFT_FILE.test(f) && f !== 'plan.md');
  const out = [`records of ${started.action} for ${started.target}: ${ledger.map(f => kindOf(dir, f).kind).join(', ') || 'none'}`, ''];
  for (const f of ledger) { const k = kindOf(dir, f), r = recordNew(ctx, {name, kind: k.kind}); out.push(r.output.replace(/\nsubmit: .*\n$/s, '\n')); }
  const own = files.filter(f => !ledger.includes(f)).map(f => submitLine(name, f).replace(/^govkit record submit \S+ /, ''));
  out.push(`${own.length ? `Already begun, and submitted with the rest: ${own.join(', ')}.\n` : ''}Items, purposes and the plan are made one at a time: govkit record new ${name} item --id <id> | purpose --id <capability> | plan --items <id>.`,
    `Answer them, then submit them all: govkit record submit ${name}`);
  return {output: out.join('\n') + '\n'};
}
function showAll(ctx, {name}) {
  const {t, stage, dir, started, files} = kindsOfStart(ctx, name), out = [`records of ${started.action} for ${started.target}:`];
  for (const f of files) {
    const k = kindOf(dir, f), path = k.kind === 'plan' && stage === 'open' ? join(ctx.repo, planFile(t.name)) : join(dir, f);
    if (!existsSync(path)) continue;
    const text = readFileSync(path, 'utf8'), kind = k.kind;
    const rows = (kind in LEDGER ? analyseLedger(ctx, {t, kind, text, stage, dir}) : kind === 'plan' ? analysePlan(ctx, {t, stage, text, dir}) : analyseItem(ctx, {t, kind, id: k.id, text, dir})).rows, left = rows.filter(r => r.status !== 'ok');
    out.push(`- ${kind}${k.id ? ` ${k.id}` : ''}: ${left.length ? `incomplete: ${left.map(r => r.name).join(', ')}` : 'complete'}`);
  }
  out.push(`Details of one: govkit record show ${name} <kind>   Submit them all: govkit record submit ${name}`);
  return {output: out.join('\n') + '\n'};
}

// A short re-check entry: the review's header with reviewer "same context", and the short sections.
// A delivery-review re-check also keeps the command's Proofs run and Mechanical check sections.
export function recheckText(ctx, text, {delivery = false} = {}) {
  const head = text.slice(0, text.indexOf('\n## ')), block = shortBlock(ctx.kitRoot), shortBody = block.slice(block.indexOf('## ')).trimEnd();
  let kind = ''; try { kind = hv(parseLedger(text).entries[0], 'kind'); } catch { /* absent */ }
  if (!delivery && kind !== 'delivery-review') return `${setHeader(head, 'reviewer', reviewerLine(ctx))}\n\n${shortBody}\n`;
  const secs = sectionsOf(text.slice(text.indexOf('\n## ') + 1));
  const keep = ['## Proofs run', '## Mechanical check'].map(h => { const s = secs.find(x => x.heading === h); return s ? [s.heading, ...s.lines].join('\n').replace(/\n+$/, '') : h; });
  return `${setHeader(head, 'reviewer', reviewerLine(ctx))}\n\n${[...keep, shortBody].join('\n\n')}\n`;
}

// A review draft that holds the short sections of a re-check in the planner's context.
const headsOfText = text => sectionsOf(text.slice(text.indexOf('\n\n') + 1)).map(x => x.heading);
const sameReviewer = text => /^reviewer: same context/m.test(text);
const isPlanShort = text => sameReviewer(text) && JSON.stringify(headsOfText(text)) === JSON.stringify(SHORT_SECTIONS);
const isDeliveryShort = text => sameReviewer(text) && JSON.stringify(headsOfText(text)) === JSON.stringify(DELIVERY_SHORT_SECTIONS);
const isShort = text => isPlanShort(text) || isDeliveryShort(text);

// The ledger validation of an entry, allowing the delivery-review short re-check's Proofs run and Mechanical check sections.
export function validateLedgerEntry(kitRoot, entry, holds) {
  const kind = hv(entry, 'kind'), secs = sectionsOf(entry.body), heads = secs.map(x => x.heading);
  const deliveryShort = kind === 'delivery-review' && /^same context\b/.test(hv(entry, 'reviewer')) && JSON.stringify(heads) === JSON.stringify(DELIVERY_SHORT_SECTIONS);
  if (!deliveryShort) return validateEntry(kitRoot, entry, holds);
  const body = secs.filter(x => !['## Proofs run', '## Mechanical check'].includes(x.heading)).map(x => [x.heading, ...x.lines].join('\n')).join('\n');
  const out = validateEntry(kitRoot, {...entry, body}, holds);
  for (const h of ['## Proofs run', '## Mechanical check']) {
    const s = secs.find(x => x.heading === h);
    if (!s || answerOf(s.lines) === '') out.push(`entry ${entry.number ?? '?'}: section "${h}" is empty`);
  }
  return out;
}

// ---- a follow-up: a draft in `.govkit/drafts/follow-up.<plan|direct>.md`, submitted into its own commit on the records branch
const followPath = (ctx, name) => join(primaryTop(ctx.repo), '.govkit', 'drafts', `follow-up.${name === '-' ? 'direct' : name}.md`);
const followName = name => { if (name !== '-' && !NAME.test(name)) throw bad('bad-name', `"${name}" is neither a plan's name nor "-" for direct work.`); };
function followNew(ctx, o) {
  const {repo, kitRoot, env} = ctx, {name} = o;
  followName(name);
  const path = followPath(ctx, name), fresh = !existsSync(path);
  if (fresh) {
    const target = o.for === undefined ? '' : checkTarget(repo, o.for);
    let text = newEntry(kitRoot, 'follow-ups', 'follow-up', {action: 'follow-up', route: 'none', date: today(), session: sessionOf(env), base: shortRef(repo, defaultOrHead(repo)), 'raised-by': 'agent', status: 'offered', 'seen-in': name === '-' ? 'direct work' : name, ...(target ? {for: target === 'new capability' ? 'new' : target} : {})});
    text = text.replace(/^- entry: \?$/m, '- entry: 1');
    ensureExcluded(repo);
    mkdirSync(join(path, '..'), {recursive: true});
    writeFileSync(path, text);
  }
  return {output: describe(ctx, {name, kind: 'follow-up', path, instr: firstTime(ctx, 'follow-up')}) + 'Before submitting: write the title line (the follow-up in one line) and, on the `- for:` line at the foot, the one target: a capability that has a purpose, or `new` when none covers it. `--owner "<their words>"` on submit records their words and makes it open.\n', path};
}
const FOLLOW_SECTIONS = ['Why it matters', 'What was seen', 'Possible approach', 'Not checked'];
function analyseFollow(ctx, text) {
  const e = footEntry(withoutInstructions(text));
  if (!e) return {rows: [{name: '(the draft)', status: 'wrong: it must be a title, the sections, then a "## Record" foot of "- key: value" lines', unnamed: true}]};
  const title = /^# (.*)$/m.exec(e.body)?.[1].trim() ?? '', secs = sectionsOf(e.body), rows = [];
  rows.push({name: 'title', field: true, key: 'title', status: title === '' ? 'missing' : /^<.*>$/.test(title) ? STILL : 'ok'});
  for (const h of FOLLOW_SECTIONS) { const s = secs.find(x => x.heading === `## ${h}`), a = s ? answerOf(s.lines) : ''; rows.push({name: h, section: h, status: a === '' ? 'missing' : /^<[^<>]+>$/.test(a) ? STILL : 'ok'}); }
  const problems = [], target = hv(e, 'for');
  rows.push({name: 'for', field: true, key: 'for', status: target === '' ? 'missing' : /^<.*>$/.test(target) ? STILL : 'ok'});
  if (rows.at(-1).status === 'ok') try { checkTarget(ctx.repo, target); } catch (x) { problems.push({name: 'for', field: true, key: 'for', what: String(x.message).replace(/ \(retry-safe\)|^[a-z-]+ \([a-z-]+\): /g, '').replace(/ Nothing was written\.$/, '')}); }
  return {rows: merge(rows, problems), title, e, secs};
}
function followSubmit(ctx, o) {
  const {name} = o;
  followName(name);
  const path = followPath(ctx, name);
  if (!existsSync(path)) throw bad('no-draft', `there is no follow-up draft for ${name}; make it: govkit record new ${name} follow-up.`);
  let text = readFileSync(path, 'utf8');
  if (o.file !== undefined) text = (o.file === '-' ? o.input : readFileSync(o.file, 'utf8')).replace(/\n*$/, '\n');
  text = withoutInstructions(text);
  const back = restoreFoot(ctx, 'follow-up', name, text);
  if (back !== null) text = back;
  writeFileSync(path, text);
  const a = analyseFollow(ctx, text), complete = a.rows.every(r => r.status === 'ok');
  const out = [`received: follow-up for ${name}`, ...(back !== null ? ['restored the Record foot'] : []), ...rowLines(ctx, {name, kind: 'follow-up', rows: a.rows, cmd: `${name} follow-up`})];
  if (!complete) return {output: [...out, `incomplete: ${countOf(a.rows)}`].join('\n') + '\n', complete: false};
  const bodies = Object.fromEntries([['why', 'Why it matters'], ['seen', 'What was seen'], ['approach', 'Possible approach'], ['notChecked', 'Not checked']].map(([k, h]) => [k, answerOf(a.secs.find(x => x.heading === `## ${h}`).lines)]));
  const owner = o.owner === undefined ? '' : collapse(o.owner), target = hv(a.e, 'for');
  const r = commitFollowUp(ctx, {target: checkTarget(ctx.repo, target), summary: a.title, seenIn: seenInOf(ctx.repo, hv(a.e, 'seen-in')), owner, bodies});
  unlinkSync(path);
  return {output: [...out, 'complete', r.output.trimEnd()].join('\n') + '\n', complete: true, id: r.id};
}

// ---- record show
export function recordShow(ctx, {name, kind, id, instructions}) {
  if (kind === undefined) return showAll(ctx, {name});
  checkKind(kind, ctx, name);
  if (kind === 'follow-up') { const path = followPath(ctx, name); if (!existsSync(path)) throw bad('no-draft', `there is no follow-up draft for ${name}; make it: govkit record new ${name} follow-up.`); return {output: describe(ctx, {name, kind, path, only: 'show', instr: instructions === true})}; }
  const {dir} = where(ctx, name), path = join(dir, fileOf(kind, id));
  if (!existsSync(path)) throw bad('no-draft', `there is no draft of ${kind}${id ? ` ${id}` : ''} for ${name}; make it: govkit record new ${name} ${kind}${id ? ` --id ${id}` : ''}${draftKinds(ctx, name)}.`);
  return {output: describe(ctx, {name, kind: kind === 'plan-review' && isPlanShort(readFileSync(path, 'utf8')) ? 'recheck' : kind, id, path, only: 'show', instr: instructions === true})};
}

// ---- record submit
// The scenarios of the plan the completion entry answers, as the lines of its Scenarios section read: `- <key>: <who> · <result>`.
const WHO = {owner: 'confirmed by owner', proof: 'confirmed by proof'};
const scenarioRowsSafe = (ctx, t) => { try { return scenarioRows(ctx, t); } catch { return []; } };
function analyseLedger(ctx, {t, kind, text, stage, dir, short}) {
  const {repo, kitRoot} = ctx, [record, entry] = LEDGER[kind], def = entryDef(kitRoot, record, entry), problems = [], rows = [];
  const shortEntry = short ?? (entry === 'delivery-review' ? isDeliveryShort(text) : kind === 'recheck' || isPlanShort(text));
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { return {rows: [{name: '(the draft)', status: `wrong: ${String(e.message).split('\n')[0]}`, unnamed: true}]}; }
  if (ledger.title !== '' || !ledger.entries.length) return {rows: [{name: '(the draft)', status: 'wrong: it must hold entries and nothing else (each starting with an "entry:" line)', unnamed: true}]};
  const holds = holdsOfDraft(repo, t, fileOf(kind)), cmd = commandKeys(kitRoot, record, entry), fields = ['summary', ...def.keys].filter((k, i, all) => all.indexOf(k) === i && !cmd.includes(k) && !OPTIONAL.includes(k)), many = ledger.entries.length > 1;
  ledger.entries.forEach((e, n) => {
    const pre = many ? `entry ${n + 1}: ` : '', heads = shortEntry ? (entry === 'delivery-review' ? DELIVERY_SHORT_SECTIONS : SHORT_SECTIONS) : sectionsFor(kitRoot, def, hv(e, 'level'), holds), secs = sectionsOf(e.body), at = {unnamed: many};
    for (const k of fields) {
      const v = hv(e, k);
      const status = v === '' ? 'missing' : /<[^<>]+>/.test(v) ? STILL : def.enums[k] && !def.enums[k].includes(v) ? `wrong: it must be one of ${def.enums[k].join(' | ')}` : 'ok';
      rows.push({name: `${pre}${k}`, status, field: true, key: k, ...at});
    }
    for (const h of heads) {
      const s = secs.find(x => x.heading === h), a = s ? answerOf(s.lines) : '';
      const status = def.commandFilled.has(h) || (entry === 'approval' && record === 'plan-ledger' && h === '## What changed') ? 'ok' : a === '' && h === '## Follow-ups read' && record === 'governance-ledger' && entry === 'approval' ? followUpsStatus(ctx, dir, stage) : a === '' && h === '## Actions that need a yes' && record === 'governance-ledger' && entry === 'approval' ? 'ok' : a === '' ? (entry === 'delivery-review' && ['## Proofs run', '## Mechanical check'].includes(h) ? `missing: the command could not run the check; run govkit deliver-check ${t.name} and put its "${h.slice(3)}" here` : 'missing') : /^<[^<>]+>$/.test(a) ? STILL : 'ok';
      rows.push({name: `${pre}${h.slice(3)}`, section: h.slice(3), status, ...at});
    }
    // An explicitly pending or unavailable mechanical result is not proof of a delivery: only a terminal result may be recorded.
    if (entry === 'delivery-review') {
      const sec = secs.find(x => x.heading === '## Mechanical check'), a = sec ? answerOf(sec.lines) : '';
      if (a && /(^|\n)\s*(running|pending|unavailable|not available)\b/i.test(a))
        problems.push({name: `${pre}Mechanical check`, what: 'the mechanical result is not terminal (running, pending or unavailable); it cannot be recorded as proof: run govkit deliver-check and record its terminal result', section: 'Mechanical check', ...at});
    }
    const known = new Set(fields), skip = new Set(['authority', 'entry', ...cmd]);
    for (const m of validateLedgerEntry(kitRoot, e, holds)) {
      const msg = m.replace(/^entry \S+: /, ''), key = /^(?:required key |the template's key )?"([a-z-]+)"(?: is "| still holds)?/.exec(msg)?.[1];
      if (/^section "/.test(msg) || (key && (known.has(key) || skip.has(key)) && /^(required key|the template's key|"[a-z-]+" (is|still holds))/.test(msg))) continue;
      problems.push({name: '(the draft)', what: `${pre}${msg}`, unnamed: true});
    }
    if (kind === 'evidence') {
      const tasks = parsePlan(planText(repo, t.name) ?? '').tasks.map(x => x.n);
      if (hv(e, 'task') !== '' && !tasks.includes(Number(hv(e, 'task')))) problems.push({name: `${pre}task`, what: `${hv(e, 'task')} is not a task of the plan; the tasks are ${tasks.join(', ') || 'none'}`, field: true, key: 'task', ...at});
    }
    if (kind === 'completion') {
      const sec = secs.find(x => x.heading === '## Scenarios'), lines = (sec?.lines ?? []).filter(l => /^- /.test(l) && !isInstruction(l)), plan = scenarioRowsSafe(ctx, t), keyOf = l => l.slice(2).split(':')[0].trim();
      const line = r => lines.find(l => [r.key, r.also].includes(keyOf(l))), bad = [];
      for (const r of plan) {
        const l = line(r), result = l ? collapse(l.slice(2).slice(l.slice(2).indexOf(':') + 1)).replace(/^confirmed by \w+ · /, '') : '';
        if (!l) bad.push(`no line for ${r.key}`);
        else if (r.by === 'owner' && !/^observed:\s*\S/i.test(result)) bad.push(`${r.key}: the owner's row needs "observed: <what they said they saw, in their words>" or "observed: not observed: <their words accepting without looking>"`);
        else if (r.by !== 'owner' && result === '') bad.push(`${r.key}: the line says nothing`);
      }
      for (const l of lines) if (plan.length && !plan.some(r => line(r) === l)) bad.push(`"${keyOf(l)}" is no scenario of the plan; the scenarios are: ${plan.map(r => r.key).join('; ')}`);
      if (bad.length) problems.push({name: `${pre}Scenarios`, what: bad.join('; '), section: 'Scenarios', ...at});
    }
  });
  return {rows: merge(rows, problems)};
}
// The Scenarios section's rows and the evidence's task facts, written into a new draft by the command.
const addToSection = (text, heading, lines, asInstruction = false) => {
  const all = text.split('\n'), i = all.indexOf(heading);
  if (i < 0 || !lines.length) return text;
  let at = i + 1;
  while (at < all.length && isInstruction(all[at])) at++;
  all.splice(at, 0, ...lines.map(l => asInstruction ? `> ${l}` : l));
  return all.join('\n');
};
// What the command knows when it makes a draft: a completion's Scenarios rows (who confirms each, the owner's `observed:` to fill), an evidence's title and proof from the plan.
export function prefill(ctx, t, entry, text, {task} = {}) {
  const {repo, env} = ctx;
  if (entry === 'plan-review' || entry === 'delivery-review') text = setHeader(text, 'reviewer', reviewerLine(ctx));
  if (entry === 'completion') {
    const tasks = parsePlan(planText(repo, t.name) ?? '').tasks, proofOf = key => collapse(tasks.find(x => realizesOf(x.realizes).includes(key.split(' · ')[1]))?.proof ?? '');
    const rows = scenarioRowsSafe(ctx, t);
    text = addToSection(text, '## Scenarios', rows.map(r => `- ${r.key}: ${r.by === 'owner' ? `${WHO.owner} · observed:` : r.by === 'proof' ? `${WHO.proof} · accepted on the proof${proofOf(r.key) ? `: ${proofOf(r.key)}` : ''}` : ''}`.trimEnd()));
    for (const h of ['## Waived', '## Follow-ups raised', '## Not accepted']) text = fillSection(text, h, 'none');
    return text;
  }
  if (entry === 'evidence') {
    text = setHeader(text, 'worker', 'this session');
    const numbered = parsePlan(planText(repo, t.name) ?? '').tasks.filter(x => x.n !== null), found = task === undefined ? (numbered.length === 1 ? numbered[0] : null) : numbered.find(x => x.n === Number(task));
    if (!found) return text;
    text = setHeader(text, 'task', String(found.n));
    return addToSection(text.replace(/^summary:.*$/m, () => `summary: ${taskSummary(found.n, found.title)}`), '## Proof observed', found.proof.split('\n').filter(Boolean).map((l, i) => i ? l : `The plan's proof for task ${found.n}: ${l}`), true);
  }
  if (entry === 'plan-review') {
    const plan = parsePlan(planText(repo, t.name) ?? ''), caps = [...new Set(plan.items.flatMap(id => (readItem(readRecord(repo, itemFile(id)))?.parsed?.capabilities ?? []).map(c => c.name)))];
    return fillSection(text, '## Read', `Commit ${shortRef(repo, 'HEAD')}: ${planFile(t.name)}${plan.items.length ? `; items ${plan.items.join(', ')}` : ''}${caps.length ? `; purposes ${caps.join(', ')}` : ''}; the inputs printed by the start.`);
  }
  return text;
}
// The reviewer line of a review made in the calling context: the model of the session, or "model unknown". The command writes it, on the draft and
// again when the draft is taken in; a worker's review has its own line from the hand-over's model.
export const reviewerLine = ctx => `same context · ${sessionModel(ctx) ?? 'model unknown'}`;
// Writes `words` into a section that holds only its instructions.
function fillSection(text, heading, words) {
  const all = text.split('\n'), i = all.indexOf(heading);
  if (i < 0) return text;
  let at = i + 1;
  while (at < all.length && isInstruction(all[at])) at++;
  if (at < all.length && !/^## /.test(all[at]) && all[at].trim() !== '') return text;
  all.splice(at, 0, words);
  return all.join('\n');
}
const itemLabels = ['Why this is the least', 'Why', 'Contributes to', 'What changes', 'You will see', 'Not included', 'Depends on', 'Follow-ups taken up'];
// The row a problem of checkItem belongs to, by the name its message starts with.
function itemGap(msg, first) {
  const L = itemLabels.find(l => msg.startsWith(l) || msg.startsWith(`"## ${l}"`)), c = /^capability "([^"]+)"/.exec(msg) ?? (/^(add|change|remove) /.test(msg) && first ? [0, first] : null);
  if (L) return {name: L, section: L};
  if (c) return {name: `Capability: ${c[1]}`, section: `Capability: ${c[1]}`, label: 'Capability'};
  if (/^(has no title|Title\b)/.test(msg)) return {name: 'title', field: true, key: 'title'};
  if (/^depends on/.test(msg)) return {name: 'Depends on', section: 'Depends on'};
  return {name: '(the draft)', unnamed: true};
}
function analyseItem(ctx, {t, kind, id, text, dir}) {
  const {repo} = ctx, ref = defaultOrHead(repo), rows = [], problems = [];
  if (kind === 'purpose') {
    const lost = PURPOSE_FIELDS.filter(f => !purposeField(text, f));
    if (!text.startsWith(`# ${id}\n`)) problems.push({name: '(the draft)', what: `it must begin "# ${id}", the capability it is the purpose of`, unnamed: true});
    rows.push({name: 'Purpose', section: 'Purpose', status: lost.length ? `missing: ${lost.join(', ')}` : 'ok'});
    const ph = placeholderIn(dropInstructionLines(text), templatePlaceholders(ctx.kitRoot, 'capability'));
    if (ph) problems.push({name: 'Purpose', what: `a placeholder is still in the text: ${ph}`, section: 'Purpose'});
    if (!footEntry(text)) problems.push({name: '(the draft)', what: 'it needs a "## Record" foot of "- key: value" lines', unnamed: true});
    return {rows: merge(rows, problems)};
  }
  const it = readItem(text);
  if (!it) return {rows: [{name: '(the draft)', status: 'wrong: it must be a title, the sections, then a "## Record" foot of "- key: value" lines', unnamed: true}]};
  const heads = it.parsed.sections ?? [];
  rows.push({name: 'title', status: it.parsed.title ? 'ok' : 'missing', field: true, key: 'title'});
  for (const h of ['Why', 'Contributes to', 'What changes', 'Why this is the least', 'You will see', 'Not included', 'Depends on']) {
    const v = { 'Why': it.parsed.why, 'Contributes to': it.parsed.contributesText, 'What changes': it.parsed.whatChanges, 'Why this is the least': it.parsed.least, 'You will see': it.parsed.see, 'Not included': it.parsed.notIncluded, 'Depends on': it.parsed.dependsText }[h];
    rows.push({name: h, section: h, status: heads.includes(h) && String(v ?? '').trim() ? 'ok' : 'missing'});
  }
  for (const c of it.parsed.capabilities) rows.push({name: `Capability: ${c.name}`, section: `Capability: ${c.name}`, label: 'Capability', status: c.ops.length || c.noChange ? 'ok' : c.bad.length ? `wrong: ${c.bad.join('; ')}` : 'missing'});
  // The capabilities the project has, and those this intent drafts a purpose for.
  const drafted = dir && existsSync(dir) ? readdirSync(dir).map(f => /^purpose\.(.+)\.md$/.exec(f)?.[1]).filter(Boolean) : [];
  const capabilities = [...capabilityNames(repo), ...drafted];
  for (const m of checkItem(it.parsed, {id, requirementsOf: c => requirementsAt(repo, ref, c), capabilities, placeholders: templatePlaceholders(ctx.kitRoot, 'items')})) {
    const head = m.replace(/^item "[^"]*"(?:: |, )?/, ''), what = head.replace(/^capability "[^"]*": /, '');
    problems.push({...itemGap(head, it.parsed.capabilities[0]?.name), what: /no such capability/.test(what) ? `${what}; the capabilities are ${capabilities.join(', ') || 'none'}` : what});
  }
  // A dependency may name an item drafted in this folder, as the route check reads it.
  try {
    const view = projectItems(repo, ref, {overlay: {...draftedItems(dir, 'intent'), [id]: it}, except: t.name});
    for (const m of checkItems(view.wanted, view.delivered)) if (m.startsWith(`item "${id}" depends on "`)) problems.push({...itemGap(m.replace(/^item "[^"]*" /, ''), null), what: m.replace(/^item "[^"]*" /, '')});
  } catch { /* the route check says why */ }
  return {rows: merge(rows, problems), notes: itemNotes(it.parsed, id)};
}
// The row a problem of checkPlan belongs to: the section its message starts with, or a task.
function planGap(msg, plan, names) {
  const m = /^Meaning: "([^"]+)"/.exec(msg)?.[1], label = (names ?? ['Executive summary', 'Parts affected', 'What changes where', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'How each scenario is shown', 'Not included', 'Research relied on'])
    .concat(['Tests', 'Documentation']).find(l => msg.startsWith(`${l}:`) || m === l), task = /^task (\d+)/.exec(msg);
  if (m === 'Review' || /^Review:/.test(msg)) return /the Why line/.test(msg) ? {name: 'Why', field: true, key: 'Why'} : {name: 'Review', field: true, key: 'Review'};
  const factor = ['Risk', 'Openness', 'Reach', 'Path'].find(l => m === l || msg.startsWith(`${l}:`));
  if (factor) return {name: factor, field: true, key: factor};
  if (label) return {name: label, section: label};
  if (task) { const found = plan.tasks.find(x => x.n === Number(task[1])); return {name: `task ${task[1]}`, label: 'task', ...(found ? {section: `${found.n}. ${found.title}`} : {unnamed: true})}; }
  if (/^Tasks:|^the plan has no task/.test(msg)) return {name: 'Tasks', section: 'Tasks'};
  if (/Items line|names no item|names item|the item "/.test(msg)) return {name: 'Items', field: true, key: 'Items'};
  return {name: '(the draft)', unnamed: true};
}
// A governance approval's "Follow-ups read" left empty: fine (the command writes "none open") when no follow-up is open for the capabilities the drafts touch.
export function intentCapabilities(dir, stage) {
  let files = []; try { files = readdirSync(dir); } catch { /* none */ }
  return new Set([...Object.values(draftedItems(dir, stage)).flatMap(it => it.parsed.capabilities.map(c => c.name)), ...files.map(f => /^purpose\.(.+)\.md$/.exec(f)?.[1]).filter(Boolean)]);
}
function followUpsStatus(ctx, dir, stage) {
  // Every Phase 1 path, simple and in place included: an open follow-up for a capability drafted here must be answered, and an offered
  // one is settled in the same ask (keep, merge or drop), so it is asked for too.
  const caps = intentCapabilities(dir, stage), due = followUpsOf(ctx.repo).filter(f => (f.status === 'open' || f.status === 'offered') && caps.has(f.for));
  return due.length ? `missing: ${due.length} open or offered follow-up${due.length > 1 ? 's' : ''} to answer: ${due.map(f => f.id).join(', ')}` : 'ok';
}
// The item drafts in planning, as the route check reads them: {id: item}.
function draftedItems(dir, stage) {
  const out = {};
  if (!dir) return out;
  let files = []; try { files = readdirSync(dir); } catch { /* none */ }
  const base = readStart(dir)?.drafts ?? {};
  for (const f of files) {
    const id = /^item\.(.+)\.md$/.exec(f)?.[1];
    if (!id) continue;
    const text = readFileSync(join(dir, f), 'utf8');
    if (base[f]?.sha1 === sha1(text)) continue;
    const it = readItem(text);
    if (it) out[id] = it;
  }
  return out;
}
export function effectiveItems(repo, t, stage, dir, ids) {
  const view = projectItems(repo, defaultOrHead(repo), {overlay: draftedItems(dir, stage), except: t.name});
  return Object.fromEntries(ids.filter(id => view.wanted[id]).map(id => [id, view.wanted[id]]));
}
// The newest `plan written` commit on a change's branch, read from Git here so that record-cmd needs no new import from action.mjs.
function writtenCommit(repo, t) {
  const out = git(repo, ['log', '--topo-order', '--format=%H%x1f%B%x1e', '--grep=^Govkit-Action: planning$', `refs/heads/${CHANGE_PREFIX}${t.name}`], {soft: true});
  if (!out) return null;
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f'); if (at < 0) continue;
    const body = piece.slice(at + 1), action = /^Govkit-Action: (.*)$/m.exec(body)?.[1], route = /^Govkit-Route: (.*)$/m.exec(body)?.[1], target = /^Govkit-Target: (.*)$/m.exec(body)?.[1];
    if (action === 'planning' && route === 'plan written' && target === t.label) return {commit: piece.slice(0, at).trim()};
  }
  return null;
}
function analysePlan(ctx, {t, stage, text, dir}) {
  const {repo, kitRoot} = ctx, plan = parsePlan(text), items = effectiveItems(repo, t, stage, dir, plan.items);
  const kitText = kitTextOf(repo), format = readStart(dir)?.planFormat ?? planFormatOf(repo, t), tasksStage = stage === 'open';
  // A plan written on the simple path and raised since is still the short plan: the same relaxation as checkPlanWritten.
  const written = hasBranch(repo, t.name) ? writtenCommit(repo, t) : null, prior = written ? parsePlan(readAt(repo, written.commit, planFile(t.name)) ?? '') : null;
  const raised = hasBranch(repo, t.name) && plan.ratings?.present && follows(plan).path !== 'simple' && !!prior?.ratings?.present && follows(prior).path === 'simple';
  const asShort = raised ? {...plan, ratings: {...plan.ratings, path: {line: 'Path: simple: as written', simple: true, words: 'as written'}}} : plan;
  const due = dueOf(kitRoot, asShort, kitText), blocks = dueBlocksOf(kitRoot, asShort, kitText);
  const bad = checkPlan(asShort, {items, researchCount: 0, placeholders: templatePlaceholders(kitRoot, 'plan'), due, blocks, kit: kitProofOf(repo, plan), format, raised}).filter(m => !/Research relied on: #/.test(m));
  // The new format's exact lists are checked here as the route checks them, with a Git file predicate: a folder is not a file and
  // "none" is a list with nothing on it. Paths removed or renamed since the merge-base count as having been there. A plan from before the format keeps the receipt it always had.
  const mb = (git(repo, ['merge-base', defaultOrHead(repo), 'HEAD'], {soft: true}) ?? '').trim(), gone = new Set();
  if (mb) for (const line of (git(repo, ['diff', '--name-status', '-M', '--diff-filter=DR', mb, 'HEAD'], {soft: true}) ?? '').split('\n')) {
    const [st, from] = line.split('\t');
    if (from && /^[DR]/.test(st)) gone.add(from);
  }
  const refs = format === PLAN_FORMAT ? checkPlanRefs(plan, {items, format, entries: null,
    has: path => git(repo, ['cat-file', '-e', `HEAD:${path}`], {soft: true}) !== null,
    wasThere: path => gone.has(path),
    isFile: path => git(repo, ['cat-file', '-t', `HEAD:${path}`], {soft: true})?.trim() === 'blob'}) : [];
  // A plan with ratings is asked for the sections its template makes due, read from the template; one with a Review line for the sections it always had.
  const sections = due ?? ['Executive summary', 'Simpler alternatives considered', 'Decisions', 'Risks and assumptions', 'How each scenario is shown', 'Not included', 'Research relied on'];
  const rows = [{name: 'Items', field: true, key: 'Items', status: plan.items.length ? 'ok' : 'missing'}, ...(due ? [] : [{name: 'Review', field: true, key: 'Review', status: 'ok'}, {name: 'Why', field: true, key: 'Why', status: 'ok'}]),
    ...sections.map(name => ({name, section: name, status: 'ok'}))];
  if (tasksStage) rows.push(...['Tests', 'Documentation'].filter(n => !dueBlocksOf(kitRoot, plan, kitText) || dueBlocksOf(kitRoot, plan, kitText).includes(n)).map(n => ({name: n, section: n, status: 'ok'})), {name: 'Tasks', section: 'Tasks', status: 'ok'});
  const problems = [...new Set([...bad.filter(m => tasksStage || !tasksPartProblem(m)), ...refs])].map(m => ({...planGap(m, plan, due), what: m}));
  for (const r of rows) if (r.status === 'ok' && bad.some(m => new RegExp(`^Meaning: "${r.name}" is missing`).test(m))) r.status = 'missing';
  return {rows: merge(rows, problems)};
}
// The entries the route fills from the owner's words: left as `record new` made them, they are not incomplete.
const APPROVALS = ['approval', 'intent-approval'];
// `record submit <name>` with no kind: every draft the started action has, one receipt each.
function submitAll(ctx, o) {
  if (o.file !== undefined) throw bad('needs-kind', 'give the kind to submit a file: govkit record submit <name> <kind> --file <path>');
  const {t, stage, dir, started} = where(ctx, o.name);
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}.`);
  const files = draftFiles(started, dir, stage);
  if (!files.length) throw bad('no-draft', `${started.action} has no draft for ${t.label}; make one: govkit record new ${t.name} <kind>.`);
  // A draft still as `record new` made it is one line, not each section's instruction.
  const got = files.map(f => {
    const k = kindOfFile(f), made = started.drafts?.[f], p = join(dir, f);
    if (made && existsSync(p) && sha1(readFileSync(p, 'utf8')) === made.sha1) return APPROVALS.includes(k.kind) ? {output: `${f}: filled at the route, from the owner's words\n`, complete: true, atRoute: true} : {output: `${f}: not yet answered\n`, complete: false};
    return recordSubmit(ctx, {name: o.name, kind: k.kind, id: k.id});
  }), n = got.filter(r => !r.complete).length, m = got.filter(r => !r.atRoute).length;
  return {output: got.map(r => r.output).join('\n') + `\n${n ? `${n} of ${m} records incomplete` : m ? `all ${m} records complete` : 'nothing to answer before the owner answers'}\n`, complete: n === 0};
}
// The draft files the started action made and still has: the ledger drafts, the items and purposes, the plan at the intent stage.
function draftFiles(started, dir, stage) {
  const files = Object.keys(started.drafts ?? {}).filter(f => kindOfFile(f) && existsSync(join(dir, f)));
  if (stage !== 'open' && existsSync(join(dir, 'plan.md')) && !files.includes('plan.md')) files.push('plan.md');
  return files;
}

export const recordSubmit = (...a) => inCommand(() => recordSubmitRun(...a));
function recordSubmitRun(ctx, o) {
  const {repo} = ctx, {name, kind} = o;
  if (kind === undefined) return submitAll(ctx, o);
  checkKind(kind, ctx, name);
  if (kind === 'follow-up') return followSubmit(ctx, o);
  const w = where(ctx, name), {t, stage, dir} = w, started = w.started, file = fileOf(kind, o.id), path = join(dir, file);
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}.`);
  if ((kind === 'item' || kind === 'purpose') && o.id === undefined) throw bad('bad-name', `a ${kind} is submitted with --id <${kind === 'item' ? 'item id' : 'capability'}>.`);
  let planPath = path;
  if (kind === 'plan' && stage === 'open') planPath = join(repo, planFile(t.name));
  if (!existsSync(planPath)) throw bad('no-draft', `there is no draft of ${kind}${o.id ? ` ${o.id}` : ''} for ${name}; make it: govkit record new ${name} ${kind}${o.id ? ` --id ${o.id}` : ''}${draftKinds(ctx, name)}.`);
  let text = readFileSync(planPath, 'utf8');
  if (o.file !== undefined) {
    const given = o.file === '-' ? o.input : readFileSync(o.file, 'utf8');
    if (given === undefined) throw bad('no-input', 'nothing was given to submit.');
    text = given.replace(/\n*$/, '\n');
  }
  const back = kind === 'item' || kind === 'purpose' ? restoreFoot(ctx, kind, o.id, text) : null;
  if (back !== null) text = back;
  const r = receive(ctx, {t, stage, dir, file, path: planPath, text, kind, id: o.id});
  const out = [`received: ${kind}${o.id ? ` ${o.id}` : ''} for ${name}`, ...(back !== null ? ['restored the Record foot'] : []), ...rowLines(ctx, {name, rows: r.rows, kind: r.label, cmd: `${name} ${kind}${idArg(o.id)}`}), ...r.notes.map(n => `note: ${n}`), r.complete ? 'complete' : `incomplete: ${countOf(r.rows)}`];
  return {output: out.join('\n') + '\n', complete: r.complete, rows: r.rows};
}
// The text of a draft taken in: checked, its answered sections stripped of their instructions and written back, the receipt (kind, time, hash of the text kept,
// what is not ok) put in the start record. A plan's steps are renumbered in order, and the receipt says so.
export function receive(ctx, {t, stage, dir, file, path, text, kind, id}) {
  // The command writes the reviewer line of a review made in this context; only a worker's `independent · <model>` is left as it was returned.
  if (['plan-review', 'delivery-review'].includes(kind) && !/^reviewer: independent\b/m.test(text)) text = setHeader(text, 'reviewer', reviewerLine(ctx));
  const short = (kind === 'plan-review' && isPlanShort(text)) || (kind === 'delivery-review' && isDeliveryShort(text)), label = short && kind === 'plan-review' ? 'recheck' : kind, notes = [];
  if (kind === 'plan') { const r = renumberSteps(text); text = r.text; notes.push(...r.notes.map(n => `renumbered, ${n}`)); }
  const a = kind in LEDGER ? analyseLedger(ctx, {t, kind: label, text, stage, dir, short}) : kind === 'plan' ? analysePlan(ctx, {t, stage, text, dir}) : analyseItem(ctx, {t, kind, id, text, dir});
  text = withoutInstructions(text);
  writeFileSync(path, text);
  const rows = a.rows, left = rows.filter(r => r.status !== 'ok'), complete = left.length === 0;
  updateStart(dir, cur => {
    const receipts = {...(cur.receipts ?? {})};
    if (kind === 'item') delete receipts['plan.md'];
    receipts[file] = {kind, label, ...(id ? {id} : {}), at: new Date().toISOString(), sha1: sha1(text), complete, left};
    return {...cur, receipts};
  });
  return {rows, label, complete, notes: [...notes, ...(a.notes ?? [])], text};
}

// ---- the route's gate: a record the route commits is validated there and then when it was never submitted or changed since its receipt;
// the route refuses only when something is missing or wrong (the receipt's list).
// `files`: [{file, text, path}] of the drafts the route commits. Returns {problems, texts}: for each record not complete, its file, its count and the lines that fix it
// (what is wrong, the instruction, the command), and the checked text of each file.
export function gate(ctx, {t, stage, dir, started, name, files}) {
  const problems = [], texts = {};
  for (const {file, text, path} of files) {
    const k = kindOfFile(file);
    let r = started.receipts?.[file];
    if (!r || r.sha1 !== sha1(text)) {
      if (!k) continue;
      const got = receive(ctx, {t, stage, dir, file, path, text, kind: k.kind, id: k.id});
      texts[file] = got.text; r = {label: got.label, id: k.id, complete: got.complete, left: got.rows.filter(x => x.status !== 'ok')};
    }
    if (!r.complete && k) problems.push([`${file}: incomplete: ${countOf(r.left)}`, ...rowLines(ctx, {name, kind: r.label ?? k.kind, rows: r.left, all: false, cmd: `${name} ${k.kind}${idArg(k.id)}`}).map(l => `  ${l}`)].join('\n'));
  }
  return {problems, texts};
}
export const gateRefusal = (problems, tail) => refuse('record-incomplete', 'retry-safe', `${problems.length === 1 ? 'a record is' : `${problems.length} records are`} incomplete.\n${problems.join('\n')}\nGive each what it asks, then take the route again.`, tail);
