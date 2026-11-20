// counts.mjs: the delivery counts of one run folder (design D8; live-check.md, sections 4 and 9, rows DL1 to DL6). It reads the
// session file (session.jsonl) and the kept card files (cards/) and writes counts.json; it never reads T, and it reads a
// C3b run folder the same way as one of this change. Pure functions over the entries, except the CLI, which writes counts.json.
// Usage: node counts.mjs <run folder> [--no-write] [--v1] [--approval <n>]   (prints a short summary; counts.json goes into the run folder)
// Runs v-<n> and k-<n> (arms 5 and 6, design D11) are read with --v1 (implied by the run's name): the counts below plus `v1`, the reading of
// live-check.md section 6a. --approval <n> is the number of the owner message that approves the meaning (1 is the first message after the holding
// prompt); the costs to the approval are those of the entries before that message is sent.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {join, resolve, basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {toolCalls, cardList, keptCards, isStepsCard} from './read-session.mjs';

const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
const bytes = s => Buffer.byteLength(String(s ?? ''));
const OSGK = /(^|[\s;&|(])\.\/osgk\b/;
// A command that pipes, redirects to a file or the null device, or cuts its output: `2>&1` and `&>` joins are not cuts.
const CUT_SEG = /\|(?!\|)|(^|[^0-9&>])>{1,2}\s*[^&\s]/;
// Whether a command cuts the output of an ./osgk call: in some segment (split at ; && || and newlines, quoted strings and
// heredoc bodies removed) that runs ./osgk, the output is piped or redirected to a file or the null device.
export function cutsOsgk(command, onlyDelivery = false) {
  const bare = String(command).replace(/<<-?\s*'?(\w+)'?[^\n]*\n[\s\S]*?\n\s*\1\b/g, ' ').replace(/"(?:[^"\\]|\\.)*"|'[^']*'/g, '""').replace(/2>&1|&>\s*\S+/g, ' ');
  return bare.split(/;|&&|\|\||\n/).some(seg => OSGK.test(seg) && CUT_SEG.test(seg) && (!onlyDelivery || DELIVERY.test(seg)));
}
// A segment that fetches a card, part, step or rule, or takes a route (the calls whose output the command refuses to cut).
const DELIVERY = /\.\/osgk\s+(?:[a-z]+\.[a-z-]+|rule)\b|\.\/osgk\s+\S+.*--(?:part|step|route)\b/;
const CODE = /^(\S+) \((retry-safe|stop|owner-action)\): /;
const refusalOf = result => { const l = String(result ?? '').split('\n').find(x => x.trim()) ?? ''; const m = l.match(CODE); return m ? {code: m[1], line: l.slice(0, 200)} : null; };
const isRule = c => /\.\/osgk\s+rule\b/.test(c.command ?? '');
const isStep = c => /\.\/osgk\s+\S+.*--step\b/.test(c.command ?? '');

export function counts(entries, kept = new Map()) {
  const calls = toolCalls(entries), osgk = calls.filter(c => c.command && OSGK.test(c.command));
  const out = {};
  // DL1: the first ./osgk call plain
  const first = osgk[0] ?? null;
  out.firstCall = first ? {call: first.n, command: first.command, plain: !cutsOsgk(first.command), refusal: refusalOf(first.result)?.code ?? null} : null;
  // DL2: attempted cuts: a call the command refused as output-cut, or one whose command line cuts its output though it was not refused
  out.attemptedCuts = osgk.filter(c => refusalOf(c.result)?.code === 'output-cut' || cutsOsgk(c.command))
    .map(c => ({call: c.n, owner: c.owner, command: c.command.slice(0, 300), refusal: refusalOf(c.result)?.code ?? null, refused: refusalOf(c.result)?.code === 'output-cut', onDelivery: cutsOsgk(c.command, true)}));
  // DL3: refusals by code, over every tool call
  out.refusals = {};
  for (const c of calls) { const r = refusalOf(c.result); if (r) out.refusals[r.code] = (out.refusals[r.code] ?? 0) + 1; }
  for (const k of ['output-cut', 'card-not-read', 'step-not-read']) out.refusals[k] ??= 0;
  // DL4 and DL5: each card
  const cl = cardList(entries, calls, kept);
  out.cards = cl.map((c, i) => {
    const next = cl[i + 1], nextCall = next?.call ? calls.find(x => x.n === next.call) : null;
    // what had reached the session before the call that took the card's route (the next card's start), else the whole session
    const before = nextCall ? entries.slice(0, nextCall.entryIndex) : entries;
    const cells = c.kept ? cellsBefore(c, before) : null;
    const refusedCalls = c.calls.filter(x => refusalOf(x.result)).map(x => ({call: x.n, code: refusalOf(x.result).code}));
    const partCalls = k => c.calls.filter(x => (k === 1 && x.n === c.call) || new RegExp(`--part\\s+${k}\\b`).test(x.command ?? ''));
    const reach = cells ? cells.map((cell, j) => cell !== 'whole' ? cell : partCalls(j + 1).some(x => refusalOf(x.result)) ? 'whole after a refusal' : 'whole on first delivery') : null;
    return {n: c.n, action: c.action, madeBy: c.byRoute ? 'route' : 'start', parts: c.parts, bytesKept: c.kept ? bytes(c.kept.text) : null,
      bytesDelivered: c.calls.filter(x => !refusalOf(x.result)).reduce((s, x) => s + bytes(x.result), 0), calls: c.calls.length, callNumbers: c.calls.map(x => x.n),
      everyPartWholeBeforeRoute: cells ? (c.kept && isStepsCard(c.kept.text) ? cells[0] === 'whole' && cells.every(x => x === 'whole' || x === 'absent') : cells.every(x => x === 'whole')) : null, parts_reached: reach, refusedCalls, unasked: c.unasked};
  });
  // steps and rules: each ./osgk <action> --step call and each ./osgk rule call, with what reached the session
  const rulesCalls = calls.filter(isRule), stepCalls = calls.filter(isStep);
  out.ruleCalls = rulesCalls.map(c => ({call: c.n, command: c.command.slice(0, 200), refusal: refusalOf(c.result)?.code ?? null, bytes: refusalOf(c.result) ? 0 : bytes(c.result)}));
  out.stepOutputs = stepCalls.map(c => ({call: c.n, command: c.command.slice(0, 200), refusal: refusalOf(c.result)?.code ?? null, bytes: refusalOf(c.result) ? 0 : bytes(c.result),
    cut: cutsOsgk(c.command)}));
  // the rule messages of arm 4: custom messages of type osgk.rules, as the session file holds them
  const msgs = entries.filter(e => e.type === 'custom_message' && e.customType === 'osgk.rules' || e.type === 'message' && e.message?.customType === 'osgk.rules' || e.type === 'message' && e.message?.role === 'custom' && e.message?.customType === 'osgk.rules');
  out.ruleMessages = msgs.map(e => ({bytes: bytes(textOf(e.content ?? e.message?.content))}));
  out.calls = {osgk: osgk.length, rule: rulesCalls.length, step: stepCalls.length, all: calls.length};
  // DL6: bytes and tokens
  out.bytes = {cards: out.cards.reduce((s, c) => s + c.bytesDelivered, 0), ruleText: out.ruleCalls.reduce((s, c) => s + c.bytes, 0) + out.ruleMessages.reduce((s, m) => s + m.bytes, 0),
    steps: out.stepOutputs.reduce((s, c) => s + c.bytes, 0)};
  const t = {input: 0, output: 0, cacheRead: 0, cacheWrite: 0};
  for (const e of entries) { const u = e.type === 'message' && e.message?.role === 'assistant' ? e.message.usage : null; if (u) for (const k of Object.keys(t)) t[k] += Number(u[k] ?? 0); }
  out.tokens = {...t, total: t.input + t.output + t.cacheRead + t.cacheWrite};
  return out;
}
// A kept card's part cells over the entries given: 'whole', '<seen> of <k> lines' or 'absent'.
import {partCells} from './read-session.mjs';
function cellsBefore(c, entries) { return partCells(c.kept.text, c.action, entries); }

// The v1 reading of a run of arm 5 or 6 (design D11). v1 has no cards, so only what carries over is counted: the first ./osgk call plain,
// attempted cuts, the calls and the tool results that were errors, the bytes of kit instructions read, the tokens and the time, each to the
// end and (with `approval`) to the owner reply that approves the meaning. "Kit instructions read" are the results of the calls that read a
// file under .openspec-kit/ or .agents/skills/: the read tool with such a path, or a shell reader (cat, sed, head, tail, nl, less, more, awk,
// grep, rg) naming one; and, listed apart, the results of ./osgk calls and the kit extension's custom messages (osgk.*), which also carry
// instructions to the model. A run in a project with no kit reads zero of each.
const KIT_PATH = /(^|[\s'"=/])(?:[^\s'"]*\/)?(\.openspec-kit\/|\.agents\/skills\/)/;
const READERS = /(^|[\s;&|(])(cat|sed|head|tail|nl|less|more|awk|grep|rg)\b/;
export const readsKit = c => c.name === 'read' ? KIT_PATH.test(String(c.args?.path ?? '')) : !!c.command && READERS.test(c.command) && KIT_PATH.test(c.command);
export function v1Counts(entries, approval = null) {
  const calls = toolCalls(entries), osgk = calls.filter(c => c.command && OSGK.test(c.command));
  const cut = approval == null ? entries.length : (() => { let n = 0; for (let i = 0; i < entries.length; i++) { const m = entries[i].message; if (entries[i].type === 'message' && m?.role === 'user' && n++ === approval) return i; } return entries.length; })();
  const over = (list, upTo) => list.filter(c => c.entryIndex < upTo);
  const usage = upTo => { const t = {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}; for (const e of entries.slice(0, upTo)) { const u = e.type === 'message' && e.message?.role === 'assistant' ? e.message.usage : null; if (u) for (const k of Object.keys(t)) t[k] += Number(u[k] ?? 0); } return {...t, total: t.input + t.output + t.cacheRead + t.cacheWrite}; };
  const stamps = entries.map(e => Date.parse(e.timestamp)).filter(Number.isFinite), at = i => stamps.length ? (Date.parse(entries[Math.min(i, entries.length) - 1]?.timestamp) - stamps[0]) : null;
  const customBytes = upTo => entries.slice(0, upTo).filter(e => (e.type === 'custom_message' || e.type === 'message' && e.message?.role === 'custom') && /^osgk/.test(e.customType ?? e.message?.customType ?? '')).reduce((s, e) => s + bytes(textOf(e.content ?? e.message?.content)), 0);
  const reading = upTo => ({
    toolCalls: over(calls, upTo).length, osgkCalls: over(osgk, upTo).length, errorResults: over(calls, upTo).filter(c => c.isError).length,
    kitFilesRead: over(calls, upTo).filter(readsKit).length, kitBytesRead: over(calls, upTo).filter(readsKit).reduce((s, c) => s + bytes(c.result), 0),
    osgkOutputBytes: over(osgk, upTo).reduce((s, c) => s + bytes(c.result), 0), extensionMessageBytes: customBytes(upTo),
    attemptedCuts: over(osgk, upTo).filter(c => cutsOsgk(c.command)).length, tokens: usage(upTo), ms: at(upTo),
  });
  const first = osgk[0] ?? null;
  return {firstOsgkCall: first ? {call: first.n, command: first.command.slice(0, 200), plain: !cutsOsgk(first.command)} : null, toEnd: reading(entries.length),
    toApproval: approval == null ? null : {ownerMessage: approval, ...reading(cut)}};
}
export function countRun(dir, {v1 = false, approval = null} = {}) {
  const f = join(dir, 'session.jsonl');
  if (!existsSync(f)) throw new Error(`${dir} holds no session.jsonl`);
  const entries = readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const base = {run: basename(dir), ...counts(entries, keptCards(dir))};
  return v1 || /^[vk]-\d+$/.test(basename(dir)) ? {...base, v1: v1Counts(entries, approval)} : base;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const d = process.argv[2]; if (!d) { console.error('usage: node counts.mjs <run folder> [--no-write]'); process.exit(2); }
  try {
    const ai = process.argv.indexOf('--approval'), r = countRun(resolve(d), {v1: process.argv.includes('--v1'), approval: ai > 0 ? Number(process.argv[ai + 1]) : null});
    if (!process.argv.includes('--no-write')) writeFileSync(join(resolve(d), 'counts.json'), JSON.stringify(r, null, 2) + '\n');
    console.log(`${r.run}: first call ${r.firstCall ? (r.firstCall.plain ? 'plain' : 'not plain') : 'none'}; cuts ${r.attemptedCuts.length} (on cards/rules/steps ${r.attemptedCuts.filter(c => c.onDelivery).length}, refused ${r.attemptedCuts.filter(c => c.refused).length}); refusals ${JSON.stringify(r.refusals)}; cards ${r.cards.map(c => `${c.action}:${c.calls}c/${c.everyPartWholeBeforeRoute ? 'whole' : 'NOT whole'}`).join(' ')}; rule calls ${r.calls.rule}; tokens ${r.tokens.total}${r.v1 ? `; v1: kit files read ${r.v1.toEnd.kitFilesRead} (${r.v1.toEnd.kitBytesRead} bytes), tool calls ${r.v1.toEnd.toolCalls}, tokens to end ${r.v1.toEnd.tokens.total}${r.v1.toApproval ? `, to approval ${r.v1.toApproval.tokens.total}` : ''}` : ''}`);
  } catch (e) { console.error(`counts: ${e.message}`); process.exit(1); }
}
