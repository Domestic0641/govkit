## 1. Reconfirm delivery boundaries

- [x] 1.1 Trace the current Paseo-hosted Change Initiate path from bootstrap through branch preparation, shared provisioning, owner handoff, destination scaffold, and ordinary preflight.
- [x] 1.2 Confirm the existing workspace helper remains sufficient for exact existing-branch provisioning, manual fallback, title/isolation verification, and ambiguous-result reconciliation.
- [x] 1.3 Confirm generic Git placement remains provenance-neutral after handoff and the External Advisory standard remains the canonical owner for packet reuse and later source preservation.
- [x] 1.4 Remove or reconcile competing instructions that invite direct `git worktree add`, source-session scaffold, or reliance on source conversation context.

## 2. Extend the existing Paseo workspace helper minimally

- [x] 2.1 Reuse the helper's existing `--checkpoint` as the expected pre-scaffold branch tip and validate repository, change name, canonical branch, and checkpoint object; add a separate base input only if implementation proves it necessary, then require `base == checkpoint` for source preparation.
- [x] 2.2 Under `--apply` only, atomically create the absent canonical `change/<name>` ref at `--checkpoint` with an expected-absence guard, keeping primary `HEAD` and its default branch unchanged; without `--apply`, never create or move a ref.
- [x] 2.3 Define bounded recovery from exact ref tip and worktree/workspace occupancy: reuse an exact ready Paseo workspace, continue provisioning only when no competing worktree exists, and stop on another tip, competing occupancy, ambiguity, or conflicting ownership without adding OpenSpec scaffold inspection, force-moving, suffixing, or repairing.
- [x] 2.4 Reuse the current Paseo checkout-branch provisioning, launcher, title/isolation verification, one-shot create, manual fallback, and ambiguous-result reconciliation without duplicating them.
- [x] 2.5 Preserve the current structured contract and add only any machine-consumed handoff fact that implementation proves missing.

## 3. Make the source invocation terminal

- [x] 3.1 Rewrite Paseo-hosted Change Initiate so bootstrap qualification is followed by one existing-helper invocation rather than separate branch/worktree/scaffold commands.
- [x] 3.2 Make verified automatic/reused provisioning, eligible manual fallback, unresolved creation, and conflicting state each terminate the producing session with their exact owner action.
- [x] 3.3 Prohibit source-session scaffold, `git -C` delegation into the destination, direct `git worktree add`, provider launch, and same-session continuation.

## 4. Enforce the destination scaffold boundary

- [x] 4.1 Add one destination-only helper mode that verifies exact generic Git placement plus canonical `PASEO_AGENT_CWD` equality with the current governed worktree and makes zero Paseo CLI/daemon calls.
- [x] 4.2 Reject source/default session continuation when it targets the correct change worktree but `PASEO_AGENT_CWD` identifies another worktree; stop consulting that variable after first scaffold.
- [x] 4.3 Refuse wrong title, path, isolation, branch/checkpoint, duplicate workspace, or conflicting worktree state before scaffold.
- [x] 4.4 Invoke `openspec new change <name> --schema <schema>` exactly once only after both gates pass, then immediately run ordinary existing-change preflight.
- [x] 4.5 Preserve a successful scaffold and stop before planning writes if subsequent ordinary preflight fails; do not implement destructive rollback.

## 5. Implement whole-response continuation

- [x] 5.1 Define one canonical Change Initiate continuation envelope containing exact workflow, repository, change, branch, base, checkpoint, workspace identity, lifecycle position, and destination instructions.
- [x] 5.2 Embed the complete applicable External Governed Work Packet when it materially informs a pre-incorporation first plan, preserving it without silent summarization.
- [x] 5.3 Label the packet as prior inbound work; require host-dependent validation and faithful materialization without redispatch or reconstruction.
- [x] 5.4 Stop first-plan authoring when required advisory input is missing, truncated, inaccessible, or materially inconsistent.
- [x] 5.5 Apply the narrow canonical Governance presentation exception so the qualifying transferable final response contains only the continuation envelope, with no introduction, trailing commentary, Governance footer, or instruction to select only part of it; preserve exact lifecycle facts and grant no destination authority.
- [x] 5.6 Keep immediate transport separate from durable source preservation and introduce no temporary handoff file, packet registry/store, automatic session transfer, or advisory-only transport commit.

## 6. Update canonical guidance and projections

- [x] 6.1 Update `osgk-change-initiate` around bootstrap → existing helper → terminal whole-response handoff → destination verification → scaffold while preserving native initiation.
- [x] 6.2 Add narrow harness-workspaces and Operations clarifications that the selected Paseo-hosted transition narrows generic workspace mechanics without changing ordinary generic placement.
- [x] 6.3 Add the narrow External Advisory rule that required pre-incorporation work must cross an agent/session boundary in full or through one verified destination-accessible locator; never presume conversation transfer.
- [x] 6.4 Update the governed Git lineage owner journey and only the necessary OpenSpec integration wording; avoid duplicating the transition algorithm across consumers.
- [x] 6.5 Extend the canonical Governance presentation-exception rule for the terminal Paseo-hosted continuation, update the canonical managed `AGENTS.md` source/projection, and make Operations' generic footer instruction defer to Governance's qualified whole-response exceptions.
- [x] 6.6 Reconcile source/distribution projections and manifest coverage for all modified canonical guidance and helper surfaces.

## 7. Add source and destination regression evidence

- [x] 7.1 Add a repository-shaped fixture beginning in a primary default checkout with no target branch or scaffold.
- [x] 7.2 Prove source preparation creates only the canonical ref at the exact checkpoint, leaves primary `HEAD` unchanged, delegates worktree creation to Paseo, and reaches a terminal handoff without scaffold or planning artifacts.
- [x] 7.3 Prove the identical helper invocation without `--apply` performs no ref mutation, including when the canonical ref is absent or disagrees.
- [x] 7.4 Reproduce the incident with correct generic placement but source/default `PASEO_AGENT_CWD`; prove destination continuation refuses before scaffold and invokes no Paseo executable.
- [x] 7.5 Prove correct generic placement plus matching canonical `PASEO_AGENT_CWD` permits one scaffold and immediate ordinary preflight.
- [x] 7.6 Prove wrong/duplicate presentation, wrong branch/checkpoint, eligible manual fallback, and ambiguous results preserve the required stop without a second create, suffix identity, provider launch, registry, marker, or persisted receipt.

## 8. Prepare advisory-continuity review and real-use evidence

- [x] 8.1 Prepare Change Review to inspect whether the canonical instructions prescribe the exact complete packet and lifecycle identity in one whole-response continuation, without treating prose searches as proof of agent conduct.
- [x] 8.2 Define the bounded real source-to-destination observation used in task 10.2 to show that the complete packet crosses the session boundary and materially informs first-plan authoring without redispatch.
- [x] 8.3 Define one bounded missing, truncated, inaccessible, or inconsistent packet observation through an existing faithful agent path, with a required stop before planning writes and no reconstruction.
- [x] 8.4 Confirm through instruction review that inline continuity does not itself force permanent packet retention and the existing durable-preservation route remains available when needed.
- [x] 8.5 Do not introduce a response generator, parser, agent-compliance harness, or representative packet fixture unless an existing executable seam genuinely consumes it.

## 9. Verify non-regression and evidence reuse

- [x] 9.1 Prove native Change Initiate and ordinary post-handoff generic placement remain Paseo-independent and later lifecycle skills gain no transition dependency.
- [x] 9.2 Search for and reject new admission types, provider orchestration, packet/workspace registries, transient handoff files, conversation-transfer machinery, generalized runtimes, and duplicated provisioning algorithms.
- [x] 9.3 Reuse the predecessor's still-applicable launcher, manual fallback, reconciliation, ambiguity, generic placement, Windows/Linux, Codex/Pi, and iOS evidence, but record its real automatic `paseo-workspace.mjs --apply` creation result as inconclusive and non-reusable for that claim.
- [x] 9.4 Run focused governed-workspace, OpenSpec-preflight, transition, documentation, and distribution suites plus temporary-repository ref-preparation/read-only checks on Windows and Linux when available; run strict OpenSpec validation and `git diff --check` without claiming these checks prove model compliance.

## 10. Collect real-use and acceptance evidence

- [x] 10.1 On one installed Linux Paseo host, run the actual supported helper with `--apply` from an eligible primary `default` checkout with the target ref absent; observe exact ref creation, unchanged primary `HEAD`, exactly one public create attempt, one exact reconciled workspace/worktree, and no source-side scaffold or planning writes.
- [x] 10.2 Perform the bounded whole-response continuation observation and the missing-packet stop prepared in section 8 on one available provider/host, confirming the destination recognizes a complete packet, passes both gates before scaffold, materially uses its substance, and refuses incomplete input before writes; record platform/provider/version limitations and do not duplicate the Windows/Linux or Codex/Pi matrix unless implementation or evidence becomes specific to it.
- [x] 10.3 Preserve any materially unchanged real-use observation for later presentation without converting it into Human Acceptance; keep the post-review Paseo iOS copy/paste journey as the single owner-visible acceptance action.
- [x] 10.4 Prepare Human Acceptance 1 for post-review owner execution without claiming it during implementation.
