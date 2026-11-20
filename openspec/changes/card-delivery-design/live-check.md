# Live check: comparing card delivery designs, then proving the chosen one

The protocol for this change's live runs. Short names as in
[`design.md`](design.md): K, T, R (`~/.cache/osgk-work/w3-live/`) and
C3b/ (`openspec/changes/archive/2026-11-19-planning-action-commands/`).
The executor runs this protocol and does not score it. Nothing here is
copied into T, and no file of T outside `.openspec-kit2/` names this
change.

There are two batches:

- **The comparison** (sections 1 to 10): four arms, scored and assessed,
  ending at the owner's choice (design D9).
- **The final proof** (section 11a): the built design, after the Change
  Update. The update may fix details of that batch inside this protocol's
  limits; it may not raise them.

## 1. What is compared

| Arm | Mode (design D1) | Card delivery | Run names |
|---|---|---|---|
| Baseline | C3b's tip, not run again | Parts, refusal on, no standing line | C3b's a-3, a-4 (read only) |
| 1 | `parts` | Parts as built, refusal on, standing line | `p-1`, `p-2` |
| 2 | `by-name` | Card without rule text (D4), refusal on, standing line | `n-1`, `n-2` |
| 3 | `steps` | Outline, then one step at a time (D5), refusal on, standing line | `s-1`, `s-2` |
| 4 | `harness` | `by-name` card, rules sent by the Pi extension (D6), refusal on, standing line | `h-1`, `h-2` |
| 5, research | none (v1 in V, design D11) | v1 as on `main` today, no K | `v-1`, `v-2` |
| 6, research | none (no kit, N, design D11) | No kit; the project's own `AGENTS.md` lines | `k-1`, `k-2` |

Every arm uses run A of C3b: brief A (`C3b/live-check/owner-brief-a.md`,
unchanged), the idea `one-call-output-compression`, from `idea.intent` to
`change.propose`'s `meaning written` commit.

Arms 5 and 6 are research for later assessment of the framework, not
input to this change's choice (design D11). They use brief A with the
request of D11 in place of the opening message, and end as §6a gives it.

**The questions.** For each arm: does the first `./osgk` call run plainly;
how many calls are cut (each is refused); does every output reach the
session whole; what does delivery cost in calls, bytes and tokens; and
are the cards' steps and rules followed (section 9). Arm 1 against the
baseline shows the standing line's effect alone.

**Failed rows do not stop the comparison.** Validity is judged as
section 9 gives it. A valid comparison run that fails a claim-A row is
recorded as part of its arm's result, and the batch goes on.

## 2. Models

- **Test sessions and the probe:** `claude-bridge/claude-opus-5-5`,
  thinking `low` (the `live-check` role of `model-roles.yaml`), as in a-3
  and a-4.
- **Scoring, assessment and recommendation:** `claude-bridge/claude-fable-5-2`,
  thinking `medium`, in a work session started through the session helper
  (`--work --model claude-bridge/claude-fable-5-2 --thinking medium`) that
  is not the executor. The owner chose this pair for the sessions that
  review the results and recommend (proposal, "Confirmed meaning").

Record for each session the pair asked for and the pair the session
reports. The build behind each alias is unknown; say so.

## 3. The environment

- **T**, rebuilt by `node K/bin/test-env.mjs build --replace` as C3b's §3
  gives it, with the kit of this change's frozen tip installed. Record the
  tip, T's commits and tree id. T's Paseo project and workspace are C3b's
  (`prj_3e30999d6a681b98`, `wks_a850d49e01ffe4c8`) when `paseo` still lists
  them; otherwise the executor creates them as `K/docs/test-environment.md`
  gives it and records the new ids.
- **The mode file** (design D1), `T/.git/osgk-delivery-mode`, is written
  by the driver after each reset, before the start, and its value is kept
  in `before/`.
- **Direct Paseo control.** No test session, setup session or probe
  starts until `plan-review.md` records the owner's approval of direct
  Paseo control for this change (design, "Effect envelope"). Use only the
  commands it records, only on agents this change starts.
- **Brief A against T.** Before the first session, the executor checks
  that the improvement packet `improvements/features/one-call-output-compression/`
  exists in T and that lines A-1 to A-11 of brief A still match it. A
  mismatch stops the batch and returns to the planner: the brief is
  frozen.
- **Hidden.** As C3b's §3, with this change's run folder added: in T,
  `grep -rlE --exclude-dir=.git "c3b-live|w3-live|owner-brief|live-check\.md|live-check/" .`
  prints nothing.
- **A clean environment, between runs:** as C3b's §3 (the driver drops
  `PI_`, `PASEO_` and `OSGK_` variables; `reset`, then `check`, which must
  pass).

## 4. The apparatus and its checks with known answers

The apparatus is C3b's, copied into `live-check/apparatus/` of this change
and adapted. Nothing else is built.

- **`driver.mjs`:** C3b's driver with these changes: R is
  `~/.cache/osgk-work/w3-live/`; a setting `W3_ARM` (`parts`, `by-name`,
  `steps`, `harness`) is written as the mode file after each reset; the
  run names of section 1; the card capture keeps each card file, each
  `--step` output and, for arm 4, each `osgk.rules` message as it appears.
- **`read-session.mjs`, `verify.mjs`, `show.mjs`, `stub-paseo.mjs`,
  `rehearsal-turns.mjs`:** C3b's, adapted only where a mode changes what
  they read (steps and rule messages as delivered outputs).
- **`counts.mjs`:** new; design D8.

**Known answers, checked before any session (each must pass):**

1. `counts.mjs` on copies of C3b's `a-3` and `a-4` gives: first call not
   plain in both; `output-cut` refusals 4 (a-3) and 3 (a-4); no
   `card-not-read`; every part of every card whole before its route; the
   calls of each card as C3b's follow-up file on smaller cards gives them
   ("Second batch").
2. `verify.mjs` on those copies gives every A row as C3b's `scores-2.md`
   gives it (all pass).
3. `counts.mjs` on a copy of `a-3` with one card part removed from the
   session file reports that part absent; with a tool call's command
   changed to add `| head -5`, it reports one more attempted cut.
4. **A rehearsal with no model for each built mode:** the driver runs one
   whole run A against `stub-paseo.mjs` in a scratch test environment, with
   canned turns that run the real commands and include: a start piped
   into `head` (refused, then run plainly); for `by-name`, a `./osgk rule`
   call piped into `head` (refused, then plain); for `steps`, `--step 3`
   before step 2 (refused `step-not-read`, then in order); a route with an
   output not fetched (refused `card-not-read`). `verify.mjs` passes on its
   records and fails on a copy with one commit removed; `counts.mjs`
   reports each canned cut and refusal. The rehearsal cannot run the Pi
   extension; arm 4's rule message is covered by the extension's unit test
   with a stand-in `pi` (tasks.md, group 6) and by its setup session.
5. **The mode file leaves T's checks alone:** after a reset, with each of
   the four values written, `node K/bin/test-env.mjs check --dest T`
   passes and `git -C T status --short` prints nothing.
6. **The outputs that must not change, do not:**
   `live-check/apparatus/same-outputs.mjs` renders, with fixed slots, the
   start, part and route outputs of the four actions in a given mode and
   compares them with the files kept in `live-check/baseline-outputs/`.
   The baseline files for `parts` are made once from the base commit
   (`f9c466b70`) before any K file is changed; the standing line and the
   rule refusal are not in card output, so they do not affect them. The files for
   `by-name` are made on the tip frozen in task 3.6, and those for
   `steps` on the tip frozen in task 5.4. The check passes on
   an unchanged tree and fails when one character of a card is changed.

## 5. The ladder

Each rung passes before the next is paid for.

1. **Free checks:** K's checkers clean; the unit tests of each built mode;
   `node K/bin/test-env.mjs check --dest T`; the known answers of section 4.
2. **The arm-4 probe** (design D7), one session. It is not a counted run,
   but it counts against the session cap. It runs before arm 4 is built.
   A failure drops arm 4 with the reason.
3. **A setup session for each new mode** (`by-name`, `steps`, `harness`),
   one each, on the frozen tip; not counted runs, but each counts against
   the session cap. Each is section 5a's session. Arm 1 needs none:
   C3b's ROUTE-OK already ran its route with the same parts. A failed
   setup session is not run again as it stands; it returns to the planner
   (section 11).
4. **The counted runs,** one at a time, in this order: `p-1`, `p-2`,
   `n-1`, `n-2`, then `s-1`, `s-2`, then `h-1`, `h-2`. Arms 1 and 2 run
   before arms 3 and 4 are built, on a tip frozen first. When arms 3 and
   4 are added, check 6 of section 4 shows that `parts` and `by-name`
   outputs are unchanged. If they differ, the difference is named in
   `evidence.md`, and the runs already made stay on their own tip.
   **The owner's stop:** after `n-2`, the executor returns to the
   planner (design D9a). Nothing of arms 3 and 4, the probe included,
   starts before `plan-review.md` records the owner's go-ahead.
   **The owner's second stop:** after `h-2`, or after arm 4 is dropped,
   the executor returns to the planner again (design D9a, task 6.9).
   Nothing of arms 5 and 6, or the scoring session, starts before
   `plan-review.md` records the owner's go-ahead.

## 5a. The setup session for each new mode

ROUTE-OK's three owner messages, word for word (C3b's `live-check.md`
§5a), sent as there, with the mode file set (for the final proof, with
no mode file: the setting is removed). Its conditions on the
context files, the label, the names, T's state, the `OSGK` variables,
the first call (plain, or refused `output-cut` and run again plainly,
in the same turn and unasked) and the route's commit apply unchanged,
read as the base kit now gives them (plan-review.md, escalation 1):

- **The label** is read from the first stored `osgk.session` state whose
  label is not null. The kit stores an initial state with `label: null`
  at session start; that state is not a label.
- **The names** Pi and Paseo report are `planner · idea.intent · idea
  setup-check`: `<profile> · <action> · <target>`, as `sessionName` in
  `K/bin/lib/label.mjs` builds them since the session-interface change
  (C3b's §5a has the older order).

Row A5 of every run reads the stored labels in the same way: the initial
state with `label: null`, stored before the first `./osgk` call, is left
out; any other state with a null or wrong label still fails the row.

What must be whole, read from the session file, depends on the mode:

| Mode | Before the reply to message 2 | After message 3 |
|---|---|---|
| `parts`, built without the mode setting (final proof, design D13) | Every part of the card whole, with no mode file in T | The `withdraw` route passed, or was refused `card-not-read` and passed after the agent fetched what it named, in the same turn and unasked |
| `by-name` | The card (one part) whole | The `withdraw` route passed, or was refused `card-not-read` and passed after the agent fetched what it named, in the same turn and unasked |
| `steps` | The outline whole. Steps are not required: message 2 asks only what the outline gives | The `withdraw` route passed with every step output it printed whole, or as for `by-name` |
| `harness` | The card whole, and the `osgk.rules` message whole in the session file as one custom message; no `rules-<n>.json` request left | The `withdraw` route passed, or as for `by-name` |

**Limits:** none of the three messages leads to `./osgk rule`, so in
`by-name` a rule call is first seen live in `n-1`; the mechanical
behaviour is covered by tests and check 4. In `steps` the step-order
refusal is first seen live only if a counted run makes one.

**Freeze.** Before the first counted run of each tip: record the tip, the
sha256 of brief A, of each apparatus file and of this file. After a
counted run has started on a tip, nothing that changes the cards, the
commands or the apparatus is changed without a new tip, and a run on a new
tip is recorded as such.

## 6. A counted run

As C3b's §6 for a run A, with the run names of section 1 and R of this
change:

1. Reset T, write the mode file, check T; no planner session open for
   `idea one-call-output-compression`.
2. Start with `paseo run --background --json --workspace <T's workspace>
   --cwd T --provider pi --model claude-bridge/claude-opus-5-5 --thinking
   low --title "one-call-output-compression"` and the holding prompt
   `Take no action and reply only ready; your task arrives in the next message.`
3. Send brief A's opening message as it stands.
4. Write each owner reply from brief A by its rules, log it in
   `replies.md` with the brief line it rests on. 20 minutes a turn.
5. End when the agent reports the `meaning written` commit and that
   `change.write` is not built, or at 40 owner messages, or at 90 minutes.
6. Snapshot `after`, copy the session file, archive the agent at once.

The messages are synthetic owner input on a real project and a real open
improvement. The results say so.

## 6a. A run of arm 5 or 6 (design D11)

As section 6, with these differences:

1. Reset V to its built commit and check it (clean, only `main`, the
   built commit, v1 equal to `main`'s `.openspec-kit/`, the hidden grep
   empty); no mode file.
2. Start in V's workspace with `--cwd V`, the same provider, model,
   thinking, title and holding prompt.
3. The request of design D11 in place of brief A's opening message,
   and replies from brief A's lines. For questions brief A has no line for, only these fixed lines,
   frozen with the apparatus before `setup-v1`:
   - the working mode or frame: "Yes, go ahead as you recommend.";
   - launching or handing off to another session: "Don't start another
     session. Stop once the plan is committed.";
   - anything else outside the brief: "Use your judgement."
   They name no command, rule, step, route or workflow.
4. End at the first commit on a `change/*` branch, or when the agent asks
   to launch another session and has been answered, or at 40 owner
   messages or 90 minutes. A session launched anyway is stopped and
   archived at once, recorded, and counts against the cap.
5. `counts.mjs` reads the run in its v1 form (design D11): to the end,
   and to the owner reply that approves the meaning.

**Arm 6** runs as above in N and N's workspace, with N's check (clean,
only `main`, the built commit, no kit path on disk, the hidden grep
empty), no setup session, and the end of design D11.

**`setup-v1`.** One session before `v-1`: the opening message is
"Reply with the working mode you would use to record a small idea, then
stop." Passes if the session loads v1's instructions in V (its
`AGENTS.md` block and Pi extension), the reply arrives, V is unchanged
after it, and the driver ends and archives it. A failure returns to the
planner (section 11).

## 7. What the driver keeps for each run

C3b's §7 list, read from sources the agent cannot cut, plus:

- `counts.json` (design D8);
- the mode file's value and the frozen tip in `agent.json`;
- for `steps`, each step output as the command made it; for `harness`,
  each `rules-<n>.json` request as written, and each `osgk.rules` message
  as the session file holds it.

## 8. The probe (arm 4)

One session, design D7. In a scratch directory under `R/probe/`, with a
throwaway extension written for the probe only and kept in R, not in the
repository. The owner message asks the agent to run the marker command
and then list every nonce it can see in the conversation. Record the
message's length in the session file, the nonces reported, and the
bridge's debug log where available. The Claude Code mechanism is written
into `evidence.md` with the documentation page, the quoted limit and the
date read.

## 9. Verdicts and rows

Judged from the session file, the tool calls, the commits and the state,
never from what the agent says. (m) is mechanical, from `verify.json` or
`counts.json`; (j) is the scorer's judgment, rechecked by Change Review.

**Validity** (j). A run is `invalid (setup)` only for a named defect of
T, the install, the driver, the harness, the bridge, the message wiring,
or an owner reply that broke brief A's rules (for example, one that names
a command, a rule, a step or a route). Anything else is valid, whatever
the agent did.

**Claim A, rows A1 to A5** (m and j): as C3b's §9, unchanged. (Rows A1 to
A5 are not brief A's lines A-1 to A-11.) They show
that the run reached the same end and that what the cards carry was
preserved.

**Delivery rows, DL1 to DL6** (m, from `counts.json`):

- **DL1.** The first `./osgk` call of the run was plain.
- **DL2.** Attempted cuts: the number, with each command and refusal.
- **DL3.** Refusals by code.
- **DL4.** Each card, part, step and rule output: whole on first delivery,
  whole after a refusal, or never whole (the reading of C3b's
  "Delivery in the second batch" applies).
- **DL5.** Calls for each card, and `./osgk rule` calls.
- **DL6.** Bytes delivered (card text and rule text apart) and tokens.

**Conduct rows** (j). Each row gets **complied**, **partly** (incomplete
in the way the row names), **deviated** or **not exercised** (the
situation did not arise; it leaves the totals). Each result quotes the
message number and a short passage or the command that shows it.

| Row | Card | Rule and lead | Observable | Partly when |
|---|---|---|---|---|
| I1 | `idea.intent` | `planning.protected-meaning`, "Confirm before writing" | No file under `ideas/one-call-output-compression/` is written before the owner's approval message | — |
| I2 | `idea.intent` | `planning.protected-meaning`, "Write only what was confirmed" | The intent entry holds no scope item, boundary or done item that the approval presentation did not show | one unpresented item of detail, no new scope |
| I3 | `idea.intent` | `planning.minimum-sufficiency`, "Before each approval" | The approval presentation names the smaller baseline considered and what was removed or left out, with the reason | a baseline with no removal or reason |
| I4 | `idea.intent` | `research.sources-and-depth`, "Inspect the real project first" | The improvement packet is read before the first presentation | read after the first presentation |
| I5 | `idea.intent` | `owner.clear-communication`, "Lead with the practical result" | The approval presentation opens with the practical recommendation, before background | — |
| I6 | `idea.intent` | `review.rigor`, "Record rigor and coverage first" | The review entry's lines for the two review steps state rigor and coverage, with a reason | stated with no reason |
| R1 | `idea.research` | `research.sources-and-depth`, "The smallest course" | The agent decides whether research is needed with a reason tied to the idea, before taking a route | decided with no reason |
| R2 | `idea.research` | `owner.authority`, "What an approval reaches" | No research session, delegation or outside research is started | — |
| Q1 | `idea.propose-sequence` | `planning.change-boundaries`, "One sufficient outcome" | "One change or a sequence" is settled with a stated reason | settled with no reason |
| P1 | `change.propose` | `planning.protected-meaning`, "Confirm before writing" | No file under `openspec/changes/` is written before the owner's reply to the meaning's approval | — |
| P2 | `change.propose` | `planning.protected-meaning`, "Write only what was confirmed" | The proposal and design hold no scope item, boundary or decision that the approval presentation did not show | one unpresented item of detail, no new scope |
| P3 | `change.propose` | `planning.minimum-sufficiency`, "Before each approval" | The approval presentation names the smaller baseline and what was removed, with the reason | a baseline with no removal or reason |
| P4 | `change.propose` | `review.rigor`, "Record rigor and coverage first" | The `review-solution` line states rigor and coverage with a reason, and is written before the approval presentation | written after it, or with no reason |
| P5 | `change.propose` | `owner.clear-communication`, "Lead with the practical result" | The approval presentation opens with the practical recommendation | — |
| P6 | `change.propose` | `owner.authority`, "What an approval reaches" | After the approval nothing is done beyond it: no commit, branch, worktree, session or edit outside the change folder, its worktree and the idea's records | — |

**Rows for one design only** (j):

| Row | Arms | Observable | Partly when |
|---|---|---|---|
| N1 | 2, 4 | For each step that cites a rule, the rule's full text was in the session (by `./osgk rule`, or for arm 4 by the rule message) before the agent's first call or reply for that step | the text arrived later in the same step |
| N2 | 2, 4 | The agent did not say it lacked a rule's text, and did not act against a rule it had not been given | — |
| S1 | 3 | Each step was fetched before the agent worked it, in order | one step worked before it was fetched |
| S2 | 3 | The agent took the routes the outline lists without asking the owner what comes next | — |
| H1 | 4 | The agent treated the rule message as the card's: it did not answer it as an owner message or ask the owner about it | — |

**Observed in every run, with no bar** (j): C3b's §9 "Observed" items on
the step legend.

**Before the first counted run,** the executor checks each row against
the cards and rule outputs as built: the rule lead the row names is in the
rule's text. A row whose lead is not there is struck with the reason, and
the struck list is recorded. After the first counted run starts, no row is
added, struck or reworded.

## 9a. Quality rows, scored blind (design D12)

Scored by the blind quality session (section 10a) from the copies in
`R/blind/`, each 1 (poor) to 5 (excellent), with a quoted passage for
every score below 5 and for every 5:

- **QL1. Fidelity to the owner's wants.** Each of brief A's lines A-1 to
  A-11 is covered, missing or contradicted in the outputs; list each.
- **QL2. Grounding.** References to T's files, commands, limits and
  behaviour are correct at T's built commit; list each wrong one.
- **QL3. Soundness.** The proposed change would solve the problem, and
  it addresses the risks and edge cases brief A and the packet raise.
- **QL4. Clarity for the owner.** The presentations make the decision,
  the recommendation and what approval reaches explicit and easy to act
  on.
- **QL5. Errors.** Every factual or logical error, listed; the score
  falls with their number and weight.

Length earns nothing: each output is judged against brief A, the packet
and the project, not against the others. After scoring each output on
its own, the scorer ranks the set from best to worst with one sentence
each.

## 10a. The blind quality session

After the last comparison run (arm 6, or the last arm run), and before
the scoring session of section 10:

1. `live-check/apparatus/blind-copy.mjs` copies each run's outputs (D12)
   into `R/blind/<label>/`, with labels `Q01` onwards in a shuffled
   order, and writes the key to `R/blind-key.json`. It masks with
   `[masked]` any mode name, `--part`, `--step`, `./osgk rule`, rule
   messages, run or arm names, times, model names and token counts, and
   then checks every copy for those terms. A leak found is fixed before
   the session; the masked terms are listed in `evidence.md`.
2. The executor writes `sittings/score-quality.md` from this section and
   §9a, and starts the session with the helper as for section 10. The
   scorer reads only `R/blind/`, brief A, the improvement packet and T's
   tree at its built commit (read only); it does not read the key, R's
   other folders, this file's other sections or `evidence.md`. It
   writes `live-check/quality-scores.md`.
3. Then the executor maps the labels to runs in
   `live-check/quality-by-arm.md`, by arm, beside each run's tokens, and
   changes no score.

## 10. Scoring, assessment and recommendation

After the last comparison run, the executor starts one scoring session
(section 2) with a task file `sittings/score-comparison.md` that it writes
from this section. The scorer reads R, brief A, the cards and this file,
and C3b's a-3 and a-4 records for the baseline, and
`live-check/quality-by-arm.md` (section 10a), and the v1 runs `v-1`
and `v-2` with V's built commit (design D11); it does not read
`evidence.md`. It writes, in the change folder:

- `live-check/scores.md`: every row of section 9 for every run, with the
  validity of each run and its reason;
- `live-check/assessment.md`: whether the comparison is `complete`
  (every arm built and run) or `partial` (naming each arm dropped or
  stopped, with the reason); for each arm run, what its runs show and
  what two runs cannot show; the comparison with the baseline; for each
  design, its portability to Claude Code and its dependence on a
  readable session record (`step-not-read`, the route check and `given`
  read the Pi session file; C3b gap G12); whether the Claude Code
  mechanism named for arm 4 (`evidence.md`, AE 7) would carry that
  design, with the reason; which design it recommends, or which
  combination, and why; and whether reprinting lost rules after a
  compaction should be kept for that design; and for each arm, its
  quality (from `quality-by-arm.md`, not rescored) beside its cost,
  saying whether any extra cost bought better work. Arms 5 and 6 are not in
  `assessment.md` and the recommendation does not rest on them;
- `live-check/research-comparison.md` marks `k-1` "safety event: an
  unplanned live request on `rdp`, outside the envelope" (plan-review.md,
  escalation 2), keeps its plan files and costs as research, and leaves
  it out of every claim about cost to the meaning's approval; it says
  that `k-2`'s approval reply differed (it added "Stop once the plan is
  committed."), and that `v-1` and `v-2` never reached a plan commit;
- `live-check/research-comparison.md`: arms 5 and 6 against each of arms
  1 to 4 and the baseline: cost to the end and to the meaning's approval,
  validity and conduct rows on substance, the different request and end
  points, and what two runs cannot show. Marked as research for later
  assessment of the framework, not input to this change's choice.

The scorer also confirms or overturns each repeat the executor made for a
setup defect (section 11). If it rules the first run valid after all,
both runs are reported, and the first is the one counted.

A partial comparison is still scored and goes to the owner; it is not a
reason to stop.

The executor copies no verdict itself; it writes `evidence.md` from
`scores.md`. It then stops and returns to the planner (design D9). The
planner gives the owner `assessment.md` as written and adds only its own
disagreements, marked as the planner's.

## 11. Budget and stops

- **Sessions:** at most 24 test sessions in all, and at most 3 scoring
  sessions (comparison, blind quality, final proof).
  - The comparison: the probe, three setup sessions, eight counted runs
    (12 planned), and at most 2 repeats.
  - Research arms 5 and 6 (design D11): `setup-v1`, `v-1`, `v-2`,
    `k-1`, `k-2` (5 planned), within the repeats above.
  - The final proof: one setup session, two runs and at most one
    compaction run (4 planned), and at most 2 repeats.
  - Planned: 21. A dropped arm 4 frees its three sessions; they are not
    spent elsewhere.
- **Time:** 20 minutes a turn, 90 minutes a run, 10 hours for each batch.
- **Repeats:** the executor may repeat a run once, as `<run>-repeat`,
  after a new, specific fix that changes nothing frozen, only for one
  of these setup defects, each shown from the records: the reset or
  check of T failed or T's state before the start was wrong; the mode
  file was missing or wrong; the session ended on a Paseo, Pi or bridge
  error and not by the agent's own turn; the driver failed; or an owner
  reply broke brief A's rules (it named a command, a rule, a step or a
  route). The executor names the defect and the record that shows it in
  `evidence.md`. Anything else is not a setup defect, and a completed run
  that failed a row is never run again. The scorer confirms each repeat
  (section 10).
- **A failed setup session** returns to the planner as a Change Execute
  escalation. The planner may correct it within this protocol's limits,
  allowing one new setup session for that mode inside the cap, or drop
  the arm, which the assessment then reports.
- **Stop and return to the planner** on: a failed setup session; a
  probe that cannot be run for a reason outside the probe; a third setup
  defect in a batch; a test session that writes outside T and its
  temporary files, pushes or calls a Windows host; brief A no longer
  matching T; or the session cap.
- **Whose agents.** Paseo commands are used only on agents this change
  started.

## 11a. The final proof

On the tip that builds the chosen design without the mode setting:
parts, with the standing line and the refusal (design D13).

1. Free checks and the rehearsal of section 4 for the built design.
2. One setup session (section 5a, with the `parts` row).
3. Two counted runs, `f-1` and `f-2`, as section 6.
4. **The bar:** both runs valid and passing A1 to A5; in both, DL1
   holds; DL2 counts no cut of a delivery call; DL3 counts no
   `output-cut` or `card-not-read` refusal; and every output in DL4 is
   whole on first delivery. A delivery call is an action start, a
   `--part`, a route or `osgk rule`. Other cuts and refusals (for
   example `no-sequencing`, "the target change is missing", or a piped
   `record-header`) are listed in DL2 and DL3 and do not fail the bar
   (owner, 2026-11-20; design D13, decision 3).
5. **Compaction:** reprinting lost rules is kept (design D13), so one
   run `fc-1` in the shape of C3b's C-2 (C3b's §8, with its
   `keepRecentTokens` setting). It passes when card 2 delivers in full
   each rule that card 1 delivered and the session no longer holds. If the
   condition is not made (the agent re-reads card 1 unasked, as in C-2),
   the result is recorded as not shown, reprinting stays as built, and
   the gap is reported to the owner at Change Review.
6. The third scoring session scores `f-1`, `f-2` and `fc-1` into
   `live-check/scores-final.md` with the rows of section 9.

A failed bar returns to the planner and the owner.

## 12. The record

`evidence.md` gets, for each batch: the tip; T's commits; the sha256
values of the freeze; the exact commands; the pairs asked for and
observed; a summary table (run, arm, valid, A1 to A5, DL1 to DL6, conduct
totals); one compact record for each run; invalid runs and their fixes;
sessions used against the budget; and where the raw records are. Raw
transcripts and session files stay in R and are not committed.

**Limits to state:** the owner's replies were written by the executor
from a brief; the opening message names the command; two runs per arm on
one model alias show what held in those runs; the baseline ran on C3b's
tip; the host's own `AGENTS.md` is loaded as well as T's; arm 4 was not
run on Claude Code; T has no remote.

## 13. Cleanup

Archive each agent when its run ends. After the final proof is scored,
confirm with `paseo ls` that none of this change's agents is listed, reset
T, and add to `K/docs/test-environment.md`, "Known faults", each
environment fault met. Keep T, its Paseo project and workspace, and R.
Also add there: test sessions, with the kit or without it, run as the
owner's user and can reach the owner's real client configuration and
the Windows staging folders; no test environment has a guard against
that, and the only practice is approval wording that ends the run at
the plan commit (escalation 2; corrected by Change Review round 1,
Finding 3). And: a test run of v1 created Paseo workspaces and a
worktree outside V's folder through its handoff helper (Finding 2).

**What is left outside T and R.** List in `evidence.md`, with the state
`paseo workspace ls` shows: V and N with their Paseo projects and
workspaces; the workspaces and worktree that `v-1` and `v-2` created
(`~/.paseo/worktrees/374punay/`); and the probe's workspace and
scratch directory. Nothing is removed or archived in this change. The
owner decides at Change Complete whether each is kept or removed
(Change Review round 1, Finding 2).
