# Evidence: execute-skips-full-check

## Tasks

- **1.1** Execute step 11 edited: full `./osgk integration-check run` replaced by targeted tests recorded in `evidence.md`, with the full check left to Change Complete (link to the standard). Proof: `git diff` of `.agents/skills/osgk-change-execute/SKILL.md`; the working-commit and handoff text is unchanged.
- **1.2** "Active change returned by Change Complete" pause class now reruns the failing part the record names plus targeted tests, records the no-named-part limitation, and never runs the full check. Proof: `git diff` of the same skill.
- **1.3** Archived-correction mode bullet now appends a passing rerun of the failing part Complete's record names (or targeted tests and the limitation), no full check; the "If making the check pass…" wording is kept. Proof: `git diff` of the same skill.
- **1.4** Review step 9 ("Confirm the pre-integration record") deleted from `.agents/skills/osgk-change-review/SKILL.md`; it was the last numbered step, so nothing is renumbered, and a grep for "step 9" in that skill finds no reference. Proof: `git diff`.
- **1.5** Archived-correction review: item 2 now names the rerun of the failing part; the tree-match paragraph is replaced by the rerun-of-failing-part (or stated-limitation) check, with the declaration-edit sentence kept; the no-defect bullet says "rerun check hold"; the unresolved-finding bullet is unchanged. Proof: `git diff` of `.agents/skills/osgk-change-review/SKILL.md`.
- **2.1** `testing-and-evidence.md` "Run the project's declared pre-integration check": opening sentence, "Which workflow runs it" (Complete only; Execute targeted tests; Review no check), recovery paragraph ("passing rerun of the failing part") and "No declaration" (Complete records) rewritten. Proof: `git diff` of the standard.
- **2.2** `pre-integration-check.md`: Execute and Review bullets under "When the Kit runs it" replaced by one bullet saying neither runs or checks it; "If the change is already archived" and "No declaration" updated as planned. Proof: `git diff` of the page.
- **3.1 (E1)** Command: `grep -rniE "integration-check run|early warning|matchesCheckpoint|pre-integration record|fresh check result|fresh passing|Execute and Complete each record|tree match|rerun the declared check|declared check on the staged" .agents/skills/osgk-*/ .openspec-kit/ openspec/changes/execute-skips-full-check/specs/`. Result: no hit directs Execute to run or Review to check the full declared check. No hit remains in the Execute or Review skills. Remaining hits and why each is correct:
  - `.agents/skills/osgk-change-complete/SKILL.md:452`, `:530`: Complete's own run at its pre-integration step, and its own preserved record. Complete is the gate and is unchanged.
  - `.openspec-kit/docs/pre-integration-check.md:37`, `:68`: the helper's output description and Complete's pre-integration step.
  - `.openspec-kit/standards/testing-and-evidence.md:178`: the standard's "Run" description of the helper, unchanged.
  - `.openspec-kit/bin/osgk.mjs:20`, `bin/openspec-archive-rehearsal.mjs:505`, `bin/integration-check.mjs:6,63`: helper usage and error text, which this change does not touch.
  - `.openspec-kit/lib/integration-check.mjs:418-423`: the exported `matchesCheckpoint`, kept and unused by Kit text (design Decision 6).
  - `openspec/changes/execute-skips-full-check/specs/change-review/spec.md:18`, `:20`: the delta's scenario "Tree match" states that Review no longer requires the tree match.
- **3.2 (E2)** `openspec validate execute-skips-full-check --strict`: "Change 'execute-skips-full-check' is valid".
- **3.3 (E3)** Targeted tests only; the full declared pre-integration check was not run. This is plan compliance: task 3.3 overrides step 11 of the Execute skill as loaded for this run (the pre-change text) as an owner-approved, plan-directed application of the new rule (E4). It is not observed agent behaviour under the new text.
  - `./osgk-test` (fast tier): exit 0, 67 tests pass, 0 fail, lane 4.6 s of its 15 s budget.
  - `node --test tests/documentation-target-review.test.mjs tests/agent-action-runtime-targets.test.mjs tests/agent-action-runtime-platform.test.mjs tests/session-handoff.test.mjs`: first run, 3 files passed and `agent-action-runtime-targets` failed with `ERR_MODULE_NOT_FOUND` for `@earendil-works/pi-coding-agent`, because this worktree had no `node_modules`. Cause: environment, unrelated to the edits. Fix: the README's documented source-worktree preparation `npm install --ignore-scripts --package-lock=false --no-audit --no-fund` (gitignored `node_modules`, no tracked change). Rerun: 182 tests pass, 0 fail, 0 skipped.
  - E4 live behaviour check: **waived** by the owner (not passed).
- **3.4 (E5)** `git diff --cached --stat $(git merge-base HEAD main) -- .openspec-kit/bin/ scripts/ tests/ .osgk/ .agents/skills/osgk-change-complete/` is empty; the overall stat touches only the two skills, the standard, the adoption page and this change's own files. Staged whitespace check against the merge base: clean.
- **Rewrite reconciliation** The revised passages in the four durable targets (Execute skill, Review skill, testing standard, adoption page) were reread in this context against the planned wording. Meaning is unchanged and each stays within its planned task text.
- **Pre-integration check** Not run by Execute under the new rule (see 3.3). Change Complete runs it as the gate.

## Change Review round 1 correction (CR1-1)

- **CR1-1** Added one clause in the three named places: when the failing step the record names is the whole declared command, rerun only the failing tests its output names, or take the targeted-tests path (with the recorded limitation) when it names none. Places: `.agents/skills/osgk-change-execute/SKILL.md` (Active-change-returned pause class and the archived-correction bullet) and `.openspec-kit/standards/testing-and-evidence.md` "Which workflow runs it". No plan change.
- **E1 rerun** Same grep as 3.1: same hits as before, none newly directing Execute to run or Review to check the full check.
- **E2 rerun** `openspec validate execute-skips-full-check --strict`: valid.
- **E3 subset rerun** `./osgk-test` (fast tier): exit 0. `node --test tests/documentation-target-review.test.mjs tests/agent-action-runtime-targets.test.mjs tests/agent-action-runtime-platform.test.mjs tests/session-handoff.test.mjs`: 182 pass, 0 fail, 0 skipped. The full declared pre-integration check was not run (Complete's gate). The live behaviour check E4 remains waived.
- **Rewrite reconciliation** The added clauses were reread against the finding's correction text; meaning matches it.

## Change Complete

- **Frame:** A = `0da91794a09b5768a2bccd4fb599c9d9d9c55e85` (Human Acceptance `passed`, owner "Approve and complete"); T = `80f09d0f3a0e0e5c6406799ae236352648143d79`; policy balanced (publishing route). T is an ancestor of A, so no merge of T was needed.
- **Origin-item Status:** `roadmaps/test-suite-standards/roadmap.md` Item 3g, Status `Proposed.` replaced by `Done; [execute-skips-full-check](../../openspec/changes/archive/2026-11-17-execute-skips-full-check/).` Preparation-entry state: file clean, identical to T.
- **Practice archive:** `openspec-archive-rehearsal.mjs --target-ref <T> --run-integration-check --roadmap-file roadmaps/test-suite-standards/roadmap.md`: `passed`. Whitespace checks clean; `specCombination` passed for `change-execution`, `change-review` and `project-integration-check`.
- **integrationCheck:** `pass`, checked tree `839a10511dd327fe80a6f9b465d55de57daef04b`, T commit `80f09d0f3`, declaration digest `8064a6c3b1e43eded74b3e4570c16cdae531c4ba52c7d2f954f41352de24d41d`, exit 0, 193 s. This is the change's one full run of the declared check.
- **Saved rehearsal JSON (outside the repository):** `/home/ubuntu/.cache/esfc/rehearsal.json`.
- **Archive:** `openspec-native.mjs archive --json --yes` succeeded with no warnings: `openspec/changes/archive/2026-11-17-execute-skips-full-check/`; specs updated (added 2, modified 4, removed 4, renamed 0) in `change-execution`, `change-review` and `project-integration-check`. `--compare-synced` against the saved rehearsal: `passed`. Link inventory: no relative Markdown link or image in the change needed rewriting, and no incoming link to the active path exists. The Paseo workspace is retained.
- **Pre-integration check (step 11):** reused from practice tree `839a10511dd327fe80a6f9b465d55de57daef04b` (reason `only-evidence-differs`); integrated tree `3ed0365975002259f381951fce85219c529d5bc8`, T `80f09d0f3` unmoved. Reuse, not a fresh pass. The packet `improvements/features/area-based-test-selection` is related but unused by the plan.
