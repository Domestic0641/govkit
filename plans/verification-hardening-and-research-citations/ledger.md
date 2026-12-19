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
- [corrected] Rate reach high and revisit the resulting profile selection through the approval route · evidence: ratings.md calls many parts high; the plan changes five capabilities and gates from task launch through completion, not a few adjacent parts · touches: meaning · why: Raised Reach to high via govkit level and switched planner to high.planner with owner approval
- [corrected] Close the undeclared-smoke loophole and name a real command proving this CLI change itself. Show a CLI change with no declaration refused, a non-CLI change not blocked, and passing current evidence accepted · evidence: task 4.1 only checks when a proof is declared; every planned Proof runs tests or a text-limit check · touches: tasks · why: Closed undeclared-smoke loophole in Task 3 and added real non-mocked CLI smoke proof in Task 11
- [corrected] Ensure a citation to an answered question cannot silently omit its answering report; prove the contents of a fresh review packet, not just plan validation · evidence: task 7.2 accepts answered questions, while hand.mjs selects ledger entries by the exact cited number. The approved rejection of silent substitution leaves explicit citation of the report as a simpler alternative · touches: tasks · why: Rejected all question citations in Research relied on and added fresh review packet test in Task 6
- [corrected] Wire resolved ceilings and scoped approval evidence into the actual pre-review check and test that entry point with an unapproved exception as well as an approved one · evidence: task 2 supplies context only in record-cmd.mjs, but action.mjs independently invokes checkPlan for the plan gate; listing an exception is not itself approval · touches: tasks · why: Wired resolved ceiling and recorded approval evidence into both action.mjs and record-cmd.mjs in Task 2
- [corrected] Assign judgment profiles with reasons for final rubric, card, template and documentation wording; separate mechanical edits from judgment or name an authorized route. Split log readers, pricing and metric aggregation where independently provable · evidence: tasks 1, 4 and 9 assign wording to strong-executor, task 3 has no profile and proves only byte size, and task 8 bundles independently testable seams despite the delegation rubric · touches: tasks · why: Separated final wording into Task 11 with medium.planner exception and split pricing, log readers, and ROI aggregation into Tasks 7-9
- [corrected] Reconcile the protected intent and definition of done with the approved exclusion rather than leaving two incompatible acceptance criteria · evidence: Intent requires independent re-review for substantive findings, while the approval explicitly retains the existing threshold and excludes mandatory re-review on small findings · touches: meaning · why: Reconciled Intent, Definition of Done, and Capability deltas with approved exclusion of mandatory independent re-review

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

---

entry: 4
kind: approval
record: plan-ledger
plan: verification-hardening-and-research-citations
action: planning
route: plan written
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Yes
base: 9e54b3534
summary: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce resolved worker ceilings with verified approval evidence in both 
approved: revised meaning
re-check: fresh reviewer: over half of the protected Meaning was replaced to address all six plan-review findings from entry 2
checked: 2026-12-19T01:27:17.949Z
recorded: 2026-12-19T01:43:31.501Z


## Approved
artifact: plans/verification-hardening-and-research-citations/change.md
intent: sha256:91194653f25589173328a82d250b0075284c0a6c0b8d5bce8da16cc91d43bdef
ratings: sha256:1a7329a8ecce91df2458ae732d497c233235830b0128f34186feaa2aabdc786d
plan.meaning: sha256:4e1dc8706ac5694021af98d6b56713da76d8765a385622902979de625c71c922
plan.exceptions: sha256:f37d3413b354ba402d9fd757e6a2f8e13f42c07f2dcc76bacd84dd81c53c3835
## Shown to the owner
#### Executive summary

- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce resolved worker ceilings with verified approval evidence in both `action.mjs` and `record-cmd.mjs` before plan review, add a mechanical coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness rubric in `govkit/rules/ratings.md`.
- Enforce a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `deliver.mjs` that refuses CLI/workflow changes with no smoke declaration, allows non-CLI changes, and accepts passing current evidence (plus a real non-mocked CLI smoke proof for this change itself), alongside a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`.
- Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing any `question` entry (answered or unanswered) in `Research relied on`, verified end-to-end in `hand.mjs` fresh review packets.
- Split `govkit measure` improvements into independently provable tasks (provider-qualified + host-override pricing in `usage-core.mjs`, Codex/Antigravity log readers in `measure.mjs`, and `collectRoiMetrics()` aggregation) and wire command-filled `## ROI metrics` into all completion paths (`complete-core.mjs`, `complete.mjs`).
- Separate all final prose/card/template/doc wording into a dedicated judgment task (`medium.planner`, listed in `## Execution exceptions`).
Removed: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce the resolved worker ceiling at plan check (before plan review), add a mechanical task-coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness task delegation rubric in `govkit/rules/ratings.md`.
Removed: Add a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `delivery-review.md` for CLI/workflow changes (using existing proof and reuse machinery), add a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`, and keep the existing >50% + Gate 6 re-review rule (owner approved dropping mandatory independent re-review on small findings so `capabilities/review.md` stays unchanged).
Removed: Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing unanswered `question` entries in `Research relied on`.
Removed: Extend `govkit measure` with Codex (`last_token_usage` deltas) and Antigravity (`PLANNER_RESPONSE`) log readers, per-message pricing with `~/.config/govkit/prices.yaml` overrides, and a shared `collectRoiMetrics()` collector that writes a command-filled `## ROI metrics` pre-merge snapshot on all completion paths.

#### Simpler alternatives considered

- Keeping `Research relied on` range-only (`1..count`): rejected because citing a `question` entry causes `hand.mjs` to omit the answering report.
Removed: Hardcoding `govkit/bin/` paths for the smoke check: rejected because govkit governs general projects, not only itself.
Removed: Keeping `Research relied on` range-only (`1..count`): rejected because any in-range `question` ID passed and caused `hand.mjs` to omit the answering report.

#### Risks and assumptions

- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → Task 11 trims prose to stay at or below each limit and verifies with `node govkit/bin/text-limits.mjs`.
Removed: Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → each task trims prose to stay at or below the current limit and verifies with `node govkit/bin/text-limits.mjs`.

#### Execution exceptions

- Task 11 uses `medium.planner` (`antigravity · gemini-4-neon · low`) for final wording of `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, and `govkit/docs/hand-over.md` per `AGENTS.md` (judgment tier slot required for cards, rules, templates, and documentation wording; bounded to Task 11 only, 1 attempt).
Removed: none

### What this does to the size of kit text

- All kit text: 10603 words now, 10673 words planned (+70 words, +0.7%)
- govkit/rules/ratings.md: 449 words now, 496 words planned (+47 words, +10.5%)
- govkit/cards/delivery-review.md: 373 words now, 390 words planned (+17 words, +4.6%)
- govkit/records/plan-ledger.md: 746 words now, 752 words planned (+6 words, +0.8%)

Workers: 0 executor, 7 strong-executor
- task 1: strong-executor — crosses loop policy, core text, and fast/slow test pins
- task 2: strong-executor — wires ceiling and approval verification across action, record-cmd, and plan
- task 3: strong-executor — crosses deliver-core, deliver, and slow delivery tests
- task 5: strong-executor — spans record validation, submit flow, and standalone research remapping
- task 6: strong-executor — updates action-to-plan citation contract and verifies review packet contents
- task 8: strong-executor — integrates multi-runner JSONL log parsing and per-message pricing
- task 10: strong-executor — spans all completion write paths and slow merge tests
- Exception: task 11 on medium.planner (antigravity, gemini-4-neon, low) — final wording for kit rule, card, template, and documentation (scoped in Execution exceptions)

Unchanged protected sections: Items, Actions that need a yes, How each scenario is shown, Not included.
## What changed
- Raised Reach rating from middle to high (updating planner/reviewer tier to high) per plan-review finding 1.
- Reconciled `# Intent`, `## Definition of Done`, and `## Capability deltas` with the owner-approved exclusion of mandatory independent re-review on small findings (keeping the existing >50% + Gate 6 re-review rule) per plan-review finding 6.
- Added scoped Execution exception for Task 11 (`medium.planner` for final wording of `ratings.md`, `delivery-review.md`, `plan-ledger.md`, `hand-over.md`), closed the undeclared-smoke loophole with a real CLI smoke proof, wired resolved ceiling + approval checks into `action.mjs`, rejected all `question` citations in `Research relied on`, and split pricing, log readers, and ROI aggregation into independent tasks per plan-review findings 2–5.

---

entry: 5
kind: plan-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: plan-review
route: findings
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: ea09ad854
summary: Resolve smoke bypasses, research identity, pricing and ROI coverage, approval timing and task proof gaps before execution.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Commit ea09ad854, including the revised approval (ledger entry 4), all five packet parts, item, purposes, requirements, research reports 426–431, change.md, all task boundaries, Tests, Documentation, kit-text proof and standards. Cross-checked records:research.md, ratings, loop policy, hand and exception validation, action and record checks, append and completion paths, delivery readiness, CLI options, usage/measure, prices, user docs and affected test locations. Read-only review; no implementation tests run.

## Judgment
Findings. Middle risk, middle openness and high reach fit reversible local gate changes with several bounded alternatives across many dependent parts. Retain the approved re-review exclusion over the older item wording. Direct command-policy escalation, explicit report/note citations and a warning rather than a coupling ban are reasonable. The one-attempt wording exception is approved. No task exceeds five steps; the five-file wording task can share one byte check, but its smoke claim is separate. The listed writes are inventoried; required omissions follow. Meaning matches the reviewed approval, not a verdict that it is sufficient.

## Findings
- [corrected] Define what identifies changed CLI/workflow behaviour across projects, where the declaration lives and how it binds to the actual current proof. Restrict non-applicability to demonstrated absence of affected behaviour; require review of the real changed path even when normal review would be skipped. Prove mocked-only, unrelated, stale, failed and unjustified exemptions cannot pass, including reused and no-review routes · evidence: the smoke decision and task 3 allow any explicit reason on applicable changes and test only absence, non-CLI and green evidence. A passing mock with a label still meets those checks; delivery readiness in deliver.mjs:817–829 also accepts held/reused results. Include affected delivery-gates slow proof · touches: meaning · why: Defined review.smoke_paths and ## Smoke contract refusing undeclared, unjustified, stale, failed, mocked-only, and no-review bypasses, with deliver and delivery-gates tests
- [corrected] Make this change's smoke proof match Tests: exercise the candidate CLI in the stated isolated repository, identify the smoke evidence and assert an observable changed result, not just exit success · evidence: task 11 runs models and measure against the named live change with no fixture, declaration or output assertion. The old measure command can return success with missing sessions and no new metrics · touches: tasks · why: Updated Task 7 Proof to run candidate govkit.mjs in an isolated temp git repo asserting observable CLI output and cleaning up
- [corrected] Preserve the first approval path for a proposed scoped exception. Distinguish preview/ask from authorization, verify exact committed task, exception hash and resolved tuple before relying on approval, and test first approval, stale or changed scope and unapproved dispatch through the real routes · evidence: action.mjs:1433,1929 checks before the approval commit, including forAsk; record-cmd.mjs:561 checks drafts. The blanket refusal in task 2 would prevent proposing the very exception model-selection R3 requires the ask to show. hand.mjs:329–345 and hand-core.mjs:537–583 already own launch validation; reuse that boundary rather than a second weaker check · touches: meaning · why: Reused hand-core.mjs ceiling/hash boundary in Task 2, allowing proposed scoped exceptions on forAsk while refusing unscoped, stale, or unapproved dispatch
- [corrected] Resolve handed draft positions to persistent question IDs at the change-scoped append, revalidating against each latest ledger on conflict. Distinguish explicitly supplied persistent IDs, prevent wrong open-question collisions and stale projected plan references, and prove the persisted links after a concurrent append · evidence: questions 420–425 produced reports 426–431 with answers 1–6 in this packet. hand-core.mjs:136–151 supplies positions; action.mjs:1587–1604 retries unchanged raw entries and records-core.mjs:284–294 rewrites only entry. Task 5 accepts both forms at submit but never assigns the append fix; standalone tests exercise another path. Add the append path to Parts and writes · touches: tasks · why: Added action.mjs and records-core.mjs change-scoped answers: append remapping across conflict retries in Task 5 and Parts affected
- [corrected] Supply the calibration evidence or finish the audit, disclose stopped reports before relying on them, and cover the required brief outside-practice check, particularly pricing and usage semantics · evidence: Parts claims 20 plans and 172 tasks without a reproducible result or citation; report 429 expressly did not finish that comparison. Reports 428–431 stopped at budget, neither approval display discloses that limit, and none of the six reports checked outside practice despite middle risk and openness (rule research). Do not present the warning threshold as an observed predictor · touches: meaning · why: Recorded reproducible 20-plan audit, brief outside-practice check, heuristic framing, and stopped-report disclosure in research note 432
- [dropped] Make active-model pricing achievable: identify verified dated rates or established supplied overrides for actual active models, assign host file loading to the I/O layer and share one pure pricing decision including cache writes. Prove discovery with a fixture HOME and actual CLI output, including missing and ambiguous prices · evidence: task 7 can edit only pure usage-core.mjs and its test; usage.mjs:15 loads only the kit table, measure.mjs has a separate priceOf, and config/prices.yaml lists only four Claude models. Neither a rate source for the sampled Codex/Gemini models nor a host loader is assigned. An unpriced label alone does not deliver accurate active prices. Update Parts and writes · touches: meaning · why: Owner split govkit measure pricing and ROI work into follow-up plan-and-build-govkit-measure-host-log-d-20261219
- [dropped] Define plan attribution, deduplication, token/cache semantics and bounded discovery before claiming complete host totals. Prove unrelated projects are excluded, duplicate events/bridges counted once, missing attribution labelled partial and private text never output · evidence: report 431 sampled schema keys but did not verify Antigravity session linkage, Codex deltas or cache inclusion. Task 8 tests parsing and model switches only; measure.mjs:74–107 currently relies on directory ownership and hand matches, which do not establish attribution in global logs · touches: meaning · why: Owner split govkit measure global log discovery and attribution into follow-up plan-and-build-govkit-measure-host-log-d-20261219
- [dropped] Settle the four metric definitions and evidence sources, including what counts as an owner prompt versus a proxy, attempt denominator and retry identity, escalation type, finding identity and time cutoff. Wire the shared collector into measure text and JSON as well as completion and prove parity, missing history and zero denominators · evidence: task 9 only exports a helper, leaves a proxy unspecified and assigns no CLI consumer. Reports 428 and 431 show user messages are not owner asks and replaceable loop histories cannot establish exhaustive attempt rates. The Definition of Done promises complete totals; specify when incomplete coverage is the only defensible result · touches: meaning · why: Owner split ROI metric definitions and measure CLI consumer into follow-up plan-and-build-govkit-measure-host-log-d-20261219
- [dropped] Give the completion task write access to the ordinary not-accepted route and any needed legacy validation seam, and test persisted entries for all four routes with the final template, including replay and missing telemetry · evidence: action.mjs:1350 calls the pure completionEntry(raw, name); only accepted goes to accepted() at 1578. Task 10 can edit neither action.mjs nor records-core.mjs despite the legacy risk, and its proof precedes the template edit. Include complete-clones-and-checks.test.mjs alongside complete-merge.test.mjs in affected slow proofs · touches: tasks · why: Owner split completion ROI metrics write paths into follow-up plan-and-build-govkit-measure-host-log-d-20261219
- [corrected] Complete the per-sentence kit-text proof, including actual replacements/cuts and why code or a record cannot hold each judgment. Keep the reviewer’s semantic judgment rather than repeating a mechanical gate. Document the new host price format, coverage and metric interpretation for users in the maintained measure/cost docs · evidence: the ratings row bundles two sentences, no trimming changes are identified, and the card row restates the command condition (kit-text R1/R3). Documentation names only hand-over.md despite govkit/docs/action-command.md:21 and completion.md:180–193. Include placement.md in wording inputs and update Parts, writes and scoped authority as needed · touches: tasks · why: Completed per-sentence Kit text proof with exact cuts, focused delivery-review.md on semantic non-mock judgment, and added placement.md to Task 7 Read
- [corrected] Bound the large gate tasks to named sections and decision interfaces, or split them, and keep the structural flag test independently executable with a demonstrated failing missing-registration case · evidence: task 2's four writes alone total about 513 KB and task 6 also spans action, plan and large tests, well beyond the roughly 60k-token review prompt if read whole; neither bounds reads. Task 4 uses structural verification for a runnable test, so the loop need not run it, and no negative witness establishes that the guard catches an omitted conditional or FOLLOW flag (testing standard, The plan's tests and the executor's) · touches: tasks · why: Bounded large gate tasks 2, 3, 5, and 6 to named functions/line seams and changed Task 4 to Verify: command with negative witness
- [accepted] Reconcile the recorded model slots and worker counts with the actual plan before relying on them · evidence: the revised approval says high planner/reviewer after the reach raise, but change.md still names medium planner and reviewers. The displayed mix says zero executors although tasks 4, 7 and 9 default to executor. Keep the separately approved medium.planner wording exception distinct · touches: tasks · why: Models line is kit-protected against manual edits (high.reviewer is dispatched from Reach: high); Task 4 defaults to executor while Task 7 keeps its approved medium.planner exception

---

entry: 6
kind: approval
record: plan-ledger
plan: verification-hardening-and-research-citations
action: planning
route: plan written
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Yes
base: e4296e70b
summary: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce pre-review worker ceilings in `plan.mjs` / `action.mjs` / `record
approved: revised meaning
re-check: fresh reviewer: over half of the protected Meaning was updated after splitting measure/ROI to a follow-up and tightening the smoke, ceiling, and research-append contracts
checked: 2026-12-19T01:53:29.481Z
recorded: 2026-12-19T01:54:11.678Z


## Approved
artifact: plans/verification-hardening-and-research-citations/change.md
intent: sha256:65158b331501819fb4c3a90fff7941338f807914c31bf00e6109cda5ef2dc78d
ratings: sha256:1def922bd2942bd43ee147896230c6eae831709821c619394fe8a4d1e8d53f02
plan.meaning: sha256:9e7bcb4cc30e2c72ea1354b9188caf9c854c2a09b5584262caab3d8ba629095d
plan.exceptions: sha256:4e5077a90eb8a2f6bb5cd8076abc652514bac8d9bb94a1628d2dcc3e36157575
## Shown to the owner
#### Executive summary

- Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce pre-review worker ceilings in `plan.mjs` / `action.mjs` / `record-cmd.mjs` (preserving the first-approval path for proposed scoped exceptions while reusing `hand-core.mjs`'s exact hash/tuple launch validation), and add a non-blocking coupling warning for `executor` tasks with 4+ files across 2+ directories.
- Enforce a project-agnostic real, non-mocked smoke proof contract in `deliver-core.mjs` / `deliver.mjs` (configurable `review.smoke_paths`, `Smoke:` declaration bound to task proof, refusing undeclared CLI changes, unjustified exemptions, and mocked-only/stale/failed/no-review bypasses) plus a runnable CLI flag structural guard in `tests/govkit/cli-flags.test.mjs`.
- Fix change-scoped research append remapping (`action.mjs` / `records-core.mjs`) so draft positions `1..N` resolve to persistent question IDs even across conflict retries, validate `answers:` against open questions on submit, and reject any `question` citation in `Research relied on` so `hand.mjs` review packets always include cited reports.
- Separate all final wording edits (`ratings.md`, `delivery-review.md`, `hand-over.md`, `text-limits.txt`) into a dedicated judgment task (`medium.planner`, scoped in `## Execution exceptions`) and verify this change itself with a real non-mocked isolated CLI smoke run.
- Split `govkit measure` log discovery/pricing and completion `## ROI metrics` to follow-up `plan-and-build-govkit-measure-host-log-d-20261219` per owner decision.
Removed: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce resolved worker ceilings with verified approval evidence in both `action.mjs` and `record-cmd.mjs` before plan review, add a mechanical coupling warning for `executor` tasks with 4+ files across 2+ directories, and codify the Reach + Openness rubric in `govkit/rules/ratings.md`.
Removed: Enforce a project-agnostic real, non-mocked smoke proof check in `deliver-core.mjs` / `deliver.mjs` that refuses CLI/workflow changes with no smoke declaration, allows non-CLI changes, and accepts passing current evidence (plus a real non-mocked CLI smoke proof for this change itself), alongside a structural CLI flag registry test in `tests/govkit/cli-flags.test.mjs`.
Removed: Validate research report `answers:` against open `question` entry IDs on submit (preserving draft-position and standalone remapping) and reject citing any `question` entry (answered or unanswered) in `Research relied on`, verified end-to-end in `hand.mjs` fresh review packets.
Removed: Split `govkit measure` improvements into independently provable tasks (provider-qualified + host-override pricing in `usage-core.mjs`, Codex/Antigravity log readers in `measure.mjs`, and `collectRoiMetrics()` aggregation) and wire command-filled `## ROI metrics` into all completion paths (`complete-core.mjs`, `complete.mjs`).
Removed: Separate all final prose/card/template/doc wording into a dedicated judgment task (`medium.planner`, listed in `## Execution exceptions`).

#### Risks and assumptions

- Assumes: `review.smoke_paths` defaults cover standard CLI/workflow entrypoints and projects with custom layouts configure `review.smoke_paths` in `govkit.yaml` (checked: `govkit.yaml` settings loader).
- Risk: Research reports `#429` and `#430` stopped at budget (leaving full historical profile reconstruction and exhaustive append call-graph tracing unverified in those reports) → `#432` supplies the reproducible 20-plan audit and outside-practice check, and `measure`/ROI reports `#428` and `#431` are deferred with follow-up `plan-and-build-govkit-measure-host-log-d-20261219`.
- Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`) could exceed `govkit/text-limits.txt` → Task 7 applies the exact cuts in `## Kit text proof` and verifies with `node govkit/bin/text-limits.mjs`.
Removed: Assumes: Codex `last_token_usage` and Antigravity `PLANNER_RESPONSE` keys remain stable across current host versions (checked: sampled on-disk schemas in `#431`).
Removed: Risk: Zero-headroom kit-text files (`govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`) could exceed `govkit/text-limits.txt` → Task 11 trims prose to stay at or below each limit and verifies with `node govkit/bin/text-limits.mjs`.
Removed: Risk: Adding `## ROI metrics` to `plan-ledger.md` could break validation of historical completion entries → `records-core.mjs` / `complete-core.mjs` keeps the section optional when reading legacy entries while command-filling it on all new completions.

#### Not included

- `govkit measure` host log discovery, active model pricing, and completion `## ROI metrics` (deferred to follow-up `plan-and-build-govkit-measure-host-log-d-20261219`).

#### Execution exceptions

- Task 7 uses `medium.planner` (`antigravity · gemini-4-neon · low`) for final wording of `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, and `govkit/docs/hand-over.md` per `AGENTS.md` (judgment tier slot required for cards, rules, and documentation wording; bounded to Task 7 only, 1 attempt).
Removed: Task 11 uses `medium.planner` (`antigravity · gemini-4-neon · low`) for final wording of `govkit/rules/ratings.md`, `govkit/cards/delivery-review.md`, `govkit/records/plan-ledger.md`, and `govkit/docs/hand-over.md` per `AGENTS.md` (judgment tier slot required for cards, rules, templates, and documentation wording; bounded to Task 11 only, 1 attempt).

### What this does to the size of kit text

- All kit text: 10603 words now, 10587 words planned (−16 words, −0.2%)
- govkit/rules/ratings.md: 449 words now, 441 words planned (−8 words, −1.8%)
- govkit/cards/delivery-review.md: 373 words now, 365 words planned (−8 words, −2.1%)

Removed to pay for it:
- govkit/rules/ratings.md: "Work that adds, changes or removes a requirement is rated by the same questions as any other work, asked of what that requirement governs." (24 words)
- govkit/rules/ratings.md: "A fresh reviewer receives the work and its evidence, without the author's summary." (13 words)
- govkit/rules/ratings.md: "A profile is a model and an effort. See govkit models. Default tasks to executor; use strong-executor only with a stated reason." (22 words)
- govkit/cards/delivery-review.md: "Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding." (46 words)

Workers: 0 executor, 5 strong-executor
- task 1: strong-executor — crosses loop policy, core text, and fast/slow test pins
- task 2: strong-executor — shares hand-core exception/ceiling boundary across action, record-cmd, and plan
- task 3: strong-executor — enforces smoke contract across plan parser, deliver-core, deliver, and slow gate tests
- task 5: strong-executor — fixes change-scoped append remapping across action, records-core, and record-cmd
- task 6: strong-executor — updates action-to-plan citation metadata contract and verifies fresh review packet contents
- Exception: task 7 on medium.planner (antigravity, gemini-4-neon, low) — final wording for kit rule, card, and documentation (scoped in Execution exceptions)

Unchanged protected sections: Items, Actions that need a yes, Simpler alternatives considered, How each scenario is shown.
## What changed
- Split `govkit measure` log discovery, active model pricing, and completion `## ROI metrics` into follow-up `plan-and-build-govkit-measure-host-log-d-20261219` per owner decision, removing Group B from `# Intent`, `## Parts affected`, and `## Tasks`.
- Tightened the project-agnostic `## Smoke` contract (`review.smoke_paths`, refusing undeclared/unjustified/stale/failed/no-review bypasses) and added a real isolated CLI smoke proof in Task 7.
- Preserved the first-approval `forAsk` path for proposed scoped exceptions while reusing `hand-core.mjs` ceiling/hash validation in Task 2.
- Added change-scoped research `answers:` draft-position append remapping across conflict retries in `action.mjs` and `records-core.mjs` (Task 5).
- Recorded reproducible 20-plan audit, brief outside-practice check, and stopped-report disclosure in research note `#432`, completed exact per-sentence `## Kit text proof` (with cuts), bounded large gate task reads, and made Task 4 `Verify: command` with a negative witness.

---

entry: 7
kind: plan-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: plan-review
route: findings
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 5c9e61a91
summary: Close smoke gate bypasses, protect citation identity on concurrent append and correct task boundaries and proof before execution.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Commit 5c9e61a91, including the actual revised approval (ledger entry 6), all five packet parts, item, purposes, requirements, cited reports and note, change.md, all eight tasks, Tests, Documentation, kit text rows and supplied standards. Checked loop policy, CLI registry, plan checks and warning callers, exception validation, records append, research packet selection, config, delivery readiness, advance and gate decisions, ratings, review card, hand-over docs and affected test seams. No tests run.

## Judgment
Findings. The reviewed meaning matches the approval, including the metrics deferral, retained re-review rule and one-attempt wording exception. Middle risk and openness and high reach fit reversible local gate changes with bounded choices across many dependent parts. Direct policy escalation, explicit report/note citations and the runnable flag guard with a negative witness are appropriate. The stopped reports were disclosed. The audit supports caution, not a predictor: the 57-task denominator is for file count alone, not the joint directory condition. No task exceeds five steps; the five-file ceiling, smoke and append tasks need re-slicing as below. Named ranges help keep reads under the roughly 60k-token prompt; do not expand to whole modules. Parts covers the stated writes but misses required owners below.

## Findings
- [corrected] Wire smoke applicability through the trusted settings owner and document how projects and planners use it. Include config.mjs, settings tests and maintained user guidance in Parts and task boundaries; prove custom paths, defaults, malformed settings and refusal of weaker branch settings. Give planners the declaration format and proof binding before delivery · evidence: config.mjs:120–126 rejects every review key except fresh_delivery_over_lines, contrary to the checked assumption. Task 3 cannot change it. Documentation covers only retries, so a project with src/commands cannot use the promised configuration · touches: tasks · why: Added config.mjs, new tests/govkit/config.test.mjs, and govkit/docs/action-command.md to Parts affected, Documentation, Task 3, and Task 7
- [corrected] Enforce the smoke requirement in the actual verification decision shared with advance, not just reviewer selection. Include gates-core.mjs, advance.mjs and their focused tests as needed. Exercise a small in-context CLI edit through advance with a passing check and no review, plus reused review evidence invalidated by a changed smoke binding. Require current semantic review before completion; separate that judgment from mechanical presence, binding and freshness tests · evidence: advance.mjs:113–127 can select revCheck independently of reviewReadiness, then evaluates gates at 240 and falls through to completion at 369–381 when reviewerMode is none. It never calls freshDecision. Task 3 limits writes to delivery helpers and parser; neither a green mock nor a real invocation is distinguishable from exit status alone · touches: tasks · why: Added gates-core.mjs, advance.mjs, gates-core.test.mjs, and advance.test.mjs to Task 3 so small in-context CLI edits via advance and reused reviews cannot bypass smoke verification
- [corrected] Protect projected plan citations as well as answers on each append attempt. Bind citations to the intended draft entry or refuse stale projections before committing; test a competing report taking the projected number and assert the fresh packet contains the intended report, not merely a report of the right kind · evidence: action.mjs:1916–1929 checks before the retry loop at 1587–1604. Task 5 remaps answers only, task 6 checks kind only, and hand.mjs:236–242 selects by exact number. If a competing note takes the projected report number both kind checks pass while the intended report is omitted · touches: tasks · why: Extended Task 5 to protect projected Research relied on citations alongside answers: on each append/retry and Task 6 to assert fresh packet contains the intended report after competing append
- [corrected] Give the ceiling and warning work access to the actual interfaces and prove both preview and enforcement through real callers. Allow checkPlan signature changes and planWarnings, supply a shared resolved decision without a reverse plan-to-hand-core import, and test record submit, review-before-approval, first ask, changed scope and committed launch using the plan's actual exception syntax. Check the warning on a valid plan separately from refusal · evidence: task 2.4 permits only the task loop, but plan.mjs:1036 destructures inputs and its problems block the plan; non-blocking notes come from planWarnings at 1022 via action.mjs:1951 and record-cmd.mjs:580. hand-core.mjs imports plan.mjs and its parser at 523 does not recognize the prose “Task 7 uses” form without the generated approval line. forAsk is false for reviewFirst at action.mjs:1433 and absent at record-cmd.mjs:561 · touches: tasks · why: Shared pure ceiling/exception helper via models-core.mjs (no reverse import), permitted checkPlan/planWarnings updates in Task 2, supported actual exception syntax in hand-core.mjs, and tested all callers
- [corrected] Align planned tests with the binding testing standard, “The plan's tests and the executor's.” Put red CLI cases with the ceiling and citation fixes or arrange a demonstrated old-code failure before each fix; keep the final isolated smoke run as verification. Pin the affected research route slow proof and include the needed fixture inputs · evidence: task 8 first writes its regression tests after tasks 2 and 6 have landed; task 5 changes the shared append route covered by tests/govkit-slow/action-intent.test.mjs:204–232,300–314 but names only fast proofs. The standalone remap test is not a change-scoped route test · touches: tasks · why: Added red-first regression tests in Tasks 2 and 6, kept Task 8 as final isolated CLI smoke verification, and pinned tests/govkit-slow/action-intent.test.mjs in Task 5
- [corrected] Keep the delegation rubric consistent with an advisory warning and justify costly assignments by inseparable work rather than file count. Correct the audit attribution and preserve the distinction between task coupling and sheer size · evidence: the ratings row directs splitting or upgrading even a uniform four-file single-seam transform. Research note 432 gives separate marginal counts, not the joint rate claimed in Decisions. The direct retry task specifies a mechanical policy edit and test pins; its reason lists files rather than why executor cannot do it. Reassess that assignment and keep the wording exception separate · touches: tasks · why: Reassessed Task 1 to executor (mechanical policy edit + test pins) and preserved cross-seam coupling vs uniform single-seam distinction in Task 7
- [note] Correct the owner-facing mix at the next opportunity: the approval shows zero executors but the flag guard and CLI smoke default to executor. Reach calls for high slots despite the protected medium Models line; the earlier settlement records this discrepancy. Do not manually rewrite protected fields.

---

entry: 8
kind: approval
record: plan-ledger
plan: verification-hardening-and-research-citations
action: planning
route: plan written
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Yes
base: b620003a4
summary: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce pre-review worker ceilings in `plan.mjs` / `action.mjs` / `record
approved: revised meaning
re-check: in context: answers all six tasks-only findings from entry 7 (adds config.mjs, gates-core.mjs, advance.mjs, models-core.mjs, action-command.md, and test pins to Parts affected and Tasks without changing scope)
checked: 2026-12-19T01:58:24.383Z
recorded: 2026-12-19T02:04:06.005Z


## Approved
artifact: plans/verification-hardening-and-research-citations/change.md
intent: sha256:65158b331501819fb4c3a90fff7941338f807914c31bf00e6109cda5ef2dc78d
ratings: sha256:1def922bd2942bd43ee147896230c6eae831709821c619394fe8a4d1e8d53f02
plan.meaning: sha256:f43e029f215b110fea0613f1b8bc1a258ce6333411d1f8674b2a3803b3c691f8
plan.exceptions: sha256:4e5077a90eb8a2f6bb5cd8076abc652514bac8d9bb94a1628d2dcc3e36157575
## Shown to the owner
### What this does to the size of kit text

- All kit text: 10603 words now, 10587 words planned (−16 words, −0.2%)
- govkit/rules/ratings.md: 449 words now, 441 words planned (−8 words, −1.8%)
- govkit/cards/delivery-review.md: 373 words now, 365 words planned (−8 words, −2.1%)

Removed to pay for it:
- govkit/rules/ratings.md: "Work that adds, changes or removes a requirement is rated by the same questions as any other work, asked of what that requirement governs." (24 words)
- govkit/rules/ratings.md: "A fresh reviewer receives the work and its evidence, without the author's summary." (13 words)
- govkit/rules/ratings.md: "A profile is a model and an effort. See govkit models. Default tasks to executor; use strong-executor only with a stated reason." (22 words)
- govkit/cards/delivery-review.md: "Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding." (46 words)

Workers: 0 executor, 4 strong-executor
- task 2: strong-executor — coordinates shared ceiling/exception contract across models-core, hand-core, plan, action, and record-cmd without import cycles
- task 3: strong-executor — enforces shared smoke contract across config, gates-core, advance, deliver-core, and deliver
- task 5: strong-executor — fixes change-scoped append remapping and projected-citation protection across action, records-core, and record-cmd
- task 6: strong-executor — updates action-to-plan citation metadata contract and verifies fresh review packet contents
- Exception: task 7 on medium.planner (antigravity, gemini-4-neon, low) — final wording for kit rule, card, and documentation (scoped in Execution exceptions)

Unchanged protected sections: Items, Executive summary, Actions that need a yes, Simpler alternatives considered, Risks and assumptions, How each scenario is shown, Not included, Execution exceptions.
## What changed
- Added `config.mjs`, `gates-core.mjs`, `advance.mjs`, `models-core.mjs`, `govkit/docs/action-command.md`, and affected test files to `## Parts affected`, `## What changes where`, and `## Tasks` to settle all six `tasks`-only findings from plan review entry 7 (no scope, requirement, or kit-text change).
- Reassessed Task 1 from `strong-executor` to `executor` (mechanical policy edit + test pins).

---

entry: 9
kind: plan-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: plan-review
route: passed
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 3f7691d9e
summary: In-context re-check passed: all six tasks-only findings from entry 7 are resolved on commit 3f7691d9e.
reviewer: same context · model unknown
level: challenge
meaning-unchanged: yes

## Checked
Commit 3f7691d9e: plans/verification-hardening-and-research-citations/change.md; plans/verification-hardening-and-research-citations/ledger.md (entries 7 and 8); items verification-hardening-and-research-citations; purposes execution, model-selection, review, research; owner-approved in-context re-check against all six tasks-only findings from entry 7.

## Judgment
Passed. All six tasks-only findings from entry 7 are resolved cleanly without altering owner-approved Meaning or scope: (7.1) `config.mjs`, `new: tests/govkit/config.test.mjs`, and `govkit/docs/action-command.md` are in Parts affected, Documentation, Task 3, and Task 7; (7.2) `gates-core.mjs`, `advance.mjs`, `gates-core.test.mjs`, and `advance.test.mjs` are wired into Task 3 so small in-context CLI edits and reused reviews cannot bypass smoke verification; (7.3) Task 5 protects both `answers:` and projected `Research relied on` citations on each append/retry and Task 6 verifies intended report contents in fresh review packets; (7.4) pure ceiling/exception helper lives in `models-core.mjs` (no `plan` -> `hand-core` cycle), `hand-core.mjs` supports actual exception syntax, and `checkPlan`/`planWarnings` are tested across all callers; (7.5) red-first CLI tests sit with Tasks 2 and 6, `tests/govkit-slow/action-intent.test.mjs` is pinned in Task 5, and Task 8 serves as final isolated non-mocked CLI smoke verification; (7.6) Task 1 is reassigned to `executor` and Task 7 preserves cross-seam coupling vs uniform single-seam edits.

## Findings
none
