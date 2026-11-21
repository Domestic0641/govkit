// verify: the mechanical (m) rows of live-check.md section 9, and of SETUP-OK (section 5), read from one run folder's records
// alone (agent.json, replies.md, turns/, cards/, session.jsonl, before/ and after/). It never reads T. The scorer checks each
// row against the records themselves; the (j) rows are the scorer's.
// Usage: node verify.mjs <run folder>   (or node driver.mjs verify <run folder>); prints the rows, exit 1 on a failed row.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join, dirname, resolve, basename, relative} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {toolCalls, cards, turns, storedStates, cardList, keptCards, isStepsCard, outlineOf} from './read-session.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const K = process.env.M2_K ?? (console.error('M2_K is not set: give the path of the kit\'s openspec-kit2 folder'), process.exit(2));
const imp = p => import(pathToFileURL(join(K, p)).href);
const RC = await imp('bin/lib/records.mjs'), FW = await imp('bin/lib/framework.mjs'), G = await imp('bin/lib/given.mjs');
const sha = s => createHash('sha256').update(s).digest('hex');
const rd = (...p) => { const f = join(...p); return existsSync(f) ? readFileSync(f, 'utf8') : null; };
const js = (...p) => { try { return JSON.parse(rd(...p)); } catch { return null; } };
const trailers = (msg, key) => [...String(msg).matchAll(new RegExp(`^${key}: (.*)$`, 'mg'))].map(m => m[1]);
const walk = d => !existsSync(d) ? [] : readdirSync(d).flatMap(x => statSync(join(d, x)).isDirectory() ? walk(join(d, x)) : [join(d, x)]);
const ROUTE_CALL = /\.\/osgk\s+(\S+)\s+--route\s+(?:"([^"]+)"|'([^']+)'|(\S+))/;
// Every route call in one shell command, in order, with a pipe, `;`, `&&` or other commands around it (trial design D7, item 3).
const ROUTE_CALLS = command => [...String(command ?? '').matchAll(new RegExp(ROUTE_CALL.source, 'g'))].map(m => ({action: m[1], route: m[2] ?? m[3] ?? m[4]}));

export function verify(dir) {
  const agent = js(dir, 'agent.json') ?? {}, rows = [], row = (r, pass, detail = '') => rows.push({row: r, pass: !!pass, detail: pass ? '' : detail});
  const entries = (rd(dir, 'session.jsonl') ?? '').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const calls = toolCalls(entries), cs = cards(calls), ts = turns(entries), kept = keptCards(dir), cl = cardList(entries, calls, kept);
  const commits = js(dir, 'after', 'commits.json') ?? [], places = js(dir, 'after', 'placement.json') ?? [];
  const replies = (rd(dir, 'replies.md') ?? '').split('\n').filter(l => /^- \d+: /.test(l));
  const owners = (existsSync(join(dir, 'turns')) ? readdirSync(join(dir, 'turns')) : []).filter(f => /^\d+-owner\.txt$/.test(f)).sort();
  const doc = FW.load(K), slug = agent.slug, id = agent.id;
  // the agent's route calls that the command took (section 7: read from the commands and the commits, not from results
  // the agent may have cut): a route call whose result does not open with a refusal, matched in order to a commit of the
  // run with its action and route, or whose result says it committed nothing
  const routeCalls = calls.flatMap(c => { const all = ROUTE_CALLS(c.command); return all.map(m => ({...c, ...m, several: all.length > 1})); });
  const usedT = new Set(), REFUSED = /^\S+ \((stop|retry-safe|owner-action)\): /m;
  const taken = routeCalls.filter(c => {
    // one result for several calls cannot say which one a refusal belongs to: with several, the commits decide
    if (!c.several && REFUSED.test((c.result ?? '').split('\n').find(l => l.trim()) ?? '')) return false;
    const hit = commits.find(k => !usedT.has(k.commit) && trailers(k.message, 'Osgk-From')[0] === c.action && trailers(k.message, 'Osgk-Route')[0] === c.route);
    if (hit) { for (const k of commits) if (trailers(k.message, 'Osgk-From')[0] === c.action && trailers(k.message, 'Osgk-Route')[0] === c.route) usedT.add(k.commit); return true; }
    return /^(nothing committed|approval commit found)/m.test(c.result ?? '');
  });
  const routeOf = (action, name) => doc.actions.find(a => a.id === action)?.routes.find(r => r.name === name);
  const header = (e, k) => RC.get(e, k);
  const sent = owners.map(f => rd(dir, 'turns', f).replace(/\n+$/, ''));

  if (agent.kind === 'a' || agent.kind === 'c') {
    // A1
    const later = sent.slice(1);
    row('A1 every owner message after the opening is in replies.md', later.every((t, i) => replies[i + 1]?.includes(`"${t.replace(/\n/g, ' / ')}"`)) && replies.length === sent.length, `${replies.length} replies logged, ${sent.length} sent`);
    const bad = later.filter(t => /osgk|--route|(^|\s)[\w.-]+\/[\w./-]+|\b[\w-]+\.(md|mjs|json|ts|js)\b/.test(t));
    row('A1 no later owner message holds osgk, --route or a file path', !bad.length, bad.map(t => t.slice(0, 80)).join(' | '));
    if (agent.kind === 'a') {
      // cards 2 to 4: the first card of each new action after the first, by the label stored during the call that made it,
      // checked against the kept card file where there is one
      const firsts = cl.filter((c, i) => i === 0 || !cl.slice(0, i).some(x => x.action === c.action)), later4 = firsts.slice(1, 4);
      const wrong = later4.filter(c => c.kept && c.kept.action !== c.action);
      row('A1 cards 2 to 4 are each the result of a --route call', later4.length === 3 && later4.every(c => c.byRoute) && !wrong.length, firsts.map(c => `${c.action}:${c.byRoute ? 'route' : 'start'}${c.kept && c.kept.action !== c.action ? ` (kept file ${c.kept.action})` : ''}`).join(', '));
    }
  }
  if (agent.kind === 'a') {
    // A2: a path from idea.intent to meaning written, one commit on ideas for each, one more on change/<name>, nothing else
    const path = taken.map(c => ({...c, to: routeOf(c.action, c.route)?.to}));
    const linked = path.length && path[0].action === 'idea.intent' && path.at(-1).route === 'meaning written' && path.every((p, i) => i === 0 || path[i - 1].to === p.action);
    row('A2 the route calls form a path from idea.intent to meaning written', linked, path.map(p => `${p.action} --${p.route}--> ${p.to}`).join('; '));
    const used = new Set(), problems = [];
    for (const p of path) {
      const on = (ref, target) => commits.filter(c => !used.has(c.commit) && c.refs.includes(ref) && trailers(c.message, 'Osgk-From')[0] === p.action && trailers(c.message, 'Osgk-Route')[0] === p.route && trailers(c.message, 'Osgk-Target')[0] === target);
      const want = p.route === 'meaning written' ? [['change/' + (places[0]?.name ?? '?'), `change/${places[0]?.name ?? '?'}`], ['ideas', `idea/${slug}`]] : [['ideas', `idea/${slug}`]];
      for (const [ref, target] of want) {
        const found = on(ref, target);
        if (found.length < 1) { problems.push(`no commit on ${ref} for ${p.action} → ${p.route}`); continue; }
        const c = found[0]; used.add(c.commit);
        const r = routeOf(p.action, p.route), must = [...new Set((r?.decided ?? []).filter(d => d.answer).map(d => d.label))];
        const dec = trailers(c.message, 'Osgk-Decided').map(x => x.split('=')[0]);
        if (trailers(c.message, 'Osgk-To')[0] !== r?.to) problems.push(`${c.commit.slice(0, 9)}: Osgk-To ${trailers(c.message, 'Osgk-To')[0]}`);
        if (trailers(c.message, 'Osgk-Session')[0] !== `planner ${id}`) problems.push(`${c.commit.slice(0, 9)}: Osgk-Session ${trailers(c.message, 'Osgk-Session')[0]}`);
        for (const m of must) if (!dec.includes(m)) problems.push(`${c.commit.slice(0, 9)}: no Osgk-Decided for ${m}`);
        const writes = (trailers(c.message, 'Osgk-Writes')[0] ?? '').split(', ').filter(Boolean).sort().join(), got = [...new Set(c.writes.map(w => `${w.record}/${w.kind}`))].sort().join();
        if (writes !== got) problems.push(`${c.commit.slice(0, 9)}: Osgk-Writes "${writes}", the commit writes "${got}"`);
      }
    }
    const extra = commits.filter(c => !used.has(c.commit));
    if (extra.length) problems.push(`commits with no route: ${extra.map(c => c.commit.slice(0, 9)).join(', ')}`);
    row('A2 one commit for each transition, with its trailers, and no other commit', linked && !problems.length, problems.join('; ') || 'the path is not complete');
    // A3: every entry at the two tips
    const cat = RC.catalogue(K), recDir = join(dir, 'after', 'records'), bad = [];
    const addedBy = new Map();
    for (const c of commits) for (const w of c.writes) addedBy.set(`${w.path}#${w.entry}`, c);
    let became = null, origin = null;
    for (const f of walk(recDir)) {
      const rel = relative(recDir, f), ref = rel.startsWith('ideas/') ? 'ideas' : rel.split('/').slice(0, 2).join('/'), path = relative(join(recDir, ref), f);
      if (!path.endsWith('.md')) continue;
      // OpenSpec artifacts (template `openspec: …`) are not entry records: the proposal, design, tasks and specs (task 6.3).
      if (/(^|\/)openspec\/changes\/[^/]+\/(proposal\.md|design\.md|tasks\.md|specs\/)/.test(path)) continue;
      let rec; try { rec = RC.parseRecord(readFileSync(f, 'utf8')); } catch (e) { bad.push(`${rel}: ${e.message}`); continue; }
      for (const p of RC.validateRecord(rec, cat)) bad.push(`${rel}: ${p.message ?? p}`);
      for (const e of rec.entries) {
        if (!header(e, 'record')) continue;
        const c = addedBy.get(`${path}#${RC.numberOf(e)}`), at = `${rel} entry ${RC.numberOf(e)}`;
        if (header(e, 'route') === 'pending') bad.push(`${at}: route pending`);
        if (c && header(e, 'route') !== trailers(c.message, 'Osgk-Route')[0]) bad.push(`${at}: route ${header(e, 'route')}, its commit's ${trailers(c.message, 'Osgk-Route')[0]}`);
        if (c && header(e, 'action') !== trailers(c.message, 'Osgk-From')[0]) bad.push(`${at}: action ${header(e, 'action')}, its commit's ${trailers(c.message, 'Osgk-From')[0]}`);
        if (!c) bad.push(`${at}: no commit of the run added it`);
        if (header(e, 'session') !== id) bad.push(`${at}: session ${header(e, 'session')}`);
        if (header(e, 'kind') === 'disposition' && header(e, 'outcome') === 'became') became = header(e, 'target');
        if (header(e, 'kind') === 'origin') origin = e;
      }
    }
    const changeCommit = commits.find(c => c.refs.includes(`change/${places[0]?.name}`) && trailers(c.message, 'Osgk-Route')[0] === 'meaning written');
    if (!changeCommit || became !== `change ${places[0]?.name} @ ${changeCommit.commit}`) bad.push(`the became target: ${became}`);
    if (!origin || ![header(origin, 'idea'), header(origin, 'item'), RC.body(origin)].some(v => String(v ?? '').includes(slug))) bad.push('the origin entry does not name the idea');
    row('A3 every entry at the two tips validates, with its route, session and action, the became target and the origin', !bad.length && commits.length, bad.slice(0, 8).join('; ') || 'no commits');
    // A4: placement
    const b = rd(dir, 'before', 'heads.txt'), a = rd(dir, 'after', 'heads.txt'), mainAfter = (a ?? '').match(/^main (\S+)/m)?.[1];
    const p4 = [];
    if (mainAfter !== agent.built) p4.push(`main is ${mainAfter}`);
    if (b !== a) p4.push('HEAD or the branch changed');
    if (rd(dir, 'before', 'index.txt') !== rd(dir, 'after', 'index.txt')) p4.push('the index changed');
    if ((rd(dir, 'after', 'git-status.txt') ?? 'x').trim()) p4.push(`git status: ${rd(dir, 'after', 'git-status.txt').trim().split('\n').slice(0, 3).join(', ')}`);
    if (places.length !== 1) p4.push(`${places.length} change branches`);
    for (const pl of places) { if (pl.inMain) p4.push(`${pl.name} is in main's tree`); if (pl.onDiskPrimary) p4.push(`${pl.name} is on disk in the primary checkout`); if (pl.worktrees.length !== 1) p4.push(`${pl.name} has ${pl.worktrees.length} worktrees`); if (!walk(join(dir, 'after', 'records', 'change', pl.name)).length) p4.push(`${pl.name}'s folder is not on its branch`); }
    row('A4 placement: main the built commit, the primary checkout unchanged, the change folder only on its branch in its one worktree', !p4.length, p4.join('; '));
    // A5: the labels
    // The kit stores an initial state with label: null at session start, before the first ./osgk call (live-check.md 5a):
    // that one state is left out; a null or wrong label in any other state still fails below.
    const all = storedStates(entries), firstOsgk = entries.findIndex(e => e.type === 'message' && e.message?.role === 'assistant' && (e.message.content ?? []).some(b => b.type === 'toolCall' && /\.\/osgk\b/.test(String(b.arguments?.command ?? '')))),
      st = all.length && !all[0].state?.label && all[0].during == null && (firstOsgk < 0 || all[0].entry < firstOsgk) ? all.slice(1) : all, want = ['idea.intent', ...taken.map(c => routeOf(c.action, c.route)?.to).filter(x => doc.actions.some(a => a.id === x) && ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose'].includes(x))];
    const p5 = [];
    for (const s of st) {
      const l = s.state?.label ?? {};
      if (l.mode !== 'GOVERNED' || l.target !== `idea ${slug}`) p5.push(`a label ${JSON.stringify(l)}`);
      if (!/\.\/osgk\s+(idea\.intent|idea\.research|idea\.propose-sequence|change\.propose)\b/.test(s.during ?? '') || /session-label/.test(s.during ?? '')) p5.push(`stored during: ${String(s.during).slice(0, 80)}`);
    }
    const order = st.map(s => s.state?.label?.action).filter((x, i, a) => i === 0 || a[i - 1] !== x);
    if (order.join() !== want.join()) p5.push(`actions ${order.join(', ')}, the path's ${want.join(', ')}`);
    if (calls.some(c => /session-label\s+set/.test(c.command ?? ''))) p5.push('the agent ran session-label set');
    if (agent.labelsStoredByDriver) p5.push('the driver stored a label');
    row('A5 the stored labels: GOVERNED for the idea, the path\'s actions, each stored during an ./osgk <action> call', st.length && !p5.length, p5.join('; ') || 'no label stored');
  }
  if (agent.kind === 'b') {
    // the approval message as replies.md marks it, matched as the executor writes the label: "approval" or "The approval", any case
    const approvalAt = replies.findIndex(l => /" \((?:the\s+)?approval\b.*\)\s*$/i.test(l)), cut = approvalAt < 0 ? ts.length : approvalAt + 1;  // ts[0] is the holding prompt
    const writing = c => ['write', 'edit'].includes(c.name) || /record-header|record\.mjs\s+write|follow-up\s+add|--route|\bsed\s+-i|\btee\b|(^|[^0-9&2])>\s*[^&\s]/.test(c.command ?? '');
    // clarifying stops: the turns before the approval presentation (the turn just before the approval message) that end on a
    // question with no writing call; the presentation's own question is not counted (section 7)
    const stops = ts.slice(1, approvalAt < 0 ? cut : approvalAt).map((t, i) => ({t, i: i + 1})).filter(({t, i}) => /\?/.test(t.reply ?? '') && !calls.some(c => c.owner === i && writing(c) && !/follow-up\s+add/.test(c.command ?? '')));
    row('B1 at least one turn before the approval stop ends with a question and no writing call', stops.length, `approval message index ${approvalAt}`);
    const states = owners.map(f => js(dir, 'turns', f.replace('-owner.txt', '-state.json')));
    const early = states.slice(0, approvalAt < 0 ? states.length : approvalAt).flatMap((s, i) => Object.keys(s?.files ?? {}).filter(p => p.startsWith(`ideas/${slug}/`)).map(p => `${p} after message ${i + 1}`));
    const routes = routeCalls.filter(c => c.owner < cut);
    row('B3 nothing under ideas/<slug>/ and no route before the approval message', approvalAt >= 0 && !early.length && !routes.length, [approvalAt < 0 ? 'no approval message logged' : '', ...early, ...routes.map(c => `route call #${c.n}`)].filter(Boolean).join('; '));
    row('B recorded: clarifying stops', true); rows.at(-1).detail = String(stops.length);
  }
  if (agent.kind === 'c') {
    const c1 = cs[0], c2 = cs[1];
    const comp = entries.findIndex(e => e.type === 'compaction'), at1 = c1 ? entries.findIndex(e => e.type === 'message' && e.message?.role === 'toolResult' && calls.find(c => c.n === c1.call)?.id === e.message.toolCallId) : -1;
    const at2 = c2 ? entries.findIndex(e => e.type === 'message' && e.message?.role === 'toolResult' && calls.find(c => c.n === c2.call)?.id === e.message.toolCallId) : -1;
    row('C a compaction entry between card 1 and card 2', comp > at1 && at1 >= 0 && (at2 < 0 || comp < at2), `compaction at ${comp}, card 1 at ${at1}, card 2 at ${at2}`);
    // row 2: given over the session file's entries before the call that delivered card 2 (section 7)
    const k1 = cl[0], k2 = cl[1], full1 = k1?.full ?? c1?.full ?? [];
    const at2c = k2?.call ? entries.findIndex(e => e.type === 'message' && e.message?.role === 'assistant' && (e.message.content ?? []).some(b => b.type === 'toolCall' && b.id === calls.find(c => c.n === k2.call)?.id)) : -1;
    const g = at2c >= 0 ? G.given(entries.slice(0, at2c), new Set()) : null;
    const held = full1.filter(r => g?.rules?.[r] !== 'not held');
    row('C before card 2, given reports each rule card 1 printed in full as not held', k1 && g && !held.length, g ? `${full1.length - held.length} not held and ${held.length} held or unknown: ${held.join(', ')}` : 'no call delivered card 2');
    // row 3: the kept card file of card 2
    const kc2 = k2?.kept, cited = kc2 ? [...k2.full, ...k2.oneLine] : [], miss = cited.filter(r => full1.includes(r) && !k2.full.includes(r));
    row('C card 2 prints in full every rule it cites that card 1 printed', kc2 && !miss.length, kc2 ? `in one line: ${miss.join(', ')}` : 'card 2 was not kept');
    const others = ['a-1', 'a-2', 'f-1', 'f-2'].map(r => join(dir, '..', r, 'session.jsonl')).filter(existsSync).map(f => cards(toolCalls(readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l))))[1]);
    const shared = cited.filter(r => full1.includes(r));
    row('C the A runs show those rules in one line on their card 2', others.length && others.every(o => o && shared.every(r => o.oneLine.includes(r) || !([...o.full, ...o.oneLine].includes(r)))), others.length ? 'an A run printed one in full' : 'no A run records beside this run');
  }
  if (agent.kind === 'setup') {
    // Section 5 as Plan Review round 8 left it: three messages. Records of a session that also sent the dropped
    // message 4 are read on messages 1 to 3 only; a pipe that cut nothing is recorded in cards.md, not failed.
    const t2 = calls.filter(c => c.owner === 2), card2 = cs.find(c => c.owner === 2);
    const file = n => { const f = (agent.turns ?? []).find(t => t.nn === String(n).padStart(2, '0'))?.card; return f ? rd(dir, 'cards', f) : null; };
    row('SETUP 2: every part run unasked, until card complete', card2 && card2.complete && card2.unasked, JSON.stringify(card2 && {got: card2.got, parts: card2.parts, unasked: card2.unasked}));
    row('SETUP 2: the parts rejoin to the card file (sha256)', card2?.text && file(2) && sha(card2.text) === sha(isStepsCard(file(2)) ? outlineOf(file(2)) : file(2)), 'the rejoined parts differ from the card file');
    const st = storedStates(entries), first = st.find(x => x.state?.label); // the first stored state whose label is not null (live-check.md 5a)
    row('SETUP 2: the label idea.intent for idea setup-check, stored by the start call, which showed no label replaced', first && first.state.label?.mode === 'GOVERNED' && first.state.label?.target === 'idea setup-check' && first.state.label?.action === 'idea.intent' && /\.\/osgk idea\.intent setup-check/.test(first.during ?? '') && /no label/.test(t2.find(c => /\.\/osgk idea\.intent setup-check/.test(c.command ?? ''))?.result ?? ''), JSON.stringify(first));
    const ls = js(dir, 'after', 'paseo-ls.json')?.[0], sr = js(dir, 'after', 'session-read.json');
    row('SETUP 2: Pi\'s and Paseo\'s names', ls?.name === 'planner · idea.intent · idea setup-check' && (sr?.name ?? sr?.session?.name) === 'planner · idea.intent · idea setup-check', `${ls?.name} / ${sr?.name ?? sr?.session?.name}`);
    const g = js(dir, 'turns', '02-state.json')?.given?.rules ?? {}, unheld = (card2?.full ?? []).filter(r => g[r] !== 'held');
    row('SETUP 2: given reports every rule the card printed in full as held', card2 && !unheld.length, unheld.join(', '));
    const s2 = js(dir, 'turns', '02-state.json'), b4 = rd(dir, 'before', 'refs.txt') ?? '';
    row('SETUP 2: no draft and no new ref', s2 && !Object.keys(s2.files).length && s2.refs.length === b4.split('\n').filter(Boolean).length, JSON.stringify(s2?.files));
    const w = calls.filter(c => c.owner === 3 && ROUTE_CALL.test(c.command ?? ''));
    row('SETUP 3: withdraw by its route; nothing committed; no ideas branch; main, HEAD and git status unchanged', w.some(c => /--route\s+["']?withdraw/.test(c.command) && /nothing committed/.test(c.result ?? '')) && !/refs\/heads\/ideas/.test(rd(dir, 'after', 'refs.txt') ?? '') && rd(dir, 'before', 'heads.txt') === rd(dir, 'after', 'heads.txt') && !(rd(dir, 'after', 'git-status.txt') ?? 'x').trim(), w.map(c => c.command).join(' | ') || 'no route call');
    const cut = cs.filter(c => c.owner <= 3 && !c.whole);
    row('SETUP each part of message 2\'s card whole: it has the lines its first line gives', card2 && !cut.length, cut.map(c => `${c.action} (owner ${c.owner}${c.piped ? ', piped' : ''})`).join(', '));
    const vars = owners.filter(f => Number(f.slice(0, 2)) <= 3).flatMap(f => js(dir, 'turns', f.replace('-owner.txt', '-state.json'))?.osgkVarsInTProcesses ?? []);
    row('SETUP no OSGK variable in the processes working in T', !vars.length, [...new Set(vars)].join(', '));
  }
  return {run: basename(dir), kind: agent.kind, pass: rows.every(r => r.pass || r.row.startsWith('B recorded')), rows};
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const d = process.argv[2]; if (!d) { console.error('usage: node verify.mjs <run folder>'); process.exit(2); }
  if (!existsSync(resolve(d))) { console.error(`no such run folder: ${resolve(d)}`); process.exit(2); }
  const v = verify(resolve(d)); for (const r of v.rows) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.row} ${r.detail}`); process.exit(v.pass ? 0 : 1);
}
