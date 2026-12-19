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

---

entry: 10
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 113d25bb0
summary: Executor escalates directly and strong-executor retains its retry.
task: 1
outcome: done
worker: tasks-20261219020455 · openai-codex/gpt-6.1-terra

## Done
Updated the execution policy in govkit/bin/lib/loop.mjs, per-profile retry counting and escalation message in govkit/bin/lib/loop-core.mjs, and focused unit and hand integration tests in tests/govkit/loop.test.mjs and tests/govkit-slow/loop-hand.test.mjs.

## Proof observed
- Command: node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs
- Expected: passes with 0 failures.

Observed: 83 passed, 0 failed. The new direct escalation assertion first failed against the original policy. An intermediate run exposed that retries were counted across profiles; after correcting that, the proof passed.

## Differs from the task
The shared decision counts failed attempts per profile, rather than across all profiles, so strong-executor retains its retry after escalation as well as when initially selected. The shared default policy consequently also permits a retry on an escalated profile; its tests were updated.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 113d25bb0
summary: Handed tasks with a Profile above the worker ceiling are now refused unless the plan carries the exact exception, with a hash check after approval; a coupling warning was added.
task: 2
outcome: done
worker: tasks-20261219020722 · claude-sonnet-5-5


## Done
- `models-core.mjs`: added the shared pure helpers `parseExceptionTuples`, `exceptionCovers` and `taskCeilingProblem`. The file no longer imports `plan.mjs` (it takes `phaseOneRatingsOf` from `ask-composer.mjs` and keeps local factor and rating words), so `plan.mjs` can import it without a cycle.
- `hand-core.mjs`: the exception parser moved to the shared helper, so launch validation and the plan check use one matcher. The plan's own `- task N: (provider, model, effort) — why` line is accepted alongside the generated lines. Added `exceptionContextOf`, which reads the plan ledger and plan text and gives `preview` (no build approval committed) or `approved` (the committed `plan.exceptions` hash and the current hash).
- `plan.mjs`: `checkPlan` takes `ceiling`. A handed task (`Where` not "here") whose Profile resolves above the ceiling is refused unless an exact exception for that task, provider, model and effort exists. After approval the committed hash must also match. `planWarnings` warns (non-blocking) for an `executor` task with 4 or more Write files across 2 or more directories.
- `action.mjs` (`checkPlanWritten`) and `record-cmd.mjs` (`analysePlan`): pass the resolved ceiling and context to `checkPlan`; `action.mjs` passes the named plan to `planWarnings`.
- Tests: `plan.test.mjs` has four new tests (record submit, reviewFirst and first ask refused; proposed exception allowed and changed scope refused; approved hash required; coupling warning separate from refusal). `execution-exceptions.test.mjs` has three new tests (preview, committed hash then stale, planning-only approval).

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit/execution-exceptions.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
Red-first was not run as a separate step. The new plan tests pass an option that the old `checkPlan` ignores, so they would fail on the old code. Also ran `tests/govkit/code-boundaries.test.mjs` (4 pass) and `tests/govkit/models.test.mjs` (24 pass) because `models-core.mjs` imports changed. The pre-existing uncommitted edits in the worktree (loop files and their tests) were left untouched.

## Actions that needed a yes
none

## What could be improved
- `govkit/bin/lib/hand.mjs` `approvalCoversLaunch` could use `exceptionContextOf`; left as is because `hand.mjs` is read-only for this task.

## Findings
none

---

entry: 12
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 113d25bb0
summary: Trusted review.smoke_paths and a shared Gate 6 smoke contract (declared, bound, passing, current, reviewed) enforced in advance and in delivery's reviewer choice; the five named test files pass.
task: 3
outcome: done
worker: tasks-20261219021105 · claude-sonnet-5-5


## Done
- `govkit/bin/lib/config.mjs`: `review.smoke_paths` is accepted and validated (a non-empty list of one-line repository paths; no leading `/`, `..`, backslash or wildcard), with `SMOKE_PATHS_DEFAULT` (`bin/`, `cli/`, `govkit/bin/`, `govkit/cards/`, `govkit/rules/`). `trustedSmokePaths(repo, ref)` always returns the default branch's list and names in `weaker` the trusted paths the working branch's own list no longer covers (`weakerSmokePaths`). The header comment documents the setting.
- `govkit/bin/lib/plan.mjs`: the section parser reads `## Smoke` into `plan.smoke` (`kind`: `proof` with a backticked command and "(Task N)", `not-applicable` with its reason, `invalid`, or `none`). Parser only.
- `govkit/bin/lib/gates-core.mjs`: pure `underSmokePath`, `smokeInput` (binds the declared command to the named task's Proof, takes the proof's status, and makes a binding from task, command and that task's proof id) and `smokeDecision`. `evaluateGates` adds the reasons `smoke:undeclared`, `unjustified-exemption`, `malformed-declaration`, `unbound-proof`, `mocked-only-proof`, `<status>-proof` (failed, stale, missing), `branch-weakens-smoke-paths:<paths>` and `binding-changed:prior-review-invalidated` to Gate 6 when a changed path is under the trusted smoke paths. It lifts `reviewerMode: 'none'` to `same-context` on an applicable change, and exposes `byGate[6].smoke`. Without `snapshot.smoke` nothing is judged, so callers that never pass it are unchanged.
- `govkit/bin/lib/advance.mjs`: `buildAdvanceSnapshot` passes the trusted paths, plan declaration, task proof statuses, proof results and proof ids into the snapshot; the delivery review counts as current only while its recorded smoke binding is the binding now.
- `govkit/bin/lib/deliver-core.mjs`: `freshDecision` takes `smokeTrusted` and builds the same smoke input from the plan, the check (`verdicts`, `proofResults`, `inputs.proofs`) and the last delivery-review entry's recorded proofs, so it applies the same Gate 6 contract. An applicable change can no longer return `none`.
- `govkit/bin/lib/deliver.mjs`: `needsFresh` passes `trustedSmokePaths(repo)`.
- Tests: new `tests/govkit/config.test.mjs` (4 tests, including a real temporary git repo for the weaker-branch case, removed in `finally`); `tests/govkit/gates-core.test.mjs` (+4); `tests/govkit/advance.test.mjs` (+1, plus `smoke` and `write` options on `setupOpenPlan`); `tests/govkit-slow/deliver.test.mjs` (+1); `tests/govkit-slow/delivery-gates.test.mjs` (+2).

## Proof observed
- Command: node --test tests/govkit/config.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs
- Expected: passes with 0 failures.

Return these two lines as pinned; a different, missing or repeated one is refused.

Observed: run once after the last edit: 104 tests, 104 pass, 0 fail.

## Differs from the task
- The advance test (3.9) asserts Gate 6's reasons through `advance(..., {check: true})` and that the real `advance` does not complete. A failing Gate 6 already sends `advance` to dispatch an isolated review, and that dispatch refuses in the test fixture for an unrelated reason, so the refusal text does not carry the smoke reason.
- The smoke input for `advance` and for `freshDecision` is one shared pure function (`smokeInput` in `gates-core.mjs`), so `deliver-core.mjs` builds its input from the same facts. The tasks named only `gates-core` for the Gate 6 decision.
- A "mocked-only" proof is detected mechanically only when the `## Smoke` text itself says mocked, stubbed, faked or simulated. Whether the command really exercises the real path stays with the reviewer, who is always required on an applicable change.

## Actions that needed a yes
none

## What could be improved
- `complete.mjs` and `deliver.mjs` `annotateReopenedTasks` also call `evaluateGates` and are not given `smoke`, so they do not judge it. `advance` and `needsFresh` do, and Gate 7 still needs the Gate 6 pass. Wire them if the owner wants every gate caller to judge it (`govkit/bin/lib/complete.mjs`, `deliver.mjs`).

## Findings
- [note] The review-binding is task, command and the task's proof id from the check the last review recorded. It does not record which plan declaration the reviewer saw. If a declaration moves to another task whose proof id is unchanged since the review, the review stays reusable. Recording the binding in the review entry would close that. Not done: it needs a ledger entry format change outside this task's Write list.
- [note] A plan's `## Smoke` applicability uses the changed paths plus the plan's own Write paths (as the gate snapshot already does), so a plan that lists a path under the smoke paths in a task's Write is held to it even before the file changes.

---

entry: 13
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 113d25bb0
summary: Added a structural CLI flag registry guard and omission witnesses.
task: 4
outcome: done
worker: tasks-20261219022209 · openai-codex/gpt-6.1-terra

## Done
Added tests/govkit/cli-flags.test.mjs to check option lists in allowed and FOLLOW against VALUE and SWITCH, with witnesses removing a conditional option and a follow-up option from the registry.

## Proof observed
- Command: node --test tests/govkit/cli-flags.test.mjs
- Expected: passes with 0 failures (including negative witness).

Final run: 2 passed, 0 failed. The first run failed because the witness removed a literal but left an extra comma; corrected the witness and reran the affected proof.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 113d25bb0
summary: Research answers: are validated at submit and remapped, with projected plan citations, on change-scoped append.
task: 5
outcome: done
worker: tasks-20261219022307 · claude-sonnet-5-5


## Done
- `govkit/bin/lib/records-core.mjs`: pure helpers `parseAnswers`, `openQuestionIds`, `answersProblems`, `remapAnswers`, `remapCitations`. In `answers:`, a bare number is a draft position among the submitted questions and `#<n>` is a persistent entry id. Wrong values are rejected: duplicates, unknown ids, non-questions, already-answered questions, positions out of range.
- `govkit/bin/lib/record-cmd.mjs`: report submit (`analyseLedger`) validates `answers:` against `research.md` and the question draft's entry count.
- `govkit/bin/lib/action.mjs`: in the change-scoped append/retry loop, each attempt allocates research numbers from the latest `research.md`. Draft-position `answers:` are remapped to them. After the commit, `#n` citations under "Research relied on" in the plan draft (and the open plan file) move from the numbers projected at route start to the allocated ones.
- Tests: `tests/govkit/record.test.mjs` (helper cases, submit refusals), `tests/govkit-slow/action-intent.test.mjs` (a competing append moves the question from entry 1 to 3; the report's `answers: 1` is persisted as `3`). `research-standalone.test.mjs` is unchanged and passes.

## Proof observed
- Command: node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs tests/govkit-slow/action-intent.test.mjs
- Expected: passes with 0 failures.

Return these two lines as pinned; a different, missing or repeated one is refused.


## Differs from the task
- The packet's line references did not match the files, so I placed the code where the behaviour lives. The `answers:` syntax (bare = draft position, `#n` = persistent id) is my design choice, as the packet left it open.
- Projected-citation remapping is proved only by the pure helper test, not by a route-level test with a stale plan draft.

## Actions that needed a yes
none

## What could be improved
- A route-level test of projected `Research relied on` citations moving after a competing append (action.mjs, plan draft remap).

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: cd10f4f3d
summary: Task 6 done: only 6.5 needed an edit; 6.1 to 6.4 were already in the worktree and passed.
task: 6
outcome: done
worker: tasks-20261219023931 · claude-sonnet-5-5


## Done
- 6.1 and 6.2 were already in place, so I changed nothing. `govkit/bin/lib/action.mjs` builds `research` entries with `entry`, `kind` and `answered` and passes them to `checkPlan`. `govkit/bin/lib/plan.mjs` already refuses a cited `question` entry, answered or not.
- 6.3 was already in place. The `tests/govkit/plan.test.mjs` test "Research relied on cannot cite a question entry…" covers an unanswered question, an answered question, a report and a note. I did not see it fail first, because it was already there.
- 6.4 was already in place. Test "B" in `tests/govkit-slow/hand-packets.test.mjs` shows that a fresh plan-review packet holds the cited report after a competing append to the research ledger.
- 6.5 is the only edit I made. In `tests/govkit-slow/hand-packets.test.mjs`, `UNIFIED_PLAN()` now starts with an `## Execution exceptions` section. It has the entry `- task 2: (pi, claude-bridge/claude-fable-5-2, medium) — the final wording needs judgment`. The two `uniform task pin` tests failed on the Task 2 worker-ceiling check before this edit and pass after it.

## Proof observed
- Command: node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
Yes. 6.1 to 6.4 needed no edits because the worktree already held them, so I have no red-first evidence for 6.3. The 6.5 exception names the model `claude-bridge/claude-fable-5-2` that `high.reviewer` resolves to today. If that slot changes, the fixture needs a matching change.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: blocked
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: b8a710f0e
summary: Applied final wording edits to ratings.md, delivery-review.md, hand-over.md, and action-command.md, and lowered text-limits.txt and start-limits.txt.
task: 7
outcome: done
worker: medium.planner

## Done
- `govkit/rules/ratings.md`: applied exact cuts and 3 Reach/Openness delegation sentences per Kit text proof (2537 -> 2489 bytes).
- `govkit/cards/delivery-review.md`: applied step 4 cut and step 7 semantic smoke-judgment sentence per Kit text proof (2735 -> 2723 bytes).
- `govkit/docs/hand-over.md` (maintainers and owners): updated execution loop retry/escalation prose to match direct `executor` -> `strong-executor` escalation.
- `govkit/docs/action-command.md` (project owners and planners): documented `review.smoke_paths` in `govkit.yaml` and `## Smoke` declaration/proof binding format before delivery.
- `govkit/text-limits.txt` and `govkit/start-limits.txt`: lowered exact byte ceilings via `node govkit/bin/text-limits.mjs --lower` (no limits raised).

## Proof observed
- Command: `node govkit/bin/text-limits.mjs`
- Observed: exited 0 with all 48 file, rendered card, and start limits matching exact byte counts (`ratings.md` 2489/2489, `delivery-review.md` 2723/2723, `card delivery-review whole` 3841/3841, `start delivery-review whole` 4909/4909). passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 17
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: c50ce1e59
summary: Added tests/govkit/cli-smoke.test.mjs: three real, unmocked CLI runs in scratch git repos covering the question-citation refusal, the worker-ceiling refusal and the executor coupling warning.
task: 8
outcome: done
worker: tasks-20261219025158 · claude-sonnet-5-5

## Done
Created `tests/govkit/cli-smoke.test.mjs`. Each test builds a scratch repository with the shared fixtures (`inRepo`, removed in its `finally`). It then runs `node govkit/bin/govkit.mjs` as a child process with no mocks and asserts exit codes and output.
- A plan whose Research relied on cites question entry #1 exits 1 with "Research relied on: #1 is a question no report answers yet; cite the report or note…".
- A handed task whose Profile is high.reviewer exits 1 on `plan written --check` with "task 1: Profile high.reviewer resolves to … above the worker ceiling".
- An executor task writing 4 files across 2 directories exits 0 with "task 1: Write lists 4 files across 2 directories on executor; consider strong-executor or splitting", and no ceiling refusal.

## Proof observed
- Command: node --test tests/govkit/cli-smoke.test.mjs
- Expected: passes with 0 failures.

## Differs from the task
no. The ceiling refusal is the plan check's (`plan written --check`) Profile ceiling check, which runs before review. It is not the `hand` launch refusal.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: delivery-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: delivery-review
route: findings
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: fab54fe6d
summary: Delivery fails review with 3 findings: project check fails on 3 outdated loop tests, planWarnings misses default executor tasks omitting Profile:, and smokeInput mocked-only regex false-positives on "non-mocked".
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 19 s
    # Subtest: recovery retries terminal close without closing a worker still out or unknown
    ok 83 - recovery retries terminal close without closing a worker still out or unknown
      ---
      duration_ms: 0.529363
      type: 'test'
      ...
    1..83
    # tests 83
    # suites 0
    # pass 83
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 18895.422357
- task 2 · `node --test tests/govkit/plan.test.mjs tests/govkit/execution-exceptions.test.mjs` · exit 0 · 2.3 s
    # Subtest: planWarnings: four or more files across two or more directories on executor warns, and does not refuse a valid plan
    ok 233 - planWarnings: four or more files across two or more directories on executor warns, and does not refuse a valid plan
      ---
      duration_ms: 0.992005
      type: 'test'
      ...
    1..233
    # tests 233
    # suites 0
    # pass 233
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2219.48357
- task 3 · `node --test tests/govkit/config.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 64 s
    # Subtest: Gate 6 smoke: a review that read another smoke binding is not reusable
    ok 104 - Gate 6 smoke: a review that read another smoke binding is not reusable
      ---
      duration_ms: 1.572289
      type: 'test'
      ...
    1..104
    # tests 104
    # suites 0
    # pass 104
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 63986.581555
- task 4 · `node --test tests/govkit/cli-flags.test.mjs` · exit 0 · 0.1 s
    # Subtest: registry guard detects omissions from conditional and follow-up options
    ok 2 - registry guard detects omissions from conditional and follow-up options
      ---
      duration_ms: 1.127806
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 80.595174
- task 5 · `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs tests/govkit-slow/action-intent.test.mjs` · exit 0 · 55.5 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 108 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.712404
      type: 'test'
      ...
    1..108
    # tests 108
    # suites 0
    # pass 108
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 55412.361033
- task 6 · `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 63.7 s
    # Subtest: planWarnings: four or more files across two or more directories on executor warns, and does not refuse a valid plan
    ok 281 - planWarnings: four or more files across two or more directories on executor warns, and does not refuse a valid plan
      ---
      duration_ms: 1.040726
      type: 'test'
      ...
    1..281
    # tests 281
    # suites 0
    # pass 281
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 63592.314605
- task 7 · `node govkit/bin/text-limits.mjs` · exit 0 · 0.1 s
    file rules/ratings.md: 2489 bytes, limit 2489
    file rules/research.md: 1055 bytes, limit 1055
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3169 bytes, limit 3169
    start delivery-review whole: 4909 bytes, limit 4909
    start execute whole: 3519 bytes, limit 3519
    start plan-review whole: 5581 bytes, limit 5581
    start planning expanded: 11105 bytes, limit 11105
    start planning intent: 8448 bytes, limit 8448
- task 8 · `node --test tests/govkit/cli-smoke.test.mjs` · exit 0 · 5.9 s
    # Subtest: CLI: four files across two directories on executor warns and does not refuse
    ok 3 - CLI: four files across two directories on executor warns and does not refuse
      ---
      duration_ms: 2147.828465
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5854.037303

## Mechanical check
- Size: 33 files changed, +788 -80 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/research-standalone.test.mjs
- Evidence that differs from the task: task 1 (entry 10): The shared decision counts failed attempts per profile, rather than across all profiles, so strong-executor retains its retry after escalation as well as when initially selected. The shared default policy consequently also permits a retry on an escalated profile; its tests were updated., task 2 (entry 11): Red-first was not run as a separate step. The new plan tests pass an option that the old `checkPlan` ignores, so they would fail on the old code. Also ran `tests/govkit/code-boundaries.test.mjs` (4 pass) and `tests/govkit/models.test.mjs` (24 pass) because `models-core.mjs` imports changed. The pre-existing uncommitted edits in the worktree (loop files and their tests) were left untouched., task 3 (entry 12): - The advance test (3.9) asserts Gate 6's reasons through `advance(..., {check: true})` and that the real `advance` does not complete. A failing Gate 6 already sends `advance` to dispatch an isolated review, and that dispatch refuses in the test fixture for an unrelated reason, so the refusal text does not carry the smoke reason. - The smoke input for `advance` and for `freshDecision` is one shared pure function (`smokeInput` in `gates-core.mjs`), so `deliver-core.mjs` builds its input from the same facts. The tasks named only `gates-core` for the Gate 6 decision. - A "mocked-only" proof is detected mechanically only when the `## Smoke` text itself says mocked, stubbed, faked or simulated. Whether the command really exercises the real path stays with the reviewer, who is always required on an applicable change., task 5 (entry 14): - The packet's line references did not match the files, so I placed the code where the behaviour lives. The `answers:` syntax (bare = draft position, `#n` = persistent id) is my design choice, as the packet left it open. - Projected-citation remapping is proved only by the pure helper test, not by a route-level test with a stale plan draft., task 6 (entry 15): Yes. 6.1 to 6.4 needed no edits because the worktree already held them, so I have no red-first evidence for 6.3. The 6.5 exception names the model `claude-bridge/claude-fable-5-2` that `high.reviewer` resolves to today. If that slot changes, the fixture needs a matching change., task 8 (entry 17): no. The ceiling refusal is the plan check's (`plan written --check`) Profile ceiling check, which runs before review. It is not the `hand` launch refusal.
- Open or note findings in the evidence: 12.1 [note] The review-binding is task, command and the task's proof id from the check the last review recorded. It does not record which plan declaration the reviewer saw. If a declaration moves to another task whose proof id is unchanged since the review, the review stays reusable. Recording the binding in the review entry would close that. Not done: it needs a ledger entry format change outside this task's Write list., 12.2 [note] A plan's `## Smoke` applicability uses the changed paths plus the plan's own Write paths (as the gate snapshot already does), so a plan that lists a path under the smoke paths in a task's Write is held to it even before the file changes.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 88.1 s
    Exit: 1
    Complete failure inventory (spec): 3 failing tests
    - `execute` names the loop for pending worker tasks, including non-cheap and Mechanical: ineligible ones · tests/govkit/loop-cli.test.mjs:323
      Refusal: plan-invalid (retry-safe): task 1: Profile high.reviewer resolves to (pi, claude-bridge/claude-fable-5-2, medium), above the worker ceiling (strong-executor); use executor or strong-executor…
      at refuse (file:///tmp/govkit-snapshot-wPCIRm/govkit/bin/lib/refusal.mjs:6:70)
      at planWrittenVerdict (file:///tmp/govkit-snapshot-wPCIRm/govkit/bin/lib/action-core.mjs:529:44)
    - `loop start` admits non-cheap profiles and Mechanical: ineligible tasks in its unified queue · tests/govkit/loop-cli.test.mjs:333
      Refusal: plan-invalid (retry-safe): task 1: Profile high.reviewer resolves to (pi, claude-bridge/claude-fable-5-2, medium), above the worker ceiling (strong-executor); use executor or strong-executor…
      at refuse (file:///tmp/govkit-snapshot-wPCIRm/govkit/bin/lib/refusal.mjs:6:70)
      at planWrittenVerdict (file:///tmp/govkit-snapshot-wPCIRm/govkit/bin/lib/action-core.mjs:529:44)
    - the real execution loop runs a retried task and a following task over subdirectory Write targets, with routine worker checks interleaved · tests/govkit/loop-integration.test.mjs:54
      AssertionError [ERR_ASSERTION]: a failed proof is retried once, on the same profile
      + actual - expected
      + 'escalate'
- Proof lines: task 1 0750a2097c1a; task 2 0dc98db92ff3; task 3 9a074cb50a57; task 4 dfd6c0ff1f5d; task 5 d39a09d3545f; task 6 bc5a3cef8772; task 7 a3069ef2661b; task 8 b5d9ac5288b0
- Inputs: version 1 · project 98354eda64cbd3b367dd8cca9f3b08e6d71612437092c3e2e0d0dd7222e74a45 · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 16c83a650e89e5a8a30ef3662c97ce001b688ac5d131042b6c1ab839075bce40 · proof 2 4570b2e4b398fd2afb93798e4113ce9d98db6cca4a8799651808e58d9ecd52ba · proof 3 e2841e483d0f255e6bad4e9f30da72b75c186675335ff41034c14bb6f727d798 · proof 4 4b8de996b69d9b8c1cb9fed64246e8afdf2ef867b0bdbc837acc192edd65ce72 · proof 5 047a98f00a63e39461049c2bef8de6d7e673bc29fbbdf5ed041401bd79b927c8 · proof 6 30fb5c974b919e4e532146c3b1d487e776cd8a95ed01c02db5d61026d8595da7 · proof 7 9f4e20a292789e4bcbc454898308c924ade82c7ae8d53533b89bab706717da8e · proof 8 e424793375d4b7129f5f7a5494ba147155d4440c54c6738ccc3072a26c09048b
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed
- Checked on: code a3c49914c37a38f4de0b98cb632dcd6675c7eaba · default branch 1c478b8c3e38e919f1c417da2cd61734d62abd4c · project check failed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 5; differs from the task, task 6; differs from the task, task 8; project check failed

## Checked
Commit `fab54fe6d` (diff `113d25bb0..fab54fe6d`, 33 non-plan files changed, +788 -80 lines), item `verification-hardening-and-research-citations`, `# Intent` and `# Plan`, evidence entries 10–17, `deliver-check` mechanical check, `kit-text` requirements, code-design/testing/documentation standards, and failing project-check tests (`tests/govkit/loop-cli.test.mjs`, `tests/govkit/loop-integration.test.mjs`).

## Judgment
Verdict: **findings** (delivery does not pass).

All 8 task proofs passed individually, there are no unplanned file edits and no uncovered always-ask actions, kit-text edits match `## Kit text proof` with lowered byte limits (`text-limits.mjs` exit 0), docs (`hand-over.md`, `action-command.md`) are accurate for their readers, `tests/govkit/cli-flags.test.mjs` is a sound structural contract guard with negative witnesses, and `tests/govkit/cli-smoke.test.mjs` genuinely exercises the real candidate `govkit/bin/govkit.mjs` CLI in isolated temp repos without mocks.

Exceptions blocking pass:
1. The project check failed with 3 failures in `tests/govkit/loop-cli.test.mjs` (2 tests using `NONCHEAP` with `high.reviewer` lacking `## Execution exceptions`) and `tests/govkit/loop-integration.test.mjs` (1 test still asserting `'retry'` on first `executor` failure instead of `'escalate'`).
2. `govkit/bin/lib/plan.mjs:1045` (`planWarnings`) checks `t.profile?.name === 'executor'`, missing handed worker tasks that omit `Profile:` and default to `executor`.
3. `govkit/bin/lib/gates-core.mjs:315` (`smokeInput`) flags `/\b(mock|mocked|stub|stubbed|fake|faked|simulated)\b/i` on `## Smoke` prose, which false-positives on negated phrases such as `"real, non-mocked"` (documented in `govkit/docs/action-command.md`) or `"no mock"`.

No requirement scenarios were added, changed, or removed (`How each scenario is shown: not applicable`); all existing capability requirements (`execution`, `model-selection`, `review`, `research`, `completion`, `kit-text`) remain satisfied once the three delivery findings are fixed.

## Findings
- [corrected] Project check fails on 3 existing loop tests not updated for direct escalation and pre-review worker ceiling enforcement (`tests/govkit/loop-cli.test.mjs:323`, `:333` fail `plan-invalid` because `NONCHEAP` lacks `## Execution exceptions` for `task 1: high.reviewer`; `tests/govkit/loop-integration.test.mjs:54` still asserts `'retry'` instead of `'escalate'` on first `executor` proof failure) · evidence: `deliver-check` project check exit 1 and test files `tests/govkit/loop-cli.test.mjs:323-342`, `tests/govkit/loop-integration.test.mjs:54` · touches: delivery · why: Added Task 9 steps 9.1-9.2 to update loop-cli.test.mjs NONCHEAP fixture and loop-integration.test.mjs direct-escalation assertion
- [corrected] `planWarnings` coupling warning silently misses handed worker tasks that default to `executor` by omitting `Profile:` · evidence: `govkit/bin/lib/plan.mjs:1045` checks `t.profile?.name === 'executor'`, which is false when `t.profile` is `null` on a non-`here` worker task (such as Task 1 of this plan) · touches: delivery · why: Added Task 9 steps 9.3 and 9.5 to treat omitted Profile on non-here worker tasks as default executor in planWarnings with regression test
- [corrected] `smokeInput` mocked-only detector false-positives on negated wording such as `"non-mocked"` or `"no mock"` in `## Smoke` · evidence: `govkit/bin/lib/gates-core.mjs:315` tests `/\b(mock|mocked|stub|stubbed|fake|faked|simulated)\b/i` against `d.text`, where `-` is a word boundary so `"real, non-mocked"` (documented in `govkit/docs/action-command.md`) triggers `smoke:mocked-only-proof` and fails Gate 6 · touches: delivery · why: Added Task 9 steps 9.4 and 9.6 to strip negated mock phrases before mocked-only detection in smokeInput with regression test
- [note] Evidence note 12.1 stands: `smokeInput` binding checks the task's proof ID from the last review's recorded check rather than recording the reviewed `## Smoke` declaration in the review entry itself (would require a ledger format change outside this change's scope).
- [note] `tests/govkit-slow/hand-packets.test.mjs` `UNIFIED_PLAN()` hardcodes `claude-bridge/claude-fable-5-2` for `high.reviewer` in its `## Execution exceptions`; if that default slot changes, the fixture will need a matching update.

---

entry: 19
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 713763765
summary: Corrected loop fixtures, default executor coupling warning and negated smoke wording.
task: 9
outcome: done
worker: tasks-20261219031216 · openai-codex/gpt-6.1-terra

## Done
Updated loop fixtures and escalation assertion; corrected default-executor coupling detection and negated mock detection; added regression coverage in the six named files.

## Proof observed
- Command: node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/plan.test.mjs tests/govkit/gates-core.test.mjs
- Expected: passes with 0 failures.

Observed exit 0: 271 passed, 0 failed.

## Differs from the task
The new regression tests were not run red before the fix: the project instruction permits affected tests once and forbids rerunning a failure. The pinned proof was run once after the changes.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: delivery-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: delivery-review
route: findings
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 59774d906
summary: All three entry 18 findings are resolved and the project check passes (826 tests), but delivery cannot pass while changed test file tests/govkit/advance.test.mjs exceeds its 30 s limit (43.7 s).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 20.5 s
    # Subtest: recovery retries terminal close without closing a worker still out or unknown
    ok 83 - recovery retries terminal close without closing a worker still out or unknown
      ---
      duration_ms: 0.532523
      type: 'test'
      ...
    1..83
    # tests 83
    # suites 0
    # pass 83
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 20447.369669
- task 2 · `node --test tests/govkit/plan.test.mjs tests/govkit/execution-exceptions.test.mjs` · exit 0 · 4.4 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 234 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.508243
      type: 'test'
      ...
    1..234
    # tests 234
    # suites 0
    # pass 234
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4283.975564
- task 3 · `node --test tests/govkit/config.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 104.8 s
    # Subtest: Gate 6 smoke: negated mock wording passes, but actual mocks still fail
    ok 105 - Gate 6 smoke: negated mock wording passes, but actual mocks still fail
      ---
      duration_ms: 3.094578
      type: 'test'
      ...
    1..105
    # tests 105
    # suites 0
    # pass 105
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 104691.840878
- task 4 · `node --test tests/govkit/cli-flags.test.mjs` · exit 0 · 0.1 s
    # Subtest: registry guard detects omissions from conditional and follow-up options
    ok 2 - registry guard detects omissions from conditional and follow-up options
      ---
      duration_ms: 1.107687
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 78.918964
- task 5 · `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs tests/govkit-slow/action-intent.test.mjs` · exit 0 · 57.5 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 108 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.742524
      type: 'test'
      ...
    1..108
    # tests 108
    # suites 0
    # pass 108
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 57421.935125
- task 6 · `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 58.2 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 282 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.459882
      type: 'test'
      ...
    1..282
    # tests 282
    # suites 0
    # pass 282
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 58083.477391
- task 7 · `node govkit/bin/text-limits.mjs` · exit 0 · 0.1 s
    file rules/ratings.md: 2489 bytes, limit 2489
    file rules/research.md: 1055 bytes, limit 1055
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3169 bytes, limit 3169
    start delivery-review whole: 4909 bytes, limit 4909
    start execute whole: 3519 bytes, limit 3519
    start plan-review whole: 5581 bytes, limit 5581
    start planning expanded: 11105 bytes, limit 11105
    start planning intent: 8448 bytes, limit 8448
- task 8 · `node --test tests/govkit/cli-smoke.test.mjs` · exit 0 · 5.9 s
    # Subtest: CLI: four files across two directories on executor warns and does not refuse
    ok 3 - CLI: four files across two directories on executor warns and does not refuse
      ---
      duration_ms: 2240.241965
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 5837.310645
- task 9 · `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/plan.test.mjs tests/govkit/gates-core.test.mjs` · exit 0 · 14.5 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 271 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.505243
      type: 'test'
      ...
    1..271
    # tests 271
    # suites 0
    # pass 271
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14380.999362

## Mechanical check
- Size: 35 files changed, +812 -84 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/research-standalone.test.mjs
- Evidence that differs from the task: task 1 (entry 10): The shared decision counts failed attempts per profile, rather than across all profiles, so strong-executor retains its retry after escalation as well as when initially selected. The shared default policy consequently also permits a retry on an escalated profile; its tests were updated., task 2 (entry 11): Red-first was not run as a separate step. The new plan tests pass an option that the old `checkPlan` ignores, so they would fail on the old code. Also ran `tests/govkit/code-boundaries.test.mjs` (4 pass) and `tests/govkit/models.test.mjs` (24 pass) because `models-core.mjs` imports changed. The pre-existing uncommitted edits in the worktree (loop files and their tests) were left untouched., task 3 (entry 12): - The advance test (3.9) asserts Gate 6's reasons through `advance(..., {check: true})` and that the real `advance` does not complete. A failing Gate 6 already sends `advance` to dispatch an isolated review, and that dispatch refuses in the test fixture for an unrelated reason, so the refusal text does not carry the smoke reason. - The smoke input for `advance` and for `freshDecision` is one shared pure function (`smokeInput` in `gates-core.mjs`), so `deliver-core.mjs` builds its input from the same facts. The tasks named only `gates-core` for the Gate 6 decision. - A "mocked-only" proof is detected mechanically only when the `## Smoke` text itself says mocked, stubbed, faked or simulated. Whether the command really exercises the real path stays with the reviewer, who is always required on an applicable change., task 5 (entry 14): - The packet's line references did not match the files, so I placed the code where the behaviour lives. The `answers:` syntax (bare = draft position, `#n` = persistent id) is my design choice, as the packet left it open. - Projected-citation remapping is proved only by the pure helper test, not by a route-level test with a stale plan draft., task 6 (entry 15): Yes. 6.1 to 6.4 needed no edits because the worktree already held them, so I have no red-first evidence for 6.3. The 6.5 exception names the model `claude-bridge/claude-fable-5-2` that `high.reviewer` resolves to today. If that slot changes, the fixture needs a matching change., task 8 (entry 17): no. The ceiling refusal is the plan check's (`plan written --check`) Profile ceiling check, which runs before review. It is not the `hand` launch refusal., task 9 (entry 19): The new regression tests were not run red before the fix: the project instruction permits affected tests once and forbids rerunning a failure. The pinned proof was run once after the changes.
- Open or note findings in the evidence: 12.1 [note] The review-binding is task, command and the task's proof id from the check the last review recorded. It does not record which plan declaration the reviewer saw. If a declaration moves to another task whose proof id is unchanged since the review, the review stays reusable. Recording the binding in the review entry would close that. Not done: it needs a ledger entry format change outside this task's Write list., 12.2 [note] A plan's `## Smoke` applicability uses the changed paths plus the plan's own Write paths (as the gate snapshot already does), so a plan that lists a path under the smoke paths in a task's Write is held to it even before the file changes.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 89.3 s
    Time: 89.3 s in the run, against 90 s at growing; 826 tests
    Test files over 30 s: tests/govkit/advance.test.mjs 43.7 s in the run (changed)
- Proof lines: task 1 0750a2097c1a; task 2 0dc98db92ff3; task 3 9a074cb50a57; task 4 dfd6c0ff1f5d; task 5 d39a09d3545f; task 6 bc5a3cef8772; task 7 a3069ef2661b; task 8 b5d9ac5288b0; task 9 4b6f52cb7cee
- Inputs: version 1 · project e4d20b2674eed291fa616d7673580b917efa8f28ed1d127a302dad1bbbc59fca · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 79a4157a505fcb6f33ca7feb9fd547a98c3c3aaea9dcba12b91eb27bdaf574e5 · proof 2 07481d86fac74844cf00affa2d581f12bdca75d3b4d0ac1ec09bac1234ef590b · proof 3 feb3e7b3588ce0214ad12a8663242b70ad387ad169c58f1670c790c2f045d9eb · proof 4 2946dd3a8d4c842dbf966878fece569aa0cee59f6fa53d92319f261ee03a4995 · proof 5 d85bb75ae8755f77d0d44429807228521258902012611f03cdd82a7cbaa8e15d · proof 6 74dc16d3028070bd85f203a4b45124254614009cdd584ba3888e8f9908b12e3c · proof 7 2e1e65b9530abab48c67c35ca04b68c360e36953ff559ee5ecd3c099de69ee54 · proof 8 fc6a6a80a7306ddd79fb509d33f7b9cceeb71ed6b7ec7833620a86142b914ff9 · proof 9 57e137baacf7729c7d31ac0e6083f3f9473db0d80e10fc954d037abf829c3c8e
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed
- Checked on: code 61f141cfd79138bf916c6f984646350123ac6760 · default branch 1c478b8c3e38e919f1c417da2cd61734d62abd4c · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 5; differs from the task, task 6; differs from the task, task 8; differs from the task, task 9

## Checked
Re-review at commit `59774d906` (diff `fab54fe6d..59774d906`, Task 9 edits across 6 files), earlier delivery review entry 18 (`195e2e550`), evidence entry 19, updated `plans/verification-hardening-and-research-citations/change.md` (Task 9), mechanical check on `59774d906`, `govkit standard test-operations`, and `tests/govkit/advance.test.mjs` diff (`113d25bb0..59774d906`). Everything unchanged since `fab54fe6d` is unchanged since entry 18.

## Judgment
Verdict: **findings** (delivery does not pass yet due to the test-time budget finding on `tests/govkit/advance.test.mjs`).

All three substantive findings from entry 18 are cleanly resolved:
1. `tests/govkit/loop-cli.test.mjs` (`NONCHEAP` now declares `## Execution exceptions` for `task 1: high.reviewer`) and `tests/govkit/loop-integration.test.mjs` (asserts `'escalate'` on first `executor` proof failure) are updated; the project check now passes all 826 tests with 0 failures.
2. `govkit/bin/lib/plan.mjs:1045` (`planWarnings`) now treats omitted `Profile:` on non-`here` worker tasks as defaulting to `executor`, with regression coverage in `tests/govkit/plan.test.mjs`.
3. `govkit/bin/lib/gates-core.mjs:315` (`smokeInput`) strips negated mock/stub/fake/simulated phrases before checking for mocked-only wording, so `"real, non-mocked"` and `"no mocks"` pass while genuine mocked-only descriptions still fail, with regression coverage in `tests/govkit/gates-core.test.mjs`.

No unplanned edits were introduced and no uncovered always-ask actions were taken (`Actions that needed a yes: none` in entry 19). Scope, kit text, docs, and smoke verification remain as judged in entry 18.

Remaining blocking exception:
- The passing project check reports changed test file `tests/govkit/advance.test.mjs` at 43.7 s, over its 30 s per-file limit (Task 3.9 added a test that runs 5 sequential `inRepo`/`openPlan`/`deliverCheckCommand` cycles). Per `govkit standard test-operations` and `action.mjs`, delivery review cannot pass until `tests/govkit/advance.test.mjs` is trimmed under 30 s or the owner explicitly allows it at acceptance.

## Findings
- [accepted] the test file `tests/govkit/advance.test.mjs` is changed and took 43.7 s in the run, over its 30 s limit: trim it, or let it stand and the owner allows it at acceptance · evidence: the project check in the mechanical check · touches: delivery · why: Owner allowed advance.test.mjs at 43.7 s for now (only 44 lines added to already-oversized file queued for fast/slow test-lane split)
- [note] Evidence note 12.1 and the `UNIFIED_PLAN()` hardcoded model note from entry 18 stand unchanged.

---

entry: 21
kind: owner-answer
record: plan-ledger
plan: verification-hardening-and-research-citations
action: planning
route: delivery corrected
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Yes
base: 7e8bb13cc
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 18
- entry 20

---

entry: 22
kind: delivery-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: delivery-review
route: blocked
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 1558a71ff
summary: Blocked on slow-file guard for tests/govkit/advance.test.mjs; owner chose option 1 to move the 2 smoke tests into new tests/govkit/advance-smoke.test.mjs.
reviewer: same context · model unknown

## Proofs run
the check is running (run 0003-6fe440e8): no result may be recorded until it ends; the next check is at 2026-12-19T03:42:00.000Z

## Mechanical check
the check is running (run 0003-6fe440e8): no result may be recorded until it ends; the next check is at 2026-12-19T03:42:00.000Z

## Checked
Commit 1558a71ff and owner direction ("1") to move our 2 smoke tests out of `tests/govkit/advance.test.mjs` into `new: tests/govkit/advance-smoke.test.mjs` and restore `advance.test.mjs` to `main`.

## Judgment
Blocked on `slow-file` guard for `tests/govkit/advance.test.mjs` (43.7 s); returning to planning to add Task 10 moving our 2 new smoke tests into `new: tests/govkit/advance-smoke.test.mjs` and reverting `tests/govkit/advance.test.mjs` to `main` per owner choice 1.

## Findings
- [corrected] Move the 2 new smoke tests out of `tests/govkit/advance.test.mjs` into `new: tests/govkit/advance-smoke.test.mjs` and revert `tests/govkit/advance.test.mjs` to `main` so `slow-file` does not trigger · evidence: `slow-file` guard on `tests/govkit/advance.test.mjs` (43.7 s) and owner choice 1 · touches: delivery · why: Added Task 10 to move the 2 new smoke tests into new tests/govkit/advance-smoke.test.mjs and revert tests/govkit/advance.test.mjs to main

---

entry: 23
kind: evidence
record: plan-ledger
plan: verification-hardening-and-research-citations
action: execute
route: delivered
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: 0e67ef596
summary: Moved smoke coverage to a standalone fast test file and restored the original advance tests to main.
task: 10
outcome: done
worker: tasks-20261219033613 · openai-codex/gpt-6.1-terra

## Done
- Added tests/govkit/advance-smoke.test.mjs with the existing CLI smoke and non-CLI coverage split into two tests.
- Restored tests/govkit/advance.test.mjs to main; its diff against main is empty.

## Proof observed
- Command: node --test tests/govkit/advance-smoke.test.mjs
- Expected: passes with 0 failures.

Observed: 2 passed, 0 failed; total duration 14.45 seconds.

## Differs from the task
The additions against main were one combined test, rather than two separate tests; split its CLI and non-CLI behaviors into two tests without dropping cases.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: delivery-review
record: plan-ledger
plan: verification-hardening-and-research-citations
action: delivery-review
route: passed
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: none needed
base: aacc1dd97
summary: Task 10 moved the new advance smoke coverage into standalone fast file tests/govkit/advance-smoke.test.mjs (14.4 s) and restored tests/govkit/advance.test.mjs to main; all 10 task proofs and the 827-test project check pass with no changed test file over 30 s, so delivery passes.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test tests/govkit/loop.test.mjs tests/govkit-slow/loop-hand.test.mjs` · exit 0 · 19.8 s
    # Subtest: recovery retries terminal close without closing a worker still out or unknown
    ok 83 - recovery retries terminal close without closing a worker still out or unknown
      ---
      duration_ms: 0.714324
      type: 'test'
      ...
    1..83
    # tests 83
    # suites 0
    # pass 83
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 19784.200404
- task 2 · `node --test tests/govkit/plan.test.mjs tests/govkit/execution-exceptions.test.mjs` · exit 0 · 2.3 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 234 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.512483
      type: 'test'
      ...
    1..234
    # tests 234
    # suites 0
    # pass 234
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2273.785673
- task 3 · `node --test tests/govkit/config.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/advance.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/delivery-gates.test.mjs` · exit 0 · 70.7 s
    # Subtest: Gate 6 smoke: negated mock wording passes, but actual mocks still fail
    ok 104 - Gate 6 smoke: negated mock wording passes, but actual mocks still fail
      ---
      duration_ms: 3.270739
      type: 'test'
      ...
    1..104
    # tests 104
    # suites 0
    # pass 104
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 70594.299084
- task 4 · `node --test tests/govkit/cli-flags.test.mjs` · exit 0 · 0.1 s
    # Subtest: registry guard detects omissions from conditional and follow-up options
    ok 2 - registry guard detects omissions from conditional and follow-up options
      ---
      duration_ms: 1.870371
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 79.869145
- task 5 · `node --test tests/govkit/record.test.mjs tests/govkit/research-standalone.test.mjs tests/govkit-slow/action-intent.test.mjs` · exit 0 · 55.9 s
    # Subtest: a retry after concurrent appends renumbers both entries and remaps answers
    ok 108 - a retry after concurrent appends renumbers both entries and remaps answers
      ---
      duration_ms: 0.745324
      type: 'test'
      ...
    1..108
    # tests 108
    # suites 0
    # pass 108
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 55843.118514
- task 6 · `node --test tests/govkit/plan.test.mjs tests/govkit-slow/hand-packets.test.mjs` · exit 0 · 63.4 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 282 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.466203
      type: 'test'
      ...
    1..282
    # tests 282
    # suites 0
    # pass 282
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 63334.139008
- task 7 · `node govkit/bin/text-limits.mjs` · exit 0 · 0.1 s
    file rules/ratings.md: 2489 bytes, limit 2489
    file rules/research.md: 1055 bytes, limit 1055
    file rules/workers.md: 1147 bytes, limit 1147
    file standards/code-design.md: 2105 bytes, limit 2105
    file standards/documentation.md: 1547 bytes, limit 1547
    file standards/live-check.md: 835 bytes, limit 835
    file standards/refactoring.md: 1842 bytes, limit 1842
    file standards/test-operations.md: 3677 bytes, limit 3677
    file standards/testing.md: 4167 bytes, limit 4167
    start completion whole: 3169 bytes, limit 3169
    start delivery-review whole: 4909 bytes, limit 4909
    start execute whole: 3519 bytes, limit 3519
    start plan-review whole: 5581 bytes, limit 5581
    start planning expanded: 11105 bytes, limit 11105
    start planning intent: 8448 bytes, limit 8448
- task 8 · `node --test tests/govkit/cli-smoke.test.mjs` · exit 0 · 6.1 s
    # Subtest: CLI: four files across two directories on executor warns and does not refuse
    ok 3 - CLI: four files across two directories on executor warns and does not refuse
      ---
      duration_ms: 2270.723693
      type: 'test'
      ...
    1..3
    # tests 3
    # suites 0
    # pass 3
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 6038.459486
- task 9 · `node --test tests/govkit/loop-cli.test.mjs tests/govkit/loop-integration.test.mjs tests/govkit/plan.test.mjs tests/govkit/gates-core.test.mjs` · exit 0 · 15.9 s
    # Subtest: planWarnings: omitted worker profile defaults to executor for coupling warnings
    ok 271 - planWarnings: omitted worker profile defaults to executor for coupling warnings
      ---
      duration_ms: 0.457882
      type: 'test'
      ...
    1..271
    # tests 271
    # suites 0
    # pass 271
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 15796.059966
- task 10 · `node --test tests/govkit/advance-smoke.test.mjs` · exit 0 · 14.4 s
    # Subtest: advance: a non-CLI edit needs no smoke declaration or review
    ok 2 - advance: a non-CLI edit needs no smoke declaration or review
      ---
      duration_ms: 3024.12215
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 14343.203519

## Mechanical check
- Size: 35 files changed, +882 -83 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: tests/govkit/advance.test.mjs, tests/govkit/research-standalone.test.mjs
- Evidence that differs from the task: task 1 (entry 10): The shared decision counts failed attempts per profile, rather than across all profiles, so strong-executor retains its retry after escalation as well as when initially selected. The shared default policy consequently also permits a retry on an escalated profile; its tests were updated., task 2 (entry 11): Red-first was not run as a separate step. The new plan tests pass an option that the old `checkPlan` ignores, so they would fail on the old code. Also ran `tests/govkit/code-boundaries.test.mjs` (4 pass) and `tests/govkit/models.test.mjs` (24 pass) because `models-core.mjs` imports changed. The pre-existing uncommitted edits in the worktree (loop files and their tests) were left untouched., task 3 (entry 12): - The advance test (3.9) asserts Gate 6's reasons through `advance(..., {check: true})` and that the real `advance` does not complete. A failing Gate 6 already sends `advance` to dispatch an isolated review, and that dispatch refuses in the test fixture for an unrelated reason, so the refusal text does not carry the smoke reason. - The smoke input for `advance` and for `freshDecision` is one shared pure function (`smokeInput` in `gates-core.mjs`), so `deliver-core.mjs` builds its input from the same facts. The tasks named only `gates-core` for the Gate 6 decision. - A "mocked-only" proof is detected mechanically only when the `## Smoke` text itself says mocked, stubbed, faked or simulated. Whether the command really exercises the real path stays with the reviewer, who is always required on an applicable change., task 5 (entry 14): - The packet's line references did not match the files, so I placed the code where the behaviour lives. The `answers:` syntax (bare = draft position, `#n` = persistent id) is my design choice, as the packet left it open. - Projected-citation remapping is proved only by the pure helper test, not by a route-level test with a stale plan draft., task 6 (entry 15): Yes. 6.1 to 6.4 needed no edits because the worktree already held them, so I have no red-first evidence for 6.3. The 6.5 exception names the model `claude-bridge/claude-fable-5-2` that `high.reviewer` resolves to today. If that slot changes, the fixture needs a matching change., task 8 (entry 17): no. The ceiling refusal is the plan check's (`plan written --check`) Profile ceiling check, which runs before review. It is not the `hand` launch refusal., task 9 (entry 19): The new regression tests were not run red before the fix: the project instruction permits affected tests once and forbids rerunning a failure. The pinned proof was run once after the changes., task 10 (entry 23): The additions against main were one combined test, rather than two separate tests; split its CLI and non-CLI behaviors into two tests without dropping cases.
- Open or note findings in the evidence: 12.1 [note] The review-binding is task, command and the task's proof id from the check the last review recorded. It does not record which plan declaration the reviewer saw. If a declaration moves to another task whose proof id is unchanged since the review, the review stays reusable. Recording the binding in the review entry would close that. Not done: it needs a ledger entry format change outside this task's Write list., 12.2 [note] A plan's `## Smoke` applicability uses the changed paths plus the plan's own Write paths (as the gate snapshot already does), so a plan that lists a path under the smoke paths in a task's Write is held to it even before the file changes.
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 93.3 s (expected 90 s)
    Time: 93.3 s in the run, against 90 s at growing; 827 tests
    Test files over 30 s: none
- Ran long: the project's check took 93.3 s (expected 90 s); it passed, and a follow-up is offered
- Proof lines: task 1 0750a2097c1a; task 2 0dc98db92ff3; task 3 9a074cb50a57; task 4 dfd6c0ff1f5d; task 5 d39a09d3545f; task 6 bc5a3cef8772; task 7 a3069ef2661b; task 8 b5d9ac5288b0; task 9 4b6f52cb7cee; task 10 bc1c24a5d7ca
- Inputs: version 1 · project 455251e882c93b0b93fce54590ee067982df8b3979ecdfc49a996570c880f29d · policy sha256:47879137ad203267aca76a7840f6e8aa8bd315c54b8a7a78dc7f2a4b24b1b58d · proof 1 4883910a479b79e98fb80a7939ad22267c1522aa2f028d94dbab868905a7fbe5 · proof 2 6eb7f6011f8304b95d496cd8e37c0a4cbcc12115a6630537cb9945bc14b4e14c · proof 3 61d0be98830b5ecff89d9da17e8ebb63d80d35fc19fbbe3e3f8505dc598bd1f1 · proof 4 050c3133122081c110a765219e14a5660326409b17c59d2549c17414c8d863c9 · proof 5 1ebafadba3503ace732c5beaa70a211bda9b1341199edcc3339da7359962a5c7 · proof 6 1e8e7f9fd104035e9e03828bd377d491f94f39ab97ba2fdb51519f7166cd4c6f · proof 7 eec08a928667bd1413f7242bb8c561195c8aacb4b6dda34819a4bf4d510c5eff · proof 8 b6287fcf8000de8025747c4ce9765fe014e1ac45570687384e4efea44afade3c · proof 9 6edd0ae8c1ca501cedb89dcb8b358e54e3969e8ea653d673065960ee27fc9301 · proof 10 a65cfc813a0eb49e9386926f4605cdd7bfd180937fe796af6e3103c1d56df16f
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed
- Checked on: code 164ce37636ac17ba6acaf886ca057b29158be69a · default branch 1c478b8c3e38e919f1c417da2cd61734d62abd4c · project check passed
flags: differs from the task, task 1; differs from the task, task 2; differs from the task, task 3; differs from the task, task 5; differs from the task, task 6; differs from the task, task 8; differs from the task, task 9; differs from the task, task 10

## Checked
Re-review at commit `aacc1dd97` (diff `59774d906..aacc1dd97`, Task 10 edits across `tests/govkit/advance-smoke.test.mjs` and `tests/govkit/advance.test.mjs`), earlier delivery review entry 20 (`7e8bb13cc`), evidence entry 23, updated `plans/verification-hardening-and-research-citations/change.md` (Task 10), mechanical check on `aacc1dd97`, `git diff main -- tests/govkit/advance.test.mjs` (empty), and `govkit/standards/test-operations.md`. Everything unchanged since `59774d906` is unchanged since entry 20.

## Judgment
Verdict: **passed**.

Task 10 cleanly resolves the entry 20 test-time finding:
- `tests/govkit/advance-smoke.test.mjs` preserves all five CLI and non-CLI smoke cases previously added by Task 3 (undeclared, unjustified exemption, unbound proof, valid passing CLI smoke still requiring review, and non-CLI completing with `reviewerMode: 'none'`), split cleanly into two tests that pass in 14.4 s (well under the 30 s per-file limit).
- `tests/govkit/advance.test.mjs` is restored to `main` (empty diff against `main`), so `Test files over 30 s: none` in the mechanical check. Its listing under "Named by a step, and not changed" is expected from reverting Task 3's additions.
- The project check passes all 827 tests with 0 failures (`93.3 s` against the `90 s` growing target; per `govkit/standards/test-operations.md`, a slow everyday run is reported and offered as a follow-up rather than failed).
- No unplanned edits were introduced (`Changed outside all task write scopes: none`), no uncovered always-ask actions were taken (`Actions that needed a yes: none` in entry 23), and meaning, scope, kit text, docs, and smoke verification remain as judged in entries 18 and 20.

## Findings
- [note] Evidence note 12.1 and the `UNIFIED_PLAN()` hardcoded model note from entry 18 stand unchanged.

---

entry: 25
kind: completion
record: plan-ledger
plan: verification-hardening-and-research-citations
action: completion
route: accepted
date: 2026-12-19
session: 80f34b95-206e-4d5d-b896-79ce1ab574ce
authority: Approve
base: cc6410718
summary: accepted: Escalate failed `executor` tasks directly to `strong-executor` on retry in `loop.mjs`, enforce pre-review worker ceilings in `plan.mjs` / `action.mjs`
outcome: accepted
checked: 2026-12-19T03:50:15.934Z
recorded: 2026-12-19T03:52:25.496Z


## Approved
artifact: plans/verification-hardening-and-research-citations/change.md
delivery: sha256:ebb2f833cc3ba402b87fac4d0a8c6ab148d491e7d1ff4b7dae3e0a8afa6124a7
items: verification-hardening-and-research-citations

## Shown to the owner
### Diff summary

- `- govkit/bin/lib/action.mjs: +31 -8`
- `- govkit/bin/lib/advance.mjs: +6 -3`
- `- govkit/bin/lib/config.mjs: +22 -2`
- `- govkit/bin/lib/deliver-core.mjs: +6 -2`
- `- govkit/bin/lib/deliver.mjs: +2 -2`
- `- govkit/bin/lib/gates-core.mjs: +43 -1`
- `- govkit/bin/lib/hand-core.mjs: +21 -17`
- `- govkit/bin/lib/loop-core.mjs: +2 -2`
- `- govkit/bin/lib/loop.mjs: +1 -1`
- `- govkit/bin/lib/models-core.mjs: +33 -1`
- `- govkit/bin/lib/plan.mjs: +27 -1`
- `- govkit/bin/lib/record-cmd.mjs: +9 -3`
- `- govkit/bin/lib/records-core.mjs: +49 -0`
- `- govkit/cards/delivery-review.md: +2 -2`
- `- govkit/docs/action-command.md: +26 -0`
- `- govkit/docs/hand-over.md: +7 -8`
- `- govkit/rules/ratings.md: +2 -5`
- `- govkit/start-limits.txt: +1 -1`
- `- govkit/text-limits.txt: +3 -3`
- `- tests/govkit-slow/action-intent.test.mjs: +15 -0`
- `- tests/govkit-slow/deliver.test.mjs: +34 -0`
- `- tests/govkit-slow/delivery-gates.test.mjs: +40 -0`
- `- tests/govkit-slow/hand-packets.test.mjs: +19 -2`
- `- tests/govkit-slow/loop-hand.test.mjs: +5 -5`
- `- tests/govkit/advance-smoke.test.mjs: +114 -0`
- `- tests/govkit/cli-flags.test.mjs: +52 -0`
- `- tests/govkit/cli-smoke.test.mjs: +55 -0`
- `- tests/govkit/config.test.mjs: +47 -0`
- `- tests/govkit/execution-exceptions.test.mjs: +28 -1`
- `- tests/govkit/gates-core.test.mjs: +64 -0`
- `- tests/govkit/loop-cli.test.mjs: +2 -1`
- `- tests/govkit/loop-integration.test.mjs: +3 -3`
- `- tests/govkit/loop.test.mjs: +9 -8`
- `- tests/govkit/plan.test.mjs: +63 -0`
- `- tests/govkit/record.test.mjs: +39 -1`

### What the agent proved

- task 1: done — Executor escalates directly and strong-executor retains its retry.
- task 2: done — Handed tasks with a Profile above the worker ceiling are now refused unless the plan carries the exact exception, with a hash check after approval; a coupling warning was added.
- task 3: done — Trusted review.smoke_paths and a shared Gate 6 smoke contract (declared, bound, passing, current, reviewed) enforced in advance and in delivery's reviewer choice; the five named test files pass.
- task 4: done — Added a structural CLI flag registry guard and omission witnesses.
- task 5: done — Research answers: are validated at submit and remapped, with projected plan citations, on change-scoped append.
- task 6: done — Task 6 done: only 6.5 needed an edit; 6.1 to 6.4 were already in the worktree and passed.
- task 7: done — Applied final wording edits to ratings.md, delivery-review.md, hand-over.md, and action-command.md, and lowered text-limits.txt and start-limits.txt.
- task 8: done — Added tests/govkit/cli-smoke.test.mjs: three real, unmocked CLI runs in scratch git repos covering the question-citation refusal, the worker-ceiling refusal and the executor coupling warning.
- task 9: done — Corrected loop fixtures, default executor coupling warning and negated smoke wording.
- task 10: done — Moved smoke coverage to a standalone fast test file and restored the original advance tests to main.
- delivery check: passed

### Human acceptance

1. none

### What this does to the size of kit text

- All kit text: 10603 words now, 10587 words planned (−16 words, −0.2%)
- govkit/rules/ratings.md: 449 words now, 441 words planned (−8 words, −1.8%)
- govkit/cards/delivery-review.md: 373 words now, 365 words planned (−8 words, −2.1%)

Removed to pay for it:
- govkit/rules/ratings.md: "Work that adds, changes or removes a requirement is rated by the same questions as any other work, asked of what that requirement governs." (24 words)
- govkit/rules/ratings.md: "A fresh reviewer receives the work and its evidence, without the author's summary." (13 words)
- govkit/rules/ratings.md: "A profile is a model and an effort. See govkit models. Default tasks to executor; use strong-executor only with a stated reason." (22 words)
- govkit/cards/delivery-review.md: "Compare the actions the evidence says were taken (its section "Actions that needed a yes") with the tasks' "Actions:" lines, the plan's section "Actions that need a yes" and the owner's later yes on the ledger's lines; one that none of them covers is a finding." (46 words)

### Follow-ups raised

- print-the-exact-allowed-scope-until-owne-20261219 · Print the exact allowed/scope/until/owner syntax required by test-times.mjs permissionOf() in the slow-file refusal message
- plan-and-build-govkit-measure-host-log-d-20261219 · Plan and build govkit measure host log discovery, verified active model pricing, and completion ROI metrics (strategy-layer observation aligned with objectives)
- pass-modeid-auto-or-bypasspermissions-in-20261219 · Pass modeId (auto or bypassPermissions) in launch-core.mjs when launching headless claude workers on Paseo

### What acceptance does

- Merge change/verification-hardening-and-research-citations into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

## Scenarios
not applicable: no requirements or scenarios were added, changed, or removed.

## Waived
none

## Follow-ups raised
- print-the-exact-allowed-scope-until-owne-20261219 · open · for review · Print the exact allowed/scope/until/owner syntax required by test-times.mjs permissionOf() in the slow-file refusal message
- plan-and-build-govkit-measure-host-log-d-20261219 · open · for completion · Plan and build govkit measure host log discovery, verified active model pricing, and completion ROI metrics (strategy-layer observation aligned with objectives)
- pass-modeid-auto-or-bypasspermissions-in-20261219 · open · for execution · Pass modeId (auto or bypassPermissions) in launch-core.mjs when launching headless claude workers on Paseo

## Not accepted
none

## Integrated
- Merged: cc6410718 (change/verification-hardening-and-research-citations) into main
- Requirements: no change
- Items delivered: verification-hardening-and-research-citations
