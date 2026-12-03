# Fable review of the change: dispositions

The session (`claude-bridge/claude-fable-5-2`, medium, started with `osgk session start` as the design's Execution direction says, "Fable review of the change") read the change in the context of the framework and the placement model, read-only. Its task and its return are in `fable-review/`. The planner decided each point; numbers are the session's own.

Accepted means the drafts now say it. Rejected and kept give the reason. Points that reached no draft change are marked so.

## Placement

| Point | Disposition |
|---|---|
| P1 | Accepted: the plan template's comment no longer restates plan readiness (T1). |
| P2 | Agreed; no change. |
| P3 | Accepted: the rule's "Large tests" ends "The plan names each large test, and a change adds no other." The executor lines keep the boundary as the one sentence a fetch line may add. |
| P4 | Kept on the executor cards: the approved proposal names it there ("the two executor cards leave a claim test unedited after its task"). Reworded (W15). |
| P5 | Time target, lane-time trend and "Left out" kept: design decision 1 names each in the rule. The reference machine sentence reworded to what Large adds: "judged only on the project's named reference machine" (see O7). |
| P6 | Accepted (W4): the level-free judgment as bold-titled paragraphs first, the kept paragraphs with them, then Start, Growing, Large, and "Left out" last. "Choosing a level" folded into Start. |
| P7 | Accepted for "claim test" (W4) and "slow lane" (a half-sentence in "Large tests"). "Everyday run", "limit" and "budget" left to the project's guide (D8). |
| P8 | Kept in the template: design decision 6 places the timeouts, the lowest runtime and the size definitions there. The repeat in "Time classes" removed (W9, rewritten for O10). |
| P9 | Accepted: the merge-base comparison moves to a Growing item "Limits check" (W10). "Prints the path of its full log" stays at every level: the accepted spec requires it. |
| P10 | Accepted (W11); this repository's guide line no longer restates the rule. |
| P11 | Accepted (W7, W8): a new `plan-documentation` item (C9) drafts the guide; the `write-plan` item and the template header no longer say it. |
| P12 | Accepted: the template's Cost review holds only the threshold (W12), a template item "Changed lines" added (D10), "A missing cost review is a finding" removed (D4: no one could find it). |
| P13 | Accepted (W13), with D1. |
| P14 | Accepted (W14): a claim with no test gives its reason; the owner's decisions point to the rule's paragraph. `Large test: <path>` kept (D11). |
| P15 | Agreed; no change. |
| P16 | Accepted (W17): the plan's sentence on `Applies` corrected. |
| P17 | No draft change: the trace tables give a row for every new sentence (`trace.mjs check`, 0 problems); decision 9's table is in the frozen design. |

## Overlaps and conflicts

| Point | Disposition |
|---|---|
| O1 | Accepted, as option (a) of D1, which is the framework as it stands: `write-plan` sends whatever the approved meaning does not hold "through the meaning check", review.planning asks the owner nothing, and the rule `blocked-route` keeps owner decisions for stops. C1 and C3 now say so; "Show the owner …" removed. The owner is told at the approval of the exact text. |
| O2 | Accepted in part: a claim with no test gives its reason, "such as the other method that proves it" (T1), which agrees with `verification.by-risk`. "The design's claims" is not defined further. |
| O3 | Rejected: "Cheap checks stay light" sat beside sizes and budgets in the old rule since change `carry-v1-changes`; it limits the justification a cheap check needs, and sizes, budgets and the limits list are project declarations, not a per-check form. Kept word for word (design decision 1). |
| O4 | Accepted (W6): one paragraph tells the reader to read the guide; its update condition widened. The term "per-test criteria" retired: C3 and C7 say "the project's testing guide" (D12). |
| O5 | Kept: design decisions 1 and 9 place "limits only go down" in the rule at Growing, and the design is frozen here. The accepted requirement is modified only so that it names the standard, which now states it, in place of the replaced contract list. |
| O6 | Accepted for "Test-suite limits only go down …", modified in the delta (see O5). Rejected for "The slow-lane record and release rule are conditional": design decision 6 keeps those rules in this repository's guide because the spec requires them; the guide keeps them and the template's slow-lane record is asked only of a project with large tests, as that requirement says. "Each project chooses its own numbers" and the host-lock requirements stand unchanged. The Purpose line cannot be changed by a delta; it is left. |
| O7 | Accepted: see P5. |
| O8 | Accepted as shape: the plan's "Large tests" item says who runs each large test before the delivery review. |
| O9 | Accepted: on both executor cards a flaky claim test, or a test that is a task's proof, blocks the task. |
| O10 | Accepted: the template's Time classes says a test over its size's budget is long, the rule's definition. |
| O11 | Accepted: "A test check that tightens …". |
| O12 | No draft change: the trace section of a merged rule is kept, as the check accepts; "testing guidance" in other text is out of this change's scope. |
| O13 | Accepted: the cards draft names `done-items-reached`. |
| O14 | Accepted: this repository's Cost review covers a test the delivery adds or a run reports as slow. |
| O15 | Accepted (W1). |

## Final wording

W1, W2, W4 (with W3 folded in), W5, W6, W7, W8, W9 (rewritten for O10), W10, W11, W12, W13, W14, W15 (keeping the clause), W16 (as one item (k), with "Each of these is a finding" as a list and the cost-review sentence removed) and W17 are applied. Two of the planner's own edits follow from them: the "slow lane" half-sentence in "Large tests", and "judged only on" in "Large".

## Decisions not made by the reviewer

D1 (a), as O1. D2 as O2. D3 rejected for "Cheap checks stay light" (O3), accepted for "The testing guide" (W6). D4 removed. D5 kept on the cards (P4). D6 kept (P5). D7 kept: the owner approved the outline with it. D8 as P7. D9 kept in the template. D10 added. D11 kept: change.complete's check (C8) reads the large tests the section names, and one exact form keeps that line readable by the later command marked there. D12 retired. D13: limits kept at Growing (O5); the reference machine as O7; lock waits stay at Large, where budgets block. D14 as O8; "agents never run the slow lane" stays at Growing, where long tests appear. D15 as O9; "fixed" is bounded already by the task's scope (`build.coding`). D16 as O10. D17 as O11. D18 accepted: the one-line "None" applies when the plan names no claim test, large test or decision.

## Size

After these changes a trial apply of every edit measures: `change.write` 80,755 bytes, `change.execute` 78,186, `review.planning` 98,873, `review.delivery` 80,662, the reference small change designed 489,672 and in full 672,443. `trace.mjs check` reports 0 problems and `check-framework.mjs` no FAIL line with the limits of `drafts/weight-draft.md`.
