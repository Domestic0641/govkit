# Plan Review — recover-interrupted-change-completion

## Round 1

- **Baseline:** `524bcd5b0e04657d51f395a8b35ff920495f4350` (published `change/recover-interrupted-change-completion`); trusted base `f9dbd7af7c2ea5db7dd0587966f2dc94feb31cd4`.
- **Coverage / rigor:** new; Focused. Stage 1 was performed as External Advisory (read-only), with an owner-requested minimum-sufficiency pass. The revised packet replaced the first.
- **Local checks:** checkpoint unchanged and clean.
  - H1: Git 2.43.0 (≥ 2.38).
  - H3: the first run was void: it used a PATH `openspec` at 1.8.0. Rerun with the pinned 1.14.1 CLI resolved by `resolveRuntime` and run directly in the copy: subset copy and full copy both succeeded (about 0.44 s, no warnings) with identical `openspec/specs/`, with or without `git init`. The project-bound wrapper refuses a copy, so the helper must call the resolved CLI directly.
  - H4: `archive.warnings` on success; `tests/openspec-archive-transaction.test.mjs:26-30` produces one.
  - H5: scenario-loss delta refused before mutation (same test, lines 33-39).

### Stage 2 dispositions

All items are protected-plan corrections, routed Change Update → Plan Review. Owner approved on 2026-10-14.

| Item | Disposition | Realization |
|---|---|---|
| M1 | Accept. Remove the comparison after the real archive, result file and `--compare`; it detects only after stranding. | Requirement 2 deleted; its archived-target sentence and race scenario moved into the remaining requirement. Design Decision 2 deleted; old tasks 1.2, 2.5, 3.2 deleted; old Automated Evidence 2 deleted. |
| M2 | Accept (H5). Remove strict validation in the copy. | Design Decision 1; `validation-failed` status removed. |
| M3 | Accept. Remove the whitespace regression and race tests. | Old tasks 2.6, 2.7 and Automated Evidence 3 deleted. |
| M4 | Accept. No collision precheck; `checkTree` replaces an archive-runner hook. | Design Decision 1; tasks 1.1, 2.3. |
| F1 | Accept. Real `git diff --check HEAD <temp-commit>`. | Design Decision 1 step 4; spec scenario; task 1.1. |
| F2 | Accept as **required** (divergence from "optional"): the requirement allows no write except `evidence.md`. | Design Decision 1 step 3; task 2.1 object-set assertion; temp-object risk deleted. |
| F3 | Accept. Stop on warnings; move step 9's before-archive half earlier. Warning fixture is producible (H4). | Design Decision 1 step 2 and Decision 2; tasks 1.1, 2.4, 3.1. |
| F4 | Superseded by M1. | — |
| F5 | Accept. Inventory and test-guide row unconditional; distribution automatic. | Tasks 1.3, 4.1; proposal Impact and Documentation Plan. |
| F6 | Accept. Divergence note: an earlier `git init` addition rested on the void H3 run and was withdrawn; the helper instead runs the `resolveRuntime` CLI directly in the copy, as the packet's "resolved as in `openspec-preflight.mjs`" already required. | Design Decision 1 steps 1–2; task 1.1. |
| F7 | Accept. Use **T**; `evidence.md`-only write; race scenario moved; concrete conflict route. | Spec; design Decision 2. |
| F8 | Replaced by M4. | — |
| F9 | Accept. Diff `targets.mjs` against the trusted base SHA. | Task 3.4. |

### Minimum sufficiency

- **Baseline:** no completion check can fail after the real archive, except the disclosed race where **T** moves afterwards.
- **Removed:** comparison, result file, `--compare`, validation in the copy, regression and race tests, collision precheck, one requirement and two evidence labels.
- **Retained complexity:** `merge-tree` against **T** (a coarser test gives false stops needing prompts, which the owner ruled out); object quarantine (the requirement allows no other repository write).

### Evidence and acceptance preview

Automated Evidence 1 → tasks 2.1–2.4. Automated Evidence 2 (formerly 4) → tasks 1.3, 3.4, 4.2, 4.3. Human Acceptance 1 unchanged apart from naming **T**. Nothing inferred as accepted.

### Change Update notes

- Strict validation rejected the approved requirement text as longer than 500 characters. It was shortened without changing meaning: the failure kinds remain enumerated in the scenarios, and the archived-target refusal became the scenario *Archived targets stay refused*.
- Archive applicability: the note first committed in `bd3e6b55` claimed success but the run had failed in the wrapper. Corrected in the successor commit: the corrected delta archives with the pinned 1.14.1 CLI in a subset copy with exit 0 and no warnings.

## Round 2 (after Change Update `bd3e6b55`, `91f111c8`)

- **Coverage / rigor:** bounded (edits limited to the Round 1 dispositions); Focused; context-integrated Stage 1.
- **Checks:** `isPlanningComplete` true; strict change validation and `validate --specs --strict` (23/23) pass; `git diff --check` clean; no stale references to the removed comparison, validation status, default branch or old evidence labels.
- **Findings:** none. Every Round 1 realization is present in the design, spec and tasks at execution fidelity.
- **Evidence and acceptance preview:** Automated Evidence 1 → tasks 2.1–2.4; Automated Evidence 2 → tasks 1.3, 3.4, 4.2, 4.3; Human Acceptance 1 at Change Review. Nothing inferred as accepted.
- **Result:** plan stable. No execution authority is implied.
