// reviewer-dispatch's library (change change-write-and-planning-review, design D6, D7): the isolation decision, the guards
// before a start, the packet built from structured fields only, the snapshot the post-check compares, and dispatch.json.
// Node built-ins only. Refusals are Errors whose message is `<code> (<class>): <text>`.
import {readFileSync, writeFileSync, mkdirSync, existsSync, renameSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {parseRecord, serializeEntry, get, numberOf, body, sectionSha, LINE_MARKER} from './records.mjs';
import {ideasRead} from './state.mjs';
import {load} from './framework.mjs';
import {renderCard} from './render.mjs';
import {listFollowUps, renderList} from './follow-ups.mjs';
import {requestRoot, GUARDED_PATHS, hostSession, findSessionFile, readEntries, currentBranch, replyFrom} from './session-adapter.mjs';
import {reviewBaseline} from './git-changes.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const BEGIN = '<<<OSGK REVIEW RESULT BEGIN>>>', END = '<<<OSGK REVIEW RESULT END>>>';
export const RIGORS = ['Verification', 'Focused', 'Deep', 'Adversarial'], COVERAGES = ['new', 'bounded', 'effectively new', 'unbounded'];
const ISOLATING_RIGOR = ['Focused', 'Deep', 'Adversarial'];
export const OWNER_REQUESTS = ['isolated', 'in-context'];
export class Refusal extends Error {}
const refuse = (code, cls, text) => new Refusal(`${code} (${cls}): ${text}`);
const git = (dir, args, soft = false) => { const r = spawnSync('git', ['-C', dir, ...args], {encoding: 'utf8', maxBuffer: 1 << 28}); if (r.status !== 0 && !soft) throw new Error(`git ${args.join(' ')}: ${r.stderr.trim()}`); return r.status === 0 ? r.stdout : null; };
const ledgerPath = name => `openspec/changes/${name}/ledger.md`;
const isNone = v => !v || /^none\b/i.test(String(v).trim());

// The review actions reviewer-dispatch serves (C4 D6; C5 D8), and what each reviews against.
export const REVIEWS = ['review.planning', 'review.delivery'];
// The change ledger: the committed entries (HEAD) and the drafted review entry of review.planning or review.delivery (in the
// worktree, route pending); `action` is the drafted entry's.
export function ledgerOf(wt, name) {
  const committed = parseRecord(git(wt, ['cat-file', 'blob', `HEAD:${ledgerPath(name)}`], true) ?? '').entries;
  let now; try { now = parseRecord(readFileSync(join(wt, ledgerPath(name)), 'utf8')).entries; } catch { now = []; }
  const seen = new Set(committed.map(numberOf));
  const drafted = now.filter(e => !seen.has(numberOf(e)) && get(e, 'kind') === 'review' && REVIEWS.includes(get(e, 'action')));
  const last = drafted.at(-1) ?? null;
  return {committed, drafted: last, action: last ? get(last, 'action') : null};
}
// The drafted first line: coverage and rigor from the header, the reviewed commit and the baseline from the section
// "Coverage and rigor" (`reviewed commit: <sha>`, `baseline: <sha>`). null fields when unreadable.
export function firstLine(entry) {
  if (!entry) return null;
  return {entry: numberOf(entry), coverage: get(entry, 'coverage')?.trim() ?? null, rigor: get(entry, 'rigor')?.trim() ?? null, reviewed: sectionSha(entry, 'reviewed commit'), baseline: sectionSha(entry, 'baseline')};
}
// The plan commit: the newest commit on change/<name> made by the route `plan written`.
export function planCommit(repo, name) {
  const out = git(repo, ['log', '--format=%H%x00%B%x01', `refs/heads/change/${name}`], true) ?? '';
  for (const c of out.split('\x01')) { const [h, msg] = c.trim().split('\0'); if (h && /^Osgk-Route: plan written$/m.test(msg ?? '')) return h; }
  return null;
}
// The two commits a review entry names in its "Coverage and rigor" section (task 12.4): the plan commit for a plan review (both
// lines), the delivery commit and the review baseline for a delivery review. Throws baseline-unreadable (blocked), naming the cause.
export function reviewCommits(repo, name, action) {
  const unreadable = why => Object.assign(new Error(`baseline-unreadable (blocked): the reviewed commit and the baseline of change ${name}'s ${action} entry cannot be read: ${why}. Take the blocked route, naming this cause. Nothing was written.`), {code: 1});
  if (action === 'review.planning') { const plan = planCommit(repo, name); if (!plan) throw unreadable(`change/${name} has no plan written commit`); return {reviewed: plan, baseline: plan}; }
  let b; try { b = reviewBaseline(repo, name); } catch (e) { throw unreadable(e.message.split('\n')[0]); }
  if (!b.delivery) throw unreadable(`change/${name} has no tasks done commit`);
  return {reviewed: b.delivery, baseline: b.baseline};
}
const sameCommit = (repo, a, b) => { const r = x => git(repo, ['rev-parse', '--verify', '--quiet', `${x}^{commit}`], true)?.trim(); return !!a && !!b && r(a) === r(b); };

// The decision (review.isolation): {isolate, reasons, first} or a Refusal isolation-undecidable. The model never decides it.
export function decide({repo, wt, name, ownerRequest = null}) {
  const {committed, drafted, action} = ledgerOf(wt, name), f = firstLine(drafted), what = action === 'review.delivery' ? 'delivery' : 'plan';
  const undecidable = why => refuse('isolation-undecidable', 'blocked', `${why}. The isolation cannot be decided, so the review does not start (fail closed): correct the drafted review entry's first line and run reviewer-dispatch again.`);
  if (!f) throw undecidable(`no drafted review entry of review.planning or review.delivery is in ${ledgerPath(name)} in ${wt}`);
  if (!COVERAGES.includes(f.coverage) || !RIGORS.includes(f.rigor) || !f.reviewed || !f.baseline) throw undecidable(`the first line of entry ${f.entry} cannot be read (coverage ${f.coverage ?? 'missing'}, rigor ${f.rigor ?? 'missing'}, reviewed commit ${f.reviewed ?? 'missing'}, baseline ${f.baseline ?? 'missing'})`);
  const plan = planCommit(repo, name);
  let delivery = null, paths = [];
  if (action === 'review.delivery') {
    let b; try { b = reviewBaseline(repo, name); } catch (e) { throw undecidable(`the review baseline cannot be read: ${e.message.split('\n')[0]}`); }
    if (!sameCommit(repo, f.baseline, b.baseline)) throw undecidable(`the baseline ${f.baseline} is not the review baseline ${b.baseline.slice(0, 9)} (${b.baselineFrom})`);
    if (!b.delivery || !sameCommit(repo, f.reviewed, b.delivery)) throw undecidable(`the reviewed commit ${f.reviewed} is not the delivery commit ${b.delivery ? b.delivery.slice(0, 9) : '(none: no tasks done commit)'}`);
    delivery = b.delivery; paths = b.paths;
  } else if (!plan || !sameCommit(repo, f.baseline, plan)) throw undecidable(`the baseline ${f.baseline} is not the plan commit ${plan ? plan.slice(0, 9) : '(none: no plan written commit on change/' + name + ')'}`);
  const reasons = [];
  if (!committed.some(e => get(e, 'kind') === 'review' && get(e, 'action') === action) && ISOLATING_RIGOR.includes(f.rigor)) reasons.push(`the first ${what} review of the change, at rigor ${f.rigor}`);
  // the latest effectively new disposition, when a meaning commit followed it on the change's branch and no review of this action came since
  const en = committed.filter(e => get(e, 'kind') === 'review disposition' && get(e, 'coverage')?.trim() === 'effectively new').at(-1);
  if (en && f.coverage === 'effectively new') {
    const first = (git(repo, ['log', '--reverse', '--format=%H', '-G', `^entry: ${numberOf(en)}$`, `refs/heads/change/${name}`, '--', ledgerPath(name)], true) ?? '').split('\n').find(Boolean);
    const log = first ? git(repo, ['log', '--reverse', '--format=%H%x00%B%x01', `${first}..refs/heads/change/${name}`], true) ?? '' : '';
    const meaning = log.split('\x01').map(c => c.trim().split('\0')).find(([h, msg]) => h && /^Osgk-Route: meaning written$/m.test(msg ?? ''))?.[0];
    const reviews = es => es.filter(e => get(e, 'kind') === 'review' && get(e, 'action') === action).length;
    if (meaning && reviews(parseRecord(git(repo, ['show', `${meaning}:${ledgerPath(name)}`], true) ?? '').entries) === reviews(committed)) reasons.push(`the latest effectively new disposition (entry ${numberOf(en)}) was followed by a meaning commit, with no ${what} review since`);
  }
  // the owner's request, by the flag and never by words: `isolated` isolates, `in-context` wins over every reason
  if (ownerRequest === 'isolated') reasons.push('the owner asked for the review');
  const isolate = reasons.length > 0 && ownerRequest !== 'in-context';
  if (isolate && f.coverage === 'unbounded') throw undecidable(`coverage is unbounded, and an isolating reason holds (${reasons.join('; ')})`);
  return {isolate, reasons: isolate ? reasons : [], setAside: ownerRequest === 'in-context' ? reasons : [], first: f, plan, committed, action, delivery, paths};
}

// dispatch.json, under the request root of the change. {dispatches: [{baseline, reference, state, …}]}
export const dispatchDir = (name, env = process.env) => join(requestRoot(env), `dispatch-${name}`);
export const dispatchFile = (name, env) => join(dispatchDir(name, env), 'dispatch.json');
export function readDispatch(name, env) { try { return JSON.parse(readFileSync(dispatchFile(name, env), 'utf8')); } catch { return {dispatches: []}; } }
export function writeDispatch(name, data, env) {
  const f = dispatchFile(name, env); mkdirSync(dirname(f), {recursive: true, mode: 0o700});
  writeFileSync(f + '.tmp', JSON.stringify(data, null, 2) + '\n', {mode: 0o600}); renameSync(f + '.tmp', f);
}
// The guards before a start (D6). Throws a Refusal.
export function guards({name, d, env}) {
  const open = readDispatch(name, env).dispatches.find(x => x.state === 'open' && x.baseline === d.first.baseline);
  if (open) throw refuse('reviewer-exists', 'stop', `dispatch ${open.reference} for baseline ${open.baseline.slice(0, 9)} is open (started ${open.started}); continue it with: osgk reviewer-dispatch ${name} --poll`);
}

// What the dispatch itself knows, written into the drafted review entry's `## Isolation` section after any text there (task 12.5).
export function writeIsolationFacts({wt, name, lines}) {
  const {drafted} = ledgerOf(wt, name); if (!drafted) return false;
  const file = join(wt, ledgerPath(name)), text = readFileSync(file, 'utf8'), at = text.lastIndexOf(`\nentry: ${numberOf(drafted)}\n`);
  if (at < 0) return false;
  const h = text.indexOf('\n## Isolation\n', at); if (h < 0) return false;
  const from = h + '\n## Isolation\n'.length, rest = text.slice(from), end = rest.search(/^## |^---$/m), sec = end < 0 ? rest : rest.slice(0, end), after = end < 0 ? '' : rest.slice(end);
  writeFileSync(file, `${text.slice(0, from)}${sec.replace(/\s+$/, '')}${sec.trim() ? '\n' : ''}${lines.join('\n')}\n${after ? '\n' + after : ''}`);
  return true;
}

// Task 3.2 (decision 2): the review lines the reviewer's validated result gives. One `### <step> · <what>` section per numbered line that
// names a step, in card order, written into the drafted review entry's `## Lines` after any section already there (never over one). A
// line whose token (`<step> · pass`, `corrected` or `open`) is pass is the short form; any other is written in full as its token says
// (open when the token is missing or not one of the three) with the reviewer's text and LINE_MARKER, for the agent to complete. The
// entry's header `result` is set from the lines. Returns {pass, corrected, open} or null (nothing written).
export {LINE_MARKER};
export function reviewLinesFrom(text, steps) {
  const out = []; let cur = null;
  for (const l of String(text).split('\n')) {
    const m = /^\s*(\d+)[.)]\s+(.*)$/.exec(l);
    if (m) {
      const idx = steps.map((s, k) => [l.indexOf(s), k]).filter(([i]) => i >= 0).sort((a, b) => a[0] - b[0])[0];
      cur = idx ? {n: Number(m[1]), step: steps[idx[1]], order: idx[1], rest: l.slice(l.indexOf(steps[idx[1]]) + steps[idx[1]].length), extra: []} : null;
      if (cur) out.push(cur);
    } else if (cur && l.trim()) cur.extra.push(l.trim());
  }
  return out.sort((a, b) => a.order - b.order || a.n - b.n).map(x => {
    const t = /^\s*·\s*([A-Za-z-]+)\b[\s:.,;-]*/.exec(x.rest), token = t && ['pass', 'corrected', 'open'].includes(t[1].toLowerCase()) ? t[1].toLowerCase() : null;
    const said = [t ? x.rest.slice(t[0].length) : x.rest.replace(/^[\s:·.,;-]+/, ''), ...x.extra].join(' ').replace(/\s+/g, ' ').trim();
    return {step: x.step, n: x.n, token: token ?? 'open', tokenGiven: !!token, said};
  });
}
export function writeReviewLines({wt, name, text, steps}) {
  const {drafted} = ledgerOf(wt, name); if (!drafted) return null;
  const lines = reviewLinesFrom(text, steps); if (!lines.length) return null;
  const file = join(wt, ledgerPath(name)), whole = readFileSync(file, 'utf8'), at = whole.lastIndexOf(`\nentry: ${numberOf(drafted)}\n`);
  if (at < 0) return null;
  const endAt = (() => { const i = whole.indexOf('\n---\n', at + 1); return i < 0 ? whole.length : i; })();
  let entry = whole.slice(at, endAt);
  const reviewed = sectionSha(drafted, 'reviewed commit') ?? 'the reviewed commit', of = get(drafted, 'of') ?? 'the entry',
    clip = (t, k) => (t.length > k ? `${t.slice(0, k - 1).trimEnd()}…` : t);
  const have = new Set([...entry.matchAll(/^### (.+)$/gm)].map(m => m[1].trim()));
  const sections = []; const count = {pass: 0, corrected: 0, open: 0};
  for (const x of lines) {
    const what = clip((x.said.split(/(?<=[.;:])\s/)[0] || 'checked in the isolated review').replace(/[.;:]$/, ''), 100), head = `${x.step} · ${what}`;
    if (have.has(head)) continue;
    have.add(head); count[x.token]++;
    sections.push(x.token === 'pass'
      ? `### ${head}\nof: ${of}\n- **Result**: pass at ${reviewed}, against ${x.said ? clip(x.said, 300) : 'the review step\'s references'}\n`
      : `### ${head}\nof: ${of}\n- **Step and product**: ${x.step} at ${reviewed}; the reviewer's line ${x.n}\n- **Reference**: the review step's references (the review packet's review steps)\n- **Result**: ${x.token}${x.tokenGiven ? '' : ' (the reviewer gave no valid token: read as open)'} ${x.said}\n${LINE_MARKER}\n`);
  }
  if (!sections.length) return null;
  const block = sections.join('\n'), li = entry.indexOf('\n## Lines\n');
  if (li < 0) entry = `${entry.replace(/\s+$/, '')}\n\n## Lines\n${block}`;
  else {
    const from = li + '\n## Lines\n'.length, rest = entry.slice(from), end = rest.search(/^## /m), sec = end < 0 ? rest : rest.slice(0, end), after = end < 0 ? '' : rest.slice(end);
    entry = `${entry.slice(0, from)}${sec.trim() ? sec.replace(/\s+$/, '') + '\n\n' : ''}${block}${after ? '\n' + after : ''}`;
  }
  const result = count.open ? 'open' : count.corrected ? 'corrected' : 'pass';
  entry = entry.replace(/^result: .*$/m, `result: ${result}`);
  writeFileSync(file, whole.slice(0, at) + entry + (entry.endsWith('\n') ? '' : '\n') + whole.slice(endAt).replace(/^\n(?=---)/, ''));
  return count;
}

// The reviewer reads files only (pi-reviewer: read, grep, find, ls): it cannot run git. So what it reviews against that lives only in
// git is written as plain files beside the packet, fresh for each dispatch: the whole ideas branch at its tip (every idea's intent,
// sequence, research and ledger, and the follow-ups), and for a delivery review the diff from the baseline to the delivery commit.
// Fails closed: a review whose records cannot be written does not start.
export function materialize({repo, d, dir}) {
  const failed = why => refuse('records-unwritten', 'blocked', `${why}; the reviewer cannot read what it reviews against, so it is not started. Correct the cause and run reviewer-dispatch again.`);
  rmSync(dir, {recursive: true, force: true}); mkdirSync(dir, {recursive: true, mode: 0o700});
  let ideas = null; try { ideas = ideasRead(repo); } catch (e) { throw failed(`the ideas branch cannot be read: ${e.message.split('\n')[0]}`); }
  const out = {dir, ideas: null, diff: null};
  if (ideas) {
    const root = join(dir, 'ideas-branch'), list = git(repo, ['ls-tree', '-r', '-z', '--name-only', ideas.tip], true);
    if (list === null) throw failed(`the ideas branch's tree at ${ideas.tip.slice(0, 9)} cannot be listed`);
    for (const f of list.split('\0').filter(Boolean)) {
      const r = spawnSync('git', ['-C', repo, 'cat-file', 'blob', `${ideas.tip}:${f}`], {maxBuffer: 1 << 28});
      if (r.status !== 0) throw failed(`ideas:${f} at ${ideas.tip.slice(0, 9)} cannot be read`);
      mkdirSync(dirname(join(root, f)), {recursive: true}); writeFileSync(join(root, f), r.stdout);
    }
    out.ideas = {root, tip: ideas.tip};
  }
  if (d.action === 'review.delivery') {
    const text = git(repo, ['diff', d.first.baseline, d.delivery], true);
    if (text === null) throw failed(`the diff from ${d.first.baseline} to ${d.delivery.slice(0, 9)} cannot be made`);
    out.diff = join(dir, 'delivery.diff'); writeFileSync(out.diff, text);
  }
  return out;
}

// K3 D3: the packet's part "The idea's intent and research": the change's source idea as its origin entry names it, the idea's latest
// intent entry in full, and each research entry as its heading, summary and the file that holds it in full. One line when the change has
// no source idea and no ideas branch exists.
export function ideaPart({repo, committed, files = null}) {
  const origin = committed.find(e => get(e, 'kind') === 'origin'), slug = String(origin ? get(origin, 'idea') ?? '' : '').trim();
  const where = files?.ideas ? `The ideas branch at commit ${files.ideas.tip} is written as plain files in ${files.ideas.root}: every idea's records are in ${join(files.ideas.root, 'ideas')}/<idea>/ (idea.md holds the intent and any sequence, research.md the research, ledger.md the idea's ledger), and the follow-ups in ${join(files.ideas.root, 'follow-ups')}/.` : null;
  if (!slug || isNone(slug)) return ['none: this change has no source idea', where].filter(Boolean).join('\n\n');
  if (!files?.ideas) return '';   // no readable copy of the source idea's records: the packet is incomplete (fail closed)
  const rel = f => `ideas/${slug}/${f}`, abs = f => join(files.ideas.root, rel(f));
  const read = f => { try { return readFileSync(abs(f), 'utf8'); } catch { return null; } };
  const entries = f => { const t = read(f); try { return t ? parseRecord(t).entries : []; } catch { return []; } };
  const intent = entries('idea.md').filter(e => get(e, 'kind') === 'intent').at(-1), research = entries('research.md');
  return [`source idea: ${slug}. ${where} Read this idea's records in ${join(files.ideas.root, 'ideas', slug)}/.`,
    intent ? `the latest intent entry, in full (${abs('idea.md')}):\n\n${serializeEntry(intent).trim()}` : `no intent entry could be read for idea ${slug} (${abs('idea.md')})`,
    research.length ? `research entries, each in full in ${abs('research.md')} (open any that bears on a review step):\n${research.map(e => `- entry ${numberOf(e)} · ${get(e, 'kind')}: summary: ${get(e, 'summary') ?? 'none'}`).join('\n')}` : 'research entries: none recorded'].join('\n\n');
}

// The packet, from structured fields only, in D6's six parts and K3 D3's seventh. Throws packet-incomplete when a part is empty.
export function buildPacket({repo, name, d, files = null, feedback = null, doc = load(KIT), followUps = null}) {
  const card = renderCard(doc, 'review.worker', join(KIT, 'templates'), {}).replace(/<!-- slot: [^>]*-->\n?/g, '').trim();
  const delivery = d.action === 'review.delivery', a = doc.actions.find(x => x.id === (delivery ? 'review.delivery' : 'review.planning'));
  const steps = a.steps.filter(s => s.type === 'review' || s.type === 'judge').filter(s => s.label !== 'execute-now-or-hold');
  const fu = followUps ?? (() => { try { const l = listFollowUps({repo, filters: {newIdea: true}}); return l.length ? renderList(l) : 'none: no aligned proposed idea is recorded'; } catch (e) { return `the list cannot be read: ${e.message.split('\n')[0]}`; } })();
  const parts = [
    ['The review contract', `${card}\n\nWrite your result between these two lines, and nothing else between them:\n${BEGIN}\n${END}\nThe result is numbered lines, one per review step and one per finding, each naming its step. Put the step's name and its result right after the number, as \`<step> · pass\`, \`<step> · corrected\` or \`<step> · open\`, then what you checked and against what; the reviewing session turns each line into a review line.`],
    ['The review', (delivery ? [`review kind: delivery`, `change: ${name}`, `branch: change/${name}`, `delivery commit: ${d.delivery}`, `baseline: ${d.first.baseline}`, `reviewed commit: ${d.first.reviewed}`,
      files?.diff ? `the diff from the baseline to the delivery commit, in full: ${files.diff}` : '', `paths changed between them (${d.paths.length}):`, ...d.paths.map(x => `- ${x}`)]
      : [`review kind: plan`, `change: ${name}`, `branch: change/${name}`, `plan commit: ${d.plan}`, `baseline: ${d.first.baseline}`, `reviewed commit: ${d.first.reviewed}`]).join('\n')],
    ["The idea's intent and research", ideaPart({repo, committed: d.committed, files})],
    ['The review steps', steps.map((s, i) => `${i + 1}. ${s.label}: ${s.text}\n   Against: ${(s.against ?? []).map(x => `${x.id} › ${x.entry}`).join(', ') || 'none named'}`).join('\n\n')],
    ['Coverage and rigor', `coverage: ${d.first.coverage}\nrigor: ${d.first.rigor}`],
    ['Aligned proposed ideas', fu],
    ['Owner feedback', feedback === null ? 'none was passed' : feedback],
  ];
  const empty = parts.filter(([, t]) => !String(t ?? '').trim()).map(([h]) => h);
  if (delivery && !files?.diff) empty.push('delivery diff file');
  if (empty.length || steps.length === 0) throw refuse('packet-incomplete', 'stop', `the packet has no ${empty.length ? empty.join(', ') : 'review steps'}; no reviewer is started without each part`);
  return {text: parts.map(([h, t], i) => `# ${i + 1}. ${h}\n\n${t}`).join('\n\n') + '\n', parts: parts.map(([h]) => h), steps: steps.map(s => s.label)};
}

// The snapshot the post-check compares (D6 step 3): HEAD, every ref, the index, status, the worktree list and local config.
export function snapshot(wt) {
  const r = args => git(wt, args, true) ?? '<unreadable>';
  return {head: r(['rev-parse', 'HEAD']).trim(), refs: r(['for-each-ref', '--format=%(refname) %(objectname)']), index: r(['ls-files', '--stage']),
    status: r(['status', '--porcelain=v1', '--untracked-files=all']), worktrees: r(['worktree', 'list', '--porcelain']), config: r(['config', '--local', '--list'])};
}
export const snapshotDiff = (a, b) => Object.keys(a).filter(k => a[k] !== b[k]);

// ---- Waiting, saving, checking, closing (D6 steps 1 to 6) ----
export const LIMITS = env => ({
  call: Number(env.OSGK_DISPATCH_CALL_MS) || 10 * 60000,      // one dispatch call waits up to ten minutes
  grace: Number(env.OSGK_DISPATCH_GRACE_MS) || 600000,       // the stall rule applies after the first 600 seconds
  stall: Number(env.OSGK_DISPATCH_STALL_MS) || 5 * 60000,     // a log that has not grown for 5 minutes
  timeout: Number(env.OSGK_DISPATCH_TIMEOUT_MS) || 60 * 60000, // still running at 60 minutes
  step: Number(env.OSGK_DISPATCH_STEP_MS) || 5000,
});
export const MAX_RESULT = 60000;
export const CONTAINMENT = 'Containment limit: the reviewer is read-only by Paseo\'s provider configuration (pi-reviewer) plus the post-check, not a sandbox. The post-check cannot see writes outside the repository. The test guard does not load in a reviewer session: its tools (read, grep, find, ls) cannot write, run commands or reach a network or another host, but they can read files outside the checkout; the guarded-path flag detects such a read after the fact and does not prevent it.';
// The paths the test guard refuses, as `~`, `$HOME` or absolute.
export const guardedPaths = home => [
  ...GUARDED_PATHS.flatMap(p => [`~/${p}`, `$HOME/${p}`, `\${HOME}/${p}`, ...(home ? [`${home.replace(/\/$/, '')}/${p}`] : [])])];
export function flagPaths(log, home) {
  const hits = new Set();
  for (const line of String(log).split('\n')) for (const g of guardedPaths(home)) if (line.includes(g)) hits.add(`${g} in: ${line.trim().slice(0, 160)}`);
  return [...hits];
}
// The reviewer's final message, read from the host's text log of the session (reasoning included). The log is `[User] <packet>`, then the final
// message's text untagged, then the reviewer's reasoning from its first `[Thought] ` line on (35 saved reviewer logs all have that
// shape). Reasoning can quote the marker pair, so it is never read as the result. A log that starts with `[User] ` is read only
// when it starts with that prompt exactly; otherwise null (fail closed: the prompt cannot be told from the message).
export function finalText(log, packet = null) {
  let s = String(log ?? '');
  if (s.startsWith('[User] ')) {
    const pre = packet === null ? null : `[User] ${String(packet).replace(/\n+$/, '')}`;
    if (pre === null || !s.startsWith(pre)) return null;
    s = s.slice(pre.length);
  }
  const t = /(^|\n)\[Thought\] /.exec(s);
  return t ? s.slice(0, t.index) : s;
}
// True when the final message holds a complete pair of markers: the only state in which a review result is collected.
// The reviewer's final message as its session record holds it (task 3.1): the text of the last assistant message, so that an earlier
// message's pair, or reasoning that quotes one, is never read as the result. Null when the record cannot be found or read, and the
// text log is read as before.
export function recordReply(ref, env = process.env) {
  try { const file = findSessionFile(ref, hostSession(ref, env).place ?? null, env); return file ? replyFrom(currentBranch(readEntries(file))) : null; } catch { return null; }
}
export function hasResultPair(log, packet = null, reply = null) {
  const s = reply !== null ? reply : finalText(log, packet), b = s === null ? -1 : s.lastIndexOf(BEGIN);
  return b >= 0 && s.indexOf(END, b + BEGIN.length) >= 0;
}
// The result: the text between the newest pair of markers in the final message. {ok, text} or {ok: false, code, detail}.
export function extract(log, packet = null, reply = null) {
  const s = reply !== null ? reply : finalText(log, packet);
  if (s === null) return {ok: false, code: 'result-missing', detail: 'the log\'s prompt does not match the packet, so the final message cannot be told from it'};
  if (!s.trim()) return {ok: false, code: 'result-missing', detail: 'the reviewer\'s final message is empty'};
  const b = s.lastIndexOf(BEGIN), e = b < 0 ? -1 : s.indexOf(END, b + BEGIN.length);
  if (b < 0 || e < 0) return {ok: false, code: 'result-markers-missing', detail: `the final message has ${b < 0 ? `no ${BEGIN}` : `no ${END} after the last ${BEGIN}`}`};
  const text = s.slice(b + BEGIN.length, e).replace(/^\n/, '').replace(/\n$/, '');
  if (!text.trim()) return {ok: false, code: 'result-blank', detail: 'the text between the markers is blank'};
  if (text.length > MAX_RESULT) return {ok: false, code: 'result-oversized', detail: `${text.length} characters, over ${MAX_RESULT}`};
  return {ok: true, text};
}
// The format: numbered lines, each naming a step; every step has a line.
export function validate(text, steps) {
  const lines = text.split('\n').filter(l => /^\s*\d+[.)]\s/.test(l)), problems = [];
  for (const l of lines) if (!steps.some(s => l.includes(s))) problems.push(`a line names no step: ${l.trim().slice(0, 120)}`);
  for (const s of steps) if (!lines.some(l => l.includes(s))) problems.push(`no line for the step ${s}`);
  if (!lines.length) problems.push('no numbered line');
  return problems;
}
