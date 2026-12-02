# Design

## Context

Sequence item 9 of idea `action-framework` (sequence version 10): commands do the mechanical steps that agents still run by hand. Research: research.md entry 21 (candidates B1, B2), entry 22 (rows 4, 7 and 9), entry 24 (opportunity G) and entry 25 (change 7c); the 2026-12-02 measurement of item 8 (sequence version 10, Evidence). Items 7 and 8 are delivered; this change builds on item 7's shared reviewed-commit reader and on item 8's drafted records (`record-header` already drafts an origin entry's `## Idea` and `## Roadmap item`).

Responsibility map: OpenSpec keeps the change folder and its lifecycle commands unchanged (`openspec new change`, archive); Git keeps branches and worktrees; the kit's existing step functions (`bin/lib/complete-steps.mjs`, each safe to rerun), the background check (`bin/lib/check-background.mjs`), the route commit code and `record-header` are composed, not rewritten. No upstream behaviour is duplicated.

## Goals / Non-Goals

Goals: completion after the owner's acceptance run by one command, with no polling by the agent (one call once the pre-integration check is short); route output that makes `git log` and `git show` after a route unnecessary; task state without the card; a change created with its starting records drafted; drafted exact edits applied by command; `osgk measure` that counts what item 9's real-use measure needs, including a change's size; `sequence-status` that follows inherited items.

Non-goals: the run-once archive, the link-divergence stops, the acceptance question and the meaning-approval stop, which stay; the reviewer's judgment and review isolation; hand-scored difficulty; card loading and card length (item 11); test and check run time (idea `coding-and-testing-standards`); session hygiene (item 5).

## Decisions

1. **Chained completion.** `osgk change.complete <name> --run` runs the existing steps in order (`ready-to-archive`, `resolve-before-archive`, `archive-change`, `links-and-integration-check`, `record-completion`) by calling the same step functions, so each keeps its own checks and the archive still runs once. It runs only after the owner's yes at the acceptance question. When the pre-integration check is running in the background, the call waits for it inside itself, reading its result every few seconds, for up to about 100 seconds, under the 120-second limit on an agent's command; if the check is still running, it reports that and the same command run again resumes where it stopped. It prints one report. It stops at the first refusal, at a pre-archive check row that failed or carries a judgment finding, and at any step that already stops today (link divergence). `--step <label>` stays for a single step. The check's own length is left to idea `coding-and-testing-standards` (follow-up `2026-12-02-completion-check-too-long`); once it fits the bound, completion is one call. Rejected: a background "finisher" session (adds a session, removes no call); a wait up to the check's full declared limit (cannot fit an agent's command limit; the owner, 2026-12-02, would rather keep long tests out of the change loop); dropping the wait from the chain (leaves the polling that the item exists to remove).
2. **Route output.** Every route's output ends with the commit or commits it made (full id and branch) and the changed paths, in one form shared by all routes. Several routes print this already; the rest are brought to the same form.
3. **Status form.** `osgk change.execute <name> --status` and `osgk change.complete <name> --status` print the task state (from the same reader the card uses) and the next step, without printing the card or rewriting the label. Rejected: a separate `status` command (one more name to learn; the action already knows its target).
4. **Change created with its records drafted.** `worktree create <name> --idea <slug>` gains `--item <n>` and `--planning-only "<words>"`; after creating the branch, worktree and change folder (it runs the `openspec new change` step it now prints), it drafts the change ledger's origin entry and the idea's `became` disposition through `record-header`, leaving only their judgment sections to the agent. A re-entry reuses what exists and drafts only what is missing. The `meaning written` route keeps its refusal for a missing or incomplete record. The approval stop is unchanged: the command runs only after the owner's yes.
5. **Exact edits applied by command.** `osgk apply-edits <name>` reads each before-and-after pair of the change's `drafts/framework-edits.md` in the layout drafts already use ("Before … > text", "After: > text", optionally lettered), and applies all pairs to the named file (default `.openspec-kit/framework.md`) or none: it refuses, naming the edit, when an old text is found zero times or more than once, or when a pair cannot be read. It prints each edit applied. Rejected: a new draft format (the existing drafts parse).
6. **Measure counts.** `osgk measure` adds: commits on the change by kind (records only, code only, mixed; by changed paths); tool calls by class (research entry 22's classes, by command text); review rounds and open lines per review action, counted from the ledgers (owner, 2026-12-02: "Count only is fine."; the cause of each finding stays the planner's reading); and size: code lines added and removed outside the change folder and records, files changed, tasks, design decisions, spec deltas, with cost per 100 code lines and per task. Complexity and nuance are not scored; review open lines stand in for them.
7. **Inherited sequence items.** `sequence-status` reads an item written as "As in version N, item M" from that version's item M, following the chain, and takes a field written beside the "As in" line (such as item 1's `change:` line in version 10) over the inherited one.

Specification impact: none

## Execution direction

The owner (change ledger entry 48): Owner, 2026-12-02, at the round-limit stop: "A, and yes to the follow up's" — option A: one more round that replaces the slow (f2) test with a fake-clock case without raising the budget, and corrects the apply-edits help text.

The owner (change ledger entry 3): On line 3, in this session (2026-12-02): "I mean I think the completion we want to align with some of the research from the coding standards and coding standards, coding and testing standards. And the best practice in DAGS to ETL. And I think running really long tests within the change loop I think is a mistake. So I don't know what to do with that, but I think. There's a real problem here with the time that the completion takes. Ideally, we could complete the tests within a reasonable time frame. Please proceed with disposing the other findings. recording any follow-ups."

The owner, at the request to start item 9 (2026-12-02): planning on Opus medium, plan review on Fable low, execution on Sonnet medium, change review on Opus medium; and at the meaning approval: "it's better to use a more powerful model with review than for writing the plan [...] Just make a note for yourself to use a different reviewer for change review." Planning (this change's planner session and `change.write`) runs on `claude-bridge/claude-opus-5-5` medium; the isolated plan review on `claude-bridge/claude-fable-5-2` low; execution, and any worker the executor starts, on `claude-bridge/claude-sonnet-5-5` medium; the delivery review on `claude-bridge/claude-opus-5-5` medium.

Executor pair: claude-bridge/claude-sonnet-5-5 medium

The kit reads one `Review pair:` line for both reviews (follow-up `2026-12-02-separate-review-pairs`), and an edit of this design after the plan commit is refused as `plan-moved` at `tasks done`. So this design has no `Review pair:` line, and the change's own model layer, `model-roles.yaml` in this folder (committed with the plan), sets the two review roles: `plan-reviewer` (the plan review's key) to `claude-bridge/claude-fable-5-2` low and `planner` (the delivery review's key) to `claude-bridge/claude-opus-5-5` medium. Nothing is edited between the reviews.

At completion, `osgk measure` is run for this change and for `records-written-by-commands`, and the two are set side by side, with the new size and review counts.

## Files and state it may change

`.openspec-kit/bin/` (action.mjs, worktree.mjs, measure.mjs, apply-edits.mjs (new), lib/complete-steps.mjs, lib/complete-route.mjs, lib/check-background.mjs, lib/route.mjs, lib/change-place.mjs, lib/change-start.mjs, lib/measure.mjs, lib/state.mjs, sequence-status.mjs and their check-*.mjs cases); `.openspec-kit/framework.md`; `.openspec-kit/docs/card-weight.md` (the four card-weight limits the new wording takes over, raised by the owner's choice: `change.write` to 78,000 bytes, `change.complete` to 91,000, the reference small change designed to 485,000 and in full to 662,000, with the reason beside the earlier raises); `.openspec-kit/trace/table/` (the placement rows of the edited and new sentences); this change folder.

## Documentation

`framework.md` is the normative text: the command contracts of `worktree`, `measure`, `sequence-status` and the new `apply-edits`, the cards of `change.propose`, `change.execute` and `change.complete`, and the route output description change to match. No other document is affected.

## Effect envelope

Local delivery only: editing, building, testing (within `docs/testing.md`'s test-run budget) and recording inside the paths above; chained completion proved in throwaway projects built by the test-environment builder, never against this repository's remote; and starting the reviewer, executor and worker sessions this direction names through `osgk session start`. No publication, deployment, destructive effect, private data or permission change.

## Risks / Trade-offs

- Completion is the gate that archives and integrates; chaining it could run a step twice or skip a stop. Mitigation: the chain calls the same step functions, each of which re-derives its state; checks cover a rerun after each step and the link-divergence stop.
- A wrong edit applied by command lands silently. Mitigation: all or nothing, exact-once matching, and the edits stay reviewed in the plan.
- Overlap: active change `kit-upgrade-and-release-bundle` (idea release-and-upgrade) also edits `framework.md`, in other sections; merged at integration.

## Owner answers

approval: answered: "But um sure."
- models: planning Opus 5.5 medium, plan review Fable 5.2 low, execution Sonnet 5.5 medium, delivery review Opus 5.5 medium, the review line switched before the delivery review: answered: "Just make a note for yourself to use a different reviewer for change review. I don't see why you can't just make a note."
- review findings counted, not labelled by cause: answered: "Count only is fine. For review findings."
- sequence version 10 (size measure and item 1 fix in item 9): answered: "But um sure."
- follow-ups 2026-11-30-governance-commit-volume, 2026-11-30-review-rounds-plan-and-governance-drivers, 2026-12-02-cost-per-unit-difficulty, 2026-12-02-sequence-status-item-1-still-wrong taken in: answered: "But um sure."
- follow-ups left open for item 5 (its nine, plus session-find-still-slow, planner-workspace-title-stale, planner-cannot-close-itself, session-start-wrong-model, reviewer-lines-read-as-owner-feedback): answered: "But um sure."
- follow-ups left open for item 11 (card-growth-after-records-change, osgk-planning-overlay, reviewer-git-access, separate-review-pairs): answered: "But um sure."
- follow-up 2026-12-02-item-7-boundary-owner-stop left open for the next sequence revision: answered: "But um sure."
- corrected meaning after the first plan review (disposition entry 3): `--run` waits up to about 100 seconds and is run again while the check runs (option A), runs after the acceptance yes, and the review models come from this change's model layer: answered: "A- practically what does this mean for my workflow"
- card-weight limits after the blocker on task 8.1 (disposition entry 17): raise the four limits (option a), not shorten the wording: answered: "A"

## Self-check

Checked against the list in `what-solution`: (a) justified by intent version 3, research entries 21, 22, 24 and 25 and sequence version 10; (b) a background finisher, a fixed wait, a new draft format and hand-scored difficulty considered and rejected; nothing taken from items 10 or 11; (c) one active change overlaps only in `framework.md`; no proposed ideas; (d) done items 2 and 5 reached through the measurement at completion; (e) the throwaway-project proof of the chain and the measure comparison tie to the item's real-use scenario; (f) one change; (g) local-only envelope with session launches named; (h) plain language. Uncertain: the file list names likely files, and the plan may name others under `.openspec-kit/bin/`. Differs from the first approval: the presentation said "Opus 5.5 medium for both" or "Fable 5.2 low for both"; the owner chose instead a different reviewer for the delivery review, set by this change's model layer (Execution direction), with no design edit between the reviews. Corrected at disposition entry 3 with the owner's yes: decision 1's bounded wait and re-run, the chain's place after the acceptance yes, and this sentence. Corrected at disposition entry 17 with the owner's "A": the files and state gain card-weight.md, with the four raised limits, and the trace tables. Decision 1's `--run`, decision 4's options and decision 5's command name were not spoken at the stop; they stay inside the approved meaning.
