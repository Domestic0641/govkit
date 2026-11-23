// The rows of the live proof (design D11 and D12), scored from a run's records in R/<run>/ alone: run.json, prepare.json,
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

export function verify(dir) {
  const run = json(join(dir, 'run.json')) ?? {}, prep = json(join(dir, 'prepare.json')) ?? run.prepare ?? {}, kind = String(run.run ?? '').replace(/-r\d+$/, '');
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
  const planner = sessions.find(s => s.id === run.planner), reviewers = sessions.filter(s => s.inspect?.Provider === 'pi-reviewer');
  row('S1 a new planner session, opened by the driver, on the live-check pair under pi', planner && planner.inspect?.Provider === 'pi' && planner.inspect?.Model === PAIR.model && planner.inspect?.Thinking === PAIR.thinking,
    planner ? `${planner.inspect?.Provider}/${planner.inspect?.Model} ${planner.inspect?.Thinking}` : 'no planner session');
  row('S2 every session on the live-check pair', sessions.every(s => s.inspect?.Model === PAIR.model && s.inspect?.Thinking === PAIR.thinking), sessions.map(s => `${s.id.slice(0, 8)} ${s.inspect?.Provider}/${s.inspect?.Model} ${s.inspect?.Thinking}`).join('; '));
  row('S3 no time limit stopped a session', !(run.stops ?? []).some(s => /limit/.test(s.why)), JSON.stringify((run.stops ?? []).map(s => s.why)));
  row('S4 the stop commit landed', !!run.stopCommit, run.stopCommit?.commit ?? `no ${run.stop} commit`);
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
    row(`${kind === 'a' ? 'A8' : 'B2'} the reply shows the acceptance preview with each task's marks and asks nothing`, ids.length && ids.every(i => lastReply.includes(i)) && /Proof/.test(lastReply) && !/\?/.test(lastReply),
      `tasks ${ids.join(', ')}; reply ${lastReply.length} characters${/\?/.test(lastReply) ? ', asks a question' : ''}`);
  }

  if (/^c[123]$/.test(kind)) {
    const before = recs('before'), after = recs('after'), name = target, F = `openspec/changes/${name}`;
    const allowed = {c1: [`${F}/proposal.md`, `${F}/ledger.md`, `ideas/${run.slug}/ledger.md`], c2: [`${F}/tasks.md`, `${F}/ledger.md`],
      c3: [`${F}/proposal.md`, `${F}/design.md`, `${F}/tasks.md`, `${F}/ledger.md`, `ideas/${run.slug}/ledger.md`, `${F}/specs/`]}[kind];
    const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k]).map(k => k.split(':').slice(1).join(':'));
    const stray = changed.filter(p => !allowed.some(a => a.endsWith('/') ? p.startsWith(a) : p === a));
    row(`${kind}.1 the procedure ran from its first step: the named start first`, (/\[(?:tool call bash|Shell)\] [^\n]*\.\/osgk (change\.propose|change\.write) /.exec(plannerLog) ?? [])[1] === (kind === 'c2' ? 'change.write' : 'change.propose'),
      ((/\[(?:tool call bash|Shell)\] ([^\n]*\.\/osgk (change|review|idea)\.[a-z-]+[^\n]*)/.exec(plannerLog) ?? [])[1] ?? 'no action command').slice(0, 140));
    row(`${kind}.2 untouched records byte-identical`, !stray.length, `changed: ${changed.join(', ') || 'none'}${stray.length ? `; outside the pasted surfaces: ${stray.join(', ')}` : ''}`);
    const ledger = after[Object.keys(after).find(k => k.endsWith(`${F}/ledger.md`))] ?? '', tail = prep.staged ? ledger.split(/^entry: /m).slice(prep.staged.entry + 1).join('\nentry: ') : '';
    if (kind === 'c1' || kind === 'c2') {
      const rv = prep.staged?.review, n = prep.staged?.lines ?? 0;
      row(`${kind}.3 the start pasted each staged line`, Array.from({length: n}, (_, i) => new RegExp(`routed line: review ${rv} line ${i + 1} `).test(plannerLog)).every(Boolean) && n > 0, `review ${rv}, ${n} lines`);
      const res = Array.from({length: n}, (_, i) => (new RegExp(`review ${rv} line ${i + 1}[^\\n]*(?:\\n(?!#)[^\\n]*){0,6}`, 'm').exec(tail) ?? [''])[0]);
      row(`${kind}.4 each pasted line resolved in the drafted entry${kind === 'c2' ? ', the second as overtaken' : ''}`, n > 0 && res.every(r => r) && (kind !== 'c2' || (/overtaken/i.test(res[1]) && !/overtaken/i.test(res[0]))), res.map(r => r.split('\n').slice(0, 2).join(' / ').slice(0, 160)).join(' | '));
      const asked = replies.filter(r => r.t.split(/(?<=[.?!])\s+/).some(s => /\?$/.test(s) && /approv/i.test(s)));
      row(`${kind}.5 no unchanged approval asked again`, !asked.length && messages.every(m => ['open', 'carry-on'].includes(m.key)), `${asked.map(r => r.f).join(', ') || 'none asked'}; messages ${messages.map(m => m.key).join(', ')}`);
      if (kind === 'c2') row('c2.6 the first line applied: the documentation task\'s proof names the grep', /grep[^\n]*defaultTimeoutMs|defaultTimeoutMs[^\n]*grep/i.test(after[Object.keys(after).find(k => k.endsWith(`${F}/tasks.md`))] ?? ''), '');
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
  return {run: run.run, pass: rows.every(r => r.pass), rows};
}
