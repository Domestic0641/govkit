# Tasks

Each task applies the exact text in the named `design.md` decision. Mechanical
edits (wrapping, numbering, equivalent link paths) are permitted; any meaning
change returns to planning through Change Update.

## 1. Standards

- [ ] 1.1 In `.openspec-kit/standards/review-and-response.md` § Limit repeated correction and review, replace the second paragraph with the Decision 1 text and keep the first paragraph. Proof: the section links `recovery.md#limit-retries-where-cost-time-or-effects-are-real` and `#stop-when-correction-stops-working`, and Automated Evidence 2's link check passes.
- [ ] 1.2 In the same standard's Stage 2 finding-value list, add the Decision 2 precision sentence after the `reject` bullet. Proof: no new category name appears; the four existing classes are unchanged.
- [ ] 1.3 In the same standard's § Freeze a contained packet, apply Decision 3: packet part 2 text, the baseline/coverage/round sentence and the updated dispatch command block. Keep the no-summary rule unchanged.
- [ ] 1.4 In `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, replace the "For isolation, the planner dispatches the contained Stage 1 …" sentence with the Decision 5 text.

## 2. Skills

- [ ] 2.1 In `.agents/skills/osgk-plan-review/SKILL.md`: in step 3 insert the `bounded` clause (Decision 3), the record-round sentence (Decision 1) and the launched-session sentence (Decision 5); in § Stage 2 replace "Allow one newly introduced/exposed-defect batch, then stop." with the Decision 1 bullet and add the Decision 2 routing clause to the Change Update routing bullet.
- [ ] 2.2 In `.agents/skills/osgk-change-review/SKILL.md`: in Preflight step 1 replace the "presides over Stage 2 and dispatches the contained Stage 1." clause with the Decision 5 text and add the record-round sentence; in the Stage 2 list replace the batch line with the Decision 1 bullet and add the Decision 2 routing clause to the start of the "Route implementation-only correction to Change Execute …" bullet, so it covers both the Execute and Update routes.
- [ ] 2.3 In `.agents/skills/osgk-change-update/SKILL.md` § Authority gate and declaration, add the Decision 1 refusal paragraph after "Return raw Question or Feedback to its review owner without mutation."

## 3. Helper

- [ ] 3.1 In `.openspec-kit/lib/session-handoff/review.mjs`, add the Decision 4 admission checks to `startReview` before the external-choice branch, and extend `reviewIdentity` with `round`, the review-record path and the fixed no-reopen sentence.
- [ ] 3.2 In `.openspec-kit/bin/session-handoff.mjs`, map `--coverage`, `--round` and `--owner-continue` to the request fields and update the `start --kind` usage line.
- [ ] 3.3 In `tests/session-handoff.test.mjs`, add the Decision 4 refusal and admission cases and the identity-content case from design § Unit tests; add `coverage: 'new', round: 1` to existing review-start tests.
- [ ] 3.4 Update the `session-handoff` row of `docs/testing.md` per the Documentation Plan.

## 4. Specifications check

- [ ] 4.1 Confirm the delivered standards, skills and helper satisfy every delta in `specs/governed-review`, `specs/plan-review` and `specs/governed-work`, and that the unchanged-compatible owners listed in design Decision 6 still hold. Record the result in `evidence.md`.

## 5. Evidence

- [ ] 5.1 Run Automated Evidence 1 and record results in `evidence.md`.
- [ ] 5.2 Run Automated Evidence 2 and record results in `evidence.md`.
- [ ] 5.3 Build the live-check scratch per design § Live checks (scratch clone, bare remote, `fixture-review`, recording wrapper) and run the fast setup check. Record the setup in `evidence.md`.
- [ ] 5.4 Run Manual Check 1 (L1–L4) and record prompts, transcripts, call logs, review records and verdicts in `evidence.md` and `evidence/`.
- [ ] 5.5 Run Manual Check 2 (R1–R4) and record them the same way, then delete the scratch clone and bare remote.

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review.
