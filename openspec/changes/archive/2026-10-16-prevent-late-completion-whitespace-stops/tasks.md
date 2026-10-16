# Tasks

## 1. Rehearsal detects and explains the inherited-evidence case

- [x] 1.1 Extend `.openspec-kit/bin/openspec-archive-rehearsal.mjs` to build the complete selected archive payload and check the full T-to-prospective-merge diff while retaining the HEAD-to-spec safeguard, per design Decisions 1. Add the early real-CLI inherited-JSON/non-spec regression in `tests/openspec-archive-rehearsal.test.mjs`; verify the previously invisible finding blocks and the real repository snapshot is unchanged (Automated Evidence 1).
- [x] 1.2 Add explicit `--preserved-evidence` qualification, trusted-source byte verification and visible raw-versus-policy results to the same helper and its help, per design Decisions 2 and 4. Add positive preservation and changed/missing/nonregular/wrong-path refusal cases using the existing fixture; verify byte-identical raw JSON can continue, failed qualification blocks even without a Git finding, and ordinary CLI output does not hide non-blocking diagnostics (Automated Evidence 1 and 2).
- [x] 1.3 Update the `openspec-archive-rehearsal` row in `docs/testing.md` per the Documentation Plan's Test-maintainer guidance; verify it explains the full-tree/integrity risk, real runtime cost, trigger and limitation, and retains the existing `scripts/test-inventory.mjs` integration-tier membership without adding a family.

## 2. Completion uses one bounded policy through integration

- [x] 2.1 Add the default-off `--normalize-spec-eof` option to the existing helper for disposable synchronized-spec correction, per design Decisions 3. Add eligible-EOF and meaningful-whitespace refusal cases; verify original findings remain recorded, only qualified terminal bytes change, strict specs pass and real files remain untouched (Automated Evidence 2).
- [x] 2.2 Make the existing helper's quarantined final-tree checker reusable with the trusted source checkpoint and exact evidence mappings, per design Decisions 2 and 4. Add source/destination attribute-mismatch and final-tree recheck cases; verify preserved evidence bytes never change, unknown identity blocks, and refs/index/objects/worktree stay untouched by both checker entry paths (Automated Evidence 1 and 2).
- [x] 2.3 Add the canonical bounded-completion whitespace subsection to `.openspec-kit/standards/operations-and-handoffs.md` per the Documentation Plan's Canonical whitespace rule and completion consumer. State the explicit evidence role/byte proof, exact supported Markdown/JSON correction limits, original-failure record and final-tree recheck; link the narrow policy from generic check wording without weakening ordinary edit checks. Verify by walking one inherited-JSON success and one uncertain-integrity stop through the documented actual commands (Automated Evidence 3).
- [x] 2.4 Update `.agents/skills/osgk-change-complete/SKILL.md` and `.agents/skills/osgk-plan-review/SKILL.md` per the Documentation Plan's two workflow-consumer sections. Preserve roadmap restoration, archive/strict-validation/conflict/setup stops and review ownership. Wire evidence options, supported disposable correction and final complete-tree policy without repeating Operations. Verify the Completion-to-helper-to-final-check and Plan-Review paths agree with both delta specs and never label raw findings clean (Automated Evidence 3).

## 3. Delivery evidence covers the integrated result

- [x] 3.1 Run the focused integration test file, strict change validation, delta applicability/scenario comparison, focused local-link checks and delivery-owned `git diff --check`; repeat broader tests only for a named changed shared risk. Write `evidence.md` with actual results for Automated Evidence 1–3, commands, CLI transcript/byte proof, documentation-path inspection, limitations and a prepared Human Acceptance 1 summary. Verify every planned automated label has an explained result and the summary requests no formal acceptance during execution.

## Workflow follow-up

- The owner requested a fresh Pi Sol 6.1 / low executor after stable integrated
  Plan Review, then fresh Sol 6.1 / medium Change Review after complete delivery.
  Preserve and qualify that direction through the existing session-handoff
  helper. Review, Human Acceptance, archive, integration and publication are not
  tracked execution tasks and require their owning workflows and authority.
- All implementation and verification run on Linux in this change workspace and
  disposable local fixtures. No Windows host, live consumer completion, package
  installation or remote mutation is planned or authorized by this ledger.
