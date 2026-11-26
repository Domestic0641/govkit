#!/usr/bin/env node
// The measurer of the comparison (C7a design D16, D22). Reads each session file of one run, R/<run>/sessions/*.jsonl (Pi's
// session format), and writes R/<run>/measure.json. Node built-ins only.
//   node measure.mjs <run>                 write R/<run>/measure.json and print the table (R is $C7A_R or ~/.cache/osgk-work/c7a-live)
//   node measure.mjs --dir <run dir>       the same for a run folder
//   node measure.mjs --count <file>        the tool-call count of one session file (calibration)
//   node measure.mjs --self-test           the known-answer cases, on synthetic files, no model
// Per session: file, observed provider/model and thinking level, requests (assistant messages with a usage record), input,
// output, cache-read and cache-write tokens each summed apart, the largest request (input + cacheRead + cacheWrite of one
// request), compactions, tool calls (tool-result messages) and bytes (the first system prompt and every tool result).
// A malformed line, a request with no usage record, or a request with a missing token field is reported under `problems` and
// kept out of the figure it would feed; it is never counted as zero. A session listed for the run with no readable file is
// reported (`missing`) and kept out of the totals. A session whose observed model differs from the others, or from --pair, is
// reported under `modelDifferences`; nothing is converted.
import {readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync, mkdirSync, rmSync} from 'node:fs';
import {join, resolve, basename} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {clippedText, laterOf} from './stop.mjs';

export const SCHEMA = 'osgk-c7a-measure/v1';
export const FIELDS = ['input', 'output', 'cacheRead', 'cacheWrite'];
const R = () => process.env.C7A_R ?? join(homedir(), '.cache', 'osgk-work', 'c7a-live');
const bytes = s => Buffer.byteLength(typeof s === 'string' ? s : JSON.stringify(s ?? ''), 'utf8');
const textOf = c => Array.isArray(c) ? c.map(x => x?.text ?? '').join('') : typeof c === 'string' ? c : '';

// One session file's text -> its figures and problems.
export function measureText(text, file = '') {
  const s = {file, model: null, models: {}, thinking: null, requests: 0, tokens: {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}, largestRequest: 0,
    compactions: 0, toolCalls: 0, bytes: {systemPrompt: null, toolResults: 0}, errorRequests: 0, problems: []};
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    let e; try { e = JSON.parse(line); } catch { s.problems.push({line: i + 1, problem: 'malformed-line'}); return; }
    if (e?.type === 'compaction') { s.compactions++; return; }
    if (e?.type === 'thinking_level_change' && e.thinkingLevel) s.thinking = e.thinkingLevel;
    const m = e?.type === 'message' ? e.message : null; if (!m) return;
    if (m.role === 'system' && s.bytes.systemPrompt === null) s.bytes.systemPrompt = bytes(m.content) + Object.values(m.sections ?? {}).reduce((n, v) => n + bytes(v), 0);
    else if (m.role === 'toolResult') { s.toolCalls++; s.bytes.toolResults += bytes(textOf(m.content)); }
    else if (m.role === 'assistant') {
      const u = m.usage;
      if (!u || typeof u !== 'object') { s.problems.push({line: i + 1, problem: 'request-without-usage'}); return; }
      const bad = FIELDS.filter(f => !Number.isFinite(u[f]));
      if (bad.length) { s.problems.push({line: i + 1, problem: 'usage-field-missing', fields: bad}); return; }
      s.requests++; for (const f of FIELDS) s.tokens[f] += u[f];
      s.largestRequest = Math.max(s.largestRequest, u.input + u.cacheRead + u.cacheWrite);
      if (m.stopReason === 'error') s.errorRequests++;
      const id = `${m.provider ?? '?'}/${m.model ?? '?'}`; s.models[id] = (s.models[id] ?? 0) + 1;
      if (m.thinkingLevel) s.thinking = m.thinkingLevel;
    }
  });
  s.model = Object.entries(s.models).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
  return s;
}
export const countToolCalls = file => measureText(readFileSync(file, 'utf8'), file).toolCalls;

// The run: `dir` holds sessions/*.jsonl; the expected sessions are those with any file there, those the run's budget entries
// name, and `expected`. `owner` is the driver's messages.jsonl.
export function measureRun(dir, {pair = null, expected = []} = {}) {
  const sd = join(dir, 'sessions'), files = existsSync(sd) ? readdirSync(sd) : [];
  const ids = new Set([...files.map(f => f.match(/^([0-9a-f]{8}-[0-9a-f-]{27,})\./)?.[1]).filter(Boolean), ...expected]);
  const sessions = {}, missing = [];
  for (const id of [...ids].sort()) {
    const f = files.find(x => x === `${id}.jsonl`);
    if (!f) { missing.push({id, problem: 'no-session-file'}); continue; }
    sessions[id] = measureText(clippedText(join(sd, f)), join('sessions', f));
  }
  const ok = Object.values(sessions), total = {requests: 0, tokens: {input: 0, output: 0, cacheRead: 0, cacheWrite: 0}, largestRequest: 0, compactions: 0, toolCalls: 0, bytes: {systemPrompt: 0, toolResults: 0}};
  for (const s of ok) {
    total.requests += s.requests; for (const f of FIELDS) total.tokens[f] += s.tokens[f];
    total.largestRequest = Math.max(total.largestRequest, s.largestRequest); total.compactions += s.compactions; total.toolCalls += s.toolCalls;
    total.bytes.systemPrompt += s.bytes.systemPrompt ?? 0; total.bytes.toolResults += s.bytes.toolResults;
  }
  const ref = pair ?? ok.find(s => s.model)?.model, modelDifferences = ok.filter(s => s.model && ref && s.model !== ref).map(s => ({session: basename(s.file, '.jsonl'), observed: s.model, expected: ref}));
  let owner = null; const mf = join(dir, 'messages.jsonl');
  if (existsSync(mf)) { const rows = readFileSync(mf, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }); owner = {sent: rows.filter(r => r && r.ok !== false).length, unreadable: rows.filter(r => !r).length}; }
  return {schema: SCHEMA, run: basename(dir), sessions, missing, total, modelDifferences, ownerMessages: owner, later: laterOf(dir),
    problems: ok.flatMap(s => s.problems.map(p => ({file: s.file, ...p}))), complete: !missing.length && !ok.some(s => s.problems.length)};
}
export function table(m) {
  const rows = [['session', 'req', 'in', 'out', 'cacheR', 'cacheW', 'max', 'tools', 'cmp', 'model']];
  for (const [id, s] of Object.entries(m.sessions)) rows.push([id.slice(0, 8), s.requests, s.tokens.input, s.tokens.output, s.tokens.cacheRead, s.tokens.cacheWrite, s.largestRequest, s.toolCalls, s.compactions, s.model ?? '-']);
  const t = m.total; rows.push(['total', t.requests, t.tokens.input, t.tokens.output, t.tokens.cacheRead, t.tokens.cacheWrite, t.largestRequest, t.toolCalls, t.compactions, '']);
  return rows.map(r => r.join('\t')).join('\n');
}

// ---- the known-answer cases (D22), written before the code above was run
const line = o => JSON.stringify(o);
const asst = (u, extra = {}) => line({type: 'message', message: {role: 'assistant', content: [], provider: 'deepseek', model: 'deepseek-flash', ...(u === undefined ? {} : {usage: u}), ...extra}});
const tool = text => line({type: 'message', message: {role: 'toolResult', toolName: 'bash', content: [{type: 'text', text}]}});
const sys = line({type: 'message', message: {role: 'system', content: 'sys', sections: {a: 'xx'}}});
const U = (input, output, cacheRead, cacheWrite) => ({input, output, cacheRead, cacheWrite});
export function selfTest() {
  const out = [], eq = (name, got, want) => out.push({name, ok: JSON.stringify(got) === JSON.stringify(want), got, want});
  // 1. a correct file: two requests, one tool result of 5 bytes, one compaction
  const good = [sys, asst(U(10, 2, 100, 0)), tool('héllo'), asst(U(20, 3, 150, 5)), line({type: 'compaction'})].join('\n');
  let s = measureText(good);
  eq('correct file: tokens', s.tokens, {input: 30, output: 5, cacheRead: 250, cacheWrite: 5});
  eq('correct file: requests, largest request, tool calls, compactions', [s.requests, s.largestRequest, s.toolCalls, s.compactions], [2, 175, 1, 1]);
  eq('correct file: bytes (system 3+2, tool result 6 UTF-8 bytes)', s.bytes, {systemPrompt: 5, toolResults: 6});
  eq('correct file: no problems, model', [s.problems, s.model], [[], 'deepseek/deepseek-flash']);
  // 2. a malformed line: reported with its number, the rest still counted
  s = measureText([sys, asst(U(1, 1, 1, 1)), '{not json', asst(U(2, 2, 2, 2))].join('\n'));
  eq('malformed line: reported, kept out', [s.problems, s.requests, s.tokens.input], [[{line: 3, problem: 'malformed-line'}], 2, 3]);
  // 3. a request with no usage record: reported and not counted (not zero)
  s = measureText([asst(U(5, 5, 5, 5)), asst(undefined)].join('\n'));
  eq('request without usage: reported, not counted', [s.problems, s.requests, s.tokens.output], [[{line: 2, problem: 'request-without-usage'}], 1, 5]);
  // 4. a missing token field: that request is kept out of every figure
  s = measureText([asst(U(5, 5, 5, 5)), asst({input: 9, output: 9, cacheRead: 9})].join('\n'));
  eq('missing token field: reported, request kept out', [s.problems, s.requests, s.tokens, s.largestRequest], [[{line: 2, problem: 'usage-field-missing', fields: ['cacheWrite']}], 1, {input: 5, output: 5, cacheRead: 5, cacheWrite: 5}, 15]);
  // 5. a session with a different model, in a run: reported, not converted; and a listed session with no file is missing
  const d = mkdtempSync(join(tmpdir(), 'c7a-measure-')), a = '11111111-1111-4111-8111-111111111111', b = '22222222-2222-4222-8222-222222222222', c = '33333333-3333-4333-8333-333333333333';
  try {
    mkdirSync(join(d, 'sessions'));
    writeFileSync(join(d, 'sessions', `${a}.jsonl`), good + '\n'); writeFileSync(join(d, 'sessions', `${b}.jsonl`), [asst(U(1, 1, 1, 1), {model: 'other'})].join('\n') + '\n');
    writeFileSync(join(d, 'sessions', `${c}.log.txt`), 'only a log\n'); writeFileSync(join(d, 'messages.jsonl'), line({key: 'open', ok: true}) + '\n' + line({key: 'x', ok: true}) + '\n' + '{bad\n');
    const m = measureRun(d, {pair: 'deepseek/deepseek-flash'});
    eq('different model: reported, not converted', m.modelDifferences, [{session: b, observed: 'deepseek/other', expected: 'deepseek/deepseek-flash'}]);
    eq('listed session with no session file: missing, out of the totals', [m.missing, m.total.requests], [[{id: c, problem: 'no-session-file'}], 3]);
    eq('owner messages: two read, one unreadable line reported', m.ownerMessages, {sent: 2, unreadable: 1});
    eq('an incomplete run says so', m.complete, false);
  } finally { rmSync(d, {recursive: true, force: true}); }
  // 6. task 7.4b: a run with a stop commit measures the requests up to the archive and lists the rest; one without measures the whole file
  const sd2 = mkdtempSync(join(tmpdir(), 'c7a-measure-stop-')), id2 = '44444444-4444-4444-8444-444444444444', stamped = (n, ts) => JSON.stringify({type: 'message', timestamp: ts, message: {role: 'assistant', content: [{type: 'toolCall', id: `t${n}`, name: 'bash', arguments: {command: 'x'}}], provider: 'deepseek', model: 'deepseek-flash', usage: U(n, 1, 0, 0)}});
  try {
    mkdirSync(join(sd2, 'sessions')); writeFileSync(join(sd2, 'sessions', `${id2}.jsonl`), [stamped(1, '2026-11-26T10:20:00.000Z'), stamped(2, '2026-11-26T10:30:00.000Z')].join('\n') + '\n');
    const whole = measureRun(sd2); writeFileSync(join(sd2, 'run.json'), JSON.stringify({stopCommit: {commit: 'abc', date: '2026-11-26T10:21:00+00:00', at: '2026-11-26T10:21:30.000Z'}}));
    const clip = measureRun(sd2);
    eq('no stop commit: both requests counted, nothing listed as later', [whole.total.requests, whole.total.tokens.input, whole.later], [2, 3, null]);
    eq('a stop commit: only the request up to the archive is counted, the other listed, not scored', [clip.total.requests, clip.total.tokens.input, clip.later.sessions[id2]], [1, 1, {linesAfter: 1, callsAfter: 1}]);
  } finally { rmSync(sd2, {recursive: true, force: true}); }
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; };
  if (a[0] === '--self-test') { const r = selfTest(); for (const c of r) console.log(`${c.ok ? 'ok  ' : 'FAIL'} ${c.name}${c.ok ? '' : `: got ${JSON.stringify(c.got)}, want ${JSON.stringify(c.want)}`}`); console.log(`${r.filter(c => !c.ok).length} problems`); process.exit(r.every(c => c.ok) ? 0 : 1); }
  if (a[0] === '--count') { console.log(countToolCalls(a[1])); process.exit(0); }
  const dir = a[0] === '--dir' ? resolve(a[1]) : a[0] ? join(R(), a[0]) : null;
  if (!dir || !existsSync(dir)) { console.error('usage: node measure.mjs <run> | --dir <run dir> | --count <file> | --self-test'); process.exit(2); }
  const budget = (() => { try { return JSON.parse(readFileSync(join(R(), 'budget.json'), 'utf8')).sessions.filter(s => s.run === basename(dir)).map(s => s.id); } catch { return []; } })();
  const m = measureRun(dir, {pair: opt('--pair'), expected: a[0] === '--dir' ? [] : budget});
  writeFileSync(join(dir, 'measure.json'), JSON.stringify(m, null, 2) + '\n'); console.log(table(m));
  if (m.missing.length) console.log(`missing: ${m.missing.map(x => x.id.slice(0, 8)).join(', ')}`);
  if (m.problems.length) console.log(`problems: ${m.problems.length}`); if (m.modelDifferences.length) console.log(`model differences: ${m.modelDifferences.length}`);
  process.exit(0);
}
