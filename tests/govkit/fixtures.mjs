// Shared by the action-command tests: scratch repositories, refusals, and drafts filled as an agent would fill them.
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {Refusal, start, route} from '../../govkit/bin/lib/action.mjs';
import {draft} from '../../govkit/bin/lib/items.mjs';
import {commitRecords} from '../../govkit/bin/lib/store.mjs';

export const kitRoot = join(import.meta.dirname, '..', '..', 'govkit'), KIT = join(kitRoot, 'bin', 'govkit.mjs');
export const NOLAUNCH = {...process.env, GOVKIT_LAUNCHER: 'none'};   // no test starts a session
export const git = (repo, ...args) => execFileSync('git', ['-C', repo, ...args], {encoding: 'utf8'});

// Runs fn(repo) in a scratch repository on branch main with one commit; removes it afterwards, even on failure.
export function inRepo(fn, prefix = 'kit-test-') {
  const repo = mkdtempSync(join(tmpdir(), prefix));
  try {
    git(repo, 'init', '-q', '-b', 'main');
    git(repo, 'config', 'user.name', 'Test'); git(repo, 'config', 'user.email', 'test@example.com');
    writeFileSync(join(repo, 'README.md'), 'hello\n'); git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'first');
    return fn(repo);
  } finally { rmSync(repo, {recursive: true, force: true}); }
}
export const ctx = (repo, env = {GOVKIT_SESSION: 's1'}) => ({repo, cwd: repo, env, kitRoot});
export const refused = (code, fn, cls) => assert.throws(fn, e => e instanceof Refusal && e.message.startsWith(`${code} (${cls ?? ''}`) && e.exit === 1 && !e.message.includes('\n'), `expected ${code}${cls ? ` (${cls})` : ''}`);
export const intentDir = (repo, name = 'p1') => join(repo, '.govkit', 'drafts', `plan-${name}`);
export const read = f => readFileSync(f, 'utf8');
export const edit = (file, from, to) => writeFileSync(file, read(file).replace(from, to));

// Fills a ledger draft so that validateEntry passes: every empty header value, every section. `authority` stays empty unless given.
export function fill(file, {extra = {}, open = false} = {}) {
  const out = [], defaults = {approved: 'meaning', 'meaning-unchanged': 'yes', summary: 'a summary', 're-check': 'in context: a small edit made in the test', reviewer: 'same context · test', concerns: 'none'};
  let header = true, first = true;
  for (const line of read(file).split('\n')) {
    if (header) {
      if (line === '') header = false;
      const m = /^([a-z-]+):$/.exec(line);
      out.push(m && (m[1] !== 'authority' || extra.authority) ? `${m[1]}: ${extra[m[1]] ?? defaults[m[1]] ?? 'x'}` : line);
    } else if (/^## /.test(line)) { out.push(line, 'Filled in.'); if (open && first) out.push('- [open] a finding'); first = false; }
    else if (line === '' || line.startsWith('<')) { /* guidance dropped */ }
  }
  writeFileSync(file, out.join('\n').replace(/\n*$/, '\n'));
}

// The requirements of capability `notes` on main: R1.
export const REQS = `# notes

## Storage

### R1 · Notes survive a restart
Notes are kept in a file.

- When a note is added and the terminal is closed, then \`list\` shows it.

(plan \`seed\`)
`;
export const PURPOSE = c => `# Capability: ${c}

## Purpose

- **What it is:** keeps notes.
- **Why it exists:** the owner forgets things.
- **Who uses it, and for what:** the owner, to remember.
- **Scope:** notes / no sync
- **Success:** the owner remembers.
`;
// An item body that adds one requirement to `cap` (and depends on `deps`), or changes R1 of notes when `change`.
export function itemBody({cap = 'notes', deps = [], add = 'Notes can be searched', change = false} = {}) {
  return `## Outcome
It works.

## Leaves out
Sync.

## Depends on
${deps.length ? deps.map(d => `- \`${d}\`: it builds on it`).join('\n') : 'none'}

## Capability: ${cap}

${change ? `### change R1 · Notes survive a restart
Notes are kept in a database.

- When a note is added and the terminal is closed, then \`list\` shows it.` : `### add · ${add}
Searching finds notes by a word.

- When a note holds "milk" and \`find milk\` runs, then the note is printed.`}

## Follow-ups taken up
none
`;
}
// Writes an item draft: its header as drafted (summary filled), the body given.
export function writeItem(file, body, summary = `outcome of ${file.replace(/.*item\.|\.md$/g, '')}`) {
  const text = read(file), head = text.slice(0, text.indexOf('\n\n'));
  writeFileSync(file, `${head.replace(/^summary:.*$/m, `summary: ${summary}`)}\n\n${body}`);
}
// Seeds the project: the notes purpose on the records branch, its requirements on main.
export function seed(repo, {items = {}} = {}) {
  writeFileSync(join(repo, 'notes.md'), REQS);
  execFileSync('mkdir', ['-p', join(repo, 'capabilities')]);
  execFileSync('mv', [join(repo, 'notes.md'), join(repo, 'capabilities', 'notes.md')]);
  git(repo, 'add', '-A'); git(repo, 'commit', '-q', '-m', 'requirements');
  const base = git(repo, 'rev-parse', '--short', 'HEAD').trim();
  const files = [{path: 'capabilities/notes/purpose.md', content: PURPOSE('notes')}];
  for (const [id, o] of Object.entries(items)) files.push({path: `items/${id}.md`, content: itemRecord(id, {base, ...o})});
  commitRecords({repo, files, message: 'seed'});
  return base;
}
export function itemRecord(id, {base = 'none', status = 'wanted', note = '', ...o} = {}) {
  return `entry: 1
kind: item
record: items
action: planning
route: intent approved
date: 2026-01-01
session: s0
authority: yes
base: ${base}
summary: outcome of ${id}
status: ${status}
note: ${note}

${itemBody(o)}`;
}
// An owner route as the card asks: the check first (it stores the fingerprints), then the route with the owner's words.
export const checked = (c, args) => { route(c, {...args, check: true}); return route(c, args); };
// planning at the intent stage, with drafted items (id → itemBody options) and purposes, then intent approved.
export function approveIntent(repo, {name = 'p1', items = {alpha: {}}, purposes = [], owner = 'yes, as shown', env} = {}) {
  const c = env ? ctx(repo, env) : ctx(repo);
  start(c, {action: 'planning', name});
  const dir = intentDir(repo, name);
  for (const p of purposes) { draft(c, {name, kind: 'purpose', id: p}); writeFileSync(join(dir, `purpose.${p}.md`), PURPOSE(p)); }
  for (const [id, o] of Object.entries(items)) { draft(c, {name, kind: 'item', id}); writeItem(join(dir, `item.${id}.md`), itemBody(o)); }
  fill(join(dir, 'governance-ledger.approval.md'));
  return checked(c, {action: 'planning', name, route: 'intent approved', owner});
}
// The plan for one item `alpha` that adds "Notes can be searched": passes checkPlan.
export const PLAN = (name = 'p1', items = ['alpha']) => `# Plan: ${name}

Items: ${items.join(', ')}

## Meaning

- **Shown to the owner:** a sample.
- **Decisions:** plain grep.
- **Measured by:**
${items.map(id => `  - ${id} · Notes can be searched · 1: a test finds milk`).join('\n')}
- **Independent review:** no: a fixture plan, reviewed in the test's own context
- **Leaves out:** sync.
- **Research relied on:** none needed, because nothing is unknown.

## Tasks

### Tests

- Search · a missing file · cheapest at unit level · task 1

### Documentation

- none, because no user-facing text changes.

### 1. Add search

- **Realizes:** Notes can be searched
- **Read:** \`README.md\`
- **Do:** add the find command
- **Proof:** the tests pass
- **Where:** here
`;
