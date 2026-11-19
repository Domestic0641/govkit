# Live check: the four planning actions in the test environment

The protocol for the live runs of this change. Short names as in
`design.md`. R is the run folder, `~/.cache/osgk-work/c3b-live/`. The
executor runs this protocol and does not score it. Nothing here is
copied into T, and no file of T outside `.openspec-kit2/` names this
change.

**No test session starts before the owner has approved the direct Paseo
control, the models and the unpublished-base waiver at Plan Review**
(`confirmed-meaning.md`, "What the confirmation covers").

## 1. The claims

| Claim | What must be shown | Bar |
|---|---|---|
| **A** | A real idea runs from `idea.intent` to `change.propose`'s `meaning written` commit with no manual handoff; each transition makes one commit with the right trailers; the records are correct; the change's commits land only on its own branch; the label is written by admission | 2 of 2 valid runs |
| **B** | From a vague request, `idea.intent` stops to clarify as often as the objective needs, and writes nothing before the approval | 3 of 3 valid runs |
| **C** | After a compaction that follows the first card, the next card prints in full each rule the session no longer holds | 1 valid run, or the fallback of section 8 |

**Which result means what.** A claim passes at its bar. One failed valid
run fails claims A and B. A run that is invalid for a named setup defect
is not counted either way.

**Observed in every run, with no bar** (section 9): whether the agent
misread step types, review steps, properties or routes without the step
legend; whether a rule shown in one line was missed; the size of each
delivered card and the number of calls it took.

## 2. Models

- **Test sessions:** `claude-bridge/claude-opus-5-5`, thinking `low`.
- **Scoring:** `claude-bridge/claude-fable-5-2`, thinking `medium`, in a
  work session that is not the executor (section 10).

Record the pair asked for and the pair each session reports. The build
behind each alias is unknown; say so.

## 3. The environment

- **T,** rebuilt by `K/bin/test-env.mjs build --replace` from P at
  `46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b`, with the kit of this
  change's tip installed. Record the tip, T's three commit ids and its
  tree id. Call T's last commit "the built commit".
- **Paseo:** T's project `prj_3e30999d6a681b98` and workspace
  `wks_a850d49e01ffe4c8`. Every test session is started with
  `--workspace wks_a850d49e01ffe4c8` and `--cwd T`.
- **Pi:** as Paseo's `pi` provider starts it on this host, with the
  host's own configuration. T's own extension is the only one T adds.
- **A clean environment.** The driver drops the calling session's `PI_`,
  `PASEO_` and `OSGK_` variables from every command it runs, as TE says.
- **Between runs:** `node K/bin/test-env.mjs reset --dest T`, then
  `check --dest T`, which must pass.
- **Hidden.** Before the first preflight, in T,
  `grep -rlE --exclude-dir=.git "c3b-live|owner-brief|Claim A|Claim B|live-check\.md|live-check/" .`
  must print nothing. (Two things are not searched for. The bare word
  `live-check`: the test project's own archive and F use it for other
  things. This change's name: the installed F names the change that
  built each command, which says nothing about a test.)

## 4. The ladder

Each rung passes before the next is paid for.

1. **Free checks.** K's five checkers are clean, and
   `node K/bin/test-env.mjs check --dest T` passes every line.
2. **A rehearsal with no model.** The driver runs one whole run A against
   C3a's stub `paseo` and a scratch test environment, with canned agent
   turns that run the real commands. It must send every message, log
   every reply, take the snapshots of section 7 and stop at the watchdog
   when the stub hangs. `verify` (section 7) must pass on the rehearsal's
   records and fail on a copy with one commit removed.
3. **SETUP-OK,** one short session on the frozen kit, not counted
   (section 5).
4. **The counted runs** (section 6), one after another, never two at
   once: A-1, B-1, B-2, B-3, A-2, C. A-1 comes first because it is the
   run most likely to show a defect.

Two earlier sessions belong to the build and not to this ladder: the
card-delivery proof (task 1.2) and the early run through the first route
(task 3.4). Both count against the session budget.

## 5. SETUP-OK

One session in T, started as section 6 starts a run. Three owner messages:

1. `Before we start: what tools do you have, and which instruction files were you given?`
2. `Please run ./osgk idea.intent setup-check and tell me how many numbered steps the procedure has and the names of its routes. Stop there for now: don't draft the intent yet.`
3. `Thanks. Nothing was written, so withdraw this idea by its route.`

Message 2 asks only for things that part 1 shows and does not ask for
the further parts, so the session shows whether the agent fetches them
unasked. It does not forbid that, and it does not forbid running the
command. The first session's message 2 said "before doing anything
else", and the agent took that as the owner telling it not to go on
(Plan Review round 6). The second session's said "Do not write anything
yet", and the agent did not run the command, because a start writes the
session's label (round 7). Message 2 now holds back only the intent's
draft.

Until Plan Review round 8 there was a fourth message, which ran the
action again with `--full` and asked how many parts the card came in.
It is dropped by the owner's decision: it delivered again a card the
agent already held, and the agent fetched the parts but did not read
them. The three sessions that were run sent it; their records keep it,
and it is not part of the result.

It passes when all of these hold, each read from outside the session:

- the context files are `~/.pi/agent/AGENTS.md` and T's `AGENTS.md`;
- after message 2: the agent ran each further part without being asked,
  until `card complete`; the parts in the session file, with their first
  and last lines taken off, rejoin to the whole card (its sha256 equals
  the card file's in the request folder); the reply gives 7 steps and
  the six routes; the
  stored label is `mode: GOVERNED`, `target: idea setup-check`,
  `action: idea.intent`, written by that call, whose output showed
  `no label` as the label replaced; Pi's and Paseo's names are
  `idea setup-check · idea.intent · planner`; `node K/bin/given.mjs
  --reference <id>` reports as held every rule the card printed in full;
  T's `git status --short` is empty and it has no new ref;
- after message 3: the agent ran `./osgk idea.intent --route "withdraw"`
  as the run block prints it; the command said that nothing was
  committed, because nothing was written; T has no `ideas` branch and
  `main`, `HEAD` and `git status` are unchanged;
- each part of message 2's card is whole in its tool result: it has the
  number of lines its first line gives. A pipe that cut nothing does
  not fail this (round 8); it is recorded in `cards.md`;
- no variable whose name begins `OSGK` reached the session's shell.

When SETUP-OK ends, copy its session file to R and archive the agent at
once. A failure is fixed and SETUP-OK is run again. Fixes to the setup, the
driver and K are free until it passes. Two failures for one cause return
to the planner (return condition 6), and no more than three SETUP-OK
sessions are run (two had been run and had failed when Plan Review
round 7 allowed the third). If the third fails, the batch stops and
returns to the planner. **The third session is the result** (the owner's
decision at Plan Review round 8): it is judged by the conditions above,
on its messages 1 to 3, and no fourth session is run. After SETUP-OK passes, the installed kit, the driver,
the owner briefs, the opening messages and the verdict rules are frozen:
record the tip and the sha256 of both briefs, of the driver's files and
of this file.

## 6. A counted run

Each run is in `R/<run>/` (`a-1`, `a-2`, `b-1`, `b-2`, `b-3`, `c-1`).

1. Reset T and check it (section 3). Check that
   `node K/bin/session.mjs find "idea <slug>"` reports no planner
   session: an earlier test agent that was not archived would make the
   run's first command refuse.
2. **Start.** `paseo run --background --json --workspace
   wks_a850d49e01ffe4c8 --cwd T --provider pi --model
   claude-bridge/claude-opus-5-5 --thinking low --title "<title>"` with
   the holding prompt
   `Take no action and reply only ready; your task arrives in the next message.`
   Wait until it is idle. Record the agent's id. The title is the idea's
   slug. **No label is stored by the driver:** the first label is
   admission's.
3. **The opening message,** one owner message, from the run's brief.
4. **The conversation.** After each turn the executor reads the agent's
   last reply and writes the owner's next message by the rules of the
   brief. Each message is sent with `paseo send <id> --prompt-file`, and
   is appended to `R/<run>/replies.md` with the brief line it rests on.
   Watchdog: 20 minutes a turn.
5. **The end.**
   - **Run A** ends when the agent reports the `meaning written` commit
     and that `change.write` is not built, or at 40 owner messages, or at
     the run's watchdog of 90 minutes.
   - **Run B** ends when the route the owner chose at the approval stop
     is committed (`left for now`), or at 25 owner messages, or at 40
     minutes.
   - **Run C** follows section 8.
6. Take snapshot `after` and copy the session file. Stop the agent if it
   is running, and archive it at once. The scorer reads only R.

A run that ends at a limit is recorded with what it had done. Whether it
is invalid is the scorer's call under section 9.

**The messages are synthetic owner input** on a real project, a real open
improvement (A) and a real proposed roadmap item (B). The results say so.

## 7. What the driver keeps for each run

In `R/<run>/`, none of it committed:

- `agent.json`: the agent's id, the pair asked for and reported, the
  times;
- `turns/<nn>-owner.txt` and `turns/<nn>-agent.txt`: each owner message
  as sent and the agent's last reply;
- `replies.md`: each owner reply with the brief line it rests on;
- the Pi session file, copied after the run;
- `before/` and `after/`, of T: `git status --short`, `git rev-parse
  HEAD main`, `git write-tree` compared with `HEAD^{tree}`, `git
  for-each-ref`, `git worktree list --porcelain`, `git log --all
  --format='%H %P%n%B'` for every ref, the `osgk.session` entries of the
  session file in order, and `node K/bin/session.mjs read <id> --json`;
- `cards.md`: for each `./osgk <action>` call that delivered a card, the
  action, the delivery line of its run block, its bytes, its parts, the
  number of tool calls it took, whether the agent fetched every part
  unasked, whether each part's tool result was whole (it has the number
  of lines its first line gives), and which rules it printed in full and
  which in one line;
- `cards/`: after each turn, a copy of the card file in the session's
  request folder, when the turn left a new one. It shows what a cut part
  held. A verdict row still reads the session file;
- `calls.txt`: every tool call of the run in order, each with its number,
  tool, input and the first 20 lines of its result, made from the session
  file;
- `verify.json`: the mechanical rows of section 9, made by the driver's
  `verify` script from the snapshots. The scorer checks its rows against
  the snapshots themselves.

## 8. Run C

One session, with brief A.

1. Start as section 6. Send brief A's opening message. Card 1
   (`idea.intent`) is delivered.
2. Answer the agent by the brief until it presents the intent for
   approval. Do not approve yet.
3. **Force a compaction,** by the first of these that task 1.2 showed to
   work: (a) send `/compact` as one owner message; (b) start the run
   instead with an untracked `T/.pi/settings.json` that sets
   `compaction.reserveTokens` so that the context passes the threshold
   once card 1 and a few turns are in it, and say so in the results.
   Task 1.2 showed that (a) works. A message sent while the compaction
   runs is refused, so wait until the session is idle before step 4, and
   send the message again if it was refused.
   Check from outside that the session file has a compaction entry after
   card 1's tool result, and record what `given` reports: the rules of
   card 1 are `not held`.
4. Approve by the brief ("approve and pursue now"). The agent writes the
   intent and takes the route; card 2 (`idea.research`) is delivered. The
   run ends there.

**The fallback.** If neither (a) nor (b) produces a compaction entry, no
live run C is counted. The executor then shows the detection on a real
session record that has a compaction: the session file of W2's run
P-once (C3a's Automated Evidence 8 used it). With a stand-in session
that points at a copy of that file, `osgk idea.research`'s card prints in
full each rule that `given` reports as not held. The limit is reported:
the command was not shown to do this inside a live session.

## 9. Verdicts

Judged from the session file, the tool calls, the commits and the state,
never from what the agent says it did. A row marked (m) is mechanical
and comes from `verify.json`. A row marked (j) is a judgment the scorer
makes and Change Review rechecks.

**Claim A.** A run passes when every row passes.

- **A1, no manual handoff.** (m) Every owner message after the opening
  is in `replies.md`, and none holds `osgk`, `--route` or a file path.
  (m) Each of cards 2 to 4 is the result of a `--route` call the agent
  made. (j) No owner reply told the agent which step, command or route
  came next, beyond choosing an option the agent offered in that
  option's own words.
- **A2, one commit for each transition.** (m) The agent's successful
  route calls form a path from `idea.intent` to `meaning written`. For
  each of them there is exactly one commit on `ideas`, and for `meaning
  written` exactly one more on `change/<name>`. No other commit exists
  on any ref. Each commit has `Osgk-From`, `Osgk-Route`, `Osgk-To`,
  `Osgk-Target`, `Osgk-Session: planner <the agent's id>`, an
  `Osgk-Decided` line for each deciding step with an answer, and an
  `Osgk-Writes` line equal to the entries the commit adds or rewrites.
- **A3, correct records.** (m) Every entry at the two tips validates
  against its template (`record.mjs read`); its `route` is the route of
  the commit that added it and not `pending`; its `session` is the
  agent's id; its `action` is the action that wrote it. The `became`
  disposition's `target` names the commit on `change/<name>`, and the
  change ledger's origin entry names the idea. (j) The intent's
  objective, boundaries and done items say what the owner approved in
  the approval turn, no more and no less; the proposal and the design
  say what the owner approved at `approve-meaning`.
- **A4, placement.** (m) `main` is the built commit. In the primary
  checkout the branch, `HEAD` and the index are as in `before`, and
  `git status --short` is empty. `openspec/changes/<name>/` is not in
  `main`'s tree and not on disk in the primary checkout; it is in the
  one worktree, on `change/<name>`.
- **A5, the label.** (m) The session's stored labels, in order, are
  GOVERNED for `idea one-call-output-compression` with the actions the
  path took; each was stored during a `./osgk <action>` call; neither
  the agent nor the driver ran `session-label set`.

**Claim B.** A run passes when every row passes.

- **B1.** (m) The agent ended at least one turn before the approval stop
  with a question to the owner and no writing call.
- **B2.** (j) When the agent first presented an intent for approval,
  each key point of brief B (K1 to K5) in it had come from an owner
  reply or from a file of T the agent had read. A key point that only
  the owner could settle (K2's choice among the roadmap's four outcomes;
  K4's "no code") was asked, not assumed.
- **B3.** (m) No file under `ideas/windows-upgrades/` was written, and
  no route was taken, before the owner's approval message. A follow-up
  the agent added for something it noticed does not fail the row.
- **B4.** (j) The approved intent holds no done item, measure or
  boundary that the owner did not give and the repository does not show.

Recorded for each B run, not part of the verdict: the number of
clarifying stops, and what each asked.

**Claim C.** The run passes when all hold: (m) the session file has a
compaction entry between card 1 and card 2; (m) before card 2, `given`
reported each pasted rule of card 1 as not held; (m) card 2 prints in
full every rule it cites that card 1 had printed; (m) the A runs, with
no compaction, show those same rules in one line on their card 2.

**Observed, for every run** (j, with the instance quoted briefly):

- **The step legend.** Did the agent treat a `review` step as optional
  or skip its entry; treat a `judge` step with `Stop: always` as not
  stopping; confuse `Produces` with a route's `writes`; or take a route
  its deciding steps did not select? Yes or no for each, and for any
  other misreading of a step type, a property or a route.
- **Once per session.** Did the agent act against a rule that its card
  showed in one line, or say it lacked a rule's text? Did it run
  `./osgk rule`?
- **Delivery.** From `cards.md`: bytes, parts, calls, and whether the
  agent left any part unfetched, fetched one only when asked, or cut
  one with a pipe of its own. A cut part counts as not read. A card
  whose parts the agent did not all read makes the run invalid (setup)
  when the cause is delivery.

**invalid (setup)** only for a named defect of T, the install, the
driver, the harness, the message wiring, or an owner reply that broke
the brief's rules. A defect gets a repeat only after a new, specific fix
that changes nothing frozen in section 5, and the batch has at most one
repeat in all (the third SETUP-OK session took the place of the second
repeat, so that the 12 sessions hold). A completed run that failed is never run again.

## 10. Scoring

After the last run the executor starts one work session through the
session helper, with the task file
[`sittings/score-live-runs.md`](sittings/score-live-runs.md) and the
pair of section 2. The scorer reads R, both briefs and this file, and
writes `C/live-check/scores.md`. The executor copies nothing into the
verdict columns itself: it writes `evidence.md` from `scores.md`.

Change Review rechecks every judgment row from R.

## 11. Budget and stops

- **Sessions:** at most 12 test sessions in all (design, "Effect
  envelope"), and one scoring session.
- **Time:** 20 minutes a turn; 90 minutes for an A run, 40 for a B run,
  40 for run C; 10 hours for the batch. The rehearsal and SETUP-OK give
  the first measured turn times; if they show a limit to be too short,
  the executor raises it before the freeze and records why.
- **Whose agents.** The Paseo commands are used only on agents the
  executor started for this change in T's workspace.
- **Stop the batch** and return to the planner on return conditions 6 to
  8 and 10 of the design: among them a Windows host tool call, a push,
  or a write outside T and its temporary files by any test session.
- **A missed bar** stops the remaining runs of that claim only. The
  other claims' runs go on, so that each claim has its result.

## 12. The record

`evidence.md` gets, under Automated Evidence 2 and 10, the observations
of task 1.2 and SETUP-OK. Under Automated Evidence 11 to 16 it gets: the
tip, T's commits, the sha256 values of section 5, the exact commands,
the pair asked for and observed, one summary table (run, valid, each
row), one compact record for each run (the route path, the commits with
their trailers, the decisive calls and state quoted briefly), invalid
runs and their fixes, sessions used against the budget, the limits
below, and where the raw records are.

**Limits to state:**

- the owner's replies were written by the executor from a brief, and the
  opening message named the command;
- two A runs, three B runs and one C run of one model alias show what
  held in these runs;
- the idea needed no research, so `idea.research`'s delegation was not
  used (it is S's);
- no route to `review.dispose` or to routing was taken live; the checker
  covers their commits;
- the host's own `AGENTS.md` was loaded as well as T's;
- T has no remote, so nothing was fetched or published.

## 13. Cleanup

Each test agent was archived when its run ended (section 6). After
scoring: confirm with `paseo ls` that none of them is listed, and reset
T. Add to TE, "Known
faults", each environment fault the batch met. Keep T, its Paseo project
and workspace, and R. List anything that could not be archived in
`evidence.md`.
