// The one entry point of the v2 commands (design D4): `osgk <command> <arguments>`. It runs the command's script with
// OSGK_COMMAND set, so the script's usage names `osgk <command>`. A command framework.md catalogues that is not built, and an
// action id, is refused as not built (exit 1); any other name is refused as unknown with the usage (exit 2).
import {spawnSync} from 'node:child_process';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {load} from './lib/framework.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {governingKitWarning} from './lib/kit-warning.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
// command → [script, arguments put first, what it does]
export const COMMANDS = {
  'session-label': ['session-label.mjs', [], 'show, set or clear the session\'s label'],
  'session': ['session.mjs', [], 'start, send, return, wait, close, branch, read and find sessions; find with no target gives the overview'],
  'model-roles': ['model-roles.mjs', [], 'the model pair for a profile, with the launch and adapter settings'],
  'rule': ['rule.mjs', [], 'print rules or preamble topics in full'],
  'follow-up': ['follow-up.mjs', [], 'add, list, point, finish or drop follow-up items'],
  'record-header': ['record.mjs', ['write'], 'write a record entry with its header'],
  'sequence-status': ['sequence-status.mjs', [], 'the state of the sequence of changes'],
  'ledger-query': ['ledger-query.mjs', [], 'answer a query from a target\'s ledger'],
  'chain-reader': ['chain-reader.mjs', [], 'read a target\'s chain of records'],
  'idea-state': ['idea-state.mjs', [], 'the state of an idea'],
  'apply-edits': ['apply-edits.mjs', [], 'apply the sentence replacements a change\'s plan drafted, all or nothing'],
  'measure': ['measure.mjs', [], 'where a change\'s or an idea\'s time, tokens, estimated cost and owner involvement went; read-only'],
  'active-changes': ['active-changes.mjs', [], 'list the active changes with their files at the tip'],
  'active-change-paths': ['active-change-paths.mjs', [], 'the paths each active change changes or may change, and those shared'],
  'openspec-show': ['openspec-show.mjs', [], 'openspec show <name> --json, with the CLI version'],
  'target-creation-check': ['target-creation-check.mjs', [], 'check that no target has a new change\'s name'],
  'worktree': ['worktree.mjs', [], 'create, verify or print a change\'s worktree'],
  'plan-readiness': ['plan-readiness.mjs', [], 'whether a change\'s plan is ready for review, with each failing check'],
  'reviewer-dispatch': ['reviewer-dispatch.mjs', [], 'decide isolation and start, wait on and collect an isolated plan reviewer'],
  'git-changes': ['git-changes.mjs', [], 'the changed and untracked paths of the worktree, with their status'],
  'execution-stop': ['execution-stop.mjs', [], 'stop a live execution of a change for a correction: close its sessions, discard the stopped units\' own edits, record the stop'],
  'review-baseline': ['review-baseline.mjs', [], 'a change\'s review baseline, its delivery commit and the paths changed between them'],
  'openspec-preflight': ['openspec-preflight.mjs', [], 'check the OpenSpec CLI against the pinned version and read a change\'s state'],
  'integrate-paths': ['integrate-paths.mjs', [], 'the literal paths integration checks for a completion tip, the default\'s tip and the spec drift'],
  'link-inventory': ['link-inventory.mjs', [], 'the Markdown links of a change folder, their classes and archive rewrites; --archived verifies them'],
  'openspec-archive': ['openspec-archive.mjs', [], 'the pinned OpenSpec archive of one change, once, with its result class'],
  'openspec-archive-rehearsal': ['openspec-archive-rehearsal.mjs', [], 'the practice archive with its gate, the comparison after the archive, and the spec restoration'],
  'integration-check': ['integration-check.mjs', [], 'run the project\'s declared pre-integration check on one tree, or reuse a matching practice pass'],
  'branch-cleanup': ['branch-cleanup.mjs', [], 'remove a merged branch and its worktree on the operation\'s or the owner\'s release, and list the rest; --dry-run is the inventory'],
  'cleanup': ['cleanup.mjs', [], 'list the leftovers (branches, worktrees, sessions of closed targets, orphaned follow-ups, proposed ideas) with one recommendation each; read-only'],
  'integrate': ['integrate.mjs', [], 'integrate a change\'s completion commit into the default after its guards; local-only builds the merge outside every checkout'],
  'checkpoint-publish': ['checkpoint-publish.mjs', [], 'publish a topic checkpoint or the ideas branch under the publication policy and read it back'],
  'github-repository-policy': ['github-repository-policy.mjs', [], 'the GitHub repository\'s effective integration policy for a branch, through gh; read-only'],
  'project-context': ['project-context.mjs', [], 'the project inventory and context'],
  'agents-block': ['agents-block.mjs', [], 'write or check the static rule block of AGENTS.md (install)'],
};
import {entryTable} from './lib/entry-table.mjs';
export const ACTION_IDS = ['idea.intent', 'idea.research', 'idea.propose-sequence', 'change.propose', 'research.execute', 'change.write', 'review.planning', 'review.worker', 'change.execute', 'execute.worker', 'review.delivery', 'review.dispose', 'change.complete'];
const ACTION_WHAT = {'review.dispose': 'dispose of a review\'s open lines, feedback, blockers and follow-ups: choose the route and its reach', 'change.complete': 'accept a reviewed delivery; after the yes a fresh worker archives and integrates it; --step <name> runs one step there', 'review.delivery': 'review a complete delivery against its baseline, from the change\'s worktree', 'execute.worker': 'carry out one unit of a passed plan (--unit <task>[,<task>…]), here or in a worker', 'change.execute': 'execute a passed plan, from its worktree; --tick <task> ticks a verified task', 'review.planning': 'review a written plan, before execution', 'review.worker': 'refused by hand: worked only in a reviewer session that reviewer-dispatch starts', 'idea.intent': 'write or revise an idea\'s intent', 'idea.research': 'research an idea', 'idea.propose-sequence': 'propose one change or a sequence of changes', 'change.propose': 'propose a change\'s meaning and create its branch and worktree', 'research.execute': 'answer one unit of a research plan (--unit <name>), here or in a worker', 'change.write': 'write or revise a change\'s plan (osgk change.write <change name>, from its worktree)'};
export const usage = () => ['usage: osgk <command> <arguments> (--help prints this; osgk <command> --help prints the command\'s)', '', 'Actions (run inside an agent session: osgk <action> <idea slug or change name>, then --part <n> and --route "<name>"):',
  ...ACTION_IDS.map(a => `  ${a.padEnd(22)} ${ACTION_WHAT[a]}`), '', 'Commands:', ...Object.entries(COMMANDS).map(([c, [, , what]]) => `  ${c.padEnd(22)} ${what}`), '', entryTable(ACTION_IDS)].join('\n');
// Commands F catalogues that are run by the action commands and never by an agent.
const INTERNAL = {admission: 'admission is not an agent command: the action commands run it themselves at each start and route (osgk <action> <idea slug>).'};

function main() {
  const [cmd, ...args] = process.argv.slice(2);
  try { const w = governingKitWarning({kit: KIT}); if (w) console.error(w); } catch { /* a warning only */ }
  if (!cmd || cmd === 'help' || cmd === '--help') { console.log(usage()); process.exit(0); }
  if (ACTION_IDS.includes(cmd)) { const r = spawnSync(process.execPath, [join(KIT, 'bin', 'action.mjs'), cmd, ...args], {stdio: 'inherit', env: {...process.env, OSGK_COMMAND: cmd}}); process.exit(r.status ?? 1); }
  if (INTERNAL[cmd]) { console.error(`not-agent-facing (stop): ${INTERNAL[cmd]}`); process.exit(1); }
  const known = COMMANDS[cmd];
  if (!known) {
    let doc; try { doc = load(KIT); } catch { doc = {commands: [], actions: []}; }
    if (doc.commands.some(c => c.id === cmd) || doc.actions.some(a => a.id === cmd)) {
      console.error(`not-built (stop): osgk ${cmd} is not built yet.`);
      process.exit(1);
    }
    console.error(`unknown-command (retry-safe): "${cmd}" is not an osgk command${didYouMean(cmd, [...ACTION_IDS, ...Object.keys(COMMANDS)])}; use one of the commands below\n${usage()}`);
    process.exit(2);
  }
  const [script, first] = known;
  const rest = cmd === 'record-header' && (!args.length || args[0] === 'help' || args.includes('--help')) ? ['help', ...args.filter(a => a !== 'help' && a !== '--help')] : [...first, ...args];   // R2b D2.7: --help keeps --record <id>
  const r = spawnSync(process.execPath, [join(KIT, 'bin', script), ...rest], {stdio: 'inherit', env: {...process.env, OSGK_COMMAND: cmd}});
  process.exit(r.status ?? 1);
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(resolve(process.argv[1]))).href) main();
