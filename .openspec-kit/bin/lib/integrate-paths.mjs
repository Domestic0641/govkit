// integrate-paths (C6 design D2): the literal repository-relative paths integration checks for a completion tip, ported from
// v1's `integrationPaths` and `checkedTopicPaths` (.openspec-kit/lib/integrate.mjs), plus the default's tip with its ancestry
// (fact git.default-tip) and, given the default tip recorded for the practice archive, the spec drift (fact git.spec-drift).
// Read-only: no fetch, no write. Node built-ins only.
import {posix} from 'node:path';
import {git, isAncestor, revParse} from './git-store.mjs';
import {completionDefault} from './completion-default.mjs';

export const SCHEMA = 'osgk-integrate-paths/v1';
const EXACT = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;
// A path integration may carry: repository-relative, normalized, no control characters, wildcards or drive letters.
export function validatePath(value) {
  if (value.startsWith('-') || value.includes('\\') || /[\x00-\x1f*?]/.test(value) || value.startsWith('/') || /^[A-Za-z]:/.test(value)
    || value.split('/').some(p => !p || p === '.' || p === '..') || posix.normalize(value) !== value) throw new Error(`unsafe integration path: ${JSON.stringify(value)}`);
}
const lines = s => s.split('\n').filter(Boolean);
const changed = (repo, a, b) => git(repo, ['diff', '--no-renames', '--name-only', '-z', a, b, '--']).split('\0').filter(Boolean);
// Every path the topic's own commits changed, each against its reviewed parent, plus the net difference from the merge base:
// both sides of renames and deletions are kept (--no-renames).
export function checkedTopicPaths(repo, base, tip, target) {
  const bases = lines(git(repo, ['merge-base', '--all', tip, target]));
  if (bases.length !== 1) throw new Error('ambiguous source/default merge base');
  const paths = new Set(changed(repo, bases[0], tip));
  for (const commit of lines(git(repo, ['rev-list', tip, `^${base}`, `^${target}`]))) {
    const parents = git(repo, ['show', '-s', '--format=%P', commit]).trim().split(' ').filter(Boolean);
    if (parents.length > 2) throw new Error('unsupported octopus topic ancestry');
    const onDefault = parents.filter(p => isAncestor(repo, p, target));
    let parent = onDefault[0] ?? parents[0];
    if (onDefault.length === 2) {
      if (isAncestor(repo, onDefault[0], onDefault[1])) parent = onDefault[1];
      else if (!isAncestor(repo, onDefault[1], onDefault[0])) throw new Error('ambiguous qualified default parents');
    }
    if (!parent) throw new Error('topic ancestry lacks reviewed parent');
    for (const p of changed(repo, parent, commit)) paths.add(p);
  }
  return [...paths].sort();
}
// The capabilities whose accepted specs the change touches: its delta folders (active or archived) and accepted spec paths.
export function touchedCapabilities(paths, name) {
  const caps = new Set();
  const delta = new RegExp(`^openspec/changes/(?:archive/\\d{4}-\\d{2}-\\d{2}-)?${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/specs/([^/]+)/`);
  for (const p of paths) { const m = delta.exec(p) ?? /^openspec\/specs\/([^/]+)\//.exec(p); if (m) caps.add(m[1]); }
  return [...caps].sort();
}
// opts: {repo, tip, base, expectedDefault?, since?, name?}. The default is the completion default (completion-default.mjs; its tip read here) unless
// expectedDefault is given; expectedDefault is then the commit the paths are computed against, as in v1.
export function integratePaths({repo, tip, base, expectedDefault, since, name}) {
  const result = {schema: SCHEMA, status: 'stopped', paths: [], reason: null, defaultRef: null, defaultTip: null, defaultIsAncestor: null};
  try {
    for (const [k, v] of Object.entries({tip, base, ...(expectedDefault ? {'expected-default': expectedDefault} : {}), ...(since ? {since} : {})}))
      if (!EXACT.test(v ?? '') || revParse(repo, v) !== v) throw new Error(`exact ${k} commit required`);
    const def = completionDefault(repo);   // K2 D4: the local default on a not-GitHub origin
    result.defaultRef = def.ref; result.defaultTip = revParse(repo, def.ref);
    const target = expectedDefault ?? result.defaultTip;
    result.defaultIsAncestor = isAncestor(repo, result.defaultTip, tip);
    if (!isAncestor(repo, base, tip)) throw new Error('reviewed base is not an ancestor');
    const paths = checkedTopicPaths(repo, base, tip, target);
    for (const p of paths) validatePath(p);
    result.paths = paths;
    if (since) {
      const caps = touchedCapabilities(paths, name ?? '');
      const moved = since === result.defaultTip ? [] : changed(repo, since, result.defaultTip);
      result.specDrift = {since, capabilities: caps, paths: moved.filter(p => caps.some(c => p.startsWith(`openspec/specs/${c}/`))).sort()};
    }
    result.status = 'ok';
  } catch (e) { result.reason = e.message.split('\n')[0]; }
  return result;
}
export function renderPaths(r) {
  if (r.status !== 'ok') return `integrate-paths: stopped: ${r.reason}`;
  return [`integrate-paths: ${r.paths.length} path(s); the caller passes each unchanged, compared as a string.`, ...r.paths.map(p => `  ${p}`),
    `default: ${r.defaultRef} at ${r.defaultTip}; ${r.defaultIsAncestor ? 'an ancestor of the completion tip (unmoved)' : 'not an ancestor of the completion tip (moved)'}`,
    ...(r.specDrift ? [`spec drift since ${r.specDrift.since}: ${r.specDrift.paths.length ? r.specDrift.paths.join(', ') : 'none'} (capabilities touched: ${r.specDrift.capabilities.join(', ') || 'none'})`] : [])].join('\n');
}
