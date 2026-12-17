// Shared by the action-command tests: scratch repositories, refusals, and drafts filled as an agent would fill them.
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync, readdirSync, lstatSync, cpSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, route as realRoute, open, targetOf, stageOf, draftDir, readStart} from '../../govkit/bin/lib/action.mjs';
import {draftPlan} from '../../govkit/bin/lib/place-state.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {approvedOf, phaseOneRatingsOf} from '../../govkit/bin/lib/plan.mjs';
import {sha1, updateStart} from '../../govkit/bin/lib/target.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {scenarioRows} from '../../govkit/bin/lib/plan-state.mjs';
import {recordNew, recordSubmit, kindOfFile} from '../../govkit/bin/lib/record-cmd.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';
import {assembleChange} from '../../govkit/bin/lib/change-artifact.mjs';

export const kitRoot = join(import.meta.dirname, '..', '..', 'govkit'), KIT = join(kitRoot, 'bin', 'govkit.mjs');
// No test starts a session, and none reads the owner's own host file of model choices: the host folder is a scratch path that is never made.
export const NO_HOST_CONFIG = join(tmpdir(), 'govkit-tests-no-host-config');
// A test never acts as the Paseo session that happens to run it.
// Nor does it read the model of the session that runs it (PI_PROVIDER, PI_MODEL, PI_REASONING_LEVEL).
const {PASEO_AGENT_ID: _session, PI_PROVIDER: _p, PI_MODEL: _m, PI_REASONING_LEVEL: _r, ...BASE_ENV} = process.env;
export const NOLAUNCH = {...BASE_ENV, GOVKIT_LAUNCHER: 'none', XDG_CONFIG_HOME: NO_HOST_CONFIG};
export const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8'});

// A scratch repository on branch main with one commit.
const initRepo = repo => {
  git(repo, 'init', '-q', '-b', 'main');
  git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
  writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
};
// One pristine one-commit main repository per test process, built lazily and removed when the process ends.
let templateRepo = null, templateHooked = false;
const removeTemplate = () => { if (templateRepo) { rmSync(templateRepo, {recursive: true, force: true}); templateRepo = null; } };
const pristineTemplate = () => {
  if (!templateRepo) {
    if (!templateHooked) {
      templateHooked = true;
      process.on('exit', removeTemplate);
      for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(1));
    }
    const dir = mkdtempSync(join(tmpdir(), 'kit-template-'));
    try { initRepo(dir); templateRepo = dir; }
    catch (e) { rmSync(dir, {recursive: true, force: true}); throw e; }
  }
  return templateRepo;
};
// The cached pristine template folders still on disk (for the test of the helper).
export const templateFolders = () => templateRepo ? [templateRepo] : [];
// A cheap filesystem fingerprint of a fresh copy, used only to notice a case that changed the copy before its first `built` call.
const treeToken = (dir, rel = '') => {
  const parts = [];
  for (const name of readdirSync(join(dir, rel)).sort()) {
    const r = rel ? `${rel}/${name}` : name, f = join(dir, r), st = lstatSync(f);
    parts.push(`${r}:${st.size}:${st.mtimeMs}:${st.mode}`);
    if (st.isDirectory()) parts.push(treeToken(dir, r));
  }
  return parts.join(';');
};
const freshCopies = new Map();   // a fresh inRepo copy's folder → its fingerprint at copy time
// Runs fn(repo) in a full copy of the pristine template repository; removes the copy afterwards, even on failure.
export function inRepo(fn, prefix = 'kit-test-') {
  const repo = mkdtempSync(join(tmpdir(), prefix));
  try { cpSync(pristineTemplate(), repo, {recursive: true}); freshCopies.set(repo, treeToken(repo)); return fn(repo); }
  finally { freshCopies.delete(repo); rmSync(repo, {recursive: true, force: true}); }
}

// ---- built starting states: a state that costs seconds to build is built once per test process and copied into each case.
const states = new Map();   // key → {dir, value}: a built state (a folder of its own) and what its builder returned, at that folder's path
const tokens = new Map();   // a case's folder → {key, fp}: the built state it was last made into, and how it looked then
let hooked = false;
const removeStates = () => { for (const {dir} of states.values()) rmSync(dir, {recursive: true, force: true}); states.clear(); };
// Plain data: no function, and no string that names a temporary path (the case's own folder, or any other a case made).
const plain = v => v === null || ['undefined', 'number', 'boolean'].includes(typeof v) || (typeof v === 'string' && !v.includes(tmpdir()))
  || (Array.isArray(v) ? v.every(plain) : typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && Object.values(v).every(plain));
const swap = (v, from, to) => typeof v === 'string' ? v.split(from).join(to) : Array.isArray(v) ? v.map(x => swap(x, from, to)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x, from, to)])) : v;
const rewritePaths = (dir, from, to, rel = '') => {
  for (const name of readdirSync(join(dir, rel))) {
    const r = rel ? `${rel}/${name}` : name, f = join(dir, r);
    if (r === '.git/objects') continue;
    const st = lstatSync(f);
    if (st.isDirectory()) rewritePaths(dir, from, to, r);
    else if (st.isFile()) {
      const buf = readFileSync(f);
      if (buf.includes(from)) writeFileSync(f, Buffer.from(buf.toString('latin1').split(from).join(to), 'latin1'));
    }
  }
};
// `dest` becomes a full copy of `src` (never hard links), with `src`'s path replaced by `dest`'s in every text file outside .git/objects.
const copyState = (src, dest) => {
  for (const name of readdirSync(dest)) rmSync(join(dest, name), {recursive: true, force: true});
  execFileSync('cp', ['-R', '-p', '--reflink=never', `${src}/.`, dest]);
  rewritePaths(dest, src, dest);
};
// How a folder looks to git: every ref and the status. It tells a folder that is still the state it was copied into from one a case has changed.
const looks = repo => `${git(repo, 'for-each-ref', '--format=%(objectname) %(refname)')}\n${git(repo, 'status', '--porcelain', '-uall')}`;
const pristine = repo => git(repo, 'for-each-ref', '--format=%(refname)').trim() === 'refs/heads/main' && git(repo, 'rev-list', '--all', '--count').trim() === '1' && git(repo, 'status', '--porcelain').trim() === '';
// `fn(repo, ...args)` changes `repo` and may return paths inside it. The first call that finds `repo` in a given state builds the result in a folder of
// its own, from a copy of the state it started from; every call then makes `repo` a full copy of that result, with its path replaced by `repo` in its
// text files (outside .git/objects) and in the returned value. The state a call started from is known only when `repo` is a fresh scratch repository or
// was last made by this helper and is unchanged since: any other call, and a call with an argument that is a function or a string naming a temporary path
// (the case's own folder included), builds fresh in `repo`, as if the helper were not used. The built folders are removed when the process ends.
export function built(repo, fn, ...args) {
  const fresh = () => { tokens.delete(repo); freshCopies.delete(repo); return fn(repo, ...args); };
  if (!plain(args)) return fresh();
  const was = tokens.get(repo);
  let from = was && was.fp === looks(repo) ? was.key : null;
  if (from === null) {
    const token = freshCopies.get(repo);
    if (token !== undefined) {
      freshCopies.delete(repo);
      if (treeToken(repo) === token) from = 'init';
    }
    if (from === null) from = pristine(repo) ? 'init' : null;
  }
  if (from === null) return fresh();
  const key = JSON.stringify([from, fn.name, args]);
  if (!states.has(key)) {
    if (!hooked) { hooked = true; process.on('exit', removeStates); for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(1)); }
    const dir = mkdtempSync(join(tmpdir(), 'kit-built-'));
    try {
      if (from === 'init') initRepo(dir); else copyState(states.get(from).dir, dir);
      states.set(key, {dir, value: fn(dir, ...args)});
    } catch (e) { rmSync(dir, {recursive: true, force: true}); throw e; }
  }
  const {dir, value} = states.get(key);
  freshCopies.delete(repo);
  copyState(dir, repo);
  tokens.set(repo, {key, fp: looks(repo)});
  return swap(value, dir, repo);
}
// The built folders still on disk (for the test of the helper).
export const builtFolders = () => [...states.values()].map(o => o.dir);
export const ctx = (repo, env = {GOVKIT_SESSION: 's1'}) => ({repo, cwd: repo, env, kitRoot});
export const refused = (code, fn, cls) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (${cls ?? ''}`) && e.exit === 1, `expected ${code}${cls ? ` (${cls})` : ''}`);
export const intentDir = (repo, name = 'p1') => join(repo, '.govkit', 'drafts', `plan-${name}`);
// A research draft (`govkit record new <name> question|report|note`): the start makes none, it waits on the planner's choice. Returns its path.
export const researchDraft = (repo, kind = 'question', name = 'p1') => { recordNew(ctx(repo), {name, kind}); return join(intentDir(repo, name), `research.${kind}.md`); };
export const read = f => readFileSync(f, 'utf8');
// Submits a draft file as an agent would (`govkit record submit`); a file that is not a draft is left alone. Returns the receipt, or null.
export function submitDraft(file) {
  const m = /^(.*)\/\.govkit\/drafts\/plan-([^/]+)\/([^/]+)$/.exec(file), k = m && kindOfFile(m[3]);
  if (!k) return null;
  try { const r = recordSubmit(ctx(m[1]), {name: m[2], kind: k.kind, id: k.id}); if (process.env.DBG && !r.complete) console.error('INCOMPLETE', file.split('/').pop(), r.output); return r; } catch (e) { if (e instanceof Refusal) { if (process.env.DBG) console.error('SUBMIT REFUSED', file.split('/').pop(), e.message); return null; } throw e; }
}
// The agent's step before a route: every draft changed since `start` made it is submitted (`govkit record submit`).
export function submitAll(c, name) {
  const t = targetOf(name), dir = draftDir(c.repo, t, stageOf(c.repo, t)), st = readStart(dir);
  for (const [file, d] of Object.entries(st?.drafts ?? {})) { const p = join(dir, file); if (existsSync(p) && sha1(readFileSync(p, 'utf8')) !== d.sha1) submitDraft(p); }
}
export const route = (c, o) => { try { submitAll(c, o.name); } catch (e) { if (!(e instanceof Refusal)) throw e; } return realRoute(c, o); };
export const edit = (file, from, to) => { writeFileSync(file, read(file).replace(from, to)); submitDraft(file); };


// Fills a ledger draft so that validateEntry passes: every empty header value, every section. `authority` stays empty unless given.
export function fill(file, {extra = {}, open = false} = {}) {
  const out = [], defaults = {approved: 'meaning', 'meaning-unchanged': 'yes', summary: 'a summary', 're-check': 'in context: a small edit made in the test', reviewer: 'same context · test', concerns: 'none'};
  let header = true, first = true;
  for (const line of read(file).split('\n')) {
    if (header) {
      if (line === '') header = false;
      const m = /^([a-z-]+):(.*)$/.exec(line), open = m && (m[2] === '' || /<[^<>]+>/.test(m[2]) || (extra[m[1]] !== undefined && m[1] !== 'authority'));   // empty, a placeholder, or given
      out.push(open && (m[1] !== 'authority' || extra.authority) ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
    } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); if (open && first) out.push('- [open] a finding'); first = false; }
    else if (line === '' || line.startsWith('<')) { /* guidance dropped */ }
  }
  let text = out.join('\n').replace(/\n*$/, '\n');
  const m = /^(.*)\/\.govkit\/drafts\/plan-([^/]+)\/plan-ledger\.completion\.md$/.exec(file);
  if (m) {   // a completion entry holds a line for each scenario of the plan, as the owner's rows read
    const rows = scenarioRows(ctx(m[1]), {name: m[2]}).map(r => `- ${r.key}: ${r.by === 'owner' ? 'observed: the owner looked at it and it works' : 'accepted on the proof: the test'}`);
    text = text.replace('## Scenarios\nFilled in.', `## Scenarios\n${rows.join('\n') || 'none'}`);
  }
  writeFileSync(file, text);
  submitDraft(file);
}

// The requirements of capability `notes` on main: R1.
export const REQS = `# notes

## Requirements

### Requirement: Notes survive a restart (R1)
Notes are kept in a file.

#### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it

(plan \`seed\`)
`;
// What a record of an item, purpose or follow-up ends with, as the commands write it.
export const foot = (kind, record, {base = 'none', summary = 'a summary', status, note = ''} = {}) => `## Record
- entry: 1
- kind: ${kind}
- record: ${record}
- action: planning
- route: intent approved
- date: 2026-01-01
- session: s0
- authority: yes
- base: ${base}
- summary: ${summary}${status ? `\n- status: ${status}\n- note:${note ? ` ${note}` : ''}` : ''}
`;
export const PURPOSE_BODY = c => `# ${c}

## Purpose

- **What it is:** keeps notes.
- **Why it exists:** the owner forgets things.
- **Who uses it, and for what:** the owner, to remember.
- **Scope:** notes / no sync
- **Success:** the owner remembers.
`;
// The purpose as a record on the records branch.
export const PURPOSE = c => `${PURPOSE_BODY(c)}\n${foot('purpose', 'capability', {summary: 'keeps notes.'})}`;
// An item body (title to follow-ups) that adds one requirement to `cap` (and depends on `deps`), or changes R1 of notes when `change`.
export function itemBody({cap = 'notes', deps = [], add = 'Notes can be searched', change = false, noChange = false} = {}) {
  return `# It works

## Why
Notes are lost. The owner wants them kept.

## Contributes to
- ${cap}: it works.
- Objective: owner experience.

## What changes
- It works.

## Why this is the least
A smaller change would leave the wanted outcome undone.

## You will see
- It works.

## Not included
Sync.

## Depends on
${deps.length ? deps.map(d => `- \`${d}\`: it builds on it`).join('\n') : 'none'}

## Capability: ${cap}

${noChange ? 'No requirement changes: it serves the capability and changes none of its requirements.' : change ? `### Changed requirements

#### Requirement: Notes survive a restart (R1)
Notes are kept in a database.

##### Scenario: A note is kept after the terminal closes
- WHEN a note is added and the terminal is closed
- THEN \`list\` shows it` : `### Added requirements

#### Requirement: ${add}
Searching finds notes by a word.

##### Scenario: A word finds a note
- WHEN a note holds "milk" and \`find milk\` runs
- THEN the note is printed`}

## Follow-ups taken up
none
`;
}
// Writes a draft: the body given, then the foot the draft has (its summary set when one is given).
export function writeItem(file, body, summary = `outcome of ${file.replace(/.*item\.|\.md$/g, '')}`) {
  const text = read(file), at = text.indexOf('\n## Record\n'), head = text.slice(at + 1).replace(/^- summary:.*$/m, `- summary: ${summary}`);
  writeFileSync(file, `${body.replace(/\n+$/, '')}\n\n${head}`);
  submitDraft(file);
}
// Writes a purpose draft for capability `c`, keeping the foot of the draft.
export const writePurpose = (file, c, body = PURPOSE_BODY(c)) => writeItem(file, body, 'keeps notes.');
// Seeds the project: the notes purpose on the records branch, its requirements on main.
export function seed(repo, {items = {}} = {}) {
  execFileSync('mkdir', ['-p', join(repo, 'capabilities')]);
  writeFileSync(join(repo, 'capabilities', 'notes.md'), REQS);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'requirements');
  const base = git(repo, 'rev-parse', '--short', 'HEAD').trim();
  const files = [{path: 'capabilities/notes/purpose.md', content: PURPOSE('notes')}];
  for (const [id, o] of Object.entries(items)) files.push({path: `items/${id}.md`, content: itemRecord(id, {base, ...o})});
  commitRecords({repo, files, message: 'seed'});
  return base;
}
export function itemRecord(id, {base = 'none', status = 'wanted', note = '', ...o} = {}) {
  return `${itemBody(o)}\n${foot('item', 'items', {base, summary: `outcome of ${id}`, status, note})}`;
}
// An item record with the body given (title to follow-ups) and the foot of itemRecord.
export const withBody = (id, base, text, o = {}) => { const r = itemRecord(id, {base, ...o}); return `${text.replace(/\n+$/, '')}\n\n${r.slice(r.indexOf('## Record'))}`; };
// An owner route as the card asks: the check first (it stores the fingerprints), then the route with the owner's words.
export const checked = (c, args) => { route(c, {...args, check: true}); return route(c, args); };
// The first look at the work's ratings, given after `start planning` as the card asks.
export const rateStartingItems = (c, name = 'p1', words = ['risk', 'low', 'openness', 'low', 'reach', 'low']) => level(c, {name, words, why: words.filter((_, i) => i % 2 === 0).map(f => `${f} assessed for this fixture`)});
export const firstLook = rateStartingItems; // older fixtures use this name
// planning at the intent stage, with drafted items (id → itemBody options) and purposes, then intent approved.
export function approveIntent(repo, {name = 'p1', items = {alpha: {}}, purposes = [], owner = 'yes, as shown', env} = {}) {
  const c = env ? ctx(repo, env) : ctx(repo);
  start(c, {action: 'planning', name});
  const dir = intentDir(repo, name);
  for (const p of purposes) { draft(c, {name, kind: 'purpose', id: p}); writePurpose(join(dir, `purpose.${p}.md`), p); }
  for (const [id, o] of Object.entries(items)) { draft(c, {name, kind: 'item', id}); writeItem(join(dir, `item.${id}.md`), itemBody(o)); }
  rateStartingItems(c, name);
  fill(join(dir, 'governance-ledger.approval.md'));
  return checked(c, {action: 'planning', name, route: 'intent approved', ...(Object.keys(items).length ? {start: Object.keys(items)[0]} : {}), owner});
}
// The plan for one item `alpha` that adds "Notes can be searched": passes checkPlan.
export const PLAN = (name = 'p1', items = ['alpha']) => `# Plan: ${name}

Items: ${items.join(', ')}
Review: check
Why: a fixture plan, reviewed in the test's own context

## Executive summary

- A sample.

## Simpler alternatives considered

- Reading the file by hand: slower, and no better.

## Decisions

### Search
- **Choice:** plain grep.
- **Why:** it is enough.
- **Rejected:** an index, as too big.

## Risks and assumptions

- Assumes: the notes file stays small (checked: read the sample)
- Risk: a long file is slow to search → the search stops at the first match

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
${items.map(id => `| ${id} | Notes can be searched | A word finds a note | a test finds milk | proof |`).join('\n')}

## Not included

- sync.

## Research relied on

- none needed, because nothing is unknown.

## Tasks

### Tests

- Search · a missing file · cheapest at unit level · task 1

### Documentation

- none, because no user-facing text changes.

### 1. Add search

Realizes: Notes can be searched
Write: \`README.md\` \`new: search.txt\`
Read: \`capabilities/notes.md\`
Mechanical: ineligible: the find command needs judgment about its wording
- 1.1 \`README.md\`: the find command is described
- 1.2 new: \`search.txt\`: the search file is made
Proof: \`test -f search.txt\` shows the file
Where: here
`;

// Progressive artifacts use the same plan body as legacy fixtures, without its top-level heading.
export const CHANGE_INTENT = (intent = 'A sample intent.') => assembleChange({intent});
export const CHANGE_PLAN = (name = 'p1', items = ['alpha'], intent = 'A sample intent.', plan = PLAN(name, items)) =>
  assembleChange({intent, plan: plan.replace(/^# Plan:[^\n]*\n+/, '')});
export const CHANGE_DELIVERY = (name = 'p1', items = ['alpha'], intent = 'A sample intent.', plan = PLAN(name, items), delivery = 'Delivered.') =>
  assembleChange({intent, plan: plan.replace(/^# Plan:[^\n]*\n+/, ''), delivery});
// Prefer the existing draft; callers can explicitly name either format for a new draft.
export function planPath(dir, format) {
  if (format !== undefined && !['change.md', 'plan.md'].includes(format)) throw new Error(`unknown plan format: ${format}`);
  if (format) return join(dir, format);
  const change = join(dir, 'change.md'), legacy = join(dir, 'plan.md');
  if (existsSync(change) && existsSync(legacy)) throw new Error(`both change and legacy drafts exist in ${dir}`);
  return existsSync(change) ? change : legacy;
}

// The plan drafted in the drafts folder and checked, as the card has it. `plan` is the plan draft's text (the template's when none is given: its
// check cannot pass; then the check is recorded by hand, for the Meaning as it stands). Returns the drafts folder.
export function draftChecked(c, {name = 'p1', items = 'alpha', plan, format} = {}) {
  const t = targetOf(name), stage = stageOf(c.repo, t);
  if (stage === 'intent') {
    const ratings = phaseOneRatingsOf(readStart(draftDir(c.repo, t, stage)));
    const missing = ['risk', 'openness', 'reach'].filter(f => !ratings?.[f]?.rating);
    if (missing.length) rateStartingItems(c, name, missing.flatMap(f => [f, 'low']));
  }
  draftPlan(c, {name, items});
  const dir = join(c.repo, '.govkit', 'drafts', `plan-${name}`), file = planPath(dir, format);
  if (plan !== undefined) writeFileSync(file, plan);
  try { route({...c, afterWorktree: undefined, afterDrafts: undefined}, {action: 'planning', name, route: 'plan written', check: true}); }
  catch (e) { if (!(e instanceof Refusal)) throw e; }   // a refused check stores nothing
  if (!JSON.parse(read(join(dir, '.start.json'))).check)
    updateStart(dir, cur => ({...cur, check: {group: 'plan written', at: new Date().toISOString(), drafts: {[`plans/${name}/${file.split('/').pop()} (Meaning)`]: sha1(approvedOf(read(file)) ?? '')}}}));
  return dir;
}
// The owner's yes to the Meaning: the plan drafted and checked, then the change opened on the owner's words. Returns what `open` returns;
// a test's own seams go in `c`.
export function openChange(c, {name = 'p1', items = 'alpha', plan, format, approved = 'yes, as shown'} = {}) {
  draftChecked(c, {name, items, plan, format});
  return open(c, {name, items, approved});
}
// Work beyond simple taken to the meaning stage: the item alpha approved with `intent approved and planning`, which makes the change's place
// (its branch with nothing committed on it, its folder with the drafts). Returns the folder.
export function toMeaning(repo, {name = 'p1', words = ['risk', 'middle', 'openness', 'low', 'reach', 'low'], seeded = false} = {}) {
  if (!seeded) seed(repo);
  const c = ctx(repo);
  start(c, {action: 'planning', name});
  const dir = intentDir(repo, name);
  draft(c, {name, kind: 'item', id: 'alpha'}); writeItem(join(dir, 'item.alpha.md'), itemBody());
  rateStartingItems(c, name, words);
  fill(join(dir, 'governance-ledger.approval.md'));
  checked(c, {action: 'planning', name, route: 'intent approved and planning', start: 'alpha', owner: 'yes, plan it now'});
  return join(repo, '.govkit', 'worktrees', name);
}
