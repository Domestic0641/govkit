# Evidence: bash-timeout-diagnostics

Preflight: `node .openspec-kit/bin/openspec-preflight.mjs --change bash-timeout-diagnostics` passed, placed-here, clean at `8bff36a`.

Environment readiness: `npm ci --ignore-scripts` in this worktree (gitignored `node_modules`, locked `@earendil-works/pi-coding-agent@0.84.4`); needed because the worktree had no installed dependencies.

## 1.1 / 1.2 Description (Automated Evidence)

- Claim: the bash tool and `timeout` descriptions no longer say "no default timeout", say a provider may apply a default, and advise an explicit timeout; "Run calls one at a time" kept.
- Change: `.openspec-kit/pi/package/extensions/index.ts` (parameter and tool description).
- Test: new `bash tool schema does not claim there is no default timeout` in `tests/agent-action-runtime-bash-interruption.test.mjs`.
- Command: `node --test tests/agent-action-runtime-bash-interruption.test.mjs` → 3 pass, 0 fail.
- Limitation: tests wording only; model obedience is not checked (per design).

## 2.1 Source lookup

- Added `timeoutSourceOf(ctx, toolCallId)` in `index.ts`: exactly one stored assistant `toolCall` with the id on the branch; numeric `timeout` → `call`, none → `injected`; zero/several matches or a throw → `unknown`. Run only when `nativeInterruption` is `timeout`; the `nativeInterruption` expression is unchanged. Proof is with 2.3.

## 2.2 Report fields and fix prefix

- `confirmationFailureDetails` adds `timeoutSeconds` and `timeoutSource` to the diagnostic and prefixes the fix with `The Bash time limit was N seconds (<set by the call | applied by the provider or another extension | source unknown>). ` only for `osgk-native-timeout` with `nativeInterruption: timeout` and a finite limit. The remainder of the fix is the unchanged static text, which stays the fallback. Proof is with 2.3.

## 2.3 Timeout source tests (Automated Evidence)

- Claim: the timeout report gives the limit and source for call-set, injected and unknown cases; the rest of the fix and the abort case are unchanged.
- Tests: `tests/pi-extension-recovery.test.mjs` (fix is the static text prefixed by one sentence; bogus source → unknown; abort carries no limit; existing "Do not rerun", `review-poll` and `never rerun start` assertions kept) and, in `tests/agent-action-runtime-bash-interruption.test.mjs`, `native bash timeout report names its limit and source` (real `SessionManager`, real native timeout of 0.05 s: stored call with timeout → `call`; stored call without → `injected`; no stored call → `unknown`) and `native bash abort report carries no timeout limit`.
- Command: `node --test tests/pi-extension-recovery.test.mjs tests/agent-action-runtime-bash-interruption.test.mjs` → 10 pass, 0 fail.
- Limitation: stored messages are appended by the fixture; the real Pi ordering is checked by task 3.2.

## 3.1 Full suite and strict validation

- `openspec validate bash-timeout-diagnostics --strict` → valid.
- `./osgk-test` (default lane) → 31 pass, 0 fail (4.7 s).
- `./osgk-test --integration` → 548 tests, 545 pass, **1 fail**, exit 1. Lane 173 s against a 120 s budget (over budget; under the 240 s timeout). Full log: `/tmp/osgk-test-logs/2026-11-21T05-39-32-557Z-3598513`.
- The one failure is `tests/governance-fact-catalog.test.mjs` "generated catalog is stable and check mode detects drift": `generate-agent-action-catalog.mjs --check` reports `.openspec-kit/docs/generated/governance-actions.html drift`.
- **Pre-existing, not caused by this change:** the same `--check` reports the same drift on an unmodified detached checkout of base `8bff36a`. This change touches none of the generator's inputs or outputs. It is not fixed here because it is outside the approved plan; it should be reported to the owner or recorded as an improvement.
- Every test touching this change passes (`pi-extension-recovery`, `agent-action-runtime-bash*`).

## 3.2 Live check (Human/live observation)

- Real Pi 1.5.2 + `pi-claude-bridge@0.12.0` + `claude-bridge/claude-sonnet-5-5` on this Linux host, no Windows host. Excerpts and conditions: [evidence/live-timeout-check.md](evidence/live-timeout-check.md).
- No-timeout call, `sleep 130`: report says 120 seconds, "applied by the provider or another extension" (`timeoutSource: injected`). The design's one material uncertainty (stored message present before `execute`) held: the source was not "unknown".
- `timeout: 3`, `sleep 10`: report says 3 seconds, "set by the call" (`timeoutSource: call`).
- Limitation: two runs with one model; model obedience to the new descriptions is not tested (per design). Pi emitted warnings about unavailable `openai-codex` models from project settings; unrelated.

## Rewrite reconciliation

- Materially new writing: the two tool descriptions and the timeout fix sentence in `index.ts` (agent-facing text; wording fixed by design Decisions 1 and 3, so no meaning change) and this evidence record. Each was reread against the design wording after the final edit; no meaning change and nothing to return to Update.
- Pre-existing, unrelated full-suite failure (`generated catalog`, `governance-actions.html` drift at base) is reported in 3.1 for the planner; no improvement packet was written because that is outside this plan.
