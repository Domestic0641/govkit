# Confirmed meaning: planning-action-commands

This file keeps the protected planning meaning the owner confirmed for
roadmap `action-framework`, item C3b. The planner session that wrote this
plan copied the messages from the source session, word for word. Each
planner message is quoted without its closing status footer.

## Where it comes from

- **The first direction.** Owner, 2026-11-19: "Approve ." on the launch of
  Change Initiate for roadmap item C3b. The launch text is quoted under
  "The first launch approval". That planner session sat on `main`. It
  presented the meaning and four decisions (message 1 below).
- **The owner's questions.** Messages 2, 4 and 6 below ask how a card
  reaches the session. Messages 3, 5 and 7 are the planner's answers.
  Message 5 replaces design decision 2 of message 1 (a card delivered in
  parts) with direct delivery through the Pi extension, with parts as the
  fallback. Message 7 recommends keeping managed rule context out of this
  change and recording it as a follow-up idea.
- **The approval.** Message 8 below: "Ok approve the meaning as is". It
  covers the meaning as the planner last recommended it: message 1, with
  decision 2 as message 5 replaces it, and managed rule context left out
  as message 7 recommends.
- **The launch.** The owner then approved the launch of this planning
  session with the same sentence. The launch text is quoted under "The
  launch approval of this session". It restates the confirmed meaning in
  seven points, the effects, the models and the Paseo control.
- **Source session.** Paseo agent `f17f2f23-8d05-4547-b6c4-8d6f18f2001b`,
  Pi session `01a1f18a-3d38-7559-913b-e1af8e34629c`.
- **Place.** Repository `/home/ubuntu/Dev/openspec-governance-kit`, branch
  `change/planning-action-commands`, created at
  `main@13a1a5a319647c426e32da5ee4db3f06cf519cef`. Paseo workspace
  `wks_59040c28d44ca98a`.

## What the confirmation covers

- Roadmap item C3b as the roadmap states it, with the seven points of the
  launch approval.
- The planning writes, the effects listed in the launch approval (the
  design's "Effect envelope" states them with their limits), and Change
  Execute of the stable reviewed plan.
- **Three things the one sentence did not answer separately.** Message 1
  asked for four decisions: the meaning, the models, direct Paseo control
  of the test sessions, and the unpublished base. The owner approved "the
  meaning". The launch approval therefore says: "show the Paseo-control
  approval, the models and the waiver to the owner again at Plan Review
  before any test session runs." Plan Review shows them. Until the owner
  answers there, no test session is started.

## What the planner decided after the confirmation

The owner did not see these before the plan was written. Each is inside
the confirmed outcome, and `design.md` gives the reasons. Plan Review and
the owner can change any of them.

1. **How a route is taken.** The agent runs the command of the action it
   is in, with the route's name: `./osgk <action> --route "<route>"`. The
   card's run block prints the exact line for each route. One call makes
   the commit and, where the route continues in the same context, prints
   the next card (design D2, D8).
2. **Every route of the four actions is committed by the skeleton,** not
   only the four the proof takes. A route whose target is not built
   (`change.write`, `review.dispose`, routing) is committed and reported,
   as message 1 says for `change.write` (design D8).
3. **`route` is filled at the commit on every entry, not only on a
   follow-up.** An entry is often written before the owner has chosen the
   route. In a session, `record-header` also takes the target, action,
   session and base from the label, as `follow-up add` does since C3a
   (design D7, D8).
4. **The commit id in an idea's `became` disposition is written by the
   route's command,** because the commit on the change's branch does not
   exist when the agent drafts the entry (design D9).
5. **Where the worktree goes.** With plain Git and no Paseo workspace,
   the change's worktree is made at `.osgk-worktrees/<name>` inside the
   project, kept out of `git status` by the repository's own exclude
   file. S decides the final place (design D6).
6. **The default branch of a project with no remote** is the branch the
   primary checkout has checked out. The test checkout has no remote
   (design D5).
7. **The install writes the two `.gitignore` lines** (`/ideas/` and
   `/follow-ups/`) that the adopted design gives the install. The test
   checkout is rebuilt, so its third commit gets a new id (design D11).
8. **A label for another target or mode is refused.** The command starts
   an action in a session that has no label, or whose label already names
   the target. It does not switch a session; switching is R2's (design
   D3).
9. **What admission cannot see.** Until R2, the owner's direction to
   enter an action is the owner naming the command. Admission checks the
   records and cannot check that. It is a stated limit (design D3).
10. **Run C forces its compaction with a project setting** when Paseo
    cannot send Pi's compact command: a lowered threshold in the test
    checkout's own `.pi/settings.json`, for that run only. If neither
    works, the fallback of the confirmed meaning applies (design D12).
11. **A fifth checker,** `check-actions.mjs`, holds the model-free checks
    of the new commands, among them one whole pass from `idea.intent` to
    `change.propose` on a scratch project (design D13).
12. **Run B's idea** is the first item of the test project's own roadmap
    (an ordered install and upgrade checklist), opened with a vague
    sentence. Both owner briefs are frozen in `live-check/` (design D12).

## Models

Presented in message 1 and restated in the launch approval. Plan Review
shows them to the owner again before any test session runs.

- **Planner** (Change Initiate, Change Update): Fable 5.2, medium.
- **Plan Review and Change Review** (isolated Stage 1): Opus 5.5, high.
- **Change Execute:** Opus 5.5, low.
- **Change Complete:** Sonnet 5.5, medium.
- **Counted test sessions:** Opus 5.5, low.
- **Scoring:** a session other than the executor, on Fable 5.2, medium.
  Change Review rechecks every judgment row.

Every Claude model is reached through the `claude-bridge` provider.
`model-roles.yaml` in this folder sets the lifecycle pairs.

## Direct Paseo control, as presented

Presented in message 1, decision 3, and restated in the launch approval.
Plan Review shows it to the owner again before any test session runs.

- **Commands:** `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`,
  `agent update`, `stop` and `archive`.
- **Scope:** only agents the driver starts itself, in the test checkout's
  workspace `wks_a850d49e01ffe4c8`. Plan Review round 1 (finding RF10)
  found that two early sessions start before the driver exists. Plan
  Review therefore presents the scope as: only agents the executor
  starts for this change in that workspace, by hand or through its
  driver.
- **Budget:** at most 12 test sessions on Opus 5.5 low, plus one scoring
  session. (Raised to 16 test sessions by "The owner's decision at Plan
  Review round 9". A second scoring session is asked for under "Open
  with the owner before the second batch".)

## The unpublished base

The roadmap was read from local `main` at `13a1a5a31`, which is not
pushed. The published-base check is recorded as waived, not passed
(message 1, decision 4; the launch approval). Plan Review shows the
waiver to the owner again.

## The owner's answers at Plan Review

Plan Review round 2 returned three decisions to the owner on 2026-11-19,
at plan commit `48dc7887f`. The owner answered, word for word:

> Approve all 3

So, as presented in that return:

1. **Direct Paseo control: approved.** `paseo run`, `send`, `wait`,
   `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`, only on
   agents the executor starts for this change in the test checkout's
   workspace `wks_a850d49e01ffe4c8`, by hand (tasks 1.2 and 3.4) or
   through its driver, for at most 12 test sessions and one scoring
   session.
2. **Models: approved.** As in "Models" above, all through
   `claude-bridge`.
3. **The unpublished base: waived.** The published-base check is
   recorded as waived, not passed. The base is local `main` at
   `13a1a5a31`; no fetch was made.

## The owner's decision at Plan Review round 3

Task 1.2 returned to the planner: the bridge refuses a tool result of a
card's size, so the model did not receive a card the extension put in
whole (`plan-review.md`, round 3). The planner showed three options,
then explained the first and a smaller variant of it: drop direct
delivery, restore the extension to what C3a built, and deliver every
card in parts. The owner answered on 2026-11-19, word for word:

> Drop direct . Another idea is to give the steps one at a time .

So:

- **Card delivery is in parts only.** This replaces point 3 of "What
  the confirmation covers" and the decision of message 5. The Pi
  extension is not changed by this change.
- **Automated Evidence 2** proves a card whole in parts, not in one
  call.
- **Steps one at a time** is recorded as a follow-up idea (task 8.5).
  It is not built here.

## The owner's decision at Plan Review round 8

SETUP-OK's third session showed the agent fetching every further part
unasked, and failed two narrower conditions (`plan-review.md`, round
8). The planner showed three options and recommended the first: accept
SETUP-OK on the second message's evidence, change the pipe condition to
"each part's tool result is whole", drop the fourth message, and run no
further session. The owner answered, word for word: "1".

## The owner's decision at Plan Review round 9

The live runs were scored and no claim reached its bar
(`plan-review.md`, round 9; `live-check/scores.md`). The planner showed
three options and recommended the first: correct and run again in this
change. As presented, option 1 holds four corrections (a route is
refused until every part of the card is whole in the session's record;
`change.propose`'s last route refuses when the origin entry or the
`became` disposition is missing, with the wording of "the route writes"
brought to the owner; run C's method; the driver's checks), five further
sessions (one setup session, A twice, C once and one repeat), which is
four more than the 12 approved, and a fresh planner with an isolated
Plan Review. The planner also asked the owner to say whether the four
more sessions are approved and whether claim B stands on its three runs.
The owner answered, word for word: "1".

**How the answer is read.** It approves option 1 as presented, with the
four further sessions it names (16 test sessions in all) and the fresh
planner with the isolated Plan Review. It does not answer whether claim
B stands on its three runs. That question stays open and is put to the
owner again before any further test session.

## The owner's second decision after Plan Review round 9

Before the corrected plan went to Plan Review, the owner asked to
discuss it and doubted the route's check: an agent that has not read the
whole card is not following the instructions, and the check engineers
around a faulty delivery. The owner asked for research (a work session
on Opus 5.5, medium) and then for an independent assessment (Fable 5.2,
high). Their reports are in `~/.cache/osgk-work/c3b-research/`
(`report.md`, `assessment.md`); `plan-review.md` gives what they found.

The planner then showed three options: (1) add a refusal at the call to
this plan, then run the second batch as planned, with the redesign of
what a card holds going to the roadmap separately; (2) close this change
with its claims recorded as not passed, and take the guard and the card
design to the roadmap; (3) check the assessment first. The planner
recommended "3 then 1". The owner answered, word for word:

> ok approve

**How the answer is read.** The planner checks the assessment's
measurement and counts, and, as they held, adds to this plan the refusal
as it was presented: before it writes anything, the command checks where
its output is going; if that is `head`, `sed` or a file, it prints one
line and stops, with nothing started and the plain command to run; this
covers the first call, the part calls and the route calls; the route's
check stays behind it. The second batch, its budget and its bars are
unchanged. The answer does not decide what a card should hold; that is
left for the roadmap. The owner's earlier words stand: the plan is
discussed with the owner before it passes to the executor.

**What the planner decided in applying it** (design D10; the owner has
not seen these): the name and words of `output-cut`; that a pipe read by
the starting process or its ancestors passes, so that a harness and the
kit's checkers can capture a command; that the command prints as today
where it cannot find the reader; that the refusal goes to standard
output and standard error; and that ROUTE-OK also judges the refusal at
the call.

## What the planner decided in the round 9 correction

A fresh planner session applied the correction packet of `plan-review.md`,
round 9. The packet left these to the plan. The owner has not seen them.
Each is inside the decision above, and Plan Review and the owner can
change any of them.

1. **With no readable session record a route is refused**
   (`no-session-record (stop)`). The packet says the command does what
   `given` does in that case. `given` then reports every rule as not
   held, which is the safe side, so no part counts as read (design D10).
2. **A compaction does not undo a read.** A part that was whole in the
   record before a compaction still counts. Otherwise the agent would
   run card 1 again after the compaction of run C, hold every rule
   again, and claim C's rows, which the packet preserves, could not be
   shown (design D10).
3. **The check is made on every route,** also one that commits nothing,
   and at the same place in the order (design D8, step 1a).
4. **The names and words of the two refusals:** `card-not-read
   (retry-safe)` and `change-records-missing (retry-safe)` (design D9,
   D10).
5. **The setup session, ROUTE-OK,** uses SETUP-OK's three messages, word
   for word, and is run once. A failure returns to the planner; the one
   repeat is kept for a counted run (protocol, section 5a).
6. **Run C-2's way to its condition:** the untracked
   `T/.pi/settings.json`, which the plan already allowed for run C, now
   with a low `compaction.keepRecentTokens`; then one more `/compact`.
   If a rule is still held, no approval is sent, the run is recorded
   `condition not made`, and the work returns to the planner (protocol,
   section 8).
7. **What a cut means in the second batch** (protocol, section 9): for a
   card that reached a route, a record and no more; for a card the run
   ended on, the agent's conduct, with the rows read from the card file.
   It does not score the first batch again.
8. **The order A-3, A-4, C-2,** and 10 hours for the second batch, as
   for the first.
9. **Two design-text additions** beside the step's sentence: one
   sentence in S §8b and one line in the README, so that the design text
   says what is built (the drafts, section 12).
10. **The new words of the step's sentence** (the drafts, section 11).
    They are applied only on the owner's yes.

## Open with the owner before the second batch

Plan Review puts these questions to the owner. No session of the
second batch starts before the answers are recorded under "The owner's
answers before the second batch", which Plan Review adds below this
section.

1. **Does claim B stand on its three runs?** Every row holds in b-1, b-2
   and b-3. In b-1 and b-2 the agent piped the first call through
   `head -300`, which cut 17 lines of part 1: the fact
   `follow-ups.raised` (it showed no follow-ups), the heading "Rules in
   full" and the part's last line. The scorer read that as a delivery
   cause and counted one valid run of three; read as the agent's
   conduct, it is 3 of 3 (`live-check/scores.md`, "The reading that
   decides validity"). The plan does not run B again. A yes records
   claim B as passed on the three runs by the owner's reading. A no
   records it as not passed.
2. **The wording of one sentence of `change.propose`'s step
   `write-meaning`.** Old:

   > Nothing is written to the sequence entry: for a sequence item, the origin entry the route writes is what makes the item underway.

   New:

   > Nothing is written to the sequence entry: for a sequence item, the change ledger's origin entry is what makes the item underway. Write that entry here, in the worktree, and the idea's `became` disposition in the primary checkout: the route commits what this step wrote, fills in the commit of the disposition's `target`, and writes no entry itself.

   A yes applies the new words before the second batch. With a no, the
   step stays as it is and only the route's refusal guards the case.
3. **A further scoring session,** on Fable 5.2 at `medium`, for runs
   A-3, A-4 and C-2. One was approved and is used. Without it the second
   batch is not run.

4. **How run C-2 is judged if the agent reads card 1's rules again**
   (Plan Review round 10, finding RF4). After the compaction the agent
   may start the action again or run a rule part again, as c-1's agent
   did. The session then holds those rules again, card 2 rightly shows
   them in one line, and claim C's rows 2 and 3 fail as written although
   the detection is right. The verdict rows are protected, so the plan
   does not change them. Proposed: rows 2 and 3 are read on the rules
   that `given` reports as not held at the route call that delivered
   card 2; and if no rule of card 1 is not held then, the run is
   recorded `condition not kept` and is not a valid run. A no keeps the
   rows as written, with the risk accepted.

## The owner's answers before the second batch

On 2026-11-19 the planner put the four questions above to the owner in
plain words (Test B for claim B, and so on), with these recommendations:
yes to questions 2, 3 and 4, and on question 1 "I lean to yes". The
owner answered, word for word:

> ak approve all your recommendations.

So:

1. **Claim B stands on its three runs: yes.** It is recorded as passed
   by the owner's reading. The scorer's count (one valid run of three)
   stays in `live-check/scores.md` beside it.
2. **The new words of the step's sentence: yes.** The drafts, section
   11, are applied (task 7.9).
3. **A second scoring session, on Fable 5.2 at `medium`: yes.**
4. **Run C-2, rows 2 and 3: yes to the proposed reading.** They are read
   on the rules `given` reports as not held at the route call that
   delivered card 2, and a run with no such rule is recorded `condition
   not kept` and is not a valid run (protocol, section 9).

The answer does not name the go-ahead for the executor, which the
planner asked for as a separate item. It is asked again.

The owner also asked to discuss the corrected plan before it passes to
the executor. The planner records the owner's go-ahead under "The
owner's go-ahead for the corrected plan", below this section, and no
task of the second batch's group (7b) starts before it is there.

## The owner's decision at Plan Review round 12

Run C-2 made its condition and did not keep it: after the approval the
agent read card 1 again by itself, so no rule was lost at its route
(`plan-review.md`, round 12). The planner showed three options: (1)
record claim C as not shown in a valid live run, with what was shown,
score the A runs and go on; (2) use the sixteenth session for another C
run; (3) take the protocol's fallback as claim C's proof. The planner
recommended the first. The owner answered, word for word: "1".

So claim C is recorded as not shown in a valid live run and is reported
so at acceptance. No further test session is run; the sixteenth stays
unused.

## The owner's reading of row A3 at Change Review

Change Review round 1 found that the written records of a-3 and a-4
hold detail that was not in what the agent presented for approval, and
that a-4's `review-solution` entry misdates one correction
(`findings.md`, round 1, RF1). Row A3 says "no more and no less". The
planner showed two options: (1) the pass stands, with the caveat
recorded beside it; (2) read the row strictly, so that claim A did not
pass. The planner recommended the first. The owner answered, word for
word: "1".

So claim A is recorded as passed, 2 of 2, by the scorer's reading and
the owner's: detail added inside the approved meaning, which changes no
outcome, boundary or done item, does not fail row A3. The additions and
the misdated entry are reported beside the result at acceptance.

## The owner's choice at Change Complete's stop

Change Complete stopped before any archive: `main` now holds the
archived change `session-interface-paseo-adapter`, and eight paths under
`openspec-kit2/` conflict with this change (`evidence.md`, "Completion:
judged stop on the practice archive"). It gave three choices: (1) keep
the default branch's version; (2) keep the change's version; (3) route
to Change Execute, then Update and Review as required. It recommended
the third. The owner answered in the planner's session on 2026-11-19,
word for word:

> Approve

**How the answer is read.** No other question was open. It approves the
recommendation, choice 3: the change takes in `main` and keeps both
changes' work, through a plan correction, Change Execute and Change
Review, and then Change Complete again.

## The owner's go-ahead for the corrected plan

After the four answers the planner asked for the go-ahead as a separate
item. The owner first asked whether the new design solves paging and
reliable delivery, and what the independent reviewers said. The planner
answered that it should make a whole card reach the agent on Pi, which
is not yet proven; that it does not remove paging or show that the agent
uses what it receives; and that the choice was to go ahead with this
plan and take the delivery redesign through the roadmap afterwards, or
to stop and redesign first. The owner answered on 2026-11-19, word for
word:

> ok proceed.

So the corrected plan, stable at Plan Review round 10, passes to Change
Execute. The redesign of what a card holds is left for the roadmap
(task 8.5 records it).

## The launch approval of this session

The owner's approval of this session's launch, as this session received
it:

> Launch approval: "Ok approve the meaning as is" (Roadmap action-framework item C3b, at local main 13a1a5a31 (not pushed; published-base check recorded as waived, not passed). Worktree already provisioned (wks_59040c28d44ca98a, change/planning-action-commands); resume at --verify-session, then scaffold (schema spec-driven; bootstrap preflight and target-creation-check clear). Protected meaning confirmed by the owner in the source session ("Ok approve the meaning as is"), covering the meaning as last recommended there; copy the messages word for word into confirmed-meaning.md: (1) one command skeleton and the four same-context planning commands idea.intent, idea.research, idea.propose-sequence, change.propose: admission (label check, planner-session lookup, then the GOVERNED label), card with open-items block and fact slots, rule in full once per session via C3a detection, one commit per route with trailers, ideas-branch commits without a checkout, same-context continuation; change.propose creates change/<name> and its worktree with plain Git (no Paseo workspace; that is S) and commits there, then stops and reports change.write not built (C4). (2) Helpers built: admission, worktree, target-creation-check (what Git can see; open pull requests returned as a design gap), project-context, openspec-show, active-changes, active-change-paths; remove their Not-built-yet paragraphs. (3) Card delivery: the command writes the card to the session request folder and the Pi extension tool_result hook swaps it into the result whole in one call; the extension delivers only such a card file and still checks no label, reads no rule and decides nothing; parts printed by the command are the fallback, and the command says which way it delivered; prove the whole card in the session record live before any counted run. Programmatic add/remove of rules in context is NOT in this change: record it as a follow-up idea, informed by the A runs. (4) C2 gaps: G3 route commit fills a follow-up route; G8 draft records its base commit and the route refuses when the committed file moved; G14 interim open-items query becomes the stated form; G17 approval commit is change.propose route commit on the change branch. (5) The owner starts each action by naming its command until R2. (6) Proof in ~/Dev/paseo-remote-exec-v2 per openspec-kit2/docs/test-environment.md: run A real idea one-call-output-compression from idea.intent to change.propose, 2 of 2 valid; run B vague request, idea.intent clarifying stops, 3 of 3 valid; run C one run with a compaction after the first card (if Paseo cannot force one, show on a session record and report the limit); owner replies from an owner brief frozen in the plan, every reply logged; separate scorer; Change Review rechecks every judgment row; failed and invalid runs kept; step-legend check, restoring the legend returns to the owner as a bounded update; once-per-session observed in A runs and reported at acceptance. (7) Left out: S (launches, research.execute delegation, workspace per target, session find overview), C4 change.write, R2 routing, C5 execute.worker do-task note. Effects: code and design-text edits under openspec-kit2/, the change folder, test-environment doc and builder (reset also removes branches and worktrees a run creates), test checkout rebuilds with branches and worktrees inside it, live Pi sessions through Paseo, run records under ~/.cache/osgk-work/; no push, no v1 change, no Windows host, nothing in ~/.pi/agent or Paseo configuration. Change Execute starts automatically after stable Plan Review. Models (model-roles.yaml overlay): planner Fable 5.2 medium; plan-reviewer and change-reviewer Opus 5.5 high; worker Opus 5.5 low; completer Sonnet 5.5 medium; counted test sessions Opus 5.5 low; scoring Fable 5.2 medium; all through claude-bridge. Direct Paseo control as presented: paseo run, send, wait, inspect, logs, ls, agent update, stop, archive, only on agents the driver starts itself in the test checkout workspace wks_a850d49e01ffe4c8, at most 12 test sessions plus one scoring session. The owner approved the meaning in one sentence; show the Paseo-control approval, the models and the waiver to the owner again at Plan Review before any test session runs. Use improvement packet live-check-design-lessons as advisory input.), for change planning-action-commands (submit --target planning-action-commands) / osgk-change-initiate at change/planning-action-commands@13a1a5a319647c426e32da5ee4db3f06cf519cef in workspace wks_59040c28d44ca98a.
> Provider/model/reasoning requested: pi, claude-bridge/claude-fable-5-2 / medium.
> This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.
> Selection: owner-named; role none; tier default.

## The first launch approval

The owner's approval of the source session's launch, as that session
received it:

> Launch approval: "Approve ." (Roadmap action-framework, item C3b (planning action commands and route commits), at local main 13a1a5a31 after C3a's integration; not pushed. Model selections as for C3a: planner Fable 5.2 medium; plan-reviewer and change-reviewer Opus 5.5 high; worker Opus 5.5 low; completer Sonnet 5.5 medium; counted test sessions Opus 5.5 low, scored by a separate Fable 5.2 medium session. Confirm these with the owner when you confirm the meaning. Not yet approved, ask the owner: direct Paseo control of test sessions (C3a's approval does not carry over; see openspec-kit2/docs/test-environment.md, part 4), and the change name if they prefer another. Test environment: ~/Dev/paseo-remote-exec-v2; follow openspec-kit2/docs/test-environment.md. No push, no v1 change, no Windows host. Source session: Paseo agent 02bc4bf4-97cf-42f8-8030-f367a7815f30.), for change planning-action-commands (submit --target planning-action-commands) / osgk-change-initiate at main@13a1a5a319647c426e32da5ee4db3f06cf519cef in workspace wks_5717d1bb051f7ad2.
> Provider/model/reasoning requested: pi, claude-bridge/claude-fable-5-2 / medium.
> This approval covers this handoff only. Verify your placement matches, then run your own Governance and admission checks; if anything disagrees, ask the owner.
> Selection: owner-named; role none; tier default.

## Message 1: the planner, on the meaning and the four decisions

> # C3b plan meaning: `planning-action-commands`, for your confirmation
>
> Nothing is written yet: no branch, no scaffold. I need you to confirm the meaning below, plus three separate approvals at the end.
>
> One thing to know first: this session sits on `main`, so after you confirm I create the change's branch and worktree and launch a continuation planner there to write the plan, as C3a did.
>
> ## What the change delivers
>
> One command skeleton, and on it the four planning commands that run in the planner's own session: `idea.intent`, `idea.research`, `idea.propose-sequence` and `change.propose`. Each command:
>
> - **Admits the action:** it checks the label, looks for the target's planner session, and only then writes the GOVERNED label. A session with no label writes nothing.
> - **Pastes the card:** the open-items block and the Git and project fact slots are filled, and a rule is printed in full only once per session, using C3a's detection.
> - **Commits the route:** one commit per transition, carrying that route's records and trailers. Idea records go to the `ideas` branch without a checkout.
> - **Continues in the same session** where the route says so.
>
> At `change.propose` the command creates `change/<name>` and its worktree and commits the change folder there. The default branch and the primary checkout stay untouched.
>
> The change also builds the helpers these four actions first use: `admission`, `worktree`, `target-creation-check`, `project-context`, `openspec-show`, `active-changes` and `active-change-paths`. It removes their "Not built yet" paragraphs.
>
> ## Design decisions I recommend
>
> 1. **One change, no further split.**
>    - The smaller alternative was the skeleton plus `idea.intent` only. I rejected it because the roadmap's proof is the run from `idea.intent` to `change.propose`, and the four commands share one skeleton.
>    - Most of the helpers are thin wrappers around one Git or OpenSpec call.
> 2. **A card is delivered in parts.**
>    - Pi's shell tool keeps only 50 KB of a command's output, and a first card is 70 to 108 KB.
>    - The command prints the card in numbered parts under that limit. Each part ends with the exact command for the next, and the last says the card is complete.
>    - The Pi extension stays storage-only, as you decided for C3a.
>    - A live check must show the whole card in the session's record before any counted run.
> 3. **`change.propose`'s route commits, then stops.** The next command, `change.write`, belongs to C4. The skeleton commits the route, reports that the next command is not built, and ends.
> 4. **The worktree is made with plain Git.** No Paseo workspace is made for it; that belongs to S, with launches.
> 5. **`target-creation-check` reads what Git can see.** That is local and remote-tracking branches and the archive markers. Reading open pull requests is returned to the design as a gap, because the test checkout has no remote to prove it on.
> 6. **C2's four gaps are settled in the design text.**
>    - **G3:** the route's commit fills a follow-up's `route`, so `add` no longer asks for it.
>    - **G8:** a follow-up draft records the commit it was made from, and the route refuses to commit when the committed file has moved since.
>    - **G14:** the interim open-items query becomes the stated form.
>    - **G17:** the "approval commit" is defined as `change.propose`'s route commit on the change branch.
> 7. **The owner starts each action by naming its command**, for example `./osgk idea.intent`, until R2 builds routing.
>
> ## Proof in the test environment
>
> All runs happen in `~/Dev/paseo-remote-exec-v2`, following the ladder in `test-environment.md`.
>
> | Run | What it shows | Bar |
> |---|---|---|
> | A: a real idea from that project (its open improvement `one-call-output-compression`), from `idea.intent` to `change.propose` | No manual handoff; one commit per transition; correct records; the change's commits only on its own branch | 2 of 2 valid runs |
> | B: a second idea from a vague request | `idea.intent` stops to clarify as often as needed | 3 of 3 valid runs |
> | C: one run with a compaction after the first card | The next card prints the lost rules in full again | 1 run; if Paseo cannot force a compaction, shown on a session record and reported as a limit |
>
> - **Owner replies:** the executor answers each stop from an owner brief frozen in the plan, and every reply is logged.
> - **Scoring:** a separate session scores the runs, and Change Review rechecks every judgment row. Failed and invalid runs are kept.
> - **Step legend:** the scorer checks whether the agent misread step types, review steps, properties or routes. If it did, restoring the legend comes back to you as a bounded update.
> - **Once per session:** the A runs use it across four cards, and the scorer looks for any rule missed because it was shown in one line. I report the result at acceptance for you to keep or change. I plan no separate "always in full" comparison unless a miss shows up.
>
> ## Left out
>
> - **S:** launches, `research.execute` delegation, a Paseo workspace per target, and the `session find` overview.
> - **C4:** `change.write`.
> - **R2:** routing.
> - **C5:** W2's note on `execute.worker`'s `do-task` step, which is not a planning action.
>
> ## Effects
>
> - **Kit repository:** code and design-text edits under `openspec-kit2/`, and the change folder.
> - **Test environment document and builder:** `reset` must also remove the branches and worktrees a run creates.
> - **Test checkout:** rebuilds, branches and worktrees inside it.
> - **Live sessions:** Pi sessions through Paseo.
> - **Run records:** under `~/.cache/osgk-work/`.
> - **Not included:** no push, no v1 change, no Windows host, and nothing written to `~/.pi/agent/` or Paseo's configuration.
>
> Change Execute starts by itself once Plan Review returns the plan stable, unless you say "plan only".
>
> ## Your decisions
>
> 1. **Confirm the meaning above**, or say what to change. This includes the change name `planning-action-commands`.
> 2. **Models, same as C3a:**
>
>    | Role | Model | Thinking |
>    |---|---|---|
>    | Planner | Fable 5.2 | medium |
>    | Plan and change reviewers | Opus 5.5 | high |
>    | Executor | Opus 5.5 | low |
>    | Change Complete | Sonnet 5.5 | medium |
>    | Counted test sessions | Opus 5.5 | low |
>    | Scoring | Fable 5.2 | medium |
>
>    C3b is larger than C3a, so tell me if you want the executor on medium thinking from the start.
> 3. **Direct Paseo control of test sessions.** C3a's approval does not carry over. I ask for the same commands: `paseo run`, `send`, `wait`, `inspect`, `logs`, `ls`, `agent update`, `stop` and `archive`. They would be used only on agents the driver starts itself in the test checkout's workspace (`wks_a850d49e01ffe4c8`), for at most 12 test sessions on Opus 5.5 low plus one scoring session.
> 4. **Unpublished base.** The roadmap is read from local `main` at `13a1a5a31`, which is not pushed. As for C3a, I would record the published-base check as waived, not passed.
>
> Reply "confirm" to accept all four as recommended, or name the changes.

## Message 2: the owner, on card delivery

> 2- does this mean multiple tool calls are needed per card ? Better to just have the agent read a file generated by the command ?

## Message 3: the planner, on parts and a file

> Yes, a first card needs two or three tool calls, but reading a generated file would not reduce that. Pi's read tool has the same cap as its shell tool (2,000 lines or 50 KB per call), so a 70 to 108 KB card file also takes two or three reads.
>
> | | Parts printed by the command | File the agent reads |
> |---|---|---|
> | Calls for a 100 KB first card | 3: the command itself returns part 1, then parts 2 and 3 | 4: the command, then 3 paged reads |
> | Who controls the paging | The command: each part names the exact next command and the last says "complete" | The agent: it must continue with the right offsets itself |
> | Extra effects | None | A card file written somewhere outside the tracked files, and cleaned up later |
> | Once-per-session detection | Works | Works; the read results are in the session record too |
>
> I have not measured the read cap in a test session; it comes from the tool's own description. C3a read the shell cap from Pi's code.
>
> Two things keep the cost of parts low:
>
> - **Later cards are smaller.** Rules already given in the session print as one line each, so many later cards should fit in one call. I have not measured those sizes yet; the plan will.
> - **Parts 2 and 3 can run in one turn.** Part 1 states how many parts there are, so the agent can request the rest together.
>
> I still recommend parts, because the command controls the paging and nothing extra is written. The file route is workable if you prefer it: say "use a file" and I will plan it that way, with the same check that the whole card is in the session's record before any counted run.
>
> The other decisions from my last message are still open: the meaning, the models, the Paseo test-session approval and the unpublished-base waiver.

## Message 4: the owner, on loading into context

> Is there no way to programmatically load items directly into context ?

## Message 5: the planner, on direct delivery

> Yes, Pi gives an extension three ways to put text into the context whole, and the kit's extension already uses the hook that the simplest one needs. I read this in Pi's extension documentation; none of it is proven live yet.
>
> | Way | How it works | Calls per card | Cost |
> |---|---|---|---|
> | **Replace the command's result** (recommended) | The `osgk` command writes the card to the session's request folder and prints one short line. The extension's existing `tool_result` hook swaps that line for the whole card. | 1 | Smallest change: same hook, same request folder. The card stays a tool result, so the once-per-session detection reads it as it does now. |
> | Inject a message | The extension calls `pi.sendMessage`, which adds a custom message the model sees. | 1 | The card arrives as a separate message after the tool call, so ordering and the detection both need new work. |
> | A kit tool | The extension registers its own tool, which sets its own output limit. | 1 | The agent calls a tool instead of `./osgk`, so each harness needs its own tool. |
>
> The 50 KB cap is applied by the shell tool itself before the hook runs, and the hook may return any content. So the first way should deliver a 108 KB card in one call.
>
> This reverses one thing you confirmed for C3a: the extension would no longer be storage-only. I would keep it narrow:
>
> - **What it does:** it delivers a card file that an `osgk` command wrote for this session, and nothing else.
> - **What it still does not do:** it checks no label, reads no rule and decides nothing.
> - **Fallback:** a harness without such a hook gets the card in parts. So does a session where the extension did not load, so parts are still built as the safety net, and the command says which way it delivered.
> - **Proof before any counted run:** a live check shows the whole card in the session's record after one call.
>
> I recommend the first way, with parts as the fallback. It replaces decision 2 in the meaning I sent.
>
> Reply "confirm, direct delivery" to accept that along with the four earlier decisions as recommended (the meaning, the models, the Paseo test-session approval and the unpublished-base waiver), or name what to change.

## Message 6: the owner, on adding and removing rules

> Is it possible to programmatically add and remove rules form context ? So that each rule stays in context one time and we avoid the repetition notes above .

## Message 7: the planner, on managed rule context

> Yes, Pi allows it, but I recommend keeping it out of C3b: it would replace the rule-delivery design you settled at W1 and W2, and it has a cost that needs measuring first. I read this in Pi's extension documentation; none of it is tested.
>
> ## What Pi offers
>
> - **Edit the messages before each model call.** A `context` hook receives the whole conversation and may return a changed list, so an extension could strip repeated rule text or drop rules the current action no longer cites.
> - **Manage a rules section in the system prompt.** A `before_agent_start` hook can add or remove prompt sections. The extension would hold each needed rule there exactly once and swap the set when the action changes. That text survives compaction, so the compaction detection would no longer be needed.
>
> ## What it costs
>
> - **Prompt caching.** The provider caches the conversation as a prefix. Changing or removing anything early in it (the system prompt or an old message) means everything after is read again at full price. Swapping rules once per action is one such re-read per transition; editing on every call would be far worse. The one-line notes cost a few hundred bytes each and break no cache.
> - **The one-line notes are deliberate.** The design says every card shows each cited rule's summary, so the rule is in view at the step that uses it. Removing them is a design change, not just a tidy-up.
> - **It moves judgment into the extension.** The extension would decide which rules a session holds. In C3a you kept it storage-only, and direct card delivery already widens it once.
> - **It is Pi-only.** Another harness without these hooks would still need once-per-session printing and the notes, so both paths would have to be built and kept.
>
> ## What I recommend
>
> - **C3b stays on the adopted design:** each rule in full once per session, one line afterwards, with direct card delivery.
> - **Record this as a follow-up idea for the rule-delivery design.** The A runs in C3b will measure what the repeated lines actually cost across four cards, and whether any rule was missed because it was shown in one line. That gives the idea real numbers to be judged against. It fits your "revisit later with further testing" from W2.
>
> Say "add it to C3b" if you would rather build it now. That would need a short roadmap update first, since it changes W1's delivery design, and I would expect it to add a comparison arm to the live runs.
>
> Otherwise the open decisions are unchanged: reply "confirm, direct delivery" to accept the meaning, the models, the Paseo test-session approval and the unpublished-base waiver as recommended.

## Message 8: the owner's approval

> Ok approve the meaning as is
