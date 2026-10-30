# Plan Review: host-model-role-defaults

## Round 1

- **Entry:** automatic, from Change Initiate (`initiate:` checkpoint `f408f39a`).
- **Preflight:** branch `change/host-model-role-defaults`, base `main@f872d59b`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/host-model-role-defaults`, clean. Complete-plan readiness passed: `isPlanningComplete: true`, all four schema artifacts present, strict validation passed.
- **Practice archive (pre-baseline):** at `f408f39a` the result was `specs-invalid`, because the merged `governed-work` spec carried a requirement over 500 characters (the modified layered-profile requirement). This was corrected before the review baseline by a bounded Change Update (`1fabd58d`): the absence, fail-closed and Windows rules moved to a new requirement, "Optional profile layers are skipped when absent and fail closed when malformed", with no meaning change. Rerun at `1fabd58d`: `passed`.
- **Coverage / rigor:** `new` / Focused. The change alters launch-model selection code and writes a file outside the repository.
- **Stage 1:** isolated, read-only. `pi-reviewer`, `claude-bridge/claude-opus-5-5` / `medium` (role `plan-reviewer`, default tier, `ask-on-escalation`). Session `5b98464a-8275-44ae-b133-474f05c52813`, baseline `1fabd58d`. Result `review-collected`. Requested and observed pair match.

### Stage 2 dispositions

All corrections preserve the confirmed protected meaning. Correction class: bounded Change Update in this session.

| # | Finding | Disposition | Correction |
|---|---|---|---|
| RF1 | The seed trigger skipped local-only first installs. "Successful" was undefined, and prepare-only `already-current` was ambiguous. | Accepted. The owner asked for the first install to seed. | D4 lists the exact seeding results: `integrated`; local-only `prepared` without `--prepare`; `already-current` without `--prepare`. New spec scenario "Local-only first install creates the host file". Task 2.2 and an evidence row updated. |
| RF2 | "Approval of the disclosed sequence covers the write" is false for `--publish` and non-TTY runs. | Accepted. | D4 now says the authority is the owner-confirmed install behaviour. The path goes in the preview object and the result, and is printed when a confirmation is shown. The spec no longer claims pre-approval disclosure; it requires the path and status in the result. |
| RF3 | Existing updater and shipped-profile tests would reach the real home. Task 4.4's `HOME` override hid this. | Accepted. | `runUpgradeCli` gains `env`/`platform`; existing tests pass a host-independent `env`; `inspectProfiles` passes `env`/`platform` through. Task 4.4 runs normally, with no override. New task 5.4 reruns the suite after the real host file exists. |
| RF4 | No proof that the seeded file loads. | Accepted. | New required evidence row: seed from the real shipped defaults, then `loadProfiles` is usable and every tier equals the shipped one. |
| RF5 | The docs don't say that a seeded file stops later kit model updates, or how to refresh it. | Accepted (documentation only). | Documentation Plan rows for 3.1 and 3.2, the design Risks, and the proposal Boundaries now state the effect and the refresh steps. |
| RF6 | On macOS the file is seeded but nothing reads it. | Accepted as a wording fix; scope unchanged (owner confirmed Linux/macOS paths). | The design "Platforms" paragraph, the proposal Boundaries and the 3.1 documentation row say the file waits for future launch support. |
| RF7 | Wrong updater function name; preview `env`/`platform` pass-through missing. | Accepted. | `run` became `runUpgradeCli` in the design and task 2.2; task 1.4 adds the pass-through. |
| RF8 | The "launch for another change" scenario wasn't concrete. | Accepted. | New spec scenario "Another change's overlay is ignored" and a required unit test. |

Expected coverage of the correction: `bounded`.
