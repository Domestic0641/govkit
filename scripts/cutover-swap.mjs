#!/usr/bin/env node
// The cutover's swap (change governed-cutover, design D2): turns a checkout of this repository on the v1 kit into one on the v2 kit.
// Run from the root of a clean checkout (the change worktree, after v1's archive):
//   node scripts/cutover-swap.mjs --staged <swap/files> [--lists <folder>] [--expect <file> | --write-expect <file>]
//   --staged       the prepared root content (design D10): copied over the tree, at its final paths
//   --lists        the folder holding removed-paths.txt and substitutions.txt (default: the parent of --staged)
//   --write-expect records the hash of every input, so a later run can refuse drift (written last, outside the staged tree)
//   --expect       refuses unless every input hash equals the record; nothing is changed before that
// Steps, in order (the first refusal ends the run): 1. remove the paths of v1's distribution list (the test-environment builder's
// remover), the listed v1-only tests, scripts and pages and four v1 spec folders; 2. `git mv openspec-kit2 .openspec-kit`; 3. apply the listed
// text substitutions; 4. copy --staged over the tree; 5. write osgk, the extension and the AGENTS.md rule block with the kit's own
// functions and add its ignore lines. The result is staged (`git add -A`), not committed. Prints one JSON object: the output tree id,
// the commit trailer, and the literal path list for `integrate --path`.
// Inputs hashed: the lists, every staged file (keyed relative to --staged, so the record survives the archive moving the change folder),
// v1's distribution list, every file the substitutions name, and the kit folder's tree id. Exit: 0 done; 1 refused; 2 bad usage.
import {createHash} from 'node:crypto';
import {cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync, rmSync} from 'node:fs';
import {join, relative, resolve, sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';

const OLD = 'openspec-kit2', NEW = '.openspec-kit';
const V1_SPEC_FOLDERS = ['openspec/specs/governed-work', 'openspec/specs/change-initiation', 'openspec/specs/plan-review', 'openspec/specs/experiment-readiness'];
const stop = m => Object.assign(new Error(`cutover-swap (stop): ${m}`), {code: 1});
const sha = b => createHash('sha256').update(b).digest('hex');
const lines = text => text.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
const mapped = p => (p === OLD || p.startsWith(`${OLD}/`)) ? NEW + p.slice(OLD.length) : p;

function git(root, args, {input, ok = false} = {}) {
  const r = spawnSync('git', ['-C', root, ...args], {encoding: 'utf8', input, maxBuffer: 1 << 28});
  if (r.status !== 0 && !ok) throw stop(`git ${args.join(' ')} failed: ${(r.stderr || '').trim()}`);
  return r.status === 0 ? r.stdout : null;
}
const walk = (dir, base = dir) => readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(join(dir, e.name), base) : [relative(base, join(dir, e.name)).split(sep).join('/')]);

// The substitution list: {file, line, old?, next?} (design D11; swap/gen-substitutions.mjs writes it).
export function parseSubstitutions(text) {
  return lines(text).map(l => {
    const [at, old, next] = l.split('\t'), m = /^(.+):(\d+)$/.exec(at);
    if (!m) throw stop(`substitutions.txt: "${l}" is not file:line`);
    return {file: m[1], line: Number(m[2]), old, next};
  });
}

export async function swap({root, staged, lists, expect = null, writeExpect = null}) {
  root = resolve(root); staged = resolve(staged); lists = resolve(lists ?? join(staged, '..'));
  if (resolve(git(root, ['rev-parse', '--show-toplevel']).trim()) !== root) throw stop(`${root} is not the root of a Git checkout`);
  if (git(root, ['status', '--porcelain', '--untracked-files=all']).trim()) throw stop('the checkout has uncommitted changes; the swap runs on a committed tree');
  if (!existsSync(join(root, OLD, 'framework.md'))) throw stop(`${OLD}/framework.md is missing: there is no v2 kit to move`);
  if (!existsSync(join(root, '.openspec-kit/distribution.txt'))) throw stop('.openspec-kit/distribution.txt is missing: there is no v1 kit to remove');
  if (!existsSync(staged)) throw stop(`--staged ${staged} does not exist`);
  const removedFile = join(lists, 'removed-paths.txt'), subsFile = join(lists, 'substitutions.txt');
  for (const f of [removedFile, subsFile]) if (!existsSync(f)) throw stop(`${f} is missing`);
  const removed = lines(readFileSync(removedFile, 'utf8')), subs = parseSubstitutions(readFileSync(subsFile, 'utf8'));
  const tracked = new Set(git(root, ['ls-files', '-z']).split('\0').filter(Boolean));

  // Inputs and their hashes, before anything changes.
  const inputs = {'lists/removed-paths.txt': sha(readFileSync(removedFile)), 'lists/substitutions.txt': sha(readFileSync(subsFile)),
    'tree:.openspec-kit/distribution.txt': sha(readFileSync(join(root, '.openspec-kit/distribution.txt'))),
    [`tree:${OLD}`]: git(root, ['rev-parse', `HEAD:${OLD}`]).trim()};
  for (const f of walk(staged).sort()) inputs[`staged/${f}`] = sha(readFileSync(join(staged, f)));
  for (const f of [...new Set(subs.map(s => s.file))].sort()) {
    if (!tracked.has(f)) throw stop(`substitutions.txt names ${f}, which is not a tracked file`);
    inputs[`tree:${f}`] = sha(readFileSync(join(root, f)));
  }
  if (expect) {
    const want = JSON.parse(readFileSync(resolve(expect), 'utf8')).inputs ?? {}, bad = [];
    for (const k of new Set([...Object.keys(want), ...Object.keys(inputs)])) {
      if (!(k in inputs)) bad.push(`${k}: recorded, now absent`); else if (!(k in want)) bad.push(`${k}: present, not recorded`); else if (want[k] !== inputs[k]) bad.push(`${k}: changed`);
    }
    if (bad.length) throw stop(`an input differs from ${expect}; rerun the rehearsal and rewrite it:\n  ${bad.join('\n  ')}`);
  }

  // Refusals that need no change to the tree.
  for (const p of removed) if (!tracked.has(p)) throw stop(`removed-paths.txt names ${p}, which is not a tracked file`);
  for (const d of V1_SPEC_FOLDERS) if (![...tracked].some(p => p.startsWith(`${d}/`))) throw stop(`${d}/ holds no tracked file`);
  const left = git(root, ['ls-files', '--others', '--ignored', '--exclude-standard', '-z', '--', '.openspec-kit']).split('\0').filter(Boolean);
  if (left.length) throw stop(`.openspec-kit/ holds files Git ignores (${left.slice(0, 5).join(', ')}${left.length > 5 ? `, and ${left.length - 5} more` : ''}); the swap does not move ${OLD}/ inside them. Remove them and run again`);

  const kitUrl = (base, rel) => pathToFileURL(join(root, base, rel)).href;
  const {removeV1Paths, stripV1Block} = await import(kitUrl(OLD, 'bin/test-env.mjs'));

  // 1. Remove v1.
  removeV1Paths(root);
  for (const p of removed) rmSync(join(root, p), {force: true});
  for (const d of V1_SPEC_FOLDERS) rmSync(join(root, d), {recursive: true, force: true});
  stripV1Block(root);
  if (existsSync(join(root, NEW))) throw stop(`.openspec-kit/ is still there after the removal (${walk(join(root, NEW)).slice(0, 5).join(', ')}); restore with git reset --hard HEAD`);
  // 2. Move the kit.
  git(root, ['mv', OLD, NEW]);
  // 3. Substitutions.
  const byFile = new Map();
  for (const s of subs) byFile.set(s.file, [...(byFile.get(s.file) ?? []), s]);
  for (const [file, list] of byFile) {
    const path = join(root, mapped(file));
    if (!existsSync(path)) throw stop(`substitutions.txt names ${file}, which the swap removed`);
    const text = readFileSync(path, 'utf8').split('\n');
    for (const s of list) {
      const have = text[s.line - 1];
      if (have === undefined) throw stop(`${file} has no line ${s.line}`);
      if (s.old !== undefined) { if (have !== s.old) throw stop(`${file}:${s.line} is not the line the list expects`); text[s.line - 1] = s.next; continue; }
      const next = have.replace(/\.?openspec-kit2/g, NEW);
      if (next === have) throw stop(`${file}:${s.line} holds no ${OLD}`);
      text[s.line - 1] = next;
    }
    writeFileSync(path, text.join('\n'));
  }
  // 4. The prepared root content.
  cpSync(staged, root, {recursive: true, force: true});
  // 5. The entry files and ignore lines, from the kit now in place.
  const {writeEntryFiles} = await import(kitUrl(NEW, 'bin/lib/entry-files.mjs')), {addIgnored} = await import(kitUrl(NEW, 'bin/install.mjs'));
  writeEntryFiles(root); addIgnored(root);

  git(root, ['add', '-A']);
  const tree = git(root, ['write-tree']).trim();
  const paths = git(root, ['diff', '--cached', '--name-only', '--no-renames', '-z', 'HEAD']).split('\0').filter(Boolean).sort();
  if (writeExpect) writeFileSync(resolve(writeExpect), JSON.stringify({version: 1, inputs}, null, 2) + '\n');
  return {tree, trailer: `Cutover-swap: ${tree}`, inputs: Object.keys(inputs).length, paths};
}

const isMain = process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname;
if (isMain) {
  const argv = process.argv.slice(2), arg = n => { const i = argv.indexOf(n); return i < 0 ? null : argv[i + 1] ?? null; };
  const usage = 'usage: node scripts/cutover-swap.mjs --staged <swap/files> [--lists <folder>] [--expect <file> | --write-expect <file>]';
  const known = ['--staged', '--lists', '--expect', '--write-expect'];
  if (argv.includes('--help')) { console.log(usage); process.exit(0); }
  const bad = argv.filter((a, i) => a.startsWith('--') ? !known.includes(a) : !known.includes(argv[i - 1]));
  if (!arg('--staged') || (arg('--expect') && arg('--write-expect')) || bad.length || known.some(k => argv.includes(k) && !arg(k))) { console.error(usage); process.exit(2); }
  try { console.log(JSON.stringify(await swap({root: process.cwd(), staged: arg('--staged'), lists: arg('--lists'), expect: arg('--expect'), writeExpect: arg('--write-expect')}), null, 2)); }
  catch (e) { console.error(e.message); process.exit(e.code ?? 1); }
}
