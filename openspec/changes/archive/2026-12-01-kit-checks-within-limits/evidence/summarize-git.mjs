// Summarizes a count-git.sh log with check-all's timings into a JSON file.
// Usage: node summarize-git.mjs <log> <timings.json> <out.json> <wall seconds> <exit code> [<baseline.json>]
// Per unit: seconds (check-all's own), git calls, the three busiest call sites (caller + git subcommand), and whether
// any call's environment resolved the pi session folder under the real HOME. With a baseline, also each unit's baseline calls.
import {readFileSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
const [log, timingsFile, out, wall, exit, baselineFile] = process.argv.slice(2);
const timings = JSON.parse(readFileSync(timingsFile, 'utf8'));
const base = baselineFile ? JSON.parse(readFileSync(baselineFile, 'utf8')) : null;
const units = {};
const home = homedir();
for (const line of readFileSync(log, 'utf8').split('\n')) {
  if (!line) continue;
  const [unit, sub, caller, sess] = line.split('\t');
  const u = units[unit.replace(/:$/, '')] ??= {calls: 0, sites: {}, realSessionFolder: false};
  u.calls++;
  const site = `${caller} › git ${sub}`;
  u.sites[site] = (u.sites[site] ?? 0) + 1;
  if (sess?.startsWith('default:') || sess?.startsWith(home)) u.realSessionFolder = true;
}
const groups = {};
for (const key of new Set([...Object.keys(timings), ...Object.keys(units)])) {
  const u = units[key] ?? {calls: 0, sites: {}, realSessionFolder: false};
  groups[key] = {
    seconds: timings[key] ?? null,
    gitCalls: u.calls,
    ...(base ? {baselineGitCalls: base.groups[key]?.gitCalls ?? null} : {}),
    topCallSites: Object.entries(u.sites).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([site, n]) => ({site, n})),
    realSessionFolder: u.realSessionFolder,
  };
}
const slowest = Object.entries(groups).filter(([, g]) => g.seconds !== null).sort((a, b) => b[1].seconds - a[1].seconds).slice(0, 10).map(([k]) => k);
const result = {
  wallSeconds: Number(wall), exitCode: Number(exit),
  groupCount: Object.keys(groups).length,
  totalGitCalls: Object.values(groups).reduce((t, g) => t + g.gitCalls, 0),
  tenSlowest: slowest,
  groupsResolvingRealSessionFolder: Object.entries(groups).filter(([, g]) => g.realSessionFolder).map(([k]) => k),
  groups,
};
writeFileSync(out, `${JSON.stringify(result, null, 2)}\n`);
console.log(`groups ${result.groupCount}, git calls ${result.totalGitCalls}, wall ${wall} s, exit ${exit}`);
console.log(`ten slowest: ${slowest.map(k => `${k} ${groups[k].seconds}s/${groups[k].gitCalls}`).join(', ')}`);
