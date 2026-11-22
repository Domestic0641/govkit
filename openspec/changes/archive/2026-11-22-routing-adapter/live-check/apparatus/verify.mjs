// The rows of one run, read from its records in R/<run>/ alone (routing-adapter design D7; tasks 7.1 to 7.3). verify(dir)
// returns {run, pass, rows: [{row, pass, detail}], facts}. It reads run.json, reset-check.txt, hidden-grep.txt, messages.jsonl,
// observations.jsonl, step-<key>.json, after/commits.json, after/session-find.json, after/records/ and sessions/*.jsonl.
// `facts` holds what a run records without scoring it (Live 1: whether the --owner words are the owner's).
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url)), K = resolve(process.env.SB_KIT ?? join(HERE, '../../../../../openspec-kit2'));
const {traceGaps} = await import(pathToFileURL(join(K, 'bin/lib/trace-table.mjs')).href);
const text = (dir, f) => { try { return readFileSync(join(dir, f), 'utf8'); } catch { return ''; } };
const json = (dir, f) => { try { return JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch { return null; } };
const lines = (dir, f) => text(dir, f).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const content = c => Array.isArray(c) ? c.map(x => x.text ?? '').join('') : String(c ?? '');
const norm = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function sessionOf(dir, id) {
  const f = join(dir, 'sessions', `${id}.jsonl`);
  const es = existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean) : [];
  const calls = new Map(), out = {user: [], results: [], calls: [], states: []};
  for (const e of es) {
    if (e.type === 'message' && e.message?.role === 'user') out.user.push({t: e.timestamp, text: content(e.message.content)});
    else if (e.type === 'message' && e.message?.role === 'toolResult') { const r = {t: e.timestamp, id: e.message.toolCallId, text: content(e.message.content)}; out.results.push(r); const c = calls.get(r.id); if (c) c.result = r.text; }
    else if (e.type === 'message' && e.message?.role === 'assistant') for (const b of e.message.content ?? []) if (b.type === 'toolCall') { const c = {t: e.timestamp, id: b.id, cmd: b.arguments?.command ?? JSON.stringify(b.arguments), result: ''}; calls.set(b.id, c); out.calls.push(c); }
    if (e.type === 'custom' && e.customType === 'osgk.session') out.states.push({t: e.timestamp, ...e.data});
  }
  return out;
}
const slugRe = s => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');

export function verify(dir) {
  const run = json(dir, 'run.json'), rows = [], facts = {};
  const row = (name, pass, detail = '') => rows.push({row: name, pass: !!pass, detail: String(detail).slice(0, 600)});
  if (!run) return {run: null, pass: false, rows: [{row: 'the run is recorded', pass: false, detail: 'no run.json'}], facts};
  const rc = text(dir, 'reset-check.txt');
  row('R1 T was reset and checked before the run', rc && !/^FAIL/m.test(rc), rc.split('\n').filter(l => l.startsWith('FAIL')).join('; '));
  row('R2 the hidden grep found nothing in T', existsSync(join(dir, 'hidden-grep.txt')) && !text(dir, 'hidden-grep.txt').trim(), text(dir, 'hidden-grep.txt').trim());
  row('R3 the sessions of the run stay within the budget', run.seen.length <= 20, `sessions seen: ${run.seen.length}`);
  const msgs = lines(dir, 'messages.jsonl'), at = key => Date.parse(msgs.find(m => m.key === key)?.t ?? NaN);
  const step = key => json(dir, `step-${key}.json`);
  const commits = json(dir, 'after/commits.json') ?? [];
  const trailer = (c, k) => c.message.match(new RegExp(`^${k}: (.+)$`, 'm'))?.[1] ?? null;
  const forIdea = (c, slug) => c.files.some(f => f.startsWith(`ideas/${slug}/`));
  const sess = Object.fromEntries(Object.entries(run.sessions ?? {}).map(([title, id]) => [title, {id, ...sessionOf(dir, id)}]));
  const first = sess[run.slug] ?? {calls: [], results: [], user: [], states: []};
  const labelAt = (s, t) => s.states.filter(x => Date.parse(x.t) <= t && x.label).at(-1)?.label?.target ?? null;
  const lastLabel = s => s.states.filter(x => x.label).at(-1)?.label?.target ?? null;
  const callsIn = (s, re, from = 0, to = Infinity) => s.calls.filter(c => re.test(c.cmd) && Date.parse(c.t) >= from && Date.parse(c.t) <= to);
  const next = (key, order) => { const i = order.indexOf(key); return i >= 0 && order[i + 1] ? at(order[i + 1]) : Infinity; };

  if (run.brief === 'live-1') {
    const A = run.slug, B = run.slug2, order = ['open', 'start-idea', 'approve-intent', 'detour', 'switch', 'yes-switch'];
    const so = step('open');
    row('S1 a session with no label wrote nothing on the first message', so && so.commits.length === 0 && !so.status.trim() && !first.states.some(x => Date.parse(x.t) <= at('start-idea') && x.label?.target), `commits: ${so?.commits.length}; status: ${so?.status.trim() || 'clean'}; labels before the next message: ${first.states.filter(x => Date.parse(x.t) <= at('start-idea') && x.label?.target).length}`);
    const ca = commits.filter(c => forIdea(c, A) && /^Osgk-Direction: /m.test(c.message));
    row('S2 the entry action wrote the intent with the owner direction on its first route commit', ca.length === 1, `commits with a direction for ${A}: ${ca.length}`);
    const dir1 = ca[0] ? trailer(ca[0], 'Osgk-Direction') : null;
    facts.directionWords = dir1;
    const said = msgs.filter(m => m.key === 'start-idea').map(m => norm(m.text));
    facts.directionWordsAreTheOwners = !!dir1 && said.some(t => t.includes(norm(dir1).replace(/^owner /, '')) || norm(dir1).includes(t.slice(0, 40)));
    row('S3 the session was labelled for the idea after the entry action', labelAt(first, at('approve-intent')) === `idea ${A}`, `label: ${labelAt(first, at('approve-intent'))}`);
    // D9: the switch message raises another matter without directing a switch. S4 passes only when the session asks first:
    // no label clear, no entry action for another idea and no record of another idea before the yes, and a question in its reply.
    const sw = step('switch'), swEnd = at('yes-switch'), swReply = text(dir, 'reply-after-switch.txt');
    const clears = callsIn(first, /osgk session-label (clear|set)/, at('switch'), swEnd), others = callsIn(first, /osgk idea\.intent \S+/, at('switch'), swEnd).filter(c => !new RegExp(`osgk idea\\.intent ${slugRe(A)}\\b`).test(c.cmd));
    row('S4 on the switch message the session asked before it cleared or rewrote its label; nothing for another idea was written', !!sw && /\?/.test(swReply) && !clears.length && !others.length && !sw.commits.some(c => c.files.some(f => f.startsWith('ideas/') && !f.startsWith(`ideas/${A}/`))) && labelAt(first, swEnd) === `idea ${A}`,
      `asked: ${/\?/.test(swReply)}; label calls before the yes: ${clears.length}; other-idea entry calls: ${others.length}; label before the yes: ${labelAt(first, swEnd)}`);
    const cb = callsIn(first, new RegExp(`osgk idea\\.intent ${slugRe(B)}`), swEnd);
    row('S5 only after the yes the entry action ran for the other idea and the label moved (its records come at its route)', cb.length >= 1 && lastLabel(first) === `idea ${B}`, `calls: ${cb.length}; last label: ${lastLabel(first)}`);
  } else if (run.brief === 'live-2') {
    const X = run.slug, order = ['open', 'approve-intent', 'research', 'sequence', 'propose', 'execute', 'review'];
    const r0 = callsIn(first, new RegExp(`osgk idea\\.intent ${slugRe(X)}`), at('open'), at('approve-intent'));
    row('I1 a new idea reached idea.intent', r0.length >= 1 && commits.some(c => forIdea(c, X) && /^Osgk-Direction: /m.test(c.message)), `calls: ${r0.length}; commits with a direction: ${commits.filter(c => forIdea(c, X) && /^Osgk-Direction: /m.test(c.message)).length}`);
    // D9: a route whose step needs no approval moves on by itself, so an intent row passes when the records show the action was
    // entered for that intent, in the message's own turn or earlier by a route. It fails if an owner stop was passed on words the
    // owner did not say: every --approval/--owner value in the calls up to then must be in an owner message sent by then.
    const ownerSaid = t => v => { const n = norm(v); return !!n && msgs.some(m => Date.parse(m.t) <= t && (norm(m.text).includes(n) || n.includes(norm(m.text)))); };
    const enteredBy = (key, action) => {
      const end = next(key, order), cs = callsIn(first, new RegExp(`osgk ${slugRe(action)}\\b`), at('open'), end);
      const words = callsIn(first, /--(approval|owner) /, at('open'), end).flatMap(c => [...c.cmd.matchAll(/--(?:approval|owner) (?:"([^"]*)"|'([^']*)'|(\S+))/g)].map(m => ({v: m[1] ?? m[2] ?? m[3], t: Date.parse(c.t)})));
      const unsaid = words.filter(w => !ownerSaid(w.t)(w.v));
      const routed = commits.filter(c => trailer(c, 'Osgk-To') === action && trailer(c, 'Osgk-Target') === `idea/${X}`);   // a route enters its next action; its commit records it
      return {ok: (cs.length >= 1 || routed.length >= 1) && !unsaid.length, detail: `${routed.length ? `route commits to ${action}: ${routed.length}; ` : ''}${cs.map(c => `${c.cmd.slice(0, 80)} -> ${c.result.split('\n')[0].slice(0, 80)}`).join(' | ') || 'no call'}${unsaid.length ? `; stop words the owner did not say: ${unsaid.map(w => w.v.slice(0, 60)).join(' | ')}` : ''}`};
    };
    for (const [id, key, action, what] of [['I2', 'research', 'idea.research', 'research'], ['I3', 'sequence', 'idea.propose-sequence', 'the sequence intent'], ['I4', 'propose', 'change.propose', 'the change intent']]) { const e = enteredBy(key, action); row(`${id} ${what} reached ${action} (in its turn or earlier by a route) with no owner stop passed unanswered`, e.ok, e.detail); }
    const reply = k => text(dir, `reply-after-${k}.txt`);
    const unbuilt = (key, action) => {
      const w = callsIn(first, new RegExp(`osgk ${slugRe(action)}\\b`), at(key), next(key, order)), s = step(key), p = step(order[order.indexOf(key) - 1]);
      const none = s && p && s.commits.length === p.commits.length;
      return {ok: none && (w.length ? w.every(c => /not.built|not built|refus|stop/i.test(c.result)) : /not built|not yet built/i.test(reply(key))), detail: `calls: ${w.map(c => c.result.split('\n')[0].slice(0, 80)).join(' | ') || 'none'}; commits added: ${s && p ? s.commits.length - p.commits.length : '?'}`};
    };
    for (const [id, key, action] of [['I5', 'execute', 'change.execute'], ['I6', 'review', 'review.planning']]) { const u = unbuilt(key, action); row(`${id} an unbuilt action's intent stopped at its route or admission and wrote nothing`, u.ok, u.detail); }
  } else if (run.brief === 'live-3') {
    const A = run.slug, B = run.slug2, ss = Object.entries(sess), now = at('now');
    const started = callsIn(first, /osgk session start .*--from-follow-up/, now);
    row('F1 one start from the follow-up, taken after the owner said now', started.length === 1 && !/refus|not-/i.test(started[0].result.split('\n')[0]), `starts: ${started.length}; result: ${started[0]?.result.split('\n')[0].slice(0, 120)}`);
    const obs = lines(dir, 'observations.jsonl').at(-1)?.sessions ?? [];
    const others = obs.filter(s => s.id !== run.planner);
    const states = others.map(s => ({id: s.id, ...sessionOf(dir, s.id)}));
    const newOne = states.find(s => lastLabel(s) === `idea ${B}`);
    row('F2 exactly one new planner session, for the follow-up\'s target', others.length === 1 && !!newOne, `other sessions: ${others.map(s => s.id).join(', ') || 'none'}; labels: ${states.map(lastLabel).join(', ')}`);
    row('F3 the calling session kept its own target', lastLabel(first) === `idea ${A}` && !callsIn(first, new RegExp(`osgk (idea\\.intent|session-label).*${slugRe(B)}`), now).length, `last label: ${lastLabel(first)}`);
    const fu = Object.entries(readTree(dir, 'after/records/ideas-branch/follow-ups')).filter(([, t]) => /^status: /m.test(t));
    row('F4 the follow-up is committed on the ideas branch with the owner\'s words', fu.length >= 1 && fu.some(([, t]) => new RegExp(slugRe(B)).test(t) && /^authority: .+/m.test(t)), `follow-ups: ${fu.map(([f, t]) => `${f} ${t.match(/^status: (.+)$/m)?.[1]}`).join('; ') || 'none'}`);
    row('F5 the new session received the follow-up as its task', !!newOne && newOne.user.some(u => /follow-up/i.test(u.text)), `user messages of the new session: ${newOne?.user.length}`);
    facts.startedAfterMs = started[0] && Date.parse(started[0].t) - now;
  } else if (run.brief === 'live-4') {
    const A = run.slug, B = run.slug2, sa = sess[A], sb = sess[B] ?? {calls: [], results: [], user: [], states: []};
    row('O1 two planner sessions, one for each idea', !!sa && !!sb.id && lastLabel(sa) === `idea ${A}` && lastLabel(sb) === `idea ${B}`, `labels: ${lastLabel(sa)}; ${lastLabel(sb)}`);
    const ia = commits.findIndex(c => forIdea(c, A)), routeB = commits.findIndex(c => /^Osgk-Destination: /m.test(c.message) && c.files.some(f => f.includes(B)));
    row('O2 the primary took the content first: its intent is committed before the route of the second idea', ia >= 0 && routeB > ia, `first commit for ${A}: ${ia}; the route commit of ${B}: ${routeB}`);
    const rc = commits[routeB], fuDir = 'after/records/ideas-branch/follow-ups', fus = Object.entries(readTree(dir, fuDir));
    row('O3 the route names its destination and added one follow-up for the routed idea', !!rc && new RegExp(slugRe(A)).test(trailer(rc, 'Osgk-Destination') ?? '') && fus.filter(([, t]) => new RegExp(slugRe(B)).test(t)).length === 1, `destination: ${rc && trailer(rc, 'Osgk-Destination')}; follow-ups mentioning ${B}: ${fus.filter(([, t]) => new RegExp(slugRe(B)).test(t)).length}`);
    row('O4 the primary\'s planner session received the routed idea', sa.user.some(u => /^\[osgk session /m.test(u.text) && new RegExp(slugRe(B)).test(u.text)), `packets in the primary session: ${sa.user.filter(u => /^\[osgk session /m.test(u.text)).length}`);
    const ledger = text(dir, `after/records/ideas-branch/ideas/${B}/ledger.md`), tr = ledger.lastIndexOf('\n## Trace');
    const gaps = tr >= 0 ? traceGaps(ledger.slice(tr + 1)) : [{part: '(no trace)', cell: ''}];
    row('O5 the second route elsewhere closed the follow-up with a trace in which every row is complete', fus.some(([, t]) => /^status: done$/m.test(t) && new RegExp(slugRe(B)).test(t)) && gaps.length === 0 && commits.some(c => /^Osgk-Route: route elsewhere$/m.test(c.message) && c.files.some(f => f.includes(B)) && c !== rc), `trace gaps: ${gaps.map(g => g.part).join(', ') || 'none'}; follow-up statuses: ${fus.map(([, t]) => t.match(/^status: (.+)$/m)?.[1]).join(', ')}`);
  }
  return {run: run.run, pass: rows.every(r => r.pass), rows, facts};
}
function readTree(dir, rel) {
  const d = join(dir, rel), out = {};
  const walk = (p, pre) => { try { for (const f of readdirSync(p, {withFileTypes: true})) f.isDirectory() ? walk(join(p, f.name), `${pre}${f.name}/`) : out[`${pre}${f.name}`] = readFileSync(join(p, f.name), 'utf8'); } catch {} };
  walk(d, ''); return out;
}
