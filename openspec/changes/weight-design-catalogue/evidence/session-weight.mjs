// Evidence apparatus for change weight-design-catalogue (design D1). Read-only: it reads only the Pi session record files
// named as arguments and writes nothing. It prints counts, session ids, timestamps, model ids and the repository paths of
// instruction files read. It prints no message text, tool output or owner wording.
// Usage: node session-weight.mjs [--from <ISO time>] [--to <ISO time>] <session.jsonl>...
//   --from/--to count only entries whose timestamp is inside the window (used for the session that began a change's
//   Change Initiate before its workspace existed: from the owner's request to the launch it made). They apply to every file.
//   The static class is counted even when the system prompt precedes the window, because every counted request carries it.
// The measure (design D1), per session:
//   Instruction load in bytes, four classes:
//     static   - the record's system prompt `project_context` section (the AGENTS.md files the harness loaded), counted once;
//                when the record holds no system prompt the class is printed as "not in record" and derived outside;
//     workflow - each tool read whose call names a file under .agents/skills/, .openspec-kit/standards/, .openspec-kit/docs/
//                or .openspec-kit/templates/, by the bytes of its result (split evenly when one call names several files);
//     routing  - the per-message Governance instructions (custom osgk.cgf-delivery bodyBytes) and the output of each
//                `governance.confirm-frame` call;
//     launch   - user messages that are a session-handoff launch packet: a message with a launch marker, and the user
//                message that follows the "OSGK session-handoff launch" marker message, which carries the packet (for an
//                isolated reviewer it holds none of the markers; Change Review round 1, RF5).
//   Run tokens: requests (assistant messages), input, output, cache-read and cache-write sums, the largest single request
//   (input + cache-read + cache-write) and compactions (whose own usage is added to the sums).
import {readFileSync} from 'node:fs';
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1]; };
const from = opt('--from'), to = opt('--to');
const files = argv.filter((a, i) => !a.startsWith('--') && !['--from', '--to'].includes(argv[i - 1]));
const B = s => Buffer.byteLength(String(s ?? ''));
const inWin = t => (!from || t >= from) && (!to || t <= to);
const WF = /(?:^|[\s'"`=(/])((?:\.agents\/skills|\.openspec-kit\/(?:standards|docs|templates))\/[^\s'"`;|&)<>]*)/g;
const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
const LAUNCH = /OSGK session-handoff launch|Launch approval:|^Invoke the osgk-|\nInvoke the osgk-/;
const total = {static: 0, workflow: 0, routing: 0, launch: 0, requests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, compactions: 0, largest: 0, derived: 0};
for (const f of files) {
  let lines; try { lines = readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)); }
  catch (e) { console.log(`UNPARSEABLE ${f}: ${e.message.split('\n')[0]}`); continue; }
  const head = lines.find(o => o.type === 'session') ?? {};
  const s = {static: null, workflow: 0, routing: 0, launch: 0, requests: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, compactions: 0, largest: 0};
  const models = new Set(), levels = new Set(), reads = new Map(), calls = new Map();
  let first = null, last = null, cgf = 0, confirm = 0, packetNext = false;
  const use = u => { if (!u) return; s.input += u.input ?? 0; s.output += u.output ?? 0; s.cacheRead += u.cacheRead ?? 0; s.cacheWrite += u.cacheWrite ?? 0;
    s.largest = Math.max(s.largest, (u.input ?? 0) + (u.cacheRead ?? 0) + (u.cacheWrite ?? 0)); };
  for (const o of lines) {
    const t = o.timestamp ?? '';
    if (o.type === 'model_change' && inWin(t)) models.add(`${o.provider}/${o.modelId}`);
    if (o.type === 'thinking_level_change' && inWin(t)) levels.add(o.thinkingLevel);
    // The system prompt is in context for every counted request, so it is counted even when it precedes the window.
    if (o.type === 'message' && o.message.role === 'system' && s.static === null) { s.static = B(o.message.sections?.project_context ?? ''); continue; }
    if (!inWin(t) || o.type === 'session') continue;
    if (o.type === 'message' || o.type === 'compaction' || o.type === 'custom') { first ??= t; last = t; }
    if (o.type === 'compaction') { s.compactions++; use(o.usage); continue; }
    if (o.type === 'custom' && o.customType === 'osgk.cgf-delivery') { s.routing += o.data?.bodyBytes ?? 0; cgf++; continue; }
    if (o.type !== 'message') continue;
    const m = o.message;
    if (m.role === 'user') { const x = textOf(m.content);
      if (packetNext || LAUNCH.test(x)) { s.launch += B(x); packetNext = !packetNext && /OSGK session-handoff launch/.test(x); continue; } }
    if (m.role === 'assistant') { s.requests++; use(m.usage); if (m.model) models.add(`${m.provider}/${m.model}`); if (m.thinkingLevel) levels.add(m.thinkingLevel);
      for (const b of m.content ?? []) if (b.type === 'toolCall') calls.set(b.id, b); continue; }
    if (m.role === 'toolResult') {
      const call = calls.get(m.toolCallId); if (!call) continue;
      const a = call.arguments ?? {}, cmd = [a.command, a.path, a.file_path, a.code, a.pattern].filter(Boolean).join(' ');
      const bytes = B(textOf(m.content));
      if (/governance\.confirm-frame/.test(cmd)) { s.routing += bytes; confirm++; continue; }
      const paths = [...new Set([...cmd.matchAll(WF)].map(x => x[1].replace(/[.,:]+$/, '')))];
      if (!paths.length) continue;
      s.workflow += bytes;
      for (const p of paths) reads.set(p, (reads.get(p) ?? 0) + bytes / paths.length);
    }
  }
  console.log(`\nsession ${head.id} · started ${head.timestamp} · counted ${first ?? '-'} to ${last ?? '-'}`);
  console.log(`  cwd: ${head.cwd}`);
  console.log(`  model: ${[...models].join(', ') || '-'} · reasoning: ${[...levels].join(', ') || '-'}`);
  console.log(`  instruction bytes: static ${s.static ?? 'not in record'} · workflow ${s.workflow} · routing ${s.routing} (${cgf} Governance deliveries, ${confirm} confirm-frame outputs) · launch ${s.launch}`);
  console.log(`  tokens: requests ${s.requests} · input ${s.input} · output ${s.output} · cache-read ${s.cacheRead} · cache-write ${s.cacheWrite} · largest request ${s.largest} · compactions ${s.compactions}`);
  if (reads.size) console.log('  workflow files read (path: bytes):\n' + [...reads].sort((x, y) => y[1] - x[1]).map(([p, n]) => `    ${p}: ${Math.round(n)}`).join('\n'));
  for (const k of ['workflow', 'routing', 'launch', 'requests', 'input', 'output', 'cacheRead', 'cacheWrite', 'compactions']) total[k] += s[k];
  if (s.static === null) total.derived++; else total.static += s.static;
  total.largest = Math.max(total.largest, s.largest);
}
console.log(`\nTOTAL over ${files.length} session(s): static ${total.static} (+ ${total.derived} session(s) not in record) · workflow ${total.workflow} · routing ${total.routing} · launch ${total.launch}`);
console.log(`  tokens: requests ${total.requests} · input ${total.input} · output ${total.output} · cache-read ${total.cacheRead} · cache-write ${total.cacheWrite} · largest request ${total.largest} · compactions ${total.compactions}`);
