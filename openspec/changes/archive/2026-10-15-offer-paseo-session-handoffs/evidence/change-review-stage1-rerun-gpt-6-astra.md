# Isolated Change Review Stage 1 rerun (Stage 1 contract)

Session 8bee62b6-5d3e-41bd-b464-393db20a7574, paseo-session: contained (pi-reviewer), reviewed 327fdd332c3d15a407dad4517f7630a3b81fe6eb.

## Review Finding 1 — Post-check errors bypass the structured external fallback

- **Source:** Additional Stage 1 inspection; prior F6 remediation claim.
- **Target:** Change Review at `327fdd332c3d15a407dad4517f7630a3b81fe6eb`.
- **Surface/evidence:** `.openspec-kit/lib/session-handoff/review.mjs`, `finish()`. Its snapshot call can reject, but callers return `finish(...)` without awaiting it inside the surrounding `try`. Consequently, snapshot failures escape `startReview()`. The CLI catches them generically, losing session identity, cleanup facts, `externalReviewer`, and publication-warning metadata. Library callers receive a rejected promise rather than the promised fallback.
- **Impact:** A failed safety check does not produce the required actionable review failure record. An unreadable file, disappearing directory, or unsupported repository entry can trigger this.
- **Suggested remedy:** Handle snapshot failure inside finalization, preserving session/cleanup information and the complete external fallback. Add a test where the second snapshot throws.
- **Confidence:** High from control-flow inspection; not executed.
- **Permission:** Advisory only; preserves refusal on unproved repository integrity and existing publication boundaries. Grants no mutation or retry authority.

## Review Finding 2 — Ambiguous launch exits still skip the post-check

- **Source:** Additional Stage 1 inspection; prior F6 remediation claim.
- **Target:** Same delivered checkpoint.
- **Surface/evidence:** `review.mjs` returns directly from the `run`/JSON catch (`start-unproved-no-retry`) and missing-ID branch (`start-identity-unavailable`), despite already having captured `before`. Neither path compares repository state. `evidence.md` claims “every post-launch exit” runs the post-check.
- **Impact:** A timeout or malformed response can occur after Paseo actually launched a session. Repository changes during that attempted launch are neither checked nor reported; the completion claim overstates coverage.
- **Suggested remedy:** Post-check after every attempted launch, including ambiguous starts. Explicitly report unknown session identity and unresolved cleanup without guessing an ID or retrying launch. Test timeout/malformed-start responses combined with mutation.
- **Confidence:** High; whether a particular ambiguous launch actually started remains inherently uncertain.
- **Permission:** Advisory only; preserves the no-retry boundary and supplies no authority to terminate unidentified sessions.

## Review Finding 3 — External fallback drops the injected Stage 1 contract

- **Source:** Additional Stage 1 inspection against owner correction S1/task 4.4.
- **Target:** Same delivered checkpoint.
- **Surface/evidence:** In `review.mjs`, the result closure always supplies the original caller `packet` to `handoffResult`. The full contract is added only to the temporary local-send file. Thus a local failure returns `manualHandoff` containing supplemental text alone. `tests/session-handoff.test.mjs` explicitly asserts that unchanged raw packet on failures.
- **Impact:** Copying the advertised external-reviewer fallback can recreate the exact contract omission this correction was intended to prevent. The standard requires the complete contract for both local and external packets.
- **Suggested remedy:** Preserve the fully composed review packet for external fallback, or explicitly distinguish incomplete supplemental input from a ready external handoff and require contract assembly before use. Cover profile failures, external choice, and post-launch failures; unavailable contract must remain an explicit unresolved prerequisite.
- **Confidence:** High for helper output; a presiding agent could manually repair it, but that repair is not represented by the returned packet.
- **Permission:** Advisory only; preserves the owner's complete-contract requirement. No external dispatch or publication permission is supplied.

## Review Finding 4 — Installed profile instructions omit the only accepted bridge path

- **Source:** Additional Stage 1 documentation inspection.
- **Target:** Same delivered checkpoint.
- **Surface/evidence:** `isolated-agent-profiles.md` tells operators to use the bridge’s “documented path,” but supplies only `<verified absolute Claude bridge entry>`. `checkReviewerProfile()` accepts exclusively `$HOME/.pi/agent/npm/node_modules/pi-claude-bridge/src/index.ts`.
- **Impact:** An operator following the canonical installation instructions can select a legitimate installed bridge location that the helper invariably refuses. The remediation’s actual compatibility restriction exists in code and change-local evidence, not the durable operating procedure.
- **Suggested remedy:** Document the exact accepted location and the external fallback for other layouts in the canonical profile instructions, without adding installation or upgrade authority.
- **Confidence:** High from direct documentation/code comparison.
- **Permission:** Advisory only; preserves owner approval for settings changes and the prohibition on implicit bridge installation.

## Limitations

- Inspection was read-only. No tests, commands, launches, host checks, or mutations were performed.
- Coverage was incomplete across the full changed-file inventory: concentrated on handoff implementations, tests, governing review/profile/workspace guidance, proposal/design/tasks, governed-review delta, and execution records. Extension retirement, all remaining specification deltas, skill consumers, and bulky host evidence were not independently exhaustively verified.
- The supplied baseline/tip relationship and recorded regression results were not independently established.
- H3 timeout and H5 large-send live behavior remain unverified; recorded stub coverage is not live proof. Windows evidence, including the stdout-derived RDP record, was not independently reproduced.
- Repository snapshots cannot establish absence of pushes or external writes. Human Acceptance remains unestablished.
