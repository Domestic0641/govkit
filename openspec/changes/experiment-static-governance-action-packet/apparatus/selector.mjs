#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';

export const SNAPSHOT = '89153486f6068bc074bd4d303dc0b56a1eb0313b';
export const SEED = '54e146359edc1411ff2a134af1041fa0877b93493536a779232554f776e8c8d4';
const ROOT = 'openspec/changes/archive';
const METADATA_FILES = ['plan-review.md', 'evidence.md', 'findings.md', 'change-review.md'];

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}

function blob(path) {
  const result = spawnSync('git', ['show', `${SNAPSHOT}:${path}`], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  return result.status === 0 ? result.stdout : null;
}

function resolveCommit(abbrev) {
  const matches = git('rev-parse', `--disambiguate=${abbrev}`).trim().split('\n').filter(Boolean);
  if (matches.length !== 1 || git('cat-file', '-t', matches[0]).trim() !== 'commit') return null;
  return matches[0];
}

function completedLedger(text) {
  if (text === null) return false;
  const boxes = [...text.matchAll(/^\s*- \[([ xX])\]/gm)].map((match) => match[1]);
  return boxes.length > 0 && boxes.every((mark) => mark.toLowerCase() === 'x');
}

function allowedMetadataLines(text) {
  const headings = [];
  const result = [];
  for (const line of text.split('\n')) {
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      headings.length = level - 1;
      headings[level - 1] = heading[2];
      result.push({ headings: headings.filter(Boolean), label: null, line: line.trim() });
      continue;
    }
    const field = /^\s*-?\s*\*\*([^*]+):\*\*/.exec(line);
    if (field) {
      result.push({ headings: headings.filter(Boolean), label: field[1].trim(), line: line.trim() });
    }
  }
  return result;
}

function lifecycleOwner(heading) {
  if (/\bplan review\b/i.test(heading)) return null;
  if (/\bchange review\b/i.test(heading)) return 'Review';
  if (/\b(?:change execute|execute|execution|delivery)\b/i.test(heading)) return 'Execute';
  return null;
}

function classify(headings, label, line, full, subject) {
  const immediateHeading = label === null ? line.replace(/^#{1,6}\s+/, '') : headings.at(-1) ?? '';
  const owner = lifecycleOwner(immediateHeading);
  if (!owner) return [];
  const headingCarriesId = label === null;
  const checkpointField = label !== null && /\bcheckpoint\b/i.test(label) && !/\bcommit\b/i.test(label);
  const deliveryCheckpointField = label !== null && (
    /\bdelivery\b.*\b(?:working|final)\b.*\bcheckpoint\b/i.test(label)
    || (/\bdelivery\b/i.test(immediateHeading) && /\b(?:working|final)\b.*\bcheckpoint\b/i.test(label))
  );
  const review = owner === 'Review' && (checkpointField || headingCarriesId);
  const execute = owner === 'Execute'
    && ((/^execute:/i.test(subject) && (checkpointField || headingCarriesId)) || deliveryCheckpointField);
  return [execute ? 'Execute' : null, review ? 'Review' : null].filter(Boolean)
    .map((stratum) => ({ stratum, checkpoint: full }));
}

export function enumerate() {
  const paths = git('ls-tree', '-r', '--name-only', SNAPSHOT, ROOT).trim().split('\n').filter(Boolean);
  const archives = [...new Set(paths.map((path) => path.slice(ROOT.length + 1).split('/')[0]))].sort();
  const candidates = [];
  const reasonCounts = { INCOMPLETE_TASKS: 0, NO_QUALIFYING_CHECKPOINT: 0 };

  for (const archive of archives) {
    const prefix = `${ROOT}/${archive}`;
    if (!completedLedger(blob(`${prefix}/tasks.md`))) {
      reasonCounts.INCOMPLETE_TASKS += 1;
      continue;
    }
    const found = [];
    for (const file of METADATA_FILES) {
      const text = blob(`${prefix}/${file}`);
      if (text === null) continue;
      for (const { headings, label, line } of allowedMetadataLines(text)) {
        for (const match of line.matchAll(/(?<![0-9a-f])[0-9a-f]{7,40}(?![0-9a-f])/gi)) {
          const full = resolveCommit(match[0]);
          if (!full) continue;
          const subject = git('show', '-s', '--format=%s', full).trim();
          found.push(...classify(headings, label, line, full, subject));
        }
      }
    }
    const unique = new Map(found.map((item) => [`${item.stratum}:${item.checkpoint}`, item]));
    if (unique.size === 0) reasonCounts.NO_QUALIFYING_CHECKPOINT += 1;
    for (const item of unique.values()) candidates.push({ archive, ...item });
  }
  return { archiveCount: archives.length, candidates, reasonCounts };
}

function digest(candidate) {
  return createHash('sha256')
    .update(`${SEED}${candidate.archive}${candidate.stratum}${candidate.checkpoint}`)
    .digest('hex');
}

export function select(candidates) {
  const ranked = candidates.map((candidate) => ({ ...candidate, digest: digest(candidate) }))
    .sort((a, b) => [a.digest, a.archive, a.stratum, a.checkpoint].join('\0')
      .localeCompare([b.digest, b.archive, b.stratum, b.checkpoint].join('\0')));
  for (let a = 0; a < ranked.length; a += 1) {
    for (let b = a + 1; b < ranked.length; b += 1) {
      for (let c = b + 1; c < ranked.length; c += 1) {
        for (let d = c + 1; d < ranked.length; d += 1) {
          const group = [ranked[a], ranked[b], ranked[c], ranked[d]];
          if (new Set(group.map((item) => item.archive)).size !== 4) continue;
          if (new Set(group.map((item) => item.checkpoint)).size !== 4) continue;
          if (group.filter((item) => item.stratum === 'Execute').length !== 2) continue;
          if (group.filter((item) => item.stratum === 'Review').length !== 2) continue;
          return group;
        }
      }
    }
  }
  return null;
}

function aggregate(result) {
  const archivesByStratum = Object.fromEntries(['Execute', 'Review'].map((stratum) => [
    stratum,
    new Set(result.candidates.filter((item) => item.stratum === stratum).map((item) => item.archive)).size,
  ]));
  return {
    snapshot: SNAPSHOT,
    seed: SEED,
    archiveCount: result.archiveCount,
    candidateCounts: Object.fromEntries(['Execute', 'Review'].map((stratum) => [
      stratum,
      result.candidates.filter((item) => item.stratum === stratum).length,
    ])),
    distinctArchivesByStratum: archivesByStratum,
    distinctCandidateArchives: new Set(result.candidates.map((item) => item.archive)).size,
    reasonCounts: result.reasonCounts,
    feasible: select(result.candidates) !== null,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const mode = process.argv[2] ?? 'calibrate';
  if (!['calibrate', 'final'].includes(mode)) throw new Error('usage: selector.mjs [calibrate|final]');
  const result = enumerate();
  if (mode === 'calibrate') console.log(JSON.stringify(aggregate(result), null, 2));
  else console.log(JSON.stringify({ ...aggregate(result), assignment: select(result.candidates) }, null, 2));
}
