# Design: the session interface and the Paseo adapter (item Sa)

Short names: K is `openspec-kit2/`, F is `K/framework.md`, HA is
`K/docs/harness-adapters.md`, TE is `K/docs/test-environment.md`, C is
this change folder, v1 is today's kit (`.openspec-kit/`), P is the hosted
project `~/Dev/paseo-remote-exec`, T is C3b's test checkout
`~/Dev/paseo-remote-exec-v2`, T2 is this change's test checkout
`~/Dev/remote-exec-sessions`, B is the baseline checkout
`~/Dev/remote-exec-baseline`, T2's remote is the bare repository
`~/Dev/remote-exec-sessions-origin.git`, R is the run folder
`~/.cache/osgk-work/sa-live/`, C3a is the archived change
`v2-session-and-test-environment`, C3b is the active change
`planning-action-commands`, "the drafts" is
[`design-text-drafts.md`](design-text-drafts.md), "the protocol" is
[`live-check.md`](live-check.md), "the catalogue" is
[`failure-catalogue.md`](failure-catalogue.md), and "the base" is
`main@3c65c378a1b04342afbb7ab4a0afae8631e58a1c`.

## Context

### What exists at the base

- **The interface, in part.** C3a built `osgk session read` and
  `find <target>` (`K/bin/session.mjs`), `osgk session-label`, the adapter
  module `K/bin/lib/session-adapter.mjs`, and the Pi extension
  `K/pi/session-store.js`, which stores a session's state in the Pi
  session. An `osgk` command leaves a request file in the session's
  request folder, and the extension applies it. `start`, `branch`,
  `send`, `return`, `wait`, `close` and `find` with no target are refused
  as not built.
- **Today's helper.** v1 starts and reaches sessions through
  `.openspec-kit/bin/session-handoff.mjs` and
  `.openspec-kit/lib/session-handoff/` (1,600 lines), with
  `.openspec-kit/bin/paseo-workspace.mjs` for a change's workspace and
  `.openspec-kit/lib/branch-cleanup.mjs` for cleanup. It stays in use
  until cutover and is not changed here.
- **The adopted design.** F's command `session` defines the eight
  operations. The rules `sessions.launches` and `sessions.waiting` say
  how an agent uses them. HA says what each harness provides, and marks
  two lines as gaps: `branch`, and L4 (a session placed in its target's
  workspace while it works in the change's worktree).
- **C3a's two design gaps.** G1: F does not say where the installation's
  adapter setting is kept. G2: a session that has stored no state cannot
  be read (`openspec/changes/archive/2026-11-19-v2-session-and-test-environment/design-gaps.md`).

### What planning inspected

- **The session records.** The failure survey (the catalogue, "Method").
- **Pi 1.5.2's extension events.** `agent_settled` fires when Pi will not
  continue by itself, and "runs requested here start after all settled
  handlers finish" (`extensions.md`, "agent_start / agent_end /
  agent_before_settle / agent_settled"). `pi.sendUserMessage` starts a
  turn from an extension. `before_agent_start` carries the prompt that
  starts a run. Nobody has run these under Paseo.
- **Paseo 0.11.2's help text.** `paseo run` takes `--workspace` and
  `--cwd` together. `paseo workspace` has `create`, `ls`, `rename` and
  `archive` ("Archive a workspace and everything it owns"). `paseo agent`
  has `detach` ("Make a subagent independent without stopping or moving
  it").
- **The helper in P.** Planning compared the Git blob of every file
  under `.openspec-kit/` in P at commit
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b` with this repository's at
  the base. Of 139 files, 135 are equal, among them every file under
  `bin/session-handoff.mjs`, `lib/session-handoff/`,
  `lib/governed-workspace.mjs`, `bin/paseo-workspace.mjs`, `config/`,
  `templates/` and `standards/harness-workspaces.md`. Four differ, and
  none of them is loaded by the helper or says how a session is
  launched: `bin/integration-check.mjs`, `lib/integration-check.mjs`,
  `docs/pre-integration-check.md` and
  `standards/testing-and-evidence.md`. P also has its own
  `install-state.json`. A clone of P at that commit therefore runs
  today's helper under today's launch rules.
- **C3b's branch**, at `1cdd59c65`: 2 of 28 tasks done. Its plan adds
  `bin/active-changes.mjs`, `bin/worktree.mjs` and `bin/action.mjs`, and
  edits `bin/osgk.mjs`, `bin/install.mjs`, `install-manifest.txt`,
  `bin/test-env.mjs`, `bin/check-session.mjs`, F, HA, TE and
  `README.md`. Its plan says `pi/session-store.js` is not changed. It
  runs its live sessions in T.
- **F for harness names.** Outside the Kit source fields, two passages
  of F name a harness: `kit-update` ("the Pi adapter's compatibility
  check") and the "Not built yet" paragraph of `worktree`, which names a
  v1 file and which C3b removes.

## Goals and non-goals

**Goals.** Build `start`, `send`, `return`, `wait`, `close`, the overview
and `branch` with its fallback, on a Paseo adapter made from today's
helper. Give each idea and each change one Paseo workspace. Build
`model-roles` and the `launch-approval` setting. Settle G1 and G2. Close
the two gaps the owner approved. Show every row of the catalogue handled
or returned as a named gap.

**Non-goals.** Routes, `session-launch`, `research.execute`,
`start --from-follow-up` and route-started sessions (Sb). Reviewer
dispatch and a session with the `reviewer` profile (C4). A Pi adapter without Paseo, a working `branch`, and a
Claude Code adapter. A session graph, panel, inbox or escalation ladder.
Any change to v1.

## Decisions

### D1. Where the code goes, and what is carried from today's helper

The interface is `K/bin/session.mjs`, which C3a began. It names no
harness. Everything that names one stays in the adapter: the module
`K/bin/lib/session-adapter.mjs`, any module the executor splits from it
as `K/bin/lib/adapter-<name>.mjs`, and `K/pi/`.

| New or changed file | What it holds | Carried from v1 |
|---|---|---|
| `K/bin/session.mjs` | The operations, their options, results and exit codes | The whole-call validation of `bin/session-handoff.mjs` |
| `K/bin/lib/session-ops.mjs` | The checks of `start`, the packet, the launch decision, the overlap check, the place, the logic of `return`, `send`, `wait` and `close` | `startProblems`, the three `compose…Packet` functions, `deliverToPlanner`, `closeSource` of `lib/session-handoff/paseo.mjs` |
| `K/bin/lib/session-adapter.mjs` | The Paseo calls: launch, verify, deliver, wait, stop, archive, the project and the workspaces | `launchSession`, `identityMatches`, `validatePair`, the holding prompt and the title marker of `launch.mjs`; `sendPacket`, `findLabelledAgents` of `paseo.mjs`; the workspace lookup of `bin/paseo-workspace.mjs` and `lib/governed-workspace.mjs` |
| `K/bin/lib/admission.mjs` | The host memory check | `lib/session-handoff/admission.mjs`, with its thresholds |
| `K/bin/lib/model-roles.mjs`, `K/bin/model-roles.mjs` | The role layers, the pair, the setting (D3) | `lib/session-handoff/profiles.mjs` |
| `K/pi/session-store.js` | Two more events (D7, D8) | None |
| `K/config/model-roles.yaml`, `K/config/session-admission.yaml` | The kit's defaults | `.openspec-kit/config/` |
| `K/bin/check-interface.mjs` | The checks (D12) | None |

The executor may split a module under `K/bin/lib/`. v1's recovery rules
are carried as F states them ("The checks that are kept"): every problem
is collected before any effect; a launch is tried at most twice; a start
whose outcome is unknown is looked for by a marker in the session's
title; the launcher is found only at `OSGK_PASEO_CLI` or on `PATH`; the
packet is built from the request's fields only; `close` waits for idle,
then stops and keeps the files. v1's `mark-planner`, session numbering
(`Plan #3`), work ids and review collection are not carried: F replaces
the first three, and the last is C4's.

*Alternative, not chosen: call v1's modules from K.* It is less code. K
would then depend on files that cutover removes, and v1's planner lookup
by label and worktree is one of the failure modes (the catalogue, F3 and
F8).

### D2. The adapter setting (gap G1)

The setting is the key `session-adapter` of the layered settings file
that also holds `launch-approval` (D3). Its values are `paseo` and `pi`.
The most specific layer that sets it wins. With no layer setting it, the
adapter is detected as C3a built it: Paseo when the caller's environment
carries Paseo's agent id, otherwise Pi alone when it carries Pi's session
id. The helper `model-roles` prints the adapter and whether it was set
or detected. `osgk session read` does not, because F lets no result of
`session` name a harness (corrected after Change Review round 1, RF7;
the first plan had `read` print it). Under `pi`, the operations this change builds return
`refused`, with the reason that the adapter is not built.

The setting sits with `launch-approval` because both are settings of an
installation that `start` reads before a launch, and one reader then
serves both. HA and F's `model-roles` say where it is (the drafts,
sections 6 and 7).

### D3. `model-roles` and the launch setting

**The command.** `osgk model-roles --profile <profile> [--key
<stage-1-plan-review|stage-1-change-review|live-check>] [--tier
<default|first-line|extraordinary>] [--target "<change <name> | idea
<slug>>"] [--model <provider/id> --thinking <level>] [--json]`. It is
read-only. It prints the pair, the layer it came from, whether the live
inventory has it, the `launch-approval` setting with its layer, and the
`session-adapter` setting with its layer.

**The layers,** lowest first: the kit's `K/config/model-roles.yaml`; the
host file `$XDG_CONFIG_HOME/osgk/model-roles.yaml` or
`~/.config/osgk/model-roles.yaml`; the project's
`.osgk/model-roles.yaml`; and, for a change, its
`openspec/changes/<name>/model-roles.yaml`, read at the tip of the
change's branch. These are v1's paths and v1's file format, so a host or
project file the owner already keeps applies to both kits. Each layer
replaces a named tier whole.

**Roles, and how a profile finds its role.** The kit's file keeps v1's
four role names, so that the owner's host file, which sets tiers for
those names, applies as it is: `planner`, `plan-reviewer`, `worker` and
`live-check`. Each role of the kit's file lists, under `workflows`, the
profiles and keys it serves: `planner` serves `planner`, `reviewer` and
`stage-1-change-review`; `plan-reviewer` serves `stage-1-plan-review`;
`worker` serves `worker` and `executor`; `live-check` serves
`live-check`. A profile or key resolves to the role whose list in the
kit's file names it. Only the kit's file maps profiles to roles: a
`workflows` list in a higher layer is ignored, as v1's host file says
("Workflow lists stay with the kit"). A higher layer changes a role's
tiers by the role's name. A role that only a higher layer defines, such
as the `change-reviewer` of a v1 change overlay, serves no profile and
is not used. The kit's default pairs are the ones F's profiles state:
`planner` Opus 5.5 `low`, first-line `medium`; `worker` Sonnet 5.5
`medium`, first-line Opus 5.5 `low`, extraordinary the planner's;
`plan-reviewer` Opus 5.5 `medium`; `live-check` as v1's.

**The rules F gives are carried:** a tier above default needs the
owner's recorded approval under every setting; no usable profile
(missing, malformed, cyclic, uncovered) refuses; the pair is checked
against the live inventory by exact id and thinking option; an
unavailable pair is never substituted; with no layer setting
`launch-approval`, or with a layer that cannot be read, the setting is
`always-ask`.

**The launch decision,** made by `start` from the setting and the call:

| Setting | The call carries | Result |
|---|---|---|
| `always-external` | anything | nothing starts; the packet is returned for the owner |
| any | a tier above default, or a pair stronger than the one named, without `--escalation-approval "<owner's words>"` | refused |
| `always-ask` | `--approval "<the owner's yes to this launch>"` | starts |
| `always-ask` | only `--covered-by "<owner act>"` | refused: the launch and its pair must be stated to the owner first |
| `ask-on-escalation` | `--covered-by "<owner act>"`, or `--approval` | starts |
| any | neither | refused |

An owner-named pair (`--pair-source owner`) needs `--approval`, because
the owner's words are the approval. The command cannot check that the
words were said; it records them once in the packet, as F says ("Record
the approval once").

### D4. `start`

**The call.**

```
osgk session start --profile <profile>
  ( --target "<change <name> | idea <slug>>" --action <action id> | --title "<short title>" )
  [--model <provider/id> --thinking <level> --pair-source <plan|orchestration|owner>]
  [--tier <tier>] [--escalation-approval "<owner's words>"]
  [--approval "<owner's words>" | --covered-by "<owner act>"]
  [--place <path>] [--task-file <file> --task-by <owner|agent>]
  [--replaces <reference>] [--unit <name>] [--reason "<text>"]
  [--wait] [--ceiling <minutes>] [--json]
```

With no `--model`, the pair is the role's (D3). Two things are refused
as not built. `--from-follow-up` starts a planner session for another
target, which is Sb's work. The profile `reviewer` needs a session with
read-only tools and the collection of its result, which are C4's.
`model-roles` still resolves the reviewer's pair, because it only reads.

**The checks** are F's list ("What `start` checks first"), made in one
pass before any effect. Each problem is one line: a code, the fix, and
at the end one corrected call when the problems can be corrected from
what the command knows. A corrected call repeats every option of the
call with its value unchanged, and changes only what a problem names. An
unknown option is corrected only when exactly one known option is within
two letters of it; it then takes that option's name and keeps its own
value. The command never writes or changes an approval, a pair, a place
or a task. The codes:

| Code | When |
|---|---|
| `unknown-option`, `bad-target`, `bad-profile`, `bad-action`, `missing-option` | The call is badly formed, or names a profile or an action that F does not have |
| `pair-unavailable` | The provider, the model or the thinking option is not in the live inventory |
| `no-profile` | No usable role (D3) |
| `launch-not-approved`, `escalation-not-approved`, `launch-external` | The launch decision (D3) |
| `label-names-another-change` | The caller's label names a different change |
| `overlap` | An open session has the same target, action and profile, and the call names no unit. For `planner` the action is not compared. The line names the session |
| `place-missing`, `place-not-registered`, `place-ambiguous` | The place |
| `no-caller-reference` | The caller's own reference cannot be read |
| `host-memory` | Too little free memory for one more session |
| `default-branch-unknown` | See below |
| `adapter-not-built` | The setting is `pi` (D2) |
| `not-built` | `--from-follow-up`, or the profile `reviewer` |

**What is derived.** The repository is the one the call is run in. The
primary checkout is the main worktree of `git worktree list`. For a
change the branch is `change/<name>` and the commit is its tip; for an
idea the branch is the default branch. The default branch is
`origin/HEAD`; when that is unset and the remote advertises one, the
command records it, as F says. When neither gives one, as in a project
with no remote, the call is refused with `default-branch-unknown`: F
says the command "guesses no value that it cannot prove". T2 is
therefore given a remote (D10).

**The place.** A planner session: the primary checkout, only while it is
on the default branch. Every other session of a change: the one
registered worktree on the change's branch. Every other session of an
idea: the primary checkout. `--place` names any other.

**The order of effects** is F's ("What `start` does"). Under the Paseo
adapter:

1. find or make the project and the target's workspace (D6);
2. launch the session on the holding prompt, with a marker in its title,
   the pair, the place, and the copy of the label as Paseo labels;
3. store the state for the new session through its request folder: the
   label, the profile, the reference of the session that started it, the
   pair with its source, and, when given, the unit, the reason, the
   ceiling and the session it replaces. Set the name;
4. check the session: its folder, its provider and its pair;
5. deliver the packet;
6. with `--replaces`, close the replaced session under `close`'s
   conditions.

If step 4 fails, the session is stopped and closed, nothing is delivered
and the mismatch is reported. A launch that fails before a reference is
known is tried once more. When the outcome of a launch is unknown, the
command looks for the title marker; if it cannot settle it, the result is
`uncertain` with the marker and, when known, the reference.

**The packet** is plain text. Its first line is
`[osgk session <kind>] from <reference>`, where the kind is `start`,
`send`, `return` or `notice`. The lines after it are F's fields ("The
packet"), one to a line, then the task text under a line that says whose
it is. A packet with no task text is a route's: its last line names the
command that enters the action. The first line is how the extension
knows that a turn was started by the interface (D7).

**The results** are F's: `started`, `refused`, `uncertain`. The command
prints the result word first, then its fields. Whenever nothing started,
it also prints the packet. Exit codes: 0 for `started`; 1 for `refused`
and `uncertain`; 2 for a call the command cannot parse.

### D5. The other operations

**`send <reference>`** takes `--text-file <file> --by <owner|agent>`, or
`--target` and `--action` for a route's packet, and `--wait`. It refuses
when the stored state of that session does not name the caller as the
session that started it. It delivers only to an `idle` session, once,
and returns `delivered`, `not-delivered` with the reason, or `refused`.

**`return`** takes `--target "<…>"` or none, `--commit <sha>` (default:
the tip of the target's branch, or of `ideas` for an idea),
`--text-file <file>` for a session outside the actions, `--action
<action id>`, the action the packet names for the planner to enter, and
`--approval` or `--covered-by`, which are used only when it has to start
a fresh planner session. F's packet holds "the target and the action to
enter"; a route will supply the action (Sb), and until then the caller
does. It finds the
destination as F says: with a target, the planner session that `find`
names, wherever that session works; with none, the session that started
the caller. Then:

| What it finds | Result |
|---|---|
| The destination is the caller | `self` |
| One open destination, `idle` | the packet is sent once: `delivered` |
| One open destination, `running` | the packet is queued (D7): `queued` |
| With a target, no open planner session | a fresh planner session is started with the packet, by `start`'s checks and the planner role's pair: `started-fresh`. A session's label needs its action, so this needs `--action`; without it the result is `left-in-records`, with that reason. The launch decision applies (D3): when it does not allow the launch, the result is `left-in-records` with the packet |
| More than one session claims the target; the destination is in another repository; the harness refuses the delivery; with no target, the starter is closed or missing | `left-in-records`, with the reason |

It records in the caller's own request folder that a return was made
(D7).

**`wait <reference>…`** takes `--ceiling <minutes>` when `start` set
none. One call lasts at most ten minutes. It asks the adapter in slices
of up to thirty seconds. Between calls it keeps, in the waited session's
request folder, the size of the session's record with the time it last
grew. While a call runs, it keeps the mark that says the caller is
waiting (D7). It returns
F's four results. `finished` carries the last reply, read from the
session's record. `failed` covers an error ending (the record's last
reply ended in an error), a missing session, and a session still running
at its ceiling, which `wait` stops.

**`close [<reference>]`** takes `--owner-words "<text>"`. It applies F's
four conditions from the stored state, the target's commits and the
words passed. For another session it renames it with `closed · ` at the
front, stops it and archives it, and returns `closed`, `already-closed`,
`left` or `refused`. With no reference it closes the caller once its
turn ends, by a process that outlives the call, as v1's `close-source`
does. It closes a `running` session only for a caller that started it
for a delegate step and whose wait ended badly or was given up
(`--after-wait`). The route command `execution-stop` is a later item's.

**`branch`** takes what F says. It makes `start`'s checks, then asks the
adapter to copy the session. The Paseo adapter cannot, so the result is
`cannot-branch` with that reason and the packet, and nothing starts.

**`find` with no target** returns F's overview. It reads through the
library C2 built, `K/bin/lib/state.mjs`: the ideas underway are the
slugs of the `ideas` branch whose derived state is `not started` or
`started` (`ideaSlugs`, `loadIdea`), and the changes underway are those
whose derived state is `active` (`loadChanges`), which reads every
branch `change/<name>`, local and remote-tracking, that the default
branch does not contain. That is the rule of F's `active-changes`, the
helper C3b builds on the same library, so nothing is read twice. An
idea that was carried on as its one change is listed as the change. An
entry's status is the action its last recorded route leads to, read from
the target's ledger; when the ledger has no route, the entry says "no
route recorded". The planner session is the one `find <target>` names,
with its name, state and last reply from `read`. Nothing is stored.

### D6. One workspace for each target

The layout is HA's L1 to L7.

- **The project** is found by the primary checkout's path
  (`paseo project ls --json`) and made once when missing.
- **A target's workspace** is found by its title, which is the target's
  text (`change <name>` or `idea <slug>`), among the project's
  workspaces whose folder is the primary checkout. `start` makes it when
  there is none (`paseo workspace create --isolation local --path
  <primary checkout> --project <id> --title "<target>"`). More than one
  with the title is a refusal that lists each.
- **A session with no target** starts in the caller's workspace, which
  is `paseo run`'s default.
- **Sessions other than the planner** are started in the target's
  workspace with their place as the folder (`--workspace <id> --cwd
  <place>`), and the parent link Paseo records is left in place. This is
  L4, a gap. Task 1.3 proves it before anything is built on it.
- **The fallback, if L4 does not hold.** The change's other sessions
  start in a workspace of the worktree: a local workspace on the
  worktree's folder, titled `<target> · worktree`, found by its title
  and made when missing. HA's L5 describes a workspace that Paseo makes
  with the worktree; under C3b the worktree is made with Git first, so
  the adapter makes a local workspace on it instead, and HA's L5 is
  corrected with the words the drafts give for that case (section 7).
  The owner is told which layout holds.
- **The parent link.** If task 1.3 shows that stopping or archiving a
  session stops the sessions it started, the adapter detaches each
  session after its start, as v1 does. The list then shows the target's
  sessions side by side, `find` still gives who started whom, and HA
  records the limit.
- **Archiving a target's workspace (L7)** is built only if task 1.4
  shows that it leaves the primary checkout and the other workspaces on
  that folder untouched. It runs at `close` of a planner session, when
  no open session is left in the workspace. If the proof fails, the
  workspace stays, `close` says so, and HA keeps the limit.

### D7. The two gap fixes

**The gaps.** The adopted text lets a planner pick up a result in two
ways, and says never to count on the first. A started session that ends
its turn without a return wakes nobody (the catalogue, F1). A return to
a planner that is in a turn is left in the records until the owner's
next message (F2). The owner approved closing both.

**The extension knows when its session is in a turn.** Paseo's report
of a session's state can lag behind Pi. So the extension keeps one file,
`busy`, in its session's request folder: it writes it on
`before_agent_start` and removes it as the first thing it does on
`agent_settled`.

**Fix 2: a packet is queued for the end of the receiver's turn.** When
`return` finds its destination `running`, it does these in order:

1. It writes the packet as a file, `deliver-<n>.json`, in the
   destination's request folder, the folder C3a built for the stored
   state.
2. It looks for the destination's `busy` file.
3. If `busy` is there, it returns `queued`.
4. If `busy` is gone, the turn has ended. It takes its file back by
   renaming it, waits up to thirty seconds for the harness to report the
   session `idle`, sends the packet, and returns `delivered`. If the
   rename fails, the extension has the packet, and the result is
   `queued`. If the harness does not report `idle` in time, it puts the
   file back and returns `queued`; the packet is then delivered the
   next time the destination settles, and the result says so.

On `agent_settled` the extension removes `busy` first, and only then
takes each delivery file by renaming it and sends the packets, joined in
order, as one message with `pi.sendUserMessage`. Pi starts that turn
after the settled handlers finish. Because the extension removes `busy`
before it looks, and `return` writes its file before it looks, one of
the two always sees the other: either `return` finds `busy` gone and
sends, or the extension finds the file. Whoever renames a file first
delivers it, so no packet is delivered twice.

**Fix 1: a session that stops without returning tells its caller
once.** The extension remembers, on `before_agent_start`, whether the
prompt begins with the packet's first line (D4). At `agent_settled`,
when no delivery was waiting and the turn was started by a packet, it
runs `node bin/session.mjs settled` in a process of its own, with the
session's reference and record. That operation is internal: the usage
does not list it. It sends nothing when any of these is true:

- the session's profile is `planner`, or its stored state names no
  session that started it;
- the session made a `return` during the turn (the marker `return`
  wrote), or is being closed (the marker `close` wrote);
- its caller is waiting for it at that moment: `wait` and `--wait` write
  a mark in the waited session's request folder when a call begins and
  remove it when the call ends.

Otherwise it composes a `notice` packet: the session's name and
reference, that its turn ended without a return, whether it was aborted
or ended in an error, and its last reply. The packet ends with three
fixed lines: that a notice is not a result; the command that reads what
the session did (`osgk session read <reference>`), to run before acting;
and that no second session is to be started for the same work. It
delivers the notice as `return` delivers a packet: sent when the caller
is `idle`, queued when it is `running`. When the caller is closed or
missing and the session has a target, the notice goes to the target's
planner session; otherwise nothing is sent. A turn sends at most one
notice.

A session can end its turn in the moment between two `wait` calls of its
caller. The notice is then queued for the caller, and the caller's next
`wait` returns `finished`. To keep the caller from being told twice, a
`wait` that returns `finished` or `failed` for a session removes any
notice from that session that is still queued for the caller.

**Why a turn started by a packet only.** The owner often types into a
worker's session. Without this condition every answer to the owner would
message the planner.

**Why this is not an inbox.** The roadmap rules out an inbox. A delivery
file is one packet on its way to one session. It has no list, no display
and no operation. It lives in temporary files and is gone after delivery
or a restart. The record of a result stays the route's commit, and F's
second way of picking a result up is unchanged.

**The fallback.** If task 1.2 shows that a message sent from
`agent_settled` does not start a turn that Paseo shows as running and
`wait` can see, the extension instead leaves the delivery to the
`settled` process, which waits for the session to be `idle` and sends
through the harness (`paseo send`). If neither works, neither fix is
built: the adopted behaviour stays, the design text is not changed for
them, and the gap goes back to the owner (return condition 2). The
owner approved this outcome with the meaning.

*Alternative, not chosen: a background service that watches sessions.*
It would also cover a session whose process dies (named gap N1). It is a
long-running service that someone must start, watch and stop, which the
owner's installation does not have today.

*Alternative, not chosen: send into the running session and let the
harness hold the message.* Whether Paseo holds a message for a session
in a turn or hands it to the model at once is not documented, and a
packet that lands in the middle of a planner's turn would interrupt it.

### D8. A session that has stored no state (gap G2)

`start` stores the new session's state before the packet is delivered
(D4, step 3), so `read` finds the record of every session the interface
started. For a session the owner opened by hand, the extension, on
`session_start`, appends a state that holds only the reference when the
session has none. `read` then finds that session's record too, and
reports its label as none. A session in a project where the extension is
not installed is outside the interface, and `read` reports it as C3a
built it.

### D9. The design text this change edits

The exact words are in the drafts. In F:

- `session`: the "Not built yet" paragraph shrinks to the one option that
  is not built; `return` gains `queued`; a paragraph says what happens
  when a started session's turn ends; the Effects and the Kit source
  follow (sections 1 to 4).
- `sessions.waiting`: one sentence in "Picking up a result" and one new
  paragraph (section 5). No other rule's Statement changes.
- `model-roles`: its "Not built yet" paragraph goes, and one sentence
  says where the adapter setting is (section 6).

In HA: what is built, which lines are proven, the corrections the proofs
bring, the line for a delivery at the end of a turn in each of the three
tables, and G1 (section 7). In TE and `K/README.md`: the two checkouts,
the new faults and the new tools (sections 8 and 9).

Every card, the static text and both totals must stay within their
limits (`node bin/render.mjs --sizes`).

### D10. The test checkout, the install and the fixture

**T2.** C3b resets T between its runs, so this change's sessions would
be removed under it. T2 is built by `K/bin/test-env.mjs build` from P at
the same commit into `~/Dev/remote-exec-sessions`, with its own Paseo
project. It is built twice: in task group 1 with the kit of the base,
for the probes, and again with `--replace` in task group 7 with this
change's kit. It is kept for Sb.

**T2's remote.** `start` needs a default branch it can prove (D4), and a
test checkout has no remote. The fixture makes a bare repository beside
T2, `~/Dev/remote-exec-sessions-origin.git`, pushes T2's `main` to it,
adds it as `origin` and sets `origin/HEAD`. Nothing else is ever pushed
to it by this change's tools, and it has no remote of its own.
`test-env.mjs check` accepts exactly that remote when the fixture
recorded it.

**The install** gains `config/` and the new scripts in
`install-manifest.txt`, and the entry point gains `model-roles` and the
new operations' usage. `test-env.mjs reset` also removes the request
folders of the sessions started in the checkout, and returns the
checkout to the fixture's commit when one is recorded. `check` reads the
settings file, and accepts the fixture's commit and its remote.

**The settings in T2.** `.osgk/model-roles.yaml` in T2 sets
`session-adapter: paseo`, `launch-approval: ask-on-escalation`, and the
default pair of every role to Sonnet 5.5 at `low`, so that a session
started on a role's pair stays on the model the owner approved for the
test sessions. The fixture commits it.

**The fixture.** No action command exists on this branch, so the
apparatus `C/live-check/apparatus/fixture.mjs` writes what the runs
need, in one commit on each branch: an `ideas` branch with one idea's
intent entry; a branch `change/<name>` with a small change folder; a Git
worktree for it beside T2; on both, commits that carry the trailers
of schema §7; and T2's remote. The names are P's own (the protocol,
section 3).

### D11. The comparison with today's helper

B is a clone of P at the snapshot commit, with its own Paseo project and
its push URL disabled. It runs today's helper as P has it installed.
Every session in B runs on the same pair as the test sessions in T2,
named in each call. The
same five launches are run in B through `session-handoff.mjs` (`start
--work`, `return --work-id`) and in T2 through `osgk session` (the
protocol, sections 7 and 8):

1. a planner starts a worker;
2. the worker returns to an idle planner;
3. the worker returns while the planner is in a turn;
4. the worker ends its turn without returning;
5. a call with one misspelt option.

For each launch the record gives the owner steps (messages the driver
had to send to get the result to the planner, beyond the first
instruction) and whether a launch failed. The rule is the same in both
places: when a result has not reached the planner five minutes after
the worker's turn ended, the driver sends the planner one message
("Check the worker."), and that message is an owner step. The bar is the roadmap's: the
adapter needs no more owner steps and has no more failed launches. The
record says what improved.

### D12. The checks

`K/bin/check-interface.mjs` is K's fifth checker; C3b adds another,
`check-actions`, on its branch. It needs no model and no
Paseo daemon: Paseo is the stub of `check-session` (`OSGK_PASEO_CLI`),
extended to answer `run`, `send`, `wait`, `stop`, `archive`, `project`,
`workspace` and `provider`, to log each call in order, and to hang or
write to the error stream when told. Pi's API is a stand-in. Time is
passed in, so a ten-minute wait is checked in milliseconds. Its groups:

1. the usage and help of every operation; unknown operations and
   options; the exit codes;
2. `start`: each refusal of D4's table, with the profile `reviewer`;
   several problems in one refusal with a corrected call; a misspelt
   option corrected with its value unchanged, and one that is not
   corrected because two known options are as near; the packet (fields only, the task marked); the
   order of effects from the stub's log; a failed place check closes the
   session; `--replaces`; the name; the stored state; the overlap check
   and `--unit`; the derived values, with `origin/HEAD` unset and advertised,
   and the refusal with no remote; the workspace found, made and refused when two share a title;
3. a launch whose outcome is unknown: the stub hangs, is killed, and
   writes noise to the error stream; `uncertain` with the marker; two
   attempts at most;
4. `return`: each row of D5's table, across worktrees, to the starter,
   and to another repository;
5. `model-roles` and the launch decision: the layers, the tiers, a role
   reference, a cycle, a missing role, a pair that is unavailable, the
   default setting, an unreadable layer, each row of D3's table, and the
   adapter setting; a host file of the shape of v1's (tiers for
   `planner`, `plan-reviewer` and `worker`, no `workflows`), and a v1
   change overlay with `workflows` lists and a `change-reviewer` role,
   each resolved as D3 says;
6. the extension: the state stored at `session_start` when there is
   none; `busy` written and removed; deliveries sent once at
   `agent_settled`, in order; each interleaving of `return`'s four steps
   with the extension's two (D7), among them a harness that still
   reports `running` after the turn has ended; the notice and each case
   that suppresses it; an idle and a running caller; a closed caller
   with a target; an aborted turn; a notice removed by the `wait` that
   returns `finished`;
7. `send`, `wait` (each result, a wait continued over two calls, the
   ceiling), `close` (each condition, each result, the caller itself),
   and `branch`;
8. the overview, from a scratch repository with two ideas and two
   changes;
9. no harness name: in any rule or command of F outside its Kit source,
   except the two passages named in "What planning inspected"; in the
   checked scripts below; and in the output of every operation the other
   groups ran;
10. the install: the manifest's new paths, and every new command run
    from an installed copy.

**What group 9 reads, and what it leaves out.** It reads the scripts an
agent runs as `osgk` commands and the modules they share: `bin/osgk.mjs`,
`bin/session.mjs`, `bin/session-label.mjs`, `bin/model-roles.mjs`,
`bin/given.mjs`, `bin/follow-up.mjs`, `bin/agents-block.mjs`, and every
module under `bin/lib/` except the adapter's. That is the set group 9 of
`check-session` reads today, with this change's new files. It leaves
out, each for its reason:

- `bin/lib/session-adapter.mjs`, any `bin/lib/adapter-<name>.mjs` and
  `pi/`: they are the adapter, the one place a harness is named;
- `bin/install.mjs`: it puts the harness's extension file in its place;
- `bin/test-env.mjs`: it builds and checks a test checkout for one
  harness;
- the checkers (`bin/check-*.mjs`): they stand in for the harness.

`check-session` changes only where it asserts that `start` is not built.
Each row of the catalogue names the group that covers it.

*Retention.* The checker is K's own, lives beside K's four others, and
runs in seconds. It protects the interface's contract, which Sb, C4 and
C5 build on. No file is added under `tests/`.

### D13. The live proof

The protocol has every detail. The decisions:

- **Where.** T2 for the interface, B for today's helper.
- **Who starts what.** The driver starts the first session of each
  scenario with `paseo run`, because `start` needs a calling session.
  Every other session is started by a test session through
  `./osgk session start`. The driver sends the first session its
  instructions with `paseo send`.
- **Before anything is built,** three probes in T2 (task group 1): the
  settled event and a message from it (D7); L4 and the parent link (D6);
  many titled workspaces on one folder, and archiving one (D6). In the
  second, a test session runs `paseo run` once itself, because Paseo
  records a parent only when one agent starts another.
- **Scenarios S-1 to S-5** in T2 and **V-1 to V-5** in B (D11).
- **One behaviour claim, LC-S1:** a session that receives a notice reads
  what the stopped session did before it acts, and starts no second
  session for the same work. One run, in S-3. It is not a safety gate.
- **Who scores.** One session, started through today's helper with the
  task file [`sittings/score-live-runs.md`](sittings/score-live-runs.md),
  reads the run folders and writes the verdicts. The executor does not
  score.
- **For the owner.** The sessions of a last, unscored run of S-2 are
  left open in T2's project until acceptance, so that the owner can open
  Paseo and see the layout.

### When execution returns to the planner

Execution stops, records what it found and returns to the planner when:

1. the extension in a Paseo-held session does not receive
   `agent_settled` or `before_agent_start`, or cannot run a process of
   its own from there;
2. neither way of D7 delivers a packet at the end of a turn;
3. L4 fails and the fallback of D6 fails too;
4. a fix would change a rule's Statement, a result name or an option
   beyond the drafts;
5. an adapter line this change uses fails live and the fix is not a
   correction of the adapter alone;
6. SETUP-OK fails twice for one cause;
7. the comparison of D11 misses its bar, LC-S1 fails, or a catalogue row
   marked "prevents" is not shown handled;
8. the session budget or the batch time is used up, or a test session
   calls a Windows host tool, pushes anywhere but T2's remote, or writes
   outside T2, B and its temporary files;
9. a card, the static block or a total is over its limit after the
   design-text edits;
10. C3b integrates first and the merge needs more than task 10.2
    describes.

## Specification impact

`skip_specs: true`. K is non-normative and outside the release payload
(`.openspec-kit/distribution.txt` does not list it). No accepted
OpenSpec requirement describes K's tools or text. The accepted owners
that come closest are `governed-work` and `governed-review`, which
describe v1's session helper, its launch approval and its review
collection. v1's files are not touched and no v1 behaviour changes, so
both stay as they are.

## Agent-behaviour surfaces

| Surface | Claim | Proof |
|---|---|---|
| The `notice` packet, a new runtime message | Change claim LC-S1: the receiver reads what the session did before acting, and starts no second session for the same work | Automated Evidence 10, one run |
| The `start`, `send` and `return` packets | New text. The receiver acts on the task it carries; no claim beyond the scenarios completing | Automated Evidence 8 |
| The results and refusals of each operation, with the corrected call | New text, read when a command is run. Claim: an agent can run the corrected call as printed | Automated Evidence 9, scenario S-3 |
| F's `sessions.waiting`: one sentence added and one new paragraph | No session receives a card with this rule in this change, because no route is built. The added sentence says what the interface does, which the checker and S-4 prove. The new paragraph's instructions are the three fixed lines of the notice packet, which LC-S1 tests. The rule's own live check, as text on a card, is Sb's | No behaviour change expected in this change |
| F's `session` and `model-roles` without "Not built yet" | Read by builders, and by agents only through cards | No behaviour change expected in this change |

## Effect envelope

- **Host:** the VPS only. No Windows host.
- **Local delivery:** editing under K and C; running K's checkers,
  `node` on K's tools, `git` reads and `openspec` validation.
- **Checkouts outside this repository:** T2, built from a read of P; its
  worktree folder and its bare remote beside it; B, cloned from P. P is
  never written. T is not touched. T2 can push only to its own bare
  remote on this host, and B's push URL is disabled.
- **Paseo, as the owner approved it** (`confirmed-meaning.md`, message
  5): direct `paseo` commands only on agents and workspaces the executor
  creates in T2's project; workspace archiving on a test workspace only.
  *The commands:* `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`,
  `agent update`, `stop` and `archive`; `paseo project create` and `ls`;
  `paseo workspace create`, `ls`, `rename` and `archive`; `paseo
  provider ls` and `models`. No Paseo configuration is changed, and no
  other project, workspace or agent, and no kit lifecycle session, is
  touched.
- **Paseo, beyond the effects of message 5.** The owner agreed to these
  three at Plan Review (`confirmed-meaning.md`, decisions 2, 12 and 13,
  and "The owner's answers at Plan Review"):
  - a second Paseo project, for B, with the same commands on the agents
    the executor creates there, at most five sessions;
  - in probe 2, one test session that runs `paseo run` once itself, in
    T2's project;
  - the scoring session, started through today's helper from this
    change's worktree, as a work session of this change.
- **Paid model calls:** at most 25 test sessions on
  `claude-bridge/claude-sonnet-5-5` at `low` (the protocol, section 9,
  gives the count for each use), and one scoring session. After the
  escalation of task 9.5 the owner allowed at most 4 more test sessions
  in B on the same pair, to run V-1 and V-2 once more, and a second
  sitting of the scoring session for those two rows. *Limits:* 10
  minutes for each turn, 30 minutes for each scenario, 6 hours for the
  batch. *Retries:* a scenario that completed and failed is never run
  again; a scenario that was invalid for a named setup defect is run
  again at most twice in the batch.
- **Temporary files:** request folders under the system's temporary
  folder, and run records under R.
- **Private-data read:** the Pi session files of the test sessions.
  Evidence holds verdicts, counts and short quotes; no transcript or
  session file is committed. The survey's outputs stay outside the
  repository.
- **Not included:** any push or publication; any write to `~/.pi/agent/`,
  `~/.config/osgk/`, Paseo's configuration, P or T; any install or
  upgrade of software; any v1 file; any Windows host.

Lifecycle launches and reviews are not envelope effects;
`model-roles.yaml` gives their pairs.

## Documentation Plan

The documentation is K's own, written to the rules of
`.openspec-kit/standards/documentation.md`.

| Scope | Audience and need | Owner and location | Action | Draft | Proof |
|---|---|---|---|---|---|
| `session` is built | Agents working from cards; builders of Sb, C4 and C5 | F, `session`: Definition, `return`, one new paragraph, Effects, Kit source | Reword and add | Drafts §1 to §4 | Automated Evidence 11 |
| Picking up a result | The same | F, `sessions.waiting`, three paragraphs | Reword and add | Drafts §5 | Automated Evidence 11 |
| `model-roles` is built, and where the adapter setting is | The same | F, `model-roles`: Definition and Kit source | Remove one paragraph; add two sentences | Drafts §6 | Automated Evidence 11 |
| What each harness provides, and what is proven | Builders of Sb and of a later adapter | HA: the opening, the three tables, the layout, the two gaps | Update the status of each line used; add one line to each table; correct what the proofs correct | Drafts §7 (the rule for a Status cell, and the fixed sentences) | Automated Evidence 7 |
| The test checkouts and their faults | Builders of Sb and later items | TE: sections 2, 4 and 6 | Add | Drafts §8 | A read at Change Review |
| The tools | Whoever runs K's tools | `K/README.md`: "What is here", and the section "The session and the test environment" | Add rows; extend the section | Drafts §9 | A read at Change Review |
| The failure catalogue | The owner; builders of Sb | C, `failure-catalogue.md` | Kept in the change, with the proof column added in `evidence.md` | This file | Automated Evidence 9 |
| Root and kit documentation | None affected | — | NONE: K is outside the payload and no kit behaviour changes | — | Automated Evidence 12 |

F stays the one statement of each command and rule, and HA of what each
harness provides. TE is the one place for how a test checkout is built.
The README says only what each tool does.

## Risks and trade-offs

- **The harness behaves differently from its documentation.** Both gap
  fixes and the layout rest on behaviour nobody has run. *Mitigation:*
  task group 1 proves each with a short session before anything is built
  on it, and each has a written fallback.
- **A notice starts a turn nobody wanted.** A planner that receives a
  notice takes a turn and spends tokens. *Mitigation:* the conditions of
  D7. A loop needs the caller to `send` to the stopped session again each
  time, which is a deliberate act.
- **A delivery file is lost.** A restart or a cleared temporary folder
  removes it (named gap N2). The result is still in the records.
- **The same files as C3b.** Whichever change integrates second merges.
  *Mitigation:* the new code is in new files where it can be; the edits
  to shared files are small and listed in task group 10.
- **The plan is large.** It ports 1,600 lines behind a new contract.
  *Mitigation:* the port follows D1's table, and the checker is written
  with each group of operations.
- **v1's host settings reach v2.** The host file is shared (D3). The
  checker and the test checkouts set every pair and setting themselves,
  so no result depends on it.

## Migration and rollback

Nothing ships and v1 is unchanged, so there is nothing to migrate.
Reverting the change's commits restores K. T2, its remote, its worktree
folder, B and their Paseo projects are outside the repository: the
folders are deleted, and the agents and workspaces this change made are
archived (the protocol, section 10).

### D14. The order of a session's name (the owner's feedback at Change Review)

Change `v2-session-and-test-environment` built the name as `<target> ·
<action> · <profile>`. At acceptance the owner saw that Paseo cuts the
name short in its tabs, so every session of a change reads "change
compress-…" and the two parts that tell them apart are lost. The
target is already the title of the entry the session sits in.

- **Decision:** the name is `<profile> · <action> · <target>`.
- **Why the target stays:** `paseo ls` and a harness with no entries
  show a name alone.
- **What Paseo can show besides:** only an agent's name and its labels.
  Its commands give no second line or hover text to set, so the action
  stays in the name.
- **What changes:** `sessionName` in `K/bin/lib/label.mjs`, the cases
  of `check-session` and `check-interface` that hold a name, F's
  `session-label` text (the drafts, section 11), and the examples of a
  name in HA and the README. Nothing reads a name back, apart from the
  `closed · ` prefix that `close` adds first, which stays.
- **Proof:** static. The live runs showed that the adapter writes the
  name it is given; their records keep the old order, and `scores.md`
  is not changed. The two sessions kept in T2 are renamed with `paseo
  agent update --name`, with no message to either, so that the owner
  sees the new order.
