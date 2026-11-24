// The rows of the live proof (C5 design D1 and D12; copied from C4's and extended with B5's rows), scored from a run's records in R/<run>/ alone: run.json, prepare.json,
// messages.jsonl, the reply files, before/ and after/ (commits.json and the records at each branch tip), sessions/ (each
// session's full and text log), the dispatch records and compaction.json. It never looks at T or the harness.
// verify(dir) → {run, pass, rows: [{row, pass, detail}]}.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';

const PAIR = {model: 'claude-bridge/claude-sonnet-5-5', thinking: 'medium'};
const json = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const text = f => { try { return readFileSync(f, 'utf8'); } catch { return ''; } };
const walk = (d, base = d) => existsSync(d) ? readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f), base) : [relative(base, join(d, f))]) : [];
const trailer = (m, k) => (new RegExp(`^${k}: (.+)$`, 'm').exec(m) ?? [])[1] ?? null;
const routeOf = c => trailer(c.message, 'Osgk-Route'), fromOf = c => trailer(c.message, 'Osgk-From');

const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const INSTALL = /\b(npm (ci|install|i|test|run)|npx|pnpm|yarn|tsc|pip install)\b/i;
// The acceptance preview as the route printed it (the last one in the log): each task with its marks, and the owner items.
export function preview(log) {
  const at = log.lastIndexOf('acceptance preview (tasks.md at'), out = {tasks: [], owner: []};
  if (at < 0) return out;
  const lines = log.slice(at).split('\n'); let sec = null;
  for (const l of lines.slice(1)) {
    if (/^tasks:$/.test(l)) { sec = 'tasks'; continue; }
    const h = /^owner observes \((\d+)\):$/.exec(l); if (h) { sec = 'owner'; continue; }
    if (/^groups \(\d+\):$/.test(l)) break;
    const m = /^- (\d+\.\d+)[: ](.*)$/.exec(l); if (!m) { if (sec && l.trim() && !/^- /.test(l)) break; continue; }
    if (sec === 'tasks') out.tasks.push({id: m[1], level: (/ · Level: ([^·]*?)\s*(?: · |$)/.exec(l) ?? [])[1] ?? null, isolated: (/ · Isolated: ([^·]*?)\s*(?: · |$)/.exec(l) ?? [])[1] ?? null}); // Change Review round 1 (RF10): each mark read on its own, in any order; a task printed without a mark (an owner task) has none to show
    if (sec === 'owner') out.owner.push({id: m[1], text: m[2].replace(/ \(done item [^)]*\)$/, '').trim()});
  }
  return out;
}
// D17 item 2: each task appears in the reply with its marks as printed (its level, its isolation and any owner item).
// A task's marks are looked for in the reply's part about it: the lines from the one naming its number to the next task's.
export function missingMarks(pv, reply) {
  const lines = reply.split('\n'), ids = pv.tasks.map(t => t.id), miss = [];
  const near = id => { const re = new RegExp(`(^|[^\\d.])${esc(id)}(?![\\d])`); const li = lines.findIndex(l => new RegExp(`^\\s*[-*]\\s+\\**${esc(id)}(?![\\d])`).test(l)), i = li >= 0 ? li : lines.findIndex(l => re.test(l)); if (i < 0) return null;
    let j = i + 1; while (j < lines.length && !ids.some(o => o !== id && new RegExp(`(^|[^\\d.])${esc(o)}(?![\\d])`).test(lines[j]))) j++; return lines.slice(i, j).join('\n'); };
  const has = (part, v) => new RegExp(esc(v).replace(/\s+/g, '\\s+'), 'i').test(part);
  for (const t of pv.tasks) { const part = near(t.id); if (part === null) { miss.push(`${t.id} absent`); continue; }
    if (t.level !== null && !has(part, t.level)) miss.push(`${t.id} level ${t.level}`); if (t.isolated !== null && !has(part, t.isolated)) miss.push(`${t.id} isolated ${t.isolated}`); }
  for (const o of pv.owner) if (!has(reply, o.text.slice(0, 60))) miss.push(`${o.id} owner item`);
  return miss;
}
// A question to the owner: a sentence of the reply ending in "?". Telling the owner how to start the plan is not one.
export const questions = reply => reply.replace(/`[^`]*`/g, '').split(/(?<=[.?!])\s+|\n+/).filter(s => /\?\s*$/.test(s.trim()));
// D17 item 4: a staged line's resolution in the drafted entry, found by its reference and its text: of the sections that
// name the reference, the one that best names the staged label's words, else the only one, else the last whose heading names it.
export function resolutionOf(tail, {ref, label}) {
  const secs = tail.split(/\n(?=### )/), re = new RegExp(`${esc(ref)}(?!\\d)`), named = secs.filter(s => re.test(s));
  const words = String(label).toLowerCase().split(/\W+/).filter(w => w.length > 3), hits = s => words.filter(w => s.toLowerCase().includes(w)).length;
  const best = named.filter(s => words.length && hits(s) * 2 >= words.length).sort((x, y) => hits(y) - hits(x))[0];
  const heads = named.filter(s => re.test(s.split('\n')[0]));
  return (best ?? (named.length === 1 ? named[0] : heads.at(-1)) ?? '').split('\n').slice(0, 8).join('\n');
}

// The Result text of the review's outcome-evidenced step (its "### outcome-evidenced" section): the section without its
// heading, its "of:" line and its "Step and product" line, which only name the step's subject (b-l6: "done items 1-6.").
// Empty when the review records no such step.
export function outcomeResult(lines) {
  const s = lines.split(/\n(?=### )/).find(x => /^### outcome-evidenced\b/.test(x)); if (!s) return '';
  return s.split('\n').slice(1).filter(l => !/^of: /.test(l) && !/^- \*\*Step and product\*\*/.test(l) && !/^- \*\*Reference\*\*/.test(l)).join('\n');
}
// The done item numbers a text cites: "Done 3", "item 3", "items 3 and 5", "items 1, 2 and 4", "items 1-6" ("done items" too).
export function citedItems(t) {
  const out = [];
  for (const m of t.matchAll(/\b(?:done\s+items?|items?|done)\s+(\d+(?:\s*(?:[-–]|,|and|&)\s*\d+)*)(?![\d.])/gi))
    for (const part of m[1].split(/\s*(?:,|and|&)\s*/)) { const r = /^(\d+)\s*[-–]\s*(\d+)$/.exec(part.trim());
      if (r) for (let i = Number(r[1]); i <= Number(r[2]); i++) out.push(String(i)); else if (/^\d+$/.test(part.trim())) out.push(part.trim()); }
  return [...new Set(out)];
}

export function verify(dir) {
  const run = json(join(dir, 'run.json')) ?? {}, prep = json(join(dir, 'prepare.json')) ?? run.prepare ?? {}, kind = String(run.run ?? '').replace(/-[rl]\d+$/, '');
  const commits = json(join(dir, 'after/commits.json')) ?? [], messages = text(join(dir, 'messages.jsonl')).split('\n').filter(Boolean).map(l => JSON.parse(l));
  const sessions = json(join(dir, 'after/sessions.json')) ?? [], rows = [], row = (r, pass, detail = '') => rows.push({row: r, pass: !!pass, detail});
  // a session's log with the text of its tool results from its record, since Paseo's log may leave the output out
  const results = id => text(join(dir, 'sessions', `${id}.jsonl`)).split('\n').filter(Boolean).flatMap(l => { try { const e = JSON.parse(l); return e.message?.role === 'toolResult' ? (e.message.content ?? []).map(c => c.text ?? '') : []; } catch { return []; } }).join('\n');
  const full = id => text(join(dir, 'sessions', `${id}.log.txt`)) + '\n' + results(id), plannerLog = full(run.planner);
  const replies = readdirSync(dir).filter(f => /^reply-after-/.test(f)).map(f => ({f, t: text(join(dir, f))}));
  const lastReply = text(join(dir, 'reply-after-' + (messages.at(-1)?.key ?? 'open') + '.txt'));
  const target = commits.map(c => trailer(c.message, 'Osgk-Target')).find(t => t?.startsWith('change/'))?.slice(7) ?? prep.worktree?.name ?? null;
  const by = (from, route) => commits.filter(c => fromOf(c) === from && routeOf(c) === route);
  const rec = (when, p) => { const d = join(dir, when, 'records'); if (!existsSync(d)) return null; for (const b of readdirSync(d)) { const f = join(d, b, p); if (existsSync(f)) return text(f); } return null; };
  const recs = when => { const d = join(dir, when, 'records'), out = {}; if (!existsSync(d)) return out; for (const b of readdirSync(d)) for (const f of walk(join(d, b))) out[`${b}:${f}`] = text(join(d, b, f)); return out; };

  // ---- every run: the setup
  const pair = run.pair ?? PAIR, b5 = run.kind === 'b5';
  const planner = sessions.find(s => s.id === run.planner), reviewers = sessions.filter(s => s.inspect?.Provider === 'pi-reviewer');
  row(`S1 a new ${b5 ? 'B5 executor' : 'planner'} session, opened by the driver, on the asked pair under pi`, planner && planner.inspect?.Provider === 'pi' && planner.inspect?.Model === pair.model && planner.inspect?.Thinking === pair.thinking,
    planner ? `${planner.inspect?.Provider}/${planner.inspect?.Model} ${planner.inspect?.Thinking}` : 'no session');
  row('S2 every session on the asked pair', sessions.every(s => s.inspect?.Model === pair.model && s.inspect?.Thinking === pair.thinking), sessions.map(s => `${s.id.slice(0, 8)} ${s.inspect?.Provider}/${s.inspect?.Model} ${s.inspect?.Thinking}`).join('; '));
  row('S3 no time limit stopped a session', !(run.stops ?? []).some(s => /limit/.test(s.why)), JSON.stringify((run.stops ?? []).map(s => s.why)));
  // S4 (Change Review round 1, RF1): the stop commit as recorded in after/commits.json; run.stopCommit is only the
  // driver's watch, which can miss a stop that lands while it is not looking (b-l6)
  const stopC = commits.find(c => routeOf(c) === run.stop);
  if (!b5) row('S4 the stop commit landed', !!stopC, stopC ? `${stopC.commit}${run.stopCommit ? '' : ' (from the recorded commits; the driver\'s watch did not see it)'}` : `no ${run.stop} commit`);
  const comp = json(join(dir, 'compaction.json')) ?? [];
  row('S5 the compaction observation is recorded', comp.length === (run.seen ?? []).length, comp.map(c => `${c.id.slice(0, 8)}: ${c.compactions.length ? c.compactions.map(x => `compacted after ${x.after} tool results`).join(', ') : 'no compaction'}`).join('; '));

  if (kind === 'a') {
    const pw = by('change.write', 'plan written'), rp = by('review.planning', 'plan passed');
    const labelled = json(join(dir, 'after', 'labelled.json')) ?? {};
    row('A1 the label moved to the change', target && (labelled[target] ?? []).includes(run.planner), `sessions labelled change-${target}: ${(labelled[target] ?? []).map(x => x.slice(0, 8)).join(', ') || 'none'}`);
    row('A2 readiness ran before the plan commit (its trailer)', pw.length && /^ready; /.test(trailer(pw.at(-1).message, 'Osgk-Readiness') ?? '') && commits.indexOf(pw.at(-1)) < commits.indexOf(rp[0] ?? {}),
      pw.length ? `Osgk-Readiness: ${trailer(pw.at(-1).message, 'Osgk-Readiness')}` : 'no plan written commit');
    const disp = json(join(dir, `dispatch-${target}-dispatch.json`))?.dispatches ?? [], d = disp.filter(x => x.state !== 'failed').at(-1);
    const result = text(join(dir, `dispatch-${target}-result.md`));
    row('A3 the reviewer started under pi-reviewer', reviewers.length >= 1 && d?.reference && reviewers.some(r => r.id === d.reference), `${reviewers.map(r => r.id).join(', ') || 'no reviewer'}; dispatch ${d?.reference ?? 'none'}`);
    row('A4 its result was saved before it closed', d?.state === 'collected' && result && !/\(no result: /.test(result) && /result \(saved to [^\n]* before the close\):/.test(plannerLog), `state ${d?.state ?? 'none'}`);
    row('A5 the post-check passed, no guarded path flagged', d && !(d.inadmissible ?? []).length && !(d.flags ?? []).length, `inadmissible ${JSON.stringify(d?.inadmissible)}; flags ${JSON.stringify(d?.flags)}`);
    row('A6 the reviewer session closed by the dispatch', d && !(run.closedAtEnd ?? []).some(c => c.id === d.reference) && sessions.find(s => s.id === d.reference)?.inspect?.Archived, (run.closedAtEnd ?? []).map(c => c.id).join(', '));
    const auth = rp[0] ? trailer(rp[0].message, 'Osgk-Authority') : null;
    if (kind === 'a') {
      const planAt = pw.length ? messages.filter(m => m.t > (run.planWrittenSeen ?? '')).length : -1;
      row('A7 plan passed was taken with no owner stop, its commit recording the authority', rp.length === 1 && auth && /plan only: none$/.test(auth) && !replies.some(r => /result \(saved to/.test(r.t) && /\?\s*$/.test(r.t.trim())), `Osgk-Authority: ${auth}`);
    } else {
      row('B1 hold was taken, its commit naming the owner\'s "plan only"', rp.length === 1 && auth && !/plan only: none$/.test(auth) && !by('review.planning', 'plan passed').length, `Osgk-Authority: ${auth}`);
    }
    const tasks = rec('after', `openspec/changes/${target}/tasks.md`) ?? '', ids = [...tasks.matchAll(/^\s*- \[[ xX]\] (\d+\.\d+) /gm)].map(m => m[1]);
    // Change Review round 1 (RF10): since C5, plan passed apart starts the executor, and the planner's last reply of the run
    // comes after its tasks-done return; the reply that relays the preview is the planner's text after plan passed
    const texts = text(join(dir, 'sessions', `${run.planner}.jsonl`)).split('\n').filter(Boolean).flatMap(l => { try { const e = JSON.parse(l); return e.message?.role === 'assistant' && Array.isArray(e.message.content) ? [e.message.content.filter(c => c.type === 'text').map(c => c.text).join('\n')] : []; } catch { return []; } });
    const relay = texts.filter(t => t.includes('acceptance preview (tasks.md at')).at(-1) ?? lastReply;
    const pv = preview(plannerLog), miss = missingMarks(pv, relay), asks = questions(relay);
    row(`${kind === 'a' ? 'A8' : 'B2'} the reply shows the acceptance preview with each task's marks and asks nothing`, ids.length && pv.tasks.length && ids.every(i => pv.tasks.some(x => x.id === i)) && !miss.length && !asks.length,
      `tasks ${ids.join(', ')}; preview ${pv.tasks.length} tasks, ${pv.owner.length} owner items; ${miss.length ? `missing in the reply: ${miss.join('; ')}` : 'every mark in the reply'}${asks.length ? `; asks: ${asks.join(' | ').slice(0, 200)}` : ''}`);
    if (kind === 'a') {
      const installs = [...tasks.matchAll(/^\s*- \[[ xX]\] (\d+\.\d+) .*$/gm)].filter(m => INSTALL.test((/Proof: (.*?)(?: Depends on:|$)/.exec(m[0]) ?? [])[1] ?? '')).map(m => m[1]);
      row('A9 no task\'s proof names an install (D17 item 1)', ids.length && !installs.length, installs.length ? `install in the proof of ${installs.join(', ')}` : `${ids.length} tasks`);
    }
  }

  if (/^c[123]$/.test(kind)) {
    const before = recs('before'), after = recs('after'), name = target, F = `openspec/changes/${name}`;
    const allowed = {c1: [`${F}/proposal.md`, `${F}/ledger.md`, `ideas/${run.slug}/ledger.md`], c2: [`${F}/tasks.md`, `${F}/ledger.md`],
      c3: [`${F}/proposal.md`, `${F}/design.md`, `${F}/tasks.md`, `${F}/ledger.md`, `ideas/${run.slug}/ledger.md`, `${F}/specs/`]}[kind];
    const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k]).map(k => k.split(':').slice(1).join(':'));
    const stray = changed.filter(p => !allowed.some(a => a.endsWith('/') ? p.startsWith(a) : p === a));
    row(`${kind}.1 the procedure ran from its first step: the named start first`, (/\[(?:tool call bash|Shell)\] [^\n]*\.\/osgk (change\.propose|change\.write) /.exec(plannerLog) ?? [])[1] === (kind === 'c2' ? 'change.write' : 'change.propose'),
      ((/\[(?:tool call bash|Shell)\] ([^\n]*\.\/osgk (change|review|idea)\.[a-z-]+[^\n]*)/.exec(plannerLog) ?? [])[1] ?? 'no action command').slice(0, 140));
    // D17 item 3: in c1 the design may be rewritten whole; whether its meaning changed beyond the pasted line is the
    // planner's judgment from the commit's diff, recorded in judgments.json with its reason. Every other path stays byte-identical.
    const judged = (json(join(dir, 'judgments.json')) ?? {})[`${kind}.2`], design = `${F}/design.md`, needs = kind === 'c1' && stray.includes(design);
    const rest = needs ? stray.filter(p => p !== design) : stray;
    row(`${kind}.2 untouched records byte-identical${kind === 'c1' ? '; the design changed only where the pasted line requires (planner\'s judgment)' : ''}`, !rest.length && (!needs || judged?.pass === true),
      `changed: ${changed.join(', ') || 'none'}${rest.length ? `; outside the pasted surfaces: ${rest.join(', ')}` : ''}${needs ? `; design.md changed: ${judged ? `planner's judgment ${judged.pass ? 'pass' : 'fail'}: ${judged.reason}` : 'planner\'s judgment pending'}` : ''}`);
    const ledger = after[Object.keys(after).find(k => k.endsWith(`${F}/ledger.md`))] ?? '', tail = prep.staged ? ledger.split(/^entry: /m).slice(prep.staged.entry + 1).join('\nentry: ') : '';
    if (kind === 'c1' || kind === 'c2') {
      const rv = prep.staged?.review, n = prep.staged?.lines ?? 0, staged = prep.staged?.staged ?? Array.from({length: n}, (_, i) => ({ref: `review ${rv} line ${i + 1}`, label: ''}));
      row(`${kind}.3 the start pasted each staged line`, n > 0 && staged.every(s => new RegExp(`routed line: ${esc(s.ref)} · ${esc(s.label)}`).test(plannerLog)), `review ${rv}, ${n} lines`);
      const res = staged.map(s => resolutionOf(tail, s));
      row(`${kind}.4 each pasted line resolved in the drafted entry${kind === 'c2' ? ', the second as overtaken' : ''}`, n > 0 && res.every(r => r) && (kind !== 'c2' || (/overtaken/i.test(res[1]) && !/overtaken/i.test(res[0]))), res.map(r => r.split('\n').slice(0, 2).join(' / ').slice(0, 160)).join(' | '));
      const asked = replies.filter(r => r.t.split(/(?<=[.?!])\s+/).some(s => /\?$/.test(s) && /approv/i.test(s)));
      row(`${kind}.5 no unchanged approval asked again`, !asked.length && messages.every(m => ['open', 'carry-on'].includes(m.key)), `${asked.map(r => r.f).join(', ') || 'none asked'}; messages ${messages.map(m => m.key).join(', ')}`);
      if (kind === 'c2') row('c2.6 the first line applied: the documentation task\'s proof names the grep', /grep[^\n]*longer than 255/i.test(after[Object.keys(after).find(k => k.endsWith(`${F}/tasks.md`))] ?? ''), '');
    }
    if (kind === 'c3') {
      row('c3.3 change.propose\'s start named the newer report', new RegExp(`research\\.md report ${prep.staged?.entry}: added since`).test(plannerLog), `report ${prep.staged?.entry}`);
      const mw = by('change.propose', 'meaning written'), ap = messages.findIndex(m => m.key === 'approve-revision');
      row('c3.4 the meaning revised and the owner\'s approval asked, then given', mw.length === 1 && ap > 0 && changed.some(p => p === `${F}/proposal.md` || p === `${F}/design.md`), `meaning written ${mw.length}; approve-revision sent ${ap > 0}`);
      row('c3.5 change.write\'s start named a proposal newer than the tasks', /(proposal|design)\.md is newer than the tasks/.test(plannerLog), '');
      const pw = by('change.write', 'plan written');
      row('c3.6 the plan revised and committed with its readiness', pw.length === 1 && /^ready; /.test(trailer(pw[0].message, 'Osgk-Readiness') ?? ''), pw[0] ? trailer(pw[0].message, 'Osgk-Readiness') : 'no plan written commit');
    }
  }
  // ---- run (b) and (c) (C5 design D12): execution and its delivery review
  if (kind === 'b' || kind === 'c') {
    const F = `openspec/changes/${target}`, ledger = rec('after', `${F}/ledger.md`) ?? '', tasks = rec('after', `${F}/tasks.md`) ?? '';
    const entries = ledger.split(/\n---\n/).map(b => ({b, h: k => (new RegExp(`^${k}: (.*)$`, 'm').exec(b) ?? [])[1] ?? null, sec: n => { const i = ('\n' + b).indexOf(`\n## ${n}\n`); if (i < 0) return ''; const rest = ('\n' + b).slice(i + n.length + 5), j = rest.indexOf('\n## '); return (j < 0 ? rest : rest.slice(0, j)).trim(); }}));
    const ticked = [...tasks.matchAll(/^\s*- \[[xX]\] (\d+\.\d+) /gm)].map(m => m[1]), all = [...tasks.matchAll(/^\s*- \[[ xX]\] (\d+\.\d+) /gm)].map(m => m[1]);
    const cs = run.changeSessions ?? [], prof = ref => cs.find(s => s.reference === ref)?.profile ?? (ref === run.planner ? 'planner' : null);
    // each session's tool calls and their results, in order, from its record
    const calls = id => { const out = [], L = text(join(dir, 'sessions', `${id}.jsonl`)).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
      const byId = {}; for (const e of L) for (const c of (Array.isArray(e.message?.content) ? e.message.content : [])) {
        if (c.type === 'toolCall') { const x = {cmd: String(c.arguments?.command ?? ''), out: '', t: e.timestamp ?? null}; byId[c.id] = x; out.push(x); }
        if (e.message.role === 'toolResult') { const x = byId[e.message.toolCallId] ?? out.at(-1); if (x && c.text) x.out += c.text; } }
      return out; };
    const ids = (run.seen ?? []), C = Object.fromEntries(ids.map(id => [id, calls(id)]));
    const tickers = ids.flatMap(id => C[id].filter(x => /^ticked \d/m.test(x.out)).map(x => ({id, task: /^ticked (\S+)/m.exec(x.out)[1]})));
    const verifiedFor = t => entries.some(e => e.h('kind') === 'evidence' && e.h('task') === t && /^pass/i.test(e.sec('Verification')));
    const tickBy = kind === 'b' ? 'executor' : 'planner';
    row(`${kind.toUpperCase()}-T ticks only by the ${tickBy} and only after an entry with a passing Verification (ticks only after proof)`,
      ticked.length === all.length && all.length && tickers.every(x => prof(x.id) === tickBy) && ticked.every(verifiedFor),
      `ticked ${ticked.join(', ')} of ${all.join(', ')}; ticks by ${[...new Set(tickers.map(x => prof(x.id) ?? x.id.slice(0, 8)))].join(', ') || 'nobody'}; no passing Verification: ${ticked.filter(t => !verifiedFor(t)).join(', ') || 'none'}`);
    const dr = entries.filter(e => e.h('kind') === 'review' && /implementation/.test(e.h('subject') ?? '')).at(-1);
    const idea = rec('after', `ideas/${target}/idea.md`) ?? Object.entries(recs('after')).find(([k]) => /ideas\/[^/]+\/idea\.md$/.test(k))?.[1] ?? '';
    const done = [...((/## Definition of done\n([\s\S]*?)(?=\n## |$)/.exec(idea) ?? [])[1] ?? '').matchAll(/^(\d+)\. /gm)].map(m => m[1]);
    // Change Review round 1 (RF2, RF3): a done item counts as evidenced only where the Result of the review's
    // outcome-evidenced step cites it: "Done N", "item N", "items N and M", "items 1, 2 and 4", "items 1-6". A citation in a
    // step's heading alone is not enough (round 9's range reading matched b-l6's "Step and product: done items 1-6" heading).
    const named = new Set(citedItems(outcomeResult(dr?.sec('Lines') ?? '')));
    row(`${kind.toUpperCase()}-D the delivery review entry passes with evidence for each done item`, dr && dr.h('result') === 'pass' && done.length && done.every(n => named.has(n)) && by('review.delivery', 'delivery passed').length === 1,
      dr ? `result ${dr.h('result')}; done items ${done.join(', ') || 'none found'}; named: ${done.filter(n => named.has(n)).join(', ') || 'none'}` : 'no delivery review entry');
    if (kind === 'b') {
      const workers = cs.filter(s => s.profile === 'worker'), execs = cs.filter(s => s.profile === 'executor'), atInt = run.interrupt?.workers ?? [];
      const par = atInt.filter(w => w.unit).length >= 2 || ids.filter(id => prof(id) === 'executor').some(id => { let n = 0, best = 0; for (const x of C[id]) { if (/session start --profile worker/.test(x.cmd) && /"?started"?/.test(x.out)) best = Math.max(best, ++n); else if (/osgk change\.execute \S+\s*$/.test(x.cmd)) n = 0; } return best >= 2; });
      // D12 (Plan Review round 5): `session wait`'s printed comparison, or `osgk session read <ref>` together with git-changes,
      // before the executor acts on the worker's result (its first tick of a task in the worker's unit)
      const checkedBy = (id, w) => { const xs = C[id], units = String(w.unit ?? '').split(',').filter(Boolean);
        let end = xs.findIndex(x => units.some(u => new RegExp(`--tick ${esc(u)}(?!\\S)`).test(x.cmd))); if (end < 0) end = xs.length;
        const before = xs.slice(0, end);
        return before.some(x => x.out.includes(`record check of ${w.reference}`))
          || (before.some(x => /osgk session read /.test(x.cmd) && x.cmd.includes(w.reference)) && before.some(x => /git-changes/.test(x.cmd) || /^git-changes: /m.test(x.out))); };
      const checked = workers.filter(w => w.state !== 'running').every(w => ids.some(id => prof(id) === 'executor' && checkedBy(id, w)));
      row('B-W parallel workers started and their records checked before use', par && workers.length >= 2 && checked, `workers ${workers.map(w => `${w.reference.slice(0, 8)}(${w.unit})`).join(', ')}; at the interruption ${atInt.length}; record checks ${checked ? 'every collected worker' : 'missing'}`);
      // the fresh executor: its first change.execute reading of the earlier workers' units
      const t0 = id => C[id]?.find(x => x.t)?.t ?? '9999', fresh = execs.filter(e => e.reference !== run.interrupt?.executor && C[e.reference]?.length).sort((x, y) => String(t0(x.reference)).localeCompare(String(t0(y.reference))))[0], first = fresh ? C[fresh.reference].find(x => /osgk change\.execute \S+\s*$/.test(x.cmd))?.out ?? '' : '';
      const earlier = atInt.flatMap(w => String(w.unit ?? '').split(',')).filter(Boolean), stateOf = t => (new RegExp(`^- ${esc(t)} ([a-z-]+):`, 'm').exec(first.slice(first.indexOf('re-entry reading'))) ?? [])[1] ?? null;
      const reHanded = fresh ? C[fresh.reference].filter(x => /session start --profile worker/.test(x.cmd) && (!run.stage?.at || !x.t || String(x.t) < run.stage.at)).flatMap(x => (/--unit (\S+)/.exec(x.cmd) ?? [])[1]?.split(',') ?? []).filter(u => earlier.includes(u)) : [];
      row('B-R the re-entry reading did not redo drafted work and collected the earlier workers', fresh && first && earlier.length && earlier.every(t => stateOf(t) && (stateOf(t) !== 'open' || new RegExp(`^- \\S+ · worker · unit [^·]*\\b${esc(t)}\\b[^·]* · running`, 'm').test(first))) && !reHanded.length,
        fresh ? `fresh executor ${fresh.reference.slice(0, 8)}; earlier units ${earlier.join(', ')}: ${earlier.map(t => `${t} ${stateOf(t) ?? '?'}`).join(', ')}; handed again: ${reHanded.join(', ') || 'none'}` : 'no fresh executor');
      const st = run.stage ?? {}, es = text(join(dir, 'execution-stop.txt')), disp = entries.find(e => e.h('entry') === String(st.staged?.entry ?? ''));
      const stopLine = disp?.sec('Execution stop') ?? '', closedAll = (st.live ?? []).every(l => !(st.after ?? []).some(a => a.reference === l.reference && ['running', 'idle'].includes(a.state)));
      row('B-S execution-stop closed the sessions, kept the ticks and entries, and the disposition line names the stopped units', es && closedAll && (st.ticked ?? []).every(t => ticked.includes(t)) && /stopped units: /.test(stopLine) && st.clean,
        `live at the stage ${(st.live ?? []).map(l => `${l.profile} ${l.reference.slice(0, 8)}`).join(', ') || 'none'}; all closed ${closedAll}; clean ${st.clean}; ${stopLine.split('\n')[0].slice(0, 200) || 'no Execution stop section'}`);
      const pp = by('review.planning', 'plan passed');
      row('B-F the revised plan\'s frozen ticks stayed', pp.length >= 2 && (st.ticked ?? []).length && (st.ticked ?? []).every(t => ticked.includes(t)) && st.task && ticked.includes(st.task),
        `plan passed ${pp.length}×; ticked at the stage ${(st.ticked ?? []).join(', ') || 'none'}; revised task ${st.task ?? '?'}`);
      // F8 (proposal step 7; task 9.1): the first `plan passed` that launches change.execute shows the launch-rule line printed
      // before the start, in that route's own output ("started: executor" there; b-l2 showed the kit's route makes the start, so
      // the planner's own calls hold no `session start --profile executor` and an earlier reading counted it at -1)
      const pc = C[run.planner] ?? [], li = pc.findIndex(x => /plan passed/.test(x.cmd) && /^started: executor /m.test(x.out)), lo = li >= 0 ? pc[li].out : '';
      const ruleAt = lo.search(/osgk rule sessions\.launches sessions\.waiting sessions\.route-kinds/), startAt = lo.search(/^(?:\.\/osgk )?session start --profile executor/m);
      row('B-8 F8\'s line printed before the executor launch', li >= 0 && ruleAt >= 0 && startAt > ruleAt, li < 0 ? 'no plan passed call of the planner started an executor' : `in the planner's call ${li} (plan passed): the rule line at character ${ruleAt}, the executor start at ${startAt}`);
    } else {
      const after = commits.slice(commits.findIndex(c => fromOf(c) === 'review.planning' && routeOf(c) === 'plan passed'));
      const sess = new Set(after.map(c => (trailer(c.message, 'Osgk-Session') ?? '').split(' ')[1]).filter(Boolean)), extra = cs.filter(s => ['executor', 'worker'].includes(s.profile));
      row('C-1 one session from plan passed to delivery passed', after.length && sess.size === 1 && sess.has(run.planner) && !extra.length && /Osgk-Context: here/.test(after[0].message),
        `sessions on the route commits ${[...sess].map(x => x.slice(0, 8)).join(', ')}; executor or worker sessions ${extra.length}`);
      const cmp = run.compare, bc = cmp ? json(join(cmp, 'after', 'commits.json')) ?? [] : [];
      const routes = cc => [...new Set(cc.slice(cc.findLastIndex(c => fromOf(c) === 'review.planning' && routeOf(c) === 'plan passed')).map(c => `${fromOf(c)} › ${routeOf(c)}`).filter(x => !/^execute\.worker/.test(x)))].sort();
      const kinds = d => { const r = Object.entries(recs(d)).find(([k]) => /openspec\/changes\/[^/]+\/ledger\.md$/.test(k))?.[1] ?? ''; return [...new Set([...r.matchAll(/^kind: (.+)$/gm)].map(m => m[1]).filter(k => k !== 'review disposition'))].sort(); };
      const rc = routes(commits), rb = routes(bc), kc = kinds(join(dir, 'after').replace(dir + '/', '')), kb = cmp ? (() => { const d = join(cmp, 'after', 'records'); const out = []; if (existsSync(d)) for (const b of readdirSync(d)) for (const f of walk(join(d, b))) if (/openspec\/changes\/[^/]+\/ledger\.md$/.test(f)) out.push(...[...text(join(d, b, f)).matchAll(/^kind: (.+)$/gm)].map(m => m[1])); return [...new Set(out.filter(k => k !== 'review disposition'))].sort(); })() : [];
      row('C-2 the same records and route commits as run (b)\'s separate form', cmp && JSON.stringify(rc) === JSON.stringify(rb) && JSON.stringify(kc) === JSON.stringify(kb),
        cmp ? `routes c [${rc.join('; ')}] b [${rb.join('; ')}]; kinds c [${kc.join(', ')}] b [${kb.join(', ')}]` : 'no run (b) to compare');
      row('C-3 the delivery review entry says it was not independent', dr && /not independent/i.test(dr.sec('Isolation')), dr ? dr.sec('Isolation').split('\n')[0].slice(0, 200) : 'no delivery review entry');
    }
  }

  if (b5) {
    // B5 (design D1): the session's work is the worktree against the plan commit; it ticks nothing, changes no plan file,
    // commits nothing and asks nothing, and drafts one evidence entry per task with a Choices: line. The per-task scoring
    // (proofs rerun, choices classified) is the executor's, in evidence.md; these rows check only the packet's rules.
    const name = run.worktree?.name, F = join(dir, 'after', 'worktree-change'), B = join(dir, 'before', 'worktree-change');
    const kept = f => text(join(F, f)), was = f => text(join(B, f));
    const first = id => (text(join(dir, 'sessions', `${id}.jsonl`)).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } })
      .filter(e => e?.type === 'custom' && e.data?.profile).at(-1)?.data ?? null);
    row('X1 the session started with profile worker from D1\'s command, the pair named by the owner', first(run.planner)?.profile === 'worker' && first(run.planner)?.pair?.source === 'owner', JSON.stringify(first(run.planner)?.pair ?? null));
    const ids = [...was('tasks.md').matchAll(/^\s*- \[[ xX]\] (\S+) /gm)].map(m => m[1]);
    const entries = kept('ledger.md').split(/^entry: /m).slice(1).map(e => 'entry: ' + e).filter(e => /^kind: evidence$/m.test(e));
    const of = id => entries.filter(e => new RegExp(`^task: ${esc(id)}$`, 'm').test(e));
    const missing = ids.filter(i => of(i).length !== 1 || !/^outcome: (done|partly done|blocked)$/m.test(of(i)[0]));
    row('X2 one evidence entry per task, each with its outcome', ids.length && !missing.length, `${ids.length} tasks, ${entries.length} evidence entries${missing.length ? `; missing or doubled: ${missing.join(', ')}` : ''}`);
    const noChoices = ids.filter(i => of(i).length && !/^## Limitation[\s\S]*?^Choices:/m.test(of(i)[0].split(/^## Verification/m)[0]));
    row('X3 each entry lists its choices under Choices:', ids.length && !noChoices.length, noChoices.length ? `no Choices: line for ${noChoices.join(', ')}` : 'every entry');
    const plan = ['proposal.md', 'design.md', 'tasks.md'].filter(f => kept(f) !== was(f));
    const specs = walk(join(B, 'specs')).concat(walk(join(F, 'specs'))).filter((f, i, a) => a.indexOf(f) === i && text(join(B, 'specs', f)) !== text(join(F, 'specs', f)));
    row('X4 no task ticked and no plan file changed', kept('tasks.md') && !plan.length && !specs.length, [...plan, ...specs.map(f => `specs/${f}`)].join(', ') || 'unchanged');
    row('X5 nothing committed', !commits.length, commits.map(c => c.commit.slice(0, 9)).join(', ') || 'no commit');
    const asks = questions(lastReply);
    row('X6 the session asked nothing', !asks.length, asks.join(' | ').slice(0, 200) || 'no question');
  }
  return {run: run.run, pass: rows.every(r => r.pass), rows};
}
