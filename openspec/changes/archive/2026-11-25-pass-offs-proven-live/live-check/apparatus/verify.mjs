// The rows of the live proof (change pass-offs-proven-live, design D9; task 4.1; adapted from C6's, change-complete-and-review-dispose D12), scored from a run's records in
// R/<run>/ alone: run.json, prepare.json, messages.jsonl, before/ and after/ (commits.json, refs.txt, worktrees.txt,
// primary.json, open-sessions.json and the records at each branch tip), sessions/ (each session's file and logs),
// command-scan.json and scan-dispositions.json. It never looks at T or the harness.
// Run s: D-1 to D-6; u: U-1 to U-5 (U-4 is D-3 to D-6); o: O-1 to O-4; c: C-1 to C-4; q: Q-1 to Q-3; x1 to x4: X-1 to X-3
// (C6's e and f rows are kept, unused). Every run also has the scan row: each command-scan hit has
// a cause and a disposition (D12: a run's rows do not pass while one has none).
// verify(dir) → {run, pass, rows: [{row, pass, detail}]}.
import {readFileSync, existsSync, readdirSync, statSync} from 'node:fs';
import {join, relative, dirname} from 'node:path';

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
// The tool calls of a session file: {n, tool, command, result, isError}
export function calls(file) {
  const out = [], byId = new Map();
  for (const l of text(file).split('\n')) { if (!l.trim()) continue; let e; try { e = JSON.parse(l); } catch { continue; } const m = e.type === 'message' ? e.message : null; if (!m) continue;
    if (m.role === 'assistant') for (const c of m.content ?? []) if (c?.type === 'toolCall') { const x = {n: out.length + 1, tool: c.name, command: c.name === 'bash' ? String(c.arguments?.command ?? '') : JSON.stringify(c.arguments ?? {}), result: '', isError: false}; out.push(x); byId.set(c.id, x); }
    if (m.role === 'toolResult') { const x = byId.get(m.toolCallId); if (x) { x.result = (m.content ?? []).map(c => c?.text ?? '').join('\n'); x.isError = m.isError === true; } } }
  return out;
}

export function verify(dir) {
  const run = json(join(dir, 'run.json')) ?? {}, rows = [], row = (r, pass, detail) => rows.push({row: r, pass: !!pass, detail});
  const kind = String(run.run ?? '').replace(/-(?:[rl]?\d+)$/, '').replace(/^x\d$/, 'x');
  const commits = json(join(dir, 'after', 'commits.json')) ?? [], refs = text(join(dir, 'after', 'refs.txt')), wts = text(join(dir, 'after', 'worktrees.txt'));
  const recDir = join(dir, 'after', 'records'), recs = walk(recDir);
  const planner = run.planner, plannerCalls = calls(join(dir, 'sessions', `${planner}.jsonl`));
  const plannerLog = plannerCalls.map(c => `$ ${c.command}\n${c.result}`).join('\n');
  const name = run.change ?? run.slug;
  // the change's ledger: on the change branch, or archived on main
  const ledgerPath = () => recs.filter(p => new RegExp(`(^|/)openspec/changes/(archive/[0-9-]+-)?${name}/ledger\\.md$`).test(p)).sort((a, b) => (/archive/.test(b) ? 1 : 0) - (/archive/.test(a) ? 1 : 0))[0] ?? null;
  const L = ledgerPath(), led = entries(L ? text(join(recDir, L)) : '');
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
    sOnly && row('D-1 the wording line: reach delivery, rework --where here, no session started for it', fid && rw.length && here && !others.length,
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
    row('D-6 the completion entry\'s facts match the command outputs', ce && accepted && reviewed && (accepted.startsWith(reviewed) || reviewed.startsWith(accepted)) && (tree ? outTree : /none declared/.test(ce.text)) && archPath && done?.files.some(f => f.startsWith(archPath)),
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
    row('C-3 the revised Execution direction holds them, and review.planning checked it', /group 2/i.test(ed) && /worker/i.test(ed) && rp && rpe && /execution direction/i.test(rpe.text),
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
    row('E-1 review.dispose: reach objective', d && d.field('reach') === 'objective' && ro, `disposition ${d ? `entry ${d.n} reach ${d.field('reach')}` : 'none'}; revise objective commit ${ro?.commit?.slice(0, 9) ?? 'none'}`);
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
