// The stop commit (cutover-proof task 7.4b): scoring stops at the commit that archives the change on the default branch.
// The driver records it in run.json as `stopCommit` ({commit, date (the commit's committer date, ISO), at}) on both sides.
// verify.mjs, measure.mjs and command-scan.mjs read the records and the session calls through the clip below, so that work
// done after the archive (a planner that goes on editing, a later review) changes no row, measure or scan hit. What the clip
// leaves out is listed by `laterOf` and printed, not scored.
// A session event is kept when its timestamp is no later than the end of the stop commit's second (git's date has one-second
// resolution, and the archive command's own result arrives just after its commit); a tool result is kept with its call.
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';

const readJson = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
export const stopOf = dir => { const s = readJson(join(dir, 'run.json'))?.stopCommit; return s?.commit && s?.date && Number.isFinite(Date.parse(s.date)) ? s : null; };
export const cutoffMs = stop => Date.parse(stop.date) + 999;
export const runDirOf = file => dirname(dirname(file));      // R/<run>/sessions/<id>.jsonl -> R/<run>
// The lines of a session file as [line, kept] pairs. Lines with no timestamp (or no stop commit) are kept.
export function clipLines(file) {
  const lines = readFileSync(file, 'utf8').split('\n'), stop = stopOf(runDirOf(file)), out = [], keptCalls = new Set(), droppedCalls = new Set();
  for (const line of lines) {
    if (!line.trim() || !stop) { out.push([line, true]); continue; }
    let e; try { e = JSON.parse(line); } catch { out.push([line, true]); continue; }
    const m = e?.type === 'message' ? e.message : null, t = Date.parse(e?.timestamp ?? '');
    const ids = m?.role === 'assistant' ? (m.content ?? []).filter(c => c?.type === 'toolCall').map(c => c.id) : [];
    let keep = !Number.isFinite(t) || t <= cutoffMs(stop);
    if (m?.role === 'toolResult' && (keptCalls.has(m.toolCallId) || droppedCalls.has(m.toolCallId))) keep = keptCalls.has(m.toolCallId);
    for (const id of ids) (keep ? keptCalls : droppedCalls).add(id);
    out.push([line, keep]);
  }
  return out;
}
export const clippedText = file => clipLines(file).filter(x => x[1]).map(x => x[0]).join('\n');
// The commits of after/commits.json: those up to and including the stop commit, and those after it.
export function clipCommits(dir, commits) {
  const stop = stopOf(dir); if (!stop || !Array.isArray(commits)) return {scored: commits, later: []};
  const keep = c => c.commit === stop.commit || !(Date.parse(c.date) > Date.parse(stop.date));
  return {scored: commits.filter(keep), later: commits.filter(c => !keep(c))};
}
// What the clip leaves out, for the report: the commits after the stop, and the calls of each session after it.
export function laterOf(dir) {
  const stop = stopOf(dir); if (!stop) return null;
  const commits = clipCommits(dir, readJson(join(dir, 'after', 'commits.json'))).later.map(c => ({commit: String(c.commit).slice(0, 9), date: c.date, route: (/^Osgk-Route: (.+)$/m.exec(c.message ?? '') ?? [])[1] ?? null}));
  const sd = join(dir, 'sessions'), sessions = {};
  if (existsSync(sd)) for (const f of readdirSync(sd).filter(f => f.endsWith('.jsonl'))) {
    const dropped = clipLines(join(sd, f)).filter(x => !x[1]).map(x => { try { const m = JSON.parse(x[0]).message; return m?.role === 'assistant' ? (m.content ?? []).filter(c => c?.type === 'toolCall').length : 0; } catch { return 0; } });
    const n = dropped.reduce((a, b) => a + b, 0); if (n || dropped.length) sessions[f.slice(0, -6)] = {linesAfter: dropped.length, callsAfter: n};
  }
  return {stopCommit: stop.commit, date: stop.date, commits, sessions};
}
