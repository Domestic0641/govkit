// The one entry point of the v2 commands (design D4): `osgk <command> <arguments>`. It runs the command's script with
// OSGK_COMMAND set, so the script's usage names `osgk <command>`. A command framework.md catalogues that is not built, and an
// action id, is refused as not built (exit 1); any other name is refused as unknown with the usage (exit 2).
import {spawnSync} from 'node:child_process';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {load} from './lib/framework.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
// command → [script, arguments put first, what it does]
export const COMMANDS = {
  'session-label': ['session-label.mjs', [], 'show, set or clear the session\'s label'],
  'session': ['session.mjs', [], 'read a session, or find a target\'s sessions (read [<reference>], find <target>)'],
  'rule': ['rule.mjs', [], 'print rules or preamble topics in full'],
  'follow-up': ['follow-up.mjs', [], 'add, list, point, finish or drop follow-up items'],
  'record-header': ['record.mjs', ['write'], 'write a record entry with its header'],
  'sequence-status': ['sequence-status.mjs', [], 'the state of the sequence of changes'],
  'ledger-query': ['ledger-query.mjs', [], 'answer a query from a target\'s ledger'],
  'chain-reader': ['chain-reader.mjs', [], 'read a target\'s chain of records'],
  'idea-state': ['idea-state.mjs', [], 'the state of an idea'],
  'active-changes': ['active-changes.mjs', [], 'list the active changes with their files at the tip'],
  'active-change-paths': ['active-change-paths.mjs', [], 'the paths each active change changes or may change, and those shared'],
  'openspec-show': ['openspec-show.mjs', [], 'openspec show <name> --json, with the CLI version'],
  'target-creation-check': ['target-creation-check.mjs', [], 'check that no target has a new change\'s name'],
  'worktree': ['worktree.mjs', [], 'create, verify or print a change\'s worktree'],
  'project-context': ['project-context.mjs', [], 'the project inventory and context'],
  'agents-block': ['agents-block.mjs', [], 'write or check the static rule block of AGENTS.md (install)'],
};
export const ACTION_IDS = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose'];
export const usage = () => ['usage: osgk <command> <arguments>', '', ...Object.entries(COMMANDS).map(([c, [, , what]]) => `  ${c.padEnd(16)} ${what}`)].join('\n');

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (!cmd || cmd === 'help' || cmd === '--help') { console.log(usage()); process.exit(0); }
  if (ACTION_IDS.includes(cmd)) { const r = spawnSync(process.execPath, [join(KIT, 'bin', 'action.mjs'), cmd, ...args], {stdio: 'inherit', env: {...process.env, OSGK_COMMAND: cmd}}); process.exit(r.status ?? 1); }
  const known = COMMANDS[cmd];
  if (!known) {
    let doc; try { doc = load(KIT); } catch { doc = {commands: [], actions: []}; }
    if (doc.commands.some(c => c.id === cmd) || doc.actions.some(a => a.id === cmd)) {
      console.error(`not-built (stop): osgk ${cmd} is not built yet.`);
      process.exit(1);
    }
    console.error(`unknown-command (retry-safe): "${cmd}" is not an osgk command; use one of the commands below\n${usage()}`);
    process.exit(2);
  }
  const [script, first] = known;
  const rest = cmd === 'record-header' && (!args.length || args[0] === 'help' || args[0] === '--help') ? ['help'] : [...first, ...args];
  const r = spawnSync(process.execPath, [join(KIT, 'bin', script), ...rest], {stdio: 'inherit', env: {...process.env, OSGK_COMMAND: cmd}});
  process.exit(r.status ?? 1);
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) main();
