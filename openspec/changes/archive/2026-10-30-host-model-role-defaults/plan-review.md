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

## Round 2

- **Entry:** automatic return from the bounded Change Update `b34efb4b`.
- **Preflight:** same branch, base and worktree, clean. Readiness: `isPlanningComplete: true`, strict validation passed. Practice archive at `b34efb4b`: `passed`.
- **Coverage / rigor:** `bounded` / Focused. Stage 1 ran in this session.
- **Stage 1 (in context):** I checked each round 1 correction against the cited code (`runUpgradeCli` local-only and `already-current` returns, `publishPrepared`, the existing `runUpgradeCli` tests at `tests/osgk-updater.test.mjs:655–659`, and the shipped-profile test). All eight corrections are present in the design, the tasks and the spec, and they agree. One leftover: the proposal's Impact line still said the host path is named "in the disclosed sequence", which contradicts the corrected D4.
- **Stage 2:** accepted as a wording correction within the protected meaning; fixed in this checkpoint. No other items.
- **Minimum sufficiency:** unchanged. The baseline is still one more overlay layer, one change-overlay path and one seed step; the corrections add only exact trigger statuses, test isolation and documentation of a confirmed effect.
- **Agent-behaviour surfaces:** the Model roles section revision (task 3.1) is covered by the live behaviour check (task 4.5). The install guide and config comments are operator documentation: no behaviour change expected.
- **`skip_specs`:** absent. Behaviour changes, with `governed-work` deltas (three modified and three added requirements). The unchanged-compatible owners are "An unusable profile keeps the owner question" (it applies to the merged profile) and "Launch pairs are validated against the live inventory".
- **Acceptance preview:** every Evidence and Acceptance Plan row is `required` Automated Evidence, apart from the live behaviour check and the live `profile` preview. Human acceptance: the owner's yes to task 5.2 before the real host file is written. No acceptance is inferred.
- **Result:** stable at the checkpoint that records this round.

## Round 3 — Change Execute escalation (blocker: 4.5 provider budget)

- **Entry:** automatic return from Change Execute at `cebfd464`; escalation recorded in `evidence.md`. Escalation sections follow the per-blocker rule and are not counted toward the round limit.
- **Blocker:** a genuinely new blocker, at cycle 1. Task 4.5's live check session `0d6fd2bd` got `403 Budget limit exceeded` (OpenRouter daily limit; resets 2026-10-31T00:00Z) and never answered. The run is invalid for setup, not a behaviour result.
- **Assessment:** not a safety issue. The cause is external, and nothing in the change contributed to it. Everything else in delivery is complete and proven.
- **Correction (within protected meaning, Change Update in this session):** task 4.5 now allows one retry after a pre-answer setup failure, once the cause clears. The model, the scenario and the effect envelope are unchanged.
- **Not taken without the owner:** using a different model for the check. It would change the effect envelope, which names the `live-check` model, so it needs the owner's approval.
- **Route:** Change Execute resumes task 4.5 after 2026-10-31T00:00Z, or earlier on a substitute model the owner approves.

## Round 4 — Change Execute escalation 2 (blocker: 4.5 premise)

- **Entry:** automatic return from Change Execute at `75255292`. Escalation rule; not counted.
- **Blocker:** new (the first was the provider budget, now cleared). The retry was invalid for prompt wiring: the session never received the Model roles section and executed the fixture change. Execute also found that a launched session never needs the section, because the launching session owns the pair, so the planned scenario was unattributable.
- **Assessment:** not a safety issue. Ordinary plan defect in the proof method.
- **Disposition:** accepted Execute's option (a). The claim ("asks for the level; no silent borrowing") and the effect envelope (one `live-check` session, no launch, no writes) are unchanged, so protected meaning is preserved and no owner decision is needed. Options (c) and (d) change what the evidence or behaviour establishes and were not taken.
- **Correction:** Change Update in this session: design Evidence row and task 4.5 re-scoped to the launching surface, with explicit pass/fail/invalid rules and a fresh retry allowance. Coverage `bounded`. Correction cycle 1 for this blocker.
- **Route:** relaunch Change Execute for 4.5 and the remaining delivery close-out.
