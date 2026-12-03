// Writes and reads record entries (idea and change ledgers, the idea artifact, research, follow-ups), shows the grouped view,
// and commits and publishes records without a checkout. Node built-ins only.
// Usage: node bin/record.mjs <write|read> … [--json]   (see `node bin/record.mjs help`)
// Exit codes: 0 success; 1 a record or Git step was refused or failed (one line on stderr names the cause); 2 unknown command or option.
import {readFileSync, realpathSync} from 'node:fs';
import {join, resolve, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {commitFiles, publishBranch, listDrafts, DRAFTS_LIMIT} from './lib/git-store.mjs';
import {buildView, renderView} from './lib/view.mjs';
import {catalogue, parseRecord, validateRecord, writeEntry, numberOf, body, get, sectionSha, HEADER_KEYS, derivedHeader, sectionLines} from './lib/records.mjs';
import {unclaimedPaths} from './lib/execute.mjs';
import {caller, currentState} from './lib/session-adapter.mjs';
import {git} from './lib/git-store.mjs';
import {ideasRead, sequenceStatus, latestSequence, itemMatches} from './lib/state.mjs';
import {readAt} from './lib/git-store.mjs';
import {traceRows, draftTrace} from './lib/trace-table.mjs';
import {lineageOf} from './lib/action-admission.mjs';
import {didYouMean, exactCall} from './lib/suggest.mjs';
import {reviewCommits} from './lib/dispatch.mjs';

// C3b design D7: in a session with a GOVERNED label the header's target, action, session, base and date come from the label, the
// reference, Git and the clock, and an option the label supplies is refused. Under a change.propose label, --change <name> is
// accepted for an entry of the change ledger inside that change's worktree; so it is in a planner session under any other label
// naming an idea, for a change that idea became (task 11.7 (d)). `route` is `pending` when not given. Outside a session, or
// under a label that is not GOVERNED, the options work as before (route pending when not given).
const SUPPLIED = ['idea', 'change', 'action', 'session', 'base', 'date'];
export function headerFromLabel(flags, {env = process.env, me = caller(env), cwd = process.cwd()} = {}) {
  const asGiven = {...flags};   // R2b D2.7: the call as given, for the exact call a refusal prints
  flags.route ??= 'pending';
  if (!me.reference) return flags;
  const st = currentState(me, env).state, label = st?.label;
  if (label?.mode !== 'GOVERNED') return flags;
  const [kind, name] = label.target.split(' ');
  // Task 11.7 (d): in a planner session under a label naming an idea, an entry of the change ledger of a change that idea became takes the change from
  // --change or the file's path (openspec/changes/<name>/ledger.md); the change's origin entry must name the idea.
  const pathChange = /(?:^|\/)openspec\/changes\/([^/]+)\/ledger\.md$/.exec(String(flags.file ?? ''))?.[1];
  const ideaPlanner = kind === 'idea' && label.action !== 'change.propose' && st?.profile === 'planner';
  if (ideaPlanner && flags.record === 'change-ledger') {
    flags.change ??= pathChange;
    let origin = null; try { origin = parseRecord(readFileSync(flags.file, 'utf8')).entries.find(e => e.header.some(h => h.key === 'kind' && h.value === 'origin')); } catch { /* no file */ }
    const from = origin?.header.find(h => h.key === 'idea')?.value;
    if (!flags.change || from !== name) throw new Error(`not-this-idea (retry-safe): this session's label names idea ${name}; an entry of a change ledger under it needs --change <name> or a file openspec/changes/<name>/ledger.md whose origin entry names idea ${name}${flags.change ? ` (change ${flags.change}'s origin names ${from ?? 'no idea'})` : ''}`);
  }
  const originChange = flags.record === 'change-ledger' && flags.change !== undefined && (label.action === 'change.propose' || ideaPlanner);
  // C7a D7: an --idea, --change or --action equal to the label's value is accepted and ignored, and the output says so
  const same = k => flags[k] !== undefined && ((k === 'action' && flags.action === label.action) || (k === kind && k !== 'action' && flags[k] === name));
  const ignored = SUPPLIED.filter(k => same(k) && !(k === 'change' && originChange));
  Object.defineProperty(flags, 'ignored', {value: ignored, enumerable: false, configurable: true});
  const given = SUPPLIED.filter(k => flags[k] !== undefined && !(k === 'change' && originChange) && !ignored.includes(k));
  if (given.length) throw new Error(`header-from-label (retry-safe): in a session the header comes from its label; drop ${given.map(k => '--' + k).join(', ')}. Run instead:\n${exactCall('./osgk record-header', asGiven, given)}\nNothing was written.`);
  if (originChange) {
    const branch = git(cwd, ['symbolic-ref', '--short', 'HEAD'], {soft: true})?.trim();
    if (branch !== `change/${flags.change}`) throw new Error(`wrong-checkout (stop): --change ${flags.change} writes the change ledger's entry inside that change's worktree (branch change/${flags.change}); this checkout is on ${branch ?? 'no branch'}`);
    if (kind === 'idea' && flags.kind === 'origin') flags.idea = name;   // the origin entry names the idea as a property; no other entry declares it
  } else if (kind === 'change' && label.action === 'change.complete' && flags.record === 'idea-ledger') {
    // C6 D1: change.complete's realized disposition is an entry of the idea ledger of the idea the change came from
    const idea = lineageOf(cwd, label.target).idea;
    if (!idea) throw new Error(`no-idea (stop): change ${name} names no idea in its origin entry; an idea-ledger entry under this label has no idea to name`);
    flags.idea = idea;
  } else flags[kind] = name;
  flags.action = label.action;
  flags.session = me.reference;
  const ideas = ideasRead(cwd);
  flags.base = ideas?.tip ?? git(cwd, ['rev-parse', 'HEAD']).trim();
  flags.date = new Date().toISOString().slice(0, 10);
  return flags;
}

const BOOLEAN = new Set(['json']);
export function parseArgs(argv, known) {
  const flags = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { rest.push(a); continue; }
    const eq = a.indexOf('='), name = eq > 0 ? a.slice(2, eq) : a.slice(2);
    if (BOOLEAN.has(name)) { flags[name] = true; continue; }
    const v = eq > 0 ? a.slice(eq + 1) : argv[++i];
    if (v === undefined) throw Object.assign(new Error(`option --${name} needs a value`), {code: 2});
    if (known && !known(name)) throw Object.assign(new Error(`unknown option --${name}${didYouMean('--' + name, USAGE)}`), {code: 2});
    flags[name] = v;
  }
  return {flags, rest};
}
const USAGE = `usage:
  node bin/record.mjs write --file <path> --record <id> --kind <entry> (--idea <slug> | --change <name>) --action <action> --route <route> --session <session> --source "<source>" --purpose "<purpose>" --authority "<authority>" --base <commit> --summary "<one line>" [--date <yyyy-mm-dd>] [--number <id>] [--body-file <path|->] [--<property> <value> …] [--json] (--help prints this)
  node bin/record.mjs read <file> [--json]
  node bin/record.mjs commit --branch <name> --message-file <file> [--repo <path>] [--remote origin] [--json] <path>…
  node bin/record.mjs view <file>… [--json]
  node bin/record.mjs drafts [--repo <path>] [--remote origin] [--json]
  node bin/record.mjs publish --remote <name> [--branch ideas] [--repo <path>] [--json]`;

// C7a D7: in a session with a GOVERNED label, `--help` prints only the session form: the header's target, action, session, base and
// date come from the label, so none is an option.
const SESSION_USAGE = 'usage:\n  node bin/record.mjs write --file <path> --record <id> --kind <entry> [--route <route>] --source "<source>" --purpose "<purpose>" --authority "<authority>" --summary "<one line>" [--number <id>] [--body-file <path|->] [--<property> <value> …] [--json] (--help prints this)';
const sessionLabel = env => { try { const me = caller(env); const l = me.reference ? currentState(me, env).state?.label : null; return l?.mode === 'GOVERNED' ? l : null; } catch { return null; } };

// Task 2.1 (decision 1): the values an evidence entry for a task already holds, each only when not given, and its `## Path or commit`
// section drafted when the body leaves it empty or out. Returns {fields, body}.
export function evidenceDefaults({task, outcome, text, given = {}, wt = null, name = null}) {
  const fields = {};
  const claim = (sectionLines(text ?? '', 'Claim').map(l => l.replace(/\s+/g, ' ').trim()).find(Boolean) ?? '').slice(0, 120);
  const dflt = {source: `task ${task} of tasks.md, its proof and the delivered work`, authority: 'none needed', ...(outcome ? {purpose: `record task ${task} as ${outcome}`, summary: `task ${task} ${outcome}: ${claim}`.trimEnd()} : {})};
  for (const [k, v] of Object.entries(dflt)) if (given[k] === undefined) fields[k] = v;
  let out = text;
  if (text !== null && text !== undefined && wt && name) {
    let paths = null; try { paths = unclaimedPaths({wt, name}); } catch { /* no repository here: the section stays as given */ }
    if (paths) {
    const want = paths.length ? paths.map(p => `- ${p}`).join('\n') : 'none', ls = text.replace(/\r\n/g, '\n').split('\n'), at = ls.findIndex(l => l.trimEnd() === '## Path or commit');
    if (at >= 0) { const end = ls.findIndex((l, i) => i > at && /^## /.test(l)), seg = ls.slice(at + 1, end < 0 ? undefined : end); if (!seg.join('').trim()) out = [...ls.slice(0, at + 1), want, '', ...(end < 0 ? [] : ls.slice(end))].join('\n'); }
    else { const next = ls.findIndex(l => l.trimEnd() === '## Limitation' || l.trimEnd() === '## Verification'); if (next >= 0) out = [...ls.slice(0, next), '## Path or commit', want, '', ...ls.slice(next)].join('\n'); }
    }
  }
  return {fields, body: out};
}

// Task 5.1 (decision 4): what a command knows is drafted, and a value the agent gives that equals it is accepted; a given value
// that differs is kept (it is the agent's judgment), so no draft ever overrides a stated value.
// A body's section: its start and end line indexes, or null.
const sectionAt = (ls, name) => { const at = ls.findIndex(l => l.trimEnd() === `## ${name}`); if (at < 0) return null; const end = ls.findIndex((l, i) => i > at && /^## /.test(l)); return {at, end: end < 0 ? ls.length : end}; };
// Puts `text` under `## name` when the section is empty or missing (before `before`, the first of those headings present, else at the end); `prepend` puts it ahead of text already there.
export function draftSection(text, name, drafted, {before = [], prepend = false} = {}) {
  const ls = String(text).replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n'), sec = sectionAt(ls, name);
  if (sec) {
    const have = ls.slice(sec.at + 1, sec.end).join('\n').trim();
    if (have && (!prepend || have.includes(drafted.split('\n')[0]))) return ls.join('\n') + '\n';
    return [...ls.slice(0, sec.at + 1), drafted, ...(have ? ['', have] : []), '', ...ls.slice(sec.end)].join('\n').replace(/\n+$/, '\n');
  }
  const at = before.map(b => sectionAt(ls, b)).filter(Boolean).sort((a, b) => a.at - b.at)[0];
  return (at ? [...ls.slice(0, at.at), `## ${name}`, drafted, '', ...ls.slice(at.at)] : [...ls, '', `## ${name}`, drafted]).join('\n') + '\n';
}
// A review disposition's `of`, from the `of:` line that opens each section under `## Lines`: `review 3 lines 2, 4; blocker 5`.
// null when any section's `of:` is missing or none of them names a review, a blocker or a follow-up.
export function dispositionOf(text) {
  const ls = String(text ?? '').split('\n'), sec = sectionAt(ls, 'Lines'); if (!sec) return null;
  const reviews = new Map(), blockers = new Set(), ups = new Set(); let heads = 0, ofs = 0, expect = false;
  for (const l of ls.slice(sec.at + 1, sec.end)) {
    if (/^### /.test(l)) { heads++; expect = true; continue; }
    if (!expect || !l.trim()) continue;
    expect = false;
    const m = /^of: ?(.*)$/.exec(l); if (!m) continue; ofs++;
    for (const seg of m[1].split(';')) {
      const r = /\breview(?: entry)? (\d+)(?:,? lines? ([\d, and]+))?/i.exec(seg);
      if (r) { const set = reviews.get(Number(r[1])) ?? (reviews.set(Number(r[1]), new Set()), reviews.get(Number(r[1]))); for (const n of (r[2] ?? '').match(/\d+/g) ?? []) set.add(Number(n)); }
      for (const b of seg.matchAll(/\bblockers? (\d+)/gi)) blockers.add(Number(b[1]));
      for (const f of seg.matchAll(/\bfollow-up (\S+)/gi)) ups.add(f[1]);
    }
  }
  if (!heads || ofs !== heads || !(reviews.size || blockers.size || ups.size)) return null;
  const num = a => [...a].sort((x, y) => x - y);
  return [...[...reviews.entries()].sort((a, b) => a[0] - b[0]).map(([n, ls]) => ls.size ? `review ${n} line${ls.size > 1 ? 's' : ''} ${num(ls).join(', ')}` : `review ${n}`),
    ...(blockers.size ? [`blocker ${num(blockers).join(', ')}`] : []), ...[...ups].map(f => `follow-up ${f}`)].join('; ');
}
// An origin entry's `## Idea` and `## Roadmap item`, from the ideas branch at its tip: the idea and the commit its records are read at,
// and the sequence item at that commit (its fields), or for a single change the sequencing decision entry. Each only when the body
// leaves the section empty or out; null when the ideas branch or the idea cannot be read.
export function originDraft({file, idea, item, text}) {
  try {
    const wt = resolve(file, '..'), common = git(wt, ['rev-parse', '--path-format=absolute', '--git-common-dir'], {soft: true})?.trim(); if (!common || !idea) return text;
    const repo = resolve(common, '..'), ideas = ideasRead(repo); if (!ideas) return text;
    const ideaText = readAt(repo, ideas.ref, `ideas/${idea}/idea.md`); if (ideaText === null) return text;
    const at = ideas.tip.slice(0, 9), seq = latestSequence(ideaText), it = seq && item && item !== 'none' ? seq.items.find(i => itemMatches(i, item)) : null;
    let out = draftSection(text, 'Idea', `idea ${idea}; its records read on the ideas branch at ${at} (${ideas.source}): the intent, the research and the sequence or sequencing decision.`, {before: ['Roadmap item']});
    let road;
    if (it) road = [`item ${it.number}. ${it.name}, from sequence version ${seq.version} at ${at}:`, ...Object.entries(it.fields).map(([k, v]) => `${k}: ${String(v).replace(/\n+/g, ' ').trim()}`)].join('\n');
    else { const led = readAt(repo, ideas.ref, `ideas/${idea}/ledger.md`); let d = null; try { d = parseRecord(led ?? '').entries.filter(e => get(e, 'kind') === 'sequencing decision').at(-1) ?? null; } catch { /* none */ }
      road = `none: a single change${d ? `; the sequencing decision is entry ${numberOf(d)} of the idea's ledger at ${at}` : ''}.`; }
    return draftSection(out, 'Roadmap item', road);
  } catch { return text; }
}
// An acceptance entry's drafts from the change ledger being written: `of` (the delivery review entry and the evidence entries its
// own `of` names), the `## Delivery commit` section, and for the last item of a sequence the statuses under `## Realized`.
export function acceptanceDefaults({file, text, given = {}}) {
  const out = {fields: {}, body: text};
  let es; try { es = parseRecord(readFileSync(file, 'utf8')).entries; } catch { return out; }
  const reviews = es.filter(e => get(e, 'kind') === 'review' && get(e, 'action') === 'review.delivery'), rv = reviews.findLast(e => get(e, 'route') === 'delivery passed') ?? reviews.at(-1);
  if (!rv) return out;
  const n = numberOf(rv), sha = sectionSha(rv, 'reviewed commit'), ev = [...new Set(String(get(rv, 'of') ?? '').match(/\d+/g) ?? [])].filter(x => x !== String(n));
  if (given.of === undefined) out.fields.of = `review ${n}${ev.length ? `; evidence ${ev.join(', ')}` : ''}`;
  if (text !== null && text !== undefined) {
    if (sha) out.body = draftSection(out.body, 'Delivery commit', `${sha}, review entry ${n}`, {before: ['Approval', 'Realized']});
    const rz = realizedStatuses(file, es);
    if (rz) out.body = draftSection(out.body, 'Realized', rz, {prepend: true});
  }
  return out;
}
// The statuses `sequence-status` shows for the origin's idea, when this change is the sequence's last unfinished item (every other
// item delivered or dropped); null otherwise, or when they cannot be read.
function realizedStatuses(file, es) {
  try {
    const origin = es.find(e => get(e, 'kind') === 'origin'), idea = String(get(origin ?? {header: []}, 'idea') ?? '').trim(), name = get(es[0], 'change');
    if (!idea || idea === 'none' || !name) return null;
    const wt = resolve(file, '..'), common = git(wt, ['rev-parse', '--path-format=absolute', '--git-common-dir'], {soft: true})?.trim(); if (!common) return null;
    const seq = sequenceStatus(resolve(common, '..'), {idea}).sequences[0]; if (!seq) return null;
    const mine = seq.items.filter(i => i.changes.some(c => c.name === name)); if (!mine.length) return null;
    if (!seq.items.every(i => mine.includes(i) || ['delivered', 'dropped'].includes(i.status))) return null;
    return [`sequence-status for idea ${idea} (sequence version ${seq.version}):`, ...seq.items.map(i => `- ${i.number}. ${i.name}: ${mine.includes(i) ? 'this change (accepted on this yes)' : i.status}${i.changes.length ? ` (${i.changes.map(c => c.name).join(', ')})` : ''}`)].join('\n');
  } catch { return null; }
}
const commands = {
  view(argv) {
    const {flags, rest} = parseArgs(argv);
    if (!rest.length) throw Object.assign(new Error('view needs at least one record file'), {code: 2});
    const cat = catalogue(), files = rest.map(path => ({path, text: readFileSync(path, 'utf8')}));
    for (const f of files) { const errs = validateRecord(parseRecord(f.text), cat); if (errs.length) throw new Error(`${f.path}: ${errs[0]}`); }
    const v = buildView(files);
    return flags.json ? JSON.stringify(v, null, 2) : renderView(v);
  },
  drafts(argv) {
    const {flags} = parseArgs(argv, n => ['repo', 'remote', 'json'].includes(n));
    const r = listDrafts({repo: flags.repo ?? process.cwd(), remote: flags.remote ?? 'origin'});
    if (flags.json) return JSON.stringify({...r, limit: DRAFTS_LIMIT}, null, 2);
    return [...(r.drafts.length ? r.drafts.map(d => `${d.kind} ${d.path} in ${d.checkout} (${d.branch ?? 'no branch'}) — ${d.committed}${d.diverged ? ' (local and published ideas have diverged; compared with the local one)' : ''}`) : ['no uncommitted drafts.']),
      ...r.stale.map(d => `stale copy: ${d.path} in ${d.checkout}`),
      ...r.unreadable.map(u => `not readable: ${u.checkout} (${u.reason})`), DRAFTS_LIMIT].join('\n');
  },
  publish(argv) {
    const {flags} = parseArgs(argv, n => ['repo', 'remote', 'branch', 'json'].includes(n));
    if (!flags.remote) throw Object.assign(new Error('publish needs --remote <name>'), {code: 2});
    const r = publishBranch({repo: flags.repo ?? process.cwd(), remote: flags.remote, branch: flags.branch ?? 'ideas'});
    return flags.json ? JSON.stringify(r) : `${flags.branch ?? 'ideas'}: published to ${flags.remote} in ${r.attempts} attempt${r.attempts > 1 ? 's' : ''}${r.rebuilt ? `, ${r.rebuilt} local commit${r.rebuilt > 1 ? 's' : ''} rebuilt` : ''}`;
  },
  commit(argv) {
    const {flags, rest} = parseArgs(argv, n => ['repo', 'branch', 'message-file', 'remote', 'json'].includes(n));
    if (!flags.branch || !flags['message-file'] || !rest.length) throw Object.assign(new Error('commit needs --branch, --message-file and at least one path'), {code: 2});
    const r = commitFiles({repo: flags.repo ?? process.cwd(), branch: flags.branch, paths: rest, message: readFileSync(flags['message-file'], 'utf8'), remote: flags.remote ?? 'origin'});
    return flags.json ? JSON.stringify(r) : r.unchanged ? `${flags.branch}: nothing to commit (${r.commit})` : `${flags.branch}: committed ${r.commit} (attempt ${r.attempts})`;
  },
  write(argv, ctx = {}) {
    const {flags} = parseArgs(argv);
    if (flags.kind === 'review disposition') {   // task 12.4: the route writes the round and the reach, this command the authority pointer
      for (const [o, by] of [['round', 'the route'], ['reach', 'the route'], ['authority', 'record-header']]) if (flags[o] !== undefined) throw new Error(`computed (retry-safe): --${o} is written by ${by}; drop it. Nothing was written.`);
      flags.authority = 'the Owner direction section of this entry';
    }
    // task 1.1: the record and its target come from the file's path; a given value equal to it is accepted and ignored, a different one refused
    const derived = derivedHeader({file: flags.file}), derivedIgnored = [];
    for (const k of ['record', 'idea', 'change']) {
      const want = derived[k]; if (want === undefined || flags[k] === undefined) continue;
      if (flags[k] !== want) throw new Error(`derived-differs (retry-safe): --${k} ${flags[k]} differs from ${want}, derived from ${flags.file}. Nothing was written.`);
      derivedIgnored.push(k);
    }
    flags.record ??= derived.record;
    headerFromLabel(flags, ctx);
    for (const k of ['idea', 'change']) if (flags[k] === undefined && derived[k] !== undefined) flags[k] = derived[k];
    const need = k => { if (!flags[k]) throw new Error(`--${k} is missing`); return flags[k]; };
    const file = need('file'), record = need('record'), kind = need('kind');
    // --idea / --change name the target; for an entry that declares `idea` as a property (the change origin), only its own target key is the target
    const tk = catalogue().def(record, kind)?.targetKey, tkeys = tk ? [tk] : ['idea', 'change'];
    const target = Object.fromEntries(tkeys.filter(k => flags[k] !== undefined).map(k => [k, flags[k]]));
    const fields = Object.fromEntries(HEADER_KEYS.filter(k => flags[k] !== undefined).map(k => [k, flags[k]]));
    const skip = new Set(['file', 'record', 'kind', ...tkeys, 'number', 'json', 'body-file', ...HEADER_KEYS]);
    const bodyText = flags['body-file'] === undefined ? null : flags['body-file'] === '-' ? readFileSync(0, 'utf8') : readFileSync(flags['body-file'], 'utf8');   // R2b D3
    let bodyOut = bodyText;
    if (record === 'change-ledger' && kind === 'evidence' && flags.task === 'none') {   // task 6.1: the tests entry the route names
      const claim = (sectionLines(bodyText ?? '', 'Claim').map(l => l.replace(/\s+/g, ' ').trim()).find(Boolean) ?? '').slice(0, 120);
      for (const [k, v] of Object.entries({source: 'the tests run for the delivery before its commit', purpose: 'Tests run before the delivery commit', authority: 'none needed', summary: `tests run before the delivery commit: ${claim}`.trimEnd()})) if (flags[k] === undefined) fields[k] = v;
    }
    if (record === 'change-ledger' && kind === 'evidence' && flags.task && flags.task !== 'none') {   // task 2.1
      const m = /^(.*)\/openspec\/changes\/([^/]+)\/(?:ledger\.md|units\/[^/]+\.md)$/.exec(resolve(file));
      const d = evidenceDefaults({task: flags.task, outcome: flags.outcome, text: bodyText, given: flags, wt: m?.[1] ?? null, name: m?.[2] ?? null});
      Object.assign(fields, d.fields); bodyOut = d.body;
    }
    if (record === 'change-ledger' && kind === 'acceptance') {   // task 5.1
      const d = acceptanceDefaults({file: resolve(file), text: bodyOut, given: flags}); if (d.fields.of !== undefined) flags.of = d.fields.of; bodyOut = d.body;
    }
    if (record === 'change-ledger' && kind === 'origin' && bodyOut !== null) bodyOut = originDraft({file: resolve(file), idea: flags.idea, item: flags.item, text: bodyOut});   // task 5.1
    if (record === 'idea-ledger' && kind === 'disposition' && bodyOut !== null && ['withdrawn', 'absorbed', 'superseded'].includes(flags.outcome)) {   // task 5.1
      const read = f => { try { return readFileSync(join(dirname(resolve(file)), f), 'utf8'); } catch { return null; } };
      const ideaText = read('idea.md'); if (ideaText !== null) bodyOut = draftTrace(bodyOut, traceRows(ideaText, read('research.md')));
    }
    const notes = [];   // task 13.3: what this command did not write, said in its output
    if (record === 'change-ledger' && kind === 'review' && ['review.planning', 'review.delivery'].includes(flags.action) && flags.change) {
      const at = bodyText === null ? -1 : bodyText.search(/^## Coverage and rigor[ \t]*$/m);
      if (at < 0) notes.push('reviewed commit and baseline not written: give the body with --body-file and a "## Coverage and rigor" section; record-header then writes both lines');
      else {
        const c = reviewCommits(ctx.cwd ?? process.cwd(), flags.change, flags.action);
        const from = bodyText.indexOf('\n', at) + 1, rest = bodyText.slice(from), end = rest.search(/^## /m), sec = end < 0 ? rest : rest.slice(0, end), after = end < 0 ? '' : rest.slice(end);
        const kept = sec.replace(/^(reviewed commit|baseline):.*\n?/gim, '').replace(/\s+$/, '');
        bodyOut = `${bodyText.slice(0, from)}${kept}${kept ? '\n' : ''}reviewed commit: ${c.reviewed}\nbaseline: ${c.baseline}\n${after ? '\n' + after : ''}`;
      }
    }
    if (kind === 'review disposition' && bodyOut !== null && flags.of === undefined) { const o = dispositionOf(bodyOut); if (o) flags.of = o; }   // task 5.1
    const props = Object.fromEntries(Object.entries(flags).filter(([k]) => !skip.has(k)));
    const r = writeEntry({path: file, record, kind, target, fields, props, ...(flags.number ? {number: flags.number} : {}), ...(bodyOut !== null ? {body: bodyOut} : {})});
    const ign = (flags.ignored ?? []).filter(k => !derivedIgnored.includes(k));
    return flags.json ? JSON.stringify({...r, ...(ign.length || derivedIgnored.length ? {ignored: [...ign.map(k => `--${k}: matches the session's label`), ...derivedIgnored.map(k => `--${k}: ignored (derived)`)]} : {}), ...(notes.length ? {notes} : {})})
      : [`${r.path}: wrote entry ${r.number} (${record} › ${kind})`, ...ign.map(k => `--${k}: ignored: matches the session's label`), ...derivedIgnored.map(k => `--${k}: ignored (derived)`), ...notes].join('\n');
  },
  read(argv) {
    const {flags, rest} = parseArgs(argv);
    if (rest.length !== 1) throw Object.assign(new Error('read takes one file'), {code: 2});
    const rec = parseRecord(readFileSync(rest[0], 'utf8')), errs = validateRecord(rec, catalogue());
    if (errs.length) throw new Error(errs.join('\n'));
    const rows = rec.entries.map(e => ({number: numberOf(e), header: Object.fromEntries(e.header.map(h => [h.key, h.value])), body: body(e)}));
    if (flags.json) return JSON.stringify(rows, null, 2);
    return rows.map(r => `${r.number} · ${r.header.kind} · ${r.header.action} / ${r.header.route}: ${r.header.summary}`).join('\n');
  },
};

// R2b D2.7: `record-header --help --record <id>`: the record's declared properties for each kind, with the values a property
// takes, and the target option the kind needs.
export function recordProperties(id, {session = false} = {}) {
  const defs = [...catalogue().defs.values()].filter(d => d.record === id);
  const ids = [...new Set([...catalogue().defs.values()].map(d => d.record))];
  if (!defs.length) return {ok: false, text: `unknown record "${id}"${didYouMean(id, ids)}; the records with a kit template: ${ids.join(', ')}`};
  const lines = [`record ${id}: the kinds and the properties each declares (pass a property as --<property> <value>)`];
  for (const d of defs) {
    lines.push(`  --kind ${d.kind}${d.targetKey && !session ? ` (target --${d.targetKey} <name>)` : ''}`);
    if (!d.props.length) lines.push('    no declared properties');
    let shown = {}; try { shown = Object.fromEntries(parseRecord(readFileSync(join(catalogue().root, d.template), 'utf8')).entries[0].header.map(h => [h.key, h.value])); } catch { /* the template's own placeholders are a help only */ }
    for (const p of d.props) lines.push(`    --${p.name} ${p.values.length ? p.values.join(' | ') : shown[p.name] || '<value>'}`);
    if (d.sections?.length) lines.push(`    body headings, in order (--body-file): ${d.sections.join(', ')}`);   // R2b task 8.2
  }
  return {ok: true, text: lines.join('\n')};
}

// Runs one command and returns what the script prints: {status, stdout, stderr}. The script itself prints it and exits with the
// status; a check may call it in-process with the session's env and working directory.
export function run(cmd, args, ctx = {}) {
  const env = ctx.env ?? process.env;
  // `write` is the one record.mjs command that is an F command (record-header); it prints that contract at use. With --json nothing more.
  const isWrite = cmd === 'write' || !cmd || cmd === 'help' || cmd === '--help', json = args.includes('--json');
  // Through the entry point (`osgk record-header`) only the write line is shown, named as the command.
  const SHOWN = env.OSGK_COMMAND ? 'usage:\n' + asCommand(USAGE.split('\n').find(l => l.includes('record.mjs write')), 'node bin/record.mjs write', env) : USAGE;
  const usage = isWrite ? withContract(SHOWN, 'record-header') : SHOWN;
  if ((cmd === 'write' || cmd === 'help' || cmd === '--help') && (cmd !== 'write' || args.includes('--help'))) {
    const i = args.indexOf('--record'), lab = sessionLabel(env);
    if (lab) {
      const id = i >= 0 ? args[i + 1] : lab.target.startsWith('change ') ? 'change-ledger' : 'idea-ledger', t = recordProperties(id, {session: true});
      const head = env.OSGK_COMMAND ? asCommand(SESSION_USAGE, 'node bin/record.mjs write', env) : SESSION_USAGE;
      return t.ok ? {status: 0, stdout: withContract(`${head}\n\n${t.text}`, 'record-header') + '\n', stderr: ''} : {status: 2, stdout: '', stderr: t.text + '\n'};
    }
    const id = i >= 0 ? args[i + 1] : undefined;
    if (id !== undefined) { const t = recordProperties(id); return t.ok ? {status: 0, stdout: t.text + '\n', stderr: ''} : {status: 2, stdout: '', stderr: t.text + '\n'}; }
    if (cmd === 'write') return {status: 0, stdout: usage + '\n', stderr: ''};
  }
  if (!cmd || cmd === 'help' || cmd === '--help') return {status: cmd ? 0 : 2, stdout: usage + '\n', stderr: ''};
  if (!commands[cmd]) return {status: 2, stdout: '', stderr: `unknown command "${cmd}"\n${USAGE}\n`};
  try { const out = commands[cmd](args, ctx); return {status: 0, stdout: (cmd === 'write' && !json ? withContract(out, 'record-header') : out) + '\n', stderr: ''}; }
  catch (e) {
    const contract = cmd === 'write' && !json ? contractBlock('record-header') : '';
    return {status: e.code === 2 ? 2 : 1, stdout: '', stderr: (e.code === 2 ? `${e.message}\n${cmd === 'write' ? usage : USAGE}` : e.message.split('\n')[0] + (e.message.includes('\n') ? '\n' + e.message.split('\n').slice(1).join('\n') : '') + (contract ? `\n${contract}` : '')) + '\n'};
  }
}
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const [cmd, ...args] = process.argv.slice(2), r = run(cmd, args);
  process.stdout.write(r.stdout); process.stderr.write(r.stderr);
  process.exit(r.status);
}
