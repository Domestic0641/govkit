# Plan Review: test-rules

## Round 1

- **Entry:** automatic, from Change Initiate (plan checkpoint `cf12f1987`).
- **Preflight placement:** `change/test-rules` in `~/.paseo/worktrees/2zzjpg1o/test-rules`, base `b438a26b5`, clean.
- **Readiness:** `isPlanningComplete: true`; proposal, design, tasks and `specs/repository-test-limits/spec.md` present; strict validation passes.
- **Practice archive on `cf12f1987`:** `specs-invalid` — the new capability's delta had no `## Purpose`, so archiving would leave a placeholder Purpose. Plan defect; corrected in this session as a bounded Change Update (`update:` commit adding `## Purpose` to the delta). Rerun on the corrected tip: `passed`.
- **Coverage / rigor:** `new` / Focused (repository tooling and a repository-local spec; no security, permission or payload effect).
- **Stage 1:** isolated read-only, model `claude-bridge/claude-opus-5-5`, reasoning high, at the owner's direction ("please use opus high as the reviewer", 2026-11-15).
- **Stage 1 result:** session `01c120ce-8dde-4f86-92f3-b2fd40e71c1f`, observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / high; 10 findings; usable.

### Stage 2 dispositions

| Finding | Disposition | Correction (bounded Change Update, this session) |
| --- | --- | --- |
| F1 ratchet has no starting state | Accepted | D4 and spec: a base with no `TEST_LIMITS` accepts every entry; base read by importing the `git show` text; rename counts as new; new requirement "The ratchet has a defined base" with scenarios |
| F2 per-file timing event | Accepted, verified | Checked on Node v22.23.3: no file-level event; top-level events carry `file`. D3 now sums top-level durations per file; lane is wall-clock |
| F3 measured alone, enforced in parallel | Accepted | D5 measures the enforced lane three times; limits and the 20 s gate use lane times; task 3.3 added |
| F4 paused files still runnable and suggested | Accepted | Runner refuses files without a size; stderr hint and header comment reworded (task 3.4); "undo the pause" paragraph removed; spec scenario added |
| F5 "new and changed tests" unenforced | Accepted | Spec narrowed: per-test timeouts apply to every test; limits and exemptions only go down |
| F6 fail-closed base stops the loop | Accepted | Pre-integration check fails closed; `./osgk-test` warns and runs |
| F7 spec/design inconsistencies | Accepted | Lane in its own requirement, reported only; 60 s file budget for both sizes in spec; Item 2 clause removed; scenarios for `stale-size`, `nested-runner`, entry added, base unresolved |
| F8 documentation gaps | Accepted | Title/intro update; summary and link instead of a table; reference host named |
| F9 measurement failure path | Accepted | 2-hour wait rule then measure with 1.5× headroom; reuse 2026-11-12 paused times |
| F10 departure from the preview (new capability instead of a `project-integration-check` delta) | Owner decision | Recommended: approve the new `repository-test-limits` capability; outcome, rules and scope unchanged |

Coverage of the corrections: bounded (no change to the outcome or framing). Strict validation passes after correction.

### Owner decision and result

- **F10:** owner approved the new `repository-test-limits` capability ("Appprve", 2026-11-15).
- **Acceptance preview:** Automated Evidence per the design's Evidence and Acceptance Plan; no Human Acceptance label beyond the owner's review of the delivered rules.
- **Result:** stable at this checkpoint. Execution authority: the owner's plan confirmation (proposal Origin) covers Change Execute.
