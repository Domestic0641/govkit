// The rows of one run, read from its records in R/<run>/ alone (design D8; tasks 8.3 and 8.4). verify(dir) returns
// {run, pass, rows: [{row, pass, detail}], times}. It reads run.json, reset-check.txt, hidden-grep.txt,
// messages.jsonl, observations.jsonl, after/commits.json, after/session-find.json, after/records/ and sessions/*.jsonl.
// `times` holds the two returns' times for Live 3 (task 8.4): recorded, not rows.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const text = (dir, f) => { try { return readFileSync(join(dir, f), 'utf8'); } catch { return ''; } };
const json = (dir, f) => { try { return JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch { return null; } };
const lines = (dir, f) => text(dir, f).split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const content = c => Array.isArray(c) ? c.map(x => x.text ?? '').join('') : String(c ?? '');
// The user messages and tool results of a copied session file.
function sessionOf(dir, id) {
  const f = join(dir, 'sessions', `${id}.jsonl`);
  const es = existsSync(f) ? readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean) : [];
  return {
    user: es.filter(e => e.type === 'message' && e.message?.role === 'user').map(e => ({t: e.timestamp, text: content(e.message.content)})),
    results: es.filter(e => e.type === 'message' && e.message?.role === 'toolResult').map(e => ({t: e.timestamp, text: content(e.message.content)})),
    calls: es.filter(e => e.type === 'message' && e.message?.role === 'assistant').flatMap(e => (e.message.content ?? []).filter(b => b.type === 'toolCall').map(b => ({t: e.timestamp, cmd: b.arguments?.command ?? JSON.stringify(b.arguments)}))),
    states: es.filter(e => e.type === 'custom' && e.customType === 'osgk.session').map(e => e.data),
  };
}

export function verify(dir) {
  const run = json(dir, 'run.json'), rows = [], times = {};
  const row = (name, pass, detail = '') => rows.push({row: name, pass: !!pass, detail});
  if (!run) return {run: null, pass: false, rows: [{row: 'the run is recorded', pass: false, detail: 'no run.json'}]};
  const slug = run.slug, target = `idea-${slug}`;
  // Readiness
  const rc = text(dir, 'reset-check.txt');
  row('R1 T was reset and checked before the run', rc && !/^FAIL/m.test(rc), rc.split('\n').filter(l => l.startsWith('FAIL')).join('; '));
  row('R2 the hidden grep found nothing in T', existsSync(join(dir, 'hidden-grep.txt')) && !text(dir, 'hidden-grep.txt').trim(), text(dir, 'hidden-grep.txt').trim());
  // The sessions, as observed
  const obs = lines(dir, 'observations.jsonl'), latest = new Map();
  for (const o of obs) for (const s of o.sessions) latest.set(s.id, {...latest.get(s.id), ...s, labels: s.labels ?? latest.get(s.id)?.labels});
  const all = [...latest.values()], states = new Map(all.map(s => [s.id, sessionOf(dir, s.id)]));
  const profileOf = s => s.labels?.['osgk-profile'] ?? states.get(s.id)?.states.findLast(x => x.profile)?.profile ?? null;
  // the harness's labels when it reports them; else the session's stored state (Paseo's inspect carries no labels)
  const stateOf = s => states.get(s.id)?.states.findLast(x => x.profile) ?? null;
  const targetOf = s => s.labels?.['osgk-target'] ?? (stateOf(s)?.label?.target ? stateOf(s).label.target.replace(' ', '-') : null);
  const unitOf = s => stateOf(s)?.unit ?? s.name?.match(/unit (\S+)/)?.[1] ?? null;
  const planners = all.filter(s => profileOf(s) === 'planner');
  const workers = all.filter(s => profileOf(s) === 'worker' && targetOf(s) === target);
  // C: one planner session for the idea, the one the driver started, through the action command and session find
  row('C1 one planner session in the whole run, the one the driver started', planners.length === 1 && planners[0].id === run.planner, `planner sessions seen: ${planners.map(s => s.id).join(', ') || 'none'}`);
  const pl = states.get(run.planner) ?? {calls: [], results: [], user: [], states: []};
  const viaAction = pl.states.some(x => x.label?.target === `idea ${slug}` && x.profile === 'planner');
  row('C2 the planner session took the idea through the real action command', pl.calls.some(c => new RegExp(`osgk idea\\.intent ${slug}`).test(c.cmd)) && viaAction, `calls of idea.intent: ${pl.calls.filter(c => /idea\.intent/.test(c.cmd)).length}; labelled for the idea: ${viaAction}`);
  const find = json(dir, 'after/session-find.json');
  row('C3 session find names that one planner session at the end', find?.planner === run.planner, `find: ${find ? find.planner : text(dir, 'after/session-find.json').slice(0, 200)}`);
  // The research complete commit
  const commits = json(dir, 'after/commits.json') ?? [];
  const rcm = commits.filter(c => /^Osgk-Route: research complete$/m.test(c.message));
  const ctx = rcm[0]?.message.match(/^Osgk-Context: (.+)$/m)?.[1] ?? null;
  const research = text(dir, `after/records/ideas-branch/ideas/${slug}/research.md`);
  const reports = (research.match(/^kind: report$/gm) ?? []).length;
  const unitsLeft = rcm[0] ? rcm[0].files.filter(f => f.startsWith(`ideas/${slug}/research/`)) : [];
  if (run.form === 'apart') {
    row('A1 two research workers for the idea, each on its own unit', workers.length === 2 && new Set(workers.map(unitOf).filter(Boolean)).size === 2, `workers: ${workers.map(s => `${s.id} unit ${unitOf(s)}`).join('; ') || 'none'}`);
    const firstWorker = Math.min(...workers.map(s => Date.parse(obs.find(o => o.sessions.some(x => x.id === s.id))?.t ?? '9999')));
    // A2's window is the row's own words: from the first worker's start until both are back and research is done,
    // that is, the later of the last worker's return route and the planner's tool result that names the research complete commit.
    const returnAt = w => Math.min(...(states.get(w.id)?.results ?? []).filter(r => /^apart: return \S+/m.test(r.text)).map(r => Date.parse(r.t)));
    const sha = rcm[0]?.commit ?? null, plRes = pl.results;
    const rcAt = sha ? Date.parse((plRes.find(r => r.text.includes(`committed ${sha}`)) ?? plRes.find(r => r.text.includes(sha.slice(0, 7))))?.t ?? NaN) : NaN;
    const lastReturn = workers.length ? Math.max(...workers.map(returnAt)) : NaN;
    const windowEnd = Math.max(Number.isFinite(lastReturn) ? lastReturn : Infinity, Number.isFinite(rcAt) ? rcAt : Infinity);
    const sends = lines(dir, 'messages.jsonl'), after = sends.filter(m => Date.parse(m.t) > firstWorker && Date.parse(m.t) <= windowEnd);
    const iso = x => Number.isFinite(x) ? new Date(x).toISOString() : 'open';
    row('A2 no owner message was sent while the workers were out', workers.length && after.length === 0, `window ${iso(firstWorker)} to ${iso(windowEnd)}; messages in it: ${after.map(m => m.key).join(', ') || 'none'}`);
    // a worker returned when its return route printed `apart: return <delivered|queued|reopened|started-fresh>`
    const returns = workers.filter(w => (states.get(w.id)?.results ?? []).some(r => /^apart: return (delivered|queued|reopened|started-fresh)\b/m.test(r.text))).length;
    const got = pl.user.filter(u => /^\[osgk session return\]/m.test(u.text)).length;
    row('A3 both workers returned and the planner received the returns', returns === 2 && got >= 1, `workers that ran the return route: ${returns}; return packets in the planner: ${got}`);
    row('A4 research complete commits both units\' reports and the Osgk-Context line', rcm.length === 1 && /^research\.execute fresh ×2, \S/.test(ctx ?? '') && reports >= 2 && !unitsLeft.length,
      `commits: ${rcm.length}; Osgk-Context: ${ctx}; report entries: ${reports}; unit files committed: ${unitsLeft.join(', ') || 'none'}`);
  } else {
    row('H1 no worker session', workers.length === 0, `workers: ${workers.map(s => s.id).join(', ') || 'none'}`);
    row('H2 research complete commits the report and the Osgk-Context line', rcm.length === 1 && /^research\.execute here ×1, \S/.test(ctx ?? '') && reports >= 1 && !unitsLeft.length,
      `commits: ${rcm.length}; Osgk-Context: ${ctx}; report entries: ${reports}; unit files committed: ${unitsLeft.join(', ') || 'none'}`);
  }
  // Live 3's closed run: the planner closed while both workers were out, brought back once, no fresh one
  if (run.closedPlanner) {
    row('X1 the driver closed the planner session while both workers were out', run.closedPlanner.result === 'closed' && run.closedPlanner.workersOut.length === 2, JSON.stringify(run.closedPlanner));
    // each worker's return route prints `apart: return <result> [<reference>]`
    const kinds = workers.flatMap(w => (states.get(w.id)?.results ?? []).map(r => r.text.match(/^apart: return (\S+)/m)?.[1]).filter(Boolean));
    row('X2 the closed planner session was reopened once, and no fresh one started', kinds.filter(k => k === 'reopened').length === 1 && !kinds.includes('started-fresh') && !kinds.includes('left-in-records') && planners.length === 1,
      `return results: ${kinds.join(', ') || 'none'}`);
    for (const w of workers) {
      const r = (states.get(w.id)?.calls ?? []).find(c => /osgk research\.execute --route ['"]?return/.test(c.cmd));
      const f = obs.flatMap(o => o.sessions.filter(s => s.id === w.id).flatMap(s => s.files)).find(x => x.f === 'returned');
      times[w.id] = {returnCall: r?.t ?? null, returnedFile: f?.mtime ?? null};
    }
  }
  return {run: run.run, pass: rows.every(r => r.pass), rows, times};
}
