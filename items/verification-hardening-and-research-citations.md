# Harden verification checks, research citations, and cost measurement

## Why
CLI/workflow changes can still pass delivery review on mocked tests alone, research workers can write invalid `answers:` numbers that silently omit reports from review packets, CLI flags can silently fail with `unknown option`, and cost measurement misses many worker logs and newer models.

## What changes
- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes, and an independent delivery review that raised substantive findings or lacked completed checks requires an independent re-review rather than falling back to the planner's context.
- Submitting research validates `answers:` against open question entry IDs and rejects citing unanswered `question` entries in `Research relied on` so review packets never silently drop research reports.
- A structural test guards every CLI flag across command definitions against silent `unknown option` failures, and `govkit measure` discovers current host worker logs and prices active models accurately.

## You will see
- Delivery review on CLI/workflow changes records a real non-mocked smoke run, and substantive independent findings receive an independent re-review.
- Invalid research `answers:` IDs or citing a `question` instead of its `report` is refused at submit/check time.
- `govkit measure` reports complete session token and cost totals without missing active worker logs or model prices.

## Not included
- Reworking research-outside-planning lifecycle (handled in the owner's parallel change; this item runs after that change lands).
- Execution loop correctness, recovery, or session hygiene (`loop-correctness-and-recovery`, `loop-hygiene-and-lean-packets`).
- Owner-ask formatting or visual explorer (`owner-ux-and-visual-explorer`).

## Depends on
none

## Priority
Priority 3 (run after the parallel research-outside-planning change lands; may run before `owner-ux-and-visual-explorer`).

## Capability: review
No requirement changes: requiring real non-mocked smoke verification, independent re-review after substantive independent findings, and structural CLI flag guards reinforce existing `review` R4, R5, and R10.

## Capability: research
No requirement changes: validating `answers:` against open question entry IDs and refusing uncited reports in `Research relied on` enforces existing `research` R2 and `review` R5.

## Capability: completion
No requirement changes: fixing host log discovery and model pricing in `govkit measure` fulfills existing `completion` R5 (*its cost is measured afterwards*).

## Follow-ups taken up
- require-a-real-non-mocked-end-to-end-smo-20261217
- validate-research-answers-against-open-q-20261217
- improve-govkit-bin-lib-hand-mjs-research-20261214
- add-a-structural-test-in-tests-govkit-or-20261215

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-18
- session: d6e4c587-db82-4ce4-905b-22fde8428f7b
- authority: yes
- base: 7420b9fa7d71f9ecec705630117fa5386be53448
- summary: Harden verification checks, research citations, and cost measurement
- status: wanted
- note:
