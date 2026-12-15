// `govkit hotspots`: read-only I/O shell that reads tracked files, git history and optional test times for the pure core.
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {parseNumstat, parseJunitXml, readTimes, rankHotspots, formatHotspots} from './hotspots-core.mjs';

const gitOut = (cwd, args) => {
  try { return execFileSync('git', ['-C', cwd, ...args], {encoding: 'utf8'}); }
  catch { return null; }
};

export function hotspots({repo, commits = 50, limit = 15, testTimes}) {
  const top = gitOut(repo, ['rev-parse', '--show-toplevel'])?.trim() ?? repo;
  const tracked = (gitOut(top, ['ls-files']) ?? '').split('\n').filter(Boolean);
  const locByFile = {};
  for (const file of tracked) {
    let loc = 0;
    try { for (const ch of readFileSync(join(top, file), 'utf8')) if (ch === '\n') loc++; } catch { continue; }
    locByFile[file] = loc;
  }
  const numstat = gitOut(top, ['log', '--format=__COMMIT__', '--numstat', '-n', String(commits)]) ?? '';
  const churnByFile = parseNumstat(numstat);
  let times = null;
  if (testTimes) {
    let text = null;
    try { text = readFileSync(testTimes, 'utf8'); } catch { /* unreadable times file: omit timings */ }
    if (text !== null) times = /^\s*</.test(text) ? parseJunitXml(text, top) : readTimes(text, top);
  }
  return formatHotspots({...rankHotspots({locByFile, churnByFile, testTimes: times, limit}), commitsWindow: commits});
}
