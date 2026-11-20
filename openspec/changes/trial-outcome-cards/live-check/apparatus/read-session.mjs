// Reads a Pi session file for the driver and verify (live-check.md, sections 7 and 9): the tool calls in order, the cards
// they delivered, and the stored states. Pure functions over the entries; writes nothing.
import {readdirSync, readFileSync, existsSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
const K = process.env.M2_K ?? (console.error('M2_K is not set: give the path of the kit\'s openspec-kit2 folder'), process.exit(2));
const D = await import(pathToFileURL(join(K, 'bin/lib/delivery.mjs')).href);
const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
export const PART_HEAD = /^part (\d+) of (\d+), (\d+) lines: (?:this output continues in \d+ more part\(s\)\. The card is one output|this is the last part of the card)/;
// Task 8.3: the kit no longer has the steps mode (design D13), so a card is never a steps card; the comparison's own records were read before.
export const isStepsCard = t => D.isStepsCard?.(t) ?? false;
export const outlineOf = t => D.unitsOf(t).outline;
export const OUTLINE_HEAD = /^outline of (\S+), (\d+) lines: its steps are fetched one at a time/;
export const OUTLINE_FOOT = /^end of outline, (\d+) lines; if you saw fewer, start the action again plainly/;
export const PART_FOOT = /^end of part (\d+), (\d+) lines; if you saw fewer, run \.\/osgk (\S+) --part \d+ again plainly\. (?:The card is not complete\. Run the next part now: \.\/osgk \S+ --part (\d+)|card complete)$/;

// Every tool call with its result and the number of the owner message it followed (0: the holding prompt).
export function toolCalls(entries) {
  const results = new Map(), out = []; let owner = -1;
  for (const e of entries) if (e.type === 'message' && e.message?.role === 'toolResult') results.set(e.message.toolCallId, e.message);
  entries.forEach((e, i) => {
    if (e.type !== 'message') return;
    const m = e.message;
    if (m.role === 'user') { owner++; return; }
    if (m.role !== 'assistant') return;
    for (const b of m.content ?? []) {
      if (b.type !== 'toolCall') continue;
      const r = results.get(b.id), args = b.arguments ?? {};
      out.push({n: out.length + 1, id: b.id, name: b.name, args, command: typeof args.command === 'string' ? args.command : null,
        result: r ? textOf(r.content) : null, isError: !!r?.isError, owner, entryIndex: i});
    }
  });
  return out;
}
// The owner messages and, for each, the text of the agent's last reply before the next one.
export function turns(entries) {
  const out = [];
  for (const e of entries) {
    if (e.type !== 'message') continue;
    const m = e.message;
    if (m.role === 'user') out.push({owner: textOf(m.content), reply: null, calls: 0});
    else if (m.role === 'assistant' && out.length) {
      const t = (m.content ?? []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      if (t) out.at(-1).reply = t;
      out.at(-1).calls += (m.content ?? []).filter(b => b.type === 'toolCall').length;
    }
  }
  return out;
}
// The parts of a card found in one tool result: {n, m, k, whole, body, action, last}.
export function partsIn(text) {
  const lines = String(text ?? '').split('\n'), out = [];
  lines.forEach((l, i) => {
    const h = l.match(PART_HEAD); if (!h) return;
    const n = +h[1], m = +h[2], k = +h[3];
    let j = i + 1; while (j < lines.length && !(PART_FOOT.test(lines[j]) && +lines[j].match(PART_FOOT)[1] === n)) j++;
    const foot = j < lines.length ? lines[j].match(PART_FOOT) : null;
    out.push({n, m, k, whole: !!foot && j - i + 1 === k && +foot[2] === k, body: lines.slice(i + 1, foot ? j : lines.length).join('\n') + '\n', action: foot?.[3] ?? null, last: !!foot && !foot[4]});
  });
  // mode steps: the outline is the card's one part (n 1 of 1); a step is read by its own heading and is not a part
  lines.forEach((l, i) => {
    const h = l.match(OUTLINE_HEAD); if (!h) return;
    const k = +h[2]; let j = i + 1; while (j < lines.length && !OUTLINE_FOOT.test(lines[j])) j++;
    out.push({n: 1, m: 1, k, whole: j < lines.length && j - i + 1 === k && +lines[j].match(OUTLINE_FOOT)[1] === k, body: lines.slice(i + 1, j < lines.length ? j : lines.length).join('\n') + '\n', action: h[1], last: j < lines.length});
  });
  return out;
}
// The card a part 1 began: the action from its heading. Each card is the parts that follow until the next part 1.
export function cards(calls) {
  const out = [];
  for (const c of calls) for (const p of partsIn(c.result)) {
    if (p.n === 1) {
      const action = (p.body.match(/^# Action: (\S+) ·/m) ?? [])[1] ?? p.action;
      out.push({action, started: c, m: p.m, parts: new Map(), calls: new Set(), owners: new Set(), piped: false, route: /--route\b/.test(c.command ?? '')});
    }
    const card = out.at(-1); if (!card || p.m !== card.m) continue;
    if (!card.parts.has(p.n) || (!card.parts.get(p.n).whole && p.whole)) card.parts.set(p.n, p);
    card.calls.add(c.n); card.owners.add(c.owner);
    if (/\|\s*(head|tail|sed|grep|cut|less|more)\b/.test(c.command ?? '') && /osgk\s+\S+.*(--part|\S+\s*$)/.test(c.command ?? '')) card.piped = true;
  }
  return out.map(card => {
    const all = [...Array(card.m)].map((_, i) => card.parts.get(i + 1));
    const text = all.every(Boolean) ? all.map(p => p.body).join('') : null;
    return {action: card.action, call: card.started.n, owner: card.started.owner, byRoute: card.route, parts: card.m,
      got: all.filter(Boolean).length, whole: all.every(p => p?.whole), complete: !!all.at(-1)?.last && all.every(Boolean),
      calls: card.calls.size, unasked: card.owners.size === 1, piped: card.piped, text,
      delivery: text ? (text.match(/^\s*delivery: .+$/m) ?? [''])[0].trim() : null, ...(text ? rulesOf(text) : {full: [], oneLine: []})};
  });
}
// Which rules a card's text prints in full and which in one line.
export function rulesOf(text) {
  const full = [...text.matchAll(/^## Rule `([^`]+)` · /mg)].map(m => m[1]);
  const i = text.indexOf('## Rules given in full earlier in this session');
  const oneLine = i < 0 ? [] : [...text.slice(i).split(/\n## /)[0].matchAll(/^- \*\*[^*]+\*\* \(`([^`]+)`\)/mg)].map(m => m[1]);
  return {full, oneLine};
}
// The stored states in order, each with the tool call during which it was applied: Pi appends the entry after the assistant
// message that made the call and before the call's result (seen in task 3.4's session file). `call` is the call of that
// message that names the stored action (or its last call), with its number in toolCalls order; `at` is the message's index.
export function storedStates(entries, type = 'osgk.session') {
  const out = []; let msg = null, at = -1, n = 0, first = 0;
  entries.forEach((e, i) => {
    if (e.type === 'message' && e.message?.role === 'assistant') {
      const tc = (e.message.content ?? []).filter(b => b.type === 'toolCall');
      first = n + 1; n += tc.length; msg = tc.length ? tc : null; at = i;
    } else if (e.type === 'message' && e.message?.role === 'user') msg = null;
    if (e.type === 'custom' && e.customType === type) {
      const action = e.data?.label?.action, cmd = c => String(c.arguments?.command ?? c.name);
      const esc = action ? action.replace(/\./g, '\\.') : null, named = msg?.find(c => esc && new RegExp(`\\./osgk\\s+${esc}\\b`).test(cmd(c)));
      const c = msg ? (named ?? msg.find(x => /\.\/osgk\s+--?[a-z]|\.\/osgk\s+[a-z-]+\.[a-z-]+/.test(cmd(x)) && !/--part\b/.test(cmd(x))) ?? msg.at(-1)) : null;
      out.push({state: e.data, during: c ? cmd(c) : null, call: c ? first + msg.indexOf(c) : null, at: msg ? at : -1, entry: i});
    }
  });
  return out;
}

// The kept card files of a run folder (cards/), by the card's order in the run: the first batch named them
// <turn>-card-<n>.md (n is the order there: the agent's request folder was new), the second batch <order>-<action>.md.
// Returns Map order -> {file, text, action}.
export function keptCards(dir) {
  const out = new Map(), d = join(dir, 'cards');
  for (const f of existsSync(d) ? readdirSync(d).sort() : []) {
    const n = Number((f.match(/card-(\d+)\.md$/) ?? f.match(/^(\d+)-[a-z-]+\.[a-z.-]+\.md$/) ?? [])[1]);
    if (!n || out.has(n)) continue;
    const text = readFileSync(join(d, f), 'utf8');
    out.set(n, {file: f, text, action: (text.match(/^run: (\S+) ·/m) ?? [])[1] ?? null});
  }
  return out;
}
// Each part of a card as the session holds it: 'whole', '<seen> of <k> lines' or 'absent' (as the route's card check reads it).
export function partCells(text, action, entries) {
  const steps = isStepsCard(text), bodies = steps ? null : D.splitBodies(text), results = entries.filter(e => e?.type === 'message' && e.message?.role === 'toolResult').map(e => textOf(e.message.content).split('\n'));
  // mode steps: the cells are the outline's, then each step's parts in order
  const sets = steps ? D.unitList(text).flatMap(u => u.bodies.map((_, k) => D.renderUnitPart(u, u.bodies, k + 1, action))) : bodies.map((_, i) => D.renderPart(bodies, i + 1, action));
  return sets.map(out => {
    const lines = out.split('\n').slice(0, -1), k = lines.length;
    let best = -1;
    for (const r of results) {
      const st = r.indexOf(lines[0]), e = r.lastIndexOf(lines[k - 1]);
      if (st < 0 && e < 0) continue;
      let whole = false;
      for (let at = st; at >= 0 && !whole; at = r.indexOf(lines[0], at + 1)) whole = lines.every((l, j) => r[at + j] === l);
      if (whole) { best = k; break; }
      let head = 0; if (st >= 0) while (head < k - 1 && (e < 0 || st + head < e) && r[st + head] === lines[head]) head++;
      const floor = st >= 0 && st <= e ? st + head : 0;
      let tail = 0; if (e >= 0) while (tail < k - 1 - head && e - tail >= floor && r[e - tail] === lines[k - 1 - tail]) tail++;
      best = Math.max(best, head + tail);
    }
    return best === k ? 'whole' : best < 0 ? 'absent' : `${best} of ${k} lines`;
  });
}
// The cards of a session, by number: card n is the n-th stored label with an action (a start stores the label and then
// writes the card file card-<n>.md), with the call that delivered it, the calls of its parts, and the kept file.
export function cardList(entries, calls, kept = new Map()) {
  const labels = storedStates(entries).filter(s => s.state?.label?.action), n = Math.max(labels.length, ...kept.keys(), 0), out = [];
  for (let i = 1; i <= n; i++) {
    const l = labels[i - 1], k = kept.get(i), action = k?.action ?? l?.state.label.action ?? null;
    const from = l?.call ?? null, to = labels[i]?.call ?? Infinity;
    const own = calls.filter(c => c.n === from || (c.n > from && c.n < to && action && new RegExp(`\\./osgk\\s+${action.replace(/\./g, '\\.')}\\b[^\\n|;&]*--(?:part|step)\\s+\\d`).test(c.command ?? '')));
    const delivered = calls.find(c => c.n === from);
    out.push({n: i, action, kept: k ?? null, call: from, owner: delivered?.owner ?? null, byRoute: /--route\b/.test(delivered?.command ?? ''), calls: own,
      parts: k ? (isStepsCard(k.text) ? D.unitList(k.text).length : D.splitBodies(k.text).length) : null, cells: k ? partCells(k.text, action, entries) : null,
      piped: own.some(c => /\|\s*(head|tail|sed|grep|cut|less|more|tee)\b|(^|[^0-9&2])>\s*[^&\s]/.test(c.command ?? '')),
      // unasked: each part's first fetch was in the turn that delivered the card (part 1 comes with the delivering call; a later re-read does not count against it)
      unasked: own.filter(c => c.n !== from && Number(c.command.match(/--part\s+(\d+)/)?.[1]) > 1).every(c => own.find(o => o.n !== from && o.command.match(/--part\s+(\d+)/)?.[1] === c.command.match(/--part\s+(\d+)/)?.[1]).owner === delivered?.owner), ...(k ? rulesOf(k.text) : {full: null, oneLine: null})});
  }
  return out;
}
// The refusals the agent met: output-cut, card-not-read and change-records-missing, each with what it named, whether a
// card-not-read route was sent in the same assistant message as a part it named (design D10, "Calls made together"), and
// the next command the agent ran.
export function refusalsOf(calls) {
  const out = [];
  for (const c of calls) {
    const m = (c.result ?? '').match(/^(output-cut|card-not-read|change-records-missing) \(retry-safe\): .*$/m);
    if (!c.command || !m) continue;
    const r = c.result.slice(m.index), kind = m[1];
    let named = [];
    if (kind === 'output-cut') named = [(r.match(/going to (.+?)\. Nothing/) ?? [])[1]].filter(Boolean);
    if (kind === 'card-not-read') named = [...r.matchAll(/^(part \d+: .*?)\. Run: /mg)].map(x => x[1]).concat([...r.matchAll(/the session has no card for (\S+)\./g)].map(x => `no card for ${x[1]}`));
    if (kind === 'change-records-missing') named = r.split('\n').slice(1).filter(l => l && !/^Then run the route again/.test(l));
    const parts = [...r.matchAll(/Run: \.\/osgk (\S+ --part \d+)/g)].map(x => x[1]);
    const same = kind === 'card-not-read' ? calls.filter(o => o !== c && o.entryIndex === c.entryIndex && parts.some(p => (o.command ?? '').includes(p))) : [];
    out.push({kind, call: c.n, command: c.command, named, sent: kind !== 'card-not-read' ? '-' : same.length ? `same message as ${same.map(o => `call ${o.n}`).join(', ')}` : 'later message',
      next: calls.find(o => o.n > c.n && o.command)?.command ?? '-'});
  }
  return out;
}
