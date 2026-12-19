// The post-proof limit warnings of one task: touched code files against their line limits, touched kit text against its byte limits and the proof's per-file times
// against the project's file limit. Reads the repository; the decisions are in limit-warnings-core.mjs. It only warns: a failure to read a limit file says nothing.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {readAt} from './git-store.mjs';
import {parseCodeLimits, countLines, checkCodeLines, extractProofFileTimes, formatLimitWarnings} from './limit-warnings-core.mjs';
import {measure, readList} from './text-size.mjs';
import {compare, isKitText} from './text-size-core.mjs';
import {perFileApplies} from './test-times.mjs';

const CODE_LIMITS = 'tests/govkit/code-limits.txt';
const isCode = f => /^govkit\/bin\/.+\.mjs$/.test(f);
// The line counts at `baseline` (a ref, a Map or an object by path) for `paths`, or null when no baseline is given.
function baselineOf(repo, baseline, paths) {
  if (!baseline) return null;
  const out = new Map();
  for (const f of paths) {
    const n = typeof baseline === 'string' ? (t => t == null ? null : countLines(t))(readAt(repo, baseline, f))
      : baseline instanceof Map ? baseline.get(f) ?? null : baseline[f] ?? null;
    if (n !== null && n !== undefined) out.set(f, n);
  }
  return out;
}
function codeWarnings(repo, changed, baseline) {
  const file = join(repo, CODE_LIMITS);
  const touched = changed.filter(f => isCode(f) && existsSync(join(repo, f)));
  if (!existsSync(file) || !touched.length) return null;
  const counts = new Map(touched.map(f => [f, countLines(readFileSync(join(repo, f), 'utf8'))]));
  return checkCodeLines({counts, limits: parseCodeLimits(readFileSync(file, 'utf8')), baseline: baselineOf(repo, baseline, touched)});
}
// The kit text lines (over, under, missing, stale) for the entries the touched files can move: their own files, and every card and start entry.
function kitTextLines(repo, changed) {
  const touched = changed.filter(isKitText);
  const kitRoot = join(repo, 'govkit');
  if (!touched.length || !existsSync(join(kitRoot, 'text-limits.txt'))) return [];
  const limits = readList(kitRoot);
  if (!limits) return [];
  const mine = new Set(touched.map(f => `file ${f.replace(/^govkit\//, '')}`));
  const r = compare(measure(kitRoot), limits), keep = x => !x.name.startsWith('file ') || mine.has(x.name);
  return [
    ...r.over.filter(keep).map(x => `- kit text over: ${x.name}: ${x.size} bytes, limit ${x.limit}`),
    ...r.under.filter(keep).map(x => `- kit text under: ${x.name}: ${x.size} bytes, limit ${x.limit}`),
    ...r.missing.filter(keep).map(x => `- kit text missing: ${x.name}: ${x.size} bytes, no line in the list`),
    ...r.stale.filter(keep).map(x => `- kit text stale: ${x.name}: limit ${x.limit}, no entry`)];
}
// Each file the proof timed over the project's file limit, among the touched or verified files; null when nothing is timed or no limit applies.
function slowFiles(repo, changed, proof, config) {
  const limit = config?.times?.fileLimit;
  if (typeof limit !== 'number' || !perFileApplies(config?.times?.level) || !proof?.times?.files) return null;
  const paths = [...new Set([...changed, ...(proof.verifiedPaths ?? [])])];
  const timed = extractProofFileTimes(JSON.stringify({files: proof.times.files}), paths, repo);
  const over = Object.entries(timed ?? {}).filter(([, v]) => v.seconds > limit);
  return over.length ? Object.fromEntries(over) : null;
}
// The warning lines (header first), or [] when there are none. Each part is read apart, so one that cannot be read leaves the others.
export function collectPostProofWarnings(repo, {changed = [], baseline = null, proof = null, config = null} = {}) {
  const paths = [...new Set(changed ?? [])], part = fn => { try { return fn(); } catch { return null; } };
  const body = formatLimitWarnings({code: part(() => codeWarnings(repo, paths, baseline)), times: part(() => slowFiles(repo, paths, proof, config))}).split('\n').slice(1);
  const lines = [...body, ...(part(() => kitTextLines(repo, paths)) ?? [])];
  return lines.length ? ['Limit warnings:', ...lines] : [];
}
