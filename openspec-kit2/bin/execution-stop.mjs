// osgk execution-stop (C5 design D5). The direct form, for a staged correction: stops a live execution of change <name> before
// the disposition entry's correction runs. Closes the change's open executor and worker sessions, discards the stopped units'
// own uncommitted edits, writes the stop on the disposition entry and folds the unit files; commits nothing. With nothing
// executing it changes nothing and says so. Run from the change's worktree (or pass --repo).
// Usage: node bin/execution-stop.mjs <name> --disposition <entry> [--repo <path>] [--json]
// Exit codes: 0 done (stopped, or nothing was executing); 1 refused (one line naming the cause); 2 unknown option.
import {pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {withContract, asCommand} from './lib/contract.mjs';
import {executionStop} from './lib/execution-stop.mjs';
import {placement} from './lib/action-admission.mjs';
import {worktreeVerify} from './lib/change-place.mjs';
import {findSessions, readSession} from './session.mjs';
import {caller} from './lib/session-adapter.mjs';
import * as AD from './lib/session-adapter.mjs';
import {didYouMean} from './lib/suggest.mjs';

const USAGE = 'usage: node bin/execution-stop.mjs <name> --disposition <entry> [--repo <path>] [--json] (--help prints this)';
// The sessions with their record files; close stops and archives (an execution-stop closes a running session too).
export function runStop({name, disposition, cwd = process.cwd(), env = process.env, find = null, close = null}) {
  const place = placement(cwd);
  if (!place.top) return {refusal: `not-a-checkout (stop): ${cwd} is not in a Git checkout. Nothing was changed.`};
  let wt; try { wt = worktreeVerify(place.primary ?? cwd, name).path; } catch (e) { return {refusal: `wrong-checkout (stop): ${e.message.split('\n')[0]}. Nothing was changed.`}; }
  const me = caller(env);
  // each look reads a session's record file once; a look after the closes reads only the sessions it has not seen
  const files = new Map(), fileOf = s => { if (s.file) return s.file; if (!files.has(s.reference)) files.set(s.reference, (() => { try { const r = readSession(s.reference, me, env).record; return typeof r === 'string' && r.startsWith('/') ? r : null; } catch { return null; } })()); return files.get(s.reference); };
  const look = () => ((find ?? (t => findSessions(t, place.primary, me, env)))(`change ${name}`).sessions ?? []).map(s => ({...s, file: fileOf(s)}));
  return executionStop({wt, name, disposition, sessions: look(), refind: look, close: close ?? ((ref) => AD.stopAndArchive(ref, env))});
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) {
  const argv = process.argv.slice(2), json = argv.includes('--json'), usage = withContract(asCommand(USAGE, 'node bin/execution-stop.mjs'), 'execution-stop');
  if (argv[0] === 'help' || argv[0] === '--help') { console.log(usage); process.exit(0); }
  let cwd = process.cwd(), disposition = null; const pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') continue;
    if (a === '--repo' && argv[i + 1] !== undefined) { cwd = argv[++i]; continue; }
    if (a === '--disposition' && argv[i + 1] !== undefined) { disposition = argv[++i]; continue; }
    if (a.startsWith('--')) { console.error(`unknown argument "${a}"${didYouMean(a, usage)}\n${usage}`); process.exit(2); }
    pos.push(a);
  }
  if (pos.length !== 1 || !/^\d+$/.test(disposition ?? '')) { console.error(usage); process.exit(2); }
  const r = runStop({name: pos[0], disposition, cwd});
  if (r.refusal) { console.error(r.refusal); process.exit(1); }
  const {output, ...rest} = r;
  console.log(json ? JSON.stringify(rest, null, 2) : withContract(output, 'execution-stop'));
}
