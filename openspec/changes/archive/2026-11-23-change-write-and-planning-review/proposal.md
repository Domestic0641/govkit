# Proposal: `change.write` and `review.planning` with the acceptance preview (item C4)

Short names are those of [`design.md`](design.md): **K** is `openspec-kit2/`, **F** is `K/framework.md`, **the base** is `main@1d08bc0d9`, **C3b**, **M3** and **Sb** are the archived changes `planning-action-commands`, `adopt-outcome-cards` and `routes-that-start-sessions`, **the gaps** are C3b's design gaps, **the marks** are the five rows `trace.mjs owner` lists under C4, and **T** is the test checkout `~/Dev/paseo-remote-exec-v2`.

## Why

K's built actions reach an approved meaning and stop there:

- `change.propose`'s route `meaning written` ends with `not-built (stop): osgk change.write is not built yet`. Nothing writes, checks or reviews a plan.
- `osgk session start --profile reviewer` refuses with "not built yet (C4)", so no isolated review can run.
- No action has been tested on re-entry: a first run, a routed correction, and a change in the records it depends on. Review routing (C6) relies on it.
- The worked examples under `K/templates/examples` still show review entries of steps M3 removed (M3 finding F5).

Item C4 is the next step of the build-out after Sb. C5 depends on it, and R2a runs beside it.

## Origin and roadmap trace

- **Roadmap:** `action-framework`, item **C4, "`change.write` and `review.planning` with the acceptance preview"** (`roadmaps/action-framework/roadmap.md` at the base). Its outcome: the `change.write` command and route with `plan-readiness` before the commit; `review.planning`'s judgments, with isolation decided by `review.isolation` through `reviewer-dispatch` and `review.worker`, then the acceptance preview and no separate execution approval unless the owner said "plan only"; the archive rehearsal ignoring `drafts/` (open item 33); automatic handoffs on every route, including the fresh-context isolated review; and re-entry experiment B2 (open item 35), with the third example run and a scenario per case, and the compaction observation from B1b.
- **Dependencies:** C3b, M3 and Sb, all complete and archived under `openspec/changes/archive/`.
- **Inputs from C3b:** the gaps G4, G7, G8, G9 and G11 (settled here), G10 and G14 (returned to C6) and G15 (returned to R2a) (`…/2026-11-19-planning-action-commands/design-gaps.md`; [`design.md`](design.md), D10).
- **Inputs from M3:** the five marks: `change.write` `read-approved-meaning` 1 and `write-plan` 8–14; `review.planning` `read-plan` 1 and 3–5; `idea.summary` 1.4. Findings F5 (the worked examples) and F8 (the three session rules in `execute-now-or-hold`).
- **Open items** of `roadmaps/action-framework-conversion/workspace/HANDOFF.md`: 33 and 35.
- **Placement:** worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/change-write-and-planning-review`, branch `change/change-write-and-planning-review`, created at `1d08bc0d9bedeff5f79e59b8d7fd71edd28e9d9f`; Paseo workspace `wks_ca9cb7fc14483191`.
- **Creation check:** clear. **OpenSpec:** bootstrap and ordinary preflight ready, OpenSpec 1.14.1; schema `spec-driven`. **Publication policy:** balanced (root `AGENTS.md`).
- **Improvement packets scanned:** the nine active packets under `improvements/bugs/` and `improvements/features/`. None is used by this plan, and none is changed. `persist-isolated-review-results` is related (D6 saves the reviewer's result before the close) but concerns today's kit. `live-check-design-lessons` is related; its lessons already shape `K/docs/test-environment.md`, which D12 follows. The other seven are unrelated.
- **Overlap:** no other change is active in `openspec/changes/`. The branch `change/routing-adapter` (R2a) has no commits beyond the base. R2a runs beside C4 and merges `main` after C4 integrates, so the two do not edit F and `K/bin/action.mjs` at once on the same base.
- **Models:** the owner approved the pairs of [`model-roles.yaml`](model-roles.yaml) with the meaning.

## Confirmed meaning

On 2026-11-21 the owner confirmed, with "Approve", the meaning, the name, the pairs, one change, and Change Execute once Plan Review returns the plan stable. The source is Pi session `01a1ffa8-5d91-7724-a63c-306c4a8b1400`: the preview in the message that begins "I've read roadmap item C4", the owner's question "And got will be reusing the same core mechanism and infrastructure as the previously developed actions for helpers and routing ?" with the reply that begins "Yes, C4 reuses the same core", the owner's "Approve opus medium for planning , fable low for review , opus low dor execution", the exchange on Fable and Opus that ends with the note "if a review misses an ordering mistake, consider more thinking", and the owner's "Approve".

> **The problem**
>
> - **Nothing runs after an approved meaning.** When `change.propose` reaches "meaning written", the route stops with "change.write is not built". There is no command to write the plan, check that it's ready, or review it.
> - **Isolated reviews can't run yet.** The new kit has no way to start one: `session start --profile reviewer` refuses with "not built (C4)".
> - **The new kit hasn't been tested on re-entry.** Re-entry is how the actions are meant to work for a first run, a routed correction and a change in the records an action depends on. It must work before review routing (C6) relies on it.
> - **The worked examples are out of date.** They still show review entries for steps that M3 removed.
>
> **Proposed outcome**
>
> 1. **`osgk change.write`.**
>    - It continues in the planner's session straight after "meaning written".
>    - It moves the session's label from the idea to the change.
>    - It checks the existing OpenSpec change before writing.
>    - It prints what the plan is written from.
>    - Its route runs a plan-readiness check before the commit. An incomplete plan is refused with the exact failure, and the agent is sent back to fix it.
> 2. **`osgk review.planning`.**
>    - It prints the planning records as they stood at the plan commit.
>    - The agent records the review's scope and depth, and the command decides whether the review is isolated, using the rules for when a review is isolated.
>    - An isolated review runs in one fresh read-only reviewer session. It uses Paseo's existing `pi-reviewer` provider, so Paseo's configuration doesn't change. The command sends the reviewer only the fixed set of inputs, waits, saves the result to a file before the reviewer session closes, checks that the repository hasn't moved, and closes the session.
>    - **"Plan passed"** needs no stop for you. It records that your approval of the meaning approves execution. Because `change.execute` isn't built until C5, the route then stops there.
>    - **"Hold"** ends the action when you said "plan only".
>    - The reply shows the acceptance preview with each task's mark and asks nothing.
> 3. **`osgk review.worker`**, the isolated reviewer's own action, which reports its findings back to `review.planning`.
> 4. **Automatic handoffs on each of these routes:**
>    - meaning written → `change.write`, in the same session;
>    - plan written → `review.planning`, in the same session;
>    - review → a fresh reviewer, which returns its findings;
>    - plan passed → stops at the unbuilt `change.execute`.
>    - The findings and blocked routes still stop at the unbuilt `review.dispose`, as they do now.
> 5. **The re-entry test (experiment B2).** Three entry cases, each run on `change.write` and on `change.propose`:
>    - a first run;
>    - a routed correction;
>    - a change in the records the action depends on.
>    - Each case records whether compaction happened. For each case I also add the third worked example and one scenario.
> 6. **Smaller items:**
>    - The archive rehearsal ignores `drafts/` (open item 33).
>    - The three worked examples are corrected (finding F5).
>    - The five places M3 marked for C4 move into the commands, and the placement tables follow.
>
> **Decisions I'm recommending**
>
> 1. **Small built-in helpers, not today's kit scripts.** The test checkout has no copy of today's kit, so K can't call those scripts. I'll build a small `openspec-preflight` (pinned version plus `status`) and a `plan-readiness` check with its own archive rehearsal. The rehearsal runs in a temporary copy, validates strictly, compares scenario sets and repeated names, and ignores `drafts/`. A no-model check uses a test change with deltas.
> 2. **The routed correction is staged, because `review.dispose` isn't built until C6.** The test driver writes a disposition entry from the template, and the command pastes it as the open items. The written record will say it was staged. The "records changed" case is real: `change.propose` approves a revised meaning, and `change.write` then sees a proposal newer than the tasks.
> 3. **The scenarios go into K, not into accepted OpenSpec specs.** K's actions have no accepted specs yet (every K change so far has skipped specs), so each scenario is written as a no-model check plus text in the third example. That makes this change `skip_specs: true`. Accepted specs come at cutover.
> 4. **C3b's gaps:**
>    - **Settled here:** G4 (`change.write` stops committing "meaning written"); G7 and G9 (the bootstrap preflight before `openspec new change`, and the ordinary preflight at `change.write`); G8 (the label moves to the change); G11 (the origin entry stays how a follow-up is marked done, written as the rule).
>    - **Returned as named gaps:** G10 and G14 go to C6 with `review.dispose`, because none of C4's actions writes an entry after an approval. G15 goes to R2a with the close-with-a-trace rule.
> 5. **Durable reviewer result.** K's dispatch writes the result to a file before the reviewer session closes. This is related to the improvement packet `persist-isolated-review-results`. That packet is about today's kit, so it stays open and unchanged.
>
> **What stays the same**
>
> - The adopted rules keep their meaning. Text changes only where a command now holds it, or where the decisions above settle it.
> - No change to today's kit, the roadmap, the improvement packets or any accepted spec.
> - No execution. No `review.dispose`, no `--from-follow-up` and no routing adapter: those are C5, C6 and R2a.
> - No push, no Windows host, and no write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.
>
> **Simpler and larger options I considered**
>
> - **Smallest complete plan (recommended):** one change covering the commands, the isolated review, the live proof, B2 and the examples.
> - **Split B2 and the examples into a C4b.** This is the roadmap's permitted split, and C4b could run beside C5. The cost is a roadmap update, a second plan and review cycle, and a third change editing `framework.md` at once, beside R2a. It would also lose B2's "fix it in this change" path while the commands are fresh. I don't recommend it, but it's your call.
> - **Calling today's kit scripts:** not possible in the test checkout.
> - **Building `review.dispose` to make the correction real:** that is C6's whole item.
> - **What I'm keeping despite its cost:**
>   - the isolated reviewer, because the roadmap's proof needs one;
>   - the built-in rehearsal, because it's the only way the check can run in the test checkout;
>   - the no-model checks, because three live cases can't cover the refusals.
>
> **How it will be accepted**
>
> - **Checkers:** all of them pass at every commit, plus new no-model checks for:
>   - readiness refusals;
>   - the rehearsal ignoring `drafts/`;
>   - the isolation decision;
>   - the dispatch failure modes;
>   - each re-entry scenario.
> - **Live runs** in `~/Dev/paseo-remote-exec-v2`, reset between runs, with at most 24 short test sessions:
>   - **(a)** a real change goes from its proposal to a reviewed plan with an isolated review at Focused depth. "Plan passed" is taken with no stop for you, it records the approval it rests on, and the reply shows the acceptance preview and asks nothing. This run also checks whether the agent prints the three session rules named in that step (finding F8).
>   - **(b)** a second plan approved "plan only" ends at hold.
>   - **(c)** the three B2 cases on `change.write` and `change.propose`.
>   - The live runs use the same Paseo commands as Sb's, plus starting reviewer sessions under `pi-reviewer`. Confirming approves that list.
> - **If B2 fails,** the re-entry handling is fixed in this change. A larger fix goes to a roadmap update.
> - **At acceptance,** you read a short summary and look at the test project's session list in Paseo.
>
> **What confirming covers**
>
> - The meaning above and the name `change-write-and-planning-review`.
> - The model pairs, recorded in `model-roles.yaml`:
>   - planner (and the presiding session of both reviews): Opus 5.5 medium;
>   - plan reviewer: Fable 5.2 low;
>   - executor: Opus 5.5 low;
>   - test sessions: Sonnet 5.5 medium, as Sb used. You didn't name a pair for these, so this one is my proposal.
>   - Change Complete keeps the kit's default.
> - Change Execute once Plan Review returns the plan stable, unless you say "plan only".
> - After you confirm, I'll create the branch and worktree through Paseo and start the planner in it. That session writes the plan and hands it to Plan Review. It uses the planner pair, and the launch needs no further yes.
>

### What "Approve" covered

- The meaning above and the name `change-write-and-planning-review`, as one change: no C4b split. That includes the live runs in T with at most 24 short test sessions, and the Paseo command list: Sb's, plus starting reviewer sessions under `pi-reviewer`. The design and its effect envelope were written after this yes and are checked against it by Plan Review.
- The pairs: planner Opus 5.5 medium (also presiding at Plan Review and Change Review), plan reviewer Fable 5.2 low, executor Opus 5.5 low, test sessions Sonnet 5.5 medium; Change Complete on the kit's default.
- Change Execute of the plan once Plan Review returns it stable. The owner did not say "plan only".
- It did not cover any change to an accepted specification, a push, a Windows host action, or any write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

### What the plan adds to the confirmed meaning

Each point is a planner's choice inside the meaning. Plan Review checks each; none widens the envelope.

- **The lineage** ([`design.md`](design.md), D1): a change and the idea it came from are one target for the label check, the planner lookup and the target lock, so the label move does not make the change a second target.
- **The readiness trailer** (D2): the plan commit records `plan-readiness`'s result, and `review.planning` reads it instead of rerunning it.
- **`Owner observes:`** (D4): a task field naming the done item an owner observation covers, which readiness checks and the acceptance preview lists.
- **The isolation reasons** (D6): first plan review at Focused rigor or above, an approved effectively new correction, or the owner's request. The helper decides; the model never does.
- **The reviewer's session** (D6): no label in the provider's session, because no K extension loads under `pi-reviewer`; its identity is kept in Paseo's label copy and the dispatch file. The dispatch waits and collects by Paseo's status and full text log, as today's kit does for `pi-reviewer`.
- **The reviewer's containment limit** (D6, effect envelope): reviewer sessions run without Sb's test guard. Their tools cannot write, run commands or reach a network or another host, but can read files outside the checkout. The dispatch flags any read of a path the guard refuses, and in T a flag stops the batch and returns to the owner. This names a consequence of the approved `pi-reviewer` sessions; it adds no effect.
- **The live run table** (D12): how each run starts, the session it uses, where it stops and what it costs; run (c) is three runs, with case 3 on both actions in one run.
- **`review.worker` runs no command** (D7): the reviewer has no shell, so `reviewer-dispatch` takes the worker's `return` route for it.
- **The authority trailer** (D9): `plan passed` records the approval commit and the origin entry's authority and planning-only line it rests on.
- **B2 case 3 on `change.propose` is staged** with a research report (D11), because a closed idea's intent cannot be rewritten.

## Compared with smaller and larger options

- **The smallest complete outcome** is this one change. `change.write`, `review.planning` and the isolated reviewer form one path from an approved meaning to a reviewed plan, and B2 needs both commands built.
- **Left out or routed elsewhere:** `change.execute` and `review.delivery` (C5); `review.dispose` and the correction routing, G10 and G14 (C6); `--from-follow-up` and the routing adapter, G15 (R2a).
- **Complexity kept, and why:** the isolated reviewer, because the roadmap's proof needs one; the built-in rehearsal, because it is the only check that runs in T; the no-model checks, because three live cases cannot cover the refusals.

## What Changes

- **Code in K:**
  - `osgk change.write` with its start and its route `plan written` (`K/bin/action.mjs`, `K/bin/lib/action-admission.mjs`), the lineage and the label move, and a `beforeCommit` hook in `K/bin/lib/route.mjs`;
  - `osgk review.planning` with its start and the routes `plan passed` and `hold`, printing the acceptance preview;
  - `review.worker` in `ACTIONS`, refused by hand;
  - new helpers `K/bin/openspec-preflight.mjs`, `K/bin/plan-readiness.mjs` and `K/bin/reviewer-dispatch.mjs`, with their libraries;
  - `session start --profile reviewer` under Paseo's provider `pi-reviewer` (`K/bin/session.mjs`, `K/bin/lib/session-adapter.mjs`);
  - `worktree create` runs the bootstrap preflight; `meaning written` runs the ordinary preflight and hands off to `change.write`.
- **F:** `change.write`, `review.planning`, `review.worker` and `change.propose`'s `write-meaning`; the `session` entry and the `reviewer` profile; and the command entries `change.write`, `plan-readiness`, `openspec-preflight`, `openspec-archive-rehearsal`, `openspec-apply-instructions`, `reviewer-dispatch` and `worktree`.
- **Installation:** `K/install-manifest.txt` and `COMMANDS` in `K/bin/osgk.mjs` name the new helpers.
- **Templates:** `K/templates/change/tasks.md` gains `Owner observes:`; the worked examples are corrected (F5); a new example `K/templates/examples/correction-run.md`.
- **Docs:** `K/schema/action-schema.md` §6a, `K/docs/harness-adapters.md`, `K/docs/test-environment.md`, `K/README.md`.
- **The trace:** every changed sentence of F has its row in `K/trace/table/`; the C4 marks are closed.
- **Not changed:** today's kit (`.openspec-kit/`, `.agents/`), every accepted specification, the roadmaps and the improvement packets.

## Capabilities

### New Capabilities

None. `skip_specs: true`.

### Modified Capabilities

None. No accepted specification names K, F or its commands ([`design.md`](design.md), "Specification impact").

## Boundaries and non-goals

- The adopted rules keep their meaning. Text changes only where a command now holds it, or where the design's decisions settle it.
- No owner stop, record or exit is removed. "Plan passed" needs no owner stop, as F already says.
- Routes into actions that are not built (`change.execute`, `review.dispose`) stop as they do now.
- No execution, no `review.dispose`, no `--from-follow-up`, no routing adapter.
- No change to today's kit, the roadmaps, the improvement packets or any accepted specification. No push, no Windows host, and no write to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration.

## Impact

- **Agents:** only sessions in a checkout that has K installed. Today that is T.
- **Kit maintainers:** the readiness hook, the reviewer profile and the dispatch are code paths that C5 (`review.delivery`) and C6 build on.
- **R2a:** merges `main` after C4 integrates; its action-command edits rebase on C4's.
- **Cost of delivery:** the paid test sessions of the effect envelope.

## Evidence and Acceptance Plan

Results go into `evidence.md` in this folder, in the order of [`tasks.md`](tasks.md).

### Automated Evidence

- **Automated Evidence 1: K's checkers pass.** `check-framework`, `check-actions`, `check-records`, `check-session`, `check-interface`, `check-server` and `trace.mjs check` report no failure at each group's commit and at the delivered tip.
- **Automated Evidence 2: `change.write`.** With no model: the start moves the label, prints the artifact paths and the commits read, names a proposal newer than the tasks, and refuses each admission failure of D1. `plan written` is refused for each readiness failure with nothing committed, and committed with the readiness trailer when ready.
- **Automated Evidence 3: readiness and the rehearsal.** A dropped scenario and a repeated scenario name fail; `skip_specs` with no deltas passes; a malformed file under `drafts/` changes nothing (open item 33); the proposal or design edited after approval fails.
- **Automated Evidence 4: `review.planning` and its routes.** Admission refusals (no plan commit, plan moved, dirty worktree); `plan passed` and `hold` refused with lines open; the authority trailer; the preview's content; every handoff of D8.
- **Automated Evidence 5: the dispatch.** Each isolation outcome (isolated, in context, undecidable); the round and one-reviewer guards; the order save, post-check, close; the result collected whole and only between the markers; a stalled log ends `review-stalled`; a moved repository gives an inadmissible result; no result, missing markers, a blank or an oversized result give a technical failure; a flagged result prints the decision; a guarded path is flagged; the reviewer profile starts under `pi-reviewer`.
- **Automated Evidence 6: the B2 scenarios.** The six no-model scenarios of D11, one per cell, and the corrections of design D16: the re-entry refusals `lines-unresolved` and `plan-edited`, the routes' `plan-moved`, the relay instruction after `not-built` and `hold`, the `Planning only:` line, and K's session lists with `-g`.
- **Automated Evidence 7: the lineage holds one planner session.** The 50-start group of `check-session`, run with a change target whose idea already has a planner session.
- **Automated Evidence 8: nothing outside the scope changed.** `git diff <base>..<tip> --stat` names only paths under K and this change's folder; `trace.mjs owner` lists nothing under C4.

### Live proof

In T, reset between runs, on the test-session pair, with at most 24 short test sessions ([`design.md`](design.md), D12):

- **Live 1 (run a):** a real idea goes from its proposal to a reviewed plan by the handoffs, with an isolated review at Focused rigor. "Plan passed" is taken with no owner stop, its commit records the approval it rests on, and the reply shows the acceptance preview and asks nothing. Before it, one reviewer session on a fixed packet shows the collection path works in T. M3's finding F8 cannot be tested here, because no execution launch happens; it returns to C5 by name.
- **Live 2 (run b):** a plan approved "plan only" ends at `hold` with the preview.
- **Live 3 (run c):** the B2 cells beyond case 1, in three runs, judged by the roadmap's pass and fail criteria, each with its compaction observation. Case 1's cells come from Live 1.

### What follows a result

- **Everything passes:** the change goes to Change Review.
- **A B2 failure:** fixed in this change when the fix is in the action command's re-entry handling, through a return to the planner and Change Update; otherwise it goes to a roadmap update.
- **A failed boundary row in another run:** the run is not repeated without the owner's word. It returns to the planner.
- **A setup defect:** fixed, and the run is made once more, inside the envelope.

### Human Acceptance

- **Corrections after the first live runs (design D16):** six defects the first runs found are fixed in K and checked with no model; runs (a), (b), c1, c2 and c3 are run again with the owner's word, in the same 24-session budget. The first results stay recorded beside the second.
- **Corrections after Change Review round 1 (design D17):** brief (a) replaced with the owner's word; the preview and design-rewrite criteria stated as the owner-confirmed meaning and F say; a valid run (c) restore point; runs (a), (b) and c2 again, with the owner's word, within the 24 sessions.
- **Human Acceptance 1:** the owner reads a short summary at the head of `evidence.md` and looks at T's session list in Paseo, which shows the planner sessions and the reviewer sessions they started, each closed.

Completion then needs the owner's approval, as the lifecycle sets it.

### Limits the owner accepted

- The routed correction is staged, because `review.dispose` is C6's.
- The scenarios are no-model checks and example text, not accepted OpenSpec scenarios.
- K's preflight and rehearsal are smaller than today's kit's.
- Reviewer sessions can read files outside the checkout; the flag detects a guarded read after the fact and does not prevent it.
