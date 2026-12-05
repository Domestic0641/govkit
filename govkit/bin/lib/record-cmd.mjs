// `govkit record new | show | submit`: one mechanism for every record. `new` makes the draft with its instructions, the agent
// submits its answers, the command checks the structure and gives a receipt, and a route is refused while a record it commits has no
// complete receipt (the gate). Only structure is checked: that a section is answered, that what it names exists, that a cell is filled.
import {existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync, unlinkSync} from 'node:fs';
import {join} from 'node:path';
import {load} from './framework.mjs';
import {templateOf} from './render.mjs';
import {newEntry, entryDef, parseLedger, validateEntry, sectionsOf, answerOf, withoutInstructions, isInstruction, sectionsFor, SHORT_SECTIONS} from './records.mjs';
import {footEntry} from './foot.mjs';
import {planFile, planLedger} from './paths.mjs';
import {readAt} from './git-store.mjs';
import {parsePlan, checkPlan, tasksPartProblem, planLevel, LEVELS, placeholderIn} from './plan.mjs';
import {today, sessionOf, primaryTop, defaultOrHead, shortRef, planText, requirementsAt, capabilityNames, readItem, templatePlaceholders, projectItems} from './inputs.mjs';
import {checkItem, itemNotes, dropInstructionLines} from './plan.mjs';
import {purposeField, draft, DRAFT_FILE} from './items.mjs';
import {scenarioRows} from './complete.mjs';
import {refuse, NOTHING_WRITTEN} from './refusal.mjs';
import {heldBy, remember} from './session.mjs';
import {draftPlan} from './action.mjs';
import {checkTarget, seenInOf, commitFollowUp} from './follow-up.mjs';
import {NAME} from './paths.mjs';
import {targetOf, stageOf, checkout, draftDir, readStart, updateStart, sha1, collapse, setHeader, hv, ensureExcluded} from './target.mjs';

const PURPOSE_FIELDS = ['What it is', 'Why it exists', 'Who uses it, and for what', 'Scope', 'Success'];
// The ledger kinds: the name `record` takes → [record, entry kind, the file of the draft].
const LEDGER = {
  approval: ['plan-ledger', 'approval'], 'plan-review': ['plan-ledger', 'plan-review'], recheck: ['plan-ledger', 'plan-review'], evidence: ['plan-ledger', 'evidence'],
  'delivery-review': ['plan-ledger', 'delivery-review'], completion: ['plan-ledger', 'completion'], 'intent-approval': ['governance-ledger', 'approval'],
  'intent-review': ['governance-ledger', 'review'], question: ['research', 'question'], report: ['research', 'report'], note: ['research', 'note'],
};
export const KINDS = [...Object.keys(LEDGER), 'item', 'purpose', 'plan', 'follow-up'];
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
const checkKind = kind => { if (!KINDS.includes(kind)) throw bad('bad-kind', `"${kind}" is not a record kind; the kinds are ${KINDS.join(', ')}.`); };

// ---- what a draft shows: its fields and its sections with their instructions
const headerInstructions = (kitRoot, record, entry) => {
  const out = {};
  for (const l of templateOf(kitRoot, record, entry).split('\n')) { if (/^## /.test(l)) break; const m = /^([a-z][a-z-]*): (.*)$/.exec(l); if (m && /^<.*>/.test(m[2])) out[m[1]] = m[2]; }
  return out;
};
const commandKeys = (kitRoot, record, entry) => [...templateOf(kitRoot, record, entry).matchAll(/^([a-z][a-z-]*):.*\(written by the command\)/gm)].map(m => m[1]);
// `instr`: print each section's instruction (the first time a kind is made in a session, or when asked); else the headings only.
function describe(ctx, {name, kind, id, path, only, instr = true, level}) {
  const {kitRoot} = ctx, text = readFileSync(path, 'utf8'), out = [`record: ${kind}${id ? ` ${id}` : ''} for ${name}`, `draft: ${path}`], show = only === 'show';
  if (kind in LEDGER) {
    const [record, entry] = LEDGER[kind], def = entryDef(kitRoot, record, entry), e = parseLedger(text).entries[0];
    const short = kind === 'recheck', secs = sectionsOf(e?.body ?? ''), ins = headerInstructions(kitRoot, record, entry), cmd = commandKeys(kitRoot, record, entry);
    const heads = short ? SHORT_SECTIONS : sectionsFor(kitRoot, def, e && hv(e, 'level'));
    const empty = Object.keys(ins).filter(k => !cmd.includes(k) && e && ['', ...(ins[k] ? [ins[k]] : [])].includes(hv(e, k)));
    if (cmd.length) out.push(`filled by the command (leave them): ${cmd.join(', ')}`);
    if (empty.length && instr) out.push('fields to fill:', ...empty.map(k => `- ${k}: ${ins[k]}`));
    else if (empty.length) out.push(`fields to fill: ${empty.join(', ')}`);
    out.push('sections:');
    for (const h of heads) {
      const s = secs.find(x => x.heading === h), answered = s && answerOf(s.lines) !== '', say = short ? shortInstructions(kitRoot)[h] : def.guidance[h];
      out.push('', h);
      if (def.commandFilled.has(h)) out.push('(the command fills it)');
      else if (show && answered) out.push(...s.lines.filter(l => !isInstruction(l)).join('\n').trim().split('\n'));
      else if (instr) out.push(`instruction: ${say}`.split('\n').join('\n  '));
      else out.push('(not answered)');
    }
  } else {
    const body = show && !instr ? withoutInstructions(text) : text;
    out.push(instr || show ? body : text.split('\n').filter(l => !isInstruction(l)).join('\n'));
  }
  if (!instr && !show) out.push('', `instructions as before: govkit record show ${name} ${kind}${id ? ` --id ${id}` : ''} --instructions`);
  if (!show) out.push('', `submit: ${kind === 'follow-up' ? `govkit record submit ${name} follow-up` : submitLine(name, fileOf(kind, id))}  (one section: ... --section "<heading>" -)`);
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

// ---- record new
export function recordNew(ctx, o) {
  const {repo, kitRoot, env} = ctx, {name, kind} = o;
  checkKind(kind);
  if (kind === 'follow-up') return followNew(ctx, o);
  const w = where(ctx, name), {t, stage, dir} = w;
  if (kind === 'item' || kind === 'purpose') {
    if (o.id === undefined) throw bad('bad-name', `a ${kind} is made with --id <${kind === 'item' ? 'item id' : 'capability'}>.`);
    const r = draft(ctx, {name, kind, id: o.id});
    return {output: r.output + describe(ctx, {name, kind, id: o.id, path: r.path, instr: firstTime(ctx, kind)}), path: r.path};
  }
  if (kind === 'plan') {
    if (stage === 'open') {
      const p = join(repo, planFile(t.name));
      return {output: `record: plan for ${name}\nplan file: ${p}\nThe Meaning is approved; write the tasks in this file (its Tasks section carries the instructions), then submit: govkit record submit ${name} plan\n`, path: p};
    }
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
    const rawLevel = level === 'recheck' ? 'check' : level;
    let text = newEntry(kitRoot, record, entry, {action: started.action, route: 'pending', date: today(), session: sessionOf(env), base: shortRef(repo, defaultOrHead(repo)), ...(record === 'plan-ledger' ? {plan: t.name} : {}), ...(entry === 'plan-review' ? {level: rawLevel} : {}), ...(o.task !== undefined ? {task: String(o.task)} : {})});
    if (level === 'recheck') text = recheckText(kitRoot, text);
    if (tracked && existsSync(path) && text !== readFileSync(path, 'utf8') && !tracked) throw bad('draft-exists', `the draft ${path} exists.`);
    writeFileSync(path, text);
    updateStart(dir, cur => ({...cur, drafts: {...(cur.drafts ?? {}), [file]: {path, sha1: sha1(text)}}, ...(cur.receipts?.[file] ? {receipts: Object.fromEntries(Object.entries(cur.receipts).filter(([f]) => f !== file))} : {})}));
  }
  const e = parseLedger(readFileSync(path, 'utf8')).entries[0];
  return {output: describe(ctx, {name, kind, path, instr: firstTime(ctx, kind, level === 'recheck' ? undefined : hv(e, 'level') || undefined)}), path};
}
// A short re-check entry: the plan review's header with reviewer "same context", and the short sections.
function recheckText(kitRoot, text) {
  const head = text.slice(0, text.indexOf('\n## ')), block = shortBlock(kitRoot);
  return `${setHeader(head, 'reviewer', 'same context · <model>')}\n\n${block.slice(block.indexOf('## '))}\n`;
}

// A plan-review draft that holds the short sections of a re-check in the planner's context.
const isShort = text => /^reviewer: same context/m.test(text) && JSON.stringify(sectionsOf(text.slice(text.indexOf('\n\n') + 1)).map(x => x.heading)) === JSON.stringify(SHORT_SECTIONS);

// ---- a follow-up: a draft in `.govkit/drafts/follow-up.<plan|direct>.md`, submitted into its own commit on the records branch
const followPath = (ctx, name) => join(primaryTop(ctx.repo), '.govkit', 'drafts', `follow-up.${name === '-' ? 'direct' : name}.md`);
const followName = name => { if (name !== '-' && !NAME.test(name)) throw bad('bad-name', `"${name}" is neither a plan's name nor "-" for direct work.`); };
function followNew(ctx, o) {
  const {repo, kitRoot, env} = ctx, {name} = o;
  followName(name);
  const path = followPath(ctx, name), fresh = !existsSync(path);
  if (fresh) {
    const target = o.for === undefined ? '' : checkTarget(repo, o.for);
    let text = newEntry(kitRoot, 'follow-ups', 'follow-up', {action: 'follow-up', route: 'none', date: today(), session: sessionOf(env), base: shortRef(repo, defaultOrHead(repo)), status: 'offered', 'seen-in': name === '-' ? 'direct work' : name, ...(target ? {for: target === 'new capability' ? 'new' : target} : {})});
    text = text.replace(/^- entry: \?$/m, '- entry: 1');
    ensureExcluded(repo);
    mkdirSync(join(path, '..'), {recursive: true});
    writeFileSync(path, text);
  }
  return {output: describe(ctx, {name, kind: 'follow-up', path, instr: firstTime(ctx, 'follow-up')}) + 'Before submitting: write the title line (the follow-up in one line) and, on the `- for:` line at the foot, the one target: a capability that has a purpose, or `new` when none covers it. `--owner "<their words>"` on submit records their words and makes it open.\n', path};
}
const FOLLOW_SECTIONS = ['## Why it matters', '## What was seen', '## Possible approach', '## Not checked'];
function analyseFollow(ctx, text) {
  const e = footEntry(withoutInstructions(text)), rows = [], problems = [];
  if (!e) return {rows, problems: ['it must be a title, the sections, then a "## Record" foot of "- key: value" lines']};
  const title = /^# (.*)$/m.exec(e.body)?.[1].trim() ?? '', secs = sectionsOf(e.body);
  rows.push({name: 'Title', status: title === '' || /^<.*>$/.test(title) ? 'missing' : 'ok'});
  for (const h of FOLLOW_SECTIONS) { const s = secs.find(x => x.heading === h); rows.push({name: h, status: s && answerOf(s.lines) !== '' ? 'ok' : 'missing'}); }
  try { const target = hv(e, 'for'); if (target === '' || /^<.*>$/.test(target)) rows.push({name: 'for', status: 'missing'}); else checkTarget(ctx.repo, target); } catch (x) { problems.push(String(x.message).replace(/ \(retry-safe\)|^[a-z-]+ \([a-z-]+\): /g, '').replace(/ Nothing was written\.$/, '')); }
  return {rows, problems, title, e, secs};
}
function followSubmit(ctx, o) {
  const {name} = o;
  followName(name);
  const path = followPath(ctx, name);
  if (!existsSync(path)) throw bad('no-draft', `there is no follow-up draft for ${name}; make it: govkit record new ${name} follow-up.`);
  let text = readFileSync(path, 'utf8');
  if (o.section !== undefined) {
    const next = putSection(text, o.section, o.input ?? '');
    if (next === null || (o.input ?? '').trim() === '') throw bad('no-section', `give the answer to a section of the draft (${FOLLOW_SECTIONS.map(h => h.slice(3)).join(', ')}) on standard input: ... --section "<heading>" -`);
    text = next;
  } else if (o.file !== undefined) text = (o.file === '-' ? o.input : readFileSync(o.file, 'utf8')).replace(/\n*$/, '\n');
  text = withoutInstructions(text);
  writeFileSync(path, text);
  const a = analyseFollow(ctx, text), missing = a.rows.filter(r => r.status !== 'ok'), complete = !missing.length && !a.problems.length;
  const out = [`received: follow-up for ${name}`, ...a.rows.map(r => `${r.name.replace(/^## /, '')}: ${r.status}`), ...a.problems.map(p => `problem: ${p}`)];
  if (!complete) return {output: [...out, `incomplete: ${missing.length + a.problems.length} sections`].join('\n') + '\n', complete: false};
  const bodies = Object.fromEntries([['why', '## Why it matters'], ['seen', '## What was seen'], ['approach', '## Possible approach'], ['notChecked', '## Not checked']].map(([k, h]) => [k, answerOf(a.secs.find(x => x.heading === h).lines)]));
  const owner = o.owner === undefined ? '' : collapse(o.owner), target = hv(a.e, 'for');
  const r = commitFollowUp(ctx, {target: checkTarget(ctx.repo, target), summary: a.title, seenIn: seenInOf(ctx.repo, hv(a.e, 'seen-in')), owner, bodies});
  unlinkSync(path);
  return {output: [...out, 'complete', r.output.trimEnd()].join('\n') + '\n', complete: true, id: r.id};
}

// ---- record show
export function recordShow(ctx, {name, kind, id, instructions}) {
  checkKind(kind);
  if (kind === 'follow-up') { const path = followPath(ctx, name); if (!existsSync(path)) throw bad('no-draft', `there is no follow-up draft for ${name}; make it: govkit record new ${name} follow-up.`); return {output: describe(ctx, {name, kind, path, only: 'show', instr: instructions === true})}; }
  const {dir} = where(ctx, name), path = join(dir, fileOf(kind, id));
  if (!existsSync(path)) throw bad('no-draft', `there is no draft of ${kind}${id ? ` ${id}` : ''} for ${name}; make it: govkit record new ${name} ${kind}${id ? ` --id ${id}` : ''}.`);
  return {output: describe(ctx, {name, kind: kind === 'plan-review' && isShort(readFileSync(path, 'utf8')) ? 'recheck' : kind, id, path, only: 'show', instr: instructions === true})};
}

// ---- record submit
// The section's text replaced by an answer; the instruction lines of that section go with it.
function putSection(text, heading, answer) {
  const h = /^## /.test(heading) ? heading : `## ${heading}`, lines = text.split('\n'), i = lines.findIndex(l => l.toLowerCase() === h.toLowerCase());
  if (i < 0) return null;
  const j = lines.findIndex((l, k) => k > i && /^## /.test(l)), end = j < 0 ? lines.length : j;
  return [...lines.slice(0, i + 1), ...answer.replace(/\n+$/, '').split('\n'), ...(j < 0 ? [] : ['', ...lines.slice(end)])].join('\n').replace(/\n*$/, '\n');
}
function analyseLedger(ctx, {t, kind, text, stage}) {
  const {repo, kitRoot} = ctx, [record, entry] = LEDGER[kind], def = entryDef(kitRoot, record, entry), problems = [], rows = [];
  let ledger;
  try { ledger = parseLedger(text); } catch (e) { return {rows: [], problems: [String(e.message).split('\n')[0]]}; }
  if (ledger.title !== '' || !ledger.entries.length) return {rows: [], problems: ['it must hold entries and nothing else (each starting with an "entry:" line)']};
  const cmd = commandKeys(kitRoot, record, entry);
  let revised = false;
  try { revised = stage === 'open' && parseLedger(readAt(repo, 'HEAD', planLedger(t.name)) ?? '').entries.some(x => hv(x, 'kind') === 'approval'); } catch { /* none */ }
  ledger.entries.forEach((e, n) => {
    const pre = ledger.entries.length > 1 ? `entry ${n + 1}: ` : '', short = kind === 'recheck', heads = short ? SHORT_SECTIONS : sectionsFor(kitRoot, def, hv(e, 'level')), secs = sectionsOf(e.body);
    for (const h of heads) {
      const s = secs.find(x => x.heading === h), has = s && answerOf(s.lines) !== '';
      const status = def.commandFilled.has(h) || has || (entry === 'approval' && record === 'plan-ledger' && h === '## What changed' && !revised) ? 'ok' : 'missing';
      rows.push({name: `${pre}${h}`, status});
    }
    const skip = new Set(['authority', 'entry', ...cmd]);
    for (const m of validateEntry(kitRoot, e)) {
      const msg = m.replace(/^entry \S+: /, ''), key = /^(?:required key|the template's key) "([a-z-]+)"/.exec(msg)?.[1];
      if (/^section "/.test(msg) || (key && skip.has(key))) continue;
      problems.push(`${pre}${msg}`);
    }
    if (kind === 'evidence') {
      const tasks = parsePlan(planText(repo, t.name) ?? '').tasks.map(x => x.n);
      if (hv(e, 'task') !== '' && !tasks.includes(Number(hv(e, 'task')))) problems.push(`${pre}task ${hv(e, 'task')} is not a task of the plan (the tasks are ${tasks.join(', ') || 'none'})`);
    }
    if (kind === 'completion') {
      const sec = secs.find(x => x.heading === '## Scenarios'), lines = (sec?.lines ?? []).filter(l => /^- /.test(l) && !isInstruction(l)), plan = scenarioRowsSafe(ctx, t);
      const norm = s => collapse(s).toLowerCase(), line = r => lines.find(l => norm(l.slice(2)).startsWith(`${norm(r.key)}:`) || norm(l.slice(2)).startsWith(`${norm(r.also)}:`));
      for (const r of plan) {
        const l = line(r), result = l ? collapse(l.slice(2).slice(l.slice(2).indexOf(':') + 1)) : '';
        if (!l) problems.push(`${pre}Scenarios has no line for ${r.key}`);
        else if (r.by === 'owner' && !/^observed:\s*\S/i.test(result)) problems.push(`${pre}Scenarios, ${r.key}: the owner's row needs "observed: <their words>" or "observed: accepted without observing: <their words>"`);
        else if (r.by !== 'owner' && result === '') problems.push(`${pre}Scenarios, ${r.key}: the line says nothing`);
      }
      for (const l of lines) if (plan.length && !plan.some(r => line(r) === l)) problems.push(`${pre}Scenarios names "${collapse(l.slice(2).split(':')[0])}", which is no scenario of the plan`);
    }
  });
  return {rows, problems};
}
const scenarioRowsSafe = (ctx, t) => { try { return scenarioRows(ctx, t); } catch { return []; } };
function analyseItem(ctx, {t, kind, id, text, dir}) {
  const {repo} = ctx, ref = defaultOrHead(repo), rows = [], problems = [];
  if (kind === 'purpose') {
    if (!text.startsWith(`# ${id}\n`)) problems.push(`it must begin "# ${id}", the capability it is the purpose of`);
    for (const f of PURPOSE_FIELDS) rows.push({name: f, status: purposeField(text, f) ? 'ok' : 'missing'});
    const ph = placeholderIn(dropInstructionLines(text), templatePlaceholders(ctx.kitRoot, 'capability'));
    if (ph) problems.push(`a placeholder is still in the text: ${ph}`);
    if (!footEntry(text)) problems.push('it needs a "## Record" foot of "- key: value" lines');
    return {rows, problems};
  }
  const it = readItem(text);
  if (!it) return {rows, problems: ['it must be a title, the sections, then a "## Record" foot of "- key: value" lines']};
  const heads = it.parsed.sections ?? [];
  for (const h of ['Why', 'Contributes to', 'What changes', 'You will see', 'Not included', 'Depends on']) {
    const v = { 'Why': it.parsed.why, 'Contributes to': it.parsed.contributesText, 'What changes': it.parsed.whatChanges, 'You will see': it.parsed.see, 'Not included': it.parsed.notIncluded, 'Depends on': it.parsed.dependsText }[h];
    rows.push({name: `## ${h}`, status: heads.includes(h) && String(v ?? '').trim() ? 'ok' : 'missing'});
  }
  for (const c of it.parsed.capabilities) rows.push({name: `## Capability: ${c.name}`, status: c.ops.length ? 'ok' : 'missing'});
  if (!it.summary) problems.push('the Record foot has no summary: write the outcome in one line');
  // The capabilities the project has, and those this intent drafts a purpose for.
  const drafted = dir && existsSync(dir) ? readdirSync(dir).map(f => /^purpose\.(.+)\.md$/.exec(f)?.[1]).filter(Boolean) : [];
  const capabilities = [...capabilityNames(repo), ...drafted];
  for (const m of checkItem(it.parsed, {id, requirementsOf: c => requirementsAt(repo, ref, c), capabilities, placeholders: templatePlaceholders(ctx.kitRoot, 'items')})) problems.push(m.replace(/^item "[^"]*"(?:: |, )?/, ''));
  return {rows, problems: [...new Set(problems)], notes: itemNotes(it.parsed, id)};
}
function analysePlan(ctx, {t, stage, text}) {
  const {repo, kitRoot} = ctx, plan = parsePlan(text), ref = defaultOrHead(repo), view = projectItems(repo, ref, {except: t.name}), items = Object.fromEntries(plan.items.filter(id => view.wanted[id] ?? view.all[id]).map(id => [id, view.wanted[id] ?? view.all[id]]));
  const bad = checkPlan(plan, {items, researchCount: 0, placeholders: templatePlaceholders(kitRoot, 'plan')}).filter(m => !/Research relied on: #/.test(m));
  const meaning = bad.filter(m => !tasksPartProblem(m)), tasks = bad.filter(tasksPartProblem);
  const rows = [{name: 'Meaning', status: meaning.length ? 'missing' : 'ok'}, {name: 'Tasks', status: stage === 'intent' ? 'ok' : tasks.length ? 'missing' : 'ok'}];
  return {rows, problems: stage === 'intent' ? meaning : bad};
}

// `record submit <name>` with no kind: every draft the started action has, one receipt each.
function submitAll(ctx, o) {
  if (o.section !== undefined || o.file !== undefined) throw bad('needs-kind', 'give the kind to submit one section or a file: govkit record submit <name> <kind> --section "<heading>" -');
  const {t, stage, dir, started} = where(ctx, o.name);
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}.`);
  const files = Object.keys(started.drafts ?? {}).filter(f => kindOfFile(f) && existsSync(join(dir, f)));
  if (stage === 'intent' && existsSync(join(dir, 'plan.md')) && !files.includes('plan.md')) files.push('plan.md');
  if (!files.length) throw bad('no-draft', `${started.action} has no draft for ${t.label}; make one: govkit record new ${t.name} <kind>.`);
  const got = files.map(f => { const k = kindOfFile(f); return recordSubmit(ctx, {name: o.name, kind: k.kind, id: k.id}); }), n = got.filter(r => !r.complete).length;
  return {output: got.map(r => r.output).join('\n') + `\n${n ? `${n} of ${got.length} records incomplete` : `all ${got.length} records complete`}\n`, complete: n === 0};
}

export function recordSubmit(ctx, o) {
  const {repo} = ctx, {name, kind} = o;
  if (kind === undefined) return submitAll(ctx, o);
  checkKind(kind);
  if (kind === 'follow-up') return followSubmit(ctx, o);
  const w = where(ctx, name), {t, stage, dir} = w, started = w.started, file = fileOf(kind, o.id), path = join(dir, file);
  if (!started || started.target !== t.label) throw bad('not-started', `no action was started for ${t.label}; run govkit start <action> ${t.name}.`);
  if ((kind === 'item' || kind === 'purpose') && o.id === undefined) throw bad('bad-name', `a ${kind} is submitted with --id <${kind === 'item' ? 'item id' : 'capability'}>.`);
  let planPath = path;
  if (kind === 'plan' && stage === 'open') planPath = join(repo, planFile(t.name));
  if (!existsSync(planPath)) throw bad('no-draft', `there is no draft of ${kind}${o.id ? ` ${o.id}` : ''} for ${name}; make it: govkit record new ${name} ${kind}${o.id ? ` --id ${o.id}` : ''}.`);
  let text = readFileSync(planPath, 'utf8');
  if (o.file !== undefined && o.section === undefined) {
    const given = o.file === '-' ? o.input : readFileSync(o.file, 'utf8');
    if (given === undefined) throw bad('no-input', 'nothing was given to submit.');
    text = given.replace(/\n*$/, '\n');
  } else if (o.section !== undefined) {
    const answer = o.file !== undefined && o.file !== '-' ? readFileSync(o.file, 'utf8') : o.input;
    if (answer === undefined || answer.trim() === '') throw bad('no-input', `give the answer to "${o.section}" on standard input: ... --section "${o.section}" -`);
    const next = putSection(text, o.section, answer);
    if (next === null) throw bad('no-section', `the draft has no section "${o.section}"; its sections are ${sectionsOf(text).map(s => s.heading.replace(/^## /, '')).join(', ')}.`);
    text = next;
  }
  const r = receive(ctx, {t, stage, dir, file, path: planPath, text, kind, id: o.id});
  const out = [`received: ${kind}${o.id ? ` ${o.id}` : ''} for ${name}`, ...r.rows.map(x => `${x.name.replace(/^## /, '')}: ${x.status}`), ...r.problems.map(p => `problem: ${p}`), ...(r.notes ?? []).map(n => `note: ${n}`),
    r.complete ? 'complete' : `incomplete: ${r.count} section${r.count === 1 ? '' : 's'}`];
  if (!r.complete && o.section === undefined && kind in LEDGER) out.push(`Answer a section: govkit record submit ${name} ${kind} --section "<heading>" -   (the answer on standard input)`);
  return {output: out.join('\n') + '\n', complete: r.complete};
}
// The text of a draft taken in: checked, its answered sections stripped of their instructions and written back, the receipt (kind, time, hash of the text kept) put in the start record.
export function receive(ctx, {t, stage, dir, file, path, text, kind, id}) {
  const label = kind === 'plan-review' && isShort(text) ? 'recheck' : kind;
  const a = kind in LEDGER ? analyseLedger(ctx, {t, kind: label, text, stage}) : kind === 'plan' ? analysePlan(ctx, {t, stage, text}) : analyseItem(ctx, {t, kind, id, text, dir});
  text = withoutInstructions(text);
  writeFileSync(path, text);
  const count = a.rows.filter(r => r.status !== 'ok').length + a.problems.length, complete = count === 0;
  updateStart(dir, cur => ({...cur, receipts: {...(cur.receipts ?? {}), [file]: {kind, ...(id ? {id} : {}), at: new Date().toISOString(), sha1: sha1(text), complete, missing: a.rows.filter(r => r.status !== 'ok').map(r => r.name.replace(/^## /, '')), problems: a.problems}}}));
  return {...a, complete, count, text};
}

// ---- the route's gate: a record the route commits is validated there and then when it was never submitted or changed since its receipt;
// the route refuses only when something is missing or wrong (the receipt's list).
// `files`: [{file, text, path}] of the drafts the route commits. Returns {problems, texts}: the lines of what is wrong, and the checked text of each file.
export function gate(ctx, {t, stage, dir, started, name, files}) {
  const problems = [], texts = {};
  for (const {file, text, path} of files) {
    const k = kindOfFile(file), cmd = k ? submitLine(name, file) : null;
    let r = started.receipts?.[file];
    if (!r || r.sha1 !== sha1(text)) {
      if (!k) continue;
      const got = receive(ctx, {t, stage, dir, file, path, text, kind: k.kind, id: k.id});
      texts[file] = got.text; r = {complete: got.complete, missing: got.rows.filter(x => x.status !== 'ok').map(x => x.name.replace(/^## /, '')), problems: got.problems};
    }
    if (!r.complete) problems.push(`${file}: incomplete, ${[r.missing.length ? `missing ${r.missing.join(', ')}` : '', ...(r.problems ?? [])].filter(Boolean).join('; ')}${cmd ? `; answer it and run ${cmd}` : ''}`);
  }
  return {problems, texts};
}
export const gateRefusal = (problems, tail) => refuse('record-incomplete', 'retry-safe', problems.join('; ') + '.', tail);
