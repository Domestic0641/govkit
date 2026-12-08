// What the work on a target used, read from the route commits' trailers, and what it costs at list prices (docs/completion.md,
// "Cost"). Nothing here writes. Node built-ins only.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {git, commitOf} from './git-store.mjs';
import {parseReadableYaml} from './yaml.mjs';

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

const whole = n => { const x = Math.floor(Number(n)); return Number.isFinite(x) && x > 0 ? x : 0; };
export const usageLine = ({model, input, output, cached}) => `model=${String(model ?? '').replace(/[^A-Za-z0-9._\/:-]/g, '_') || '_'};in=${whole(input)};out=${whole(output)};cached=${whole(cached)}`;
export function parseUsage(line) {
  const m = /^model=([^;\s]+);in=(\d+);out=(\d+);cached=(\d+)$/.exec(String(line ?? '').trim());
  return m ? {model: m[1], input: Number(m[2]), output: Number(m[3]), cached: Number(m[4])} : null;
}

// {usd, tokens: {input, output, cached}, unpriced: [models]}. A model is looked up by its last path segment.
export function costOf(usages, prices) {
  const tokens = {input: 0, output: 0, cached: 0}, unpriced = [];
  let usd = 0, priced = 0;
  for (const u of usages ?? []) {
    if (!u) continue;
    tokens.input += whole(u.input); tokens.output += whole(u.output); tokens.cached += whole(u.cached);
    const name = String(u.model ?? '').split('/').at(-1), p = prices?.models?.[name];
    if (!p || [p.input, p.output, p['cache-read']].some(x => typeof x !== 'number')) { if (!unpriced.includes(u.model)) unpriced.push(u.model); continue; }
    usd += (whole(u.input) * p.input + whole(u.output) * p.output + whole(u.cached) * p['cache-read']) / 1e6;
    priced++;
  }
  return {usd: priced ? usd : null, tokens, unpriced};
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

const n = x => x.toLocaleString('en-US');
const days = (from, to) => (Date.parse(to) - Date.parse(from)) / 86_400_000;
// One line: the cost so far, the models with no price, and whether the price table is old.
export function costLine(cost, prices, {today} = {}) {
  const t = cost?.tokens ?? {input: 0, output: 0, cached: 0};
  if (!cost || (t.input + t.output + t.cached === 0 && !cost.unpriced?.length)) return 'cost so far: not recorded';
  const usd = cost.usd === null ? 'unknown' : `about $${cost.usd.toFixed(2)}`;
  let line = `cost so far: ${usd} at list prices (${n(t.input)} tokens in, ${n(t.output)} out, ${n(t.cached)} cached; cache-write tokens are not reported by the launcher and are not counted)`;
  if (cost.unpriced?.length) line += ` · no price for ${cost.unpriced.join(', ')}`;
  const now = today ?? new Date().toISOString().slice(0, 10);
  if (prices?.date && days(prices.date, now) > 60) line += ` · the price table is dated ${prices.date}, older than 60 days`;
  return line;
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
