#!/usr/bin/env node
// The kit's action command.
//   govkit next [<name>] [--timed]
//   govkit advance <name> [--owner "<words>"] [--check]
//   govkit start <action> <name> [--request "<words>" | --request-file <file>] [--fresh] [--full]
//   govkit rule <name> | govkit standard <name>      (print one rule or standard whole)
//   govkit route <action> <name> <route name> [--owner "<words>" | --unchanged "<why>"] [--disposition FINDING=review|TASK[,TASK...]] [--check]
//   govkit draft <name> item <id> | govkit draft <name> purpose <capability> | govkit draft <name> plan --items <id>[,<id>]
//   govkit open <name> --items <id>[,<id>] --approved "<their words>"
//   govkit items [--capability <c>] [--ready] [--all] | govkit item show <id> | govkit item drop <id> --owner "<words>"
//   govkit hand <name> --unit <unit> [--brief <file>] [--items <id>[,<id>]] [--questions <n,…>] [--tasks <n,…>] [--provider <name>] [--model <id>] [--thinking <effort>] [--minutes <n>] [--wait [--timeout <seconds>]] | govkit hand wait <id> [--timeout <seconds>]
//   govkit hand stop <id> [--why "<reason>"] | govkit hand again <id> --minutes <n> | govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"]
//   govkit models [<plan>] | govkit models set <plan> <role> [--provider <name>] [--model <id>] [--thinking <effort>] --owner "<their words>" | govkit models use <set> | govkit models provider <target> <provider|default> | govkit models provider default
//   govkit loop start|run|status|stop <plan>
//   govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh]
//   govkit level <plan> check|review|challenge [--owner "<their words>"] [--why "<reason>"]
//   govkit level <plan> risk|openness|reach <low|middle|high> [risk|openness|reach <low|middle|high> …] --why "<reason>" | --owner "<their words>"
//   govkit level <plan> simple --owner "<their words>"
//   govkit level <plan> in-place "<the look or command that will show the edit right>" | govkit level <plan> in-place off
//   govkit hold <plan> [go] --owner "<their words>"
//   govkit measure <plan> [--json]
//   govkit follow-up add --for <capability|new> --summary "<one line>" --why "<…>" --seen "<…>" [--approach "<…>"] [--not-checked "<…>"] [--seen-in <plan>] [--owner "<their words>"] [--kit | --project <name>]
//   govkit follow-up set <id>… | --plan <name> open|dropped|done|taken [--owner "<their words>"] [--item <id>]
//   govkit follow-up merge <id>… --into <kept-id> --owner "<their words>"
//   govkit follow-up list [--for <capability|new>] [--status <status>] [--plan <name>] | govkit follow-up show <id>
//   govkit finding list <plan> | govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>" [--why …]
//   govkit record new <name> [<kind> [--level <l>] [--task <n>] [--id <id>] [--items <ids>]] | govkit record show <name> [<kind>] | govkit record submit <name> [<kind> [--file <path>|-]]
//   govkit research "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>] | govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>] | govkit research list [--for <capability>] | govkit research show <n> [<n> ...]
//   govkit install <project folder> [--version <tag>] | govkit update [--version <tag>] [--from <repository>] | govkit update --all [--in <folder>] | govkit version
//   govkit release patch|minor|major
//   govkit status
//   govkit name <keyword>
//   govkit help [<verb>]
import {join} from 'node:path';
import {readFileSync, writeSync} from 'node:fs';
import {planCheckout} from './lib/target.mjs';
import {measure} from './lib/measure.mjs';
import {level, hold} from './lib/level.mjs';
import {deliverCheckCommand} from './lib/deliver.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {git} from './lib/git-store.mjs';
import {Refusal, next, start, route, open, draftPlan, nameCommand, checkIntakeCaller, loopCommand, hand, handCheck} from './lib/action.mjs';
import {advance} from './lib/advance.mjs';
import {draft, items, itemShow, itemDrop} from './lib/items.mjs';
import {recordNew, recordShow, recordSubmit} from './lib/record-cmd.mjs';
import {handWait, handStop, handAgain, handReconcile, status, refuseWhilePlanner} from './lib/hand.mjs';
import {takeNotice} from './lib/verification-run.mjs';
import {rule, standard} from './lib/session.mjs';
import {launcherFor} from './lib/launch.mjs';
import {modelsList, modelsSet, modelsUse, modelsProvider} from './lib/models.mjs';
import {release} from './lib/release.mjs';
import {install, update, applyUpdate, versionOf, isKitSource} from './lib/install.mjs';
import {sweep} from './lib/sweep.mjs';
import {hotspots} from './lib/hotspots.mjs';
import {list as listFindings, settle as settleFinding} from './lib/finding.mjs';
import {listResearch, showResearch, dispatchResearch} from './lib/research.mjs';
import {add as addFollowUp, set as setFollowUp, merge as mergeFollowUp, list as listFollowUps, show as showFollowUp} from './lib/follow-up.mjs';
import {inspectFramework, SLICES as FRAMEWORK_SLICES} from './lib/framework.mjs';

const kitRoot = join(import.meta.dirname, '..');
const USAGE = 'usage: govkit next [<name>] [--timed] | govkit advance <name> [--owner "<words>"] [--check] | govkit framework [gates|cards|rules|records|profiles] | govkit start <action> <name> [--request "<words>" | --request-file <file>] [--fresh] [--full] | govkit rule <name> | govkit standard <name> | govkit hotspots [--commits <n>] [--limit <n>] [--test-times <path>] | govkit route <action> <name> <route name> [--owner "<words>" | --unchanged "<why>"] [--disposition FINDING=review|TASK[,TASK...]] [--check] | govkit draft <name> item <id> | govkit draft <name> purpose <capability> | govkit draft <name> plan --items <id>[,<id>] | govkit open <name> --items <id>[,<id>] --approved "<their words>" | govkit items [--capability <c>] [--ready] [--all] | govkit item show <id> | govkit item drop <id> --owner "<words>" | govkit hand <name> --unit research|tasks|plan-review|delivery-review|planning [--brief <file>] [--items <id>[,<id>]] [--questions <n,…>] [--tasks <n,…>] [--provider <name>] [--model <id>] [--thinking <effort>] [--owner "<their words>"] [--minutes <n>] [--wait [--timeout <seconds>]] | govkit hand wait <id> [--timeout <seconds>] | govkit hand stop <id> [--why "<reason>"] | govkit hand again <id> --minutes <n> | govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"] | govkit loop start|run|status|stop <plan> | govkit models [<plan>] | govkit models set <plan> <role> [--provider <name>] [--model <id>] [--thinking <effort>] --owner "<their words>" | govkit models use <set> | govkit models provider <target> <provider|default> | govkit models provider default | govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh] | govkit level <plan> check|review|challenge [--owner "<their words>"] [--why "<reason>"] | govkit level <plan> risk|openness|reach <low|middle|high> [risk|openness|reach <low|middle|high> …] --why "<reason>" | --owner "<their words>" | govkit level <plan> simple --owner "<their words>" | govkit level <plan> in-place "<the look or command>" | govkit level <plan> in-place off | govkit hold <plan> [go] --owner "<their words>" | govkit measure <plan> [--json] | govkit follow-up add|set|list|show|merge … | govkit finding list <plan> | govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>" [--why …] | govkit record new <name> [<kind> [--level <check|review|challenge|recheck>] [--task <n>] [--id <id>] [--items <id>[,<id>]]] | govkit record show <name> [<kind> [--id <id>] [--instructions]] | govkit record submit <name> [<kind> [--id <id>] [--file <path>|-]] | govkit research "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>] | govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--wait] [--timeout <s>] | govkit research list [--for <capability>] | govkit research show <n> [<n> ...] | govkit install <project folder> [--version <tag>] | govkit update [--version <tag>] [--from <repository>] | govkit update --all [--in <folder>] | govkit version | govkit release patch|minor|major | govkit status | govkit name <keyword> | govkit help [<verb>]';
const VALUE = ['--fresh-review', '--plan', '--request', '--request-file', '--owner', '--unchanged', '--item', '--items', '--start', '--approved', '--capability', '--unit', '--brief', '--questions', '--tasks', '--timeout', '--for', '--summary', '--why', '--seen', '--approach', '--not-checked', '--provider', '--model', '--thinking', '--minutes', '--seen-in', '--status', '--into', '--touches', '--disposition', '--level', '--task', '--id', '--file', '--version', '--from', '--apply', '--release', '--commit', '--in', '--project', '--ref', '--commits', '--limit', '--test-times', '--where', '--concerns', '--budget'], SWITCH = ['--fresh', '--full', '--kit', '--check', '--ready', '--all', '--wait', '--json', '--no-project-check', '--instructions', '--timed', '--not-started'];
// The options of each `govkit follow-up` subcommand, and its positional words after `follow-up` (sub-command first).
const FOLLOW = {add: {opts: ['for', 'summary', 'why', 'seen', 'approach', 'not-checked', 'seen-in', 'owner', 'kit', 'project'], pos: 1}, set: {opts: ['owner', 'item', 'plan'], pos: 2}, merge: {opts: ['into', 'owner'], pos: 2}, list: {opts: ['for', 'status', 'plan'], pos: 1}, show: {opts: [], pos: 2}};
const FOLLOW_USAGE = {add: 'govkit follow-up add --for <capability|new> --summary "<one line>" --why "<…>" --seen "<…>" [--approach "<…>"] [--not-checked "<…>"] [--seen-in <plan>] [--owner "<their words>"] [--kit | --project <name>]',
  set: 'govkit follow-up set <id>… | --plan <name> open|dropped|done|taken [--owner "<their words>"] [--item <id>]',
  merge: 'govkit follow-up merge <id>… --into <kept-id> --owner "<their words>"', list: 'govkit follow-up list [--for <capability|new>] [--status <status>] [--plan <name>]', show: 'govkit follow-up show <id>'};
// The command lines of USAGE, one each (a command starts with `govkit `; a ` | ` inside brackets is an alternative).
const COMMANDS = USAGE.replace(/^usage: /, '').split(/ \| (?=govkit )/);
// The usage lines of one verb: the pieces of USAGE that start `govkit <verb>`; `follow-up` lists its four.
const usageOf = v => v === 'follow-up' ? Object.values(FOLLOW_USAGE) : COMMANDS.filter(x => x.split(' ')[1] === v);
const EXAMPLE = {next: 'govkit next my-plan', advance: 'govkit advance my-plan --check', start: 'govkit start planning my-plan', rule: 'govkit rule findings', standard: 'govkit standard testing', hotspots: 'govkit hotspots --commits 100 --limit 20', route: 'govkit route planning my-plan "intent approved" --check',
  draft: 'govkit draft my-plan item search-notes', open: 'govkit open my-plan --items search-notes --approved "yes, as shown"', items: 'govkit items --ready', item: 'govkit item show search-notes', hand: 'govkit hand my-plan --unit tasks --tasks 1,2', models: 'govkit models set my-plan worker --model claude-bridge/claude-opus-5-5 --owner "use opus for this change"',
  'deliver-check': 'govkit deliver-check my-plan --tasks 2,3', release: 'bin/govkit release minor', install: 'bin/govkit install ../my-project --version govkit-v0.1.0', update: 'bin/govkit update  |  bin/govkit update --all --in ~/Dev', version: 'bin/govkit version',
  level: 'govkit level my-plan risk high openness middle --why "it touches the store"  |  govkit level my-plan simple --owner "take the simple path"', loop: 'govkit loop start my-plan  |  govkit loop status my-plan', hold: 'govkit hold my-plan --owner "yes, but hold it for now"  |  govkit hold my-plan go --owner "go ahead"', measure: 'govkit measure my-plan', research: 'govkit research "which modules own routing?" --where "govkit/bin/lib/"  |  govkit research my-plan "which modules own routing?" --where "govkit/bin/lib/"  |  govkit research list --for notes  |  govkit research show 1', record: 'govkit record new my-plan plan-review --level check', finding: 'govkit finding settle my-plan 3.1 corrected --touches tasks --why "fixed in task 2"', status: 'govkit status', name: 'govkit name review'};
EXAMPLE['follow-up'] = 'govkit follow-up set --plan my-plan open --owner "yes, take them up"';
// What a verb's help adds: a line the agent needs before it calls the verb.
const NOTE = {loop: "the loop runs a plan's remaining tasks when every one of them is eligible for a mechanical executor; it starts a detached background process by default, hands each task to its own worker, runs the task's approved proof in code, files its one settled evidence entry and wakes the planner once when it finishes or stops. `start` writes the record and starts the host; `run` is that host and adopts the record (the terminal types it there, or a detached process runs it); `status` shows the record, active pause and recent live progress log; `stop` ends the host and records the stop, so nothing goes on from it. The record is .govkit/hand/loop-<plan>.json. Work the owner holds, and a plan whose remaining work is not all eligible, are refused", hold: "on an open change, with the owner's words: `hold` writes a commit that holds only the owner's words and changes no file; the plan is then still written and reviewed, but `next` says the work is held, `start execute` and `hand --unit tasks` refuse, and `status` shows it as held. `hold <plan> go` with their words releases it. Only the owner holds or releases; a hold on work already held, or a go on work not held, says so and writes nothing", level: "for a plan with a Review line: check, review or challenge sets its level, as before. For a plan with ratings: give one or more of risk, openness and reach, each with low, middle or high, and a reason (--why) or the owner's words (--owner). Before the change is open it sets them in the plan draft (any rating; the first-guess mark goes). Once it is open an agent's lower is refused and told to ask the owner; a raise is committed on its own with its reason; the owner's words set any rating and are recorded on its line; the approval of the Meaning stands. `simple` with --owner writes the owner's word for the simple path as a Path line and leaves the ratings as they are. A rating lowered, or a Path line added, by editing the plan with no such commit is refused by the routes. `in-place \"<the look or command>\"` marks simple work as done in place by this session, with the look or command that will show the edit right; it is refused unless all three ratings are low, and when an item drafted or wanted for the work adds, changes or removes a requirement. A raise of any rating takes the mark off, and the work goes to a planner. `in-place off` takes it off; it is refused while the change's folder holds an edit (put the edit back first)", release: "run in the kit's own repository, on the default branch with nothing uncommitted: it announces and runs the project's check (govkit.yaml; the longest it may take is said before it starts), then makes the next annotated tag govkit-v<major>.<minor>.<patch> (the first is govkit-v0.1.0) and pushes that tag to the remote origin only; with no origin the tag stays local. It makes no tag when the check fails, off the default branch, when a path of govkit/install-manifest.txt is missing, or when the commit already holds a release (already-released, naming that tag)",
  install: "run from the kit's repository, with the project's top folder: it copies a release (the latest, or --version) into the project's govkit/ folder, writes bin/govkit, the kit's rules block in AGENTS.md, govkit.yaml when the project has none and /.govkit/ in .gitignore, and commits nothing; commit what it lists on the default branch before opening a change. It refuses a folder that already has govkit (use update), the old kit, or a bin/govkit or govkit/ that is not the kit's; it never changes the project's own files",
  update: "run in the project's main checkout, on its default branch with nothing uncommitted outside .govkit/: it brings the kit's files, the launcher bin/govkit and the rules block to the latest later release (or --version) of the recorded source (or --from), removes files the release dropped, and COMMITS what it wrote on the default branch (pushed to origin only under publication balanced or always). It then merges the default branch into each open change (a change branch with commits, a govkit plan and a plan that has not ended; merged, plan-less and ended branches are ignored); a change with a conflict, uncommitted edits in its worktree or a running Paseo agent there is named with its reason and left as it was, and a later run catches it up (under always the merged change branches are pushed too). It ends with one `Report:` line: the two versions, the changes merged and skipped, what was pushed. It refuses, changing nothing, when the checkout is off the default branch or has uncommitted changes, when a kit file, the launcher or the block was edited or is missing, or for an earlier release; a project already at the release is not a refusal: it only catches changes up. `update --all [--in <folder>]`, run in the kit's repository, runs every project's own update (folders under --in, `~/Dev` by default, to two levels, plus Paseo's projects) and prints one line each; it says when the kit here holds a later release than the source the projects update from",
  version: "run in the project: says which release is installed, where it came from and which kit files differ from it; in the kit's own repository it names the latest release",
  hand: "a hand-over returns by itself: it starts the worker with a notice to this session and sets the first check at twice the expected time, then every ten minutes; when the notice or a check comes, run `govkit next <plan>` (the check). `hand stop <id>` ends a worker and records the hand-over as failed; `hand again <id> --minutes <n>` moves the next check; `hand reconcile <id>` settles a planner hand whose start was uncertain, from what you saw in Paseo: --ref <session> attaches the session that did start, and --not-started --why '<reason>' records that none did. --wait is only for a host that cannot wake a session (plain `pi`, or a terminal outside any session): then it waits, and `hand wait` gives up after --timeout seconds (540 by default) and says \"still running after <n> s; wait again: …\"; the worker keeps going, so wait again or pass a longer --timeout",
  name: "run inside a session to name it `main · <keyword>`. An eligible finished change session can replace its `done · <change>` title when it takes up a new topic. Active planners and workers keep their role titles. A host that cannot name sessions says so and names nothing",
  'deliver-check': "runs each task's proof (up to 120 s each) and the project's check (up to its own limit), and says before it starts how long that may take; on code an earlier check covered it reuses their results, and --fresh runs them again"};
// A refusal of the line prints that verb's usage alone; with no verb that is known, all of it.
const usage = (extra, v = verb) => { const lines = VERBS.includes(v) ? usageOf(v) : []; process.stderr.write((extra ? `${extra}. ` : '') + (lines.length ? `usage: ${lines.map(l => l.replace(/^usage: /, '')).join(' | ')}` : USAGE) + '\n'); process.exit(2); };

const argv = process.argv.slice(2), [verb, ...rest] = argv;

const VERBS = ['next', 'advance', 'framework', 'start', 'rule', 'standard', 'hotspots', 'route', 'draft', 'open', 'items', 'item', 'hand', 'loop', 'models', 'deliver-check', 'level', 'hold', 'measure', 'follow-up', 'finding', 'research', 'record', 'install', 'update', 'version', 'release', 'status', 'name'];
if (verb === 'help' || verb === '--help' || verb === '-h' || (VERBS.includes(verb) && rest.some(x => x === '--help' || x === '-h'))) {
  const v = VERBS.includes(verb) ? verb : rest[0];
  if (v !== undefined && !VERBS.includes(v)) usage(`unknown command "${v}"${didYouMean(v, VERBS)}`, 'help');
  process.stdout.write(v ? `usage: ${usageOf(v).join('\n       ')}\nexample: ${EXAMPLE[v]}\n${NOTE[v] ? `note: ${NOTE[v]}\n` : ''}` : `usage:\n${COMMANDS.map(l => `  ${l}`).join('\n')}\n`); process.exit(0);
}
if (!VERBS.includes(verb)) usage(verb ? `unknown command "${verb}"${didYouMean(verb, [...VERBS, 'help'])}` : '');

const flags = {}, pos = [];
for (let i = 0; i < rest.length; i++) {
  const x = rest[i];
  if (VALUE.includes(x)) { if (rest[i + 1] === undefined) usage(`${x} needs a value`); flags[x.slice(2)] = ['--why', '--disposition'].includes(x) && flags[x.slice(2)] !== undefined ? [].concat(flags[x.slice(2)], rest[++i]) : rest[++i]; }
  else if (SWITCH.includes(x)) flags[x.slice(2)] = true;
  else if (x.startsWith('--')) usage(`unknown option ${x}${didYouMean(x, [...VALUE, ...SWITCH])}`);
  else pos.push(x);
}
const waiting = verb === 'hand' && pos[0] === 'wait', stopping = verb === 'hand' && pos[0] === 'stop', again = verb === 'hand' && pos[0] === 'again', reconciling = verb === 'hand' && pos[0] === 'reconcile', handForm = waiting || stopping || again || reconciling;
if (verb === 'item' && !['show', 'drop'].includes(pos[0])) usage(`item takes show or drop${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'follow-up' && !FOLLOW[pos[0]]) usage(`follow-up takes add, set, merge, list or show${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'record' && !['new', 'show', 'submit'].includes(pos[0])) usage(`record takes new, show or submit${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'finding' && !['list', 'settle'].includes(pos[0])) usage(`finding takes list or settle${pos[0] ? `, not ${pos[0]}` : ''}`);
const researchList = verb === 'research' && pos[0] === 'list', researchShow = verb === 'research' && pos[0] === 'show', researchDispatch = verb === 'research' && !researchList && !researchShow;
if (verb === 'loop' && !['start', 'run', 'status', 'stop'].includes(pos[0])) usage(`loop takes start, run, status or stop${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'framework' && pos[0] !== undefined && !FRAMEWORK_SLICES.includes(pos[0])) usage(`framework takes ${FRAMEWORK_SLICES.join(', ')} or nothing, not ${pos[0]}`);
const allowed = verb === 'follow-up' ? FOLLOW[pos[0]].opts : {next: ['timed'], advance: ['owner', 'check'], framework: [], start: ['request', 'request-file', 'fresh', 'full', 'capability'], rule: [], standard: [], hotspots: ['commits', 'limit', 'test-times'], route: ['owner', 'unchanged', 'check', 'start', 'disposition'], level: ['owner', 'why', 'items'], hold: ['owner'], 'deliver-check': ['tasks', 'timeout', 'no-project-check', 'fresh'], draft: ['items'], open: ['items', 'approved'], items: ['capability', 'ready', 'all'], item: pos[0] === 'drop' ? ['owner'] : [], finding: pos[0] === 'settle' ? ['touches', 'why'] : [], research: researchList ? ['for'] : researchShow ? [] : ['where', 'concerns', 'budget', 'wait', 'timeout'], record: {new: ['level', 'task', 'id', 'items', 'for'], show: ['id', 'instructions'], submit: ['id', 'file', 'owner']}[pos[0]] ?? [], hand: waiting ? ['timeout'] : stopping ? ['why'] : again ? ['minutes'] : reconciling ? ['ref', 'why', 'not-started'] : ['unit', 'brief', 'items', 'questions', 'tasks', 'provider', 'model', 'thinking', 'owner', 'fresh-review', 'minutes', 'wait', 'timeout'], models: pos[0] === 'set' ? ['provider', 'model', 'thinking', 'owner'] : [], measure: ['json'], install: ['version'], update: ['version', 'from', 'apply', 'release', 'commit', 'all', 'in'], version: [], release: [], status: [], name: [], loop: []}[verb];
for (const k of Object.keys(flags)) if (!allowed.includes(k)) usage(`--${k} is not an option of ${verb}`);
if (flags.request !== undefined && flags['request-file'] !== undefined) usage('give --request or --request-file, not both');
const need = verb === 'follow-up' ? (pos[0] === 'set' ? [flags.plan === undefined ? 3 : 2, flags.plan === undefined ? Infinity : 2] : pos[0] === 'merge' ? [2, Infinity] : [FOLLOW[pos[0]].pos, FOLLOW[pos[0]].pos]) : {next: [0, 1], advance: [1, 1], framework: [0, 1], start: [2, 2], rule: [1, 1], standard: [1, 1], hotspots: [0, 0], route: [3, Infinity], draft: [2, 3], open: [1, 1], items: [0, 0], item: [2, 2], finding: pos[0] === 'settle' ? [4, Infinity] : [2, 2], research: researchList ? [1, 1] : researchShow ? [2, Infinity] : [1, 2], record: [2, 3], hand: [handForm ? 2 : 1, handForm ? 2 : 1], models: pos[0] === 'set' ? [3, 3] : pos[0] === 'use' ? [2, 2] : pos[0] === 'provider' ? [2, 3] : [0, 1], level: [2, Infinity], hold: [1, 2], 'deliver-check': [1, 1], measure: [1, 1], install: [1, 1], update: [0, 0], version: [0, 0], release: [1, 1], status: [0, 0], name: [1, 1], loop: [2, 2]}[verb];
if (verb === 'follow-up' && flags.kit && flags.project !== undefined) usage('give --kit (in a project) or --project (in the kit), not both');
if (verb === 'update' && flags.in !== undefined && flags.all !== true) usage('--in goes with --all');
if (verb === 'update' && flags.all === true && (flags.version !== undefined || flags.from !== undefined)) usage('--all takes no --version or --from: each project updates from its own source');
if (verb === 'hand' && !handForm && flags.unit === undefined) usage('hand needs --unit <unit>');
if (((verb === 'hand' && !handForm) || researchDispatch) && flags.timeout !== undefined && flags.wait !== true) usage('--timeout goes with --wait');
if (verb === 'hand' && !waiting && !stopping && flags.minutes !== undefined && !(Number(flags.minutes) > 0)) usage('--minutes takes a number of minutes above zero');
if (again && flags.minutes === undefined) usage('hand again needs --minutes <n>');
if (reconciling && (flags.ref !== undefined) === (flags['not-started'] === true)) usage('hand reconcile needs --ref <session>, or --not-started --why "<reason>"');
if (reconciling && flags['not-started'] === true && flags.why === undefined) usage('--not-started needs --why "<reason>"');
if ((waiting || researchDispatch) && flags.timeout !== undefined && !/^\d+$/.test(flags.timeout)) usage('--timeout takes a number of seconds');
if (verb === 'hotspots' && flags.commits !== undefined && !/^[1-9]\d*$/.test(flags.commits)) usage('--commits takes a positive integer');
if (verb === 'hotspots' && flags.limit !== undefined && !/^[1-9]\d*$/.test(flags.limit)) usage('--limit takes a positive integer');
if (verb === 'open' && flags.items === undefined) usage('open needs --items <id>[,<id>]');
if (verb === 'open' && flags.approved === undefined) usage('open needs --approved "<their words>": the change is opened on their yes to the Meaning');
if (verb === 'draft' && (pos[1] === 'plan' ? pos.length !== 2 || flags.items === undefined : pos.length !== 3 || flags.items !== undefined)) usage(pos[1] === 'plan' ? 'a plan is drafted as: govkit draft <name> plan --items <id>[,<id>]' : 'an item or a purpose is drafted as: govkit draft <name> item <id> | govkit draft <name> purpose <capability>');
if (pos.length < need[0] || pos.length > need[1]) usage();

try {
  const cwd = process.cwd(), top = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim();
  const reads = verb === 'rule' || verb === 'standard' || verb === 'install' || verb === 'framework';   // these read the kit alone: a folder outside a checkout remembers nothing
  if (!top && !reads) throw new Refusal('not-a-checkout (stop): this folder is not inside a git checkout. Nothing was written or committed.');
  // A call that names a plan runs in that plan's checkout, whichever one it was typed in (the worktree once the change is open).
  const named = {next: pos[0], advance: pos[0], start: pos[1], route: pos[1], draft: pos[0], open: pos[0], hand: handForm ? undefined : pos[0], finding: pos[1], record: pos[1], research: researchDispatch && pos.length === 2 ? pos[0] : undefined, level: pos[0], hold: pos[0], 'deliver-check': pos[0], measure: pos[0], loop: pos[1]}[verb];
  // A change its planner holds is written for by the planner alone: the session that handed it on is refused first, by every command that writes for a named change.
  const writes = {advance: flags.check ? undefined : pos[0], route: pos[1], record: ['new', 'submit'].includes(pos[0]) ? pos[1] : undefined, research: researchDispatch && pos.length === 2 ? pos[0] : undefined, open: pos[0], draft: pos[0], level: pos[0], hold: pos[0], models: pos[0] === 'set' ? pos[1] : undefined, finding: pos[0] === 'settle' ? pos[1] : undefined, hand: handForm ? undefined : pos[0], start: pos[1], loop: pos[0] === 'status' ? undefined : pos[1]}[verb];
  // Guard intake and mutating named commands by the caller's actual origin ahead of pre-dispatch and target redirection, retaining actual cwd and own-change access.
  const originCtx = {repo: top, cwd, env: process.env, kitRoot, launcher: launcherFor(process.env)};
  const intakeTarget = verb === 'name' ? null : writes;
  const intake = top && intakeTarget !== undefined ? checkIntakeCaller(originCtx, intakeTarget) : null;
  const ctx = {...originCtx, repo: top && named ? planCheckout(top, named) : top ?? null, intake, say: line => writeSync(1, `${line}\n`)};
  // The check of a change's workers (hand-over.md, "The check"): every verb that takes a change's name, and status. `start` prints it after the card's first line, once
  // the action is started; the others print it before they run, so that a result it files is there for them.
  // The loop's own hands are checked by the loop (lib/loop.mjs), never by the session that starts or watches it.
  const doCheck = () => ctx.repo && verb !== 'loop' && (verb === 'status' || named !== undefined || verb === 'next') ? handCheck(ctx, {name: verb === 'status' ? undefined : named, ...(verb === 'next' && named === undefined ? {standaloneOnly: true} : {}), verb, timed: flags.timed === true}).output : '';
  if (writes !== undefined) refuseWhilePlanner(ctx, writes);
  if (verb !== 'start') { const c = doCheck(); if (c) writeSync(1, c); }
  let r;
  if (verb === 'next') {
    r = next(ctx, {name: pos[0]});
    // A finished check returns here even after a lost notice or a restart: its terminal result is taken once, and never as a pass when it is not one.
    if (ctx.repo && pos[0]) { try { const take = takeNotice(ctx.repo, {name: pos[0], session: process.env.PASEO_AGENT_ID ?? null}); if (take.output) r = {...r, output: take.output + r.output}; } catch { /* the run's own record says what happened */ } }
  }
  else if (verb === 'advance') r = advance(ctx, pos[0], {owner: flags.owner, check: flags.check === true});
  else if (verb === 'install') r = install({project: pos[0], version: flags.version, cwd});
  else if (verb === 'hotspots') r = {output: hotspots({repo: top, commits: flags.commits === undefined ? 50 : Number(flags.commits), limit: flags.limit === undefined ? 15 : Number(flags.limit), testTimes: flags['test-times']})};
  else if (verb === 'framework') r = {output: inspectFramework(kitRoot, {repo: top ?? null, slice: pos[0] ?? null})};
  else if (reads) r = (verb === 'rule' ? rule : standard)(ctx, {name: pos[0]});
  else if (verb === 'start') r = start(ctx, {action: pos[0], name: pos[1], request: flags.request, requestFile: flags['request-file'], fresh: flags.fresh === true, full: flags.full === true, capability: flags.capability});
  else if (stopping) r = handStop(ctx, {id: pos[1], why: flags.why === undefined ? undefined : [].concat(flags.why).join('; ')});
  else if (again) r = handAgain(ctx, {id: pos[1], minutes: Number(flags.minutes)});
  else if (reconciling) r = handReconcile(ctx, {id: pos[1], ref: flags.ref, notStarted: flags['not-started'] === true, why: flags.why === undefined ? undefined : [].concat(flags.why).join('; ')});
  else if (verb === 'hand' && waiting) r = handWait(ctx, {id: pos[1], ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})});
  else if (verb === 'hand') {
    r = hand(ctx, {name: pos[0], unit: flags.unit, brief: flags.brief, items: flags.items, questions: flags.questions, tasks: flags.tasks, provider: flags.provider, model: flags.model, thinking: flags.thinking, owner: flags.owner, freshReview: flags['fresh-review'], wait: flags.wait === true, ...(flags.minutes !== undefined ? {minutes: Number(flags.minutes)} : {})});
    if (flags.wait === true && r.id) { const w = handWait(ctx, {id: r.id, ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})}); r = {output: r.output + w.output}; }
  }
  else if (verb === 'loop') r = loopCommand(ctx, {sub: pos[0], name: pos[1]});
  else if (verb === 'models') r = pos[0] === 'set' ? modelsSet(ctx, {plan: pos[1], role: pos[2], provider: flags.provider, model: flags.model, thinking: flags.thinking, owner: flags.owner}) : pos[0] === 'use' ? modelsUse(ctx, {set: pos[1]}) : pos[0] === 'provider' ? modelsProvider(ctx, {target: pos[1], provider: pos[2]}) : modelsList(ctx, {plan: pos[0]});
  else if (verb === 'deliver-check') {
    const tasks = flags.tasks === undefined ? null : flags.tasks.split(',').map(x => x.trim()), limit = flags.timeout === undefined ? 120 : Number(flags.timeout);
    if (tasks && tasks.some(x => !/^[1-9]\d*$/.test(x))) usage('--tasks takes task numbers like 1,2');
    if (!(limit > 0)) usage('--timeout takes a number of seconds');
    r = deliverCheckCommand(ctx, {name: pos[0], tasks: tasks && [...new Set(tasks.map(Number))], limit, project: flags['no-project-check'] !== true, fresh: flags.fresh === true});
  }
  else if (verb === 'level') r = level(ctx, {name: pos[0], level: pos[1], words: pos.slice(1), owner: flags.owner, why: flags.why === undefined ? undefined : [].concat(flags.why), items: flags.items});
  else if (verb === 'hold') { if (pos[1] !== undefined && pos[1] !== 'go') usage(`hold takes go or nothing after the plan, not "${pos[1]}"`); r = hold(ctx, {name: pos[0], go: pos[1] === 'go', owner: flags.owner}); }
  else if (verb === 'measure') r = measure(ctx, {name: pos[0], json: flags.json === true});
  else if (verb === 'update' && flags.all === true) {
    const kitTop = top && isKitSource(top) ? top : null;
    if (!kitTop) throw new Refusal('not-the-kit (stop): update --all is run in the kit\'s own repository, where the releases are cut, and this folder is not it. A project updates itself with `bin/govkit update`. Nothing was changed.');
    r = sweep({kitTop, folder: flags.in, env: process.env});
  }
  else if (verb === 'update' && flags.apply !== undefined) r = applyUpdate({project: cwd, dir: flags.apply, tag: flags.release, commit: flags.commit, source: flags.from});
  else if (verb === 'update') r = update({project: cwd, version: flags.version, from: flags.from});
  else if (verb === 'version') r = versionOf({project: cwd});
  else if (verb === 'release') r = release({repo: top, kind: pos[0], say: ctx.say});
  else if (verb === 'status') r = status(ctx);
  else if (verb === 'name') r = nameCommand(ctx, {keyword: pos[0]});
  else if (verb === 'open') r = open(ctx, {name: pos[0], items: flags.items, approved: flags.approved});
  else if (verb === 'draft' && pos[1] === 'plan') r = draftPlan(ctx, {name: pos[0], items: flags.items});
  else if (verb === 'draft') r = draft(ctx, {name: pos[0], kind: pos[1], id: pos[2]});
  else if (verb === 'items') r = items(ctx, {capability: flags.capability, ready: flags.ready === true, all: flags.all === true});
  else if (verb === 'item' && pos[0] === 'show') r = itemShow(ctx, {id: pos[1]});
  else if (verb === 'item') r = itemDrop(ctx, {id: pos[1], owner: flags.owner});
  else if (verb === 'record' && pos[0] === 'new') r = recordNew(ctx, {name: pos[1], kind: pos[2], level: flags.level, task: flags.task, id: flags.id, items: flags.items, for: flags.for});
  else if (verb === 'record' && pos[0] === 'show') r = recordShow(ctx, {name: pos[1], kind: pos[2], id: flags.id, instructions: flags.instructions});
  else if (verb === 'record') {
    const dash = flags.file === '-', input = dash ? readFileSync(0, 'utf8') : undefined;
    r = recordSubmit(ctx, {name: pos[1], kind: pos[2], id: flags.id, file: dash ? '-' : flags.file, input, owner: flags.owner});
  }
  else if (verb === 'research' && researchList) r = listResearch(ctx.repo, {for: flags.for});
  else if (verb === 'research' && researchShow) r = showResearch(ctx.repo, pos.slice(1));
  else if (verb === 'research') r = dispatchResearch(ctx, {name: pos.length === 1 ? null : pos[0], question: pos.length === 1 ? pos[0] : pos[1], where: flags.where, concerns: flags.concerns, budget: flags.budget, wait: flags.wait === true, ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})});
  else if (verb === 'finding' && pos[0] === 'list') r = listFindings(ctx, {name: pos[1]});
  else if (verb === 'finding') r = settleFinding(ctx, {name: pos[1], refs: pos.slice(2, -1), status: pos.at(-1), touches: flags.touches, why: flags.why});
  else if (verb === 'follow-up' && pos[0] === 'add') r = addFollowUp(ctx, {for: flags.for, summary: flags.summary, why: flags.why, seen: flags.seen, approach: flags.approach, notChecked: flags['not-checked'], seenIn: flags['seen-in'], owner: flags.owner, kit: flags.kit === true, project: flags.project});
  else if (verb === 'follow-up' && pos[0] === 'set') r = setFollowUp(ctx, {ids: pos.slice(1, -1), plan: flags.plan, status: pos.at(-1), owner: flags.owner, item: flags.item});
  else if (verb === 'follow-up' && pos[0] === 'merge') r = mergeFollowUp(ctx, {ids: pos.slice(1), into: flags.into, owner: flags.owner});
  else if (verb === 'follow-up' && pos[0] === 'list') r = listFollowUps(ctx, {for: flags.for, status: flags.status, plan: flags.plan});
  else if (verb === 'follow-up') r = showFollowUp(ctx, {id: pos[1]});
  else r = route(ctx, {action: pos[0], name: pos[1], route: pos.slice(2).join(' '), owner: flags.owner, unchanged: flags.unchanged, disposition: flags.disposition, start: flags.start, check: flags.check === true});
  if (verb === 'start') { const c = doCheck(); if (c) { const i = r.output.indexOf('\n') + 1; r = {...r, output: r.output.slice(0, i) + c + r.output.slice(i)}; } }
  process.stdout.write(r.output);
} catch (e) {
  if (e instanceof Refusal) { process.stderr.write(e.message + '\n'); process.exitCode = e.exit; }
  else { process.stderr.write(`failed (stop): ${String(e?.message ?? e).split('\n')[0]}\n`); process.exitCode = 1; }
}
