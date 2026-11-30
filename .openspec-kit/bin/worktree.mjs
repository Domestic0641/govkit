// osgk worktree (C3b design D6). Writes only at create: the branch, its worktree and the exclude line. With --json only the result is printed; otherwise the result and the rest of the command's
// Definition in framework.md.
// Usage: node bin/worktree.mjs create <name> [--base <commit>] [--idea <slug>] [--spec-impact <none>] | verify <name> | path <name> [--repo <path>] [--json]
// Exit codes: 0 done; 1 refused, stopped or not clear (one line, or the result); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync, existsSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import * as CP from './lib/change-place.mjs';
import {preflight} from './openspec-preflight.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/worktree.mjs create <name> [--base <commit>] [--idea <slug>] [--spec-impact <none>] | verify <name> | path <name> [--repo <path>] [--json] (--help prints this)';
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/worktree.mjs'), 'worktree');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  const o = {repo: process.cwd(), remote: 'origin', pos: []};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = argv[i + 1];
    if (a === '--json') continue;
    if (['--repo', '--remote', '--type', '--base', '--idea', '--spec-impact'].includes(a) && v !== undefined) { o[a.slice(2)] = v; i++; continue; }
    if (a === '--deltas-only') { o.deltasOnly = true; continue; }
    if (a.startsWith('--')) { console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2); }
    o.pos.push(a);
  }
  const out = (r, text, ok = true) => { console.log(json ? JSON.stringify(r, null, 2) : withContract(text, 'worktree')); process.exit(ok ? 0 : 1); };
  const refuse = m => { console.error(`refused (stop): ${m}`); process.exit(1); };
  try {
    const [verb, name] = o.pos;
    if (o.pos.length !== 2 || !['create', 'verify', 'path'].includes(verb)) { console.error(usage); process.exit(2); }
    if (verb === 'create') {
      const r = CP.worktreeCreate(o.repo, name, {base: o.base, idea: o.idea ?? null, remote: o.remote});
      // G7: the bootstrap preflight runs before the line that makes the change folder. A reused worktree whose change folder
      // exists (change.propose re-entered, for example by review.dispose's meaning route) takes the ordinary preflight and
      // gets no such line: the bootstrap one always fails there (run d-l1 of C6's live proof)
      const made = r.ok && existsSync(join(r.path, 'openspec', 'changes', name));
      const pf = r.ok ? {...preflight({repo: r.path, change: name, bootstrap: !made}), made} : null;
      out(pf ? {...r, preflight: pf} : r, CP.renderCreate(r, pf, {specImpact: o['spec-impact'] ?? null}), r.ok && pf.ok);
    }
    const v = CP.worktreeVerify(o.repo, name);
    if (verb === 'path') { console.log(json ? JSON.stringify({path: v.path}) : v.path); process.exit(0); }
    out(v, `worktree verified: ${v.path} · ${v.branch} · tip ${v.tip.slice(0, 9)}`);
  } catch (e) { refuse(e.message.split('\n')[0]); }
}
