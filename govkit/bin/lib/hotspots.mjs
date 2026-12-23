// `govkit hotspots`: read-only I/O shell that reads tracked files, git history and optional test times for the pure core.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {git} from './git-store.mjs';
import {parseNumstat, parseJunitXml, readTimes, rankHotspots, formatHotspots, isCodePath} from './hotspots-core.mjs';

const gitOut = (cwd, args) => git(cwd, args, {soft: true});

export const hotspots = opts => formatHotspots(hotspotRanking(opts));

// The same ranking as data, leaving out the paths in `skip`.
export function hotspotRanking({repo, commits = 50, limit = 15, testTimes, skip = []}) {
  const top = gitOut(repo, ['rev-parse', '--show-toplevel'])?.trim() ?? repo;
  const tracked = (gitOut(top, ['ls-files']) ?? '').split('\n').filter(Boolean);
  const locByFile = {};
  for (const file of tracked) {
    if (!isCodePath(file) || skip.includes(file)) continue;
    let loc = 0;
    try { for (const ch of readFileSync(join(top, file), 'utf8')) if (ch === '\n') loc++; } catch { continue; }
    locByFile[file] = loc;
  }
  const numstat = gitOut(top, ['log', '--format=tformat:__COMMIT__', '--numstat', '-n', String(commits)]) ?? '';
  const churnByFile = Object.fromEntries(Object.entries(parseNumstat(numstat)).filter(([path]) => isCodePath(path)));
  let times = null;
  if (testTimes) {
    let text = null;
    try { text = readFileSync(testTimes, 'utf8'); } catch { /* unreadable times file: omit timings */ }
    if (text !== null) times = /^\s*</.test(text) ? parseJunitXml(text, top) : readTimes(text, top);
  }
  return {...rankHotspots({locByFile, churnByFile, testTimes: times, limit}), commitsWindow: commits};
}
