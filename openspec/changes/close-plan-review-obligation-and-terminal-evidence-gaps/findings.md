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

## Stage 2 route

All three findings form one bounded implementation/evidence correction batch. They preserve protected plan meaning, accepted deltas, standalone status, canonical ownership, and the non-goals against a semantic parser or generalized evidence judge. No roadmap or plan correction is required. The source review checkpoint must finish before Change Execute creates one linked consolidated successor and returns its exact correction packet to Change Review.
