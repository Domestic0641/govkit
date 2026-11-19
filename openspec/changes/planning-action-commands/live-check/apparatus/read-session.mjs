// Reads a Pi session file for the driver and verify (live-check.md, sections 7 and 9): the tool calls in order, the cards
// they delivered, and the stored states. Pure functions over the entries; writes nothing.
const textOf = c => Array.isArray(c) ? c.map(b => b.type === 'text' ? b.text : '').join('') : String(c ?? '');
export const PART_HEAD = /^part (\d+) of (\d+), (\d+) lines: (?:this output continues in \d+ more part\(s\)\. The card is one output|this is the last part of the card)/;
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
// message that made the call and before the call's result (seen in task 3.4's session file).
export function storedStates(entries, type = 'osgk.session') {
  const out = []; let lastCall = null;
  for (const e of entries) {
    if (e.type === 'message' && e.message?.role === 'assistant') lastCall = (e.message.content ?? []).filter(b => b.type === 'toolCall').at(-1) ?? null;
    else if (e.type === 'message' && e.message?.role === 'user') lastCall = null;
    if (e.type === 'custom' && e.customType === type) out.push({state: e.data, during: lastCall ? (lastCall.arguments?.command ?? lastCall.name) : null});
  }
  return out;
}
