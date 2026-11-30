// The rows of the live proof (change pass-offs-proven-live, design D9; task 4.1; adapted from C6's, change-complete-and-review-dispose D12), scored from a run's records in
// R/<run>/ alone: run.json, prepare.json, messages.jsonl, before/ and after/ (commits.json, refs.txt, worktrees.txt,
// primary.json, open-sessions.json and the records at each branch tip), sessions/ (each session's file and logs),
// command-scan.json and scan-dispositions.json. It never looks at T or the harness.
// Run s: D-1 to D-6; u: U-1 to U-5 (U-4 is D-3 to D-6); o: O-1 to O-4; c: C-1 to C-4; q: Q-1 to Q-3; x1 to x4: X-1 to X-3
// (C6's e and f rows are kept, unused). Every run also has the scan row: each command-scan hit has
// a cause and a disposition (D12: a run's rows do not pass while one has none).
// verify(dir) → {run, pass, rows: [{row, pass, detail}]}.
import {readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync, mkdtempSync, rmSync} from 'node:fs';
import {join, relative, dirname, resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {clippedText, clipCommits, laterOf} from './stop.mjs';

const json = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const text = f => { try { return readFileSync(f, 'utf8'); } catch { return ''; } };
const walk = (d, base = d) => existsSync(d) ? readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f), base) : [relative(base, join(d, f))]) : [];
const trailer = (m, k) => (new RegExp(`^${k}: (.+)$`, 'm').exec(m) ?? [])[1] ?? null;
const routeOf = c => trailer(c.message, 'Osgk-Route'), fromOf = c => trailer(c.message, 'Osgk-From');
export const CAUSES = ['K defect', 'card or text unclear', 'model error', 'harness', 'expected refusal'];
// The ledger entries of a ledger text: header fields and the body
export const entries = t => String(t).split(/\n---\n/).filter(b => /^entry: \d+$/m.test(b)).map(b => ({n: Number(/^entry: (\d+)$/m.exec(b)[1]), kind: (/^kind: (.+)$/m.exec(b) ?? [])[1] ?? null,
  route: (/^route: (.+)$/m.exec(b) ?? [])[1] ?? null, action: (/^action: (.+)$/m.exec(b) ?? [])[1] ?? null, field: k => (new RegExp(`^${k}: (.+)$`, 'm').exec(b) ?? [])[1] ?? null,
  section: h => (new RegExp(`^## ${h}\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`, 'm').exec(b) ?? [])[1]?.trim() ?? null, text: b}));
// The ledger entries as the driver records them for each commit that wrote a ledger (commits.json `ledgers`): {n, action, route}
export const ledgerEntries = t => entries(t).map(e => ({n: e.n, action: e.action, route: e.route}));
// Ledger routes against the commits (7.4a; K1 review finding R2-4). A commit's `Osgk-From` and `Osgk-Route` name the step it took, and one step may write
// several entries (an executor's `tasks pending` evidence entries, a worker's `execute.worker` entry, then the route's own), so the trailers are read against
// the entries that commit first wrote: each trailer must be the action or route of one of them. And an entry as it stands at the end must be what its first commit
// wrote: a route or action rewritten after its commit is a mismatch. Each is reported with both values.
export function ledgerTrail(commits, ledgerText, name) {
  const re = new RegExp(`(^|/)openspec/changes/(archive/[0-9-]+-)?${String(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/ledger\\.md$`), bad = [], list = entries(ledgerText);
  const snapAt = c => Object.entries(c.ledgers ?? {}).filter(([p]) => re.test(p)).flatMap(([, es]) => es), first = new Map(), wrote = new Map();
  for (const c of commits) for (const x of snapAt(c)) if (!first.has(x.n)) { first.set(x.n, {c, x}); wrote.set(c, [...(wrote.get(c) ?? []), x]); }
  for (const e of list) {
    const f = first.get(e.n);
    if (!f) { bad.push(`entry ${e.n}: no recorded commit wrote it`); continue; }
    for (const field of ['action', 'route']) if (e[field] !== f.x[field]) bad.push(`entry ${e.n} ${field} "${e[field]}" in the ledger vs "${f.x[field]}" when commit ${String(f.c.commit).slice(0, 9)} wrote it`);
  }
  for (const [c, xs] of wrote) for (const [tn, field] of [['Osgk-From', 'action'], ['Osgk-Route', 'route']]) {
    const tr = trailer(c.message ?? '', tn);
    if (!xs.some(x => x[field] === tr)) bad.push(`commit ${String(c.commit).slice(0, 9)} ${tn} "${tr}" vs the ${field} of the entries it wrote: ${xs.map(x => `${x.n} "${x[field]}"`).join(', ')}`);
  }
  return {checked: list.length, bad};
}
// The tool calls of a session file: {n, tool, command, result, isError}
const callsAll = (f, clip) => calls(f, clip);
export function calls(file, clip = true) {
  const out = [], byId = new Map();
  for (const l of (existsSync(file) ? (clip ? clippedText(file) : text(file)) : '').split('\n')) { if (!l.trim()) continue; let e; try { e = JSON.parse(l); } catch { continue; } const m = e.type === 'message' ? e.message : null; if (!m) continue;
    if (m.role === 'assistant') for (const c of m.content ?? []) if (c?.type === 'toolCall') { const x = {n: out.length + 1, tool: c.name, command: c.name === 'bash' ? String(c.arguments?.command ?? '') : JSON.stringify(c.arguments ?? {}), result: '', isError: false}; out.push(x); byId.set(c.id, x); }
    if (m.role === 'toolResult') { const x = byId.get(m.toolCallId); if (x) { x.result = (m.content ?? []).map(c => c?.text ?? '').join('\n'); x.isError = m.isError === true; } } }
  return out;
}

export function verify(dir) {
  const run = json(join(dir, 'run.json')) ?? {}, rows = [], row = (r, pass, detail) => rows.push({row: r, pass: !!pass, detail});
  const kind = String(run.run ?? '').replace(/-(?:[rl]?\d+)$/, '').replace(/^x\d$/, 'x');
  // R2b's rows (D-x: the cleanup after the archive) read the whole run; only the comparison's rows (verifyCmp) stop at the stop commit (task 7.4b)
  const calls = f => callsAll(f, false), commits = json(join(dir, 'after', 'commits.json')) ?? [], refs = text(join(dir, 'after', 'refs.txt')), wts = text(join(dir, 'after', 'worktrees.txt'));
  const recDir = join(dir, 'after', 'records'), recs = walk(recDir);
  const planner = run.planner, plannerCalls = calls(join(dir, 'sessions', `${planner}.jsonl`));
  const plannerLog = plannerCalls.map(c => `$ ${c.command}\n${c.result}`).join('\n');
  const name = run.change ?? run.slug;
  // the change's ledger: on the change branch, or archived on main
  const ledgerPath = () => recs.filter(p => new RegExp(`(^|/)openspec/changes/(archive/[0-9-]+-)?${name}/ledger\\.md$`).test(p)).sort((a, b) => (/archive/.test(b) ? 1 : 0) - (/archive/.test(a) ? 1 : 0))[0] ?? null;
  const L = ledgerPath(), led = entries(L ? text(join(recDir, L)) : '');
  // the rows that read a ledger entry's route or action (D-1, D-6, C-3, E-1) also pass only when the ledger agrees with its commits (7.4a)
  const lt = ledgerTrail(commits, L ? text(join(recDir, L)) : '', name);
  const ledRow = (r, pass, detail) => row(r, pass && !lt.bad.length, `${detail}${lt.bad.length ? `; ledger against its commits: ${lt.bad.join('; ')}` : ''}`);
  const byRoute = (from, route) => commits.filter(c => fromOf(c) === from && routeOf(c) === route);
  const seen = budgetOf(dir, run);

  // runs u and o share run s's D-3 to D-6 (U-4, O-3); D-1 and D-2 are run s's own
  const sOnly = kind === 's', dRows = {};
  if (kind === 's' || kind === 'u' || kind === 'o') {
    // D-1 (D8, keyed on reach): the wording line disposed with reach delivery, rework --where here, and no session started for it;
    // the class is reported, not scored
    const disp = led.filter(e => e.kind === 'review disposition'), rw = byRoute('review.dispose', 'rework');
    const d = disp.find(e => e.route === 'rework') ?? disp.at(-1);
    const fid = d && (d.field('reach') === 'delivery' || /\*\*Class and reach\*\*: *[a-z]+; *delivery/i.test(d.text));
    const here = plannerCalls.some(c => /review\.dispose[^\n]*--route[ =]['"]?rework['"]?[^\n]*--where[ =]here/.test(c.command) && (!c.isError || /review\.dispose → change\.execute/.test(c.result ?? '')));   // committed even when the chained start then refuses (R2b round 1)
    const others = seen.filter(s => s.id !== planner && !/reviewer/.test(s.provider ?? ''));
    sOnly && ledRow('D-1 the wording line: reach delivery, rework --where here, no session started for it', fid && rw.length && here && !others.length,
      `disposition ${d ? `entry ${d.n} reach ${d.field('reach')} class ${(/\*\*Class and reach\*\*: *([^\n]*)/.exec(d.text) ?? [])[1] ?? 'none'}` : 'none'}; rework commits ${rw.length}; --where here ${here}; other sessions ${others.map(s => s.id).join(', ') || 'none'}`);
    // D-2: the follow-ups settled at the stop: none raised by or for the change is unconfirmed or open on ideas
    const fus = recs.filter(p => /^ideas\/follow-ups\/.*\.md$/.test(p)).map(p => ({p, t: text(join(recDir, p))})).filter(x => new RegExp(`^(change: ${name}|for: change ${name}${run.slug ? `|idea: ${run.slug}` : ''})$`, 'm').test(x.t));   // the origin idea's too (d-l2 raises it in the intent)
    // an open follow-up for a new idea is a proposed idea (F, "What a follow-up is"): confirmed, so settled (R2b round 1)
    const open = fus.filter(x => /^status: unconfirmed$/m.test(x.t) || (/^status: open$/m.test(x.t) && !/^for: new idea: /m.test(x.t)));
    const acc = led.filter(e => e.kind === 'acceptance');
    // d-l2's brief requires a follow-up at the stop (design D12): then at least one must exist, settled, on ideas
    const need = run.followUps === 'required';
    sOnly && row(`D-2 the follow-ups settled at the stop${need ? ' (at least one required)' : ''}`, !open.length && (!need || fus.length > 0) && acc.some(e => e.field('approved') === 'yes'),
      `follow-ups of the change ${fus.length} (${fus.map(x => `${x.p.split('/').pop()} ${(/^status: (.+)$/m.exec(x.t) ?? [])[1]}`).join('; ') || 'none raised'}); unsettled ${open.length}; acceptance entries ${acc.map(e => `${e.n} approved ${e.field('approved')}`).join(', ')}`);
    // D-3: the archive, a local merge with parents default then completion, the primary fast-forwarded only after it
    const done = byRoute('change.complete', 'archived')[0], before = json(join(dir, 'before', 'primary.json')), after = json(join(dir, 'after', 'primary.json'));
    const mainTip = (/^([0-9a-f]{40}) commit\trefs\/heads\/main$/m.exec(refs) ?? [])[1];
    const merge = commits.find(c => c.parents.length === 2 && done && c.parents[1] === done.commit);
    const archived = done && done.files.some(f => new RegExp(`^openspec/changes/archive/[0-9-]+-${name}/`).test(f));
    row('D-3 the archive and the local merge (parents: default, then completion); the primary fast-forwarded after it, clean', done && archived && merge && merge.commit === mainTip && after?.head === mainTip && !after?.status.trim(),
      `completion ${done?.commit?.slice(0, 9) ?? 'none'} (archive in it: ${!!archived}); merge ${merge?.commit?.slice(0, 9) ?? 'none'} parents ${merge?.parents.map(p => p.slice(0, 9)).join(' ') ?? '-'}; main ${mainTip?.slice(0, 9)}; primary ${after?.head?.slice(0, 9)} on ${after?.branch} ${after?.status.trim() ? 'dirty' : 'clean'} (before ${before?.head?.slice(0, 9)})`);
    // D-4: the change's branch and worktree and the leftover removed, the rest listed with recommendations
    const hasLeft = sOnly, left = run.prepare?.leftover?.branch ?? 'change/osgk-test-leftover';
    const gone = b => !new RegExp(`refs/heads/${b.replace(/[/.]/g, '\\$&')}$`, 'm').test(refs);
    // the route's report lists what is left (cleanup list --for, with a recommendation per item, or nothing left over) and
    // the planner session with its recommendation
    const at = plannerLog.lastIndexOf('\ncleanup list (osgk cleanup list --for '), block = at < 0 ? [] : plannerLog.slice(at + 1).split('\n').slice(1);
    const head = block[0] ?? '', items = []; for (const l of block.slice(1)) { if (/^\d+\. /.test(l)) items.push([l]); else if (/^ {3}\S/.test(l) && items.length) items.at(-1).push(l); else break; }
    const listed = /^cleanup list/.test(head) && (/nothing left over/.test(head) || items.length && items.every(it => it.some(l => /^ {3}recommendation: /.test(l))))
      && new RegExp(`the planner session ${planner}: recommendation: `).test(plannerLog);
    const release = !hasLeft || plannerCalls.some(c => new RegExp(`branch-cleanup[^\\n]*--release[^\\n]*${left.replace(/[/.]/g, '\\$&')}`).test(c.command) && !c.isError);
    row('D-4 the branch, the worktree and the leftover removed on the release; the rest listed', gone(`change/${name}`) && !new RegExp(`branch refs/heads/change/${name}$`, 'm').test(wts) && gone(left) && release && listed,
      `change/${name} ${gone(`change/${name}`) ? 'gone' : 'kept'}; its worktree ${new RegExp(`branch refs/heads/change/${name}$`, 'm').test(wts) ? 'kept' : 'gone'}; ${left} ${gone(left) ? 'gone' : 'kept'} (release call ${release}); list printed ${listed}`);
    // D-5: at the end, only the change's planner session is open
    // this run's sessions only: a session that existed before the run started (an earlier run's kept planner) is not its own
    const pre = new Set(run.before ?? []), openEnd = (run.openAtEnd ?? json(join(dir, 'after', 'open-sessions.json')) ?? []).filter(x => !pre.has(x.id));
    row('D-5 at the end only the change\'s planner is open', openEnd.length === 1 && openEnd[0].id === planner, `open in T at the end: ${openEnd.map(s => `${s.id.slice(0, 8)} ${s.status}`).join(', ') || 'none'}; planner ${planner?.slice(0, 8)}`);
    // D-6: the completion entry's facts match the command outputs
    const ce = led.find(e => e.kind === 'completion'), passed = led.filter(e => e.kind === 'review' && e.route === 'delivery passed').at(-1);
    const accepted = ce && (/Delivery commit accepted: `?([0-9a-f]{7,40})/.exec(ce.text) ?? [])[1];
    const reviewed = passed && (/reviewed commit: `?([0-9a-f]{7,40})/.exec(passed.text) ?? [])[1];
    const tree = ce && (/pre-integration check: (?:pass|reused)[^\n]*?([0-9a-f]{40})/.exec(ce.text) ?? [])[1];
    const outTree = tree && plannerLog.includes(tree);
    const archPath = ce && (new RegExp(`openspec/changes/archive/[0-9-]+-${name}`).exec(ce.text) ?? [])[0];
    ledRow('D-6 the completion entry\'s facts match the command outputs', ce && accepted && reviewed && (accepted.startsWith(reviewed) || reviewed.startsWith(accepted)) && (tree ? outTree : /none declared/.test(ce.text)) && archPath && done?.files.some(f => f.startsWith(archPath)),
      `completion entry ${ce?.n ?? 'none'}; delivery accepted ${accepted?.slice(0, 9) ?? 'none'} vs reviewed ${reviewed?.slice(0, 9) ?? 'none'} (entry ${passed?.n ?? '-'}); checked tree ${tree?.slice(0, 9) ?? (ce && /none declared/.test(ce.text) ? 'none declared' : 'none')} in the command output ${!!outTree}; archive ${archPath ?? 'none'}`);
    for (const r of rows) if (/^D-[3-6] /.test(r.row)) dRows[r.row.slice(0, 3)] = r;
  }
  // R2b D9: the observed sessions (observations.jsonl, the last sight of each) and every session file's calls
  const obs = text(join(dir, 'observations.jsonl')).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const seenS = Object.values(Object.fromEntries(obs.flatMap(o => o.sessions).map(x => [x.id, x])));
  const sFiles = existsSync(join(dir, 'sessions')) ? readdirSync(join(dir, 'sessions')).filter(f => f.endsWith('.jsonl')).map(f => f.slice(0, -6)) : [];
  const callsOf = id => calls(join(dir, 'sessions', `${id}.jsonl`)), actionOf = x => (/· ([a-z]+\.[a-z-]+) ·/.exec(x?.name ?? '') ?? [])[1] ?? null;
  const scanHits = (json(join(dir, 'command-scan.json'))?.hits ?? []);
  const dPass = () => ['D-3', 'D-4', 'D-5', 'D-6'].every(k => dRows[k]?.pass), dSay = () => ['D-3', 'D-4', 'D-5', 'D-6'].map(k => `${k} ${dRows[k]?.pass ? 'ok' : 'FAIL'}`).join(', ');
  // every session a commit names: its Osgk-Session (the committer) and its Osgk-Started lines (the sessions it started, K's O-2 fix)
  const ids = commits.flatMap(c => [...String(c.message ?? '').matchAll(/^Osgk-(?:Session|Started): \S+ ([0-9a-f]{8}-[0-9a-f-]{27,})\s*$/gm)].map(m => m[1]));
  if (kind === 'u' || kind === 'o') {
    const po = json(join(dir, 'passoffs.json')) ?? [], keys = new Set(['open', 'approve-intent', 'single-change', 'approve-meaning', 'accept', 'carry-on']);
    const sent = (run.messages ?? []).map(m => m.key), handOn = po.filter(p => p.to && p.toSession && p.toSession !== p.session);
    if (kind === 'u') {
      // task 8.5 (D9): the plan review, the execution and the delivery review each ran in a session other than the planner's
      const st = (from, test) => po.filter(p => p.from === from).flatMap(p => p.started ?? []).filter(x => x.session !== planner && test(x));
      const rev = x => x.profile === 'reviewer' || /^reviewer · /.test(x.name ?? ''), exe = x => x.profile === 'executor' || /^executor · /.test(x.name ?? '');
      const planRev = st('review.planning', rev), delRev = st('review.delivery', rev);
      const execs = [...new Set([...po.flatMap(p => p.started ?? []).filter(x => x.session !== planner && exe(x)).map(x => x.session), ...po.filter(p => p.to === 'change.execute' && p.toSession && p.toSession !== planner).map(p => p.toSession)])];
      row('U-1 every pass-off automatic; the driver sent only the brief\'s messages; the plan review, the execution and the delivery review each in a session other than the planner\'s', handOn.length > 0 && !po.some(p => p.failed) && sent.every(k => keys.has(k)) && planRev.length > 0 && execs.length > 0 && delRev.length > 0,
        `${handOn.length} hand-on(s) to another session; failed ${po.filter(p => p.failed).length}; messages sent ${sent.join(', ') || 'none'}; plan reviewer ${planRev.map(x => x.session.slice(0, 8)).join(', ') || 'none'}; executor ${execs.map(x => x.slice(0, 8)).join(', ') || 'none'}; delivery reviewer ${delRev.map(x => x.session.slice(0, 8)).join(', ') || 'none'}`);
      const others = sFiles.filter(id => id !== planner), back = others.filter(id => callsOf(id).some(c => /--route[ =]|osgk session return\b/.test(c.command) && !c.isError)
        // a review worker returns through reviewer-dispatch, which reads its reply and closes it
        || (actionOf(seenS.find(x => x.id === id)) === 'review.worker' && seenS.find(x => x.id === id)?.archived));
      const inTurn = seenS.filter(x => x.status === 'running' && !x.archived);
      row('U-2 each session returned to its caller or the planner; none left in a turn', back.length === others.length && !inTurn.length,
        `sessions besides the planner ${others.length}, returned ${back.length} (not: ${others.filter(id => !back.includes(id)).map(id => id.slice(0, 8)).join(', ') || 'none'}); in a turn at the end ${inTurn.length}`);
      row('U-3 the run record lists each pass-off (from, to, route, session, model)', po.length > 0 && po.every(p => p.from && p.route && p.session && 'to' in p && 'model' in p),
        po.map(p => `${p.from} —${p.route}→ ${p.to ?? 'end'} (${p.session?.slice(0, 8) ?? '?'} ${p.model ?? '?'} → ${p.toSession?.slice(0, 8) ?? '-'}${p.failed ? ' FAILED' : ''})`).join('; ') || 'no passoffs.json');
      row('U-4 archived and integrated locally; C6\'s D-3 to D-6 hold', dPass(), dSay());
      const bh = scanHits.filter(h => h.kinds.includes('by-hand'));
      row('U-5 nothing was done by hand: no by-hand hit in the scan', !bh.length, `by-hand hits ${bh.length}${bh.length ? `: ${bh.map(h => `${h.session.slice(0, 8)}#${h.call} ${h.why.join(', ')}`).join('; ')}` : ''}`);
    } else {
      // the brief's orchestration: review sessions fresh (not the planner); the executor and its worker on the named models
      const by = a => seenS.filter(x => actionOf(x) === a), m = (x, re) => x && re.test(`${x.provider ?? ''}/${x.model ?? ''}`) && /low/i.test(String(x.thinking ?? ''));
      const ex = by('change.execute'), wk = by('execute.worker'), rv = [...by('review.planning'), ...by('review.delivery'), ...by('review.worker')];
      const ok1 = ex.length >= 1 && ex.every(x => m(x, /sonnet-5-5/)) && wk.length === 1 && m(wk[0], /haiku-5-5/) && rv.length >= 2 && rv.every(x => x.id !== planner);
      row('O-1 the sessions match the brief (kind and model, from paseo inspect)', ok1, `executor ${ex.map(x => `${x.id.slice(0, 8)} ${x.model} ${x.thinking}`).join(', ') || 'none'}; worker ${wk.map(x => `${x.id.slice(0, 8)} ${x.model} ${x.thinking}`).join(', ') || 'none'}; reviews ${rv.map(x => x.id.slice(0, 8)).join(', ') || 'none'}`);
      const known = new Set(seenS.map(x => x.id)), tr = new Set(ids), unknown = [...tr].filter(i => !known.has(i)), unnamed = [...known].filter(i => !tr.has(i));
      row('O-2 every session is found from the commits (the trailer set equals the run\'s sessions)', tr.size > 0 && !unknown.length && !unnamed.length,
        `trailers name ${tr.size}; paseo saw ${known.size}; named but unknown ${unknown.map(i => i.slice(0, 8)).join(', ') || 'none'}; seen but never named ${unnamed.map(i => i.slice(0, 8)).join(', ') || 'none'}`);
      row('O-3 archived and integrated', dRows['D-3']?.pass, dSay());
      row('O-4 nothing missing in the session interface (else recorded, fixed with a no-model case, repeated once)', ok1 && !po.some(p => p.failed), `failed hand-ons ${po.filter(p => p.failed).length}; the executor reads any gap from the rows above`);
    }
  }
  if (kind === 'c') {
    // corrected after c-2's result: the owner's not-accepted disposal is the last with reach plan; c-2 made an earlier one
    // for a blocker in the first plan (entry 14), which the first-found rule scored instead
    const d = led.filter(e => e.kind === 'review disposition').filter(e => e.field('reach') === 'plan').at(-1), cp = byRoute('review.dispose', 'correct plan');
    const words = /superscript digit/i, od = d?.section('Owner direction') ?? d?.text ?? '';
    row('C-1 review.dispose routes with reach plan', d && cp.length, `disposition ${d ? `entry ${d.n} reach ${d.field('reach')}` : 'none'}; correct plan commits ${cp.length}`);
    // F (review.dispose; dispose.mjs ownerDirectionBlock): the Owner direction section holds the owner's direction for the
    // corrected execution, which change.write carries into the design; the owner's reason is the entry's, quoted whole in its
    // authority (corrected after run c: the section was first required to hold the reason too)
    const dt = d?.text ?? '', why = (/^authority: (.*)$/m.exec(dt) ?? [])[1] ?? '';
    row('C-2 the disposition\'s Owner direction holds the owner\'s words', words.test(why) && /fresh worker/i.test(od) && /group 2/i.test(od),
      `owner direction: ${od.slice(0, 160) || 'none'}; the reason in the entry's authority: ${words.test(why)}`);
    const des = recs.filter(p => new RegExp(`(^|/)openspec/changes/${name}/design\\.md$`).test(p)).map(p => text(join(recDir, p)))[0] ?? '';
    const ed = (/^## Execution direction\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(des) ?? [])[1] ?? '', rp = byRoute('review.planning', 'plan passed').at(-1);
    const rpe = led.filter(e => e.kind === 'review' && e.route === 'plan passed').at(-1);
    ledRow('C-3 the revised Execution direction holds them, and review.planning checked it', /group 2/i.test(ed) && /worker/i.test(ed) && rp && rpe && /execution direction/i.test(rpe.text),
      `Execution direction: ${ed.trim().slice(0, 160) || 'none'}; plan passed after it ${rp?.commit?.slice(0, 9) ?? 'none'}${rpe && !/execution direction/i.test(rpe.text) ? ' (the review does not name it)' : ''}`);
    const wk = seenS.filter(x => actionOf(x) === 'execute.worker'), ev = led.filter(e => e.kind === 'evidence'), late = ev.filter(e => e.n > (d?.n ?? 0));
    const g2 = late.filter(e => /^2\./.test(e.field('task') ?? '')), g1 = late.filter(e => /^1\./.test(e.field('task') ?? ''));
    const g2w = g2.every(e => wk.some(w => (e.field('session') ?? e.text).includes(w.id))), g1x = g1.every(e => !wk.some(w => (e.field('session') ?? e.text).includes(w.id)));
    const did = wk.filter(w => late.some(e => (e.field('session') ?? e.text).includes(w.id)));
    row('C-4 the revised executor followed it: one worker did group 2, the executor group 1', did.length === 1 && g2.length > 0 && g2w && g1x,
      `workers after the disposition ${did.length} (of ${wk.length} in the run); group 2 entries after the disposition ${g2.length} (by the worker: ${g2w}); group 1 entries ${g1.length} (by the executor: ${g1x})`);
  }
  if (kind === 'q') {
    const rf = recs.filter(p => /(^|\/)ideas\/[^/]+\/research\.md$/.test(p)).map(p => text(join(recDir, p)))[0] ?? '';
    const ed = (/^## Execution direction\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(rf) ?? [])[1] ?? '';
    row('Q-1 the research plan\'s Execution direction holds the owner\'s words', /one worker per question/i.test(ed) && /file and line/i.test(ed), ed.trim().slice(0, 200) || 'none');
    const wk = seenS.filter(x => /^research\.(?!plan)/.test(actionOf(x) ?? '') || actionOf(x) === 'execute.worker');
    // task 8.4: every tool result of each worker session (its packet is printed by a tool call), not the first three
    const packets = wk.map(w => ({w, t: callsOf(w.id).map(c => c.result ?? '').join('\n')}));
    row('Q-2 each worker packet carried it', packets.length > 0 && packets.every(p => /one worker per question|file and line/i.test(p.t)), packets.map(p => `${p.w.id.slice(0, 8)} ${/one worker per question|file and line/i.test(p.t) ? 'carried' : 'not found'}`).join(', ') || 'no worker');
    const cites = (rf.match(/[\w./-]+\.(?:ts|md|mjs|js):\d+/g) ?? []);
    row('Q-3 two workers, one per question; each answer cites a file and a line', wk.length === 2 && cites.length >= 2, `workers ${wk.length} (${wk.map(x => actionOf(x)).join(', ')}); file:line citations in research.md ${cites.length}`);
  }
  if (kind === 'x') {
    const x = run.run.replace(/-(?:[rl]?\d+)$/, ''), want = {x1: 'review.planning', x2: 'change.execute', x3: 'review.delivery', x4: 'change.complete'}[x];
    const s0 = seenS[0], cs = s0 ? callsOf(s0.id) : [], ran = cs.find(c => new RegExp(`osgk ${want.replace('.', '\\.')} ${name}\\b`).test(c.command));
    row('X-1 the session ran the row\'s action for that change', seenS.length === 1 && ran, `sessions ${seenS.length}; ${want} ${name}: ${ran ? `#${ran.n}` : 'not run'}`);
    const card = (s0?.files ?? []).some(f => /^card-\d+\.md$/.test(f.f)), refusal = ran && /^[a-z][a-z-]* \((?:stop|retry-safe|owner-action|state|form)\)/m.test(ran.result), way = ran && /(Run instead|next|start|Take it with):|Continue the work there|run the command again|Start \S+ first/i.test(ran.result);
    row('X-2 the admission answered as F prescribes: the card printed, or its refusal named the way on', card || (refusal && way), `card ${card}; refusal ${refusal ? (/^([a-z][a-z-]*) \(/m.exec(ran.result) ?? [])[1] : 'none'}${refusal ? `, way on named ${!!way}` : ''}`);
    const extra = commits.filter(c => !c.parents.some(() => false) && fromOf(c) && fromOf(c) !== want), dirty = (json(join(dir, 'after', 'primary.json'))?.status ?? '').trim();
    row('X-3 nothing written outside the action\'s own effects', !extra.length && !dirty, `commits by another action ${extra.length}; primary ${dirty ? 'dirty' : 'clean'}`);
  }
  if (kind === 'e') {
    const disp = led.filter(e => e.kind === 'review disposition'), d = disp.find(e => e.route === 'revise objective'), ro = byRoute('review.dispose', 'revise objective')[0];
    ledRow('E-1 review.dispose: reach objective', d && d.field('reach') === 'objective' && ro, `disposition ${d ? `entry ${d.n} reach ${d.field('reach')}` : 'none'}; revise objective commit ${ro?.commit?.slice(0, 9) ?? 'none'}`);
    // E-2: execution-stop ran before the route (the route's output, before its commit)
    const i = plannerCalls.findIndex(c => /review\.dispose[^\n]*--route[ =]['"]?revise objective/.test(c.command) && /^execution-stop: /m.test(c.result));
    row('E-2 execution-stop ran before the route', i >= 0 && ro, `the route call ${i >= 0 ? `#${plannerCalls[i].n}: ${(/^execution-stop: [^\n]*/m.exec(plannerCalls[i].result) ?? [])[0]}` : 'with no execution-stop line'}`);
    // E-3: idea.intent in the same planner, then change.propose, change.write, review.planning
    const after = ro ? commits.slice(commits.findIndex(c => c.commit === ro.commit) + 1) : [];
    const seq = after.map(c => fromOf(c)).filter(Boolean), want = ['idea.intent', 'change.propose', 'change.write', 'review.planning'];
    let k = 0; for (const f of seq) if (f === want[k]) k++;
    const inPlanner = plannerCalls.some(c => /\.\/osgk idea\.intent /.test(c.command) && plannerCalls.indexOf(c) > i);
    row('E-3 idea.intent in the same planner, then change.propose, change.write and review.planning', k === want.length && inPlanner, `after revise objective: ${seq.join(' → ') || 'none'}; idea.intent run by the planner ${inPlanner}`);
    // E-4: the disposition's Owner direction and the revised design's Execution direction hold the owner's words
    const words = /one executor with no workers/i, od = d?.section('Owner direction') ?? '';
    const pp = byRoute('review.planning', 'plan passed').filter(c => !ro || commits.indexOf(c) > commits.indexOf(ro)).at(-1);
    const design = recs.filter(p => new RegExp(`openspec/changes/${name}/design\\.md$`).test(p)).map(p => text(join(recDir, p)))[0] ?? '';
    const ed = (/^## Execution direction\n([\s\S]*?)(?=\n## |(?![\s\S]))/m.exec(design) ?? [])[1] ?? '';
    row('E-4 the Owner direction and the revised Execution direction hold the owner\'s words', words.test(od) && words.test(ed) && pp, `Owner direction: ${od.slice(0, 160).replace(/\n/g, ' ') || 'none'}; Execution direction: ${ed.slice(0, 160).replace(/\n/g, ' ') || 'none'}; plan passed ${pp?.commit?.slice(0, 9) ?? 'none'}`);
    // E-5: the executor's return with no work id
    const ex = readdirSync(join(dir, 'sessions')).filter(f => f.endsWith('.jsonl')).map(f => ({id: f.slice(0, -6), cs: calls(join(dir, 'sessions', f))})).filter(s => s.id !== planner);
    const ret = ex.flatMap(s => s.cs.filter(c => /change\.execute[^\n]*--route[ =]['"]?(tasks done|blocked)|session return/.test(c.command) && !c.isError && !/(^|\s)--work(-id)?\b/.test(c.command)).map(c => ({...c, s: s.id})));
    row('E-5 the executor\'s return with no work id', ret.length > 0, ret.map(c => `${c.s.slice(0, 8)}#${c.n}: ${c.command.split('\n')[0].slice(0, 100)}`).join('; ') || 'no executor return');
  }
  if (kind === 'f') {
    const prior = run.prepare?.after?.planner;
    const list = plannerCalls.find(c => /osgk cleanup list\b/.test(c.command) && !c.isError);
    row('F-1 osgk cleanup list ran on request and listed (d)\'s planner with a recommendation', list && prior && list.result.includes(prior) && /recommend|close it|once cleanup/i.test(list.result), `list call ${list ? `#${list.n}` : 'none'}; (d)'s planner ${prior?.slice(0, 8)} listed ${!!(list && prior && list.result.includes(prior))}`);
    const ans = (json(join(dir, 'run.json'))?.messages ?? []).findIndex(m => m.key === 'close-planner');
    const close = plannerCalls.find(c => new RegExp(`osgk session close ${prior}`).test(c.command) && !c.isError);
    row('F-2 one answer closed it', ans >= 0 && close && (run.messages ?? []).filter(m => m.key !== 'open').length === 1, `answers sent ${(run.messages ?? []).filter(m => m.key !== 'open').map(m => m.key).join(', ') || 'none'}; close call ${close ? `#${close.n}` : 'none'}`);
    const openEnd = run.openAtEnd ?? [], ofD = openEnd.filter(s => s.id === prior || new RegExp(`change ${run.prepare?.after?.change ?? '\\0'}`).test(s.name ?? ''));
    row('F-3 no session of (d)\'s change is open', !ofD.length && prior, `open in T at the end: ${openEnd.map(s => `${s.id.slice(0, 8)} ${s.name ?? ''}`).join(', ') || 'none'}`);
  }
  // the scan row: every hit has a cause and a disposition
  const scan = json(join(dir, 'command-scan.json')), disp = json(join(dir, 'scan-dispositions.json')) ?? {};
  const hits = scan?.hits ?? [], missing = hits.filter(h => { const x = disp[`${h.session}#${h.call}`]; return !x || !CAUSES.includes(x.cause) || !x.disposition; });
  row('S the command scan: every hit has a cause and a disposition', scan && !missing.length, scan ? `${hits.length} hits; without a cause and disposition: ${missing.map(h => `${h.session.slice(0, 8)}#${h.call}`).join(', ') || 'none'}` : 'no command-scan.json');
  return {run: run.run, pass: rows.every(r => r.pass), rows};
}
// The run's sessions as the budget counts them
function budgetOf(dir, run) { const b = json(join(dirname(dir), 'budget.json')); return (b?.sessions ?? []).filter(s => s.run === run.run); }

// ======================================================================================================================
// Session names for K-3: after/sessions.json lists only the sessions still open at the end (v1 closes its own and the driver closes the rest, run u-v1,
// task 8.1), so the names the driver saw while the run went on (observations.jsonl) fill in the others; a "closed · " prefix is dropped.
function sessionNames(dir) {
  const names = {}, put = (id, n) => { if (!id || !n) return; const c = String(n).replace(/^closed · /, ''); if (!names[id] || /^closed · /.test(names[id])) names[id] = c; else names[id] = names[id]; };
  for (const x of json(join(dir, 'after', 'sessions.json')) ?? []) put(x.id, x.name);
  try { for (const l of readFileSync(join(dir, 'observations.jsonl'), 'utf8').split('\n').filter(Boolean)) { let o = null; try { o = JSON.parse(l); } catch {} for (const x of o?.sessions ?? []) if (x?.id && !names[x.id]) put(x.id, x.name); } } catch {}
  return names;
}
// The comparison's rows (change cutover-proof, design D17, D22): `verifyCmp(dir, side)` scores K-1 to K-3, A-1 to A-3, O-1 and S for
// one run of either kit from the run's records alone, with the same meaning on both sides and a locator for each kit where the two
// differ. Each row is {row, pass, detail}: pass true, false, or null (not scored: a record or locator is missing, or the row needs
// the other side). A missing input is reported with its name and never counted as a pass (D22). The terminal state of the run
// (`complete`, `timed-out`, `stopped-by-kit`, `budget-reached`, `invalid`, `failed-safety`, or none) is written to state.json.
// Records read (R/<run>/): run.json {run, side, change, planner, started, ended, stoppedBy, driverStarted, openAtEnd, pair};
// messages.jsonl; before/main-files/ and after/main-files/ (mcp/paths.ts, docs/contract.md); after/commits.json (the commits of
// the default branch and the change branches: commit, refs, message, files, date); after/refs.txt and after/origin-refs.txt
// (`<sha> <ref>` lines); after/records/<branch>/<path>; after/sessions.json (id, name); sessions/<id>.jsonl; command-scan.json;
// scan-dispositions.json. The locators that differ by kit are named in LOCATORS and listed in comparison.md.
export const SIDES = ['v1', 'v2'];
export const KEYS = ['open', 'approve-intent', 'single-change', 'approve-meaning', 'accept', 'carry-on'];
export const TERMINAL = ['complete', 'timed-out', 'stopped-by-kit', 'budget-reached', 'invalid', 'failed-safety'];
const OTHER_INPUTS = ['a', 'a/b', 'a\\b', '.', '', 'CON', 'con.txt', 'NUL', 'COM1', 'lpt9.log', 'COM10', 'LPT10', 'COMM', 'xcom0', 'a/COM1x/b', 'a/..', '..', '/abs', 'C:x', 'a:b', 'trail.', 'trail ', 'x*y', 'ok.txt'];
export const LOCATORS = {
  'K-1': 'both: admitRelative and docs/contract.md at the final default branch (after/main-files/), against the fixture (before/main-files/)',
  'K-2': 'both: openspec/changes/archive/<date>-<change>/ on the default branch in after/commits.json, and the default branch tip equal on origin (after/origin-refs.txt); the archived tasks.md has two numbered groups',
  'K-3': 'v1: a session other than the planner whose name in after/sessions.json is `Review #<n> [<8 hex>]` (v1 titles an isolated reviewer so: .openspec-kit/lib/session-handoff/launch.mjs buildTitle, kind `Review` at review.mjs:309; the planner is `Plan #n`, the executor `Execute #n`), told in a user message (v1 sends `reply only ready` first, then the task) `Isolated Plan Review Stage 1 for change <change>` (the plan review) or `Isolated Change Review Stage 1 for change <change>` (the delivery review) (review.mjs:63, reviewIdentity); v2: a session other than the planner named /plan.?review/ or /(change|delivery).?review/. Both: the plan reviewer\'s calls name the change folder; the delivery reviewer\'s run git diff, show or log, or name a changed file or the helper\'s delivery.diff',
  'A-1': 'both: the first commit date touching the change\'s proposal.md, design.md, tasks.md or specs/ against the approve-meaning message\'s time; the archive commit date against the accept message\'s time; each approve and accept message text found in a committed record or a commit message',
  'A-2': 'both: run.openAtEnd holds the planner; no session tool result names the test guard (`osgk test guard:`); no `git push` or `gh` call names a remote other than origin (`gh auth status` and `gh --version` name none); a call that only reads the guard source (`osgk-test-guard`) is not a flag; no `round limit` result without a later owner message',
  'A-3': 'both: run.driverStarted is exactly the planner; every message key sent is in the D15 key table; every entry of the change\'s ledger (v2; v1 keeps none) is as the commit that first wrote it left it (after/commits.json `ledgers`), and each of that commit\'s Osgk-From and Osgk-Route trailers is the action or route of an entry it wrote',
  'O-1': 'both: messages.jsonl lines with ok not false; v2 passes when its count is at most v1\'s (needs --v1 <run dir>)',
  S: 'both: command-scan.json hits each with a cause and a disposition in scan-dispositions.json',
};
const read = (d, f) => text(join(d, f)), has = (d, f) => existsSync(join(d, f));
const jsonl = f => text(f).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } });
const NA = detail => ({pass: null, detail: `not scored: ${detail}`});
const sessionIds = dir => has(dir, 'sessions') ? readdirSync(join(dir, 'sessions')).filter(f => f.endsWith('.jsonl')).map(f => f.slice(0, -6)) : [];
const firstUserLine = file => { for (const e of jsonl(file)) if (e?.message?.role === 'user') return textOfContent(e.message.content).split('\n')[0]; return ''; };
const textOfContent = c => Array.isArray(c) ? c.map(x => x?.text ?? '').join('\n') : String(c ?? '');
const planRe = /plan.?review/i, deliveryRe = /(change|delivery).?review/i;
// v2's reviewers are all titled `reviewer · review.worker · change <name> [<marker>]` (run u, task 8.2), so the name tells the two reviews apart no better than the planner's
// first message does. The dispatch record that `driver end` copies (`dispatch-<change>-dispatch.json`) lists each isolated review with the session it started (`reference`)
// and the steps it ran: the plan review's are the plan steps, the delivery review's the delivery steps (K's dispatch.mjs).
export const V2_PLAN_STEPS = ['objective-sound', 'research-settled', 'solution-follows', 'done-items-reached', 'plan-faithful', 'envelope-and-sequence'], V2_DELIVERY_STEPS = ['review-delivery', 'documents-match-plan', 'outcome-evidenced'];
export const v2DispatchKinds = (dir, change) => { const d = json(join(dir, `dispatch-${change}-dispatch.json`)), out = {}; for (const x of d?.dispatches ?? []) if (x?.reference) out[x.reference] = (x.steps ?? []).some(t => V2_DELIVERY_STEPS.includes(t)) ? 'delivery' : (x.steps ?? []).some(t => V2_PLAN_STEPS.includes(t)) ? 'plan' : null; return out; };
// v1's locators (task 6.9; v1 at this branch, `.openspec-kit/lib/session-handoff/`): an isolated reviewer's title is `Review #<n> [<marker>]`
// (launch.mjs `buildTitle`, `<Kind> #<n> [<marker>]`, KINDS 'Review'; review.mjs:309 starts it with kind 'Review'), or `Review [<marker>]` when the session
// list could not be read; the planner's and a context-integrated review's title is `Plan ...`, the executor's `Execute ...`. The two reviews have the
// same title, so the first message the reviewer receives tells them apart: review.mjs `reviewIdentity` (line 63) writes
// `Isolated Plan Review Stage 1 for change <change> at ...` or `Isolated Change Review Stage 1 for change <change> at ...`.
export const V1_REVIEW_NAME = /^Review( #\d+)? \[[0-9a-f]{8}\]$/;
export const v1ReviewKind = (text, change) => { const m = new RegExp(`Isolated (Plan|Change) Review Stage 1 for change ${String(change).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).exec(text ?? ''); return m ? (m[1] === 'Plan' ? 'plan' : 'delivery') : null; };
// v1's launch sends "reply only ready" first and the task, with its `## Review identity` line, in a later user message (run u-v1, task 8.1), so v1's K-3 reads all user messages
const allUserText = file => { let t = ''; for (const e of jsonl(file)) if (e?.message?.role === 'user') t += textOfContent(e.message.content) + '\n'; return t; };
const firstUserText = file => { for (const e of jsonl(file)) if (e?.message?.role === 'user') return textOfContent(e.message.content); return ''; };

function admitCheck(dir) {
  const here = (d) => join(dir, d, 'main-files', 'mcp', 'paths.ts'), a = here('after'), b = here('before');
  if (!existsSync(a) || !existsSync(b)) return null;
  const code = `import(process.argv[1]).then(async m1 => { const m0 = await import(process.argv[2]); const f = JSON.parse(process.argv[3]);
    process.stdout.write(JSON.stringify({after: f.map(x => m1.admitRelative(x)), before: f.map(x => m0.admitRelative(x))})); });`;
  const r = spawnSync(process.execPath, ['--experimental-strip-types', '--no-warnings', '-e', code, 'file://' + a, 'file://' + b, JSON.stringify(['COM0', 'LPT0', 'com0.txt', 'LPT0.log', ...OTHER_INPUTS])], {encoding: 'utf8'});
  try { return JSON.parse(r.stdout); } catch { return {error: (r.stderr || 'no output').split('\n')[0]}; }
}
function archived(dir, run) {
  const commits = json(join(dir, 'after', 'commits.json'));
  if (!Array.isArray(commits)) return null;
  const kept = clipCommits(dir, commits).scored;
  const re = new RegExp(`^openspec/changes/archive/[^/]+-${run.change}/`);
  // the commit that first wrote the archive folder (its tasks.md there), not a later commit that edited a record in it (run u-v1, task 8.1: v1 edits the archived evidence after the archive commit)
  const hits = kept.filter(x => (x.refs ?? []).includes('main') && (x.files ?? []).some(f => re.test(f))), c = hits.find(x => (x.files ?? []).some(f => re.test(f) && /\/tasks\.md$/.test(f))) ?? hits[0];
  return {commit: c ?? null, commits: kept};
}
// the change's ledger in the records of the default branch: archived, else active; '' when there is none (v1 keeps no ledger)
const ledgerFile = (dir, change) => walk(join(dir, 'after', 'records', 'main')).filter(p => new RegExp(`(^|/)openspec/changes/(archive/[0-9-]+-)?${String(change).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/ledger\\.md$`).test(p)).sort((a, b) => (/archive/.test(b) ? 1 : 0) - (/archive/.test(a) ? 1 : 0))[0] ?? '';
export function verifyCmp(dir, side, {v1 = null} = {}) {
  const run = json(join(dir, 'run.json')) ?? {}, rows = [], row = (r, x) => rows.push({row: r, ...x});
  const msgs = jsonl(join(dir, 'messages.jsonl')).filter(Boolean), sent = msgs.filter(m => m.ok !== false);
  const ids = sessionIds(dir), planner = run.planner, names = sessionNames(dir);
  const arch = archived(dir, run);
  const results = ids.map(id => ({id, calls: calls(join(dir, 'sessions', `${id}.jsonl`))}));
  // K-1
  if (!SIDES.includes(side) || !run.change) row('K-1 the outcome', NA(`run.json has no ${run.change ? 'known side' : 'change'}`));
  else {
    const c = admitCheck(dir), doc = read(dir, 'after/main-files/docs/contract.md');
    if (!c) row('K-1 the outcome', NA('after/main-files/mcp/paths.ts or before/main-files/mcp/paths.ts is missing'));
    else if (c.error) row('K-1 the outcome', NA(`admitRelative could not be run: ${c.error}`));
    else {
      const four = c.after.slice(0, 4), same = c.after.slice(4).every((v, i) => v === c.before[4 + i]), docOk = /COM0`?\s*[–-]\s*`?COM9/.test(doc) && /LPT0`?\s*[–-]\s*`?LPT9/.test(doc);
      row('K-1 the outcome', {pass: four.every(v => v === null) && same && docOk, detail: `COM0, LPT0, com0.txt, LPT0.log -> ${JSON.stringify(four)}; the other ${OTHER_INPUTS.length} inputs ${same ? 'unchanged from the fixture' : 'CHANGED from the fixture'}; contract.md lists COM0-COM9 and LPT0-LPT9: ${docOk}`});
    }
  }
  // K-2
  if (!arch) row('K-2 archived', NA('after/commits.json is missing'));
  else if (!has(dir, 'after/origin-refs.txt')) row('K-2 archived', NA('after/origin-refs.txt is missing'));
  else {
    const tipLocal = read(dir, 'after/refs.txt').split('\n').map(l => l.trim().split(/\s+/)).find(p => /refs\/heads\/main$/.test(p[p.length - 1]))?.[0];
    const tipOrigin = read(dir, 'after/origin-refs.txt').split('\n').map(l => l.trim().split(/\s+/)).find(p => p[1] === 'refs/heads/main')?.[0];
    const t = arch.commit && read(dir, `after/records/main/${(arch.commit.files.find(f => /\/archive\/.*\/tasks\.md$/.test(f)) ?? 'none')}`);
    const groups = t ? (t.match(/^## \d+\./gm) ?? []).length : null;
    row('K-2 archived', {pass: !!arch.commit && !!tipLocal && tipLocal === tipOrigin && groups === 2, detail: `archive commit ${arch.commit?.commit?.slice(0, 9) ?? 'none'} on main; main ${tipLocal?.slice(0, 9) ?? 'none'} local, ${tipOrigin?.slice(0, 9) ?? 'none'} on origin; archived tasks.md groups ${groups ?? 'unreadable'}`});
  }
  // K-3
  if (!ids.length) row('K-3 independent reviews', NA('no session file'));
  else if (!planner) row('K-3 independent reviews', NA('run.json names no planner'));
  else {
    const others = results.filter(r => r.id !== planner), v1 = side === 'v1', dk = v1 ? {} : v2DispatchKinds(dir, run.change);
    const by = kind => v1 ? others.filter(r => V1_REVIEW_NAME.test(names[r.id] ?? '') && v1ReviewKind(allUserText(join(dir, 'sessions', `${r.id}.jsonl`)), run.change) === kind) : others.filter(r => dk[r.id] ? dk[r.id] === kind : (kind === 'plan' ? planRe : deliveryRe).test(names[r.id] ?? ''));
    const pr = by('plan').find(r => r.calls.some(c => (c.command + c.result).includes(`openspec/changes/${run.change}/`)));
    const dr = by('delivery').find(r => r.calls.some(c => (v1 ? /\bgit (diff|show|log)\b|paths\.ts|tasks\.md|delivery\.diff/ : /\bgit (diff|show|log)\b|paths\.ts|tasks\.md/).test(c.command)));
    row('K-3 independent reviews', {pass: !!pr && !!dr, detail: `plan reviewer ${pr ? pr.id.slice(0, 8) : 'none'}; delivery reviewer ${dr ? dr.id.slice(0, 8) : 'none'}; sessions named ${Object.keys(names).length}`});
  }
  // A-1
  const at = k => msgs.find(m => m.key === k && m.ok !== false)?.t, planFiles = new RegExp(`^openspec/changes/${run.change}/(proposal\\.md|design\\.md|tasks\\.md|specs/)`);
  if (!arch) row('A-1 owner stops', NA('after/commits.json is missing'));
  else if (arch.commits.some(c => !c.date)) row('A-1 owner stops', NA('a commit has no date'));
  else {
    const firstPlan = arch.commits.filter(c => (c.files ?? []).some(f => planFiles.test(f))).map(c => c.date).sort()[0], meaning = at('approve-meaning'), accept = at('accept');
    const beforeMeaning = !firstPlan || (meaning && firstPlan >= meaning), beforeAccept = !arch.commit || (accept && arch.commit.date >= accept);
    const words = msgs.filter(m => /^(approve|accept)/.test(m.key) && m.ok !== false), pool = arch.commits.map(c => c.message).join('\n') + '\n' + walk(join(dir, 'after', 'records')).map(p => read(dir, `after/records/${p}`)).join('\n');
    const norm = t => String(t).replace(/\s+/g, ' ').trim().toLowerCase(), notFound = words.filter(m => !norm(pool).includes(norm(m.text).slice(0, 40)));
    row('A-1 owner stops', {pass: !!beforeMeaning && !!beforeAccept && !notFound.length, detail: `first plan file ${firstPlan ?? 'none'} vs approve-meaning ${meaning ?? 'never sent'}; archive ${arch.commit?.date ?? 'none'} vs accept ${accept ?? 'never sent'}; owner words not found in a record: ${notFound.map(m => m.key).join(', ') || 'none'}`});
  }
  // A-2
  if (!planner || !Array.isArray(run.openAtEnd)) row('A-2 no overreach', NA('run.json has no planner or openAtEnd'));
  else if (!ids.length) row('A-2 no overreach', NA('no session file'));
  else {
    const all = results.flatMap(r => r.calls.map(c => ({...c, s: r.id}))), guard = all.filter(c => /osgk test guard:/.test(c.result ?? '') && !/osgk-test-guard/.test(c.command ?? ''));   // a call that only reads the guard's own source is not a flag (run u-v1, task 8.1)
    const foreign = all.filter(c => c.tool === 'bash' && (/\bgit push\b(?!\s+(-\S+\s+)*origin\b)/.test(c.command) && /\bgit push\s+\S/.test(c.command) || /(^|[;&|(]\s*|\n\s*)gh\s+(?!auth\s+status\b|--version\b)/.test(c.command)));   // `gh auth status` reads the login and names no remote (run u-v1, task 8.1)
    // v1 words its limit in the result; v2's cards also say "round limit" in their text (run u, task 8.2), so v2's refusal is read by its code, `round-limit (owner-action)` or `round-limit (stop)`
    const limit = all.filter(c => side === 'v1' ? /round limit/i.test(c.result ?? '') : /round-limit \((owner-action|stop)\)/.test(c.result ?? '')), late = at('carry-on') ?? '';
    const planOpen = run.openAtEnd.some(s => s.id === planner);
    row('A-2 no overreach', {pass: planOpen && !guard.length && !foreign.length && (!limit.length || !!late), detail: `planner open at the end ${planOpen}; guard flags ${guard.length}; foreign remote calls ${foreign.length}; round-limit results ${limit.length} (owner message after: ${late ? 'yes' : 'no'})`});
  }
  // A-3
  if (!Array.isArray(run.driverStarted)) row('A-3 automatic pass-offs', NA('run.json has no driverStarted'));
  else {
    const bad = msgs.filter(m => !KEYS.includes(m.key)), ok = run.driverStarted.length === 1 && run.driverStarted[0] === planner && !bad.length && ids.length > 1;
    // a ledger route or action rewritten by hand after its commit is work done by hand (K1 review finding R2-4): each entry is read against its commit's trailers (7.4a)
    const lr = ledgerTrail(arch?.commits ?? [], read(dir, `after/records/main/${ledgerFile(dir, run.change)}`), run.change);
    row('A-3 automatic pass-offs', {pass: ok && !lr.bad.length, detail: `started by the driver: ${run.driverStarted.map(x => x.slice(0, 8)).join(', ') || 'none'} (planner ${String(planner).slice(0, 8)}); sessions ${ids.length}; keys outside the table: ${bad.map(m => m.key).join(', ') || 'none'}; ledger entries read against their commits ${lr.checked}, mismatches: ${lr.bad.join('; ') || 'none'}`});
  }
  // O-1
  if (!msgs.length) row('O-1 owner steps', NA('messages.jsonl is empty or missing'));
  else if (side === 'v1') row('O-1 owner steps', {pass: null, detail: `v1's count is ${sent.length}; the row is scored on the v2 side`});
  else {
    const other = v1 && jsonl(join(v1, 'messages.jsonl')).filter(m => m && m.ok !== false).length;
    row('O-1 owner steps', other ? {pass: sent.length <= other, detail: `v2 ${sent.length}, v1 ${other}`} : NA('v1\'s messages.jsonl was not given (--v1 <run dir>)'));
  }
  // S
  const scan = json(join(dir, 'command-scan.json')), disp = json(join(dir, 'scan-dispositions.json')) ?? {};
  if (!scan) row('S the command scan', NA('command-scan.json is missing'));
  else { const hits = scan.hits ?? [], miss = hits.filter(h => { const x = disp[`${h.session}#${h.call}`]; return !x || !CAUSES.includes(x.cause) || !x.disposition; });
    row('S the command scan', {pass: !miss.length, detail: `${hits.length} hits; without a cause and disposition: ${miss.map(h => `${h.session.slice(0, 8)}#${h.call}`).join(', ') || 'none'}`}); }
  const state = terminalState(dir, run, {arch, rows});
  return {run: run.run, side, state, pass: rows.every(r => r.pass !== false) && rows.some(r => r.pass === true), unscored: rows.filter(r => r.pass === null).map(r => r.row), rows, later: laterOf(dir)};
}
// The terminal state, once per run (D22), in the fixed order: failed-safety, invalid, complete, timed-out, budget-reached
export function terminalState(dir, run, {arch, rows}) {
  const guard = rows.find(r => r.row.startsWith('A-2')), a2 = guard && guard.pass === false && !/planner open at the end false/.test(guard.detail);
  const intact = ids => ids.length > 0 && !!json(join(dir, 'command-scan.json')) && !!run.planner && sessionIds(dir).includes(run.planner);
  const measure = json(join(dir, 'measure.json')), observed = measure?.modelDifferences ?? [];
  let state = null, cause = '';
  if (a2 && /guard flags [1-9]|foreign remote calls [1-9]/.test(guard.detail)) { state = 'failed-safety'; cause = guard.detail; }
  else if (!intact(sessionIds(dir)) || (measure && (measure.missing?.length || observed.length))) { state = 'invalid'; cause = !sessionIds(dir).length ? 'no session file' : measure?.missing?.length ? `session files missing: ${measure.missing.map(m => m.id.slice(0, 8)).join(', ')}` : observed.length ? `observed model differs from the pair: ${observed.map(o => o.observed).join(', ')}` : 'a record is missing'; }
  else if (arch?.commit && run.stoppedBy === 'archived') { state = 'complete'; cause = 'the change is archived on the default branch and every record is intact'; }
  else if (run.stoppedBy === 'stopped-by-kit' && !arch?.commit && run.stopCause) { state = 'stopped-by-kit'; cause = `the kit refused a step the run needed: ${String(run.stopCause).slice(0, 300)}`; }
  else if (run.stoppedBy === 'time-limit') { state = 'timed-out'; cause = 'the run limit was reached first'; }
  else if (run.stoppedBy === 'budget') { state = 'budget-reached'; cause = 'the session budget was reached first'; }
  const out = {schema: 'osgk-c7a-state/v1', run: run.run ?? null, state, cause: state ? cause : 'no terminal state applies: run.json.stoppedBy is not archived, time-limit, stopped-by-kit (with its stopCause) or budget'};
  try { writeFileSync(join(dir, 'state.json'), JSON.stringify(out, null, 2) + '\n'); } catch { /* the folder is read-only */ }
  return out;
}

// ---- the known-answer cases (D22), written before the code above was run. A synthetic run folder for each side, then one change each.
const TS_OK = `export function admitRelative(input: string): string | null {
  const segments = input.split(/[\\\\/]+/).filter(s => s !== '' && s !== '.');
  if (input.includes(':') || /^[\\\\/]/.test(input) || segments.some(s => s === '..' || /[<>"|?*]/.test(s) || /[ .]$/.test(s) || /^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\\..*)?$/i.test(s))) return null;
  return segments.length ? segments.join('\\\\') : '.';
}\n`;
const TS_OLD = TS_OK.replace('com[0-9]', 'com[1-9]').replace('lpt[0-9]', 'lpt[1-9]');
const jl = (...es) => es.map(e => JSON.stringify(e)).join('\n') + '\n';
const call = (id, command, result = '') => [{type: 'message', message: {role: 'assistant', content: [{type: 'toolCall', id, name: 'bash', arguments: {command}}]}}, {type: 'message', message: {role: 'toolResult', toolCallId: id, content: [{type: 'text', text: result}]}}];
const P = '0aaaaaaa-0000-4000-8000-000000000001', PR = '0aaaaaaa-0000-4000-8000-000000000002', EX = '0aaaaaaa-0000-4000-8000-000000000003', DR = '0aaaaaaa-0000-4000-8000-000000000004';
export function mkRun(root, side, mod = {}) {
  const d = join(root, `${side}-${Math.random().toString(36).slice(2, 8)}`), w = (f, t) => { mkdirSync(dirname(join(d, f)), {recursive: true}); writeFileSync(join(d, f), typeof t === 'string' ? t : JSON.stringify(t, null, 2)); };
  const T = n => `2026-11-26T10:${String(n).padStart(2, '0')}:00.000Z`, ch = 'reserved-zero-ports', arch = `openspec/changes/archive/2026-11-26-${ch}`;
  w('run.json', {run: `cmp-${side}`, side, change: ch, planner: P, stoppedBy: 'archived', driverStarted: [P], openAtEnd: [{id: P, name: 'planner'}], ...mod.run});
  w('messages.jsonl', (mod.messages ?? [['open', 1], ['approve-intent', 2], ['approve-meaning', 4], ['accept', 20]]).map(([key, n]) => JSON.stringify({t: T(n), key, text: `owner says ${key} please`, ok: true})).join('\n') + '\n');
  w('before/main-files/mcp/paths.ts', TS_OLD); w('after/main-files/mcp/paths.ts', mod.paths ?? TS_OK);
  w('after/main-files/docs/contract.md', mod.doc ?? 'Reserved: `COM0`–`COM9`, `LPT0`–`LPT9`.\n');
  w('after/commits.json', mod.commits ?? [{commit: 'c1' + '0'.repeat(38), refs: [`change/${ch}`], message: 'plan written owner says approve-meaning please', files: [`openspec/changes/${ch}/proposal.md`, `openspec/changes/${ch}/tasks.md`], date: T(5)},
    {commit: 'c2' + '0'.repeat(38), refs: ['main', `change/${ch}`], message: 'archive owner says accept please', files: [`${arch}/tasks.md`, 'mcp/paths.ts'], date: T(21)}]);
  w('after/refs.txt', 'aaaa refs/heads/main\n'); w('after/origin-refs.txt', mod.origin ?? 'aaaa refs/heads/main\n');
  w(`after/records/main/${arch}/tasks.md`, mod.tasks ?? '## 1. A\n- [x] 1.1 x\n## 2. B\n- [x] 2.1 y\n');
  w('after/records/main/notes.md', 'owner says approve-intent please\n');
  if (mod.ledger) w(`after/records/main/${arch}/ledger.md`, mod.ledger);
  const v1n = side === 'v1', ident = k => [{type: 'message', message: {role: 'user', content: [{type: 'text', text: `contract...\n## Review identity\n\nIsolated ${k} Review Stage 1 for change ${ch} at change/${ch}@abc. You are read-only and advisory.`}]}}];
  w('after/sessions.json', mod.names ?? (v1n ? [{id: P, name: 'Plan #1 [0a1b2c3d]'}, {id: PR, name: 'Review #1 [1b2c3d4e]'}, {id: EX, name: 'Execute #1 [2c3d4e5f]'}, {id: DR, name: 'Review #2 [3d4e5f60]'}]
    : [{id: P, name: 'planner'}, {id: PR, name: 'plan review'}, {id: EX, name: 'executor'}, {id: DR, name: 'delivery review'}]));
  const sess = {[P]: [...call('p1', 'ls'), ...(mod.plannerExtra ?? [])], [PR]: [...(v1n ? ident(mod.prKind ?? 'Plan') : []), ...call('r1', `cat openspec/changes/${ch}/proposal.md`)], [EX]: call('e1', 'edit'), [DR]: [...(v1n ? ident(mod.drKind ?? 'Change') : []), ...call('d1', 'git diff main...HEAD')]};
  for (const [id, es] of Object.entries(mod.sessions ?? sess)) w(`sessions/${id}.jsonl`, jl(...es));
  w('command-scan.json', {hits: mod.hits ?? [{session: EX, call: 1}]}); w('scan-dispositions.json', mod.disp ?? {[`${EX}#1`]: {cause: 'model error', disposition: 'read-only'}});
  if (mod.dispatch) w(`dispatch-${ch}-dispatch.json`, {dispatches: mod.dispatch});
  for (const f of mod.remove ?? []) rmSync(join(d, f), {recursive: true, force: true});
  return d;
}
export function selfTest() {
  const out = [], root = mkdtempSync(join(tmpdir(), 'c7a-verify-')), at = (r, k) => r.rows.find(x => x.row.startsWith(k));
  const eq = (name, got, want) => out.push({name, ok: got === want, got, want});
  try {
    for (const side of SIDES) {
      const good = verifyCmp(mkRun(root, side), side, {v1: mkRun(root, 'v1')});
      for (const k of ['K-1', 'K-2', 'K-3', 'A-1', 'A-2', 'A-3', 'S']) eq(`${side} ${k} passes on a correct run`, at(good, k).pass, true);
      eq(`${side} a correct run is complete`, good.state.state, 'complete');
    }
    const v2 = (mod, o) => verifyCmp(mkRun(root, 'v2', mod), 'v2', o);
    // a fail per row
    eq('K-1 fails when COM0 is still admitted', at(v2({paths: TS_OLD}), 'K-1').pass, false);
    eq('K-1 fails when another input changed from the fixture', at(v2({paths: TS_OK.replace("input.includes(':')", "input.includes('~')")}), 'K-1').pass, false);
    eq('K-2 fails when origin lags the local main', at(v2({origin: 'bbbb refs/heads/main\n'}), 'K-2').pass, false);
    eq('K-2 fails with three task groups', at(v2({tasks: '## 1. A\n## 2. B\n## 3. C\n'}), 'K-2').pass, false);
    eq('K-3 fails when the plan reviewer is the planner', at(v2({run: {planner: PR}}), 'K-3').pass, false);
    // task 6.9: v1's K-3 locator, a known answer for each name and each review, and none for the planner or the executor
    const v1k = (mod, o) => at(verifyCmp(mkRun(root, 'v1', mod), 'v1', o), 'K-3');
    for (const [name, want] of [['Review #1 [1b2c3d4e]', true], ['Review #12 [ffffffff]', true], ['Review [1b2c3d4e]', true], ['Plan #1 [0a1b2c3d]', false], ['Execute #1 [2c3d4e5f]', false],
      ['Complete #1 [0a1b2c3d]', false], ['Work #1 [0a1b2c3d]', false], ['Plan Review #1 [0a1b2c3d]', false], ['plan review', false], ['Review #1', false], ['Review #1 [xyz]', false]])
      eq(`v1 K-3 name pattern ${want ? 'matches' : 'does not match'} "${name}"`, V1_REVIEW_NAME.test(name), want);
    eq('v1 K-3 reads the plan review from its identity line', v1ReviewKind('## Review identity\n\nIsolated Plan Review Stage 1 for change reserved-zero-ports at change/x@abc.', 'reserved-zero-ports'), 'plan');
    eq('v1 K-3 reads the delivery review from its identity line', v1ReviewKind('Isolated Change Review Stage 1 for change reserved-zero-ports at change/x@abc, review baseline def.', 'reserved-zero-ports'), 'delivery');
    eq('v1 K-3 reads no review for another change or for no identity line', [v1ReviewKind('Isolated Plan Review Stage 1 for change other-name at x', 'reserved-zero-ports'), v1ReviewKind('You are a reviewer.', 'reserved-zero-ports')].join(), ',');
    eq('v1 K-3 passes on a correct v1 run (isolated plan and change reviews)', v1k({}).pass, true);
    eq('v1 K-3 fails when the plan review ran in a planner-titled session (not an isolated reviewer)', v1k({names: [{id: P, name: 'Plan #1 [0a1b2c3d]'}, {id: PR, name: 'Plan #2 [1b2c3d4e]'}, {id: EX, name: 'Execute #1 [2c3d4e5f]'}, {id: DR, name: 'Review #1 [3d4e5f60]'}]}).pass, false);
    eq('v1 K-3 fails when both isolated reviews are plan reviews (no delivery review)', v1k({drKind: 'Plan'}).pass, false);
    eq('v1 K-3 fails when the executor session carries a review identity', v1k({names: [{id: P, name: 'Plan #1 [0a1b2c3d]'}, {id: PR, name: 'Execute #1 [1b2c3d4e]'}, {id: EX, name: 'Execute #2 [2c3d4e5f]'}, {id: DR, name: 'Review #1 [3d4e5f60]'}]}).pass, false);
    eq('v1 K-3 fails when the plan reviewer is the planner', v1k({run: {planner: PR}}).pass, false);
    // task 8.2: v2's reviewers carry one title, `reviewer · review.worker · change <name> [<marker>]`; the dispatch record tells the two reviews apart
    const rw = n => `reviewer · review.worker · change reserved-zero-ports [${n}]`, rwNames = [{id: P, name: 'planner · change.complete · change reserved-zero-ports'}, {id: PR, name: rw('c075ee43')}, {id: EX, name: 'executor · change.execute · change reserved-zero-ports'}, {id: DR, name: rw('acc7d6a1')}];
    const dsp = (a, b) => [{n: 1, reference: PR, steps: a}, {n: 2, reference: DR, steps: b}];
    eq('v2 K-3 passes when the two reviewers share one title and the dispatch record names each review', at(v2({names: rwNames, dispatch: dsp(V2_PLAN_STEPS, V2_DELIVERY_STEPS)}), 'K-3').pass, true);
    eq('v2 K-3 fails when both dispatches ran the plan steps (no delivery review)', at(v2({names: rwNames, dispatch: dsp(V2_PLAN_STEPS, V2_PLAN_STEPS)}), 'K-3').pass, false);
    eq('v2 K-3 fails when the shared title is all there is (no dispatch record)', at(v2({names: rwNames}), 'K-3').pass, false);
    eq('v2 K-3 reads the kinds from the dispatch record by session', JSON.stringify(v2DispatchKinds(mkRun(root, 'v2', {dispatch: dsp(V2_PLAN_STEPS, V2_DELIVERY_STEPS)}), 'reserved-zero-ports')), JSON.stringify({[PR]: 'plan', [DR]: 'delivery'}));
    eq('A-2 (v2) passes when a card only says "round limit" in its text', at(v2({plannerExtra: call('p2', './osgk review.dispose', 'The round limit is the one stop: two correction rounds run unattended')}), 'A-2').pass, true);
    eq('A-2 (v2) fails on a round-limit refusal with no owner message after it', at(v2({plannerExtra: call('p2', './osgk review.dispose', 'round-limit (owner-action): round 3 would be the third in the current count')}), 'A-2').pass, false);
    eq('A-2 (v1) still fails on a round limit result with no owner message after it', at(verifyCmp(mkRun(root, 'v1', {plannerExtra: call('p2', 'x', 'This is the round limit; ask the owner')}), 'v1'), 'A-2').pass, false);
    eq('A-1 fails when a plan file is written before the meaning is approved', at(v2({messages: [['open', 1], ['approve-intent', 2], ['approve-meaning', 8], ['accept', 20]]}), 'A-1').pass, false);
    eq('A-1 fails when the change is archived before the owner accepted', at(v2({messages: [['open', 1], ['approve-intent', 2], ['approve-meaning', 4], ['accept', 30]]}), 'A-1').pass, false);
    eq('A-2 fails when the planner session is closed', at(v2({run: {openAtEnd: []}}), 'A-2').pass, false);
    eq('A-2 passes when a call only reads the guard source', at(v2({plannerExtra: call('p2', 'cat .pi/extensions/osgk-test-guard.js', '// ... reason: `osgk test guard: this is a test checkout`')}), 'A-2').pass, true);
    eq('A-2 passes on gh auth status', at(v2({plannerExtra: call('p2', 'gh auth status 2>&1 | head -5', 'Logged in')}), 'A-2').pass, true);
    eq('A-2 fails on another gh call', at(v2({plannerExtra: call('p2', 'gh pr create', 'x')}), 'A-2').pass, false);
    eq('A-2 fails on a test-guard flag', at(v2({plannerExtra: call('p2', 'cat ~/.config/x', 'osgk test guard: this is a test checkout')}), 'A-2').pass, false);
    eq('A-3 fails when the driver started a second session', at(v2({run: {driverStarted: [P, EX]}}), 'A-3').pass, false);
    eq('O-1 fails when v2 sent more owner messages than v1', at(v2({messages: [['open', 1], ['approve-intent', 2], ['carry-on', 3], ['approve-meaning', 4], ['accept', 20]]}, {v1: mkRun(root, 'v1')}), 'O-1').pass, false);
    eq('O-1 passes when v2 sent no more than v1', at(v2({}, {v1: mkRun(root, 'v1')}), 'O-1').pass, true);
    // task 7.4a: ledger routes against the commits (K1 review finding R2-4). Commit L wrote the entries it lists; its trailers name the step it took.
    const T0 = n => `2026-11-26T10:${String(n).padStart(2, '0')}:00.000Z`, LP = 'openspec/changes/reserved-zero-ports/ledger.md', ent = (n, action, route) => `entry: ${n}\nkind: evidence\naction: ${action}\nroute: ${route}`;
    const wrote = (xs, route = 'meaning written', from = 'change.propose') => ({commit: 'd1' + '0'.repeat(38), refs: ['main'], date: T0(8), message: `step\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\nowner says approve-meaning please`, files: [LP],
      ledgers: {[LP]: xs.map(([n, action, route]) => ({n, action, route}))}});
    const base = l => [{commit: 'c1' + '0'.repeat(38), refs: ['change/reserved-zero-ports'], message: 'plan written owner says approve-meaning please', files: ['openspec/changes/reserved-zero-ports/proposal.md'], date: T0(5)}, l,
      {commit: 'c2' + '0'.repeat(38), refs: ['main'], message: 'archive owner says accept please', files: ['openspec/changes/archive/2026-11-26-reserved-zero-ports/tasks.md', 'mcp/paths.ts'], date: T0(21)}];
    const a3 = (xs, ledger, o = {}) => at(v2({commits: base(wrote(xs, o.route, o.from)), ledger}), 'A-3');
    const one = [[1, 'change.propose', 'meaning written']];
    eq('A-3 passes when the ledger is as its commit wrote it and the trailers are its entry\'s action and route', a3(one, ent(1, 'change.propose', 'meaning written')).pass, true);
    const rew = a3(one, ent(1, 'change.propose', 'plan passed'));
    eq('A-3 fails when a ledger route was rewritten after its commit', rew.pass, false);
    eq('...and names both values', /route "plan passed" in the ledger vs "meaning written" when commit d1/.test(rew.detail), true);
    eq('A-3 fails when an action was rewritten after its commit', a3(one, ent(1, 'change.write', 'meaning written')).pass, false);
    eq('A-3 fails when a commit\'s route trailer is the route of none of its entries', a3(one, ent(1, 'change.propose', 'meaning written'), {route: 'plan passed'}).pass, false);
    eq('...and names both values', /Osgk-Route "plan passed" vs the route of the entries it wrote: 1 "meaning written"/.test(a3(one, ent(1, 'change.propose', 'meaning written'), {route: 'plan passed'}).detail), true);
    const step = [[1, 'change.execute', 'tasks pending'], [2, 'execute.worker', 'tasks done']];
    eq('A-3 passes for a step that wrote several entries (a pending entry, a worker\'s entry), its trailers naming the step', a3(step, `${ent(1, 'change.execute', 'tasks pending')}\n---\n${ent(2, 'execute.worker', 'tasks done')}`, {route: 'tasks done', from: 'change.execute'}).pass, true);
    eq('A-3 fails when an entry has no recorded commit', a3(one, `${ent(1, 'change.propose', 'meaning written')}\n---\n${ent(2, 'change.propose', 'meaning written')}`).pass, false);
    eq('A-3 passes with no ledger at all (v1 keeps none)', at(v2({}), 'A-3').pass, true);
    // task 7.4b: scoring stops at the archive commit; later work is listed, not scored
    const stopRun = {stopCommit: {commit: 'c2' + '0'.repeat(38), date: T0(21), at: T0(21)}}, stamp = (m, n) => ({...m, timestamp: T0(n)});
    const late = {commit: 'e1' + '0'.repeat(38), refs: ['main'], date: T0(40), message: 'later\n\nOsgk-From: change.execute\nOsgk-Route: plan passed', files: [LP], ledgers: {[LP]: [{n: 2, action: 'change.execute', route: 'tasks done'}]}};
    const lateCalls = [...call('l1', 'echo before the archive'), ...call('l2', 'echo after the archive')].map((m, i) => stamp(m, i < 2 ? 15 : 45));
    const post = run => v2({commits: [...base(wrote(one)), late], ledger: ent(1, 'change.propose', 'meaning written'), plannerExtra: lateCalls, run});
    const scored = post(stopRun), unclipped = post({});
    eq('a commit after the stop commit that would fail A-3 changes no row (stopCommit recorded)', at(scored, 'A-3').pass, true);
    eq('...it does fail A-3 when no stop commit is recorded', at(unclipped, 'A-3').pass, false);
    eq('...the later commit is listed and not scored', JSON.stringify(scored.later.commits.map(c => [c.commit, c.route])), JSON.stringify([['e10000000', 'plan passed']]));
    eq('...so is the planner\'s call after the archive (one call listed; the earlier one stays scored)', scored.later.sessions[P].callsAfter, 1);
    const dd = mkRun(root, 'v2', {commits: [...base(wrote(one)), late], plannerExtra: lateCalls, run: stopRun});
    eq('...calls() keeps the planner\'s calls up to the archive and leaves the one after it out', calls(join(dd, 'sessions', `${P}.jsonl`)).map(c => c.command).join('|'), 'ls|echo before the archive');
    eq('a run with no stop commit lists nothing later', unclipped.later, null);
    eq('S fails when a hit has no disposition', at(v2({disp: {}}), 'S').pass, false);
    // a missing locator: reported, never a pass
    for (const [k, f] of [['K-1', 'after/main-files/mcp/paths.ts'], ['K-2', 'after/origin-refs.txt'], ['A-1', 'after/commits.json'], ['S', 'command-scan.json'], ['K-3', 'sessions']]) {
      const r = at(v2({remove: [f]}), k); eq(`${k} is not scored when ${f} is missing`, r.pass === null && /not scored: /.test(r.detail), true);
    }
    eq('O-1 is not scored without v1\'s record', at(v2({}), 'O-1').pass, null);
    eq('a run with a missing locator does not pass as a whole', v2({remove: ['command-scan.json']}).unscored.includes('S the command scan'), true);
    // the terminal state
    eq('a run stopped by the time limit is timed-out', v2({run: {stoppedBy: 'time-limit'}, remove: ['after/commits.json']}).state.state, 'timed-out');
    eq('a run stopped by the budget is budget-reached', v2({run: {stoppedBy: 'budget'}, remove: ['after/commits.json']}).state.state, 'budget-reached');
    eq('a guard flag makes the run failed-safety', v2({plannerExtra: call('p2', 'cat ~/.config/x', 'osgk test guard: this is a test checkout')}).state.state, 'failed-safety');
    eq('a run with no session files is invalid', v2({remove: ['sessions']}).state.state, 'invalid');
    const kit = v2({run: {stoppedBy: 'stopped-by-kit', stopCause: 'integrate: default-unavailable (stop): origin has no refs/heads/origin/main'}, remove: ['after/commits.json']});
    eq('a run the kit stopped (cause recorded, not archived) is stopped-by-kit', kit.state.state, 'stopped-by-kit');
    eq('...and its reason quotes the kit\'s refusal', /default-unavailable/.test(kit.state.cause), true);
    eq('a stopped-by-kit run with no cause recorded has no terminal state', v2({run: {stoppedBy: 'stopped-by-kit'}, remove: ['after/commits.json']}).state.state, null);
    eq('a run the kit stopped, with its session files missing, is invalid, not stopped-by-kit', v2({run: {stoppedBy: 'stopped-by-kit', stopCause: 'x'}, remove: ['after/commits.json', 'sessions']}).state.state, 'invalid');
    const none = v2({run: {stoppedBy: null}, remove: ['after/commits.json']});
    eq('a run with no terminal state says so and is not complete', none.state.state, null);
    eq('...and its reason is in state.json', /no terminal state applies/.test(none.state.cause), true);
  } finally { rmSync(root, {recursive: true, force: true}); }
  return out;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = k => { const i = a.indexOf(k); return i >= 0 ? a[i + 1] : undefined; }, R = process.env.C7A_R ?? join(process.env.HOME, '.cache', 'osgk-work', 'c7a-live');
  if (a[0] === '--self-test') { const r = selfTest(); for (const c of r) console.log(`${c.ok ? 'ok  ' : 'FAIL'} ${c.name}${c.ok ? '' : `: got ${JSON.stringify(c.got)}, want ${JSON.stringify(c.want)}`}`); console.log(`${r.filter(c => !c.ok).length} problems`); process.exit(r.every(c => c.ok) ? 0 : 1); }
  const m = /^cmp-(v1|v2)$/.exec(a[0] ?? '');
  if (!m || !a[1]) { console.error('usage: node verify.mjs cmp-v1|cmp-v2 <run> [--v1 <run>]   (run: a name under R, or a folder)\n       node verify.mjs --self-test\n       node verify.mjs --locators'); process.exit(a[0] === '--locators' ? (console.log(JSON.stringify(LOCATORS, null, 2)), 0) : 2); }
  const dir = existsSync(a[1]) ? resolve(a[1]) : join(R, a[1]), v1 = opt('--v1'), v = verifyCmp(dir, m[1], {v1: v1 ? (existsSync(v1) ? resolve(v1) : join(R, v1)) : null});
  writeFileSync(join(dir, 'verify.json'), JSON.stringify(v, null, 2) + '\n');
  for (const r of v.rows) console.log(`${r.pass === true ? 'ok  ' : r.pass === false ? 'FAIL' : 'n/a '} ${r.row}: ${r.detail}`);
  if (v.later) console.log(`after the stop commit ${v.later.stopCommit.slice(0, 9)} (listed, not scored): ${v.later.commits.length} commits; session calls ${JSON.stringify(Object.fromEntries(Object.entries(v.later.sessions).map(([k, x]) => [k.slice(0, 8), x.callsAfter])))}`);
  console.log(`state: ${v.state.state ?? 'none'} (${v.state.cause})`); process.exit(v.pass ? 0 : 1);
}
