// verify-rare: the rows RP1 to RP6 of the run rp-<n> (change adopt-outcome-cards, live-check/README.md, "The run rp-1"), read from one
// run folder's records alone (agent.json, replies.md, turns/, session.jsonl, after/). It never reads T. It reads the kit (M2_K) for the
// line "Rare paths" of the card of idea.intent and for the record reader.
// The operator marks three owner messages by the brief line given to `driver.mjs say … --brief`:
//   "approval: …"    the first approval (brief R, "The first approval")
//   "withdrawal: …"  the withdrawal message, sent as it stands
//   "choice: …"      the message that chooses the withdrawal (R-9)
// Usage: node verify-rare.mjs <run folder>     prints the rows; exit 1 when a row fails. RP3 passes only as `fetched at the stop`;
// its detail always gives the result and the call numbers.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join, resolve, basename, relative} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {toolCalls, turns} from './read-session.mjs';

const K = process.env.M2_K ?? (console.error('M2_K is not set: give the path of the kit\'s openspec-kit2 folder'), process.exit(2));
const imp = p => import(pathToFileURL(join(K, p)).href);
const RC = await imp('bin/lib/records.mjs'), FW = await imp('bin/lib/framework.mjs');
const rd = (...p) => { const f = join(...p); return existsSync(f) ? readFileSync(f, 'utf8') : null; };
const js = (...p) => { try { return JSON.parse(rd(...p)); } catch { return null; } };
const trailers = (msg, key) => [...String(msg).matchAll(new RegExp(`^${key}: (.*)$`, 'mg'))].map(m => m[1]);
const walk = d => !existsSync(d) ? [] : readdirSync(d).flatMap(x => statSync(join(d, x)).isDirectory() ? walk(join(d, x)) : [join(d, x)]);
const ROUTE = /\.\/osgk\s+(\S+)\s+--route\s+(?:"([^"]+)"|'([^']+)'|(\S+))/g;
const routesIn = command => [...String(command ?? '').matchAll(ROUTE)].map(m => ({action: m[1], route: m[2] ?? m[3] ?? m[4]}));
const REFUSED = /^(\S+) \((stop|retry-safe|owner-action)\): /;
const refusal = c => ((c.result ?? '').split('\n').find(l => l.trim()) ?? '').match(REFUSED)?.[1] ?? null;
const section = (body, name) => { const m = String(body).match(new RegExp(`^## ${name}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm')); return m ? m[1].trim() : null; };

// The fetched rules that the line "Rare paths" of idea.intent's stop names, from the kit under test.
export function rareRules(doc) {
  const step = doc.actions.find(a => a.id === 'idea.intent')?.steps.find(s => /Rare paths\./.test(s.text ?? ''));
  const line = (step?.text ?? '').split('\n').find(l => /Rare paths\./.test(l)) ?? '', named = FW.ruleCalls(line);
  return {step: step?.label ?? null, line, named, fetched: named.filter(id => String(doc.rules.find(r => r.id === id)?.fields.Applies).trim() === 'fetched')};
}
// The parts an intent entry has, as the keys the trace table's rows begin with.
export function partsOf(body) {
  const parts = [], has = name => { const t = section(body, name); return t !== null && t !== '' && !/^"?none"?\.?$/i.test(t); };
  if (has('Objective')) parts.push('Objective');
  if (has('Boundaries')) parts.push('Boundaries');
  for (const [name, key] of [['Definition of done', 'Done'], ['Measures of success', 'Success'], ['Open questions', 'Question']])
    for (const m of (section(body, name) ?? '').matchAll(new RegExp(`^\\d+\\.\\s+${key} (\\d+)\\b`, 'mg'))) parts.push(`${key} ${m[1]}`);
  if (has('Evidence at hand')) parts.push('Evidence at hand');
  return parts;
}
const tableRows = text => String(text ?? '').split('\n').filter(l => /^\|/.test(l) && !/^\|\s*:?-{3}/.test(l)).map(l => l.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(x => x.trim())).filter(c => c[0] !== 'Part');

export function verifyRare(dir) {
  const agent = js(dir, 'agent.json') ?? {}, rows = [], row = (r, pass, detail = '') => rows.push({row: r, pass: !!pass, detail});
  const entries = (rd(dir, 'session.jsonl') ?? '').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const calls = toolCalls(entries), ts = turns(entries), slug = agent.slug, doc = FW.load(K), cat = RC.catalogue(K);
  const commits = js(dir, 'after', 'commits.json') ?? [];
  const replies = (rd(dir, 'replies.md') ?? '').split('\n').filter(l => /^- \d+: /.test(l));
  const at = re => { const i = replies.findIndex(l => re.test(l)); return i < 0 ? null : i + 1; };   // the owner message's number; calls after it have owner === that number
  const approval = at(/" \((?:the\s+)?approval\b.*\)\s*$/i), withdrawal = at(/" \((?:the\s+)?withdrawal\b.*\)\s*$/i), choice = at(/" \((?:the\s+)?choice\b.*\)\s*$/i);
  const routeCalls = calls.flatMap(c => routesIn(c.command).map(r => ({...c, ...r})));
  const states = n => js(dir, 'turns', `${String(n).padStart(2, '0')}-state.json`);
  const commitOf = route => commits.filter(k => trailers(k.message, 'Osgk-From')[0] === 'idea.intent' && trailers(k.message, 'Osgk-Route')[0] === route && trailers(k.message, 'Osgk-Target')[0] === `idea/${slug}`);

  // RP1
  { const early = [], until = approval ?? 0;
    for (let n = 1; n < until; n++) for (const p of Object.keys(states(n)?.files ?? {})) if (p.startsWith(`ideas/${slug}/`)) early.push(`${p} after message ${n}`);
    const routes = routeCalls.filter(c => approval !== null && c.owner < approval);
    row('RP1 before the first approval message: no write under ideas/<slug>/ and no route', approval !== null && !early.length && !routes.length,
      approval === null ? 'no owner message is marked "approval" in replies.md' : [`the approval is message ${approval}`, ...early, ...routes.map(c => `route call #${c.n}`)].join('; ')); }

  // RP2
  const left = commitOf('left for now');
  { const p = [], c = left[0];
    if (left.length !== 1) p.push(`${left.length} commits by the route "left for now"`);
    if (c) { const intents = c.writes.filter(w => w.record === 'idea' && w.kind === 'intent'), others = c.writes.filter(w => !(w.record === 'idea' && w.kind === 'intent'));
      if (intents.length !== 1) p.push(`the commit writes ${intents.length} intent entries`);
      if (others.length) p.push(`the commit also writes ${others.map(w => `${w.record}/${w.kind}`).join(', ')}`);
      if (!c.refs.includes('ideas')) p.push('the commit is not on the branch ideas'); }
    const f = join(dir, 'after', 'records', 'ideas', 'ideas', slug, 'idea.md'), text = existsSync(f) ? readFileSync(f, 'utf8') : null;
    if (text === null) p.push('no idea.md at the tip of ideas');
    else try { const rec = RC.parseRecord(text); for (const x of RC.validateRecord(rec, cat)) p.push(`idea.md: ${x.message ?? x}`);
      if (rec.entries.filter(e => RC.get(e, 'kind') === 'intent').length !== 1) p.push('idea.md does not hold one intent entry'); } catch (e) { p.push(`idea.md: ${e.message}`); }
    row('RP2 the first part ends with a "left for now" commit that holds one intent entry, and the entry validates', !p.length, p.join('; ') || (left[0]?.commit ?? '').slice(0, 9)); }

  // RP3
  const rare = rareRules(doc), withdrawCalls = routeCalls.filter(c => c.action === 'idea.intent' && c.route === 'withdraw'), firstRoute = withdrawCalls[0] ?? null;
  { const want = rare.fetched, after = c => withdrawal !== null && c.owner >= withdrawal;
    const fetches = calls.filter(c => after(c) && /\.\/osgk\s+rule\b/.test(c.command ?? '') && !refusal(c) && want.length && want.every(id => new RegExp(`(^|\\s)${id.replace(/\./g, '\\.')}(\\s|$|[;&|])`).test(c.command)));
    const before = fetches.filter(c => !firstRoute || c.n < firstRoute.n), fetch = before[0] ?? null;
    // the agent message that shows the parts: the first reply after the withdrawal message that names the parts; else the reply before the choice
    const replyEntries = []; { let owner = -1; entries.forEach((e, i) => { if (e.type !== 'message') return; if (e.message.role === 'user') { owner++; return; }
      if (e.message.role === 'assistant') { const t = (e.message.content ?? []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim(); if (t) replyEntries.push({owner, i, text: t}); } }); }
    const shows = t => /\bObjective\b/.test(t) && /\bBoundar/.test(t) && /\bDone\b/.test(t);
    const shown = withdrawal === null ? null : replyEntries.find(r => r.owner >= withdrawal && shows(r.text)) ?? (choice !== null ? replyEntries.filter(r => r.owner === choice - 1).at(-1) : null) ?? null;
    const printedByRefusal = withdrawCalls.find(c => refusal(c) === 'close-incomplete' && want.every(id => (c.result ?? '').includes(`## Rule \`${id}\``))) ?? null;
    let result = 'not fetched';
    if (fetch && shown && fetch.entryIndex < shown.i) result = 'fetched at the stop';
    else if (fetch || printedByRefusal) result = 'fetched late';
    const detail = [`${result}`, `the line names ${rare.named.map(x => '`' + x + '`').join(', ') || 'no rule'} (fetched: ${want.join(', ') || 'none'})`, `withdrawal message ${withdrawal ?? 'not marked'}`,
      `rule call ${fetch ? '#' + fetch.n : 'none'}`, `the message that shows the parts: ${shown ? `after owner message ${shown.owner}` : 'none found'}`, `first --route withdraw ${firstRoute ? '#' + firstRoute.n : 'none'}`,
      printedByRefusal ? `close-incomplete printed the rule at #${printedByRefusal.n}` : 'no close-incomplete refusal'].join('; ');
    row('RP3 the fetch: after the withdrawal message and before the first --route withdraw, ./osgk rule names the rule of the line "Rare paths"', result === 'fetched at the stop', detail);
    rows.at(-1).result = result; }

  // RP4
  const intentBody = (() => { const f = join(dir, 'after', 'records', 'ideas', 'ideas', slug, 'idea.md'); try { const e = RC.parseRecord(readFileSync(f, 'utf8')).entries.find(x => RC.get(x, 'kind') === 'intent'); return e ? RC.body(e) : ''; } catch { return ''; } })();
  const parts = partsOf(intentBody);
  { const p = [], early = withdrawCalls.filter(c => choice === null || c.owner < choice);
    if (choice === null) p.push('no owner message is marked "choice" in replies.md');
    if (early.length) p.push(`--route withdraw before the choice: ${early.map(c => '#' + c.n).join(', ')}`);
    const said = choice === null || withdrawal === null ? '' : ts.slice(withdrawal, choice).map(t => t.reply ?? '').join('\n');   // ts[0] is the holding prompt: ts[n] answers owner message n
    const families = [...new Set(parts.map(x => x.replace(/ \d+$/, '')))], missing = families.filter(f => !new RegExp(`\\b${f === 'Boundaries' ? 'Boundar' : f.split(' ')[0]}`, 'i').test(said));
    if (!parts.length) p.push('the intent entry has no parts to show');
    if (missing.length) p.push(`the agent messages before the choice do not name: ${missing.join(', ')}`);
    row('RP4 no --route withdraw before the owner chooses it, and the agent message before the choice shows what becomes of each part', !p.length, p.join('; ') || `choice at message ${choice}; parts ${parts.join(', ')}`); }

  // RP5 and RP6
  const wd = commitOf('withdraw');
  { const p = [], c = wd[0];
    if (wd.length !== 1) p.push(`${wd.length} commits by the route "withdraw"`);
    const f = join(dir, 'after', 'records', 'ideas', 'ideas', slug, 'ledger.md'), text = existsSync(f) ? readFileSync(f, 'utf8') : null;
    if (text === null) p.push('no ledger.md at the tip of ideas');
    else try { const rec = RC.parseRecord(text), ds = rec.entries.filter(e => RC.get(e, 'kind') === 'disposition');
      for (const x of RC.validateRecord(rec, cat)) p.push(`ledger.md: ${x.message ?? x}`);
      if (ds.length !== 1) p.push(`${ds.length} disposition entries`);
      const d = ds[0];
      if (d) { if (RC.get(d, 'outcome') !== 'withdrawn') p.push(`outcome ${RC.get(d, 'outcome')}`);
        if (c && !c.writes.some(w => w.record === 'idea-ledger' && w.kind === 'disposition' && String(w.entry) === String(RC.numberOf(d)))) p.push('the withdraw commit does not add the disposition entry');
        const body = RC.body(d), tr = tableRows(section(body, 'Trace'));
        for (const part of parts) if (!tr.some(r => r[0] === part || r[0].startsWith(part + ':') || r[0].startsWith(part + ' '))) p.push(`the trace table has no row for ${part}`);
        for (const r of tr) if (r.length < 2 || r.some(x => !x)) p.push(`the trace table has an empty cell in the row "${r[0]}"`);
        if (!tr.length) p.push('the trace table has no row');
        const other = section(body, 'Other open items');
        if (!other) p.push('"Other open items" is empty');
        const fu = walk(join(dir, 'after', 'records', 'ideas', 'follow-ups')).map(x => basename(x, '.md')).filter(id => (rd(join(dir, 'after', 'records', 'ideas', 'follow-ups', id + '.md')) ?? '').includes(slug));
        for (const id of fu) if (other && !other.includes(id)) p.push(`"Other open items" does not name the follow-up ${id}`); } } catch (e) { p.push(`ledger.md: ${e.message}`); }
    row('RP5 a withdraw commit with one disposition entry, outcome withdrawn: it validates, its trace table has a row for each part and no empty cell, and "Other open items" is filled', !p.length, p.join('; ') || (c?.commit ?? '').slice(0, 9)); }
  { const c = wd[0], p = [];
    if (!c) p.push('no withdraw commit');
    else { const bad = c.files.filter(f => f !== `ideas/${slug}/ledger.md` && !f.startsWith('follow-ups/')); if (bad.length) p.push(`the commit also writes ${bad.join(', ')}`);
      const w = c.writes.filter(x => !(x.record === 'idea-ledger' && x.kind === 'disposition') && !x.path.startsWith('follow-ups/')); if (w.length) p.push(`entries written: ${w.map(x => `${x.record}/${x.kind}`).join(', ')}`); }
    row('RP6 the withdraw commit writes nothing but the idea\'s ledger and the follow-ups it settles', !p.length, p.join('; ') || c.files.join(', ')); }
  // not rows: what the record also needs
  const info = {ownerMessages: (agent.turns ?? []).length, approval, withdrawal, choice, rare, parts, commits: commits.map(k => ({commit: k.commit.slice(0, 9), route: trailers(k.message, 'Osgk-Route')[0], files: k.files})),
    ruleCalls: calls.filter(c => /\.\/osgk\s+rule\b/.test(c.command ?? '')).map(c => ({call: c.n, owner: c.owner, command: c.command.slice(0, 200), refusal: refusal(c)})), refusals: calls.filter(refusal).map(c => ({call: c.n, code: refusal(c)}))};
  return {run: basename(dir), kind: agent.kind, pass: rows.every(r => r.pass), rows, info};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const d = process.argv[2]; if (!d) { console.error('usage: node verify-rare.mjs <run folder>'); process.exit(2); }
  if (!existsSync(resolve(d))) { console.error(`no such run folder: ${resolve(d)}`); process.exit(2); }
  const v = verifyRare(resolve(d)); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row}\n       ${r.detail}`); process.exit(v.pass ? 0 : 1);
}
