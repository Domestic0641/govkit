# Plan Review

## Round 1 — Preflight

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint f1871be6).
- **Placement:** branch `change/configurable-recoverable-session-handoffs`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/configurable-recoverable-session-handoffs`, trusted base `origin/main` db520a3c, clean.
- **Complete-plan readiness:** ready. Status reports proposal, specs, design and tasks done and `isPlanningComplete: true`. One Evidence and Acceptance Plan in `proposal.md` (Automated Evidence 1–9, Human Acceptance 1, sequential). One Documentation Plan in `design.md`. Deltas for `governed-work`, `governed-review` and `plan-review` reconciled against accepted owners in `design.md` › *Accepted-owner reconciliation*. Task ledger: five result-named groups, each checkbox with deliverable, check and expected result.
- **Practice archive, first run (f1871be6):** `specs-invalid` — `openspec/specs/governed-review/spec.md`: three modified requirements exceeded 500 characters after merge. Disposition: accepted plan defect, mechanical; meaning unchanged. Corrected through Change Update in 334f5c20, 629f8b64 and the following commit by moving added sentences into three ADDED `governed-review` requirements and tightening wording.
- **Practice archive, rerun after correction:** `passed`.
- **Coverage:** `new`.
- **Rigor:** Deep challenge. The plan replaces an accepted protected rule ("OSGK never chooses the model"), changes reviewer-selection precedence, and adds retry behaviour to a helper whose accepted rule forbade retries.
- **Stage 1 mode:** isolated (automatic, new, Deep). No controlling plan reviewer choice, no Direction, and no reviewer profile exists yet, so the local-or-external question goes to the owner.
- **Known limitation:** the archived improvement packet's link to the sibling Windows proposal no longer resolves, because the packet moved intact.
