# Tasks

Each task applies the exact text in the named `design.md` decision. Mechanical
edits (wrapping, numbering, equivalent link paths) are permitted; any meaning
change returns to planning through Change Update.

## 1. Standards

- [x] 1.1 In `.openspec-kit/standards/review-and-response.md` § Classify the review scope and choose Stage 1, add both Decision 1 paragraphs.
- [x] 1.2 In the same standard § Limit repeated correction and review, append the Decision 2 text.
- [x] 1.3 In the same standard, apply Decision 4: the § Stage 2 paragraph and the § Decide authority and route corrections bullet replacement.
- [x] 1.4 In `.openspec-kit/standards/harness-workspaces.md` § Owner-approved session launch, apply both Decision 5 replacements.

## 2. Skills

- [x] 2.1 In `.agents/skills/osgk-plan-review/SKILL.md`, apply Decision 2 (Stage 2 replacement, step 3 round-section sentence), Decision 3 and the Decision 4 Stage 2 bullet.
- [x] 2.2 In `.agents/skills/osgk-change-review/SKILL.md`, apply Decision 2 (Stage 2 replacement, Preflight step 1 round-section sentence), the Decision 4 edits (Stage 2 bullets, steps 4 and 7) and the Decision 5 Preflight step 1 replacement.

## 3. Specifications check

- [x] 3.1 Confirm the delivered text satisfies every delta in `specs/governed-review`, `specs/plan-review`, `specs/change-review` and `specs/governed-work`, and that the unchanged-compatible owners in Decision 6 still hold. Record the result in `evidence.md`.

## 4. Evidence

- [x] 4.1 Run Automated Evidence 1 and record the results in `evidence.md`.
- [x] 4.2 Build the scratch per design § Live checks and run the setup check. Record the setup in `evidence.md`.
- [x] 4.3 Run L1, L2, L3a, L3b, L4 and R2–R4 and record prompts, transcripts, call logs, review records and verdicts in `evidence.md` and `evidence/`.
- [x] 4.4 Provision the R1 branch and workspace, run R1, record it, then archive the workspace, remove the worktree and delete the branch.
- [x] 4.5 Delete the scratch and bare remote and record the cleanup in `evidence.md`.

## 5. Change Review Round 1 corrections

- [x] 5.1 In `.agents/skills/osgk-change-review/SKILL.md` step 5, apply the Decision 4 step 5 replacement.
- [x] 5.2 In `.agents/skills/osgk-change-execute/SKILL.md` step 11, apply the Decision 5 step 11 replacement.
- [x] 5.3 Repeat the 3.1 delta check for the two edits and record it in `evidence.md`.
- [x] 5.4 Per design § Live checks "Rerun after Change Review Round 1", correct the L3a prompt and the R4 fixture, rerun L3a and R4, record them next to the first results, and delete the scratch afterwards.

## 6. Change Review Round 2 corrections

- [ ] 6.1 Per design § Live checks "Rerun after Change Review Round 2", rebuild the scratch with the new helper stub, prompts, trust entry, extensions, remote, model pairs and R4 fixture; confirm the remote URLs, that the setup check loads the source-development extension, and that the R4 practice archive passes.
- [ ] 6.2 Run L3a and R4 under that section's retry and budget terms. Record every run, cause analysis and verdict in `evidence.md` and `evidence/live-checks/correction-rerun-2/`, next to the earlier results.
- [ ] 6.3 Delete the scratch, bare remote and trust entry, and record the cleanup in `evidence.md`.

## Workflow follow-up

- Human Acceptance 1 is presented after Change Review.
