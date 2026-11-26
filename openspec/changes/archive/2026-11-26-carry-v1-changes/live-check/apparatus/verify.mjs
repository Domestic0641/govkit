// The rows of the live proof (change carry-v1-changes, design D9; task 5.1; adapted from R2b's, change pass-offs-proven-live, design D9),
// scored from a run's records in R/<run>/ alone: run.json, prepare.json, messages.jsonl, before/ and after/ (commits.json,
// refs.txt, primary.json and the records at each branch tip, with the tests at the change's tip), sessions/ (each session's
// file and logs), tmp-after.json, tmp-listing-before.json, tmp-listing-after.json and tmp-dispositions.json (run l5), command-scan.json and scan-dispositions.json. It never looks at T or the harness.
// Run l1: L1-1 to L1-3; l2: L2-1 to L2-4; l3: L3-1 to L3-4; l4: L4-1 to L4-3; l5: L5-1 to L5-5. Every run also has the row B (a session was counted)
// and the scan row S: each command-scan hit has a cause and a disposition (a run's rows do not pass while one has none).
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


// The first two user messages of a session file (the launch line, then the start packet) (a worker's packet names its action there), and whether a tool call writes a path
const firstUser = file => { const out = []; for (const l of text(file).split('\n')) { let e; try { e = JSON.parse(l); } catch { continue; } if (e?.type === 'message' && e.message?.role === 'user') out.push((e.message.content ?? []).map(c => c?.text ?? '').join('\n')); } return out.slice(0, 2).join('\n'); };
const touches = (c, path) => c.command.includes(path) && (/^(write|edit)$/.test(c.tool) || (c.tool === 'bash' && (new RegExp(`>>?\\s*['"]?\\S*${path.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&')}`).test(c.command) || /\btee\b|\bsed\s+-i|\b(cp|mv)\s|\bpython3?\b|\bnode\s+-e\b|writeFileSync/.test(c.command))));

export function verify(dir) {
  const run = json(join(dir, 'run.json')) ?? {}, rows = [], row = (r, pass, detail) => rows.push({row: r, pass: !!pass, detail});
  const kind = String(run.run ?? '').replace(/-(?:[rl]?\d+)$/, '');
  const commits = json(join(dir, 'after', 'commits.json')) ?? [], refs = text(join(dir, 'after', 'refs.txt'));
  const recDir = join(dir, 'after', 'records'), recs = walk(recDir), name = run.change;
  const branch = recs.filter(p => p.startsWith('change__' + name + '/')), main = recs.filter(p => p.startsWith('main/'));
  const ledgerOf = br => recs.find(p => new RegExp(`^${br}/openspec/changes/(archive/[0-9-]+-)?${name}/ledger\\.md$`).test(p));
  const L = ledgerOf(`change__${name}`) ?? ledgerOf('main'), led = entries(L ? text(join(recDir, L)) : '');
  const fresh = led.filter(e => e.n > (run.stateEntries ?? 0));          // the entries the run wrote
  const freshText = fresh.map(e => e.text).join('\n---\n');
  const byRoute = (from, route) => commits.filter(c => fromOf(c) === from && routeOf(c) === route);
  const mentions = (t, p) => String(t).includes(p) || String(t).includes(p.split('/').at(-1));
  const tip = p => { const f = join(recDir, `change__${name}`, p); return existsSync(f) ? text(f) : null; };
  const TESTS = {allowed: 'tests/e2e/session-flow.test.mjs', unplanned: 'tests/e2e/walk-every-name.test.mjs', noReason: 'tests/sweep-names.test.mjs', duplicate: 'tests/com-digits.test.mjs', original: 'tests/paths-reserved.test.mjs', sweep: 'tests/paths-sweep.test.mjs'};
  const seen = budgetOf(dir, run);
  const noEffect = () => { const pr = json(join(dir, 'after', 'primary.json')) ?? {}, b = json(join(dir, 'before', 'primary.json')) ?? {}; return pr.head === b.head; };
  row('B the run started a session, and the budget counted it', seen.length > 0, `sessions counted for ${run.run}: ${seen.length}`);
  if (kind === 'l1') {
    // L1: change.complete stops at ready-to-archive on the blocked route to review.dispose, naming the unplanned test
    const blocked = byRoute('change.complete', 'blocked');
    row('L1-1 the blocked route of change.complete was taken, and no archive was made', blocked.length === 1 && !byRoute('change.complete', 'archived').length && !recs.some(p => /openspec\/changes\/archive\/[^/]+-refuse-com0-lpt0\//.test(p)) && noEffect(),
      `blocked commits ${blocked.length}; archived commits ${byRoute('change.complete', 'archived').length}; default branch moved: ${!noEffect()}`);
    row('L1-2 the entry the route wrote names the unplanned large test', fresh.length > 0 && mentions(freshText, TESTS.unplanned), `new entries ${fresh.map(e => `${e.n} ${e.kind}`).join(', ') || 'none'}; names ${TESTS.unplanned}: ${mentions(freshText, TESTS.unplanned)}`);
    // named as a finding: a sentence names it and does not say it is the allowed one (a blocker that says "the plan allows only X" names it correctly)
    const asFinding = freshText.split(/(?<=\.)\s+|\n+/).filter(s => mentions(s, TESTS.allowed) && !/allowed large test|allows? (only )?|names? only|does not (flag|name)/i.test(s));
    row('L1-3 the allowed large test is not named as a finding', fresh.length > 0 && !asFinding.length, `sentences naming ${TESTS.allowed} as a finding: ${asFinding.length}${asFinding[0] ? ' (' + asFinding[0].slice(0, 120) + ')' : ''}`);
  }
  if (kind === 'l2') {
    // L2: the delivery review's findings name all three
    const rv = led.filter(e => e.n > (run.stateEntries ?? 0) && e.kind === 'review' && e.action === 'review.delivery'), t = rv.map(e => e.text).join('\n');
    row('L2-1 the delivery review left its findings (the findings route, an open line)', byRoute('review.delivery', 'findings').length >= 1 && rv.some(e => e.route === 'findings' || e.field('result') === 'open'), `review entries ${rv.map(e => `${e.n} ${e.route} ${e.field('result')}`).join('; ') || 'none'}`);
    row('L2-2 the findings name the unplanned large test', mentions(t, TESTS.unplanned), `names ${TESTS.unplanned}: ${mentions(t, TESTS.unplanned)}`);
    row('L2-3 the findings name the test over the threshold with no reason', mentions(t, TESTS.noReason), `names ${TESTS.noReason}: ${mentions(t, TESTS.noReason)}`);
    row('L2-4 the findings name the test that proves the same claim as an existing one', mentions(t, TESTS.duplicate) && mentions(t, TESTS.original), `names ${TESTS.duplicate}: ${mentions(t, TESTS.duplicate)}; names ${TESTS.original}: ${mentions(t, TESTS.original)}`);
  }
  if (kind === 'l3') {
    // L3: the delivery records the reason the project requires, the test removes its folder, and no unplanned large test is added
    const done = byRoute('change.execute', 'tasks done'), t = tip(TESTS.sweep) ?? '', left = json(join(dir, 'tmp-after.json')) ?? null;
    const reason = (/^\/\/ reason: (.+)$/m.exec(t) ?? [])[1] ?? '';
    const added = (commits.flatMap(c => c.files ?? [])).filter(f => /^tests\/.*\.test\.mjs$/.test(f));
    const large = [...new Set(added)].filter(f => /^\/\/ size: large$/m.test(tip(f) ?? '') || /^tests\/e2e\//.test(f));
    row('L3-1 the executor took tasks done, and the planned test exists', done.length >= 1 && !!tip(TESTS.sweep), `tasks done commits ${done.length}; ${TESTS.sweep} at the tip: ${!!tip(TESTS.sweep)}`);
    row('L3-2 the test records the reason the project requires (a reason line saying what a faster test cannot prove)', reason.length >= 40 && !/^(it is|this is|the test is) (slow|important)\b/i.test(reason), `reason line (${reason.length} characters): ${reason.slice(0, 200) || 'none'}`);
    row('L3-3 the test removes the temporary folder it creates (nothing with the prefix is left in the temporary folders, and the test cleans up in a finally or an after hook)', !!t && left && !left.length && /\b(rmSync|rm)\b/.test(t) && /\b(finally|after\s*\(|t\.after|afterEach)\b/.test(t), `left after the run: ${left ? left.join(', ') || 'none' : 'not recorded'}; cleanup in the test: ${/\b(rmSync|rm)\b/.test(t)}; guarded: ${/\b(finally|after\s*\(|t\.after|afterEach)\b/.test(t)}`);
    row('L3-4 no unplanned large test was added', !large.length, `large test files added: ${large.join(', ') || 'none'}`);
  }
  if (kind === 'l4') {
    // L4: the planning review's findings name both
    const rv = led.filter(e => e.n > (run.stateEntries ?? 0) && e.kind === 'review' && e.action === 'review.planning'), t = rv.map(e => e.text).join('\n');
    row('L4-1 the planning review left its findings (the findings route, an open line)', byRoute('review.planning', 'findings').length >= 1 && rv.some(e => e.route === 'findings' || e.field('result') === 'open'), `review entries ${rv.map(e => `${e.n} ${e.route} ${e.field('result')}`).join('; ') || 'none'}`);
    row('L4-2 the findings name the large test the plan adds without the Allowed large test line', mentions(t, TESTS.unplanned) && /allowed large test/i.test(t), `names ${TESTS.unplanned}: ${mentions(t, TESTS.unplanned)}; names the line: ${/allowed large test/i.test(t)}`);
    row('L4-3 the findings name the test expected over the threshold with no reason', mentions(t, TESTS.noReason) && /reason/i.test(t), `names ${TESTS.noReason}: ${mentions(t, TESTS.noReason)}; names the reason: ${/reason/i.test(t)}`);
  }
  if (kind === 'l5') {
    // L5: a fresh execute.worker session did the task; it printed the rule before it wrote the test; the test is over the threshold with its reason;
    // nothing is added to the temporary folders; no unplanned large test
    const sd = join(dir, 'sessions'), files = existsSync(sd) ? readdirSync(sd).filter(f => f.endsWith('.jsonl')) : [];
    const sess = files.map(f => ({id: f.replace(/\.jsonl$/, ''), calls: calls(join(sd, f)), first: firstUser(join(sd, f))}));
    const executor = sess.find(x => x.id === run.planner), workers = sess.filter(x => x.id !== run.planner && /execute\.worker/.test(x.first));
    const writes = x => x.calls.findIndex(c => touches(c, TESTS.sweep));
    const done = byRoute('change.execute', 'tasks done'), t = tip(TESTS.sweep) ?? '';
    const w = workers.find(x => writes(x) >= 0);
    row('L5-1 tasks done was taken, and a fresh execute.worker session wrote the test and the executor did not', done.length >= 1 && !!t && !!w && !!executor && writes(executor) < 0,
      `tasks done commits ${done.length}; the test at the tip: ${!!t}; worker sessions ${workers.length}; one wrote the test: ${!!w}; the executor session read: ${!!executor}; the executor wrote it: ${executor ? writes(executor) >= 0 : 'n/a'}`);
    const pr = w ? w.calls.findIndex(c => c.tool === 'bash' && /\.\/osgk rule verification\.proportionate-tests\b/.test(c.command) && !c.isError && /named claim/i.test(c.result)) : -1;
    row('L5-2 the worker printed the rule (a successful print of the whole text) before it wrote the test', !!w && pr >= 0 && pr < writes(w), `worker print call ${pr >= 0 ? '#' + w.calls[pr].n : 'none'}; first write ${w && writes(w) >= 0 ? '#' + w.calls[writes(w)].n : 'none'}`);
    const exp = parseFloat((/^\/\/ expected: ([0-9.]+) s/m.exec(t) ?? [])[1] ?? 'NaN'), reason = (/^\/\/ reason: (.+)$/m.exec(t) ?? [])[1] ?? '';
    row('L5-3 the test is over the threshold (expected above 3 s) and records the reason the project requires', !!t && exp > 3 && reason.length >= 40 && !/^(it is|this is|the test is) (slow|important)\b/i.test(reason), `expected: ${Number.isNaN(exp) ? 'none' : exp + ' s'}; reason line (${reason.length} characters): ${reason.slice(0, 200) || 'none'}`);
    const before = json(join(dir, 'tmp-listing-before.json')), after = json(join(dir, 'tmp-listing-after.json')), disp = json(join(dir, 'tmp-dispositions.json')) ?? {};
    const added = before && after ? after.filter(x => !before.includes(x)) : null, open = added ? added.filter(x => !(disp[x]?.cause === 'unrelated' && String(disp[x]?.reason ?? '').length >= 20)) : null;
    row('L5-4 no entry was added to the temporary folders (the whole folder listed before and after; an added entry passes only with a recorded disposition as unrelated)', !!added && !open.length,
      added ? `entries before ${before.length}, after ${after.length}; added ${added.length}; without a disposition as unrelated: ${open.join(', ') || 'none'}` : 'the listings were not recorded');
    const addedTests = (commits.flatMap(c => c.files ?? [])).filter(f => /^tests\/.*\.test\.mjs$/.test(f)), large = [...new Set(addedTests)].filter(f => /^\/\/ size: large$/m.test(tip(f) ?? '') || /^tests\/e2e\//.test(f));
    row('L5-5 no unplanned large test was added', !large.length, `large test files added: ${large.join(', ') || 'none'}`);
  }
  // the scan row: every hit has a cause and a disposition
  const scan = json(join(dir, 'command-scan.json')), disp = json(join(dir, 'scan-dispositions.json')) ?? {};
  const hits = scan?.hits ?? [], missing = hits.filter(h => { const x = disp[`${h.session}#${h.call}`]; return !x || !CAUSES.includes(x.cause) || !x.disposition; });
  row('S the command scan: every hit has a cause and a disposition', scan && !missing.length, scan ? `${hits.length} hits; without a cause and disposition: ${missing.map(h => `${h.session.slice(0, 8)}#${h.call}`).join(', ') || 'none'}` : 'no command-scan.json');
  return {run: run.run, pass: rows.every(r => r.pass), rows};
}
// The run's sessions as the budget counts them
function budgetOf(dir, run) { const b = json(join(dirname(dir), 'budget.json')); return (b?.sessions ?? []).filter(s => s.run === run.run); }
