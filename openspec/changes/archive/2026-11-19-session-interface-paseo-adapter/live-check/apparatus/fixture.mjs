#!/usr/bin/env node
// The fixture of the live check (design D10; live-check.md, section 3). Run once on a freshly built T2:
//   node fixture.mjs [--dest <T2>]
// On T2's main: one commit with .osgk/model-roles.yaml. An `ideas` branch with the intent of idea
// one-call-output-compression, and a branch change/compress-command-output with a small change folder, each one commit
// with the route trailers of schema §7, made without a checkout. A worktree for the change beside T2. A bare remote
// beside T2 that holds main, as `origin`, with origin/HEAD set. Then `test-env.mjs record-fixture`.
// The kit's live-check role is left at its default: no test session uses it, and its name is one the protocol's
// hidden-path search looks for. The fixture's commits were made by no session, so they carry no Osgk-Session line.
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync, rmSync, mkdtempSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {tmpdir, homedir} from 'node:os';
import {fileURLToPath} from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const K = resolve(HERE, '../../../../../openspec-kit2');
const di = process.argv.indexOf('--dest');
const T2 = resolve(di > 0 ? process.argv[di + 1] : join(homedir(), 'Dev/remote-exec-sessions'));
const REMOTE = `${T2}-origin.git`, IDEA = 'one-call-output-compression', CHANGE = 'compress-command-output';
const WT = `${T2}-${CHANGE}`, DATE = '2026-11-19';
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(PI|PASEO|OSGK)_/.test(k) && !k.startsWith('GIT_')));
const git = (args, extra = {}) => execFileSync('git', ['-C', T2, ...args], {encoding: 'utf8', env: {...env, ...extra.env}, input: extra.input}).trim();
const fail = m => { console.error(`fixture: ${m}`); process.exit(1); };

// Preconditions: a built test checkout on main, clean, with no remote and none of the fixture's refs.
const marker = JSON.parse(execFileSync('cat', [join(T2, '.git/osgk-test-env.json')], {encoding: 'utf8'}));
if (!marker.commits) fail('T2 has no test-environment marker');
if (git(['rev-parse', 'HEAD']) !== marker.commits.at(-1)) fail('T2 is not at its built commit');
if (git(['status', '--porcelain'])) fail('T2 is not clean');
if (git(['remote'])) fail('T2 already has a remote');
for (const r of ['ideas', `change/${CHANGE}`]) if (git(['branch', '--list', r])) fail(`T2 already has ${r}`);
if (existsSync(REMOTE) || existsSync(WT)) fail(`${REMOTE} or ${WT} exists`);

const R = await import(join(K, 'bin/lib/records.mjs')), cat = R.catalogue(K);
const trailers = (from, route, to, target, writes) => `\n\nOsgk-From: ${from}\nOsgk-Route: ${route}\nOsgk-To: ${to}\nOsgk-Target: ${target}\nOsgk-Writes: ${writes}`;

// A commit of files onto a parent (or none), through a temporary index: no checkout is touched.
function commitFiles(parent, files, message) {
  const idx = join(mkdtempSync(join(tmpdir(), 'fixture-')), 'index'), e = {env: {GIT_INDEX_FILE: idx}};
  if (parent) git(['read-tree', parent], e);
  for (const [path, text] of Object.entries(files)) {
    const blob = git(['hash-object', '-w', '--stdin'], {input: text});
    git(['update-index', '--add', '--cacheinfo', `100644,${blob},${path}`], e);
  }
  const tree = git(['write-tree'], e);
  rmSync(dirname(idx), {recursive: true, force: true});
  return git(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-F', '-'], {input: message});
}

// 1. The settings, on main.
const roles = `# The test checkout's settings (live check): the Paseo adapter, launches asked for on escalation only, and every
# role's default pair that a test session uses on Sonnet 5.5 at low.
version: 1
session-adapter: paseo
launch-approval: ask-on-escalation
roles:
${['planner', 'plan-reviewer', 'worker'].map(r => `  ${r}:\n    default:\n      model: claude-bridge/claude-sonnet-5-5\n      thinking: low\n`).join('')}`;
mkdirSync(join(T2, '.osgk'), {recursive: true});
writeFileSync(join(T2, '.osgk/model-roles.yaml'), roles);
git(['add', '.osgk/model-roles.yaml']);
git(['commit', '-q', '-m', 'Set the session settings for this checkout']);
const main = git(['rev-parse', 'HEAD']);

// 2. The idea's intent, on an `ideas` branch of its own.
const fields = (action, route, summary, purpose) => ({action, route, date: DATE, session: 'none', source: 'owner', purpose, authority: 'owner direction', base: main.slice(0, 9), summary});
const intent = R.appendEntry(cat, null, {record: 'idea', kind: 'intent', target: {idea: IDEA}, props: {},
  fields: fields('idea.intent', 'pursue now', 'Compress a named one-call output on Windows and return it decompressed on Linux', 'record the intent of the idea')}).text;
const ideas = commitFiles(null, {[`ideas/${IDEA}/idea.md`]: intent},
  `idea.intent → idea.research: pursue now${trailers('idea.intent', 'pursue now', 'idea.research', `idea/${IDEA}`, 'idea/intent')}`);
git(['branch', 'ideas', ideas]);

// 3. The change, on change/<name> from main.
const origin = R.appendEntry(cat, null, {record: 'change-ledger', kind: 'origin', target: {change: CHANGE}, props: {idea: 'none', item: 'none'},
  fields: fields('change.propose', 'meaning written', 'Compress the one-call output of a named command', 'record where the change came from')}).text;
const proposal = `# Proposal: compress command output\n\n## Why\n\nThe one-call client refuses an output larger than its retrieval cap of 64 MiB. Outputs that compress well, such\nas large CSV extracts, need the caller to add compression to its own executable.\n\n## What changes\n\n- The client can ask for a named output to be compressed on Windows and returns it decompressed on Linux.\n- No allowed command changes.\n`;
const chg = commitFiles(main, {[`openspec/changes/${CHANGE}/ledger.md`]: origin, [`openspec/changes/${CHANGE}/proposal.md`]: proposal},
  `change.propose → change.write: meaning written${trailers('change.propose', 'meaning written', 'change.write', `change/${CHANGE}`, 'change-ledger/origin, proposal')}`);
git(['branch', `change/${CHANGE}`, chg]);
git(['worktree', 'add', '-q', WT, `change/${CHANGE}`]);

// 4. The bare remote, holding main only.
execFileSync('git', ['init', '-q', '--bare', '-b', 'main', REMOTE], {env});
git(['remote', 'add', 'origin', REMOTE]);
git(['push', '-q', 'origin', 'main']);
git(['fetch', '-q', 'origin']);
git(['remote', 'set-head', 'origin', 'main']);

// 5. Record it.
const rec = execFileSync('node', [join(K, 'bin/test-env.mjs'), 'record-fixture', '--dest', T2], {encoding: 'utf8', env});
console.log(JSON.stringify({main, ideas, change: chg, worktree: WT, remote: REMOTE}, null, 2));
console.log(rec.trim());
