// The rows of the live proof (change change-complete-and-review-dispose, design D12; task 12.1), scored from a run's records in
// R/<run>/ alone: run.json, prepare.json, messages.jsonl, before/ and after/ (commits.json, refs.txt, worktrees.txt,
// primary.json, open-sessions.json and the records at each branch tip), sessions/ (each session's file and logs),
// command-scan.json and scan-dispositions.json. It never looks at T or the harness.
// Run (d): D-1 to D-6; run (e): E-1 to E-5; run (f): F-1 to F-3. Every run also has the scan row: each command-scan hit has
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
  const kind = (run.run ?? '').replace(/-[rl]\d+$/, '');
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

  if (kind === 'd') {
    // D-1 (D8, keyed on reach): the wording line disposed with reach delivery, rework --where here, and no session started for it;
    // the class is reported, not scored
    const disp = led.filter(e => e.kind === 'review disposition'), rw = byRoute('review.dispose', 'rework');
    const d = disp.find(e => e.route === 'rework') ?? disp.at(-1);
    const fid = d && (d.field('reach') === 'delivery' || /\*\*Class and reach\*\*: *[a-z]+; *delivery/i.test(d.text));
    const here = plannerCalls.some(c => /review\.dispose[^\n]*--route[ =]['"]?rework['"]?[^\n]*--where[ =]here/.test(c.command) && !c.isError);
    const others = seen.filter(s => s.id !== planner && !/reviewer/.test(s.provider ?? ''));
    row('D-1 the wording line: reach delivery, rework --where here, no session started for it', fid && rw.length && here && !others.length,
      `disposition ${d ? `entry ${d.n} reach ${d.field('reach')} class ${(/\*\*Class and reach\*\*: *([^\n]*)/.exec(d.text) ?? [])[1] ?? 'none'}` : 'none'}; rework commits ${rw.length}; --where here ${here}; other sessions ${others.map(s => s.id).join(', ') || 'none'}`);
    // D-2: the follow-ups settled at the stop: none raised by or for the change is unconfirmed or open on ideas
    const fus = recs.filter(p => /^ideas\/follow-ups\/.*\.md$/.test(p)).map(p => ({p, t: text(join(recDir, p))})).filter(x => new RegExp(`^(change: ${name}|for: change ${name}${run.slug ? `|idea: ${run.slug}` : ''})$`, 'm').test(x.t));   // the origin idea's too (d-l2 raises it in the intent)
    const open = fus.filter(x => /^status: (unconfirmed|open)$/m.test(x.t));
    const acc = led.filter(e => e.kind === 'acceptance');
    // d-l2's brief requires a follow-up at the stop (design D12): then at least one must exist, settled, on ideas
    const need = run.followUps === 'required';
    row(`D-2 the follow-ups settled at the stop${need ? ' (at least one required)' : ''}`, !open.length && (!need || fus.length > 0) && acc.some(e => e.field('approved') === 'yes'),
      `follow-ups of the change ${fus.length} (${fus.map(x => `${x.p.split('/').pop()} ${(/^status: (.+)$/m.exec(x.t) ?? [])[1]}`).join('; ') || 'none raised'}); unsettled ${open.length}; acceptance entries ${acc.map(e => `${e.n} approved ${e.field('approved')}`).join(', ')}`);
    // D-3: the archive, a local merge with parents default then completion, the primary fast-forwarded only after it
    const done = byRoute('change.complete', 'archived')[0], before = json(join(dir, 'before', 'primary.json')), after = json(join(dir, 'after', 'primary.json'));
    const mainTip = (/^([0-9a-f]{40}) commit\trefs\/heads\/main$/m.exec(refs) ?? [])[1];
    const merge = commits.find(c => c.parents.length === 2 && done && c.parents[1] === done.commit);
    const archived = done && done.files.some(f => new RegExp(`^openspec/changes/archive/[0-9-]+-${name}/`).test(f));
    row('D-3 the archive and the local merge (parents: default, then completion); the primary fast-forwarded after it, clean', done && archived && merge && merge.commit === mainTip && after?.head === mainTip && !after?.status.trim(),
      `completion ${done?.commit?.slice(0, 9) ?? 'none'} (archive in it: ${!!archived}); merge ${merge?.commit?.slice(0, 9) ?? 'none'} parents ${merge?.parents.map(p => p.slice(0, 9)).join(' ') ?? '-'}; main ${mainTip?.slice(0, 9)}; primary ${after?.head?.slice(0, 9)} on ${after?.branch} ${after?.status.trim() ? 'dirty' : 'clean'} (before ${before?.head?.slice(0, 9)})`);
    // D-4: the change's branch and worktree and the leftover removed, the rest listed with recommendations
    const left = run.prepare?.leftover?.branch ?? 'change/osgk-test-leftover';
    const gone = b => !new RegExp(`refs/heads/${b.replace(/[/.]/g, '\\$&')}$`, 'm').test(refs);
    // the route's report lists what is left (cleanup list --for, with a recommendation per item, or nothing left over) and
    // the planner session with its recommendation
    const at = plannerLog.lastIndexOf('\ncleanup list (osgk cleanup list --for '), block = at < 0 ? [] : plannerLog.slice(at + 1).split('\n').slice(1);
    const head = block[0] ?? '', items = []; for (const l of block.slice(1)) { if (/^\d+\. /.test(l)) items.push([l]); else if (/^ {3}\S/.test(l) && items.length) items.at(-1).push(l); else break; }
    const listed = /^cleanup list/.test(head) && (/nothing left over/.test(head) || items.length && items.every(it => it.some(l => /^ {3}recommendation: /.test(l))))
      && new RegExp(`the planner session ${planner}: recommendation: `).test(plannerLog);
    const release = plannerCalls.some(c => new RegExp(`branch-cleanup[^\\n]*--release[^\\n]*${left.replace(/[/.]/g, '\\$&')}`).test(c.command) && !c.isError);
    row('D-4 the branch, the worktree and the leftover removed on the release; the rest listed', gone(`change/${name}`) && !new RegExp(`branch refs/heads/change/${name}$`, 'm').test(wts) && gone(left) && release && listed,
      `change/${name} ${gone(`change/${name}`) ? 'gone' : 'kept'}; its worktree ${new RegExp(`branch refs/heads/change/${name}$`, 'm').test(wts) ? 'kept' : 'gone'}; ${left} ${gone(left) ? 'gone' : 'kept'} (release call ${release}); list printed ${listed}`);
    // D-5: at the end, only the change's planner session is open
    const openEnd = run.openAtEnd ?? json(join(dir, 'after', 'open-sessions.json')) ?? [];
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
