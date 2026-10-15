# Delivery evidence

## Task 1.1 — unchanged-code reproduction

Command: `node --test --test-name-pattern="in-turn source change reproduction" tests/pi-extension.test.mjs` — passed (1 test).
The disposable native-session fixture delivered source A, changed to B, ran a validated READ-ONLY establishment, and requested context again. Unchanged production code recorded two `osgk-context-binding-changed` failures. Both complete outgoing failure messages used the generic projection-unavailable text and advised `./osgk governance.confirm-frame`, reproducing the retry loop. The following context request produced no additional entry after manual recovery; the repeated failure before recovery still establishes the defect. No model or remote effect was exercised.

## Task 2.1 — optional reset contracts

Command: `node --test --test-name-pattern='exposed structural schemas match current native records and reject malformed nested shapes|roadmap-isolated-workspace placement passes the strict confirmation result schema' tests/agent-action-runtime.test.mjs` — passed (2 tests).
Both public schemas accept the optional nullable `sourceChangeReset` object with required string `from` and `to` members while leaving the field itself optional. The source-worktree dependency was installed from the existing npm cache with scripts, auditing, funding prompts, network fallback, and lockfile generation disabled.

## Automated Evidence 1 — Tasks 2.2–2.4: reset projection and reporting

Command: `node --test --test-name-pattern='source-change reset is projected, reported once and cleared by a later determination' tests/agent-action-runtime.test.mjs` — passed (1 test).
The native fixture established source A, changed a governed procedure to source B, and observed the unchanged `establish-frame` route. The recorded result retained full `{from, to}` identities while the summary displayed eight-character identities immediately after `not established` and stated that the change grants no permission. A no-change result omitted the field and reason, and a later determination under B cleared both.

## Automated Evidence 2 — Tasks 3.1–3.3

`node --test --test-name-pattern='in-turn source change' tests/pi-extension.test.mjs` passed. Both ordinary and steering fixtures delivered source A, changed to B, validated a same-turn manual establishment, and inspected complete first and repeated outgoing stop messages. Each stopped turn recorded exactly one `osgk-context-source-changed`, no generic binding failure and no confirmation retry advice. Both next-occurrence paths delivered fresh instructions after source C arrived; the ordinary fixture changed source after preparation, proving stale-preparation replacement. Disposable fixtures use native SessionManager without model or remote effects.

The existing manual-recovery regression now expects the distinct source-change diagnostic for source drift after retirement. Its exact-result and retained-source checks still pass. Focused runtime checks for that regression, reset reporting and structural schemas passed (3 tests). The first broad run exposed only the obsolete diagnostic expectation at that point; required final suites are recorded below.

Implementation reconciliation: the smallest complete design adds one turn-local stop binding, clears it only after ordered native occurrence correlation, and retains session/worktree checks. It reuses existing preparation and delivery machinery. No persistent coordination or in-turn source rebind was added.

## Task 4.1 — operator walkthrough and writing reconciliation

Starting at the canonical guide's source-failure section, walked through: a between-message A→B reset and re-establishment from existing authority; an in-turn stop; repeated requests after manual establishment; ordinary and steering next-occurrence recovery; source C after ordinary preparation; and editing extension code without a reload. The guide agrees with D1–D3, the native fixtures and the no-permission boundary. The family README and runtime overview retain accurate delegation, so no authored changes were needed there.

Local link targets in the operator guide resolve. `node --test tests/documentation-target-review.test.mjs` passed (2 tests). These checks support link/structure integrity, not procedural or writing quality.

Same-context rewrite covered the new source-failure paragraphs for operators/contract consumers and this delivery evidence for reviewers. The guide was rewritten to put stop/recovery timing before contract details and to distinguish a recorded code from delivered prose; the reload paragraph was shortened to the required action. Evidence retains exact commands, results, limits and provenance after comparison with a shorter candidate. No unresolved meaning remains. The failure-message wording required by D3 was retained for precise recovery instructions.

## Task 4.2 — generated views

`node .openspec-kit/bin/generate-agent-action-catalog.mjs` and its `--check` passed. The requested `command.review.md` regenerated byte-identically because routes and command metadata did not change. The same generator refreshed only source-identity values in `docs/generated/governance-actions.html`; that necessary generated companion is included in delivery. No generator source or unrelated projection changed.

## Automated Evidence 3 — Task 5.1: final validation

- `node --test tests/agent-action-runtime.test.mjs tests/pi-extension.test.mjs`: 116 passed, 0 failed, 0 skipped. The initial broad run exposed two obsolete source-drift expectations (manual recovery and native compaction); both now expect the distinct diagnostic while all unrelated variants retain their original assertions.
- After adding explicit current-source identity and null-state assertions to the recovery fixture, `node --test tests/pi-extension.test.mjs`: 12 passed, 0 failed, 0 skipped. The runtime suite's source basis was unchanged.
- `openspec validate report-governance-reset-on-kit-source-change --strict`: passed on exact CLI 1.14.1.
- Catalog generation `--check`, operator-guide local link inspection, documentation checks (2 tests), and `git diff --check`: passed.

Automated Evidence 1–3 are supported within the tested synthetic native-session conditions. This establishes delivered text, classification, state projection and recovery ordering; it does not establish live model behavior, hot reload, provider acceptance or new host compatibility. Human Acceptance 1 and independent Change Review remain pending.

## Execute checkpoint and delivery packet

Run: owner-authorized execution resumed in the canonical change worktree; session label: current Codex continuation. Immutable strategy/plan origin: `8cff3d592628df43964ce99004a846efcca676b9`; stable reviewed-plan and execution base: `4182045ac14bea42698c7400a29caf3b2441223d`. All tasks are delivered with no plan-meaning, roadmap or dependency changes. Required source binding remains; obsolete generic source-change expectations are superseded, other safeguard claims are retained through the full suite.

Checkpoint selection: no working commit exists for this execution run. Create one local `execute: report governance resets on kit source changes` commit containing only the three runtime/extension files, two schemas, two suites, canonical operator guide, generated HTML companion, tasks and evidence. The expected tree is that exact inspected path set; predecessor is the reviewed-plan base above. No remote, acceptance, archive or integration effect is included. This provisional delivery checkpoint passes its exact tree and complete task/evidence scope automatically to Change Review Preflight; Execute does not select a reviewer.

Writing reconciliation also covered the final result and handoff: shortened the account to delivered behavior, proof and the remaining review/acceptance gate, preserving exact checks, limitations, paths and commit metadata.
