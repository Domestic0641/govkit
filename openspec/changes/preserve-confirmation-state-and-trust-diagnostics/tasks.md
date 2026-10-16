## 1. Reproduce

- [ ] 1.1 In `tests/pi-extension.test.mjs`, add native-fixture tests per proposal Automated Evidence 1: (a) valid establish → refused establish (archived target) → next owner message; (b) refused establish → valid establish → next owner message. Run against unchanged code and record in `evidence.md` the observed failure entries and the exact check that throws `osgk-context-binding-changed` (design D2 candidates). If neither reproduces, stop and return to planning. Verify: output recorded.

## 2. Preserve state after a served refusal

- [ ] 2.1 In `.openspec-kit/pi/package/extensions/index.ts`, implement design D1: classify a served, verified, recorded no-determination result as a refusal; skip `markProjectionFailure`, keep `currentDelivery`/`retainedBinding`, and use a distinct `servedRefusal` flag so the outer catch does not mark failure. Apply the same rule to the `invocation === null` path only when validation succeeded. Leave all other marking paths unchanged. Verify: test 1.1(a) passes.
- [ ] 2.2 Fix the binding-changed cause recorded in 1.1 per design D2, ensuring a recorded determination clears `historyUncertain` and `forceFresh` on every path. If the fix would change confirmation behaviour beyond these bugs, stop and return to planning. Verify: test 1.1(b) passes.
- [ ] 2.3 Add controls: interrupted, mismatched, unverified and append-uncertain attempts still record `osgk.cgf-failed` and disable reuse; rejected argv behaviour unchanged. Verify: focused `pi-extension` tests pass.

## 3. Name the cause of missing correlation

- [ ] 3.1 Create `.openspec-kit/lib/pi-trust.mjs` per design D3 with injectable `env`, `readFile`, `realpath`; read-only. Add `tests/pi-trust.test.mjs` for exact, parent, closest-wins, `false`, no entry, missing/malformed file and canonical paths. Verify: tests pass.
- [ ] 3.2 In `.openspec-kit/lib/agent-action-runtime/session.mjs` `nativeContext`, implement design D4's four messages using `piTrustCoverage(root, {env})`. Add `tests/agent-action-runtime.test.mjs` cases for each. Verify: tests pass and the no-Pi message is byte-identical to today's.
- [ ] 3.3 Confirm `pi-trust.mjs` is inside the distributable payload per `.openspec-kit/distribution.txt` (update it only if `lib/` is enumerated file-by-file). Verify: `tests/distribution-boundary.test.mjs` passes.

## 4. Report trust at handoff and creation

- [ ] 4.1 In `.openspec-kit/bin/paseo-workspace.mjs`, add `piTrust` to the `--verify-session` result and to the `--apply` result once the worktree path is known, per design D5, without changing `status`. Add `tests/governed-workspace.test.mjs` cases for trusted, undecided and unknown, asserting the trust file is never written. Verify: tests pass.
- [ ] 4.2 In `.openspec-kit/standards/harness-workspaces.md#paseo-workspace-provisioning`, add the D5 instruction: when `piTrust.status` is not `trusted`, ask the owner once to trust the parent workspace folder with Pi's `/trust`; never write `trust.json`. Verify: links/structure check.

## 5. Documentation and verification

- [ ] 5.1 Update `.openspec-kit/docs/governance-confirmation.md`: refusals keep state; the correlation diagnostics and fixes. Update `docs/testing.md` only if it lists suites by purpose. Regenerate any affected command view with `.openspec-kit/bin/generate-agent-action-catalog.mjs` and pass `--check`. Verify: walkthrough against D1–D5 recorded in `evidence.md`.
- [ ] 5.2 Run full `tests/pi-extension.test.mjs`, `tests/agent-action-runtime.test.mjs`, `tests/governed-workspace.test.mjs`, `tests/pi-trust.test.mjs`, `tests/distribution-boundary.test.mjs`, `openspec validate preserve-confirmation-state-and-trust-diagnostics --strict`, local links and `git diff --check`. Record results per Automated Evidence 1–4 in `evidence.md`; leave Human Acceptance 1 pending. Verify: all pass.
