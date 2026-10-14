# Plan Review — clarify-governed-target-identity

## Preflight

- **Entry:** automatic from Change Initiate.
- **Baseline:** `2d1f4b24fceeb929fe4acbec0631b8129f88ce42`, clean, published to `origin/change/clarify-governed-target-identity` for external review (verified by `git ls-remote`).
- **Readiness:** OpenSpec 1.14.1 `isPlanningComplete: true`; strict validation passed.
- **Coverage / rigor:** new / Focused.
- **Stage 1 mode:** external advisory, chosen by the owner ("route to external reviewer"). The packet came back by manual return in conversation; no Issue was created.

## Stage 1 result (external)

The external packet against `2d1f4b2` recommends correcting four findings before stability. Its full correction text (F1–F4) is reproduced in the Stage 2 table below, where each item records what is accepted. The packet's minimum-sufficiency result keeps the separate fact and the shared recovery formatter, and removes the extra recovery prose and the full-suite requirement.

## Stage 2 disposition

Local verification at `2d1f4b2`: `interfaces.mjs:71,147` refuses empty or whitespace values as `establishment-option-value-required`; `targets.mjs:64` requires a `.openspec.yaml` marker; `template.mjs:38` owns `factPresenters`; `generate-agent-action-catalog.mjs:129` generates the failure table from `command.failures`; `tests/confirm-frame-eval.test.mjs` does not run the CLI; `tests/agent-action-runtime.test.mjs` does.

| Item | Disposition | Correction class | Route |
| --- | --- | --- | --- |
| F1 — scope identity contract to the post-schema, pre-collector path; preserve earlier refusals; new targets use their exact proposed identity | Accepted | Restores accepted contracts; narrows the delta | Change Update |
| F2 — marker-based safe branch target; reuse cached `git.branch`; presenter in `template.mjs`; hint failure never replaces the original error | Accepted | Realization detail and truthful evidence | Change Update |
| F3 — recovery text limited to the conditional branch line, catalog instruction and resubmit sentence | Accepted | Restores the owner's confirmed recovery decision | Change Update |
| F4 — tests in `tests/agent-action-runtime.test.mjs` (`frame-cli-mode` only for missing parser cases); risk-scoped verification; regenerate the failure table from `command.failures` | Accepted | Proof and documentation ownership | Change Update |

None of the corrections changes the owner-confirmed outcome, scope or exclusions. F1 and F3 restore already-accepted or owner-confirmed meaning; F2 and F4 complete the realization and proof. The outcome and plan baselines are unchanged except that the extra recovery prose and the unexplained full-suite run are removed.

**Stability:** not stable. Apply F1–F4 through Change Update, using the packet's correction text, then re-enter Plan Review Preflight with bounded coverage.

## Acceptance preview

Automated Evidence 1–3 remain the acceptance labels; after correction, Evidence 2 moves to `tests/agent-action-runtime.test.mjs` and Evidence 3 becomes risk-scoped. Completion may claim deterministic recovery support, not demonstrated real-agent recovery. The optional live check stays outside the plan.
