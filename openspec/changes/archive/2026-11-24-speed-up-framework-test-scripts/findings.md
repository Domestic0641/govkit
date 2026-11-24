# Findings: speed-up-framework-test-scripts

## Change Review round 1

- **Preflight:** automatic delivery handoff at `35935336b` (19/19 tasks), baseline `764f804e8` (merge base with `main`). Coverage `new`; isolated Stage 1 through `session-handoff.mjs start --kind change --coverage new --round 1 --baseline 764f804e8`; observed `claude-bridge/claude-opus-5-5`, `low`, `pi-reviewer`, session `e6815dd6`; collected and validated.
- **Stage 1:** six findings (RF1–RF6) plus limitations (diff read by stat only; nothing run).
- **Checked in this session:** the only merge on the branch is `e9539a5b6` (task 1.1); `main` has since moved (`3908fa9a9`), which Change Complete merges and checks. `record.mjs` `run` returns `{status, stdout, stderr}` and restores nothing it does not own; `check-actions`' `recordInProc` restores the cwd in `finally`; the first write of each group stays a process.

| Finding | Disposition | Route |
|---|---|---|
| RF1. 7.1 ticked with no record | **Accepted.** No merge after 1.1; evidence must say so | Execute: add a 7.1 note to `evidence.md` |
| RF2. Acceptance table and goal still say 2 min | **Accepted.** Plan wording corrected under the owner's D8 decision | Done here (design.md) |
| RF3. `check-execute` restarts itself under `--jitless`, unplanned | **Accepted as an in-envelope implementation detail** (runtime flag only; no assertion changes; its "alone under 60 s" proof now relies on it) | Execute: say so plainly in `evidence.md` and in the README row for `check-execute` |
| RF4. `check-all` runs `actions`/`execute` with `--jitless`, not in D5 | **Accepted as a disclosed D5 deviation** (no assertion changes; JIT- or Wasm-only failures would not show there) | Execute: note the runtime difference in the README `check-all` row |
| RF5. D8 proof run on a quiet host | **Accepted as a limitation.** Single passing run satisfies 9.1; the 305→224 s comparison mixes load | Execute: state the limitation in `evidence.md` Task 9.1 |
| RF6. "Solo time" wording; in-process helper risk | **Wording accepted**; helper risk reviewed here, no defect found | Execute: correct the wording in `evidence.md` 2.2 |

No finding changes protected meaning. Corrections are records and README text only; no checker rerun is needed beyond `check-all framework`.

## Change Review round 2

- **Preflight:** correction return at `b1f3de7cb`; coverage `bounded`; context-integrated Stage 1.
- **Stage 1:** diff `6db7db677..b1f3de7cb` touches only `K/README.md` (the `check-execute` and `check-all` rows disclose `--jitless` and the self-restart) and `evidence.md` (2.2 wording; "Review round 1 corrections" for RF1, RF3–RF6). No code or assertion changed. Every round-1 disposition is met.
- **Stage 2:** no new item. **Delivery accepted**: the owner accepted the measured result and asked to complete ("Accept and complete", 2026-11-24). Proceed to Change Complete.
