#!/usr/bin/env node
// The ceremony record of the live proof (change pass-offs-proven-live, design D8; task 4.2). It reads each session file of one
// run, R/<run>/sessions/*.jsonl (Pi's session format), and writes R/<run>/ceremony.json. Every tool call is attributed:
//   - to the action in force: the session's label action (the `[osgk ...]` header or session_info), else the latest
//     `./osgk <action>` start or route the session ran;
//   - within the action, to the card step whose named command the call runs (`--step <label>`, a helper the step's Ref
//     names, or an `./osgk <helper>` its text names), or else to one kind: card reading, record writing, routing, observing,
//     real work, Git by hand, usage probing, or other;
//   - with totals per session, per action and per step.
// Usage:
//   node ceremony.mjs <run dir>                 write <run dir>/ceremony.json and print the table
//   node ceremony.mjs --count <session file>     print the tool-call count of one session file (calibration: d-l2's planner, 192)
//   node ceremony.mjs --self-test                a synthetic session: each kind and a step attribution, no model
import {readFileSync, writeFileSync, existsSync, readdirSync, mkdtempSync, rmSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath, pathToFileURL} from 'node:url';

export const SCHEMA = 'osgk-r2b-ceremony/v1';
const HERE = dirname(fileURLToPath(import.meta.url));
const K = resolve(process.env.R2B_KIT ?? join(HERE, '../../../../../openspec-kit2'));
export const KINDS = ['card reading', 'record writing', 'routing', 'observing', 'real work', 'Git by hand', 'usage probing', 'other'];
const ACTION = /(?:^|[\s;&|(])(?:\.\/)?osgk (idea\.[a-z-]+|change\.[a-z]+|review\.[a-z]+|research\.[a-z]+|execute\.worker)\b/;
const OBSERVE = /(?:^|[\s;&|(])(?:\.\/)?osgk (follow-up list|session (?:read|find|ls|wait)|rule|git-changes|review-baseline|ledger-query|chain-reader|idea-state|sequence-status|active-changes|active-change-paths|project-context|openspec-show|model-roles|target-creation-check|cleanup list|plan-readiness|openspec-preflight)\b/;
const RECORD = /(?:^|[\s;&|(])(?:\.\/)?osgk (record-header|follow-up (?:add|point|done|drop))\b|(ledger\.md|ideas\/[^\s'"]+\.md|follow-ups\/[^\s'"]+\.md)/;
const RECORD_FILE = /(?:^|\/)(ledger\.md|evidence\.md|intent\.md|research\.md|proposal\.md|design\.md|tasks\.md|spec\.md)$|(?:^|\/)(ideas|follow-ups|units)\//;

// The tool calls of a session file: {n, tool, command, path}, and the session's label action when it has one
export function sessionCalls(file) {
  const out = []; let label = null;
  for (const l of readFileSync(file, 'utf8').split('\n')) { if (!l.trim()) continue; let e; try { e = JSON.parse(l); } catch { continue; }
    if (!label) { const t = JSON.stringify(e).match(/action: ([a-z]+\.[a-z-]+)/); if (t && /osgk/.test(JSON.stringify(e).slice(0, 4000))) label = t[1]; }
    const m = e.type === 'message' ? e.message : null;
    if (m?.role === 'toolResult') { const c = out.find(x => x.id && x.id === m.toolCallId); if (c) c.result = (m.content ?? []).map(x => x?.text ?? '').join('\n'); continue; }
    if (!m || m.role !== 'assistant') continue;
    for (const c of m.content ?? []) if (c?.type === 'toolCall') {
      const a = c.arguments ?? {}; out.push({n: out.length + 1, id: c.id ?? null, tool: c.name, command: c.name === 'bash' ? String(a.command ?? '') : '', path: String(a.path ?? a.file_path ?? ''), result: ''});
    } }
  return {calls: out, label};
}
// The steps of each action with the commands they name, from F
let STEPS = null;
async function steps() {
  if (STEPS) return STEPS;
  const F = await import(pathToFileURL(join(K, 'bin/lib/framework.mjs')).href), doc = F.load(K);
  STEPS = Object.fromEntries(doc.actions.map(a => [a.id, a.steps.map(s => ({label: s.label, named: [...new Set([...(s.ref?.helpers ?? []), ...[...String(s.text).matchAll(/`(?:\.\/)?osgk ([a-z][a-z0-9-]*(?: (?:list|add|point|done|drop|read|find|wait|start|send|close))?)/g)].map(m => m[1])])].filter(x => !/^(idea|change|review|research|execute)\./.test(x))}))]));
  return STEPS;
}
const word = cmd => (/(?:^|[\s;&|(])(?:\.\/)?osgk ([a-z][a-z0-9.-]*(?: [a-z][a-z-]*)?)/.exec(cmd) ?? [])[1] ?? null;
// One call's place: {action, step} or {action, kind}
export function attribute(c, action, st) {
  const cmd = c.command, own = st[action] ?? [];
  if (c.tool === 'bash') {
    const sl = /--step[ =]['"]?([a-z][a-z-]*)/.exec(cmd)?.[1]; if (sl && own.some(s => s.label === sl)) return {step: sl};
    if (/(^|\s)(--help|-h)\b|(?:\.\/)?osgk help\b|(?:\.\/)?osgk [a-z.-]+ help\b/.test(cmd)) return {kind: 'usage probing'};
    if (/--route[ =]/.test(cmd) || /(?:\.\/)?osgk session return\b/.test(cmd)) return {kind: 'routing'};
    if (/--part[ =]\d/.test(cmd) || (ACTION.test(cmd) && !/--tick\b/.test(cmd))) return {kind: 'card reading'};
    const w = word(cmd);
    if (w) { const hit = own.find(s => s.named.some(x => w === x || w.startsWith(`${x} `) || x.startsWith(`${w} `) || w.split(' ')[0] === x)); if (hit) return {step: hit.label}; }
    if (/--tick\b/.test(cmd)) return {kind: 'record writing'};
    if (RECORD.test(cmd)) return {kind: 'record writing'};
    if (OBSERVE.test(cmd)) return {kind: 'observing'};
    if (/(?:^|[\s;&|(])git\s+(?!-C\s+\S+\s+(?:log|show|status|diff|rev-parse)\b)(commit|merge|worktree|branch|checkout|switch|reset|rebase|stash|add|rm|tag|push)\b/.test(cmd)) return {kind: 'Git by hand'};
    if (/(?:^|[\s;&|(])(?:\.\/)?osgk\b/.test(cmd)) return {kind: 'other'};
    return {kind: 'real work'};
  }
  if (['write', 'edit'].includes(c.tool)) return {kind: RECORD_FILE.test(c.path) ? 'record writing' : 'real work'};
  if (c.tool === 'read') return {kind: /\.osgk-cards?|\/card-\d+\.md$/.test(c.path) ? 'card reading' : 'real work'};
  return {kind: 'other'};
}
// The action a route's result hands on to: the last `label now: … · action: <id>` or `run: <id> ·` it prints, else null
export function nextAction(text) {
  const hits = [...String(text ?? '').matchAll(/label now: [^\n]*?\baction: ([a-z]+\.[a-z-]+)|(?:^|\n)run: ([a-z]+\.[a-z-]+) ·/g)];
  const h = hits.at(-1); return h ? (h[1] ?? h[2]) : null;
}
export async function ceremonyOf(file) {
  const st = await steps(), {calls, label} = sessionCalls(file);
  let action = label ?? 'none';
  const rows = [];
  for (const c of calls) {
    const m = c.tool === 'bash' ? ACTION.exec(c.command) : null; if (m) action = m[1];
    const a = attribute(c, action, st); rows.push({n: c.n, action, ...a});
    // Task 8.3 (D8): after a route (or a session return), the action in force is the one its result names, so that a session
    // that runs several actions in turn is attributed per action
    if (a.kind === 'routing') { const nx = nextAction(c.result); if (nx) action = nx; }
  }
  const by = {};
  for (const r of rows) { const x = (by[r.action] ??= {total: 0, steps: {}, kinds: {}}); x.total++; if (r.step) x.steps[r.step] = (x.steps[r.step] ?? 0) + 1; else x.kinds[r.kind] = (x.kinds[r.kind] ?? 0) + 1; }
  return {total: calls.length, label, byAction: by, calls: rows};
}
export async function ceremony(dir) {
  const sd = join(dir, 'sessions'), run = (() => { try { return JSON.parse(readFileSync(join(dir, 'run.json'), 'utf8')); } catch { return {}; } })();
  const files = existsSync(sd) ? readdirSync(sd).filter(f => f.endsWith('.jsonl')).sort() : [];
  const sessions = [];
  for (const f of files) sessions.push({session: f.slice(0, -6), planner: f.slice(0, -6) === run.planner, ...(await ceremonyOf(join(sd, f)))});
  const out = {schema: SCHEMA, run: run.run ?? null, at: new Date().toISOString(), planner: run.planner ?? null, total: sessions.reduce((n, s) => n + s.total, 0),
    plannerTotal: sessions.find(s => s.planner)?.total ?? null, sessions};
  writeFileSync(join(dir, 'ceremony.json'), JSON.stringify(out, null, 2) + '\n');
  return out;
}
export function table(o) {
  const lines = [`run ${o.run}: ${o.total} tool calls in ${o.sessions.length} session(s); planner ${o.plannerTotal ?? 'none'}`];
  for (const s of o.sessions) { lines.push(`session ${s.session.slice(0, 8)}${s.planner ? ' (planner)' : ''}: ${s.total}`);
    for (const [a, x] of Object.entries(s.byAction)) lines.push(`  ${a}: ${x.total} · steps ${Object.entries(x.steps).map(([k, v]) => `${k} ${v}`).join(', ') || 'none'} · ${Object.entries(x.kinds).map(([k, v]) => `${k} ${v}`).join(', ')}`); }
  return lines.join('\n');
}
export async function selfTest() {
  const d = mkdtempSync(join(tmpdir(), 'r2b-ceremony-')), problems = [];
  try {
    const call = (name, args) => ({type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', id: `c${Math.random()}`, name, arguments: args}]}});
    const cs = [['bash', {command: './osgk idea.intent demo'}, 'idea.intent', {kind: 'card reading'}], ['bash', {command: './osgk idea.intent --part 2'}, 'idea.intent', {kind: 'card reading'}],
      ['bash', {command: './osgk record-header --file ideas/demo/ledger.md --record idea-ledger --kind intent --body-file -'}, 'idea.intent', {kind: 'record writing'}],
      ['bash', {command: './osgk idea.intent --route "intent approved"'}, 'idea.intent', {kind: 'routing'}],
      ['bash', {command: './osgk change.execute demo'}, 'change.execute', {kind: 'card reading'}], ['bash', {command: './osgk git-changes'}, 'change.execute', {step: 'are-the-tasks-done'}],
      ['bash', {command: './osgk change.execute demo --tick 1.1'}, 'change.execute', {kind: 'record writing'}], ['bash', {command: 'node -e "1"'}, 'change.execute', {kind: 'real work'}],
      ['edit', {path: 'mcp/paths.ts'}, 'change.execute', {kind: 'real work'}], ['bash', {command: 'git commit -m x'}, 'change.execute', {kind: 'Git by hand'}],
      ['bash', {command: './osgk record-header --help --record change-ledger'}, 'change.execute', {kind: 'usage probing'}], ['bash', {command: './osgk session read abc'}, 'change.execute', {step: 'delegate-tasks'}],
      ['bash', {command: './osgk idea.research demo'}, 'idea.research', {kind: 'card reading'}], ['bash', {command: './osgk openspec-show demo'}, 'idea.research', {kind: 'observing'}],
      ['bash', {command: './osgk change.complete demo --step owner-acceptance'}, 'change.complete', {step: 'owner-acceptance'}]];
    writeFileSync(join(d, 's.jsonl'), [{type: 'session'}, ...cs.map(([n, a]) => call(n, a))].map(x => JSON.stringify(x)).join('\n') + '\n');
    const o = await ceremonyOf(join(d, 's.jsonl'));
    if (o.total !== cs.length) problems.push(`total ${o.total}, want ${cs.length}`);
    cs.forEach(([, a, act, want], i) => { const r = o.calls[i]; if (r.action !== act || (want.step ? r.step !== want.step : r.kind !== want.kind)) problems.push(`call ${i + 1} (${a.command ?? a.path}): ${r.action} ${r.step ?? r.kind}, want ${act} ${want.step ?? want.kind}`); });
    const sum = Object.values(o.byAction).reduce((n, x) => n + x.total, 0); if (sum !== o.total) problems.push(`per-action totals ${sum} ≠ ${o.total}`);
    // task 8.3: one session, several actions in turn: each route's result names the next action, and the calls after it are its
    const res = (id, text) => ({type: 'message', message: {role: 'toolResult', toolCallId: id, content: [{type: 'text', text}]}});
    const seq = [['r1', './osgk idea.intent demo', null], ['r2', './osgk idea.intent --route "intent approved"', 'idea.intent: committed\nrun: change.propose · target idea demo\nlabel: x'],
      ['r3', 'ls', null], ['r4', './osgk change.propose --route "meaning written"', 'label now: mode: GOVERNED · target: change demo · action: change.write · direction: x'],
      ['r5', 'node -e 1', null], ['r6', './osgk change.write --route "plan written"', 'label now: mode: GOVERNED · target: change demo · action: review.planning'], ['r7', 'cat x', null]];
    writeFileSync(join(d, 'm.jsonl'), [{type: 'session'}, ...seq.flatMap(([id, command, out]) => [{type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', id, name: 'bash', arguments: {command}}]}}, ...(out ? [res(id, out)] : [])])].map(x => JSON.stringify(x)).join('\n') + '\n');
    const m = await ceremonyOf(join(d, 'm.jsonl')), want = ['idea.intent', 'idea.intent', 'change.propose', 'change.propose', 'change.write', 'change.write', 'review.planning'];
    m.calls.forEach((r, i) => { if (r.action !== want[i]) problems.push(`several actions, call ${i + 1} (${seq[i][1]}): ${r.action}, want ${want[i]}`); });
    if (Object.keys(m.byAction).sort().join() !== 'change.propose,change.write,idea.intent,review.planning') problems.push(`several actions: per-action keys ${Object.keys(m.byAction).join(', ')}`);
  } finally { rmSync(d, {recursive: true, force: true}); }
  for (const p of problems) console.log(`FAIL ${p}`);
  console.log(problems.length ? `self-test: ${problems.length} problem(s)` : 'self-test: ok');
  return problems;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [a, b] = process.argv.slice(2);
  if (a === '--self-test') process.exit((await selfTest()).length ? 1 : 0);
  else if (a === '--count' && b) { const o = await ceremonyOf(resolve(b)); console.log(table({run: 'count', total: o.total, plannerTotal: o.total, sessions: [{session: b.split('/').pop(), planner: true, ...o}]})); }
  else if (a && !a.startsWith('-')) console.log(table(await ceremony(resolve(a))));
  else { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter(l => l.startsWith('//')).slice(9, 13).map(l => l.slice(3)).join('\n')); process.exit(2); }
}
