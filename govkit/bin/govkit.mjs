#!/usr/bin/env node
// The kit's action command.
// The command lines are in USAGE below; `govkit help [<verb>]` prints them.
import {join} from 'node:path';
import {writeSync} from 'node:fs';
import {planCheckout} from './lib/target.mjs';
import {measure, VERBS} from './lib/measure.mjs';
import {level} from './lib/level.mjs';
import {deliverCheckCommand} from './lib/deliver.mjs';
import {didYouMean} from './lib/suggest.mjs';
import {git} from './lib/git-store.mjs';
import {Refusal, next, start, advance, items, nameCommand, checkIntakeCaller, hand, handCheck} from './lib/milestones.mjs';
import {loopCommand} from './lib/loop.mjs';
import {refuseWhilePlanner} from './lib/hand.mjs';
import {handWait} from './lib/hand-takein.mjs';
import {handStop, handAgain, handReconcile, status} from './lib/hand-workers.mjs';
import {rule, standard} from './lib/session.mjs';
import {launcherFor} from './lib/launch.mjs';
import {modelsList, modelsProvider} from './lib/models.mjs';
import {release} from './lib/release.mjs';
import {install, update, applyUpdate, versionOf, isKitSource} from './lib/install.mjs';
import {sweep} from './lib/sweep.mjs';
import {hotspots} from './lib/hotspots.mjs';
import {list as listFindings, settle as settleFinding} from './lib/finding.mjs';
import {listResearch, showResearch, addResearch, dispatchResearch} from './lib/research.mjs';
import {add as addFollowUp, set as setFollowUp, merge as mergeFollowUp, list as listFollowUps, show as showFollowUp} from './lib/follow-up.mjs';
import {assess, priorities} from './lib/priorities.mjs';
import {inspectFramework, SLICES as FRAMEWORK_SLICES} from './lib/framework.mjs';
import {isolation} from './lib/isolation.mjs';

const kitRoot = join(import.meta.dirname, '..');
const USAGE = 'usage: govkit next [<name>] [--timed] | govkit advance <name> [--check] [--owner "<words>"] [--intent-only] [--waive "<exact name>"] [--disposition FINDING=review|TASK]… [--unchanged "<n,…|none>: <why>"] | govkit framework [gates|cards|rules|records|profiles] | govkit start <action> <name> [--request "<words>" | --request-file <file>] [--fresh] [--full] | govkit rule <name> | govkit standard <name> | govkit hotspots [--commits <n>] [--limit <n>] [--test-times <path>] | govkit items [--capability <c>] [--ready] [--all] | govkit assess "<id> | <priority> | <value> | <effort>" … --owner "<words>" | govkit priorities ["<name>: <what belongs>" … [--remove] --owner "<words>"] | govkit hand <name> --unit research|tasks|plan-review|delivery-review|planning [--brief <file>] [--questions <n,…>] [--tasks <n,…>] [--direction "<what to do next>" [--fresh]] [--profile strong-executor --why "<reason>"] [--owner "<their words>"] [--minutes <n>] [--wait [--timeout <seconds>]] | govkit hand wait <id> [--timeout <seconds>] | govkit hand stop <id> [--why "<reason>"] | govkit hand again <id> --minutes <n> | govkit hand reconcile <id> [--ref <session> | --not-started --why "<reason>"] | govkit loop start|run|status|stop <plan> | govkit models [<plan>] | govkit models provider <target> <provider|default> | govkit models provider default | govkit deliver-check <plan> [--tasks <n,…>] [--timeout <seconds>] [--no-project-check] [--fresh] | govkit level <plan> risk|openness|reach <low|middle|high> [risk|openness|reach <low|middle|high> …] --why "<reason>" | --owner "<their words>" | govkit measure <plan> [--json] | govkit measure --recent <n> | govkit follow-up add|set|list|show|merge … | govkit finding list <plan> | govkit finding settle <plan> <entry>.<n> [<entry>.<n> …] corrected|accepted|dropped --touches meaning|tasks|delivery --why "<one line>" [--why …] [--owner "<their words>"] | govkit research "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--profile strong-executor --why "<reason>"] [--wait] [--timeout <s>] | govkit research <name> "<question>" [--where "<paths>"] [--concerns "<c>"] [--budget "<b>"] [--profile strong-executor --why "<reason>"] [--wait] [--timeout <s>] | govkit research add <file> [--concerns "<c>"] | govkit research list [--for <capability>] | govkit research show <n> [<n> ...] | govkit install <project folder> [--version <tag>] | govkit update [--version <tag>] [--from <repository>] | govkit update --all [--in <folder>] | govkit version | govkit release patch|minor|major | govkit status [--all] | govkit name <keyword> | govkit isolation | govkit help [<verb>]';
const VALUE = ['--recent', '--fresh-review', '--plan', '--request', '--request-file', '--owner', '--waive', '--unchanged', '--item', '--capability', '--unit', '--brief', '--questions', '--tasks', '--timeout', '--for', '--summary', '--why', '--seen', '--approach', '--not-checked', '--minutes', '--seen-in', '--status', '--into', '--touches', '--disposition', '--version', '--from', '--apply', '--release', '--commit', '--in', '--project', '--ref', '--commits', '--limit', '--test-times', '--where', '--concerns', '--budget', '--profile', '--direction'], SWITCH = ['--fresh', '--full', '--kit', '--check', '--ready', '--all', '--wait', '--json', '--no-project-check', '--timed', '--not-started', '--intent-only', '--remove'];
// The options of each `govkit follow-up` subcommand, and its positional words after `follow-up` (sub-command first).
const FOLLOW = {add: {opts: ['for', 'summary', 'why', 'seen', 'approach', 'not-checked', 'seen-in', 'owner', 'kit', 'project'], pos: 1}, set: {opts: ['owner', 'item', 'plan'], pos: 2}, merge: {opts: ['into', 'owner'], pos: 2}, list: {opts: ['for', 'status', 'plan', 'all'], pos: 1}, show: {opts: [], pos: 2}};
const FOLLOW_USAGE = {add: 'govkit follow-up add --for <capability|new> --summary "<one line>" --why "<…>" --seen "<…>" [--approach "<…>"] [--not-checked "<…>"] [--seen-in <plan>] [--owner "<their words>"] [--kit | --project <name>]',
  set: 'govkit follow-up set <id>… | --plan <name> open|dropped|done|taken [--owner "<their words>"] [--item <id>]',
  merge: 'govkit follow-up merge <id>… --into <kept-id> --owner "<their words>"', list: 'govkit follow-up list [--for <capability|new>] [--status <status>] [--plan <name>] [--all]', show: 'govkit follow-up show <id>'};
// The command lines of USAGE, one each (a command starts with `govkit `; a ` | ` inside brackets is an alternative).
const COMMANDS = USAGE.replace(/^usage: /, '').split(/ \| (?=govkit )/);
// The usage lines of one verb: the pieces of USAGE that start `govkit <verb>`; `follow-up` lists its four.
const usageOf = v => v === 'follow-up' ? Object.values(FOLLOW_USAGE) : COMMANDS.filter(x => x.split(' ')[1] === v);
const EXAMPLE = {next: 'govkit next my-plan', advance: 'govkit advance my-plan --check', start: 'govkit start planning my-plan', rule: 'govkit rule findings', standard: 'govkit standard testing', hotspots: 'govkit hotspots --commits 100 --limit 20',
  items: 'govkit items --ready', assess: 'govkit assess "item-a | Refactor | high: tests stop running twice (Cost) | low" --owner "yes, assess it"', priorities: 'govkit priorities "Refactor: anything that makes code or tests quicker to change" --owner "yes, name it"', hand: 'govkit hand my-plan --unit tasks --tasks 1,2', models: 'govkit models provider workers alpha',
  'deliver-check': 'govkit deliver-check my-plan --tasks 2,3', release: 'bin/govkit release minor', install: 'bin/govkit install ../my-project --version govkit-v0.1.0', update: 'bin/govkit update  |  bin/govkit update --all --in ~/Dev', version: 'bin/govkit version',
  level: 'govkit level my-plan risk high openness middle --why "it touches the store"', loop: 'govkit loop start my-plan  |  govkit loop status my-plan', measure: 'govkit measure my-plan', research: 'govkit research add notes.md --concerns "records"  |  govkit research "which modules own routing?" --where "govkit/bin/lib/"  |  govkit research my-plan "which modules own routing?" --where "govkit/bin/lib/"  |  govkit research list --for notes  |  govkit research show 1', finding: 'govkit finding settle my-plan 3.1 corrected --touches tasks --why "fixed in task 2"', status: 'govkit status', name: 'govkit name review', isolation: 'govkit isolation'};
EXAMPLE['follow-up'] = 'govkit follow-up set --plan my-plan open --owner "yes, take them up"';
// What a verb's help adds: a line the agent needs before it calls the verb.
const NOTE = {loop: "the loop runs a plan's remaining tasks when every one of them is eligible for a mechanical executor; it starts a detached background process by default, hands each task to its own worker, runs the task's approved proof in code, files its one settled evidence entry and wakes the planner once when it finishes or stops. `start` writes the record and starts the host; `run` is that host and adopts the record (the terminal types it there, or a detached process runs it); `status` shows the record, active pause and recent live progress log; `stop` ends the host and records the stop, so nothing goes on from it. The record is .govkit/hand/loop-<plan>.json. Work the owner holds, and a plan whose remaining work is not all eligible, are refused", level: "give one or more of risk, openness and reach, each with low, middle or high, and a reason (--why) or the owner's words (--owner). Before the change is open it sets them in the plan draft (any rating; the first-guess mark goes). Once it is open an agent's lower is refused and told to ask the owner; a raise is committed on its own with its reason; the owner's words set any rating and are recorded on its line; an owner's approval of the plan stands after a change of reach alone, and the owner is asked again after one of risk or openness. An agent's reach or risk below the minimum that rating_minimums in govkit.yaml sets for a file the change writes is refused. A rating lowered by editing the plan with no such commit is refused by the routes.", release: "run in the kit's own repository, on the default branch with nothing uncommitted: it announces and runs the project's check (govkit.yaml; the longest it may take is said before it starts), then makes the next annotated tag govkit-v<major>.<minor>.<patch> (the first is govkit-v0.1.0) and pushes that tag to the remote origin only; with no origin the tag stays local. It makes no tag when the check fails, off the default branch, when a path of govkit/install-manifest.txt is missing, or when the commit already holds a release (already-released, naming that tag)",
  install: "run from the kit's repository, with the project's top folder: it copies a release (the latest, or --version) into the project's govkit/ folder, writes bin/govkit, the kit's rules block in AGENTS.md, govkit.yaml when the project has none and /.govkit/ in .gitignore, and commits nothing; commit what it lists on the default branch before opening a change. It refuses a folder that already has govkit (use update), the old kit, or a bin/govkit or govkit/ that is not the kit's; it never changes the project's own files",
  update: "run in the project's main checkout, on its default branch with nothing uncommitted outside .govkit/: it brings the kit's files, the launcher bin/govkit and the rules block to the latest later release (or --version) of the recorded source (or --from), removes files the release dropped, and COMMITS what it wrote on the default branch (pushed to origin only under publication balanced or always). It then merges the default branch into each open change (a change branch with commits, a govkit plan and a plan that has not ended; merged, plan-less and ended branches are ignored); a change with a conflict, uncommitted edits in its worktree or a running Paseo agent there is named with its reason and left as it was, and a later run catches it up (under always the merged change branches are pushed too). It ends with one `Report:` line: the two versions, the changes merged and skipped, what was pushed. It refuses, changing nothing, when the checkout is off the default branch or has uncommitted changes, when a kit file, the launcher or the block was edited or is missing, or for an earlier release; a project already at the release is not a refusal: it only catches changes up. `update --all [--in <folder>]`, run in the kit's repository, runs every project's own update (folders under --in, `~/Dev` by default, to two levels, plus Paseo's projects) and prints one line each; it says when the kit here holds a later release than the source the projects update from",
  version: "run in the project: says which release is installed, where it came from and which kit files differ from it; in the kit's own repository it names the latest release",
  hand: "a hand-over returns by itself: it starts the worker with a notice to this session and sets the first check at twice the expected time, then every ten minutes; when the notice or a check comes, run `govkit next <plan>` (the check). `hand stop <id>` ends a worker and records the hand-over as failed; `hand again <id> --minutes <n>` moves the next check; `hand reconcile <id>` settles a planner hand whose start was uncertain, from what you saw in Paseo: --ref <session> attaches the session that did start, and --not-started --why '<reason>' records that none did. --wait is only for a host that cannot wake a session (plain `pi`, or a terminal outside any session): then it waits, and `hand wait` gives up after --timeout seconds (540 by default) and says \"still running after <n> s; wait again: …\"; the worker keeps going, so wait again or pass a longer --timeout",
  name: "run inside a session to name it `main · <keyword>`. An eligible finished change session can replace its `done · <change>` title when it takes up a new topic. Active planners and workers keep their role titles. A host that cannot name sessions says so and names nothing",
  isolation: "tries private files, machine control, publishing credentials and outside sessions, and exits 0 only when every route is closed and 1 otherwise. Controlled by `contained_place: required` or `warn` in the host models file (no line means `warn`). It sends nothing and shows no file name, token or user name",
  'deliver-check': "runs each task's proof (up to 120 s each) and the project's check (up to its own limit), and says before it starts how long that may take; on code an earlier check covered it reuses their results, and --fresh runs them again"};
// A refusal of the line prints that verb's usage alone; with no verb that is known, all of it.
const usage = (extra, v = verb) => { const lines = VERBS.includes(v) ? usageOf(v) : []; process.stderr.write((extra ? `${extra}. ` : '') + (lines.length ? `usage: ${lines.map(l => l.replace(/^usage: /, '')).join(' | ')}` : USAGE) + '\n'); process.exit(2); };

const argv = process.argv.slice(2), [verb, ...rest] = argv;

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
if (verb === 'follow-up' && !FOLLOW[pos[0]]) usage(`follow-up takes add, set, merge, list or show${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'finding' && !['list', 'settle'].includes(pos[0])) usage(`finding takes list or settle${pos[0] ? `, not ${pos[0]}` : ''}`);
const researchList = verb === 'research' && pos[0] === 'list', researchShow = verb === 'research' && pos[0] === 'show', researchAdd = verb === 'research' && pos[0] === 'add', researchDispatch = verb === 'research' && !researchList && !researchShow && !researchAdd;
if (verb === 'loop' && !['start', 'run', 'status', 'stop'].includes(pos[0])) usage(`loop takes start, run, status or stop${pos[0] ? `, not ${pos[0]}` : ''}`);
if (verb === 'framework' && pos[0] !== undefined && !FRAMEWORK_SLICES.includes(pos[0])) usage(`framework takes ${FRAMEWORK_SLICES.join(', ')} or nothing, not ${pos[0]}`);
const allowed = verb === 'follow-up' ? FOLLOW[pos[0]].opts : {next: ['timed'], advance: ['owner', 'check', 'intent-only', 'waive', 'disposition', 'unchanged'], framework: [], start: ['request', 'request-file', 'fresh', 'full'], rule: [], standard: [], hotspots: ['commits', 'limit', 'test-times'], level: ['owner', 'why'], 'deliver-check': ['tasks', 'timeout', 'no-project-check', 'fresh'], items: ['capability', 'ready', 'all'], assess: ['owner'], priorities: ['owner', 'remove'], finding: pos[0] === 'settle' ? ['touches', 'why', 'owner'] : [], research: researchList ? ['for'] : researchShow ? [] : researchAdd ? ['concerns'] : ['where', 'concerns', 'budget', 'profile', 'why', 'wait', 'timeout'], hand: waiting ? ['timeout'] : stopping ? ['why'] : again ? ['minutes'] : reconciling ? ['ref', 'why', 'not-started'] : ['unit', 'brief', 'questions', 'tasks', 'owner', 'fresh-review', 'profile', 'why', 'minutes', 'wait', 'timeout', 'direction', 'fresh'], models: [], measure: ['json', 'recent'], install: ['version'], update: ['version', 'from', 'apply', 'release', 'commit', 'all', 'in'], version: [], release: [], status: ['all'], name: [], isolation: [], loop: []}[verb];
for (const k of Object.keys(flags)) if (!allowed.includes(k)) usage(`--${k} is not an option of ${verb}`);
if (flags.request !== undefined && flags['request-file'] !== undefined) usage('give --request or --request-file, not both');
const need = verb === 'follow-up' ? (pos[0] === 'set' ? [flags.plan === undefined ? 3 : 2, flags.plan === undefined ? Infinity : 2] : pos[0] === 'merge' ? [2, Infinity] : [FOLLOW[pos[0]].pos, FOLLOW[pos[0]].pos]) : {next: [0, 1], advance: [1, 1], framework: [0, 1], start: [2, 2], rule: [1, 1], standard: [1, 1], hotspots: [0, 0], items: [0, 0], assess: [1, Infinity], priorities: [0, Infinity], finding: pos[0] === 'settle' ? [4, Infinity] : [2, 2], research: researchList ? [1, 1] : researchShow ? [2, Infinity] : researchAdd ? [2, 2] : [1, 2], hand: [handForm ? 2 : 1, handForm ? 2 : 1], models: pos[0] === 'provider' ? [2, 3] : [0, 1], level: [2, Infinity], 'deliver-check': [1, 1], measure: flags.recent === undefined ? [1, 1] : [0, 0], install: [1, 1], update: [0, 0], version: [0, 0], release: [1, 1], status: [0, 0], name: [1, 1], isolation: [0, 0], loop: [2, 2]}[verb];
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
if (flags.recent !== undefined && (!/^[1-9]\d*$/.test(flags.recent) || flags.json)) usage('--recent takes a positive integer, without --json');
if (pos.length < need[0] || pos.length > need[1]) usage();

try {
  const cwd = process.cwd(), top = git(cwd, ['rev-parse', '--show-toplevel'], {soft: true})?.trim();
  const reads = verb === 'rule' || verb === 'standard' || verb === 'install' || verb === 'framework';   // these read the kit alone: a folder outside a checkout remembers nothing
  if (!top && !reads) throw new Refusal('not-a-checkout (stop): this folder is not inside a git checkout. Nothing was written or committed.');
  // A call that names a plan runs in that plan's checkout, whichever one it was typed in (the worktree once the change is open).
  const named = {next: pos[0], advance: pos[0], start: pos[1], hand: handForm ? undefined : pos[0], finding: pos[1], research: researchDispatch && pos.length === 2 ? pos[0] : undefined, level: pos[0], 'deliver-check': pos[0], measure: pos[0], loop: pos[1]}[verb];
  // A change its planner holds is written for by the planner alone: the session that handed it on is refused first, by every command that writes for a named change.
  const writes = {advance: flags.check ? undefined : pos[0], research: researchDispatch && pos.length === 2 ? pos[0] : undefined, level: pos[0], finding: pos[0] === 'settle' ? pos[1] : undefined, hand: handForm ? undefined : pos[0], start: pos[1], loop: pos[0] === 'status' ? undefined : pos[1]}[verb];
  // Guard intake and mutating named commands by the caller's actual origin ahead of pre-dispatch and target redirection, retaining actual cwd and own-change access.
  const originCtx = {repo: top, cwd, env: process.env, kitRoot, launcher: launcherFor(process.env)};
  const intakeTarget = verb === 'name' ? null : writes;
  const intake = top && intakeTarget !== undefined ? checkIntakeCaller(originCtx, intakeTarget) : null;
  const ctx = {...originCtx, repo: top && named ? planCheckout(top, named) : top ?? null, intake, say: line => writeSync(1, `${line}\n`)};
  // The check of a change's workers: every verb that takes a change's name, and status. `start` prints it after the card's first line, once
  // the action is started; the others print it before they run, so that a result it files is there for them.
  // The loop's own hands are checked by the loop (lib/loop.mjs), never by the session that starts or watches it.
  const doCheck = () => ctx.repo && verb !== 'loop' && (verb === 'status' || named !== undefined || verb === 'next') ? handCheck(ctx, {name: verb === 'status' ? undefined : named, ...(verb === 'next' && named === undefined ? {standaloneOnly: true} : {}), verb, timed: flags.timed === true}).output : '';
  if (writes !== undefined) refuseWhilePlanner(ctx, writes);
  if (verb !== 'start') { const c = doCheck(); if (c) writeSync(1, c); }
  let r;
  if (verb === 'next') r = next(ctx, {name: pos[0]});
  else if (verb === 'advance') r = advance(ctx, pos[0], {owner: flags.owner, check: flags.check === true, intentOnly: flags['intent-only'] === true, waive: flags.waive, disposition: flags.disposition, unchanged: flags.unchanged});
  else if (verb === 'install') r = install({project: pos[0], version: flags.version, cwd});
  else if (verb === 'hotspots') r = {output: hotspots({repo: top, commits: flags.commits === undefined ? 50 : Number(flags.commits), limit: flags.limit === undefined ? 15 : Number(flags.limit), testTimes: flags['test-times']})};
  else if (verb === 'framework') r = {output: inspectFramework(kitRoot, {repo: top ?? null, slice: pos[0] ?? null})};
  else if (reads) r = (verb === 'rule' ? rule : standard)(ctx, {name: pos[0]});
  else if (verb === 'start') r = start(ctx, {action: pos[0], name: pos[1], request: flags.request, requestFile: flags['request-file'], fresh: flags.fresh === true, full: flags.full === true});
  else if (stopping) r = handStop(ctx, {id: pos[1], why: flags.why === undefined ? undefined : [].concat(flags.why).join('; ')});
  else if (again) r = handAgain(ctx, {id: pos[1], minutes: Number(flags.minutes)});
  else if (reconciling) r = handReconcile(ctx, {id: pos[1], ref: flags.ref, notStarted: flags['not-started'] === true, why: flags.why === undefined ? undefined : [].concat(flags.why).join('; ')});
  else if (verb === 'hand' && waiting) r = handWait(ctx, {id: pos[1], ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})});
  else if (verb === 'hand') {
    r = hand(ctx, {name: pos[0], unit: flags.unit, brief: flags.brief, questions: flags.questions, tasks: flags.tasks, owner: flags.owner, freshReview: flags['fresh-review'], direction: flags.direction, fresh: flags.fresh === true, profile: flags.profile, why: flags.why === undefined ? undefined : [].concat(flags.why).join('; '), wait: flags.wait === true, ...(flags.minutes !== undefined ? {minutes: Number(flags.minutes)} : {})});
    if (flags.wait === true && r.id) { const w = handWait(ctx, {id: r.id, ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})}); r = {output: r.output + w.output}; }
  }
  else if (verb === 'loop') r = loopCommand(ctx, {sub: pos[0], name: pos[1]});
  else if (verb === 'models') r = pos[0] === 'provider' ? modelsProvider(ctx, {target: pos[1], provider: pos[2]}) : modelsList(ctx, {plan: pos[0]});
  else if (verb === 'deliver-check') {
    const tasks = flags.tasks === undefined ? null : flags.tasks.split(',').map(x => x.trim()), limit = flags.timeout === undefined ? 120 : Number(flags.timeout);
    if (tasks && tasks.some(x => !/^[1-9]\d*$/.test(x))) usage('--tasks takes task numbers like 1,2');
    if (!(limit > 0)) usage('--timeout takes a number of seconds');
    r = deliverCheckCommand(ctx, {name: pos[0], tasks: tasks && [...new Set(tasks.map(Number))], limit, project: flags['no-project-check'] !== true, fresh: flags.fresh === true});
  }
  else if (verb === 'level') r = level(ctx, {name: pos[0], level: pos[1], words: pos.slice(1), owner: flags.owner, why: flags.why === undefined ? undefined : [].concat(flags.why)});
  else if (verb === 'measure') r = measure(ctx, {name: pos[0], json: flags.json === true, recent: flags.recent === undefined ? undefined : Number(flags.recent)});
  else if (verb === 'update' && flags.all === true) {
    const kitTop = top && isKitSource(top) ? top : null;
    if (!kitTop) throw new Refusal('not-the-kit (stop): update --all is run in the kit\'s own repository, where the releases are cut, and this folder is not it. A project updates itself with `bin/govkit update`. Nothing was changed.');
    r = sweep({kitTop, folder: flags.in, env: process.env});
  }
  else if (verb === 'update' && flags.apply !== undefined) r = applyUpdate({project: cwd, dir: flags.apply, tag: flags.release, commit: flags.commit, source: flags.from});
  else if (verb === 'update') r = update({project: cwd, version: flags.version, from: flags.from});
  else if (verb === 'version') r = versionOf({project: cwd});
  else if (verb === 'release') r = release({repo: top, kind: pos[0], say: ctx.say});
  else if (verb === 'status') r = status(ctx, {all: flags.all === true});
  else if (verb === 'name') r = nameCommand(ctx, {keyword: pos[0]});
  else if (verb === 'isolation') r = isolation(ctx);
  else if (verb === 'items') r = items(ctx, {capability: flags.capability, ready: flags.ready === true, all: flags.all === true});
  else if (verb === 'assess') r = assess(ctx, {specs: pos, owner: flags.owner});
  else if (verb === 'priorities') r = priorities(ctx, {items: pos, remove: flags.remove === true, owner: flags.owner});
  else if (verb === 'research' && researchList) r = listResearch(ctx.repo, {for: flags.for});
  else if (verb === 'research' && researchShow) r = showResearch(ctx.repo, pos.slice(1));
  else if (verb === 'research' && researchAdd) r = addResearch(ctx, {file: pos[1], concerns: flags.concerns});
  else if (verb === 'research') r = dispatchResearch(ctx, {name: pos.length === 1 ? null : pos[0], question: pos.length === 1 ? pos[0] : pos[1], where: flags.where, concerns: flags.concerns, budget: flags.budget, profile: flags.profile, why: flags.why === undefined ? undefined : [].concat(flags.why).join('; '), wait: flags.wait === true, ...(flags.timeout !== undefined ? {timeout: Number(flags.timeout)} : {})});
  else if (verb === 'finding' && pos[0] === 'list') r = listFindings(ctx, {name: pos[1]});
  else if (verb === 'finding') r = settleFinding(ctx, {name: pos[1], refs: pos.slice(2, -1), status: pos.at(-1), touches: flags.touches, why: flags.why, owner: flags.owner});
  else if (verb === 'follow-up' && pos[0] === 'add') r = addFollowUp(ctx, {for: flags.for, summary: flags.summary, why: flags.why, seen: flags.seen, approach: flags.approach, notChecked: flags['not-checked'], seenIn: flags['seen-in'], owner: flags.owner, kit: flags.kit === true, project: flags.project});
  else if (verb === 'follow-up' && pos[0] === 'set') r = setFollowUp(ctx, {ids: pos.slice(1, -1), plan: flags.plan, status: pos.at(-1), owner: flags.owner, item: flags.item});
  else if (verb === 'follow-up' && pos[0] === 'merge') r = mergeFollowUp(ctx, {ids: pos.slice(1), into: flags.into, owner: flags.owner});
  else if (verb === 'follow-up' && pos[0] === 'list') r = listFollowUps(ctx, {for: flags.for, status: flags.status, plan: flags.plan, all: flags.all === true});
  else if (verb === 'follow-up') r = showFollowUp(ctx, {id: pos[1]});
  else usage(`unknown command "${verb}"`);
  if (verb === 'start') { const c = doCheck(); if (c) { const i = r.output.indexOf('\n') + 1; r = {...r, output: r.output.slice(0, i) + c + r.output.slice(i)}; } }
  process.stdout.write(r.output);
  if (r.exit) process.exitCode = r.exit;
} catch (e) {
  if (e instanceof Refusal) { process.stderr.write(e.message + '\n'); process.exitCode = e.exit; }
  else { process.stderr.write(`failed (stop): ${String(e?.message ?? e).split('\n')[0]}\n`); process.exitCode = 1; }
}
