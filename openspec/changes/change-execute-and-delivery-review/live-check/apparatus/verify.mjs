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
    if (sec === 'tasks') out.tasks.push({id: m[1], level: (/ · Level: (.*?) · Isolated: /.exec(l) ?? [])[1] ?? 'none', isolated: (/ · Isolated: (.*)$/.exec(l) ?? [])[1] ?? 'none'});
    if (sec === 'owner') out.owner.push({id: m[1], text: m[2].replace(/ \(done item [^)]*\)$/, '').trim()});
  }
  return out;
}
// D17 item 2: each task appears in the reply with its marks as printed (its level, its isolation and any owner item).
// A task's marks are looked for in the reply's part about it: the lines from the one naming its number to the next task's.
export function missingMarks(pv, reply) {
  const lines = reply.split('\n'), ids = pv.tasks.map(t => t.id), miss = [];
  const near = id => { const re = new RegExp(`(^|[^\\d.])${esc(id)}(?![\\d])`); const i = lines.findIndex(l => re.test(l)); if (i < 0) return null;
    let j = i + 1; while (j < lines.length && !ids.some(o => o !== id && new RegExp(`(^|[^\\d.])${esc(o)}(?![\\d])`).test(lines[j]))) j++; return lines.slice(i, j).join('\n'); };
  const has = (part, v) => new RegExp(esc(v).replace(/\s+/g, '\\s+'), 'i').test(part);
  for (const t of pv.tasks) { const part = near(t.id); if (part === null) { miss.push(`${t.id} absent`); continue; }
    if (!has(part, t.level)) miss.push(`${t.id} level ${t.level}`); if (!has(part, t.isolated)) miss.push(`${t.id} isolated ${t.isolated}`); }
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
  if (!b5) row('S4 the stop commit landed', !!run.stopCommit, run.stopCommit?.commit ?? `no ${run.stop} commit`);
  const comp = json(join(dir, 'compaction.json')) ?? [];
  row('S5 the compaction observation is recorded', comp.length === (run.seen ?? []).length, comp.map(c => `${c.id.slice(0, 8)}: ${c.compactions.length ? c.compactions.map(x => `compacted after ${x.after} tool results`).join(', ') : 'no compaction'}`).join('; '));

  if (kind === 'a' || kind === 'b') {
    const pw = by('change.write', 'plan written'), rp = by('review.planning', kind === 'a' ? 'plan passed' : 'hold');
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
    const pv = preview(plannerLog), miss = missingMarks(pv, lastReply), asks = questions(lastReply);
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
