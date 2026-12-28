// Shared by the feature tests of the action commands: scratch repositories, refusals, and drafts filled as an agent would fill them.
import assert from 'node:assert/strict';
import {appendFileSync, mkdtempSync, rmSync, readFileSync, writeFileSync, readdirSync, lstatSync, cpSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, advance} from '../../govkit/bin/lib/milestones.mjs';
import {targetOf, stageOf, draftDir, readStart, hasBranch, changeFolder} from '../../govkit/bin/lib/target.mjs';
import {makePlace} from '../../govkit/bin/lib/place-state.mjs';
import {level} from '../../govkit/bin/lib/level.mjs';
import {parsePlan} from '../../govkit/bin/lib/plan.mjs';
import {planAt} from '../../govkit/bin/lib/git-store.mjs';
import {confirmRows} from '../../govkit/bin/lib/complete-core.mjs';
import {hashSections} from '../../govkit/bin/lib/section-hash.mjs';
import {newEntry, validateDraft, appendEntry, withoutInstructions} from '../../govkit/bin/lib/records.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';

// The ledger kinds: the name a draft is filed as → [record, entry kind].
const LEDGER = {
  approval: ['plan-ledger', 'approval'], 'plan-review': ['plan-ledger', 'plan-review'], evidence: ['plan-ledger', 'evidence'],
  'delivery-review': ['plan-ledger', 'delivery-review'], completion: ['plan-ledger', 'completion'],
  question: ['research', 'question'], report: ['research', 'report'], note: ['research', 'note'],
};
// The kind a draft file is submitted as.
export function kindOfFile(file) {
  if (file === 'change.md') return {kind: 'plan'};
  const k = Object.entries(LEDGER).find(([, [r, e]]) => `${r}.${e}.md` === file);
  return k ? {kind: k[0]} : null;
}
import {kitRoot, ctx, PLAN, INTENT} from '../govkit/fixtures.mjs';

export * from '../govkit/fixtures.mjs';
export const KIT = join(kitRoot, 'bin', 'govkit.mjs');
export const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8'});

// An empty repository on branch main with a test identity and no background upkeep, written to its config without a `git config` for each.
export const newRepo = repo => {
  git(repo, 'init', '-q', '-b', 'main');
  appendFileSync(join(repo, '.git', 'config'), '[user]\n\tname = Test\n\temail = test@example.com\n[maintenance]\n\tauto = false\n[gc]\n\tauto = 0\n');
};
// A scratch repository on branch main with one commit.
const initRepo = repo => {
  newRepo(repo);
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
export const refused = (code, fn, cls) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (${cls ?? ''}`) && e.exit === 1, `expected ${code}${cls ? ` (${cls})` : ''}`);
export const intentDir = (repo, name = 'p1') => join(repo, '.govkit', 'drafts', `plan-${name}`);
export const researchDraft = (repo, kind = 'question', name = 'p1') => {
  const p = join(intentDir(repo, name), `research.${kind}.md`);
  execFileSync('mkdir', ['-p', intentDir(repo, name)]);
  writeFileSync(p, newEntry(kitRoot, 'research', kind, {action: 'planning', route: 'pending', date: '2026-12-20', session: 's1', base: 'abc1234', summary: 'question', concerns: 'notes'}));
  return p;
};
export const read = f => readFileSync(f, 'utf8');
export function submitDraft(file) {
  const m = /^(.*)\/\.govkit\/drafts\/plan-([^/]+)\/([^/]+)$/.exec(file), k = m && kindOfFile(m[3]);
  if (!k) return null;
  const r = validateDraft(kitRoot, read(file));
  writeFileSync(file, r.text);
  return r;
}
export const route = (c, o) => advance(c, o.name, {check: o.check, owner: o.owner, stop: o.stop, disposition: o.disposition, unchanged: o.unchanged});


// Fills a ledger draft so that validateEntry passes: every empty header value, every section. `authority` stays empty unless given.
export function fill(file, {extra = {}, open = false} = {}) {
  const out = [], defaults = {approved: 'meaning', 'meaning-unchanged': 'yes', summary: 'a summary', reviewer: 'independent · test', concerns: 'none'};
  let header = true, first = true;
  for (const line of read(file).split('\n')) {
    if (header) {
      if (line === '') header = false;
      const m = /^([a-z-]+):(.*)$/.exec(line), open = m && (m[2] === '' || /<[^<>]+>/.test(m[2]) || (extra[m[1]] !== undefined && m[1] !== 'authority'));   // empty, a placeholder, or given
      out.push(open && (m[1] !== 'authority' || extra.authority) ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
    } else if (/^## /.test(line)) { out.push(line, line === '## Findings' ? (open && first ? '- [open] a finding' : 'none') : 'Filled in.'); if (open && first && line !== '## Findings') out.push('- [open] a finding'); first = false; }
    else if (line === '' || line.startsWith('<')) { /* guidance dropped */ }
  }
  let text = out.join('\n').replace(/\n*$/, '\n');
  const m = /^(.*)\/\.govkit\/drafts\/plan-([^/]+)\/plan-ledger\.completion\.md$/.exec(file);
  if (m) {   // a completion entry holds a line for each scenario of the plan, as the owner's rows read
    const plan = parsePlan(planAt(m[1], 'HEAD', m[2]) ?? '');
    const rows = confirmRows(plan, m[2]).map(r => `- ${r.key}: ${r.by === 'owner' ? 'observed: the owner looked at it and it works' : 'accepted on the proof: the test'}`);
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
// The ledger of a queued change: one Intent approval bound to the hashes of its # Intent and ratings, in the owner's words.
export function intentLedger(id, text, owner = 'yes, queue it', base = 'none') {
  const h = hashSections(text), now = new Date().toISOString();
  const entry = withoutInstructions(newEntry(kitRoot, 'plan-ledger', 'approval', {plan: id, action: 'planning', route: 'intent approved', date: '2026-12-20', session: 's1', base, authority: owner, approved: 'intent', checked: now, recorded: now, summary: `intent agreed: ${id} (queued)`}));
  return appendEntry(`# Plan ledger: ${id}\n`, entry.replace(/(## Approved\n)[\s\S]*?(?=\n## |$)/, `$1artifact: plans/${id}/change.md\nintent: ${h.intent}\nratings: ${h.ratings}\n`));
}
// Seeds the project: the requirements of notes on main.
export function seed(repo) {
  execFileSync('mkdir', ['-p', join(repo, 'capabilities')]);
  writeFileSync(join(repo, 'capabilities', 'notes.md'), REQS);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'requirements');
  return git(repo, 'rev-parse', '--short', 'HEAD').trim();
}
// The first look at the work's ratings, given after `start planning` as the card asks.
export const rateStartingItems = (c, name = 'p1', words = ['risk', 'low', 'openness', 'low', 'reach', 'low']) => level(c, {name, words, why: words.filter((_, i) => i % 2 === 0).map(f => `${f} assessed for this fixture`)});
// The items queued on the records branch by an Intent approval (`name` names it in the commit): id → the options of INTENT.
export function approveIntent(repo, {name = 'p1', items = {alpha: {}}} = {}) {
  const base = git(repo, 'rev-parse', '--short', 'HEAD').trim();
  const files = Object.entries(items).flatMap(([id, o]) => { const text = INTENT(o); return [{path: `plans/${id}/change.md`, content: text}, {path: `plans/${id}/ledger.md`, content: intentLedger(id, text, undefined, base)}]; });
  if (files.length) commitRecords({repo, files, message: `intent approved (${name})`});
  return {output: `intent approved: ${name}\n`};
}
// The plan draft in a drafts folder.
export const planPath = dir => join(dir, 'change.md');

// Opens `name` with `plan` written and an approval of its Meaning bound to the plan's hashes, as advance records it.
export function openChange(c, {name = 'p1', plan = PLAN(), approved = 'yes, as shown'} = {}) {
  const t = targetOf(name);
  const existing = hasBranch(c.repo, name);
  const st = stageOf(c.repo, t);
  const dir = draftDir(c.repo, t, existing ? st : 'intent');
  execFileSync('mkdir', ['-p', dir]);
  const started = readStart(dir) ?? {};
  const wt = existing ? changeFolder(c.repo, name) : makePlace(c, t, {dir, started}).wt;
  const pdir = join(wt, 'plans', name);
  execFileSync('mkdir', ['-p', pdir]);
  writeFileSync(join(pdir, 'change.md'), plan);
  const nowIso = new Date().toISOString();
  const ap = withoutInstructions(newEntry(kitRoot, 'plan-ledger', 'approval', {
    plan: name, action: 'planning', route: 'plan approved', date: '2026-12-20', session: 's1',
    base: git(wt, 'rev-parse', '--short', 'HEAD').trim(), authority: approved, approved: 'meaning', checked: nowIso, recorded: nowIso, summary: `plan approved: ${name}`,
  })).replace(/(## Approved\n)[\s\S]*?(?=\n## |$)/, () => { const h = hashSections(plan); return `## Approved\nartifact: plans/${name}/change.md\nintent: ${h.intent}\nratings: ${h.ratings}\nplan.meaning: ${h.plan.meaning}\nplan.exceptions: ${h.plan.exceptions}\nplan.tasks: ${h.plan.tasks}\n`; });
  const preamble = `# Plan ledger: ${name}\n`;
  writeFileSync(join(pdir, 'ledger.md'), appendEntry(preamble, ap));
  git(wt, 'add', '-A');
  git(wt, 'commit', '-q', '-m', `planning: plan written (plan ${name})\n\nGovkit-Action: planning\nGovkit-Route: plan written\nGovkit-Target: plan ${name}\nGovkit-To: plan-review`);
  return {worktree: wt, branch: `change/${name}`, output: `opened ${name}\n`};
}
export function toMeaning(repo, {name = 'p1', words = ['risk', 'middle', 'openness', 'low', 'reach', 'low'], seeded = false} = {}) {
  if (!seeded) seed(repo);
  approveIntent(repo, {name, items: {alpha: {}}});
  const c = ctx(repo), t = targetOf(name);
  start(c, {action: 'planning', name});
  rateStartingItems(c, name, words);
  const dir = intentDir(repo, name);
  const place = makePlace(c, t, {dir, started: readStart(dir) ?? {}});
  return place.wt;
}
