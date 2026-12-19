# Harden execution reliability, verification checks, research citations, and ROI metrics

## Why
Execution loops still block unnecessarily when a cheap worker fails and retries the same weak model or hits a late runtime profile-ceiling refusal, CLI/workflow changes can pass delivery review on mocked tests alone, research workers can silently omit reports via invalid `answers:` IDs, and cost/ROI measurement misses active worker logs, model prices, and failure metrics.

## What changes
- When a task fails on the cheap executor, the execution loop escalates directly to the strong executor on retry instead of repeating the weak model and stopping on the same failure; plan checks refuse task profiles that exceed the worker ceiling before execution begins.
- Task delegation guidance uses task-level openness and coupling (decompose independent seams for the cheap executor; assign the strong executor when tightly coupled or open), and rating calibration is audited against recent plans to reduce unnecessary over-escalation.
- CLI and workflow changes require a real, non-mocked end-to-end smoke check before delivery review passes, independent delivery reviews with substantive findings require an independent re-review, and a structural test guards every CLI flag against silent `unknown option` failures.
- Submitting research validates `answers:` against open question entry IDs and rejects citing unanswered `question` entries in `Research relied on` so review packets never silently drop research reports.
- `govkit measure` discovers all current host worker logs and prices active models accurately, and every completion automatically records four ROI metrics (owner prompts, worker failure/block rate, escalation/review-finding count, and token/wall-clock cost).

## You will see
- A failed cheap-executor task automatically escalates to the strong executor on retry without waking the planner, and invalid task profile ceilings fail at plan check rather than mid-loop.
- Delivery review on CLI/workflow changes records a real non-mocked smoke run, substantive independent findings receive an independent re-review, and invalid research citations are refused at submit/check time.
- `govkit measure` and completion records report complete token/cost totals plus worker failure/block rates, owner prompts, and review/escalation counts.

## Not included
- Execution loop session/terminal cleanup or lean task packets (delivered in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

## Depends on
none

## Priority
Priority 1 of the pre-freeze sequence (followed by `owner-ux-and-visual-explorer`, then `clean-history-and-private-records`, then a 30-day govkit feature freeze).

## Capability: execution
No requirement changes: escalating directly from `executor` to `strong-executor` on failure and rejecting out-of-ceiling task profiles at plan check reinforce existing `execution` R7 (*Worker tasks run through a serial, code-owned execution loop*) and `model-selection` R3 (*Worker launches enforce the approved ceiling and scoped exceptions*).

## Capability: model-selection
No requirement changes: adding task-level openness/coupling delegation guidance and auditing rating calibration refine existing `model-selection` R2 (*The ratings pick each role's profile*) and R3 without changing who chooses models or ceilings.

## Capability: review
No requirement changes: requiring real non-mocked smoke verification, independent re-review after substantive independent findings, and structural CLI flag guards reinforce existing `review` R4, R5, and R10.

## Capability: research
No requirement changes: validating `answers:` against open question entry IDs and refusing uncited reports in `Research relied on` enforces existing `research` R2 and `review` R5.

## Capability: completion
No requirement changes: fixing host log discovery, model pricing, and recording the four ROI metrics at completion fulfills existing `completion` R5 (*its cost is measured afterwards*).

## Follow-ups taken up
- require-a-real-non-mocked-end-to-end-smo-20261217
- validate-research-answers-against-open-q-20261217
- improve-govkit-bin-lib-hand-mjs-research-20261214
- add-a-structural-test-in-tests-govkit-or-20261215
- on-retry-move-up-a-profile-tier-instead-20261214

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved and planning
- date: 2026-12-19
- session: 743edd9d-39c3-4b5a-b1a7-c9a68e66e2c5
- authority: Yes
- base: 1c478b8c3e38e919f1c417da2cd61734d62abd4c
- summary: Harden execution reliability, verification checks, research citations, and ROI metrics
- status: wanted
- note:
