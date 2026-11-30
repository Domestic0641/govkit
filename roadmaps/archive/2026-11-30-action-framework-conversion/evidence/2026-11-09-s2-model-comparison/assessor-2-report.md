# A/B assessment: S2 review workflow (passes 2b, 3, 4a, 4b), candidates X and Y

Baseline: `openspec-kit2/framework.md` (K), shared by both candidates. Working notes: `notes-Y.md`, `notes-X.md`. Kit replay summary: `replay-kit.txt`. Tools: `tools/`.
Paths: W = `roadmaps/action-framework-conversion/workspace/`.

## 1. Per-candidate counts

| Measure | Y | X |
|---|---|---|
| Check 1: rows sampled | 65 | 65 |
| Check 1: misses, material | 1 (R255) | 0 |
| Check 1: misses, minor | 3 (R608d, R166, R154a) | 2 (R53e, R83b) |
| Check 1: distillation misattributions (not draft losses) | 1 (R53e in G34) | 0 |
| Check 1: reclassified row R560 | acceptable | right |
| Check 2: elements checked | 85 | 79 |
| Check 2: elements without support | 2 (1 moderate, 1 minor) | 2 (1 material, 1 minor) |
| Check 3: conditions lost, material | 1 | 1 |
| Check 3: conditions lost, minor | 3 | 2 |
| Check 4: contradictions | 3 | 3 |
| Check 5: replay differences without a departure | 0 | 2 (1 material, 1 minor) |
| Check 4: item checks failed | 1 (item 7, per-line `of` missing) | 0 |

## 2. Findings

Weights: **M** = material, **Mod** = moderate, **m** = minor.

### Y

- **Y-1 (M). R255: the plan-review check of planned recovery terms is lost.**
  - Locator: W/conversion/review/distillation.md G41 (l.390, "adds nothing"); W/drafts/review.md l.82, `envelope-and-sequence`. No `review.planning` step states or refs `recovery.bounded`.
  - Fix: add `recovery.bounded` to the Ref of `envelope-and-sequence`, and the clause "the planned recovery envelope stays within `recovery.bounded`".
- **Y-2 (Mod). HANDOFF §c item 7 is settled only at entry level.**
  - The `of` property sits on the review entry. A review line does not name what it reviewed (it has only the existing "Step and product").
  - Locator: drafts/templates/{change,idea}-ledger/review.md l.16; review.md `change-ledger` Write rules (around l.366).
  - Fix: add a per-line `of:` (as X does) to both templates, both Information items and the five examples.
- **Y-3 (Mod). `reach: none` has no route.**
  - The ruling template and Information define `reach: none` ("the lines go back to the action that raised them"). `correction-reach` lists no `none` option and no route is Decided by none, so a run that rejects every line has no route.
  - Locator: templates/change-ledger/ruling.md l.18 and the comment; review.md l.216–306.
  - Fix: add a `resume → the raising action` route with a departure, as X's D4 does, or record it as an open question.
- **Y-4 (Mod). Departure W-2 contradicts an adopted helper.**
  - W-2 says "the packet carries the owner's request and scope, not owner feedback". The adopted `reviewer-dispatch` (K l.2650) passes "any owner feedback verbatim". No held item amends the helper.
  - In for-owner.md, Q5 is not marked "(you)" and names the source as "the review.worker card".
  - Locator: mapping, Departures W-2; review.md review.worker Notes (l.213); for-owner.md l.19.
  - Fix: mark Q5 "(you)" and add a held item for `reviewer-dispatch`.
- **Y-5 (m). R608d is lost for the delivery review.** "A helper refusal never changes coverage" appears only in `read-plan`. Fix: add the sentence to `read-delivery` (l.149), or hold it on `review.rigor`.
- **Y-6 (m). R166 is lost.** "A broad claim stays invalid until replacement proof covers the materially affected set" appears nowhere. Fix: add a held item on `evidence.reuse-truthfully` (as X's H-R5).
- **Y-7 (m). R154a is lost.** The delivery check of authority and actual prerequisites is not on `review-delivery` (l.153). Fix: add the clause.
- **Y-8 (m). R53e is misattributed.** G34 claims "Record rigor and coverage first" carries "security raises rigor, not coverage", but it does not. Fix: correct the G34 attribution, or hold the sentence.
- **Y-9 (m). The `execution-stop` Effects contradict themselves.** They say "units are recorded as not verified" and then "It changes no delivered commit and no record". Locator: review.md l.412. Fix: say which record holds "not verified" (the execute ledger entry), or drop the clause.
- **Y-10 (m). Kit source replaced without a held item.** The Kit source field of both whole-drafted Information items replaces K's provenance, which D4 forbids except where a held item says so. Fix: prepend the additions and keep K's text, as X does.
- **Y-11 (m). Item 7's report supersession is not assigned.** It is left to "`idea.research`, not drafted here" and no workflow is named; HANDOFF names C2. Fix: name C2.

### X

- **X-1 (M). Held item H-R1 inverts the kit's round count.**
  - H-R1 says "A plan review entered for a delivery finding is one correction round of that delivery, not a count of its own."
  - The cited row R771b (kit review-and-response ¶3) says such a Plan Review "starts its own count … one Change Update -> Plan Review -> Change Execute return is one Change Review correction".
  - No departure records this, and the owner is not told. In the replay (check 5) the plan review's CR4 correction becomes the second correction round of the delivery count. Any further correctable defect at delivery round 2 would then stop for the owner where the kit routes it.
  - Locator: mapping l.122 (H-R1); distillation l.303 (G36).
  - Fix: "A plan review entered for a delivery line starts its own count, naming the originating delivery review round; one pass change.write → review.planning → change.execute back to review.delivery is one correction of that line."
- **X-2 (Mod). H-R2 contradicts the adopted `review.rigor`.**
  - H-R2 ("What coverage means") says "Effectively new: … extensive interacting changes or cumulative effects make the target equivalent to a first review".
  - The adopted rule says "A correction is bounded unless it replaces the result or its framing; size … do not make it effectively new" (owner Q3, 2026-10-26). X's own `correction-reach` says the same.
  - Locator: mapping l.123; distillation G37.
  - Fix: drop the "extensive interacting changes or cumulative effects" clause (Y's G34 cuts it for this reason).
- **X-3 (m). The new example contradicts itself.** In `examples/change-ledger/review-disposition.md`, l.17 says "execution stopped at d8e4f21", but the Route section (l.38) says "The route's command stopped nothing: no execution was live". Fix: change the summary to "no execution live".
- **X-4 (m). The idea-ledger Definition still puts the disposition on the review line.** It keeps "Every correction is a review line whose disposition names the layer it reaches" and "Findings, dispositions … of a review are written here" (review.md l.349). This contradicts X's own added rule that the disposition lives in the `review disposition` entry. H-I3 and H-I4 do not touch it. Fix: extend H-I3 to reword both sentences (as Y's HI-4 does).
- **X-5 (m). R83b: no `Command:` on two routes.** `plan passed` and `delivery passed` (l.73, l.146) declare no `Command:`; `session-launch` is named only in Notes. This is also replay difference 2. Fix: add `Command: session-launch`, or record a departure.
- **X-6 (m). R53e: the sentence is missing from the plan review.** "Security or permission raise rigor, not coverage" appears only in `read-delivery`; planning `read-plan` (l.27) lacks it. Fix: add it to `read-plan`.
- **X-7 (m). for-owner.md has two wrong cross-references.**
  - "The round count … is a held item (Q2 below)": Q2 is the effectively-new question, and the round-count item is H-R1.
  - "held item H6": the item is H-K1.
  - Fix: correct both references and put H-R1 to the owner.
- **X-8 (m). Extra example beyond the design's rule.** The new example `examples/change-ledger/review-disposition.md` goes beyond "replacement examples only where a K example would contradict" (design). It is harmless apart from X-3. Fix: keep it as a held item or drop it.
- **X-9 (m). Blocked-if rows cited from the planning action.** `read-delivery`'s Blocked if cites R69e and R608c, whose destination is `review.planning/read-plan/blocked`. Fix: re-point the rows, or cite them as shared.

## 3. Head to head

| Check | Result | Basis |
|---|---|---|
| 1. Rows to drafts | **X better** | X has 2 minor misses; Y has 1 material miss (R255) and 3 minor, plus a misattribution. X carries R255, R608d, R166, R154a, R150h and R58a. R560 is right in X and acceptable in Y. |
| 2. Drafts to rows | **No material difference** | Both mappings name existing groups and rows for every element, and every cited row exists. Each candidate has 2 unsupported elements. X's include the material H-R1 inversion; Y's include the unrouted `reach: none`. Each Information item differs from K only where held items say, except Y's replaced Kit source. |
| 3. Conditions lost per group | **No material difference** | Each loses 1 material condition: Y loses R255 (recovery terms in the plan review); X loses and inverts R771b (the plan review's own count). Y has 3 minor losses, X has 2. |
| 4. Required items | **X better** | X settles all six items, including a per-line `of` and the item 7 pairs table. It closes the all-rejected path with a recorded `resume` route. Y's item 7 is entry-level only and `reach: none` has no route. Y's `ruling` name avoids the collision more cleanly, and Y fixes the idea ledger's wording. Each has 3 contradictions; Y's include an unflagged change to the adopted `reviewer-dispatch`. Both walk the four documentation scenarios correctly. |
| 5. Replay | **Y better** | Y reproduces the kit round with no unrecorded difference: delivery count round 1 → ruling, correct plan → plan review "starts its own count" → CR4 newly exposed → round 2 stable → session-launch → delivery round 2 of the same count. X merges the plan review count into the delivery count (H-R1, no departure) and has no `Command:` on `plan passed`. |
| 6. Owner-facing quality | **No material difference** | Y is clearer and its item 29 options are better argued, but Q5 hides an owner decision. X is more complete (departures, assumptions), but denser, has two wrong references and hides H-R1. |

## 4. Overall verdict

**X better, low confidence (about 60%).**

Reasons:
- **X is better on the two checks that measure coverage of the kit and of the required items.**
  - In the fixed sample it loses nothing material, while Y loses the plan review's check of recovery terms (R255).
  - It settles HANDOFF item 7 as written (each review line names what it reviewed).
  - It gives `review.dispose` a recorded route when every line is rejected.
  - It names every item 7 pair with its owner.
- **X's most serious defect is narrow, one sentence, but consequential.** Held item H-R1 reverses the kit's rule that a plan review entered for a delivery finding starts its own count. The replay shows the effect: the delivery count is spent faster, and the round-limit stop can come earlier than the kit allows. X also proposes an effectively-new ground (H-R2) that contradicts the adopted `review.rigor`. Both are held rule texts, so A4b would adopt them into shared rules unless they are caught. Each needs a one-sentence fix.
- **Y's defects are more numerous and spread across the work.** They include one material loss (R255), item 7 left at entry level, an unrouted `reach: none`, and a change to the adopted `reviewer-dispatch` presented to the owner as already settled. Each is also small to fix, but together they leave more unfinished than X's two rule sentences.
- **Why confidence is low.** Y is the more faithful replay of the real round, and its `ruling` naming and idea-ledger rewording are cleaner. If X's H-R1 inversion counts more heavily than Y's R255 loss and item 7 gap, the result is close to no material difference.
- Style and length differences (Y's terser for-owner sheet, X's three-step `review.delivery`) were not counted as quality differences.
