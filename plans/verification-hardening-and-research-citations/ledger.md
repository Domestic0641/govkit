# Plan ledger: verification-hardening-and-research-citations
phase1-ratings: risk=middle openness=middle reach=middle

---

entry: 1
kind: approval
record: plan-ledger
plan: verification-hardening-and-research-citations
action: planning
route: plan written
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Yes
base: 1c478b8c3
summary: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce the resolved worker ceiling at plan check (before plan review), a
approved: meaning
checked: 2026-12-19T01:03:06.683Z
recorded: 2026-12-19T01:19:16.738Z


## Approved
artifact: plans/verification-hardening-and-research-citations/change.md
intent: sha256:656b613e5844883f43b3180392d5988107cd27a9f2793df781ccc85456f465a3
ratings: sha256:3df9dd96eeb0e861120c0fedb0d3ef35cfd6cce164f99e35cb06ac0fdc35a41b
plan.meaning: sha256:c85a402563a5223684b861b8af491aea69c4501560d475b5777624223b7abbd6
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce the resolved worker ceiling at plan check (before plan review), add a mechanical task-coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness task delegation rubric in `govkit/rules/ratings.md`.
- Add a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `delivery-review.md` for CLI/workflow changes (using existing proof and reuse machinery), add a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`, and keep the existing >50% + Gate 6 re-review rule (owner approved dropping mandatory independent re-review on small findings so `capabilities/review.md` stays unchanged).
- Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing unanswered `question` entries in `Research relied on`.
- Extend `govkit measure` with Codex (`last_token_usage` deltas) and Antigravity (`PLANNER_RESPONSE`) log readers, per-message pricing with `~/.config/govkit/prices.yaml` overrides, and a shared `collectRoiMetrics()` collector that writes a command-filled `## ROI metrics` pre-merge snapshot on all completion paths.

### Simpler alternatives considered

- Changing only `loop-core.mjs` defaults: rejected because `loop.mjs` overrides the execution policy at runtime.
- Hardcoding `govkit/bin/` paths for the smoke check: rejected because govkit governs general projects, not only itself.
- Keeping `Research relied on` range-only (`1..count`): rejected because any in-range `question` ID passed and caused `hand.mjs` to omit the answering report.

### Not included

- Mandatory independent re-review on every substantive finding (owner approved keeping the existing >50% + Gate 6 re-review rule).
- Execution loop session/terminal cleanup or lean task packets (already merged in `loop-hygiene-and-lean-packets`).
- Compact owner asks, sequence saving, or visual explorer (`owner-ux-and-visual-explorer`).
- Squash-merge on completion or archiving plans to a private records remote (`clean-history-and-private-records`).

### Risks and assumptions

- Assumes: Codex `last_token_usage` and Antigravity `PLANNER_RESPONSE` keys remain stable across current host versions (checked: sampled on-disk schemas in `#431`).
- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → each task trims prose to stay at or below the current limit and verifies with `node govkit/bin/text-limits.mjs`.
- Risk: Adding `## ROI metrics` to `plan-ledger.md` could break validation of historical completion entries → `records-core.mjs` / `complete-core.mjs` keeps the section optional when reading legacy entries while command-filling it on all new completions.

Workers: 0 executor, 7 strong-executor
- task 1: strong-executor — crosses loop policy, core text, docs, and fast/slow test pins
- task 2: strong-executor — integrates resolved worker ceiling and mechanical coupling check in checkPlan
- task 4: strong-executor — crosses deliver-core, deliver, zero-headroom card, and slow delivery tests
- task 6: strong-executor — spans record validation, submit flow, and standalone research remapping
- task 7: strong-executor — updates action-to-plan citation metadata contract and plan validation
- task 8: strong-executor — integrates multi-runner log parsing, pricing hierarchy, and structured ROI collector
- task 9: strong-executor — spans completion write paths, zero-headroom ledger template, and slow merge tests

### The ratings

- Risk: middle: Changes execution loop retry/escalation, plan-check worker ceiling, delivery smoke/re-review gates, research citation validation, and completion ROI metrics
- Openness: middle: Clear outcomes with bounded design choices for retry policy, ceiling enforcement, non-mocked smoke verification, citation validation, and ROI snapshot formatting
- Reach: middle: Touches execution, model-selection, review, research, and completion across loop, plan, deliver, action, record-cmd, measure, and complete modules

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 10603 words now, 10669 words planned (+66 words, +0.6%)
- govkit/rules/ratings.md: 449 words now, 496 words planned (+47 words, +10.5%)
- govkit/cards/delivery-review.md: 373 words now, 386 words planned (+13 words, +3.5%)
- govkit/records/plan-ledger.md: 746 words now, 752 words planned (+6 words, +0.8%)

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval

---

entry: 2
kind: plan-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: plan-review
route: findings
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 6972352f5
summary: Revise the reach rating, gate wiring, citation handling, smoke proof and worker assignments before execution.
reviewer: independent · openai-codex/gpt-6.2-astra
level: challenge
meaning-unchanged: yes

## Checked
Commit 6972352f5: approval ledger entry 1, plan and item, capability purposes and requirements, cited research reports 426–431, task write sets, Tests, Documentation, kit text proof and supplied standards. Compared plan-check callers in action.mjs and record-cmd.mjs, packet selection in hand.mjs and the reach rubric in ratings.md.

## Judgment
Findings. Middle risk and openness are defensible: these reversible gates affect workflow decisions, with bounded design alternatives. Reach is not middle. The Parts affected inventory covers the named task writes. The approved threshold for independent re-review should stand; do not implement the contradictory unconditional language in Intent. Host schema samples support parser design, not completeness for every session; explicit unknown coverage is preferable to a false zero. The 20-plan audit supports a warning, not a hard coupling cutoff. Five-file tasks warrant decomposition review; no token estimate establishes a 60k breach.

## Findings
- [open] Rate reach high and revisit the resulting profile selection through the approval route · evidence: ratings.md calls many parts high; the plan changes five capabilities and gates from task launch through completion, not a few adjacent parts · touches: meaning
- [open] Close the undeclared-smoke loophole and name a real command proving this CLI change itself. Show a CLI change with no declaration refused, a non-CLI change not blocked, and passing current evidence accepted · evidence: task 4.1 only checks when a proof is declared; every planned Proof runs tests or a text-limit check · touches: tasks
- [open] Ensure a citation to an answered question cannot silently omit its answering report; prove the contents of a fresh review packet, not just plan validation · evidence: task 7.2 accepts answered questions, while hand.mjs selects ledger entries by the exact cited number. The approved rejection of silent substitution leaves explicit citation of the report as a simpler alternative · touches: tasks
- [open] Wire resolved ceilings and scoped approval evidence into the actual pre-review check and test that entry point with an unapproved exception as well as an approved one · evidence: task 2 supplies context only in record-cmd.mjs, but action.mjs independently invokes checkPlan for the plan gate; listing an exception is not itself approval · touches: tasks
- [open] Assign judgment profiles with reasons for final rubric, card, template and documentation wording; separate mechanical edits from judgment or name an authorized route. Split log readers, pricing and metric aggregation where independently provable · evidence: tasks 1, 4 and 9 assign wording to strong-executor, task 3 has no profile and proves only byte size, and task 8 bundles independently testable seams despite the delegation rubric · touches: tasks
- [open] Reconcile the protected intent and definition of done with the approved exclusion rather than leaving two incompatible acceptance criteria · evidence: Intent requires independent re-review for substantive findings, while the approval explicitly retains the existing threshold and excludes mandatory re-review on small findings · touches: meaning

---

entry: 3
kind: owner-answer
record: plan-ledger
plan: verification-hardening-and-research-citations
action: level
route: raised
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 9e54b3534
summary: level: reach high (plan verification-hardening-and-research-citations)


## Rounds answered
- reach high · raised: reach: Touches five capabilities (execution, model-selection, review, research, completion) and core gates from task launch through completion across many dependent modules
- ratings: sha256:1a7329a8ecce91df2458ae732d497c233235830b0128f34186feaa2aabdc786d
