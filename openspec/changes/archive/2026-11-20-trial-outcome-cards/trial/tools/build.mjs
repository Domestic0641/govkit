// Builds the trial kit: a clone of this repository, outside it, whose openspec-kit2 has the trial text put in and the trial
// patch applied when there is one. The trial kit is <dest>/openspec-kit2. Nothing in this repository is written.
// Usage: node build.mjs <repository root> <dest dir> [--no-patch]      dest must not exist, and must be outside the repository
//        node build.mjs <repository root> --originals                    prints the four actions' sections of framework.md, whole
// The clone is at this repository's HEAD commit, detached, with a local branch `main` at this repository's `main`, because
// the kit's checkers read `main`. It has no remote that can be pushed to: its `origin` is removed.
// The trial text is ../text/: actions.md (one `## <id> · <title>` section for each trial action, in framework.md's form),
// rules.md (one `## <id>` section for each rule whose Statement changes: an optional `**Summary:** …` paragraph, then the
// Statement) and templates/ (files that replace or add to the kit's templates/, same relative paths).
// The patch is ../patch/*.patch, applied in name order with `git apply` at the clone's root (paths start with openspec-kit2/).
// The clone ends with one commit that holds the trial text and the patches, on a detached HEAD.
// Writes only under <dest>.
import {cpSync, existsSync, readFileSync, readdirSync, writeFileSync, statSync} from 'node:fs';
import {dirname, join, resolve, relative} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {ACTIONS} from './split.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), TEXT = join(HERE, '..', 'text'), PATCH = join(HERE, '..', 'patch');
const fail = m => { console.error(m); process.exit(1); };

// The `## <id>…` sections of a Markdown text: Map(id -> {head, body}), body without the heading line.
export const sectionsOf = text => { const out = new Map(); let id = null;
  for (const l of text.split('\n')) { const m = l.match(/^## (\S+)(?: · .*)?$/);
    if (m) { id = m[1]; if (out.has(id)) throw new Error(`${id} appears twice`); out.set(id, {head: l, body: ''}); } else if (id) out.get(id).body += l + '\n'; }
  return out; };
// One level-2 section of framework.md, from its heading to the line before the next level-1 or level-2 heading. kind: '# Actions' or '# Rules'.
const span = (lines, id, part) => { const from = lines.indexOf(part); if (from < 0) throw new Error(`no ${part} in framework.md`);
  let i = -1; for (let k = from + 1; k < lines.length && !/^# /.test(lines[k]); k++) if (lines[k].startsWith(`## ${id} · `)) { i = k; break; }
  if (i < 0) throw new Error(`no section ${id} under ${part}`);
  let j = i + 1; while (j < lines.length && !/^#{1,2} /.test(lines[j])) j++;
  return [i, j]; };
export const originals = kit => { const lines = readFileSync(join(kit, 'framework.md'), 'utf8').split('\n');
  return ACTIONS.map(id => { const [i, j] = span(lines, id, '# Actions'); return lines.slice(i, j).join('\n').replace(/\n+$/, '\n'); }).join('\n'); };

// The framework text with the trial actions and the trial rule Statements put in.
export function trialFramework(f, actionsText, rulesText) {
  let lines = f.split('\n');
  const acts = sectionsOf(actionsText);
  for (const id of ACTIONS) { const s = acts.get(id); if (!s) throw new Error(`text/actions.md has no section ${id}`);
    const [i, j] = span(lines, id, '# Actions'); lines.splice(i, j - i, ...`${s.head}\n${s.body.replace(/\n+$/, '')}\n`.split('\n')); }
  for (const id of acts.keys()) if (!ACTIONS.includes(id)) throw new Error(`text/actions.md: ${id} is not a trial action`);
  for (const [id, s] of sectionsOf(rulesText)) {
    const t = s.body.trim(), m = t.match(/^\*\*Summary:\*\* ([^\n]+)\n\n([\s\S]*)$/), statement = (m ? m[2] : t).trim(), summary = m ? m[1].trim() : null;
    const [i, j] = span(lines, id, '# Rules'); const sec = lines.slice(i, j);
    const at = name => sec.indexOf(`**${name}:**`), a = at('Statement'), b = at('Kit source'), su = at('Summary');
    if (a < 0 || b < a) throw new Error(`${id}: no Statement before Kit source`);
    const head = summary !== null ? [...sec.slice(0, su + 1), summary, '', ...sec.slice(a, a + 1)] : sec.slice(0, a + 1);
    lines.splice(i, j - i, ...head, ...statement.split('\n'), '', ...sec.slice(b)); }
  return lines.join('\n'); }

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [repoArg, destArg, ...flags] = process.argv.slice(2);
  if (!repoArg || !destArg) fail('usage: node build.mjs <repository root> <dest dir> [--no-patch] | <repository root> --originals');
  const repo = resolve(repoArg), kit = join(repo, 'openspec-kit2');
  if (!existsSync(join(kit, 'framework.md'))) fail(`${kit} has no framework.md`);
  if (destArg === '--originals') { process.stdout.write(originals(kit)); process.exit(0); }
  const dest = resolve(destArg), git = (cwd, ...a) => execFileSync('git', a, {cwd, encoding: 'utf8'}).trim();
  if (existsSync(dest)) fail(`${dest} exists; give a folder that does not exist`);
  if (!relative(git(repo, 'rev-parse', '--show-toplevel'), dest).startsWith('..')) fail(`${dest} is inside the repository; the trial kit is built outside it`);
  const head = git(repo, 'rev-parse', 'HEAD'), main = git(repo, 'rev-parse', 'main');
  git(repo, 'clone', '-q', '--no-hardlinks', '--no-checkout', repo, dest);
  git(dest, 'checkout', '-q', '--detach', head); git(dest, 'branch', '-f', 'main', main); git(dest, 'remote', 'remove', 'origin');
  const tk = join(dest, 'openspec-kit2');
  writeFileSync(join(tk, 'framework.md'), trialFramework(readFileSync(join(tk, 'framework.md'), 'utf8'), readFileSync(join(TEXT, 'actions.md'), 'utf8'), readFileSync(join(TEXT, 'rules.md'), 'utf8')));
  const tdir = join(TEXT, 'templates'), copied = [];
  const walk = d => { for (const n of readdirSync(d)) { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else { const rel = relative(tdir, p); cpSync(p, join(tk, 'templates', rel)); copied.push(rel); } } };
  if (existsSync(tdir)) walk(tdir);
  const patches = flags.includes('--no-patch') || !existsSync(PATCH) ? [] : readdirSync(PATCH).filter(f => f.endsWith('.patch')).sort();
  for (const p of patches) execFileSync('git', ['apply', '--whitespace=nowarn', join(PATCH, p)], {cwd: dest, stdio: 'inherit'});
  // one commit in the clone, so that `git diff` there shows only what is edited afterwards (how a further patch is written)
  git(dest, 'add', '-A'); execFileSync('git', ['-c', 'user.name=trial', '-c', 'user.email=trial@localhost', 'commit', '-q', '-m', `trial kit: ${head.slice(0, 9)} with the trial text and ${patches.length} patch file(s)`], {cwd: dest});
  console.log(`trial kit at ${tk} (clone of ${head.slice(0, 9)}): ${ACTIONS.length} actions, ${sectionsOf(readFileSync(join(TEXT, 'rules.md'), 'utf8')).size} rules, ${copied.sort().length} template files (${copied.join(', ') || 'none'}), ${patches.length} patch files`);
}
