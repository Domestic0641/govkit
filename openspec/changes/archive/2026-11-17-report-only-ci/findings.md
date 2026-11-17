# Change Review findings: report-only-ci

## Round 1 (automatic from Change Execute)

- **Delivery:** `change/report-only-ci@a27c74cd0`, compared with the plan-reviewed baseline `48e6200a1`. Provenance: automatic.
- **Coverage / Stage 1:** `new`. Isolated read-only Stage 1 ran in Paseo session `67dcbb39`, provider pi-reviewer, model claude-bridge/claude-opus-5-5, reasoning low. Requested and observed settings match, and the post-check completed. The result is usable.

### F1 — hosted CI never checks the limits ratchet (accepted; implementation correction)

- **Planner check:** `resolveBaseLimits` (`scripts/test-rules.mjs:163`) needs `refs/remotes/origin/HEAD`, which `actions/checkout` does not create. On a push to `main`, the base would also be `HEAD` itself. So the ratchet is never checked on hosted runs, on any ref.
- `./osgk-test` treats an unresolved base as a warning (`failOnUnresolvedBase: false`), so runs still pass. The ratchet is still checked locally and by the pre-integration check.
- **Disposition:** a documentation limitation within task 2.1/3.4. Fixing the ratchet in CI is out of scope; that belongs to Item 5b if it wants it.
- **Correction:** in the `docs/testing.md` CI section, add one sentence: hosted runs print `ratchet-base-unresolved` and do not check the limits ratchet (no `origin/HEAD`, and on `main` the base is the commit itself); local runs and the pre-integration check still enforce it. Add a matching note to `evidence/ci-run.md`.
- **Route:** new Change Execute session, bounded.

### F2 — what `--approve` authorises (accepted as an evidence note; no correction)

- **Planner check:** `.openspec-kit/docs/openspec-integration.md:261` says `./osgk runtime prepare --approve` prepares the kit's pinned shared OpenSpec runtime. "The flag records an explicit operation; it does not obtain owner approval itself."
- On the runner it downloads the pinned `@fission-ai/openspec@1.14.1` package into the runner's cache. It uses no secrets, needs no write permission, and does not touch the host lock.
- This is the same effect as the owner-approved "install OpenSpec 1.14.1" step, applied to the place the kit actually reads the runtime from. The fix stays within the plan.

### F3 — evidence traceability (accepted; recorded here)

- **Temporary trigger:** added in commit `02c0c3e14` (it extended the existing `main` branch list, as approved in plan-review round 3), fixed in `85532650c` (fix cycle 1), and removed in `4db31865e`. The final file has only the `main` push and `workflow_dispatch` triggers (checked).
- **Local fast-tier output:** not reproduced separately. It is non-blocking: the recorded pre-integration pass (tree `df9e4239`) covers the suite, and the fast-tier run is re-observed by the correction executor's local run.

### Outcome against the plan

- **E1:** the workflow file is as planned, plus the recorded fix cycle 1.
- **E2:** a hosted run passed. The runner had 2 vCPUs. The change lane took 204.4 s against its 120 s budget, under the 240 s timeout. This is reported, not failed, and is the number Item 5b needs.
- **E3–E5:** recorded as passing.
- **Not run on GitHub:** the final file without the temporary trigger, which differs from the passing run only by that trigger. The first push to `main` after integration will exercise it.
- **Pending:** F1's docs correction. Acceptance waits for it.

## Round 2 (bounded, context-integrated)

- **Delivery:** `fc945f8b3` (parent `62d6a2959`). It changes only `docs/testing.md` (+4 lines), `evidence/ci-run.md` (+1 line) and `evidence.md` (correction entry, with a fresh pre-integration pass on tree `67eeb362e`).
- **F1:** resolved. The docs sentence states the limitation, gives both causes, and says local runs and the pre-integration check still enforce the ratchet. The evidence note matches.
- **F3:** a local fast-tier run was observed passing in 3.0 s against its 15 s budget.
- **Scope:** no workflow, limits, lifecycle or lock change. Strict validation passes.
- **Result:** stable; no findings. Change Review ran on delivery checkpoint `fc945f8b3` and passed.
- **Human Acceptance:** the plan defines no separate label. Completion still needs the owner's approval.
