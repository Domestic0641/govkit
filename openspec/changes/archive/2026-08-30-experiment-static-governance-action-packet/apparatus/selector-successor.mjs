#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const FROZEN_SEED = '54e146359edc1411ff2a134af1041fa0877b93493536a779232554f776e8c8d4';
export const FROZEN_SNAPSHOT = '89153486f6068bc074bd4d303dc0b56a1eb0313b';
export const EXCLUSION_CODES = Object.freeze([
  'MISSING_AUTHORITY_SOURCE', 'MISSING_EXPECTED_FACT_SOURCE',
  'PRIVACY_UNCERTAIN', 'RECONSTRUCTION_UNSAFE',
]);

const ALLOWED_LABEL = /(?:lifecycle|checkpoint|admission|privacy|authority|delivery|execution|review|commit|terminal)/i;
const HEX = /\b[0-9a-f]{7,40}\b/gi;

export function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function allowedMetadata(text = '') {
  const records = [];
  let heading = '';
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const hm = /^(#{1,6})\s+(.+)$/.exec(line);
    if (hm) {
      heading = hm[2].trim();
      if (ALLOWED_LABEL.test(heading)) records.push({ heading, text: heading });
      continue;
    }
    const bm = /^(?:[-*]\s*)?\*\*([^*]+)\*\*\s*:?\s*(.*)$/.exec(line);
    if (bm && ALLOWED_LABEL.test(bm[1])) {
      records.push({ heading, label: bm[1].trim(), text: `${bm[1]} ${bm[2]}`.trim() });
    }
  }
  return records;
}

export function tasksComplete(text) {
  const boxes = [...text.matchAll(/^\s*-\s*\[([ xX])\]/gm)];
  return boxes.length > 0 && boxes.every((m) => m[1].toLowerCase() === 'x');
}

function classifyRecord(record) {
  const heading = record.heading || '';
  const immediateOwner = record.label || heading;
  const checkpointRecord = /\bcheckpoint\b/i.test(record.label || '')
    || (!record.label && /\bcheckpoint\b/i.test(heading));
  if (/\bchange\s+review\b/i.test(heading) && checkpointRecord) return 'Change Review';
  if (/\b(?:execute|execution|delivery)\b/i.test(immediateOwner)) return 'Execute';
  return null;
}

function resolveUnique(token, resolveObject) {
  const matches = resolveObject(token) || [];
  const commits = matches.filter((m) => m?.type === 'commit' && /^[0-9a-f]{40}$/i.test(m.full || ''));
  const unique = [...new Map(commits.map((m) => [m.full.toLowerCase(), m])).values()];
  return unique.length === 1 ? unique[0] : null;
}

export function archiveCandidates(archive, resolveObject) {
  if (!archive?.tasks?.exists || !tasksComplete(archive.tasks.content || '')) {
    return { candidates: [], reason: 'TASKS_INCOMPLETE' };
  }
  const candidates = [];
  const seen = new Set();
  for (const artifact of archive.artifacts || []) {
    if (!artifact.exists) continue;
    for (const record of allowedMetadata(artifact.content)) {
      const stratum = classifyRecord(record);
      if (!stratum) continue;
      for (const token of record.text.match(HEX) || []) {
        const object = resolveUnique(token, resolveObject);
        if (!object) continue;
        if (stratum === 'Execute') {
          const immediateOwner = record.label || record.heading || '';
          const explicitCheckpoint = /\b(?:working|final)\s+checkpoint\b/i.test(immediateOwner);
          if (!/^execute:/i.test(object.subject || '') && !explicitCheckpoint) continue;
        }
        const key = `${stratum}\0${object.full.toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);
        candidates.push({ archive: archive.identity, stratum, checkpoint: object.full.toLowerCase() });
      }
    }
  }
  return { candidates, reason: candidates.length ? null : 'NO_QUALIFYING_CHECKPOINT' };
}

export function candidateKey(candidate, seed = FROZEN_SEED) {
  return [
    sha256(seed + candidate.archive + candidate.stratum + candidate.checkpoint),
    candidate.archive, candidate.stratum, candidate.checkpoint,
  ];
}

function compareTuple(a, b) {
  for (let i = 0; i < a.length; i += 1) {
    const n = a[i].localeCompare(b[i]);
    if (n) return n;
  }
  return 0;
}

export function firstAssignment(candidates, seed = FROZEN_SEED) {
  const ordered = [...candidates].sort((a, b) => compareTuple(candidateKey(a, seed), candidateKey(b, seed)));
  let answer = null;
  function visit(start, chosen, archives, checkpoints, execute, review) {
    if (answer) return;
    if (chosen.length === 4) {
      if (execute === 2 && review === 2) answer = [...chosen];
      return;
    }
    if (execute > 2 || review > 2 || ordered.length - start < 4 - chosen.length) return;
    for (let i = start; i < ordered.length && !answer; i += 1) {
      const c = ordered[i];
      if (archives.has(c.archive) || checkpoints.has(c.checkpoint)) continue;
      archives.add(c.archive); checkpoints.add(c.checkpoint); chosen.push(c);
      visit(i + 1, chosen, archives, checkpoints,
        execute + (c.stratum === 'Execute' ? 1 : 0),
        review + (c.stratum === 'Change Review' ? 1 : 0));
      chosen.pop(); archives.delete(c.archive); checkpoints.delete(c.checkpoint);
    }
  }
  visit(0, [], new Set(), new Set(), 0, 0);
  return answer;
}

export function select(input, resolveObject) {
  if (input.seed !== FROZEN_SEED) throw new Error('FROZEN_SEED_MISMATCH');
  if (input.snapshot !== FROZEN_SNAPSHOT) throw new Error('FROZEN_SNAPSHOT_MISMATCH');
  if (!Array.isArray(input.archives)) throw new Error('INVALID_ARCHIVES');
  const all = [];
  const reasons = {};
  for (const archive of input.archives) {
    if (!archive || typeof archive.identity !== 'string' || !archive.identity) throw new Error('INVALID_ARCHIVE_IDENTITY');
    const result = archiveCandidates(archive, resolveObject);
    all.push(...result.candidates);
    if (result.reason) reasons[result.reason] = (reasons[result.reason] || 0) + 1;
  }
  const assignment = firstAssignment(all, input.seed);
  const admission = assignment?.flatMap((c) => {
    const archive = input.archives.find((a) => a.identity === c.archive);
    return EXCLUSION_CODES.filter((code) => archive?.admission?.[code] === true).map((code) => ({ code, candidate: c }));
  }) || [];
  return { candidates: all, assignment, admission, reasons, feasible: Boolean(assignment) && admission.length === 0 };
}

export function aggregate(result) {
  const counts = { Execute: 0, 'Change Review': 0 };
  for (const candidate of result.candidates) counts[candidate.stratum] += 1;
  const exclusionCategories = {};
  for (const item of result.admission) exclusionCategories[item.code] = (exclusionCategories[item.code] || 0) + 1;
  return {
    eligibleCounts: counts,
    feasibleFourArchiveTwoPlusTwo: result.feasible,
    blindedExclusionCategories: exclusionCategories,
    reasonCounts: result.reasons,
    deterministicRuleChecks: {
      distinctArchives: result.assignment ? new Set(result.assignment.map((c) => c.archive)).size === 4 : null,
      distinctCheckpoints: result.assignment ? new Set(result.assignment.map((c) => c.checkpoint)).size === 4 : null,
      exactBalance: result.assignment ? result.assignment.filter((c) => c.stratum === 'Execute').length === 2 : null,
    },
  };
}

function git(root, args) {
  return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
}

export function snapshotInput(root) {
  const entries = git(root, ['ls-tree', '-d', '--name-only', `${FROZEN_SNAPSHOT}:openspec/changes/archive`]).split('\n').filter(Boolean);
  const show = (path) => {
    try { return { exists: true, content: git(root, ['show', `${FROZEN_SNAPSHOT}:${path}`]) }; }
    catch { return { exists: false, content: '' }; }
  };
  const names = ['proposal.md', 'design.md', 'plan-review.md', 'evidence.md', 'findings.md', '.openspec.yaml'];
  return {
    seed: FROZEN_SEED, snapshot: FROZEN_SNAPSHOT,
    archives: entries.map((identity) => {
      const base = `openspec/changes/archive/${identity}`;
      return { identity, tasks: show(`${base}/tasks.md`), artifacts: names.map((name) => ({ name, ...show(`${base}/${name}`) })) };
    }),
  };
}

export function gitResolver(root) {
  return (token) => {
    let full;
    try { full = git(root, ['rev-parse', '--verify', `${token}^{object}`]); } catch { return []; }
    let type;
    try { type = git(root, ['cat-file', '-t', full]); } catch { return []; }
    let subject = '';
    if (type === 'commit') subject = git(root, ['show', '-s', '--format=%s', full]);
    return [{ full, type, subject }];
  };
}

function main() {
  const [mode, arg] = process.argv.slice(2);
  if (mode === '--calibrate') {
    const root = arg || process.cwd();
    console.log(JSON.stringify(aggregate(select(snapshotInput(root), gitResolver(root))), null, 2));
    return;
  }
  if (mode === '--input') {
    const input = JSON.parse(readFileSync(arg, 'utf8'));
    const objects = input.objects || {};
    console.log(JSON.stringify(aggregate(select(input, (token) => objects[token] || [])), null, 2));
    return;
  }
  throw new Error('usage: selector-successor.mjs --calibrate [repo] | --input fixture.json');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main();
