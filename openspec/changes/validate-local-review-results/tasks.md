# Tasks

## 1. Helper validates and returns collected text

- [x] 1.1 In `.openspec-kit/lib/session-handoff/review.mjs`, replace `extractReviewResult` with `validateReviewResult` exactly as in design Decision 1 (text selection, `review-result-unlocated`, `review-result-empty`, `review-result-oversized`, the section-shaped Limitations patterns, the `validation` object with `bytes` and `limit`, the `problems` codes, and the external-handoff fields on `review-collected-with-warnings`, including the minimal `index.mjs` `handoffResult` change). Route the refusals through `finish`, and return `completed` with `review-collected` or `review-collected-with-warnings` plus `validation`. Remove `review-result-malformed`. Proof: tests 1.4.
- [x] 1.2 Extend `reviewIdentity` with the fixed Limitations sentence (Decision 2). Proof: tests 1.4.
- [x] 1.3 Add the `flagged` intake prefix to `reviewIntake` (Decision 3) and pass `problems.length > 0` from `startReview`. Proof: tests 1.4.
- [x] 1.4 In `tests/session-handoff.test.mjs`: (a) a `**Limitation 1: …**` marked result returns `review-collected` with no problems; (b) the `no-limitations` and `malformed` (no markers) fixtures return `completed` / `review-collected-with-warnings` with the text, the matching problem code, the flagged intake, and a `manualHandoff` equal to the composed packet plus `externalReviewer: true`; (c) the empty and oversized fixtures refuse with their reasons and the external handoff; (d) `malformed+mutation` still refuses `review-post-check-failed`; (e) the composed packet contains the markers and `Limitations`; (f) a log without the packet tail refuses `review-result-unlocated`; (g) a marked result whose only "Limitations" occurrence is a prose sentence reports `missing-limitations`; (h) an unflagged result carries no `manualHandoff`. Update the existing failure loop and success assertions to match. Run `node --test tests/session-handoff.test.mjs` and the full `./osgk-test` and `./osgk-test --integration`, and record all three in `evidence.md`.

## 2. Guidance matches the behavior

- [x] 2.1 Revise `.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet` per design Decision 4. Change only the result-shape and refusal sentences.
- [x] 2.2 Revise `.openspec-kit/standards/isolated-agent-profiles.md` per Decision 4 (local-review paragraph, refusal paragraph, runtime record list).
- [x] 2.3 Add the one-clause usability step to the isolated Stage 1 step of `.agents/skills/osgk-plan-review/SKILL.md` and `.agents/skills/osgk-change-review/SKILL.md`.
- [x] 2.4 Check that no remaining kit text outside archives calls a format-only defect malformed or inadmissible (`rg -n "malformed|partial result" .openspec-kit .agents openspec/specs`). Run the same-context rewrite over the revised paragraphs.

## 3. Validation and evidence

- [x] 3.1 Run `openspec validate validate-local-review-results --strict`, `git diff --check`, and the kit's link and structure checks run by `./osgk-test`. Record the results in `evidence.md`, including the incident-shaped case from 1.4(a) as the regression for the source report.

## 4. Supplemental live receiving-agent proof

- [x] 4.1 Run the one owner-approved malformed-output receiving-agent check exactly under design Decision 6. Preserve the fixed input and delivered helper validation/intake result, obtain exact task-text approval for the GPT-6.1 Sol / low work-session launch, capture and inspect its actual decision, runtime identity, Git before/after and cleanup, and record supported/contradicted/inconclusive with limitations in `evidence.md`. No retry, implementation edit or automatic model substitution.
