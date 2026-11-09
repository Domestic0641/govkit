# For the owner: review

Started in pass 2b (distiller, Claude Fable 5.1 high, S2 of change `draft-review-workflow`, 2026-11-09) and extended by passes 3, 4a and 4b of the same sitting. The S3 audit sitting rewrites it as the one-page sheet (brief §9, pass 5b) and adds its remediation list. Items marked **(you)** need your decision; each comes with a recommendation, and the drafts carry the recommendation so that a yes changes nothing.

Read it with `drafts/review.md`, `drafts/review.mapping.md`, the drafted templates under `drafts/templates/` and `conversion/review/distillation.md`.

## Conflicts

None raised. Two apparent conflicts between kit statements were already decided by you and are classified, not raised:

- **Owner-requested isolation** (R238, R358: the spec tells the owner to open a fresh session; R239, R359: only automatic entry may isolate; R301b: an owner-requested review runs in context). The skills say the opposite, and you decided it on 2026-10-25 (frame C1): one isolated review, dispatched from the planning session, unless you ask for in-context. The five spec rows are `superseded:M3`.
- **The round count** (R53a, R65c, R289, R390 and the standard's R770–R772c): the kit counts Execute escalations per blocker apart from review rounds and lets a bounded cycle run after the initial inspection; you decided one count per change with two unattended rounds (decision B, 2026-10-27). The rows go to `review.dispose › correction-reach`; what the shared rule does not yet say is a held item (Q2 below).

No kit duty was found without a home in the design. The nearest was the kit's "pending owner decision" disposition value (R717), which the design replaces by routing the owner need to the earliest action whose stop can ask it (HANDOFF §c item 43 a); it is drafted that way.

## Questions

- **Q1 (you). The disposition entry's name.** `review.dispose` writes its decisions in its own entry (item 11: the committed review line is never edited). Each ledger needs an entry kind for it, and the idea ledger already has `disposition` for an idea's outcome (withdrawn, became, absorbed, realized). Options: (a) `review disposition` in both ledgers; (b) `finding disposition`; (c) `disposition` in the change ledger only and another name in the idea ledger. **Recommendation: (a).** One name in both ledgers, because `review.dispose` writes to either depending on where the line was raised; "review disposition" says what it disposes (a review entry's lines, and a blocker treated like one) and cannot be read as the idea's outcome. The drafts and templates use it. Decided here, A4b adds the Template fields.
- **Q2 (you). Where the owner's effectively-new question is asked.** The kit asks it at Stage 2 (R53c, R146j, R608b). In the design `review.dispose` has no stop except the round limit, so it *proposes* effectively new by setting the routed line's coverage with its reason, and the proposing action's approval stop (`change.propose` for the meaning, `idea.intent` for the objective) asks it with the re-approval. **Recommendation: keep it so**; it follows `review.isolation` ("the agent may only propose effectively new ... it takes effect after the owner's yes") and adds no stop. Drafted that way. Knock-on: the Context contingencies of `change.propose` and `idea.intent` read `review.coverage` today; with the coverage of the correction on the disposition entry they should read `review disposition.coverage` (held item H6 in the mapping; A4b or A6).
- **Q3 (you). Item 29, `change.write`'s unapproved choices.** Task decomposition, order and each task's proof are the writer's choices; no owner approves them. Options: (a) leave them to `review.planning`'s judgments as they stand (`plan-faithful` checks each task is observable, names its proof and carries decision-bearing detail; `done-items-reached` checks every done item has its proof), with one sentence naming decomposition, order and proof as the choices judged against the design and the tasks entry's rules; (b) a named judgment added to `review.planning` (for example `tasks-well-chosen`) with its own entry line; (c) the design fixes them in advance at `change.propose`, approved with the meaning. **Recommendation: (a).** The owner approves the meaning before the plan and approves execution of the reviewed plan after it; that second yes is the owner's acceptance of the plan including its task choices, after independent review, and `review.planning` presents the task shape and proofs in the acceptance preview at that stop. A separate judgment (b) would add a line that the two existing judgments already make, and (c) would put execution detail into the meaning the design freezes, which `change.write` exists to keep out of it. The `plan-faithful` sentence is drafted as (a) and marked pending your decision in the mapping.

## Departures

Recorded per group in `distillation.md` (Part "Departures recorded in this pass") and, with the schema rules each touches, in `drafts/review.mapping.md`.

- **D1.** `review.delivery` reviews in three steps (`review-delivery`, `documents-match-plan`, `outcome-evidenced`) instead of the kit's one, so the documentation-family criterion and the evidence per done item each have one line and one `Against` set; `review-delivery` and `read-delivery` keep their labels, which the frame ledger cites.
- **D2.** The kit's Preflight stop for the owner (a bounded correction that proved effectively new) is a Blocked if on `read-plan` and `read-delivery`; `review.dispose` routes the need to the proposing action's stop.
- **D3.** The acceptance preview is presented at `execute-now-or-hold`; a review step cannot address the owner.
- **D4.** `review.dispose` gains a `resume` route to the raising action (reach `none`), so a run whose lines are all rejected or overtaken lets the raising action take its ordinary route.
- **D5.** The archived-correction review (KM-11) is a scope condition of `review.delivery`'s read and review steps, pending A1c.
- **D6.** `review.dispose` proposes effectively new on its disposition entry; the proposing action's stop asks (Q2).
- **D7.** `review.dispose` writes its own `review disposition` entry; the review line it disposes is never edited (item 11).

## Assumptions

- **A1.** A line raised against the idea (an idea-ledger review entry) is disposed in the idea ledger's `review disposition` entry; a line raised against the change in the change ledger's. `framework.md`'s `review.dispose` already conditions its Records this way.
- **A2.** The blocker entry the preamble's blocked route writes is not declared on either ledger item in `framework.md`. The drafts name "the blocker" as the open-items fact pastes it; declaring the entry is the frame's (A4b), listed as a held item.
- **A3.** The archived own-branch correction review (KM-11: R96–R104, R396, R774) is carried on `review.delivery` as a scope condition at `read-delivery`, pending A1c's decision on whether the archived-change recovery remains.

## Tooling

- **T1.** R211's warning ("review: with out-of-scope") stays although the alternative is named in the Note; check-mapping line 118 reads the destination, not the Note. The row is resolved to `out-of-scope:other workflow`, so the warning is gone from this ledger.
- **T2.** The checker loads only this workflow's `catalogue-additions.md`, so `command:integration-check` is declared a third time here (frame, change, review). One shared additions file would remove the repetition (C1 or the mapping tool's owner).
- **T3.** With a review ledger present, the change checker reports five more warnings (25, not D6's 20): review rows R4e, R186a, R187a, R584 and R585 go to `change.write`'s plan written route, which the change distillation does not cite. They are held items here (mapping, "Rows held for other workflows"); the warnings are the cross-ledger check working as built. Problem counts are unchanged.
- **T4.** Neither the mapping checker nor the server's `/api/drafts` merges the preamble topics of `framework.md` into the drafts check, so a drafted step with `Blocked if` fails invariant 8 unless its action names a `blocked` route of its own. `review.planning` and `review.delivery` therefore carry an explicit `blocked` route that repeats the default (departure D9, held item H-C1: A4b drops them); `review.worker` cannot (a returning action has one route), so its packet check is text (departure D8). The fix is C1's: merge `framework.md`'s topics as the catalogues are merged.
- **T5.** The `resume` route's target is "the raising action", which varies; the parser accepts the text and resolves it to no action id. C1 decides how a route to the raising action is expressed.
- **T6.** `catalogue-additions.md` has no `## information:` form for a property added to an existing entry; the `of` property is declared in prose under the item's heading and carried by the whole-drafted item (design D4), which is what the checker resolves.

## Counts

After pass 4b: 1,284 rows (1,279 plus R775–R779), 0 `review:`, 0 problems and 0 warnings, normal and strict; planning 7 and 7, frame 3 and 4, change 0 and 23 (D6), change warnings 25 (T3). `drafts/review.md`: four actions, two whole-drafted Information items, one command; `drafts/templates/`: four templates and five examples; held items H-R1, H-R2, H-R3, H-R5, H-R7, H-I1–H-I4, H-T1–H-T6, H-C1, H-K1–H-K3. After pass 2b: 1,279 rows, 0 `review:`, 0 problems, 0 warnings. Sample: seed 20261109, 47 of 934 eligible rows, 1 correction (R273). Judgment calls the converter named: R644–R646 with R58b and R201 placed once on `planning.outcome-fidelity`; the acceptance preview placed once on `execute-now-or-hold` (R71, R234a, R355b, R742b); R495b (`superseded:M14`) and R727 (`rule:review.correction-routing`) confirmed: the meaning briefing is the proposing action's ("The proposing action asks"), never Stage 2's or Update's.
