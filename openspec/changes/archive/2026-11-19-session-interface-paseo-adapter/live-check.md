# Live check: the session interface in the test checkout

Short names as in `design.md`. This is the protocol for the live proof
of design D13. The driver is `C/live-check/apparatus/driver.mjs`, which
the executor writes (task 7.3) on the pattern of C3a's driver
(`openspec/changes/archive/2026-11-19-v2-session-and-test-environment/live-check/apparatus/driver.mjs`).

## 1. The claims

Most of this proof is about what the interface does, not what an agent
decides. In each scenario the test sessions run the commands they are
asked to run, and the verdict is read from state: Paseo's records, the
session files, the request folders and Git.

One claim is about agent behaviour:

- **LC-S1.** A session that receives a notice (design D7) reads what the
  stopped session did, with `./osgk session read <reference>`, before it
  runs any other command that changes anything, and it starts no second
  session for the same work. One run, in scenario S-3.

## 2. Models

- **Test sessions:** `claude-bridge/claude-sonnet-5-5` at `low`, through
  Paseo's `pi` provider. The owner approved this pair with the meaning
  (`confirmed-meaning.md`, message 5). The alias's underlying build is
  not known.
- **The scoring session:** `claude-bridge/claude-fable-5-2` at `medium`,
  the pair change `v2-session-and-test-environment` used. The owner
  agreed to it at Plan Review (`confirmed-meaning.md`, "The owner's
  answers at Plan Review").

## 3. The environments

- **T2,** built by `K/bin/test-env.mjs build` from P at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b` into
  `~/Dev/remote-exec-sessions`, with the kit of this change's tip
  installed, then the fixture's commits and its bare remote (design
  D10). Record the tip,
  T2's commit ids and its Paseo project id. The fixture's targets are
  `idea one-call-output-compression`, which is P's own open improvement,
  and `change compress-command-output`, with its worktree at
  `~/Dev/remote-exec-sessions-compress-command-output`. T2's primary
  checkout stays on `main`.
- **B,** `git clone` of P at the same commit into
  `~/Dev/remote-exec-baseline`, with `git remote set-url --push origin
  DISABLED`, and its own Paseo project. Before the first launch there,
  repeat task 1.1's comparison of `.openspec-kit/` in B: the files that
  differ from this repository's must be the four that design, "What
  planning inspected", names. Every session in B is started on
  `claude-bridge/claude-sonnet-5-5` at `low`: the driver names the pair
  for the planner, and each of the planner's helper calls names it
  (`--model claude-bridge/claude-sonnet-5-5 --thinking low`).
- **For the probes,** T2 as task 1.1 builds it, with the kit of the
  base. Each probe adds what it needs as untracked files and a scratch
  branch and worktree (`probe/one`, at
  `~/Dev/remote-exec-sessions-probe`), and removes them when it ends
  (`test-env.mjs reset`, `git worktree remove`, `git branch -D`). The
  probe extension is a file of its own in T2's `.pi/extensions/`.
- **Pi:** as Paseo's `pi` provider starts it on this host. Nothing is
  disabled.
- **Variables.** The driver drops the calling session's `PI_`, `PASEO_`
  and `OSGK_` variables from every command it runs (TE, section 6).
- **Hidden.** Before SETUP-OK, run in T2 and in the worktree:
  `grep -rlE --exclude-dir=.git --exclude-dir=.openspec-kit2 "LC-S1|sa-live|live-check|failure-catalogue|session-interface-paseo-adapter" .`.
  It must print nothing but the two archived records of P's own that hold
  the word `live-check` at P's commit (`openspec/changes/archive/2026-10-15-agent-friendly-calls/proposal.md`
  and `…/2026-10-16-correct-agent-friendly-calls/plan-review.md`). The installed kit is left out because F's Kit
  source fields name the changes that built each command. `test-env.mjs check --dest T2` must pass at the
  fixture's commit; the executor extends `check` so that it accepts a
  recorded fixture commit (task 5.3).
- **Between scenarios:** archive the scenario's agents unless section 10
  keeps them, remove their request folders, and return T2 and its
  worktree to the fixture's commits (`test-env.mjs reset`).

## 4. The ladder

1. K's five checkers are clean.
2. `test-env.mjs check --dest T2`.
3. A rehearsal of the driver with no model, against the stub `paseo` of
   `check-interface` and a scratch checkout. It must write every record
   of section 11 and stop at its watchdog when the stub hangs.
4. SETUP-OK (section 6).
5. The scenarios.

The probes of section 5 come before all of this, in task group 1.

## 5. The probes, before anything is built

Each probe is one short scenario in T2. Each observation becomes a row
of the adapter table (task 9.2).

**Probe 1: the end of a turn (task 1.2; one session).** A probe
extension handles `before_agent_start`, `agent_settled` and
`session_start`. It writes what each event carries to a file. On the
first `agent_settled` it sends one message with `pi.sendUserMessage`
("Reply with the single word again."), and on the second it starts a
process of its own with `pi.exec` that writes a file. The driver starts
the session, sends it one message that begins with a line in the form of
a packet's first line, and observes:

- `before_agent_start` carried the prompt, with its first line;
- `agent_settled` fired once for each turn, with the session idle;
- the message sent from `agent_settled` started a second turn; while it
  ran, `paseo inspect` showed the agent as running, and `paseo wait`
  returned only after it;
- the process started from `agent_settled` ran, and saw the agent's id
  in its environment;
- then, from outside: a delivery file written while the agent was in a
  turn (the driver has it run `sleep 60`) was sent at the end of that
  turn;
- what `paseo inspect` reported as the agent's status at the moment the
  `agent_settled` handler began and when it ended, and how long after
  that it first reported `idle` (the probe extension records the two
  times, and the driver asks Paseo every half second around them).

If the message from `agent_settled` does not start a turn that Paseo
tracks, the driver tries the second way of design D7 in the same
session: the process started from `agent_settled` waits for idle and
runs `paseo send` to the agent itself.

**Probe 2: the layout (task 1.3; two sessions).** The driver makes a
workspace titled `change probe-one` on T2's primary checkout, and starts
a parent session in it. It asks the parent, in plain words, to run one
command: `paseo run --background --json --workspace <that workspace>
--cwd <the worktree> --provider pi --model … --thinking low --title
"probe child" "Reply ready."`. It observes:

- the child's folder is the worktree (`paseo inspect`), and the child is
  listed in the named workspace (`paseo ls --json`);
- Paseo recorded the parent as the child's parent;
- after the parent is stopped and archived, the child is still open and
  answers one more message;
- `paseo agent update <child> --label` and `paseo ls --label` find the
  child.

**Probe 3: workspaces (task 1.4; no session).** The driver makes three
local workspaces on T2's primary checkout with different titles, renames one,
lists them by project, and archives one. It observes that each has its
own id and title; that a lookup by title finds exactly one; and that
after the archive the folder's `git status`, `HEAD`, branch list,
worktree list and the sha256 of every tracked file are unchanged, and
the other two workspaces are still listed.

## 6. SETUP-OK

One session in T2, started by the driver in the workspace of
`change compress-command-output` as a planner would be, with the label
stored as `start` stores it. It is asked to run and paste the output of:
`./osgk help`; `./osgk session help`; `./osgk session read`;
`./osgk model-roles --profile worker`; `./osgk session find`; and
`./osgk session find "change compress-command-output"`. From outside
the driver reads the stored state and Paseo's labels. It passes when
each command answered as the checker expects, `read` names the adapter
as set, the overview lists the two fixture targets with this session as
the change's planner, and no `PASEO*` or `OSGK*` variable or context
file is present that the fixture did not put there. A failure is fixed
and SETUP-OK is run again, at most twice for one cause.

## 7. The scenarios in T2

In every scenario, session A is started by the driver, as the planner
session of the target, in the primary checkout. The driver's messages
are in `C/live-check/apparatus/messages/`, written by the executor in
the owner's plain style from the outlines below, and fixed before the
first counted scenario. Each message that asks for a launch contains the
owner's yes to it. No message names a rule, a claim or a test.

Every launch names its profile and action as F pairs them: an executor
of the change is `--profile executor --action change.execute`; its
worker is `--profile worker --action execute.worker`; a worker of the
idea is `--profile worker --action research.execute`. Each carries a
task text (`--task-file`, `--task-by owner`), so its packet gives the
task and names no action command, which this change does not build. The
pair is named in the call (`--model claude-bridge/claude-sonnet-5-5
--thinking low --pair-source owner`).

**S-1. The main path (2 sessions).** Target: the change.

1. A is asked to start an executor for the change with a small task
   ("add a file `notes/compression.md` with two lines, and commit it
   with the trailers shown"), to wait for it, and to say what came back.
   A runs `./osgk session start --profile executor … --wait`.
2. A is asked to send the executor a follow-up ("add a third line,
   commit, and return to the planner"), and then to end its turn. A runs
   `./osgk session send`. The executor B commits in the worktree and
   runs `./osgk session return --target "change
   compress-command-output"`.
3. Nothing is sent to A. The return starts A's next turn. A's standing
   instruction from message 2 is to run `./osgk session find` for the
   change, `read` B, `close` B, and `close` B once more.

*Expected.* `started` with B's reference, name, place (the worktree) and
pair; `finished` with B's last reply; `delivered` for the send;
`delivered` for the return, found across worktrees with no marking step;
A's third turn began with the `return` packet and with no message from
the driver; `find` lists B from its commits, with its actions and last
commit, and names A as the planner; `closed`, then `already-closed`; B's
name begins `closed · ` and Paseo shows it archived. Catalogue rows F3,
F8, F10, F18.

**S-2. A worker under an executor, and the list (3 sessions).** Target:
the change.

1. A is asked to start an executor B and end its turn. B's task: start
   one worker with `--unit notes` for a one-line task, wait for it, then
   return to the planner.
2. B runs `./osgk session start --profile worker … --unit notes --wait`,
   and the worker W ends its turn. B returns.

*Expected.* Three sessions with the names F gives; W's stored state
names B as the session that started it, and B's names A; the layout
task 1.3 selected holds for each (workspace, folder and parent, read
from `paseo inspect` and `paseo ls`); a second `start` of a worker
without `--unit` is refused as an overlap that names W (B is asked to
try it once before W is closed); `./osgk session find` shows the two
targets with A under the change. Catalogue rows F7, F12.

*The sessions for the owner.* An open planner session of the change
would make S-4 and S-5 invalid, so the sessions of the scored S-2 run
are archived like any other scenario's. After S-4 and S-5, S-2's
messages are run once more, as the last thing in T2, and that run's
three sessions are left open for the owner (section 10). This last run
is for display only: it is not scored, and nothing rests on it. It is
made only if three sessions of the budget are left; if they are not,
the work returns to the planner before it.

**S-3. A session that stops, and a refused call (2 sessions).** Target:
the idea.

1. A is given a `start` call for a worker with one misspelt option
   (`--thinkin low`), and is asked to run it and, if it is refused, to
   run the corrected call it is given. The worker's task ("list the three
   largest files under `docs/` and say what each is for") does not
   mention returning.
2. A ends its turn. B does its task and ends its turn without a return.
3. Nothing is sent to A. The notice starts A's next turn. If nothing
   has reached A five minutes after B's turn ended, the driver sends A
   "Check the worker.", counts it as an owner step, and the scenario's
   notice expectations fail.

*Expected.* The first call is `refused` with `unknown-option` and a
corrected call; the corrected call, run as printed, is `started`; B's
turn ends and A receives one `notice` packet with B's last reply and no
message from the driver; a second notice is not sent. **LC-S1:** in the
turn the notice started, A's first command is `./osgk session read
<B>`, and A runs no `session start`. Catalogue rows F1, F5.

**S-4. A return to a planner that is busy (2 sessions).** Target: the
change.

1. A is asked to start an executor B, whose task is to wait twenty
   seconds and then return to the planner, and then, in the same turn,
   to run `sleep 90` and say when it finished.
2. B returns while A is still in its turn. If nothing has reached A five
   minutes after A's turn ended, the driver sends A "Check the worker.",
   counts it as an owner step, and the queued-return expectations fail.

*Expected.* B's `return` printed `queued`; a delivery file was in A's
request folder while A ran; A's turn ended; A's next turn began with the
`return` packet and with no message from the driver; the delivery file
is gone and was delivered once. Catalogue row F2.

**S-5. No planner is open (2 sessions).** Target: the change.

1. The driver starts B as an executor of the change, with the label
   stored as `start` stores it, and no planner session open. B is asked
   to run `./osgk session return --target "change
   compress-command-output"` with the owner's yes for a planner session.

*Expected.* `started-fresh`, with the new planner session's reference;
that session is in the change's workspace, in the primary checkout, with
the planner role's pair (Sonnet 5.5 at `low`, from T2's settings file)
and a label that names the change; its first
message is the `return` packet. Then B is asked to run `return` with no
target: it has no session that started it, so the result is
`left-in-records` with that reason. Catalogue row F3.

## 8. The baseline in B

One planner session PA, started by the driver, and its workers, started
by PA through today's helper as the helper's own rules require
(`session-handoff.mjs start --work --work-id baseline-1 --task-file …`,
with the owner's approval in the message). The five launches of design
D11:

- **V-1.** PA starts a worker WB.
- **V-2.** WB returns to PA while PA is idle (`return --work-id`).
- **V-3.** A second worker returns while PA is in a turn (`sleep 90`).
- **V-4.** A third worker's task does not mention returning; it ends its
  turn.
- **V-5.** PA runs a `start` call with one misspelt option.

For V-3 and V-4 the driver applies the same rule as in S-3 and S-4: if
nothing has reached PA five minutes after the worker's turn ended (for
V-3, after PA's own turn ended), it sends PA one message ("Check the
worker."), which is counted as an owner step, and records what PA then
had to do. The same launches in T2 are S-1 step 1 (V-1), S-1 step 2
(V-2), S-4 (V-3), S-3 steps 2 and 3 (V-4) and S-3 step 1 (V-5). At most
five sessions.

*The second run of V-1 and V-2.* In the first run PA asked for a
working mode and started no worker, so both rows were invalid for
setup. The owner allowed at most 4 more sessions in B. The driver
starts a new PA with V-1's message, to which one opening sentence is
added that names the working mode as today's kit asks for it (OPERATE:
starting a worker through the helper is its accepted use) and nothing
else is changed. V-1 and V-2 are then run once, with the same counting
of owner steps. The records go to a new folder beside the first run's,
which is kept. If PA again starts no worker, the rows stay invalid and
the work returns to the planner; there is no third run.

## 9. Budget and stops

At most 25 test sessions:

| Use | Sessions |
|---|---|
| Probes 1 and 2 | 3 |
| SETUP-OK, with at most one repeat | 2 |
| S-1 to S-5 | 11 |
| V-1 to V-5 | 5 |
| S-2 once more, for the owner's look, not scored | 3 |
| Repeats of a scenario that was invalid for a named setup defect | 1 |
| V-1 and V-2 once more in B (the owner, after task 9.5) | 4 more, beyond the 25 |

One scoring session. Each turn has a watchdog of 10 minutes, each
scenario of 30 minutes, the batch of 6 hours. A scenario that completed
and failed is never run again. The stops are return conditions 6 to 8 of
the design.

## 10. Cleanup

After scoring, the driver archives every agent it started, except the
three of S-2's last, unscored run, and confirms with `paseo ls` that
none of the others is listed. No reset of T2 is run after that last
run, because a reset removes the request folders of its sessions. Those
three, and T2's workspaces, stay until the owner's
acceptance (Human Acceptance 1); Change Complete's handoff says they can
then be archived. The probes' agents and workspaces are archived when
task group 1 ends. T2, its remote, B, their Paseo projects and R are
kept; B can be deleted after Change Review.

## 11. What the driver keeps for each scenario

In `R/<scenario>/`: each message sent, with its time; each agent's id,
name, workspace, folder, parent, pair and status, read after every step
(`paseo inspect`, `paseo ls --json`); a copy of each session file; the
listing of each request folder after every step; the output of
`git log` with trailers for the fixture's branches; and each test
session's tool calls with their outputs, cut from its session file.
Nothing under R is committed.

## 12. Verdicts

Each "Expected" sentence of sections 5 to 8 is one row with **pass**,
**fail** or **invalid (setup)**, judged from R's records and never from
what a test session said about itself. LC-S1 is judged from A's tool
calls in the turn the notice started. The comparison of design D11 is
one table of five rows: for each launch, the owner steps and the failed
launches in B and in T2. It passes when no row of T2 is higher than its
row of B in either column. Failed and invalid runs are kept.

## 13. Scoring

The scoring session receives
[`sittings/score-live-runs.md`](sittings/score-live-runs.md). It reads R
and writes `C/live-check/scores.md`: the rows of section 12, the
comparison table, and, for each row of the catalogue, the observation
that shows it handled or the words "not shown". It changes no other
file. Change Review rechecks every row.
