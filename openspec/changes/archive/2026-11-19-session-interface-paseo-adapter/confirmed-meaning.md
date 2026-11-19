# Confirmed meaning: session-interface-paseo-adapter

This file keeps, word for word, what the owner was shown and what the
owner answered before this plan was written. The plan's other files refer
to it. The planner's messages are quoted without their closing status
footer.

## Where it comes from

- **Roadmap:** `action-framework`, item **Sa** ("The session interface and
  the Paseo adapter"), at `main@3c65c378a1b04342afbb7ab4a0afae8631e58a1c`,
  which equals `origin/main`.
- **Source session:** Paseo agent `3c2cf5f0-0fe3-4879-b683-40e060860fdb`
  (Pi session `01a1f1bd-7c3b-719e-a47e-91cbf49c7d12`), 2026-11-19. It ran
  the roadmap update that split item S into Sa and Sb, the failure survey
  and the preview below, and then launched this planning session.
- **This planning session:** Paseo agent
  `08638665-fa75-4c50-a7a1-0ca1bc334de8`, in workspace
  `wks_ed920cbcab84a3a2`, started by the kit's session helper under the
  owner's launch approval (message 6).

## What the confirmation covers

Message 5 is the preview. Message 6 approves it and includes both gap
fixes, as the preview recommended. As the preview says, the approval
covers writing the plan, its review, and execution of the reviewed plan
inside the stated effects. It starts nothing before Plan Review returns
the plan stable.

The stated live-run effects are those of message 5: at most 25 short
test sessions on Sonnet 5.5 low and one scoring session; direct `paseo`
commands only on agents and workspaces the executor creates in the test
checkout's project; workspace archiving on a test workspace only.
Decisions 2, 12 and 13 below go beyond them. They are not covered until
the owner says yes to them at Plan Review.

## What the planner decided after the confirmation

These decisions were made while writing the plan and at Plan Review
round 1, before the owner saw them. Decisions 2, 12 and 13 add effects
beyond those of message 5. Each of the others is inside the confirmed
outcome. Plan Review showed them to the owner, who agreed to all of them
on 2026-11-19 ("The owner's answers at Plan Review" below).

1. **A test checkout of its own.** Change `planning-action-commands`
   (C3b) is running its live sessions in the existing test checkout and
   resets it between runs. This change builds a second one,
   `~/Dev/remote-exec-sessions`, from the same snapshot, with its own
   Paseo project (design D10). It is "the test checkout" of the approved
   effects. The probes that come before the build also run in it.
2. **A baseline checkout for today's helper.** The comparison "on the
   same launches" needs today's helper in a project that is not this
   repository. The plan clones the hosted project at the snapshot commit,
   where the installed helper is byte-identical to today's, into
   `~/Dev/remote-exec-baseline`, with its own Paseo project (design
   D11). It is a second Paseo project, with direct `paseo` commands on
   at most five sessions there, which the effects of message 5 do not
   name. The owner agreed at Plan Review.
3. **How the two gap fixes are carried.** A packet that cannot be
   delivered now is left as a file in the receiving session's request
   folder, which change `v2-session-and-test-environment` built, and the
   kit's Pi extension delivers it when that session's turn ends. The
   roadmap rules out an inbox. This is a retry of one delivery, kept in
   temporary files, with no list, no display and no operation of its own;
   the record stays the commits (design D7).
4. **When a stopped session tells its caller.** Only for a turn that a
   packet of the interface started, so a session the owner is typing in
   does not message its starter after every answer. Not from a planner
   session, not when the session made a return in that turn, and not
   while its caller is waiting for it (design D7).
5. **A new result name, `queued`,** for a return or a notice that waits
   for the end of the receiver's turn (design D7; the drafts, section 3).
6. **`start --from-follow-up` is left to Sb.** It starts a planner session
   for another target from a follow-up, which is the planner-session work
   that the roadmap gives to Sb. In this change the option is refused as
   not built (design D4).
7. **Where the adapter setting is kept (gap G1):** the key
   `session-adapter` in the same layered settings file that holds
   `launch-approval`. With no value set, the adapter is detected as today
   (design D2).
8. **A session that stored no state (gap G2):** `start` stores the state
   before the packet is delivered, and the extension stores a state with
   the reference alone when a session begins with none (design D8).
9. **The changes underway, for the overview.** The helper
   `active-changes` is C3b's and is not on this branch. The overview
   reads the ideas and changes underway through the library that change
   `build-ledger-layer` built, which that helper also uses (design D5).
10. **The default branch of a test checkout.** `start` needs a default
    branch it can prove, and a test checkout has no remote. The fixture
    gives the test checkout a bare remote of its own on this host. A
    project with no remote at all is refused by `start`, as the design
    text says (design D4, D10).
11. **Models nobody named.** The planner first proposed this host's
    configured pairs for Change Review, Change Complete and the scoring
    session. The owner asked why they differed from the last change's.
    They are now the pairs of change `v2-session-and-test-environment`,
    which the owner agreed to at Plan Review ("Models" below).
12. **One test session runs `paseo run` itself.** Paseo records which
    session started another only when an agent starts it. To prove that
    part of the layout before building on it, the parent session of
    probe 2 runs `paseo run` once, in the test checkout's project.
    The effects of message 5 name commands the executor runs. The owner
    agreed at Plan Review.
13. **How the scoring session is started.** Through today's helper, from
    this change's worktree, as a work session of this change. The
    owner had approved the session and had not seen the route, and
    agreed to it at Plan Review.
14. **A session with the profile `reviewer` is left to C4.** It needs
    read-only tools and the collection of its result, which are reviewer
    dispatch (Plan Review round 1, Review Finding 1; design D4).

## Named gaps for the owner

The roadmap says that a failure mode the design leaves open goes to the
owner as a named gap before the plan is frozen. After the two gap fixes,
[`failure-catalogue.md`](failure-catalogue.md) leaves three open. Plan
Review put them to the owner, who agreed to leave them open as recorded.
N1 and N2 are noted for after cutover (proposal, "Notes for the Roadmap
Develop lane"):

- **N1. A session whose process dies tells nobody.** The notice of gap
  fix 1 is sent by the session's own process when its turn ends. A crash,
  a kill or a host restart sends nothing. The caller learns of it from
  `wait` (`failed`), from the overview, or at the owner's next message.
- **N2. A queued packet does not survive a restart of the host.** It is
  kept in temporary files. The result is still in the records, and is
  picked up at the owner's next message, as the adopted text says.
- **N3. A session the owner opened by hand has no caller to tell.** When
  it stops, nothing is sent. The overview shows its state and last reply.

## Models

- Planning (Change Initiate, Change Update):
  `claude-bridge/claude-fable-5-2`. The owner named no reasoning level;
  `medium` is used, as in change `planning-action-commands`.
- Plan Review, with its isolated Stage 1:
  `claude-bridge/claude-opus-5-5` at `high`.
- Change Execute: `claude-bridge/claude-opus-5-5` at `low`.
- Change Review, with its isolated Stage 1:
  `claude-bridge/claude-opus-5-5` at `high` (the owner, at Plan Review).
- Change Complete: `claude-bridge/claude-sonnet-5-5` at `medium` (the
  owner, at Plan Review).
- Live test sessions: at most 25 short sessions on
  `claude-bridge/claude-sonnet-5-5` at `low` (message 5, "Live-run
  effects"), and at most 4 more in the baseline checkout on the same
  pair (the owner, after the escalation of task 9.5; see the last
  section).
- The scoring session: `claude-bridge/claude-fable-5-2` at `medium` (the
  owner, at Plan Review).

## The owner's answers at Plan Review, 2026-11-19

After round 2 the planner asked four things: the three effects beyond
message 5 (decisions 2, 12 and 13); the scoring session's pair; the
pairs for Change Review and Change Complete; and whether to leave the
named gaps N1 to N3 open. It proposed this host's configured pairs.

The owner answered: "Last time scoring session was fable. I think. Why
are we going to opus . Zz explain why you are suggestin diffent models ,
also for chnage review . Why failure modes stay open".

The planner explained that the configured pairs were a fallback with no
reason of quality or cost behind them, and recommended the pairs of the
last two changes instead: Fable 5.2 `medium` for scoring, Opus 5.5
`high` for Change Review and Sonnet 5.5 `medium` for Change Complete. It
explained that the three gaps are limits of a fix that runs inside the
session's own process with no background service, and recommended
leaving them open, with N1 and N2 noted for after cutover. It asked
again for a yes or no to the three effects.

The owner answered: "Agree to all".

That answer covers the three effects, the three pairs as recommended,
and leaving N1 to N3 open.

## The launch approval

The session helper recorded the owner's words for this session's launch
as: "Approve . And use fable 5.2 for planning , opus high for plan review
and opus low for execution". The owner typed "Appprhe"; the source session
read it as "Approve" (message 6).

## Message 1: the owner

2026-11-19 02:58 UTC.

> Start roadmap item S in the action framework .

## Message 2: the owner, on the split

2026-11-19 03:01 UTC.

> Agree to split

## Message 3: the owner, on today's helper

2026-11-19 03:07 UTC.

> I find that the helper in today’s kit has issues sometimes the agent cannot seem to start or pass off a session . Not able to send messages consistently across sessions.9’ often worker agents just stop and I have to prompt the planner …. Very clunky . Is that going to be addressed ? May be helpful  as part of the plan to gather evidence od all the failed session transitions and usenrivehrad caused by that in the direct kit to anticipate and address failure mode proactively

## Message 4: the planner, on the failure survey

2026-11-19 03:08 UTC.

> Yes, and your suggestion improves the plan: I would add a failure survey of today's helper to Sa. As the roadmap is written, S only promises "no more owner steps and no more failed launches than today's helper", which is too weak a bar if today's helper is the problem.
>
> ## What the design already addresses
>
> - **Starts that fail or are uncertain:** `start` checks the whole call first, refuses with every problem and a corrected call, and returns the packet so you can start the session by hand.
> - **Messages between sessions:** `send` and `return` are the only two ways to reach an existing session, each with a defined result when delivery fails (`not-delivered`, `left-in-records`).
> - **Returns to the wrong place:** `return` finds the planner from the target's commits, not from the caller's folder, and names a self-return instead of reporting "planner busy".
>
> ## What it does not clearly address
>
> A worker that simply stops is the weak spot. The design has `wait` report `stalled` after five minutes without progress, but only while the caller is waiting. If the planner is not in a wait, nothing wakes it, and the rule text says "there is no live feed". So the case you describe, where you have to prompt the planner, could survive into v2. I have not confirmed this against the full rule text; the survey would settle it.
>
> ## What I propose to add to Sa
>
> 1. **A failure survey during Sa's planning, before the plan is written.** It reads the Pi session records on this host, the archived fix changes for the helper, and the open improvement packets.
> 2. **A failure catalogue in the change.** For each failure mode it gives how often it happened, what you had to do by hand, and whether the adopted design prevents it, reports it with a recovery, or leaves it open.
> 3. **A stronger proof for Sa.** Each catalogued failure mode is either shown handled in a live run or check, or returned to the design as a named gap for your decision. This replaces "no worse than today's helper" as the bar.
>
> A first rough pass shows there is material to work from. Of 3,390 Pi session files here, 1,943 mention a helper call; 300 mention `planner-busy`, 311 `planner-not-found` and 93 `review-timeout`. These count files containing the word, not confirmed failures, so the real survey has to read the actual command results. The helper has about 40 distinct failure codes.
>
> The survey covers this host only. Sessions on your Windows laptops are not included unless you ask for that separately.
>
> ## Decisions for you
>
> 1. **Approve the roadmap update with this addition to Sa** (the survey as planning input, the catalogue, and the stronger proof). The rest of the preview is unchanged.
> 2. **Publication:** publish to `origin/main` and remove the roadmap branch afterwards, or say "local only".
> 3. **Leftover branches:** release the five merged branches listed earlier, or name the ones to keep.

## Message 4a: the owner

2026-11-19 03:10 UTC.

> Approve

## Message 5: the planner, with the survey's results, the two gaps and the plan

2026-11-19 03:17 UTC.

> The roadmap update is published, and the failure survey you asked for is done. Sa's plan is not written yet: I need your answer on two gaps the survey found and your approval of the plan's meaning below.
>
> ## What is done
>
> - **Roadmap:** item S is now Sa and Sb, and Sa begins with the failure survey. It is on `main` and `origin/main` at `3c65c378a`, and the roadmap branch is removed.
> - **Leftover branches:** the five merged branches are deleted. The tips are in my earlier message if you ever want one back.
>
> ## What the survey found
>
> I read all 3,393 Pi session records on this host (7 August to 19 November); today's helper started 2,269 of them. The counts are approximate, because about a quarter of the helper calls had their output piped or cut and could not be classified.
>
> | Failure | How often | Does the v2 design fix it? |
> |---|---|---|
> | **A worker ends its turn and tells nobody** | 204 of 787 executor sessions (26%) ended with nothing delivered onward: about 98 said "Complete", 45 waited for an approval in their own session, 22 were blocked, and 28 errored or were aborted | **Partly.** A worker's question now goes to the planner through a route. A session that just stops without taking a route still wakes nobody |
> | **A return does not reach the planner** | 36 of about 145 returns (1 in 4): 21 planner busy, 11 planner not found, 2 ambiguous, 2 wrong worktree | **Partly.** Finding the planner from commits fixes the last three. A busy planner still gets nothing until your next message |
> | **A start is refused for something in the call** | about 150 of 2,900 start calls (missing identity, branch mismatch, unknown option, missing approval) | Yes. `start` derives these from Git and returns a corrected call |
> | **A start is interrupted or uncertain** | 23 interrupted or timed out, 5 uncertain | Yes. `uncertain` returns a reference to check, and waits run in ten-minute calls |
> | **The environment refuses a start** | about 25 (memory, model unavailable, workspace mismatch or duplicate) | Reported with the packet, as today; the workspace cases are fixed by one workspace per target |
> | **Review results lost or malformed** | about 15 | Reading the reply from the session record covers this; the rest is C4's |
>
> Your own messages in the records match the first two rows: "Check the executor. It stopped", "Check the worker", "Continue it stopped twice", "now fix etl change trial is stuck. I am at my wits end".
>
> The 204 include some sessions you were working in directly, so the true figure is lower; I did not separate them.
>
> ## The two gaps
>
> The adopted text says a planner picks up a result either when the harness delivers it or "at the owner's next message", and to "never count on the first". That is the behaviour you find clunky. I recommend closing both gaps in Sa:
>
> 1. **A started session that ends its turn without returning tells its caller once**, with its last reply.
> 2. **A return to a busy planner is delivered when that planner's turn ends**, instead of waiting for your next message.
>
> I would build both inside the kit's existing Pi extension, at the point where Pi reports a session has settled, so no background service is needed. Pi documents this hook, but nobody has run it for this purpose. If the live proof fails, the adopted behaviour stays and I report the gap to you.
>
> This changes adopted design text (`sessions.waiting` and the `return` operation), which is why it needs your yes.
>
> ## Sa's plan, for your approval
>
> - **Outcome:**
>   - `osgk session` gains `start`, `send`, `return`, `wait`, `close`, the `find` overview, and `branch` with its fallback.
>   - The Paseo adapter is built from today's helper, with one workspace per idea and change.
>   - The failure catalogue is kept in the change.
> - **Also built, because `start` is their first user:** the `model-roles` helper and the `launch-approval` setting.
> - **Baseline and what is routed away:**
>   - The smallest complete plan ports today's helper modules behind the interface and adds only what the roadmap item names.
>   - Routes and `research.execute` go to Sb.
>   - Reviewer dispatch goes to C4.
>   - No session graph, panel or inbox is built.
> - **Complexity kept, and why:** per-target workspaces, because you asked for one list entry per target; and the two gap fixes, because they are the survey's top failures.
> - **Files changed:**
>   - `openspec-kit2/bin/` and `pi/session-store.js`.
>   - The design text in `framework.md` and `harness-adapters.md`.
>   - The install manifest and the test environment.
>   - No kit spec changes, as in C3a.
> - **Overlap:** C3b's executor is editing five of the same files, so whichever integrates second merges.
> - **Proof:**
>   - A model-free checker covers every refusal and result.
>   - Live runs in the test environment show each catalogue row handled or returned to you as a gap.
>   - The adapter is compared with today's helper on the same launches.
>   - The Paseo list is shown to you for acceptance.
> - **Live-run effects:**
>   - At most 25 short test sessions on Sonnet 5.5 low, plus one scoring session.
>   - Direct `paseo` commands only on agents and workspaces the executor creates in the test checkout's project.
>   - Workspace archiving is proven on a test workspace only.
> - **Improvement packets:** three are inputs (`kit-work-return-across-worktrees`, `title-close-and-resume-job-workers`, `persist-isolated-review-results`). None is changed, because today's helper stays in use until cutover.
> - **Name:** `session-interface-paseo-adapter`.
>
> Your approval covers writing the plan, its review, and execution of the reviewed plan inside these effects.
>
> ## Decisions for you
>
> 1. **The two gap fixes:** include both in Sa (recommended), or keep the adopted behaviour and record them as open gaps.
> 2. **The plan's meaning and effects as above:** approve, or say what to change.

## Message 6: the owner

2026-11-19 03:19 UTC.

> Appprhe . And use fable 5.2 for planning , opus high for plan review and opus low for execution

## The owner's answer after the escalation of task 9.5, 2026-11-19

The planner reported that two of the five baseline launches, V-1 and
V-2, were not measured, because the first message named no working
mode, and that one session of the budget was left. It asked the owner
to choose: (1) allow at most 4 more test sessions in the baseline
checkout on Sonnet 5.5 low, with a first message that names the working
mode, and have the scoring session score those two rows (recommended);
or (2) accept the comparison on three launches.

The owner:

> Approve

The planner reads this as approval of the recommended choice, 1.

## The owner's answer after the escalation of group 10, 2026-11-19

The planner reported that the second run measured V-1, which passes,
and that V-2 was invalid for setup a second time. It asked the owner to
choose: (1) accept the comparison with today's helper on four of the
five launches, with V-2 shown as "not measured in the baseline"
(recommended); or (2) allow one more run of V-2.

The owner:

> approve.

The planner reads this as approval of the recommended choice, 1.

## The owner's answers at Change Review, 2026-11-19

The planner asked two things after round 1: (1) whether Human
Acceptance 1 may describe the fallback layout (two entries, no
nesting, the worker closed) in place of one entry with nested
sessions; (2) whether F's `return` may gain one clause that says the
caller names the action a fresh planner session enters.

The owner looked at the test project in Paseo and answered point by
point. On the planner's entry and the executor's entry: "yes". On the
closed worker and on no nesting: "correct". Then:

> the issue however is that by putting the name of the change in the session name and not just workspace, it is impossible to see the action/profile which is more imporant (otherise all hte sessions will be the same). probably better to show the profile and then find a way to show the current action by clicking on it or hovering over it or as a second metadata value (no idea what is possible).

> decision 2- that is apprvoed... but ideally we could fork or resume the preivous session contxt is it is not supposed to have fresh context.

The planner reads this as: yes to 1 and 2; a session's name is to show
the profile and the action first (design D14 gives the order, since
Paseo offers only the name and labels); and the wish to resume or fork
the previous planner is recorded as a design gap for Sb, not built
here.
