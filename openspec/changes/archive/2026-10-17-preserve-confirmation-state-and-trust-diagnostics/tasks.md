## 1. Reproduce

- [x] 1.1 In `tests/pi-extension.test.mjs`, add native-fixture tests per proposal Automated Evidence 1: (a) valid establish → refused establish (archived target) → next owner message; (b) refused establish → valid establish → next owner message. Run against unchanged code and record in `evidence.md` the observed failure entries and the exact check that throws `osgk-context-binding-changed` (design D2 candidates). If neither reproduces, stop and return to planning. Verify: output recorded.

## 2. Preserve state after a served refusal

- [x] 2.1 Per design D1, export `TARGET_REFUSALS` (the five named codes) from `.openspec-kit/lib/agent-action-runtime/interfaces.mjs`. In `.openspec-kit/pi/package/extensions/index.ts`, for a correlated `error` invocation whose code is in that set: append no `osgk.action` entry, skip `markProjectionFailure`, keep `currentDelivery`/`retainedBinding`, and rethrow with a `targetRefusal` flag the outer catch honours. Leave the `invocation === null` path and all other marking paths unchanged. Verify: test 1.1(a) passes.
- [x] 2.2 Fix the binding-changed cause recorded in 1.1 per design D2, ensuring a recorded determination clears `historyUncertain` and `forceFresh` on every path. If the fix would change confirmation behaviour beyond these bugs, stop and return to planning. Verify: test 1.1(b) passes.
- [x] 2.3 Add controls in `tests/pi-extension.test.mjs`: a non-refusal failure code (`current-facts-changed`), interrupted, mismatched, unverified and append-uncertain attempts still disable reuse; a valid determination on the `invocation === null` (too large) path still disables reuse; rejected argv behaviour unchanged. Verify: focused `pi-extension` tests pass.

## 3. Name the cause of missing correlation

- [x] 3.1 Create `.openspec-kit/lib/pi-trust.mjs` per design D3 with injectable `env`, `readFile`, `realpath`; read-only. Add `tests/pi-trust.test.mjs` for: exact, parent, closest-wins, `false`, `null` skipped, no entry, missing trust file (= no saved decision), `defaultProjectTrust: "always"`, malformed trust or settings file (= unknown), `PI_CODING_AGENT_DIR`, canonical paths and `suggestedFolder`. Verify: tests pass.
- [x] 3.2 In `.openspec-kit/lib/agent-action-runtime/session.mjs` `nativeContext`, implement design D4's messages using `piTrustCoverage(root, {env})`. Add `tests/agent-action-runtime.test.mjs` cases for each status. Confirm the reason reaches confirm-frame's `History recorded: false` line and the Change Execute admission path; if not, carry it there. Verify: tests pass and the no-Pi message is byte-identical to today's.
- [x] 3.3 Confirm `pi-trust.mjs` is inside the distributable payload per `.openspec-kit/distribution.txt` (update it only if `lib/` is enumerated file-by-file). Verify: `tests/distribution-boundary.test.mjs` passes.

## 4. Report trust at handoff and creation

- [x] 4.1 In `.openspec-kit/bin/paseo-workspace.mjs`, add `piTrust` to the `--verify-session` result and to the `--apply` result once the worktree path is known, per design D5, without changing `status`. Add `tests/governed-workspace.test.mjs` cases for `trusted`, `no-saved-decision` and `unknown`, asserting the trust and settings files are never written. Verify: tests pass.
- [x] 4.2 In `.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning`, add design D5's bullet list verbatim in meaning: once-per-provisioning notice naming `suggestedFolder`, choice made in the destination session via "Trust parent folder", `declined` and `unknown` reported without re-asking, handoff not blocked, never write `trust.json`. Verify: links/structure check and a followability walkthrough (from `--apply` output to the destination's Pi trust prompt) recorded in `evidence.md`.

## 5. Documentation and verification

- [x] 5.1 Update `.openspec-kit/docs/governance-confirmation.md`: refusals keep state; the correlation diagnostics and fixes. Update `docs/testing.md` only if it lists suites by purpose. Regenerate any affected command view with `.openspec-kit/bin/generate-agent-action-catalog.mjs` and pass `--check`. Verify: walkthrough against D1–D5 recorded in `evidence.md`.
- [x] 5.2 Run full `tests/pi-extension.test.mjs`, `tests/agent-action-runtime.test.mjs`, `tests/governed-workspace.test.mjs`, `tests/pi-trust.test.mjs`, `tests/distribution-boundary.test.mjs`, `openspec validate preserve-confirmation-state-and-trust-diagnostics --strict`, local links and `git diff --check`. Record results per Automated Evidence 1–4 in `evidence.md`; leave Human Acceptance 1 pending. Verify: all pass.
