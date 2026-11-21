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

## Change Review round 1

- **Provenance:** automatic return from Change Execute to planner session `4489f110`; delivery `690ae05a1`, plan baseline `8bff36aa4`, base `main@e9df4c4`.
- **Coverage / Stage 1:** `new`; isolated read-only reviewer `ae473aed` (pi-reviewer, `claude-bridge/claude-opus-5-5`, low); result validated and usable.
- **Presiding checks:** strict validation passed; `tests/pi-extension-recovery.test.mjs` and `tests/agent-action-runtime-bash-interruption.test.mjs` 10/10 pass; `tests/governance-fact-catalog.test.mjs` fails 1 test on both `690ae05a1` and a detached `8bff36aa4` checkout, so that drift was already there and this change didn't cause it. Diff read in full against design Decisions 1–4.
- **Review Finding 1** (`timeoutSource in sources` accepts inherited keys): accepted as a real but unreachable defect. The only producer, `timeoutSourceOf`, returns only `call`, `injected` or `unknown`. Disposition: nonblocking, not corrected in this change.
- **Review Finding 2** (Decision 3 wording broader than spec): no defect. The spec governs and the code matches it. No action.
- **Review Finding 3** (catalog drift in the full suite): confirmed pre-existing and unrelated. Nonblocking for this change; recommended to the owner as a separate improvement capture.
- **Outcome:** both confirmed outcomes are delivered. The descriptions drop the false claim and advise an explicit timeout. The timeout report names the limit and source, and the live check (`evidence/live-timeout-check.md`) shows `injected` at 120 s and `call` at 3 s under claude-bridge.
- **Automated Evidence:** tasks 1.2, 2.3 pass; task 3.1 pass except the pre-existing catalog-drift test. **Live observation (3.2):** passed, from recorded excerpts; the raw JSON in `/tmp/btd-live/` was not re-inspected.
- **Result:** stable; ready for Human Acceptance.

## Human Acceptance

- **Result:** passed. The owner accepted the delivery at `5e0cc40` and approved Change Complete ("Appprve and complete"). The minor review findings stay unfixed, as presented.

## Change Complete attempt 1: pre-archive gate stopped

- **A:** `848072d00`. **T:** `origin/main` `bd9ba52b47fe6d9a144a4a4a5ec2b0aec405deba`, an ancestor of A (T has not moved since the branch point). Origin item: standalone, so the roadmap Status edit is a no-op. No large tests were added.
- **Practice archive with `--run-integration-check`:** `integration-check-failed`; the integration check returned `fail` on tree `d99afa4e838eac1edcad751056d433514bf252b0` against T's declaration (run took 272 s). The suite lane was 238.6 s of its 120 s budget. Saved JSON: `/tmp/btd-complete/rehearsal.json`. Full suite log: `/tmp/osgk-test-logs/2026-11-21T05-58-12-483Z-3926936`.
- **Cause:** `tests/governance-fact-catalog.test.mjs` "generated catalog is stable and check mode detects drift" fails; `generate-agent-action-catalog.mjs --check` reports `.openspec-kit/docs/generated/governance-actions.html drift`. Regenerating on A changes only four `sourceIdentity` hash lines in that file. The cause is this change's edit to `.openspec-kit/pi/package/extensions/index.ts`, which feeds the source identity.
- **Correction to the earlier record:** the 3.1 and Review round 1 entries called this drift pre-existing and unrelated. A clean checkout of T passes `--check` (exit 0), while A fails it, so the drift comes from this change. The claim was wrong.
- **Disposition:** a delivery defect. It routes to Change Execute (regenerate the catalog with `node .openspec-kit/bin/generate-agent-action-catalog.mjs`), then a fresh Change Review, then Complete again. Nothing was archived, synced, linked or integrated, and no roadmap file was prepared. No waiver was requested or recorded.

## Change Complete attempt 1 correction (Execute)

- **Defect:** the generated catalog `.openspec-kit/docs/generated/governance-actions.html` was stale because this change edits `.openspec-kit/pi/package/extensions/index.ts`, which feeds its `sourceIdentity` hashes. This corrects the "pre-existing" claim in 3.1 and Change Review round 1. A clean `origin/main` (`bd9ba52b4`) passes `--check`.
- **Correction:** ran `node .openspec-kit/bin/generate-agent-action-catalog.mjs`. Only four `sourceIdentity` hash lines changed (4 insertions, 4 deletions).
- **Failing part rerun:** `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` → exit 0. `node --test tests/governance-fact-catalog.test.mjs` → 4 pass, 0 fail.
- **Not run:** the full declared check; Change Complete reruns it. Earlier Change Review and acceptance predate this regeneration, so a fresh Change Review follows.

## Change Review round 2

- **Provenance:** automatic return from Change Execute after Change Complete attempt 1 (owner approved the return: "Okay, approve"); correction `c963dc701`, prior accepted delivery `848072d00`.
- **Coverage:** `bounded`; Stage 1 context-integrated.
- **Checks:** the diff `848072d00..c963dc701` changes only four `sourceIdentity` lines in `.openspec-kit/docs/generated/governance-actions.html` and adds an `evidence.md` section; `generate-agent-action-catalog.mjs --check` exits 0; catalog, recovery and bash-interruption tests 14/14 pass; strict validation passed.
- **Correction to round 1:** round 1 wrongly called the catalog drift pre-existing and unrelated. It came from this change's edit to `index.ts` and is now fixed.
- **Acceptance:** the delivered behaviour is unchanged, so the earlier Human Acceptance (passed) still stands; completion approval ("Appprve and complete") carries forward.
- **Result:** stable.

## Change Complete attempt 2: pre-archive gate

- **A:** `98781b8be`. **T:** `origin/main` `bd9ba52b47fe6d9a144a4a4a5ec2b0aec405deba`, an ancestor of A. Standalone change, so the roadmap Status edit is a no-op. The change added no test files, so no large-test disposal.
- **Practice archive** (`--run-integration-check`): `passed`. Saved JSON: `/tmp/btd-complete2/rehearsal.json`.
- **integrationCheck:** `pass` on tree `103fd901ca1898e03d3eee902406228beac9d65a` against T's declaration (digest `a614c0718dc1a9539a2f1354d29acee2df6e685264e743c8f2eb9022b1dfb74a`, `node scripts/pre-integration-check.mjs`, exit 0, 189.7 s). This clears the attempt 1 failure (catalog drift), fixed by `c963dc701`.
- **Workspace:** the Paseo workspace and worktree are retained.

## Change Complete attempt 2: archive result

- **Archive:** `openspec-native archive --json --yes` ran once and succeeded with no warnings. Archived as `openspec/changes/archive/2026-11-21-bash-timeout-diagnostics`. Spec sync: `agent-action-runtime` +1 added, 1 modified, 0 removed, 0 renamed.
- **Divergence check:** `--compare-synced /tmp/btd-complete2/rehearsal.json` → `passed`, no divergent paths. The active change has no working copy.
- **Links:** the only internal link (`evidence/live-timeout-check.md`) is relative within the change and resolves from the archive. No incoming links to the active path.
- **Roadmap:** standalone change, no roadmap write and no strategic follow-up.
- **Pre-integration check:** see attempt 2 pre-archive gate (tree `103fd901ca1898e03d3eee902406228beac9d65a`, pass). The integration step may report `reused` when the tree differs only in this archived evidence.

## Change Complete attempt 2: pre-integration check at integration

- **X (checked in rehearsal):** `103fd901ca1898e03d3eee902406228beac9d65a` (pass). **T:** `bd9ba52b47fe6d9a144a4a4a5ec2b0aec405deba`.
- **I (integrated tree, before this note):** `7679aa9f46a24b4b4d19a2e667a37e3b9569e92f`, run through a throwaway two-parent commit.
- **Result:** `pre-integration check: reused from 103fd901ca1898e03d3eee902406228beac9d65a`. Reason `only-evidence-differs`. This is reuse, not a fresh pass.
