// What the work on a target used, read from the route commits' trailers, and what it costs at list prices (docs/completion.md,
// "Cost"). Nothing here writes. Node built-ins only.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {CHANGE_PREFIX, RECORDS_BRANCH} from './paths.mjs';
import {defaultOrHead} from './inputs.mjs';
import {planCostLineFrom} from './complete-core.mjs';
import {git, commitOf} from './git-store.mjs';
import {parseReadableYaml} from './yaml.mjs';
import {whole} from './usage-core.mjs';
export {costOf, costLine} from './usage-core.mjs';

const KEYS = ['input', 'output', 'cache-read', 'cache-write'];
// {models: {<name>: {input, output, 'cache-read', 'cache-write'}}, date, source} from config/prices.yaml (dollars per million tokens).
export function loadPrices(kitRoot) {
  const doc = parseReadableYaml(readFileSync(join(kitRoot, 'config', 'prices.yaml'), 'utf8')) ?? {}, models = {};
  for (const [name, p] of Object.entries(doc.models ?? {})) {
    models[name] = {};
    for (const k of KEYS) { const n = Number(p?.[k]); models[name][k] = Number.isFinite(n) ? n : null; }
  }
  return {models, date: doc.date == null ? null : String(doc.date), source: doc.source == null ? null : String(doc.source)};
}

export const usageLine = ({model, input, output, cached}) => `model=${String(model ?? '').replace(/[^A-Za-z0-9._\/:-]/g, '_') || '_'};in=${whole(input)};out=${whole(output)};cached=${whole(cached)}`;
export function parseUsage(line) {
  const m = /^model=([^;\s]+);in=(\d+);out=(\d+);cached=(\d+)$/.exec(String(line ?? '').trim());
  return m ? {model: m[1], input: Number(m[2]), output: Number(m[3]), cached: Number(m[4])} : null;
}

// Every usage in the Govkit-Usage and Govkit-Worker-Usage trailers of the commits on `refs` whose Govkit-Target is `target`; a commit
// reachable from several refs counts once (one `git log` over all of them lists it once).
export function usageOfTarget(repo, refs, target) {
  const have = (refs ?? []).filter(r => r && commitOf(repo, r) !== null);
  if (!have.length) return [];
  const out = git(repo, ['log', '--format=%H%x1f%B%x1e', '-F', `--grep=Govkit-Target: ${target}`, ...have, '--'], {soft: true}) ?? '', usages = [], seen = new Set();
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const id = piece.slice(0, at).trim(), lines = piece.slice(at + 1).split('\n').map(l => l.trim());
    if (seen.has(id) || !lines.includes(`Govkit-Target: ${target}`)) continue;
    seen.add(id);
    for (const l of lines) { const m = /^Govkit-(?:Worker-)?Usage: (.*)$/.exec(l), u = m && parseUsage(m[1]); if (u) usages.push(u); }
  }
  return usages;
}

// The result of a worker taken in, as the route's Govkit-Worker-Result trailer records it: the kind of work (the unit), the minutes from the worker's
// start to the end of its last turn as the host has them, and how the result came back (by the host's notice, by a timed check or by a later command).
// Only a result that came back is recorded, so the usual time of a kind leans low (hand-over.md, "The expected time").
export const CAME = ['notice', 'check', 'later'];
export const resultLine = ({kind, minutes, came}) => `kind=${String(kind).replace(/[^a-z-]/g, '')};minutes=${Math.round(Number(minutes) * 10) / 10};came=${CAME.includes(came) ? came : 'later'}`;
export function parseResult(line) {
  const m = /^kind=([a-z-]+);minutes=(\d+(?:\.\d+)?);came=(notice|check|later)$/.exec(String(line ?? '').trim());
  return m ? {kind: m[1], minutes: Number(m[2]), came: m[3]} : null;
}
// Every recorded result of `kind` in the history of the repository's local branches (a commit on several counts once), as [{kind, minutes, came}].
export function workerResultsIn(repo, kind) {
  const out = git(repo, ['log', '--branches', '--format=%H%x1f%B%x1e', '-F', `--grep=Govkit-Worker-Result: kind=${kind};`], {soft: true}) ?? '', found = [], seen = new Set();
  for (const piece of out.split('\x1e')) {
    const at = piece.indexOf('\x1f');
    if (at < 0) continue;
    const id = piece.slice(0, at).trim();
    if (seen.has(id)) continue;
    seen.add(id);
    for (const l of piece.slice(at + 1).split('\n')) { const m = /^Govkit-Worker-Result: (.*)$/.exec(l.trim()), r = m && parseResult(m[1]); if (r && r.kind === kind) found.push(r); }
  }
  return found;
}

// The plan's cost line from the usage trailers on its change branch, records and default branch.
// ---- cost
export function planCostLine(ctx, t) {
  const {repo, kitRoot} = ctx;
  const refs = [`refs/heads/${CHANGE_PREFIX}${t.name}`, `refs/heads/${RECORDS_BRANCH}`, defaultOrHead(repo)];
  const prices = loadPrices(kitRoot);
  return planCostLineFrom(usageOfTarget(repo, refs, t.label), prices);
}
