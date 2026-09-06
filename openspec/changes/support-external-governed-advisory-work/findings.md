# Change Review Findings

## Review Finding 1: The handoff could not expose its governed checkpoint

- **Source:** Owner direction during Change Review after delivery commit
  `6cee46b`.
- **Finding:** The delivered procedure required an externally inspectable
  checkpoint but prohibited the presiding Codex agent from publishing it. The
  owner could receive a draft handoff that the external agent could not use.
- **Affected surfaces:** Shared Operations procedure, owner example, focused
  source check, governed-work requirement, evidence, and task ledger.
- **Disposition:** Accepted protected-plan correction. Support two routes: a
  default exact push approval after preparation, or an owner-preauthorized
  commit, push, verify, and handoff sequence.
- **Authority and route:** The owner confirmed the exact correction and
  preserved the external agent's read-only boundary. Change Update -> Plan
  Review -> Change Execute -> originating Change Review.
- **Limitations:** No push, implementation correction, acceptance, or
  completion is performed by this planning update.

## Review Finding 2: Chat-only delivery was unusable in the owner's interface

- **Source:** Owner observation using Paseo after the checkpoint became
  externally visible.
- **Finding:** Paseo did not allow the owner to copy one paragraph or the full
  response, so a chat-only outbound handoff could not be transferred reliably.
  A change-directory file would also fail to cover Improvement Capture and
  Roadmap Develop before they have a change directory.
- **Affected surfaces:** Shared Operations procedure, owner example, focused
  source check, governed-work requirement, evidence, and pending tasks.
- **Disposition:** Accepted protected-plan correction. Use one temporary
  project-root `EXTERNAL_AGENT_HANDOFF.md` across all five workflows, protect
  active overlap, preserve returned work in its existing owning location, and
  remove the temporary file through an authorized checkpoint.
- **Authority and route:** The owner confirmed the exact file-backed design.
  Change Update -> Plan Review -> Change Execute -> originating Change Review.

## Plan Review Findings 3-5: Publication, checkpoint, and abandonment rules are incomplete

- **Source:** Isolated Plan Review Stage 1 at `4546bc6`, requested
  `gpt-5.6-sol` with medium reasoning; actual runtime identity unavailable.
- **Findings:** The plan invokes push safeguards that Operations does not own,
  conflates target, transport, and cleanup checkpoints, and has no finite
  cancellation or failure route for the shared root path.
- **Disposition:** Accepted and blocking. Preserve the file-backed outcome but
  return the exact publication algorithm and checkpoint lifecycle through
  Change Update after owner confirmation.
- **Unaffected evidence:** The five-workflow boundary, canonical ownership,
  packet envelope, review composition, non-repetition, existing focused tests,
  strict validation, and additive delta applicability remain valid.

## Corrected delivery review

- **Entry and scope:** Automatic bounded return from Change Execute at
  `a5092b8`, covering only tasks 6.1-6.3 and their dependent proof.
- **Stage 1:** Context-integrated verification found no material defect. All 21
  tasks are complete. The shared Operations rule implements the stable
  publication, immutable-target/child-transport, verification, overlap,
  successful cleanup, and cleanup-only failure contracts. Getting Started
  remains a thin owner action and the focused test protects the stable source
  relationships without becoming a behavioral evaluator.
- **Stage 2:** No finding requires correction. Findings 1-5 are resolved in the
  delivered scope. The delivery is stable and ready for the planned Human
  Acceptance 1; acceptance is not inferred.
- **Checkpoint limitation:** Unrelated untracked `dist/` makes amendment of the
  execute working commit unsafe, so the record uses one linked consolidated
  `execute:` successor and leaves that dirt unchanged.

## Owner correction: External-first entry and transport simplification

- **Source:** Exact owner Direction after corrected delivery review.
- **Assessment:** Material protected-meaning correction within the same manual
  external-advisory outcome. It supersedes the file-backed prompt transport and
  resolves its complexity by removing the mechanism rather than extending its
  safeguards.
- **Confirmed meaning:** Support equal Codex-first and external-agent-first
  entry; allow new external-first improvement, roadmap, and change ideas
  without pre-existing artifacts; make Codex-first output wholly transferable;
  add small root discovery, packet procedure basis, and return self-check;
  admit observable packet compliance; preserve five workflows, target
  checkpoint identity, current/local gaps, owner-decision handling, and
  non-repetition.
- **Removed meaning:** Prompt file, transport commit, special prompt
  publication, target/transport topology, shared-path locking, cleanup and
  abandonment lifecycle, and their transport-only proof obligations.
- **Authority and route:** Owner explicitly directed Change Update -> Plan
  Review and prohibited implementation during Update.

## Plan Review Findings 6-8: Review composition, footer contract, and documentation plan

- **Source:** Isolated Plan Review Stage 1 of corrected checkpoint `9f57c06`.
- **Findings:** Additive deltas did not validly alter accepted human-review
  composition; the whole-response handoff contradicted the mandatory final
  footer; and Documentation Plan entries were incomplete and omitted the
  Governance dependency.
- **Disposition:** Accepted in Stage 2 and returned through a bounded Change
  Update. Use complete modified requirements for affected accepted behavior,
  add only the presentation exception needed for the whole-response handoff,
  and complete the existing documentation-plan fields.
- **Unaffected meaning:** Both entry routes, exactly five workflows, manual
  packet reuse, target-checkpoint identity, observable admission, local gap
  checks, external owner decisions, and removal of prompt-transport machinery.

## Review Finding 9: Final delivery evidence understated the modified-requirement count

- **Source:** External owner-operated Change Review Stage 1 at delivery
  `9729e74640205fb6f3593cd2d7a0b29d7c29f926`.
- **Finding:** The final two-route delivery evidence said three `MODIFIED`
  requirements were compared, but structured Show and the delta files contain
  five: governed work, governed review, roadmap development, Plan Review, and
  Change Review.
- **Assessment:** Material record inaccuracy, confined to `evidence.md`. No
  delta changed between stable plan `ea86c91` and delivery, and the earlier
  five-requirement comparison remains applicable.
- **Disposition:** Accepted and corrected by Change Review Stage 2. Preserve
  the earlier comparison and replace only the incorrect count. No plan,
  implementation, roadmap, acceptance, or broader proof correction is needed.
- **Limitations:** The external reviewer inspected repository-visible state and
  ran no local commands. Presiding local verification independently confirmed
  the count, unchanged delta files, OpenSpec health and validation, focused
  tests, and unrelated `dist/` boundary.

## Owner correction: Name the governing role rather than one harness

- **Source:** Owner feedback and confirmed Direction during Human Acceptance
  preparation.
- **Finding:** Newly delivered Operations, Governance, packet, guide, tests,
  and deltas use Codex as the retained governing role even though Codex is only
  one supported harness. The five wrapper paragraphs state a boundary but
  should use one explicit `external agent may perform only` / `presiding
  governed agent retains` cut.
- **Disposition:** Accepted plan correction. Use `presiding governed agent` and
  `governed-agent-first`; keep harness names only for harness-specific runtime
  behavior. Clarify two Review entry provenances and three possible Stage 1
  compositions without creating a third entry point.
- **Route:** Change Update -> Plan Review -> Change Execute -> originating
  Change Review. Human Acceptance remains pending.
