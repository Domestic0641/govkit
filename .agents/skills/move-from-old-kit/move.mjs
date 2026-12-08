#!/usr/bin/env node
// Moves a project from the old kit (OSGK) to govkit. Run from the govkit repository, never from a release:
//   node .agents/skills/move-from-old-kit/move.mjs survey <project>                    lists what the project holds; writes nothing
//   node .agents/skills/move-from-old-kit/move.mjs check  <project>                    checks <project>/.govkit/move/proposal.md; prints the owner's one ask
//   node .agents/skills/move-from-old-kit/move.mjs apply  <project> [--kit <repo>]     makes branch move-to-govkit in a worktree of its own; commits nothing
//   node .agents/skills/move-from-old-kit/move.mjs finish <project> --owner "<words>"  commits the branch and the records, deletes merged change/ branches, renames the others, prints the report
//   node .agents/skills/move-from-old-kit/move.mjs worker <project> --role architect|grouping [--specs a,b] [--part n] [--model p/m] [--thinking e]
//                                                                                       starts a visible Paseo worker on the project, detached; writes only .govkit/move/
// SKILL.md beside this file says how to use each step. The skill is in no release and goes once the fifth project has moved.
import {readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, rmSync, rmdirSync, renameSync, mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve, dirname} from 'node:path';
import {realpathSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {git} from '../../../govkit/bin/lib/git-store.mjs';
import {Refusal, refuse, NOTHING_WRITTEN} from '../../../govkit/bin/lib/refusal.mjs';
import {install} from '../../../govkit/bin/lib/install.mjs';
import {NAME, RECORDS_BRANCH, CHANGE_PREFIX, WORKTREES, purposeFile, requirementsFile} from '../../../govkit/bin/lib/paths.mjs';
import {commitRecords} from '../../../govkit/bin/lib/store.mjs';
import {footText} from '../../../govkit/bin/lib/foot.mjs';
import {commitFollowUp, checkTarget} from '../../../govkit/bin/lib/follow-up.mjs';
import {runningFolders, launcherFor, ensureWorkspace, startWorker} from '../../../govkit/bin/lib/launch.mjs';

const KIT_REPO = resolve(import.meta.dirname, '..', '..', '..'), KIT_ROOT = join(KIT_REPO, 'govkit');
export const BRANCH = 'move-to-govkit', OLD_PREFIX = 'old-kit/';
export const OLD_BEGIN = '<!-- BEGIN OPENSPEC GOVERNANCE KIT -->', OLD_END = '<!-- END OPENSPEC GOVERNANCE KIT -->';
export const PURPOSE_FIELDS = ['What it is', 'Why it exists', 'Who uses it, and for what', 'Scope', 'Success'];
const stop = (code, text, tail = NOTHING_WRITTEN) => refuse(code, 'stop', text, tail);
const collapse = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const real = p => { try { return realpathSync(p); } catch { return resolve(p); } };
const sha = data => createHash('sha256').update(data).digest('hex');
const tryGit = (repo, args, env) => git(repo, args, {soft: true, ...(env ? {env} : {})});
const moveDir = top => join(top, '.govkit', 'move'), proposalFile = top => join(moveDir(top), 'proposal.md'), stateFile = top => join(moveDir(top), 'state.json');
const worktreePath = top => join(top, WORKTREES, BRANCH);

// ---------------------------------------------------------------- reading a spec
// A spec is `## Purpose`, then `### Requirement: <title>` blocks with `#### Scenario: <name>` parts whose lines are bold WHEN, THEN, AND or GIVEN.
// GIVEN is carried into the WHEN of its scenario, AND into the WHEN or THEN it follows; so that the kit, which reads WHEN and THEN only, loses no condition.
// In a scenario, a line that is only `---` with no step open (after a blank line or a scenario heading) is a divider and is skipped.
export function readSpec(name, text) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n'), problems = [], requirements = [], purpose = [];
  let mode = null, req = null, sc = null, part = null;
  const bad = (no, why) => problems.push(`line ${no}: ${why}`);
  const closeScenario = () => {
    if (!sc) return;
    let last = null;
    for (const p of sc.parts) {
      if (p.kind === 'GIVEN') { sc.when.push(`given ${p.text}`); last = 'WHEN'; }
      else if (p.kind === 'WHEN') { sc.when.push(p.text); last = 'WHEN'; }
      else if (p.kind === 'THEN') { sc.then.push(p.text); last = 'THEN'; }
      else if (!last) problems.push(`scenario "${sc.name}" of "${req.title}": an AND line comes before any WHEN, THEN or GIVEN`);
      else (last === 'WHEN' ? sc.when : sc.then).push(`and ${p.text}`);
    }
    if (!sc.when.length) problems.push(`scenario "${sc.name}" of "${req.title}" has no WHEN`);
    if (!sc.then.length) problems.push(`scenario "${sc.name}" of "${req.title}" has no THEN`);
    delete sc.parts; sc = null; part = null;
  };
  lines.forEach((l, i) => {
    const no = i + 1;
    if (/^##\s+Purpose\s*$/.test(l)) { closeScenario(); mode = 'purpose'; req = null; return; }
    if (/^##(?!#)\s/.test(l)) { closeScenario(); mode = null; req = null; return; }
    if (/^#\s/.test(l)) return;
    const rm = /^###\s+Requirement:\s*(.+?)\s*$/.exec(l);
    if (rm) {
      closeScenario();
      if (requirements.some(r => r.title === rm[1])) bad(no, `the requirement "${rm[1]}" appears twice`);
      req = {key: `${name}/${rm[1]}`, spec: name, title: rm[1], prose: [], scenarios: []}; requirements.push(req); mode = 'req'; return;
    }
    const sm = /^####\s+Scenario:\s*(.+?)\s*$/.exec(l);
    if (sm) {
      closeScenario();
      if (!req) { bad(no, `a scenario "${sm[1]}" outside any requirement`); return; }
      sc = {name: sm[1], when: [], then: [], parts: []}; req.scenarios.push(sc); mode = 'scen'; return;
    }
    if (/^#{1,6}\s/.test(l)) { bad(no, `the heading "${l.trim()}" is not one the move reads`); return; }
    if (mode === 'purpose') { purpose.push(l); return; }
    if (mode === 'req' && req) { req.prose.push(l); return; }
    if (mode === 'scen' && sc) {
      if (!l.trim()) { part = null; return; }
      if (!part && l.trimEnd() === '---') return;
      const bm = /^\s*[-*]\s+\*\*(WHEN|THEN|AND|GIVEN)\*\*:?\s*(.*)$/.exec(l);
      if (bm) { part = {kind: bm[1], text: bm[2].trim()}; sc.parts.push(part); }
      else if (/^\s*[-*]\s/.test(l)) bad(no, `a scenario line that is not a bold WHEN, THEN, AND or GIVEN: "${collapse(l).slice(0, 80)}"`);
      else if (part) part.text = collapse(`${part.text} ${l}`);
      else bad(no, `text in a scenario that is not a bold WHEN, THEN, AND or GIVEN line: "${collapse(l).slice(0, 80)}"`);
    }
  });
  closeScenario();
  for (const r of requirements) { r.sentence = r.prose.join('\n').replace(/^\n+|\n+$/g, '').trim(); delete r.prose; }
  return {purpose: collapse(purpose.join(' ')), requirements, problems};
}

// ---------------------------------------------------------------- the survey
const globRe = p => {
  const body = p.replace(/\/+$/, '').replace(/[.+^${}()|\\[\]]/g, '\\$&').replace(/\*\*/g, '\0').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]').replace(/\0/g, '.*');
  return new RegExp(`^${body}(?:/.*)?$`);
};
const lsFiles = top => (tryGit(top, ['ls-files', '-z']) ?? '').split('\0').filter(Boolean).sort();
const readText = f => { try { if (statSync(f).size > 1 << 20) return null; const b = readFileSync(f); return b.includes(0) ? null : b.toString('utf8'); } catch { return null; } };

export function defaultBranch(top) {
  const head = tryGit(top, ['symbolic-ref', '--short', 'refs/remotes/origin/HEAD'])?.trim();
  const has = b => tryGit(top, ['show-ref', '--verify', '--quiet', `refs/heads/${b}`]) !== null;
  if (head && has(head.replace(/^origin\//, ''))) return head.replace(/^origin\//, '');
  for (const b of ['main', 'master']) if (has(b)) return b;
  return tryGit(top, ['symbolic-ref', '--short', 'HEAD'])?.trim() || 'main';
}
const worktrees = top => {
  const out = [];
  for (const block of (tryGit(top, ['worktree', 'list', '--porcelain']) ?? '').split('\n\n')) {
    const p = /^worktree (.+)$/m.exec(block)?.[1], b = /^branch refs\/heads\/(.+)$/m.exec(block)?.[1];
    if (p) out.push({path: p, branch: b ?? null});
  }
  return out;
};
// Units of a want: a folder holding `roadmap.md` or `improvement.md`, else a loose .md file. Archive folders are history, not wants.
function unitsOf(files, root, marker) {
  const live = files.filter(f => f.startsWith(`${root}/`) && f.split('/')[1] !== 'archive'), units = new Map();
  for (const f of live) if (f.endsWith(`/${marker}`)) units.set(dirname(f), {key: dirname(f), file: f});
  for (const f of live) {
    if (!f.endsWith('.md') || /(^|\/)README\.md$/.test(f) || [...units.keys()].some(k => f.startsWith(`${k}/`))) continue;
    units.set(f, {key: f, file: f});
  }
  return [...units.values()].sort((a, b) => (a.key < b.key ? -1 : 1));
}
const checkOf = text => {
  const c = /^command:\s*\[(.*)\]\s*$/m.exec(text), t = /^timeout:\s*(\d+)/m.exec(text);
  return c ? {command: c[1].split(',').map(x => x.trim().replace(/^["']|["']$/g, '')).filter(Boolean), timeout: t ? Number(t[1]) : null} : null;
};
export function oldBlock(text) {
  const lines = String(text).split('\n'), b = [], e = [];
  let at = 0;
  const starts = lines.map(l => { const s = at; at += l.length + 1; return s; });
  lines.forEach((l, i) => { if (l.trim() === OLD_BEGIN) b.push(i); else if (l.trim() === OLD_END) e.push(i); });
  if (!b.length && !e.length) return null;
  if (b.length !== 1 || e.length !== 1 || e[0] < b[0]) return {problem: 'its old-kit block markers are not one BEGIN followed by one END'};
  return {start: starts[b[0]], end: Math.min(String(text).length, starts[e[0]] + lines[e[0]].length + 1), lines: [b[0] + 1, e[0] + 1]};
}

// The old kit's publication policy: a "## Repository publication policy" section of AGENTS.md with a line "Policy: <word>".
// Govkit reads it from govkit.yaml instead, so the move carries the word there and removes the section (inside or outside the old block).
export const POLICIES = ['manual', 'balanced', 'always'];
export function policySection(text) {
  const lines = String(text).split('\n');
  const h = lines.findIndex(l => /^##\s+Repository publication policy\s*$/i.test(l.trim()));
  if (h < 0) return null;
  let e = h + 1;
  while (e < lines.length && !/^#{1,2}\s/.test(lines[e]) && !/^<!--\s*(BEGIN|END)\b/.test(lines[e].trim())) e++;
  const word = lines.slice(h + 1, e).map(l => /^Policy:\s*(\S+)\s*$/.exec(l.trim())?.[1]?.toLowerCase()).find(Boolean) ?? null;
  return {policy: POLICIES.includes(word) ? word : null, word, lines: [h + 1, e]};
}
export function withoutPolicySection(text) {
  const sec = policySection(text);
  if (!sec) return text;
  const lines = String(text).split('\n');
  let [b, e] = [sec.lines[0] - 1, sec.lines[1]];
  if (e >= lines.length) { while (b > 0 && lines[b - 1].trim() === '') b--; return lines.slice(0, b).join('\n') + (b > 0 ? '\n' : ''); }
  return [...lines.slice(0, b), ...lines.slice(e)].join('\n');
}

// Paths into the folders the move puts under history/. Root .gitattributes and .gitignore lines that start with one are rewritten by
// the move (so their rules still hold, line endings included); any other file that names one is listed, never edited.
export const MOVED = ['openspec', 'roadmaps', 'improvements', '.osgk'];
const PATH_RE = /(^|[^\w.\/-])\/?(openspec|roadmaps|improvements|\.osgk)\//;
const PATTERN_FILES = ['.gitattributes', '.gitignore'];
const PATTERN_RE = /^(\s*!?\/?)(openspec|roadmaps|improvements|\.osgk)\//;
export const rewritePatterns = text => String(text).split('\n').map(l => (/^\s*#/.test(l) ? l : l.replace(PATTERN_RE, '$1history/$2/'))).join('\n');
const pathKind = f => (PATTERN_FILES.includes(f) ? 'patterns' : /\.(md|txt|rst)$/i.test(f) ? 'docs' : 'code');
// Agents Paseo shows running in the project's folder or one of its worktrees. Not part of the survey's fingerprint: it changes by itself.
function runningIn(top, wts, env) {
  const r = runningFolders(env);
  if (!r.ok) return {ok: false, why: r.why, agents: []};
  const roots = [top, ...wts.map(w => w.path)].map(real), inside = f => roots.some(t => f === t || f.startsWith(`${t}/`));
  return {ok: true, agents: [...new Set(r.folders.map(real).filter(inside))].sort()};
}

export function survey(folder, {env = process.env} = {}) {
  const given = resolve(folder ?? '');
  if (!folder || !existsSync(given) || !statSync(given).isDirectory()) throw stop('no-folder', `${folder ?? '(none)'} is not a folder. Give the project's top folder.`);
  const top = tryGit(given, ['rev-parse', '--show-toplevel'])?.trim();
  if (!top || real(top) !== real(given)) throw stop('not-a-checkout-top', `${given} is not the top folder of a git checkout. Give the project's top folder.`);
  if (!existsSync(join(top, '.openspec-kit'))) throw stop('no-old-kit', `${top} holds no .openspec-kit/, so it is not on the old kit; there is nothing to move.`);
  const files = lsFiles(top), S = {top, default: defaultBranch(top)};
  let state = null;
  try { state = JSON.parse(readFileSync(join(top, '.openspec-kit', 'install-state.json'), 'utf8')); } catch { /* version unknown */ }
  S.version = state?.release?.tag ?? 'unknown';
  const managed = new Set((state?.managedFiles ?? []).map(f => f.path));
  let patterns = [];
  try { patterns = readFileSync(join(top, '.openspec-kit', 'distribution.txt'), 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#')); } catch { /* none */ }
  const res = patterns.map(globRe), listed = files.filter(f => res.some(r => r.test(f)));
  S.listed = {patterns, files: listed, unrecorded: listed.filter(f => !managed.has(f) && f !== '.openspec-kit/install-state.json')};
  S.extras = files.filter(f => !listed.includes(f) && (/^\.agents\/skills\/openspec-[^/]+\//.test(f) || f === '.agents/skills/.openspec-target'));
  S.osgk = files.filter(f => f.startsWith('.osgk/')).map(f => {
    const text = readText(join(top, f)) ?? '';
    const sets = [...text.matchAll(/^([A-Za-z][\w-]*):[ \t]*(.*)$/gm)].map(m => (m[2].trim() && !/^[|>]/.test(m[2].trim()) ? `${m[1]} = ${m[2].trim().slice(0, 80)}` : m[1]));
    return {file: f, sets, check: /(^|\/)integration-check\.yaml$/.test(f) ? checkOf(text) : null};
  });
  const agentsText = existsSync(join(top, 'AGENTS.md')) ? readFileSync(join(top, 'AGENTS.md'), 'utf8') : '';
  S.block = oldBlock(agentsText);
  S.publication = policySection(agentsText);
  S.specs = [];
  for (const f of files.filter(x => /^openspec\/specs\/[^/]+\/spec\.md$/.test(x))) {
    const name = f.split('/')[2], r = readSpec(name, readFileSync(join(top, f), 'utf8'));
    S.specs.push({name, file: f, purpose: r.purpose, requirements: r.requirements, problems: r.problems});
  }
  const arch = dir => [...new Set(files.filter(f => f.startsWith(`${dir}/archive/`)).map(f => f.split('/')[dir.split('/').length + 1]))].sort();
  S.history = {changes: arch('openspec/changes'), roadmaps: arch('roadmaps'), improvements: arch('improvements')};
  const wts = worktrees(top);
  S.branches = (tryGit(top, ['for-each-ref', '--format=%(refname:short)', `refs/heads/${CHANGE_PREFIX}`]) ?? '').split('\n').filter(Boolean).sort().map(b => ({
    name: b, ...branchVerdict(top, S.default, b), worktree: wts.find(w => w.branch === b)?.path ?? null}));
  const folders = existsSync(join(top, 'openspec', 'changes')) ? readdirSync(join(top, 'openspec', 'changes')).filter(n => n !== 'archive' && statSync(join(top, 'openspec', 'changes', n)).isDirectory()) : [];
  const inFlight = new Map(folders.map(n => [n, {name: n, folder: `openspec/changes/${n}`, branch: null, ahead: null, files: null}]));
  for (const b of S.branches.filter(x => x.work)) { const n = b.name.slice(CHANGE_PREFIX.length); inFlight.set(n, {name: n, folder: inFlight.get(n)?.folder ?? null, branch: b.name, ahead: b.ahead, files: b.files}); }
  S.inFlight = [...inFlight.values()].sort((a, b) => (a.name < b.name ? -1 : 1));
  S.roadmaps = unitsOf(files, 'roadmaps', 'roadmap.md');
  S.proposals = unitsOf(files, 'improvements', 'improvement.md');
  const skip = new Set([...listed, ...S.extras]);
  S.names = [];
  for (const f of files) {
    if (skip.has(f) || /^(openspec|\.osgk|roadmaps|improvements)\//.test(f)) continue;
    const text = readText(join(top, f));
    if (text === null) continue;
    const blk = f === 'AGENTS.md' && S.block?.lines ? S.block.lines : null, hits = [];
    text.split('\n').forEach((l, i) => { if (/osgk|openspec-kit/i.test(l) && !(blk && i + 1 >= blk[0] && i + 1 <= blk[1])) hits.push({n: i + 1, text: collapse(l).slice(0, 160)}); });
    if (hits.length) S.names.push({file: f, lines: hits});
  }
  S.paths = [];
  for (const f of files) {
    if (skip.has(f) || /^(openspec|\.osgk|roadmaps|improvements)\//.test(f)) continue;
    const text = readText(join(top, f));
    if (text === null) continue;
    const kind = pathKind(f), hits = [];
    text.split('\n').forEach((l, i) => { if (kind === 'patterns' ? PATTERN_RE.test(l) && !/^\s*#/.test(l) : PATH_RE.test(l)) hits.push({n: i + 1, text: collapse(l).slice(0, 160)}); });
    if (hits.length) S.paths.push({file: f, kind, lines: hits});
  }
  const mine = [real(top), real(worktreePath(top))];
  S.worktrees = wts.filter(w => !mine.includes(real(w.path)) && !(w.branch ?? '').startsWith(CHANGE_PREFIX)).map(w => ({path: w.path, branch: w.branch}));
  Object.defineProperty(S, 'running', {value: runningIn(top, wts.filter(w => !mine.includes(real(w.path))), env), enumerable: false});
  S.unreadable = S.specs.filter(s => s.problems.length).map(s => ({name: s.name, file: s.file, problems: s.problems}));
  if (S.block?.problem) S.unreadable.push({name: 'AGENTS.md', file: 'AGENTS.md', problems: [S.block.problem]});
  return S;
}
export const surveyFingerprint = S => sha(JSON.stringify(S));

// One verdict per change/ branch: does it hold work the main branch lacks? `merged`: no commit the main branch lacks (deleted at the finish).
// Otherwise it holds none only when a trial merge into the main branch exits 0 with the main branch's own tree; a different tree, a conflict,
// any failure (unrelated history included) and a failed count all count as work, so a doubt never leads to a deletion. The trial merge writes its
// objects to a temporary store that reads the project's as an alternate, and is removed afterwards: the project's store gains nothing.
// For a branch that holds work, `files` is how many files differ from where it left the main branch (null when that is unknown).
function branchVerdict(top, main, b) {
  const n = tryGit(top, ['rev-list', '--count', `${main}..${b}`])?.trim(), ahead = n && /^\d+$/.test(n) ? Number(n) : null;
  if (ahead === 0) return {ahead, merged: true, work: false, files: null};
  let work = true;
  if (ahead !== null) {
    const objects = resolve(top, tryGit(top, ['rev-parse', '--git-common-dir'])?.trim() || '.git', 'objects'), tmp = mkdtempSync(join(tmpdir(), 'govkit-trial-merge-'));
    try {
      const tree = tryGit(top, ['merge-tree', '--write-tree', main, b], {GIT_OBJECT_DIRECTORY: tmp, GIT_ALTERNATE_OBJECT_DIRECTORIES: objects})?.split('\n')[0].trim();
      const mainTree = tryGit(top, ['rev-parse', `${main}^{tree}`])?.trim();
      work = !(tree && mainTree && tree === mainTree);
    } finally { rmSync(tmp, {recursive: true, force: true}); }
  }
  if (!work) return {ahead, merged: false, work: false, files: null};
  const base = tryGit(top, ['merge-base', main, b])?.trim(), diff = base ? tryGit(top, ['diff', '--name-only', '-z', base, b]) : null;
  return {ahead, merged: false, work: true, files: diff === null ? null : diff.split('\0').filter(Boolean).length};
}
const holdsText = (x, main) => `${x.ahead ?? 'an unknown number of'} commit(s) and ${x.files ?? 'an unknown number of'} file(s) not on ${main}`;

export function surveyText(S) {
  const L = [`Survey of ${S.top} (nothing was written)`, '', `Old kit: version ${S.version}; the project's default branch is ${S.default}.`, ''];
  L.push(`Files the old kit's own list names (${S.listed.files.length}), from ${S.listed.patterns.map(p => `\`${p}\``).join(', ') || 'no list'}:`, ...S.listed.files.map(f => `  ${f}`));
  L.push(S.listed.unrecorded.length ? `Of these, tracked files its install record does not hold (${S.listed.unrecorded.length}), which the move would remove with the rest:\n${S.listed.unrecorded.map(f => `  ${f}`).join('\n')}` : 'Of these, none is missing from its install record.', '');
  L.push(`Extras its install added that the list leaves out (${S.extras.length}):`, ...(S.extras.length ? S.extras.map(f => `  ${f}`) : ['  none']), '');
  L.push(`The project's own old-kit settings under .osgk/ (${S.osgk.length} file${S.osgk.length === 1 ? '' : 's'}):`, ...(S.osgk.length ? S.osgk.map(o => `  ${o.file}: sets ${o.sets.join('; ') || 'nothing readable'}`) : ['  none']), '');
  L.push(`AGENTS.md holds the old block: ${S.block ? (S.block.problem ? `a problem: ${S.block.problem}` : `yes, lines ${S.block.lines[0]} to ${S.block.lines[1]}`) : 'no'}`, '');
  L.push(`Publication policy in AGENTS.md: ${S.publication ? `${S.publication.word ?? 'no Policy line'}, lines ${S.publication.lines[0]} to ${S.publication.lines[1]}${S.publication.policy ? '' : ' (not a word govkit knows: manual, balanced or always)'}` : 'none'}`, '');
  L.push(`Specs (${S.specs.length}), each requirement by its key and its count of scenarios:`);
  for (const s of S.specs) {
    L.push(`  ${s.name} (${s.requirements.length} requirement${s.requirements.length === 1 ? '' : 's'}): ${s.purpose.slice(0, 160)}`);
    for (const r of s.requirements) L.push(`    ${r.key} · ${r.scenarios.length} scenario${r.scenarios.length === 1 ? '' : 's'}`);
  }
  if (!S.specs.length) L.push('  none');
  if (S.unreadable.length) L.push('', 'THE MOVE CANNOT REWRITE these, and every later step refuses this project until they are dealt with:', ...S.unreadable.flatMap(u => [`  ${u.file}`, ...u.problems.map(p => `    ${p}`)]));
  L.push('', `History kept whole: ${S.history.changes.length} archived change(s) under openspec/changes/archive, ${S.history.roadmaps.length} under roadmaps/archive, ${S.history.improvements.length} under improvements/archive.`, '');
  L.push(`Changes in flight (${S.inFlight.length}):`, ...(S.inFlight.length ? S.inFlight.map(c => `  ${c.name}${c.folder ? ` · folder ${c.folder}` : ''}${c.branch ? ` · branch ${c.branch}` : ''}`) : ['  none']), '');
  L.push(`Every ${CHANGE_PREFIX} branch (${S.branches.length}), merged or not:`, ...(S.branches.length ? S.branches.map(b => `  ${b.name} · ${b.merged ? `merged into ${S.default}` : b.work ? holdsText(b, S.default) : `${b.ahead} commit(s), and a merge into ${S.default} would change nothing`}${b.worktree ? ` · held by the worktree ${b.worktree}` : ''}`) : ['  none']), '');
  L.push(`Live roadmaps (${S.roadmaps.length}):`, ...(S.roadmaps.length ? S.roadmaps.map(u => `  ${u.key}`) : ['  none']));
  L.push(`Open proposals (${S.proposals.length}):`, ...(S.proposals.length ? S.proposals.map(u => `  ${u.key}`) : ['  none']), '');
  L.push(`Places outside the old kit's own files and openspec/ that name it (${S.names.length} file${S.names.length === 1 ? '' : 's'}); the move lists them and edits none:`);
  for (const n of S.names) L.push(`  ${n.file}`, ...n.lines.slice(0, 12).map(x => `    ${x.n}: ${x.text}`), ...(n.lines.length > 12 ? [`    (${n.lines.length - 12} more lines)`] : []));
  if (!S.names.length) L.push('  none');
  const byKind = k => S.paths.filter(x => x.kind === k), listPaths = xs => xs.flatMap(n => [`  ${n.file}`, ...n.lines.slice(0, 12).map(x => `    ${x.n}: ${x.text}`), ...(n.lines.length > 12 ? [`    (${n.lines.length - 12} more lines)`] : [])]);
  L.push('', `Paths into the folders the move puts under history/ (${MOVED.map(m => `${m}/`).join(', ')}):`);
  L.push(`  Rules the move rewrites to history/<folder>/ (${byKind('patterns').length} file(s)):`, ...listPaths(byKind('patterns')));
  L.push(`  Code and settings that use them, left as they are and likely to break (${byKind('code').length} file(s)):`, ...listPaths(byKind('code')));
  L.push(`  Documents that mention them, left as they are (${byKind('docs').length} file(s)): ${byKind('docs').map(n => n.file).join(', ') || 'none'}`);
  L.push('', `Other worktrees of the project (${S.worktrees.length}), not holding a ${CHANGE_PREFIX} branch:`, ...(S.worktrees.length ? S.worktrees.map(w => `  ${w.path} · ${w.branch ?? 'detached'}`) : ['  none']));
  L.push(S.running.ok ? `Agents running in the project or its worktrees (${S.running.agents.length}): ${S.running.agents.join(', ') || 'none'}` : `Agents running in the project: could not check (${S.running.why}); check by hand before apply.`);
  return L.join('\n') + '\n';
}

// ---------------------------------------------------------------- the proposal
// One file the agent writes at <project>/.govkit/move/proposal.md; SKILL.md shows its form.
export function parseProposal(text) {
  const P = {capabilities: new Map(), placements: [], outdated: [], wants: [], changes: [], leave: [], review: undefined, settings: undefined, problems: []};
  let section = null, cap = null, field = null;
  const bad = (n, why) => P.problems.push(`proposal line ${n}: ${why}`);
  String(text).replace(/\r\n/g, '\n').split('\n').forEach((l, i) => {
    const n = i + 1, h2 = /^##(?!#)\s+(.+?)\s*$/.exec(l), h3 = /^###(?!#)\s+(.+?)\s*$/.exec(l);
    if (h2) { section = h2[1].toLowerCase(); cap = field = null; if (!['capabilities', 'requirements', 'out of date', 'wants', 'changes in flight', 'worktrees', 'architect review', 'settings'].includes(section)) bad(n, `"## ${h2[1]}" is not a section of the proposal`); if (section === 'architect review') P.review = {by: '', notes: []}; return; }
    if (section === 'capabilities') {
      if (h3) {
        if (P.capabilities.has(h3[1])) bad(n, `the capability "${h3[1]}" is written twice`);
        cap = {name: h3[1], fields: {}}; P.capabilities.set(h3[1], cap); field = null; return;
      }
      const fm = /^- \*\*(.+?):\*\*\s*(.*)$/.exec(l);
      if (fm && cap) { field = fm[1]; cap.fields[field] = fm[2].trim(); return; }
      if (cap && field && l.trim() && !/^#|^- /.test(l)) cap.fields[field] = collapse(`${cap.fields[field]} ${l}`);
      return;
    }
    if (!/^- /.test(l)) return;
    if (section === 'requirements') {
      const m = /^- `([^`]+)`\s*(?:→|->)\s*(.+?)\s*$/.exec(l);
      if (!m) return bad(n, `not "- \`<spec>/<requirement>\` → <capability | dropped: reason | merged into: \`<spec>/<requirement>\`>": ${collapse(l).slice(0, 80)}`);
      const d = /^dropped\b\s*:?\s*(.*)$/.exec(m[2]), g = /^merged into\b\s*:?\s*`([^`]+)`\s*$/.exec(m[2]);
      P.placements.push(d ? {key: m[1], dropped: true, reason: d[1].trim()} : g ? {key: m[1], merged: true, into: g[1]} : {key: m[1], dropped: false, target: m[2].trim()});
    } else if (section === 'out of date') {
      const m = /^- `([^`]+)`\s*·\s*(keep|correct|drop)\b\s*:?\s*(.*)$/.exec(l);
      if (!m) return bad(n, `not "- \`<key>\` · keep | correct: <corrected text> | drop: <reason>": ${collapse(l).slice(0, 80)}`);
      P.outdated.push({key: m[1], rec: m[2], text: m[3].trim()});
    } else if (section === 'wants') {
      const m = /^- `([^`]+)`\s*·\s*(keep|drop|closed)\b(.*)$/.exec(l);
      if (!m) return bad(n, `not "- \`<roadmap or proposal>\` · keep | drop | closed · …": ${collapse(l).slice(0, 80)}`);
      const parts = m[3].split(' · ').map(x => x.trim()).filter(Boolean), tag = k => parts.find(x => x.toLowerCase().startsWith(`${k}:`))?.slice(k.length + 1).trim() ?? '';
      const plain = parts.filter(x => !/^(for|why):/i.test(x));
      P.wants.push({key: m[1], kind: m[2], target: tag('for'), why: tag('why'), summary: m[2] === 'closed' ? '' : plain[0] ?? '', reason: m[2] === 'closed' ? plain.join(' · ') : tag('why')});
    } else if (section === 'changes in flight') {
      const m = /^- `?([^`·]+?)`?\s*·\s*(finished|parked)\b(.*)$/.exec(l);
      if (!m) return bad(n, `not "- <change> · finished" or "- <change> · parked · for: <capability | new> · owner: \\"<their words>\\"": ${collapse(l).slice(0, 80)}`);
      const parts = m[3].split(' · ').map(x => x.trim()).filter(Boolean), tag = k => parts.find(x => x.toLowerCase().startsWith(`${k}:`))?.slice(k.length + 1).trim() ?? '';
      P.changes.push({name: m[1].trim(), state: m[2], target: tag('for'), owner: tag('owner').replace(/^"(.*)"$/, '$1').trim()});
    } else if (section === 'worktrees') {
      const m = /^- `([^`]+)`\s*·\s*leave\b(.*)$/.exec(l);
      if (!m) return bad(n, `not "- \`<worktree path>\` · leave · owner: \\"<their words>\\"": ${collapse(l).slice(0, 80)}`);
      const o = /owner:\s*"(.*)"\s*$/.exec(m[2]);
      P.leave.push({path: m[1], owner: o ? o[1].trim() : ''});
    } else if (section === 'architect review') {
      const b = /^- by:\s*(.+?)\s*$/.exec(l);
      if (b) P.review.by = b[1]; else P.review.notes.push(collapse(l.slice(2)));
    } else if (section === 'settings') {
      if (/^- none\s*$/i.test(l)) { P.settings = null; return; }
      const m = /^- check:\s*(\[.*\])\s*·\s*timeout\s+(\d+)\s*$/.exec(l);
      if (!m) return bad(n, 'not "- check: [\\"cmd\\", \\"arg\\"] · timeout <seconds>" or "- none"');
      try { P.settings = {command: JSON.parse(m[1]), timeout: Number(m[2])}; } catch { bad(n, 'the check command is not a JSON list of words'); }
    }
  });
  return P;
}

// ---------------------------------------------------------------- the check
// A line `<spec>/*` places (or drops) every requirement of that spec that no line of its own places: so a spec that moves whole is one line.
export function prepare(S, P) {
  const specs = new Map(S.specs.map(s => [s.name, s])), own = P.placements.filter(p => !p.key.endsWith('/*')), whole = P.placements.filter(p => p.key.endsWith('/*'));
  const seen = new Set(), out = [...own];
  for (const w of whole) {
    const name = w.key.slice(0, -2), spec = specs.get(name);
    if (!spec) { P.problems.push(`the proposal places the whole spec "${name}", which the survey does not list`); continue; }
    if (seen.has(name)) { P.problems.push(`the whole spec ${name} is placed more than once`); continue; }
    if (w.merged) { P.problems.push(`the whole spec ${name} cannot be merged into one requirement; merge its requirements one by one`); continue; }
    seen.add(name);
    for (const r of spec.requirements) if (!own.some(p => p.key === r.key)) out.push({...w, key: r.key, whole: true});
  }
  P.placements = out; P.wholeSpecs = whole.map(w => w.key.slice(0, -2));
  return P;
}
const refuseUnreadable = S => { if (S.unreadable.length) throw stop('unreadable-spec', `the move cannot rewrite ${S.unreadable.map(u => `${u.file} (${u.problems[0]})`).join('; ')}. Deal with it (the survey lists every problem), then run this again.`); };
function loadMove(folder, env = process.env) {
  const S = survey(folder, {env});
  refuseUnreadable(S);
  const pf = proposalFile(S.top);
  if (!existsSync(pf)) throw stop('no-proposal', `there is no proposal at ${pf}. Write it by hand, in the form SKILL.md shows, then run this again.`);
  const text = readFileSync(pf, 'utf8');
  return {S, text, P: prepare(S, parseProposal(text))};
}
export function problemsOf(S, P) {
  const out = [...P.problems], reqs = new Map(S.specs.flatMap(s => s.requirements).map(r => [r.key, r]));
  const files = lsFiles(S.top);
  for (const [name, c] of P.capabilities) {
    if (!NAME.test(name)) out.push(`the capability name "${name}" is not accepted: use lower-case letters, digits and hyphens, starting with a letter or digit`);
    const missing = PURPOSE_FIELDS.filter(f => !c.fields[f]);
    if (missing.length) out.push(`the capability ${name} has no purpose text for: ${missing.join(', ')}`);
    if (files.includes(`capabilities/${name}.md`)) out.push(`the capability ${name} would overwrite the project's own capabilities/${name}.md`);
    if (!P.placements.some(p => !p.dropped && p.target === name)) out.push(`the capability ${name} has no requirement placed in it`);
  }
  if (files.some(f => f.startsWith('history/'))) out.push('the project already has a history/ folder, where the old folders would go');
  const seen = new Map();
  for (const p of P.placements) {
    if (!reqs.has(p.key)) { out.push(`the proposal places "${p.key}", which the survey does not list as a requirement`); continue; }
    seen.set(p.key, (seen.get(p.key) ?? 0) + 1);
    if (p.dropped && !p.reason) out.push(`the requirement ${p.key} is dropped with no reason`);
    if (p.merged) {
      const t = P.placements.find(x => x.key === p.into);
      if (!reqs.has(p.into)) out.push(`the requirement ${p.key} is merged into "${p.into}", which the survey does not list as a requirement`);
      else if (p.into === p.key) out.push(`the requirement ${p.key} is merged into itself`);
      else if (!t || t.dropped || t.merged) out.push(`the requirement ${p.key} is merged into ${p.into}, which is ${!t ? 'placed nowhere' : t.dropped ? 'dropped' : 'itself merged'}: merge into a requirement that is placed in a capability`);
    } else if (!p.dropped && !P.capabilities.has(p.target)) out.push(`the requirement ${p.key} goes to "${p.target}", which the proposal does not define as a capability`);
  }
  for (const [k, n] of seen) if (n > 1) out.push(`the requirement ${k} is placed ${n} times`);
  for (const k of reqs.keys()) if (!seen.has(k)) out.push(`the requirement ${k} is placed nowhere and not dropped`);
  for (const o of P.outdated) {
    const p = P.placements.find(x => x.key === o.key);
    if (!reqs.has(o.key)) out.push(`"${o.key}" is flagged out of date but is not a requirement the survey lists`);
    else if (p?.merged) out.push(`the requirement ${o.key} is merged into ${p.into}: flag ${p.into} instead (its sentence is the one kept)`);
    else if (o.rec === 'drop' && p && !p.dropped) out.push(`the requirement ${o.key} is recommended "drop" but is placed in ${p.target}`);
    else if (o.rec !== 'drop' && p?.dropped) out.push(`the requirement ${o.key} is recommended "${o.rec}" but is dropped`);
    else if (o.rec === 'correct' && !o.text) out.push(`the requirement ${o.key} is recommended "correct" with no corrected text`);
  }
  const units = new Map([...S.roadmaps, ...S.proposals].map(u => [u.key, u]));
  for (const w of P.wants) {
    if (w.key === 'new' && w.kind !== 'keep') out.push(`a want found during the move ("new") can only be kept: "${w.summary || w.reason}"`);
    if (w.key !== 'new' && !units.has(w.key)) out.push(`"${w.key}" is not a live roadmap or an open proposal the survey lists`);
    if (w.kind === 'keep' && (!w.target || (w.target !== 'new' && !P.capabilities.has(w.target)))) out.push(`the want ${w.key} is kept but names no capability of the proposal (or new) after "for:"`);
    if (w.kind !== 'closed' && !w.summary) out.push(`the want ${w.key} has no summary`);
    if (w.kind === 'drop' && !w.reason) out.push(`the want ${w.key} is dropped with no reason ("why: …")`);
    if (w.kind === 'closed' && !w.reason) out.push(`the want ${w.key} is closed with no reason`);
  }
  for (const k of units.keys()) if (!P.wants.some(w => w.key === k)) out.push(`the ${S.roadmaps.some(u => u.key === k) ? 'live roadmap' : 'open proposal'} ${k} is not accounted for (offered, dropped or closed with a reason)`);
  for (const c of S.inFlight) {
    const x = P.changes.find(y => y.name === c.name);
    const ways = c.branch ? `; the branch ${c.branch} holds ${holdsText(c, S.default)}. Three ways out: finish it under the old kit, park it with the owner's words, or, when the owner says nothing in it is wanted, delete the branch on their yes and run the survey again` : '';
    if (!x) out.push(`the change in flight ${c.name} is neither finished nor parked in the proposal${ways}`);
    else if (x.state === 'finished') out.push(c.branch ? `the change ${c.name} is still in flight (${c.branch}); it is not finished${ways}` : `the change ${c.name} is still in flight (${c.folder}); it is not finished: park it with the owner's words, or finish it under the old kit first`);
    else {
      if (!x.owner) out.push(`the change ${c.name} is parked with no owner words ("owner: \\"…\\"")`);
      if (!x.target || (x.target !== 'new' && !P.capabilities.has(x.target))) out.push(`the parked change ${c.name} names no capability of the proposal (or new) after "for:"`);
    }
  }
  for (const x of P.changes) if (!S.inFlight.some(c => c.name === x.name)) out.push(`the proposal names a change "${x.name}" that the survey does not show in flight`);
  for (const b of S.branches) {
    if (b.worktree) out.push(`the branch ${b.name} is checked out in the worktree ${b.worktree}: remove that worktree first (git worktree remove <path>), keeping the branch`);
    if (!b.merged && tryGit(S.top, ['show-ref', '--verify', '--quiet', `refs/heads/${OLD_PREFIX}${b.name.slice(CHANGE_PREFIX.length)}`]) !== null) out.push(`the branch ${OLD_PREFIX}${b.name.slice(CHANGE_PREFIX.length)} already exists, so ${b.name} cannot be renamed to it`);
  }
  const left = new Map(P.leave.map(x => [real(x.path), x]));
  for (const w of S.worktrees) {
    const x = left.get(real(w.path));
    if (!x) out.push(`the worktree ${w.path} (${w.branch ?? 'detached'}) is still there: remove it once its work is safe (git worktree remove <path>), or leave it with the owner's words under "## Worktrees"`);
    else if (!x.owner) out.push(`the worktree ${w.path} is left with no owner words ("owner: \\"…\\"")`);
  }
  for (const x of P.leave) if (!S.worktrees.some(w => real(w.path) === real(x.path))) out.push(`the proposal leaves a worktree "${x.path}" that the survey does not show`);
  if (!P.review) out.push('the proposal has no "## Architect review" section: run the architect review (move.mjs worker <project> --role architect), which writes it');
  else if (!P.review.by || !P.review.notes.length) out.push('the "## Architect review" section needs a line "- by: <model> · <effort>" and at least one line saying what the review changed or checked');
  if (P.settings === undefined) out.push('the proposal has no "## Settings" section: write "- none" when nothing of .osgk/ is carried');
  else if (P.settings) {
    const have = S.osgk.map(o => o.check).find(c => c && c.command?.length);
    if (!have || JSON.stringify(have.command) !== JSON.stringify(P.settings.command) || have.timeout !== P.settings.timeout) out.push('the check proposed for govkit.yaml is not the one .osgk/integration-check.yaml sets');
    if (/^check:/m.test(readText(join(S.top, 'govkit.yaml')) ?? '')) out.push('the project\'s govkit.yaml already sets a check');
  }
  return out;
}
const refused = (problems, tail = NOTHING_WRITTEN) => stop('check-refused', `the proposal has ${problems.length} problem${problems.length === 1 ? '' : 's'}:\n${problems.map(p => `- ${p}`).join('\n')}\n`, tail);

export function askText(S, P) {
  const reqs = new Map(S.specs.flatMap(s => s.requirements).map(r => [r.key, r])), L = [];
  L.push(`Moving ${S.top} from the old kit (${S.version}) to govkit. Nothing has been changed yet. The move is made on a branch, ${BRANCH}, and reaches the default branch (${S.default}) only on your own later yes.`, '');
  const total = S.specs.reduce((n, s) => n + s.requirements.length, 0), placed = P.placements.filter(x => !x.dropped && !x.merged);
  L.push(`Capabilities proposed (${P.capabilities.size}), each with its whole purpose and where its requirements come from (${placed.length} of the ${total} old requirements kept; corrections, merges and drops are listed below; every requirement by name is in the survey, and in capabilities/ once applied):`);
  if (P.review) L.push('', `The architect review (${P.review.by}) changed and checked:`, ...P.review.notes.map(x => `  - ${x}`));
  for (const [name, c] of P.capabilities) {
    const here = placed.filter(x => x.target === name);
    L.push('', `${name}`, ...PURPOSE_FIELDS.map(f => `  ${f}: ${c.fields[f]}`), `  Requirements (${here.length}):`);
    for (const s of S.specs) {
      const mine = here.filter(x => reqs.get(x.key)?.spec === s.name);
      if (!mine.length) continue;
      L.push(mine.length === s.requirements.length ? `    - from ${s.name}: all ${s.requirements.length}` : `    - from ${s.name}: ${mine.length} of ${s.requirements.length}: ${mine.map(x => reqs.get(x.key).title).join('; ')}`);
    }
  }
  const merged = P.placements.filter(x => x.merged);
  L.push('', `Requirements merged into another that states the same rule (${merged.length}), their scenarios kept under the one merged into:`, ...(merged.length ? merged.map(x => `  - ${x.key} into ${x.into}`) : ['  none']));
  const dropped = P.placements.filter(p => p.dropped);
  L.push('', `Old specs merged or split: ${S.specs.map(s => `${s.name} → ${[...new Set(P.placements.filter(p => p.key.startsWith(`${s.name}/`)).map(p => (p.dropped ? '(dropped)' : p.target)))].join(' + ') || 'nowhere'}`).join('; ') || 'none'}.`);
  L.push('', `Requirements dropped (${dropped.length}):`, ...(dropped.length ? dropped.map(p => `  - ${p.key}: ${p.reason}`) : ['  none']));
  L.push('', `Requirements that look out of date (${P.outdated.length}), with my recommendation for each:`, ...(P.outdated.length ? P.outdated.map(o => `  - ${o.key}: ${o.rec}${o.text ? ` (${o.text})` : ''}`) : ['  none']));
  const wants = P.wants.filter(w => w.kind !== 'closed'), closed = P.wants.filter(w => w.kind === 'closed');
  L.push('', `Unfinished wants (${wants.length}), each filed as a follow-up if kept, with a pointer to its place under history/:`, ...(wants.length ? wants.map(w => `  - ${w.key} → ${w.kind === 'keep' ? `keep, for ${w.target}` : `drop (${w.reason})`}: ${w.summary} [history/${[...S.roadmaps, ...S.proposals].find(u => u.key === w.key)?.file ?? w.key}]`) : ['  none']));
  if (closed.length) L.push('', `Closed with a reason (${closed.length}):`, ...closed.map(w => `  - ${w.key}: ${w.reason}`));
  const parked = P.changes.filter(c => c.state === 'parked');
  L.push('', `Changes parked (${parked.length}), each kept on a branch ${OLD_PREFIX}<name> and filed as a follow-up, on your words:`, ...(parked.length ? parked.map(c => `  - ${c.name} (for ${c.target}): "${c.owner}"`) : ['  none']));
  L.push('', `The old kit's extras to be removed (${S.extras.length}):`, ...(S.extras.length ? S.extras.map(f => `  ${f}`) : ['  none']));
  L.push(`The old kit's own listed files to be removed: ${S.listed.files.length}, among them ${S.listed.unrecorded.length} tracked file(s) its install record does not hold:`, ...(S.listed.unrecorded.length ? S.listed.unrecorded.map(f => `  ${f}`) : ['  none']));
  L.push(`The old block in AGENTS.md is removed${S.block ? '' : ' (there is none)'}, the rest of the file kept exactly.`);
  L.push(S.publication?.policy ? `The publication policy "${S.publication.policy}" is carried from AGENTS.md into govkit.yaml, and its section is removed from AGENTS.md.` : S.publication ? `AGENTS.md has a publication policy section govkit cannot read ("${S.publication.word ?? 'no Policy line'}"): it is left as it is, and govkit.yaml gets govkit's default, manual.` : 'AGENTS.md sets no publication policy: govkit.yaml gets govkit\'s default, manual.');
  L.push('', P.settings ? `Settings of .osgk/ proposed for govkit.yaml: a check before a merge, ${JSON.stringify(P.settings.command)}, timeout ${P.settings.timeout}.` : 'Settings of .osgk/ proposed for govkit.yaml: none.');
  L.push(S.osgk.length ? `.osgk/ is kept whole under history/ (${S.osgk.map(o => o.file).join(', ')}).` : 'The project has no .osgk/.');
  const to = b => `${b.name} → ${OLD_PREFIX}${b.name.slice(CHANGE_PREFIX.length)}`;
  const gone = S.branches.filter(b => b.merged).map(b => `${b.name} (last commit ${lastCommit(S.top, b.name)})`), branches = S.branches.filter(b => b.work).map(to), empty = S.branches.filter(b => !b.merged && !b.work).map(to);
  L.push('', `Branches to be deleted (${gone.length}), already merged into ${S.default}, so they hold nothing it does not (the report gives each last commit, so it can be made again):`, ...(gone.length ? gone.map(b => `  ${b}`) : ['  none']));
  L.push('', `Branches to be renamed (${branches.length}), not merged into ${S.default}, kept unchanged so that govkit does not mistake them for its own changes:`, ...(branches.length ? branches.map(b => `  ${b}`) : ['  none']));
  L.push('', `Branches to be renamed (${empty.length}) that hold nothing ${S.default} lacks (a merge would change nothing), kept until you say which to keep; the report asks:`, ...(empty.length ? empty.map(b => `  ${b}`) : ['  none']));
  L.push('', `Places that name the old kit (${S.names.length} file${S.names.length === 1 ? '' : 's'}); the move lists them and edits none:`, ...(S.names.length ? S.names.map(n => `  ${n.file} (${n.lines.length} line${n.lines.length === 1 ? '' : 's'})`) : ['  none']));
  const pk = k => S.paths.filter(x => x.kind === k), lines = n => `${n.file} (${n.lines.length} line${n.lines.length === 1 ? '' : 's'})`;
  L.push('', `Rules rewritten so they still apply to the moved folders, each path given history/ in front: ${pk('patterns').map(lines).join(', ') || 'none'}.`);
  L.push(`Code and settings that use the old folders' paths, left as they are and likely to break after the move (${pk('code').length} file(s))${pk('code').length ? '; one follow-up is filed to update them' : ''}:`, ...(pk('code').length ? pk('code').map(n => `  ${lines(n)}`) : ['  none']));
  L.push(`Documents that mention those paths, left as they are: ${pk('docs').length} file(s).`);
  if (P.leave.length) L.push('', `Worktrees left as they are, on your words (${P.leave.length}):`, ...P.leave.map(x => `  - ${x.path}: "${x.owner}"`));
  L.push('', S.running.ok ? (S.running.agents.length ? `AGENTS ARE RUNNING in ${S.running.agents.join(', ')}: apply refuses until they stop.` : 'No agent is running in the project or its worktrees.') : `Whether an agent is running in the project could not be checked (${S.running.why}).`);
  L.push('', 'openspec/, roadmaps/, improvements/ and .osgk/ move unchanged under history/.', '');
  L.push('Say yes to the move exactly as proposed above, with every recommendation taken: the capabilities and their purposes, the merges, the drops, the requirements kept, corrected or dropped as recommended, the wants kept or dropped as recommended, the changes parked, the requirements merged, the files removed, the rules rewritten, the settings carried, the follow-ups filed, the merged branches deleted and the others renamed.');
  return L.join('\n') + '\n';
}
export function check(folder, {env = process.env} = {}) {
  const {S, P} = loadMove(folder, env), problems = problemsOf(S, P);
  if (problems.length) throw refused(problems);
  return {S, P, output: askText(S, P)};
}

// ---------------------------------------------------------------- apply
const readSet = (S, P) => {
  const reqs = new Map(S.specs.flatMap(s => s.requirements).map(r => [r.key, r])), caps = [];
  for (const [name] of P.capabilities) {
    const placed = [];
    for (const r of S.specs.flatMap(s => s.requirements)) {
      const p = P.placements.find(x => x.key === r.key);
      if (p && !p.dropped && !p.merged && p.target === name) {
        const o = P.outdated.find(x => x.key === r.key && x.rec === 'correct'), scenarios = [...r.scenarios];
        // Scenarios of the requirements merged into this one follow its own: an identical one once, a name already used marked with its origin.
        for (const m of P.placements.filter(x => x.merged && x.into === r.key)) for (const sc of reqs.get(m.key).scenarios) {
          const same = scenarios.find(x => x.name === sc.name);
          if (same && JSON.stringify([same.when, same.then]) === JSON.stringify([sc.when, sc.then])) continue;
          scenarios.push(same ? {...sc, name: `${sc.name} (from ${reqs.get(m.key).title})`} : sc);
        }
        placed.push({...reqs.get(r.key), scenarios, sentence: o ? o.text : r.sentence});
      }
    }
    caps.push({name, requirements: placed});
  }
  return caps;
};
export const capabilityText = cap => [`# ${cap.name}`, '', '## Requirements', ...cap.requirements.flatMap((r, i) => ['', `### Requirement: ${r.title} (R${i + 1})`, r.sentence, ...r.scenarios.flatMap(s => ['', `#### Scenario: ${s.name}`, ...s.when.map(w => `- WHEN ${w}`), ...s.then.map(t => `- THEN ${t}`)])])].join('\n') + '\n';
const prune = (dir, stopAt) => { for (let d = dir; d !== stopAt && d.startsWith(stopAt); d = dirname(d)) { try { rmdirSync(d); } catch { break; } } };
const dirty = top => (tryGit(top, ['status', '--porcelain']) ?? '').split('\n').filter(l => l && !/^.. "?\.govkit\//.test(l));

export function apply(folder, {kit = KIT_REPO, env = process.env} = {}) {
  const {S, P, text} = loadMove(folder, env), problems = problemsOf(S, P);
  if (problems.length) throw refused(problems);
  if (S.running.agents.length) throw stop('agents-running', `an agent is running in ${S.running.agents.join(', ')}. Wait until it stops (or ask the owner to stop it), then apply again.`);
  const top = S.top, W = worktreePath(top);
  const cur = tryGit(top, ['symbolic-ref', '--short', 'HEAD'])?.trim();
  if (cur !== S.default) throw stop('not-on-default', `the project's checkout is on ${cur ?? 'no branch'}, not on its default branch ${S.default}. The move is made from the default branch: check it out first.`);
  const d = dirty(top);
  if (d.length) throw stop('dirty-tree', `the project's tree has changes other than .govkit/ (${d.slice(0, 4).map(l => l.trim()).join(', ')}${d.length > 4 ? ', …' : ''}). Commit or put them away first.`);
  if (tryGit(top, ['show-ref', '--verify', '--quiet', `refs/heads/${BRANCH}`]) !== null || existsSync(W)) throw stop('branch-exists', `${BRANCH} already exists (or ${W}). To start again, remove the worktree and delete the branch: git -C ${top} worktree remove --force ${W}; git -C ${top} branch -D ${BRANCH}.`);
  const done = [], wrote = [], removed = [], moved = [];
  try {
    git(top, ['worktree', 'add', '-b', BRANCH, W, S.default]); done.push(`made the worktree ${W} on the new branch ${BRANCH}`);
    for (const f of [...S.listed.files, ...S.extras]) { rmSync(join(W, f), {force: true}); prune(dirname(join(W, f)), W); removed.push(f); }
    done.push(`removed ${removed.length} old-kit files`);
    const agents = join(W, 'AGENTS.md');
    if (S.block && existsSync(agents)) {
      const t = readFileSync(agents, 'utf8'), b = oldBlock(t);
      let rest = t.slice(0, b.start) + t.slice(b.end);
      if (b.start === 0 && rest.startsWith('\n')) rest = rest.slice(1);
      writeFileSync(agents, rest); removed.push('AGENTS.md (the old block only)'); done.push('removed the old block from AGENTS.md');
    }
    install({project: W, cwd: kit}); done.push('installed govkit from the kit repository\'s latest release');
    if (S.publication?.policy) {
      const f = join(W, 'govkit.yaml'), t = readFileSync(f, 'utf8');
      writeFileSync(f, /^publication:.*$/m.test(t) ? t.replace(/^publication:.*$/m, `publication: ${S.publication.policy}`) : `${t}${t.endsWith('\n') ? '' : '\n'}publication: ${S.publication.policy}\n`);
      wrote.push(`govkit.yaml (publication: ${S.publication.policy}, carried from AGENTS.md)`);
      if (existsSync(agents)) { const a = readFileSync(agents, 'utf8'), r = withoutPolicySection(a); if (r !== a) { writeFileSync(agents, r); removed.push('AGENTS.md (the publication policy section only)'); } }
      done.push('carried the publication policy into govkit.yaml');
    }
    if (P.settings) {
      const f = join(W, 'govkit.yaml'), t = readFileSync(f, 'utf8');
      writeFileSync(f, `${t}${t.endsWith('\n') ? '' : '\n'}check:\n  command: ${JSON.stringify(P.settings.command)}\n  timeout: ${P.settings.timeout}\n`); wrote.push('govkit.yaml (the check carried from .osgk/)');
    }
    const caps = readSet(S, P);
    mkdirSync(join(W, 'capabilities'), {recursive: true});
    for (const c of caps) { writeFileSync(join(W, requirementsFile(c.name)), capabilityText(c)); wrote.push(`${requirementsFile(c.name)} (${c.requirements.length} requirements)`); }
    done.push(`wrote ${caps.length} capability file(s)`);
    for (const n of ['openspec', 'roadmaps', 'improvements', '.osgk']) {
      if (!existsSync(join(W, n))) continue;
      mkdirSync(join(W, 'history'), {recursive: true}); renameSync(join(W, n), join(W, 'history', n)); moved.push(`${n} → history/${n}`);
    }
    done.push('moved the old folders under history/');
    for (const f of PATTERN_FILES) {
      if (!S.paths.some(x => x.file === f && x.kind === 'patterns') || !existsSync(join(W, f))) continue;
      const t = readFileSync(join(W, f), 'utf8'), n = S.paths.find(x => x.file === f).lines.length;
      writeFileSync(join(W, f), rewritePatterns(t)); wrote.push(`${f} (${n} rule${n === 1 ? '' : 's'} pointed at history/)`);
    }
    mkdirSync(moveDir(top), {recursive: true});
    writeFileSync(stateFile(top), JSON.stringify({proposal: sha(text), survey: surveyFingerprint(S), version: S.version, wrote, removed, moved, capabilities: caps.map(c => ({name: c.name, requirements: c.requirements.length}))}, null, 2) + '\n');
  } catch (e) {
    const why = String(e?.message ?? e).trim().split('\n')[0];
    throw new Refusal(`apply-failed (stop): ${why}\nDone before it failed: ${done.join('; ') || 'nothing'}.\nTo undo it, run these two commands (the project's own checkout and ${S.default} were never touched):\n  git -C ${top} worktree remove --force ${W}\n  git -C ${top} branch -D ${BRANCH}\n`);
  }
  return {output: `Applied on the branch ${BRANCH}, in the worktree ${W}. Nothing is committed.\nWritten (${wrote.length}):\n${wrote.map(x => `  ${x}`).join('\n')}\nRemoved (${removed.length}):\n${removed.map(x => `  ${x}`).join('\n')}\nMoved (${moved.length}):\n${moved.map(x => `  ${x}`).join('\n')}\nGovkit was installed (see govkit/install.json).\nNext: ask the owner, and on their yes run finish with their words.\n`};
}

// ---------------------------------------------------------------- finish
const today = () => new Date().toISOString().slice(0, 10);
const lastCommit = (top, ref) => tryGit(top, ['log', '-1', '--format=%H %s', ref])?.trim() || 'unknown';
const purposeText = (S, P, name, owner, base, env) => {
  const c = P.capabilities.get(name);
  return footText(`# ${name}\n\n## Purpose\n${PURPOSE_FIELDS.map(f => `- **${f}:** ${c.fields[f]}`).join('\n')}`, [['entry', '1'], ['kind', 'purpose'], ['record', 'capability'], ['action', 'move-from-old-kit'], ['route', 'none'], ['date', today()], ['session', env.GOVKIT_SESSION ?? env.PI_SESSION_ID ?? 'unknown'], ['authority', collapse(owner)], ['base', base], ['summary', collapse(c.fields['What it is'])]]);
};
// A finish that failed after its commit: what was done, one line each, and the commands that undo exactly that. It undoes nothing itself.
function finishFailed(e, {top, W, done, undo}) {
  const why = String(e?.message ?? e).trim().split('\n')[0];
  const cmds = [];
  if (!undo.worktreeRemoved && existsSync(W)) cmds.push(`git -C ${top} worktree remove --force ${W}`);
  if (undo.committed) cmds.push(`git -C ${top} branch -D ${BRANCH}`);
  for (const r of undo.renamed) cmds.push(`git -C ${top} branch -m ${r.to} ${r.from}`);
  for (const d of undo.deleted) cmds.push(`git -C ${top} branch ${d.name} ${d.last.split(' ')[0]}`);
  const records = [...undo.purposes, ...undo.filed.map(i => `follow-ups/${i}.md`)];
  if (records.length) cmds.push(`drop from the ${RECORDS_BRANCH} branch: ${records.join(', ')}`);
  return new Refusal(`finish-failed (stop): ${why}\nDone before it failed:\n${done.length ? done.map(d => `  - ${d}`).join('\n') : '  nothing'}\nTo undo it:\n${cmds.length ? cmds.map(c => `  ${c}`).join('\n') : '  nothing to undo'}\nThen start the move again from apply.\n`);
}
export function finish(folder, {owner, env = process.env} = {}) {
  if (!collapse(owner)) throw stop('needs-owner', 'finish takes the owner\'s own words, given to the ask that check printed: --owner "<their words>". Ask them, then run it again.');
  const first = survey(folder), W = worktreePath(first.top);
  refuseUnreadable(first);
  if (!existsSync(W) || !worktrees(first.top).some(w => w.branch === BRANCH)) throw stop('no-worktree', `there is no worktree for ${BRANCH} (expected ${W}). Run apply first.`);
  const {S, P, text} = loadMove(folder), problems = problemsOf(S, P), top = S.top;
  if (problems.length) throw refused(problems);
  let state;
  try { state = JSON.parse(readFileSync(stateFile(top), 'utf8')); } catch { throw stop('no-state', `${stateFile(top)} is missing: apply leaves it. Run apply again (remove the worktree and branch first).`); }
  if (state.proposal !== sha(text)) throw stop('proposal-changed', 'the proposal has changed since apply. The owner approved the text the check printed: run check, ask again, and apply again (remove the worktree and branch first).');
  if (state.survey !== surveyFingerprint(S)) throw stop('survey-changed', 'the project has changed since apply (the survey differs). Run check, ask again, and apply again (remove the worktree and branch first).');
  const words = collapse(owner), base = tryGit(top, ['rev-parse', '--short', S.default])?.trim() || 'none', kept = P.wants.filter(w => w.kind === 'keep'), parked = P.changes.filter(c => c.state === 'parked');
  git(W, ['add', '-A']);
  // Ignore rules can hide files the old folders track (a top-level rule, or a nested .gitignore of *). Add exactly those, by force: the paths the
  // default branch tracks under the old folders that now exist under history/, read as literal paths and passed on standard input.
  const forced = (tryGit(top, ['ls-tree', '-r', '-z', '--name-only', S.default, '--', ...MOVED]) ?? '').split('\0').filter(Boolean).map(f => `history/${f}`).filter(f => existsSync(join(W, f)));
  if (forced.length) git(W, ['add', '-f', '--pathspec-from-file=-', '--pathspec-file-nul'], {input: forced.join('\0'), env: {GIT_LITERAL_PATHSPECS: '1'}});
  // The old folders must arrive under history/ byte for byte: compare each file's blob and mode with the default branch's.
  const was = new Map((tryGit(top, ['ls-tree', '-r', S.default, '--', ...MOVED]) ?? '').split('\n').filter(Boolean).map(l => { const [m, , h] = l.split('\t')[0].split(' '); return [`history/${l.split('\t')[1]}`, `${m} ${h}`]; }));
  const now = new Map((tryGit(W, ['ls-files', '-s', '--', 'history/']) ?? '').split('\n').filter(Boolean).map(l => { const [m, h] = l.split('\t')[0].split(' '); return [l.split('\t')[1], `${m} ${h}`]; }));
  const changed = [...was].filter(([f, v]) => now.get(f) !== v).map(([f]) => f);
  if (changed.length) throw stop('history-changed', `${changed.length} file(s) would not arrive under history/ unchanged (${changed.slice(0, 5).join(', ')}${changed.length > 5 ? ', …' : ''}), most likely through a line-ending rule or an ignore rule. Nothing is committed; the worktree is as apply left it. Find the rule (git check-attr -a <file>, git check-ignore -v <file>), tell the owner, and start again.`, '');
  // From the commit on, each change is noted as it is made, so that a failure part-way can say what was done and how to undo exactly that.
  const done = [], undo = {committed: false, purposes: [], filed: [], deleted: [], renamed: [], worktreeRemoved: false};
  const filed = [], renamed = [], deleted = [], empty = [];
  let sha1;
  try {
  git(W, ['commit', '-q', '-m', `Move this project from the old kit to govkit\n\nThe owner approved the move: "${words}"`]);
  sha1 = tryGit(W, ['rev-parse', '--short', 'HEAD'])?.trim();
  undo.committed = true; done.push(`committed the move on the branch ${BRANCH} (${sha1})`);
  const ctx = {repo: top, kitRoot: KIT_ROOT, env};
  const purposes = [...P.capabilities.keys()].map(purposeFile);
  commitRecords({repo: top, files: [...P.capabilities.keys()].map(n => ({path: purposeFile(n), content: purposeText(S, P, n, words, base, env)})), message: `purposes: ${[...P.capabilities.keys()].join(', ')} (moved from the old kit)`});
  undo.purposes = purposes; done.push(`committed the purposes on the ${RECORDS_BRANCH} branch: ${purposes.join(', ')}`);
  const file = (target, summary, why, seen) => { const id = commitFollowUp(ctx, {target: checkTarget(top, target), summary: collapse(summary).slice(0, 200), seenIn: 'move-from-old-kit', owner: words, bodies: {why, seen, approach: 'none', notChecked: 'nothing'}}).id; filed.push(id); undo.filed.push(id); done.push(`filed the follow-up ${id} on the ${RECORDS_BRANCH} branch`); };
  for (const w of kept) {
    if (w.key === 'new') { file(w.target, w.summary, 'Found during the move to govkit (by the architect review or the moving agent), and kept by the owner.', 'In the move\'s proposal; the move carried the requirements as they were.'); continue; }
    file(w.target, w.summary, 'The owner kept this unfinished want of the old kit when the project moved to govkit; it needs requirements written and approved before it is planned.', `In the old kit's ${w.key}; its place after the move is history/${[...S.roadmaps, ...S.proposals].find(u => u.key === w.key).file}.`);
  }
  const code = S.paths.filter(x => x.kind === 'code');
  if (code.length) file('new', `Update the code and settings that still use the old folders' paths (${MOVED.map(m => `${m}/`).join(', ')})`, `The move put these folders under history/, so ${code.length} file(s) that use their paths may no longer work.`, `${code.slice(0, 20).map(n => `${n.file} (lines ${n.lines.map(x => x.n).slice(0, 8).join(', ')})`).join('; ')}${code.length > 20 ? `; and ${code.length - 20} more (the survey lists them)` : ''}.`);
  for (const c of parked) { const kept = S.branches.some(x => x.work && x.name === `${CHANGE_PREFIX}${c.name}`); file(c.target, `Finish the parked change ${c.name}${kept ? ` (branch ${OLD_PREFIX}${c.name})` : ''}`, `The owner parked this change of the old kit when the project moved to govkit: "${c.owner}".`, `${kept ? `Its work is unchanged on the branch ${OLD_PREFIX}${c.name} (formerly ${CHANGE_PREFIX}${c.name})` : 'It has no unmerged branch'}${c.name && S.inFlight.find(x => x.name === c.name)?.folder ? `; its folder is under history/${S.inFlight.find(x => x.name === c.name).folder}` : ''}.`); }
  for (const b of S.branches) {
    if (b.merged) { const last = lastCommit(top, b.name); git(top, ['branch', '-D', b.name]); deleted.push({name: b.name, last}); undo.deleted.push({name: b.name, last}); done.push(`deleted the branch ${b.name} · last commit ${last}`); }
    else { const to = `${OLD_PREFIX}${b.name.slice(CHANGE_PREFIX.length)}`; git(top, ['branch', '-m', b.name, to]); renamed.push(`${b.name} → ${to}`); undo.renamed.push({from: b.name, to}); done.push(`renamed the branch ${b.name} → ${to}`); if (!b.work) empty.push(`${to} · last commit ${lastCommit(top, to)}`); }
  }
  git(top, ['worktree', 'remove', '--force', W]);
  undo.worktreeRemoved = true; done.push(`removed the worktree ${W}`);
  } catch (e) { throw finishFailed(e, {top, W, done, undo}); }
  const dropped = P.placements.filter(p => p.dropped), droppedWants = P.wants.filter(w => w.kind === 'drop');
  const L = [`The move of ${top} is committed on the branch ${BRANCH} (${sha1}). ${S.default} is where it was.`, ''];
  L.push('Moved:', ...S.specs.map(s => `  ${s.name} (${s.requirements.length} requirements) → ${[...new Set(P.placements.filter(p => p.key.startsWith(`${s.name}/`) && !p.dropped).map(p => `${p.target}`))].join(' + ') || 'nothing'}`), ...state.capabilities.map(c => `  capability ${c.name}: ${c.requirements} requirements, with its purpose on the records branch`));
  L.push('', 'Kept as history, unchanged:', ...state.moved.map(m => `  ${m}`), ...(state.moved.length ? [] : ['  none']));
  L.push('', `Removed: ${state.removed.length} item(s) of the old kit:`, ...state.removed.map(x => `  ${x}`));
  L.push('', `Dropped: ${dropped.length} requirement(s) and ${droppedWants.length} want(s):`, ...dropped.map(p => `  requirement ${p.key}: ${p.reason}`), ...droppedWants.map(w => `  want ${w.key}: ${w.reason}`));
  L.push('', `Branches deleted, already merged into ${S.default} (${deleted.length}):`, ...deleted.map(d => `  ${d.name} · last commit ${d.last}`), ...(deleted.length ? [] : ['  none']));
  L.push('', `Branches renamed (${renamed.length}):`, ...renamed.map(r => `  ${r}`), ...(renamed.length ? [] : ['  none']));
  L.push('', 'Left for you:', `  follow-ups kept (${filed.length}): ${filed.join(', ') || 'none'}`, `  changes parked: ${parked.map(c => c.name).join(', ') || 'none'}`, `  places that name the old kit, not edited: ${S.names.map(n => n.file).join(', ') || 'none'}`, `  code and settings that use the old folders' paths, not edited: ${S.paths.filter(x => x.kind === 'code').map(n => n.file).join(', ') || 'none'}`, ...(P.leave.length ? [`  worktrees left as they were: ${P.leave.map(x => x.path).join(', ')}`] : []),
    ...(empty.length ? [`  renamed branches that hold nothing ${S.default} lacks (${empty.length}); which do you want to keep? The others can then be deleted, and a deleted one can be made again from its last commit for about two weeks:`, ...empty.map(e => `    ${e}`)] : []), `  the merge of ${BRANCH} into ${S.default}, which needs your own yes`);
  L.push('', `To undo the move before the merge: delete the branch (git branch -D ${BRANCH}); rename the ${OLD_PREFIX} branches back${renamed.length ? ` (${renamed.map(r => `git branch -m ${r.split(' → ')[1]} ${r.split(' → ')[0]}`).join('; ')})` : ''}${deleted.length ? `; make each deleted branch again at its last commit (${deleted.map(d => `git branch ${d.name} ${d.last.split(' ')[0]}`).join('; ')})` : ''}; and drop the purposes and follow-ups the move recorded on the ${RECORDS_BRANCH} branch (${[...P.capabilities.keys()].map(purposeFile).join(', ')}${filed.length ? `, ${filed.map(i => `follow-ups/${i}.md`).join(', ')}` : ''}).`);
  return {output: L.join('\n') + '\n', filed, renamed, deleted, empty};
}

// ---------------------------------------------------------------- workers
// A visible Paseo session on the project (a workspace of its own, detached from the caller), started with the role first in its title.
// It writes only under .govkit/move/ and commits nothing. The moving agent reads its result; the owner sees it in Paseo.
export const WORKER_MODELS = {architect: {model: 'claude-bridge/claude-fable-5-2', thinking: 'high', minutes: '15 to 45'}, grouping: {model: 'claude-bridge/claude-fable-5-2', thinking: 'medium', minutes: '10 to 30'}};
export function workerPrompt(role, S, {specs = [], part = 1} = {}) {
  const md = moveDir(S.top), skill = join(import.meta.dirname, 'SKILL.md'), rule = join(KIT_ROOT, 'rules', 'capabilities.md'), helper = fileURLToPath(import.meta.url);
  const read = `Read: the survey ${join(md, 'survey.txt')}; the proposal's form, in the section "The proposal file" of ${skill}; the rule for grouping requirements into capabilities, ${rule}; and the project's code wherever a requirement's truth depends on it.`;
  const limits = 'Change no file outside .govkit/move/, commit nothing, run nothing that changes the project, and finish with a summary of at most ten lines.';
  if (role === 'grouping') return `You group part ${part} of a project's old specs into govkit capabilities, for its move from the old kit. The project is ${S.top}. ${read}\nYour specs: ${specs.join(', ')}. Write ${join(md, `part-${part}.md`)} with the sections "## Capabilities", "## Requirements" and "## Out of date" only, in the proposal's form, covering every requirement of your specs and no other. Use a line \`<spec>/*\` where a spec moves whole. Name each capability for the question it answers; another part may use the same name, and the moving agent joins the parts. Merge a requirement into another of your specs that states the same rule (\`→ merged into: \\\`<spec>/<requirement>\\\`\`). Flag as out of date only what the code shows, citing file:line. ${limits}`;
  return `You are the architect reviewing the move of a project from the old kit to govkit, so that its owner need not read every capability and requirement. The project is ${S.top}. ${read} The proposal is ${proposalFile(S.top)}.\nMake the capabilities and requirements right, editing the proposal in place:\n- grouping: regroup, split, join or rename capabilities so each answers one question, by the rule; keep \`<spec>/*\` lines where a spec moves whole;\n- purposes: rewrite each of the five parts in plain words, true to the project;\n- duplicates: where two requirements state the same rule, merge one into the other (\`→ merged into: \\\`<spec>/<requirement>\\\`\`), and correct the kept one's sentence if the merge changes it;\n- truth: check requirements against the code; correct (with the corrected sentence) or drop (with the reason and file:line) what is out of date; never drop or weaken a requirement only because it is long or awkward;\n- scenarios are carried word for word: where one should be rewritten or a requirement split, add a want \`- \\\`new\\\` · keep · for: <capability> · <what to do>\`.\nThen write the section "## Architect review": a line \`- by: <your model> · <your effort>\`, then one line for each decision of note (what you changed and why, and what you checked and found sound), at most 25 lines, in plain words for the owner, who reads these lines instead of every requirement.\nRun \`node ${helper} check ${S.top}\` until it prints the ask; fix each problem it names that is yours. ${limits}`;
}
export function worker(folder, {role, specs, part, model, thinking, env = process.env} = {}) {
  if (!WORKER_MODELS[role]) throw stop('bad-role', `--role is architect or grouping, not "${role ?? ''}".`);
  const S = survey(folder, {env});
  refuseUnreadable(S);
  const list = role === 'grouping' ? String(specs ?? '').split(',').map(x => x.trim()).filter(Boolean) : [];
  if (role === 'grouping') { const unknown = list.filter(x => !S.specs.some(s => s.name === x)); if (!list.length || unknown.length) throw stop('bad-specs', `--specs names the specs of this part, comma-separated, from the survey${unknown.length ? `; not specs: ${unknown.join(', ')}` : ''}.`); }
  if (role === 'architect' && !existsSync(proposalFile(S.top))) throw stop('no-proposal', `there is no proposal at ${proposalFile(S.top)} for the architect to review. Write it first.`);
  const l = launcherFor(env);
  if (!l || l.kind !== 'paseo') throw stop('no-paseo', 'a worker is started through Paseo, so that the owner can see it; there is no paseo command here (GOVKIT_PASEO_CLI, or paseo on PATH).');
  const m = model ?? WORKER_MODELS[role].model, effort = thinking ?? WORKER_MODELS[role].thinking, cut = m.indexOf('/');
  if (cut < 1) throw stop('bad-model', `--model is <provider>/<model>, not "${m}".`);
  mkdirSync(moveDir(S.top), {recursive: true}); writeFileSync(join(moveDir(S.top), 'survey.txt'), surveyText(S));
  const name = S.top.split('/').pop(), title = `${role}: ${name} move${role === 'grouping' ? ` part ${part ?? 1}` : ''}`;
  const ws = ensureWorkspace(l, {repo: S.top, path: S.top, title});
  if (!ws.id) throw stop('no-workspace', `Paseo made no workspace for ${S.top} (${ws.why}); without one the worker would start in this session's folder.`);
  const r = startWorker(l, {workspace: ws.id, cwd: S.top, title, provider: m.slice(0, cut), model: m.slice(cut + 1), thinking: effort, prompt: workerPrompt(role, S, {specs: list, part: Number(part ?? 1)}), child: true});
  return {ref: r.ref, output: `Started the ${role} worker "${title}" (${r.ref}) on ${m} at ${effort} thinking, in its own Paseo workspace, ${r.detachFailed ? `NOT detached (${r.detachFailed}): it may be hidden under this session` : 'detached so that the owner sees it'}. Expected: ${WORKER_MODELS[role].minutes} minutes. Look in on it with: paseo inspect ${r.ref}\n`};
}

// ---------------------------------------------------------------- the command line
export function main(argv) {
  const [step, folder, ...rest] = argv, opt = k => { const i = rest.indexOf(`--${k}`); return i >= 0 ? rest[i + 1] : undefined; };
  const run = {survey: () => ({output: surveyText(survey(folder))}), check: () => check(folder), apply: () => apply(folder, {kit: opt('kit') ? resolve(opt('kit')) : KIT_REPO}), finish: () => finish(folder, {owner: opt('owner')}),
    worker: () => worker(folder, {role: opt('role'), specs: opt('specs'), part: opt('part'), model: opt('model'), thinking: opt('thinking')})}[step];
  if (!run) throw stop('unknown-step', `"${step ?? ''}" is not a step. The steps are survey, check, apply, finish and worker: node .agents/skills/move-from-old-kit/move.mjs <step> <project folder>.`);
  return run().output;
}
if (process.argv[1] && real(process.argv[1]) === real(fileURLToPath(import.meta.url))) {
  try { process.stdout.write(main(process.argv.slice(2))); } catch (e) { process.stderr.write(`${e instanceof Refusal ? e.message : e?.stack ?? e}\n`); process.exit(e?.exit ?? 1); }
}
