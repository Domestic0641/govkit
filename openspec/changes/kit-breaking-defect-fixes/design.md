# Design

## Context

Sequence item 3 of idea `action-framework` (sequence version 5). The defects, their frequency and evidence are in the idea's research.md entries 11 (defect inventory: defects 2, 4, 5, 8, 9, 10), 12 (code speed: hotspot 4) and 13 (ranking 1 to 7). On 2026-12-01 at main 71a728a6e, after change `kit-checks-within-limits` merged, the full check took 261 s on a quiet host and check-execute alone 37 s.

## Goals / Non-Goals

Goals: each of the seven defects stops recurring, each shown by a no-model check case.

Non-Goals: the test-fixture rework and the checker split (idea `coding-and-testing-standards`, follow-up `2026-12-01-kit-io-seams-and-checker-split`); the owner-stop and output fixes (sequence item 4); faster state commands (item 5); any change to an approval point, review isolation, record or archive format.

## Decisions

1. **Round count** (`lib/dispose.mjs`, `lib/ledger.mjs`, the `review.dispose` route, card `correction-reach`, rules `review.correction-routing` and `recovery.bounded`). Revised after disposition 49 at the owner's direction.
   - **Computed, never typed.** The kit computes the round. The disposition route writes it into the entry's existing `round:` line, in its existing format, when it commits. `record-header` no longer takes the round from the agent. `ledger-query rounds` reports the round the next disposition would get, so the limit is visible before the route is taken.
   - **What counts.** Only a disposition whose route sends a correction is a round. A `blocked` or `resume` disposition is not a round (unchanged from task 1.1).
   - **Reset at any owner turn.** The next disposition is round 1 when the owner has written any message, in any session recorded for the target, since the previous counted disposition was committed. Otherwise it is that disposition's round plus 1. The check is about owner turns, never about what the owner wrote. Messages the kit relays (the session-start packet, the launch hold) are not owner turns. If no session record can be read, no owner turn is found: the count runs on, and the worst case is one extra stop.
   - **The limit.** The first correction after a review runs, and the first return runs too. The second return (round 3) refuses the route and stops for the owner. The owner's reply is an owner turn, so taking the route again computes round 1 and goes through. No words are passed, and `--continue` is removed.
   - **Removed.** The `new count:` line and its owner-word match. The reset at the first review of a complete delivery, with the delivery anchor of tasks 1.2, 9.5 and 10.1 (the owner: "regardless where we are in the life cycle"). The "same finding returns" stop, which matches line headings and can misfire; the count bounds every loop.
   - **Rejected.** Keeping the agent-typed chain with a corrected anchor: this is manual counting, which the owner ruled out. Recomputing from session records on every query without writing the result: not durable once session records are pruned.
   - **Follow-ups.** `2026-11-30-review-round-count`, `2026-12-01-round-limit-misfires-again`, `2026-12-01-round-limit-continue-needs-second-ask`, `2026-12-01-round-count-not-reset-at-delivery` (the last is resolved by the owner-turn reset, not a delivery reset).
2. **Completion records** (`action.mjs` routes, `lib/complete-steps.mjs`). The blocked route of `change.complete` refuses without a drafted blocker entry, as other actions' blocked routes do; a failed pre-integration check prints the blocker entry to write; the waiver and the publication state are read from the acceptance entry by both acceptance and completion; the archived route commits the follow-up drafts for the change from every checkout it can read, and lists any it could not. Follow-ups `2026-12-01-completion-blocked-without-entry`, `2026-12-01-pre-integration-failure-record`, `2026-12-01-acceptance-completion-disagree`, `2026-12-01-completion-leaves-planner-follow-ups-unsaved`.
3. **Completion step in the background** (`lib/complete-steps.mjs`, `lib/rehearsal.mjs`, `integration-check`). `ready-to-archive` starts the gated pre-integration check detached, as `check-all --detach` does, with its log and status file, and returns `running`. Running the step again reads the status: `pass` continues with the same tree and default commit; `fail` takes the blocked route with the entry of decision 2; a moved tree or default restarts the check. Rejected: reusing an earlier practice pass (stale against the latest main); a longer harness limit (not the kit's to set). Follow-up `2026-12-01-ready-to-archive-exceeds-120s`. If planning shows this decision needs more than one task group, it returns to the owner as a separate change.
4. **Clash with main shown before delivery review** (`change.execute` card and its `tasks done` route check). At `tasks done`, a trial merge of the qualified default into the delivery (`git merge-tree --write-tree`), which writes nothing to the branch, its history or its scope. A conflict refuses `tasks done` as a blocker naming the conflicting paths; a clean result continues. Rejected: merging the default into the change branch (the scope check, which diffs from the plan commit, would refuse every path main changed; and it would widen rule `recovery.mechanical-resolution`). Runtime part of the dropped follow-up `2026-12-01-multi-change-guard-fixtures`.
5. **Planner hand-off** (`session.mjs` hand-off and overlap checks). A planner session whose label names a change that its idea produced is in the idea's lineage; moving it to the idea is not an overlap. Follow-up `2026-12-01-planner-handoff-contradiction`.
6. **Plan-time checks** (`lib/readiness.mjs`, the sequence template, `framework.md`, `openspec/config.yaml`). A sequence item may carry a `done-items:` line naming the intent's done items it delivers. `idea.propose-sequence` writes it for each item; readiness check 4 then asks only for those. An item without the line keeps today's behaviour (every done item required), so existing sequences, version 5 included, are unchanged until a revision adds it. The framework's readiness contract and the sequence item fields describe the line. The tasks rule in `openspec/config.yaml` names `work.task-size` in place of the removed standards file. Follow-ups `2026-12-01-readiness-done-items-per-sequence-item`, `2026-12-01-stale-standards-path-in-config`.
7. **Reviewer pair** (`reviewer-dispatch.mjs`). Pass `--key stage-1-plan-review` or `stage-1-change-review` by review kind. Follow-up `2026-11-30-reviewer-pair-ignores-review-key`.

Specification impact: none

Files and state it may change: `.openspec-kit/bin/` (the modules named above and their check cases in `check-*.mjs` and `check-lib/`), `.openspec-kit/framework.md` and its rendered copies, `.openspec-kit/cards/` where rendered, `.openspec-kit/templates/` (the sequence template), `openspec/config.yaml`, `docs/` where a command's documentation changes, and this change folder. Overlap: active change `kit-upgrade-and-release-bundle` also changes `session.mjs`, `framework.md` and `check-session.mjs`, in other parts; whichever merges second merges the default branch first.

Documentation: the `framework.md` contracts for `review.dispose` (round count, the limit stop), rules `review.correction-routing` and `recovery.bounded` (round sentences), the review disposition templates' Round guidance, `record-header` (round property), `change.complete` (`ready-to-archive`, blocked route), the hand-off, `reviewer-dispatch`, `change.execute`'s `tasks done` (trial merge), readiness check 4 and the sequence item fields.

## Execution direction

Owner, 2026-12-01, at this change's meaning stop: "Opus low for planning , opus meidum for review and sonnet medium for execution ."

Executor pair: claude-bridge/claude-sonnet-5-5 medium

Planner's realisation: planning on claude-bridge/claude-opus-5-5 low; the isolated plan and delivery reviews on claude-bridge/claude-opus-5-5 medium through this change's `model-roles.yaml` layer (the planner role's default tier, which `reviewer-dispatch` uses until decision 7 lands). Side effect: until then any later planner session for this change also resolves to Opus medium; once task 7.1 lands, the layer moves the medium tier to the review keys and the planner returns to low; workers on claude-bridge/claude-sonnet-5-5 medium. No live model tests. Test runs follow the test-run budget of `docs/testing.md`: targeted checks only.

Owner, 2026-12-01, at the round-limit stop (change ledger entry 42): "continue with another correction round". Planner's realisation: one more correction round for the round-count anchor (task 10.1), executed as before.

Owner, 2026-12-01, at the round-limit stop (change ledger entry 45): "I've already told you to go ahead". Planner's realisation: continue the same correction round's fix, the expected round in task 10.1's proof, executed as before.

Owner, 2026-12-01, at the meaning stop after disposition 49: "Selections will now be opus medium for planning, they will low for review, and sonnet medium for execution." (session 9a94f546), confirmed in this session as "I approve the model selection" after the planner read "they will low" as Fable low. Planner's realisation: planning on claude-bridge/claude-opus-5-5 medium; the isolated plan and delivery reviews on claude-bridge/claude-fable-5-2 low; execution and workers on claude-bridge/claude-sonnet-5-5 medium. This replaces the earlier pairs. change.write updates this change's `model-roles.yaml` layer to match. Coverage of the correction is effectively new: one isolated plan review and one isolated first delivery review follow, as the owner asked ("independently reviewed by Fable Lowe", session 9a94f546).

Owner direction carried from disposition 49 (change ledger entry 49), in the owner's words: "The round limit resets after every stop. Thats the rule ."; "it should be a check about owner turns, it shouldn't be based on the content or meaning of those words. In terms of the counter, how the agent actually proceeds and what it does should depend on the content of those words."; "It shouldn't have to count these rounds manually, and it should reset automatically at any owner stop."; "We're gonna have to review have this independently reviewed by Fable Lowe."; "I also want a fresh planning session to audit everything you've done." Planner's realisation: decision 1 as revised carries the first three; the isolated plan review on Fable 5.2 low carries the fourth, and its packet asks for an audit of the whole plan and delivery so far, not only decision 1, which carries the fifth together with this fresh planner session's own audit (disposition 49).

Planner's realisation of the model layer (this change's `model-roles.yaml`): the governing kit on `main` starts an isolated reviewer under the planner role's default tier, and its kit file maps the delivery-review key to the planner role too, so the layer sets the planner role's default to claude-bridge/claude-fable-5-2 low, and the plan-reviewer role's default to the same pair for after task 7.1 lands. Side effect: a planner session newly started for this change would resolve to Fable low, against "opus medium for planning"; any such session is started with the pair named in the call (claude-bridge/claude-opus-5-5 medium). This planner session is unchanged. Workers and the executor resolve to the kit's worker default, claude-bridge/claude-sonnet-5-5 medium, so the layer names no worker tier.

## Effect envelope

- Editing, building, testing and recording inside the paths above, in this change's worktree on this host.
- No network use, no live model runs, no Windows host.
- At completion, integration into the default branch and publication to this repository's GitHub remote through the kit's completion route, as for every change, after the owner's yes there.

## Risks / Trade-offs

- A background check can be left running by a session that ends; the status file and a restart on a moved tree contain it.
- The trial merge reports a clash but resolves nothing; resolving it remains the second-merging change's work under rule `recovery.mechanical-resolution`.
- Edits share files with `kit-upgrade-and-release-bundle`; a merge conflict is resolved by the second change to merge.

## Owner answers

approval: answered: "Approve"
model roles for this change: answered: "Opus low for planning , opus meidum for review and sonnet medium for execution"
meaning correction (decisions 4 and 6, model disclosure), after review entry 3 and disposition 4: answered: "Yes"
meaning correction (decision 1, computed round count reset at any owner turn; limit at the second return; delivery reset and repeated-heading stop removed), after blocker 48 and disposition 49: answered: "I approve all those decisions"
coverage effectively new, isolated plan and delivery reviews on Fable 5.2 low: answered: "I approve all those decisions"
model selection (planning Opus medium, review Fable low, execution Sonnet medium): answered: "I approve the model selection"

## Self-check

Checked against the list in `what-solution`: (a) justified by research entries 11 to 13 and the 2026-12-01 timings; (b) baseline: fixing only the round limit and completion records was considered; the other five are small and share the same files and proof, so they stay; no work from items 4 or 5 absorbed; (c) overlap with `kit-upgrade-and-release-bundle` stated; checker split routed to coding-and-testing-standards; (d) intent done items 3 and 5 are served in part (fewer avoidable stops; every approval point kept), done item 6 by the model reconfirmation; the rest belong to later items; (e) each check case is tied to one defect; (f) one change, with the stated return if decision 3 grows; (g) envelope complete; (h) plain language. Uncertain: the size of decision 3. Differs from the approval: decision 6's replacement text (`work.task-size`) and the file list are detail not spoken at the stop; the check-execute time-limit follow-up is left open, as it was not asked about; no change of meaning. Correction after disposition 4: decisions 4 and 6, the file list, Documentation, the Execution direction side effect and one risk rewritten as approved; nothing else changed. Correction after disposition 30 (fidelity): the proposal's What Changes bullet on main now states the trial merge of approved decision 4; the design is unchanged. Correction after disposition 49 (substance, approved): decision 1 rewritten whole as presented at the stop. The proposal's first What Changes bullet and its Impact line, the Documentation line and the Execution direction were updated to match. Decisions 2-7, the envelope, the non-goals and the specification impact (none) are unchanged. Checked: (a) justified by blocker 48 and the owner's rule; (b) baselines compared in decision 1's Rejected; (d) done item 5 is served by a count that cannot be mis-typed; (g) envelope unchanged; (h) plain language. Uncertain: whether every harness's session record exposes owner messages with times, so the reset can be read. The fallback is one extra stop, never a missed one. Differs from the approval: decision 1 names the files and the `record-header` round property, which were detail not spoken at the stop; no change of meaning.
