// osgk apply-edits: applies the sentence replacements a change's plan drafted in openspec/changes/<change>/drafts/framework-edits.md
// (framework.md, helper apply-edits; change fewer-mechanical-steps). All or nothing. Run it from the change's worktree.
// Usage: osgk apply-edits <change> [--file <path>] [--check]
// Exit codes: 0 applied (or all already applied, or --check passed); 1 refused with edit-not-applied (nothing written); 2 bad usage.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {contractBlock, withContract, asCommand} from './lib/contract.mjs';
import {applyEdits} from './lib/apply-edits.mjs';
import {git} from './lib/git-store.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/apply-edits.mjs <change> [--file <path>] [--check] (--help prints this)';
const bad = m => Object.assign(new Error(m), {code: 2});
// The contract is the helper's Definition in framework.md; a kit that does not hold the helper yet (this change's own first run) has none.
const safe = f => { try { return f(); } catch { return ''; } };

export function main(argv, {cwd = process.cwd()} = {}) {
  const f = {}, rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') { f.check = true; continue; }
    if (!a.startsWith('--')) { rest.push(a); continue; }
    if (a !== '--file') throw bad(`unknown option ${a}${didYouMean(a, ['--file', '--check'])}`);
    if (argv[i + 1] === undefined) throw bad(`option ${a} needs a value`);
    f.file = argv[++i];
  }
  if (rest.length !== 1) throw bad(rest.length ? `unexpected argument "${rest[1]}"` : 'a change name is required');
  const root = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim() || cwd;
  const r = applyEdits({root, change: rest[0], file: f.file ?? null, check: !!f.check});
  if (!r.ok) throw Object.assign(new Error(`edit-not-applied (retry-safe): ${r.problems.length} edit${r.problems.length === 1 ? '' : 's'} cannot be applied; nothing was written.\n${r.problems.map(p => `- ${p}`).join('\n')}`), {code: 1});
  const done = r.lines.filter(l => /: applied in /.test(l)).length;
  return [...r.lines, f.check ? 'checked: nothing written.' : r.written.length ? `wrote ${r.written.join(', ')} (${done} edit${done === 1 ? '' : 's'} applied).` : 'nothing to write: every edit is already applied.'].join('\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), usage = asCommand(USAGE, 'node bin/apply-edits.mjs'), withC = t => { const b = safe(() => withContract(t, 'apply-edits')); return b || t; };
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(withC(usage)); process.exit(0); }
  try { console.log(main(argv)); }
  catch (e) {
    const contract = safe(() => contractBlock('apply-edits'));
    console.error(e.code === 2 ? `${e.message}\n${usage}` : e.message + (contract && e.code !== 1 ? `\n${contract}` : ''));
    process.exit(e.code === 2 ? 2 : 1);
  }
}
