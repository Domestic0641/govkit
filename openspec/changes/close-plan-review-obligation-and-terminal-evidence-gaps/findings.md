# Change Review findings

## Review Finding 1 — Structural label probe conflicts with the canonical template and object boundary

- **Source:** Isolated Stage 1 at delivery commit `9c23cb0`, selected/requested `gpt-5.6-sol` with medium reasoning from current owner Direction; actual runtime identity was not independently exposed.
- **Evidence:** `.openspec-kit/templates/evidence-and-acceptance-plan.md` uses level-four stable labels, while `planningObjects()` recognizes only level-three labels. The probe searches the whole proposal rather than the single Evidence and Acceptance Plan section, allowing labels outside the mandatory object to satisfy its structural fact. Existing fixtures cover neither case.
- **Assessment:** Verified; blocking now. The implementation can reject canonical template-authored plans and accept structurally incomplete objects, contradicting Automated Evidence 1 and the reviewed deterministic structure requirement.
- **Disposition:** `accept`; `local correction`; exact implementation-only remediation.
- **Authority and route:** Existing execution authority covers this within-plan correction. Change Execute must recognize the canonical policy-permitted heading levels, bound labels to the one Evidence and Acceptance Plan section, add canonical-template and out-of-object/missing-family/non-sequential fixtures, rerun affected proof, and return to this Change Review.

## Review Finding 2 — Unreadable mandatory objects use the wrong public result class

- **Source:** Isolated Stage 1 at delivery commit `9c23cb0`.
- **Evidence:** The exception path in `neutral-probes.mjs` emits `unknown` for unreadable design/proposal artifacts. The reviewed design, tasks, manifest consequence, lifecycle skills, and Automated Evidence 1 require unreadable mandatory objects to be deterministic blockers. Operational attention still fails closed, but the public class and proof claim disagree.
- **Assessment:** Verified; blocking now. Public deterministic behavior is part of the approved result.
- **Disposition:** `accept`; `local correction`; exact implementation-only remediation.
- **Authority and route:** Existing execution authority covers class correction and an unreadable-artifact fixture. Change Execute must return the bounded result to this Change Review.

## Review Finding 3 — Final validation evidence is inconsistent and lacks one final-state complete run

- **Source:** Isolated Stage 1 at delivery commit `9c23cb0`.
- **Evidence:** `evidence.md` records a 38/38 focused result while the final pre-dispatch affected selection produced 44/44. Earlier full-suite evidence stopped after 198 passes on an absent local Pi package and then-current assertion/inventory defects; decomposed reruns covered the corrected surfaces but no single corrected final-state complete invocation is recorded.
- **Assessment:** Verified proof-record defect; blocking now because Automated Evidence 4 claims coherent final delivery. This does not prove an implementation defect beyond Findings 1–2.
- **Disposition:** `accept`; `local correction`; exact evidence remediation.
- **Authority and route:** After correcting Findings 1–2, Change Execute must run the canonical complete suite once in its prepared dependency environment, record exact totals, and remove the inconsistent count before returning to review.

## Bounded correction return

- **Review Finding 1:** Implemented. Stable labels are recognized at heading levels three through six only inside the unique Evidence and Acceptance Plan section. Canonical-template, out-of-object, missing-family, and non-sequential fixtures pass.
- **Review Finding 2:** Implemented. Unreadable required objects now produce `deterministic_blocker`; the focused unreadable-artifact fixture passes.
- **Review Finding 3:** Implemented. The prepared final state passed `node --test tests/*.test.mjs` with 216/216 tests and no failures or skips; `evidence.md` now records this exact result and removes the inconsistent partial count.
- **Changed correction paths:** `.openspec-kit/lib/governance-qualification/probes.mjs`, `.openspec-kit/lib/governance-qualification/neutral-probes.mjs`, `tests/governance-qualification.test.mjs`, this record, and `evidence.md`.
- **Preserved proof:** Reviewed delta applicability, lifecycle static contracts, generated projections, distribution checks, and documentation guidance are unaffected. The complete suite includes their final-state checks.

## Review Finding 4 — Mandatory report consumption contradicts the accepted advisory boundary

- **Source:** Owner question after the bounded recheck at `bd2d194`.
- **Evidence:** `openspec/specs/governance-action-qualification/spec.md` limits the first policy to advisory `plan-review.preflight`, states that its blockers do not become mandatory lifecycle gates, and preserves separate promotion authority. Delivery added `change-initiate.preflight` and required both lifecycle skills to consume the report without modifying that accepted capability.
- **Assessment:** Verified; blocking plan defect. The earlier acceptance-ready result is withdrawn.
- **Disposition:** `accept`; `plan correction`.
- **Owner decision:** `Keep report advisory`.
- **Route:** Change Update → Plan Review → Change Execute → originating Change Review. The corrected plan preserves lifecycle-owned mandatory checks and removes report promotion.

## Review Finding 4 remediation return

- **Implementation:** Qualification report/code/configuration/generated guidance and qualification tests restored to `5127e87`; lifecycle skills now own direct schema-artifact checks and preserve the advisory boundary; lifecycle contract tests prohibit `change-initiate` report promotion.
- **Validation:** Complete final-state suite passed 215/215; strict OpenSpec validation, generated-projection check, and `git diff --check` passed.
- **Status:** Implemented; awaiting bounded originating Change Review.

## Originating Change Review — Review Finding 4

- **Coverage / mode:** Bounded, context-integrated. Remediation paths and effects are exact; no second isolated reviewer was dispatched.
- **Accepted boundary:** Qualification configuration, generated projections, guide, library, and qualification tests are byte-identical to `5127e87`. The only supported report policy remains optional advisory `plan-review.preflight`; no `change-initiate.preflight` or mandatory report dependency remains.
- **Lifecycle outcome:** Change Initiate and Plan Review directly inspect schema-reported design/proposal artifacts and preserve the mandatory non-vacuous, recovery-effect, and terminal-evidence duties without a production parser.
- **Validation:** Focused final checks passed 22/22; complete repository suite passed 215/215; strict OpenSpec validation, generated-projection check, task completion, and `git diff --check` passed.
- **Result:** Review Finding 4 resolved. Delivery is stable and acceptance-ready again. Human Acceptance 1 remains pending; no acceptance is inferred.

## Shared-rule and plain-language Change Review

- **Coverage / mode:** Bounded, context-integrated. Only shared ownership, links, and wording changed; behavior and advisory boundaries did not.
- **Result:** Passed. One planning rule now owns required sections; one testing standard now owns recovery and evidence reuse; lifecycle skills are short consumers. The revised text uses direct steps and plain explanations. Focused checks passed 22/22 and strict validation passed. No remaining duplication or comprehension defect was found.

## Bounded Change Review recheck

- **Coverage / mode:** Bounded, context-integrated Stage 1. The correction changes only the deterministic scanner, result class, focused fixtures, and owning review/evidence records; no second isolated reviewer was dispatched.
- **Review Finding 1:** Resolved. Labels are bounded to the unique mandatory object and accept policy-permitted heading levels three through six. Canonical level-four, outside-object, missing-family, and non-sequential known answers pass.
- **Review Finding 2:** Resolved. Unreadable mandatory artifacts now produce `deterministic_blocker`, and the unreadable fixture passes.
- **Review Finding 3:** Resolved. Final-state evidence records one canonical complete suite result: 216/216 passed with no failures or skips.
- **Validation:** Focused qualification and lifecycle checks passed 23/23; generated projections are clean; strict OpenSpec validation passed; exact separation inspection confirms `8c22336` contains only the concurrent Initiate workflow and `6d91132` contains only this change's correction paths; `git diff --check` passed.
- **Result:** Stable reviewed delivery. No new or remaining implementation, plan, roadmap, evidence, or acceptance-readiness defect was found. Human Acceptance 1 remains pending and no acceptance is inferred.

## Stage 2 route

All three findings form one bounded implementation/evidence correction batch. They preserve protected plan meaning, accepted deltas, standalone status, canonical ownership, and the non-goals against a semantic parser or generalized evidence judge. No roadmap or plan correction is required. The source review checkpoint must finish before Change Execute creates one linked consolidated successor and returns its exact correction packet to Change Review.
