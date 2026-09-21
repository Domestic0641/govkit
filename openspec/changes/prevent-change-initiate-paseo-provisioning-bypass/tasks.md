## 1. Reconfirm delivery boundaries

- [ ] 1.1 Trace the current Paseo-hosted Change Initiate path from bootstrap through branch preparation, shared provisioning, owner handoff, destination scaffold, and ordinary preflight.
- [ ] 1.2 Confirm the existing workspace helper remains sufficient for exact existing-branch provisioning, manual fallback, title/isolation verification, and ambiguous-result reconciliation.
- [ ] 1.3 Confirm generic Git placement remains provenance-neutral after handoff and the External Advisory standard remains the canonical owner for packet reuse and later source preservation.
- [ ] 1.4 Remove or reconcile competing instructions that invite direct `git worktree add`, source-session scaffold, or reliance on source conversation context.

## 2. Extend the existing Paseo workspace helper minimally

- [ ] 2.1 Reuse the helper's existing `--checkpoint` as the expected pre-scaffold branch tip and validate repository, change name, canonical branch, and checkpoint object; add a separate base input only if implementation proves it necessary, then require `base == checkpoint` for source preparation.
- [ ] 2.2 Under `--apply` only, atomically create the absent canonical `change/<name>` ref at `--checkpoint` with an expected-absence guard, keeping primary `HEAD` and its default branch unchanged; without `--apply`, never create or move a ref.
- [ ] 2.3 Define bounded recovery from exact ref tip and worktree/workspace occupancy: reuse an exact ready Paseo workspace, continue provisioning only when no competing worktree exists, and stop on another tip, competing occupancy, ambiguity, or conflicting ownership without adding OpenSpec scaffold inspection, force-moving, suffixing, or repairing.
- [ ] 2.4 Reuse the current Paseo checkout-branch provisioning, launcher, title/isolation verification, one-shot create, manual fallback, and ambiguous-result reconciliation without duplicating them.
- [ ] 2.5 Preserve the current structured contract and add only any machine-consumed handoff fact that implementation proves missing.

## 3. Make the source invocation terminal

- [ ] 3.1 Rewrite Paseo-hosted Change Initiate so bootstrap qualification is followed by one existing-helper invocation rather than separate branch/worktree/scaffold commands.
- [ ] 3.2 Make verified automatic/reused provisioning, eligible manual fallback, unresolved creation, and conflicting state each terminate the producing session with their exact owner action.
- [ ] 3.3 Prohibit source-session scaffold, `git -C` delegation into the destination, direct `git worktree add`, provider launch, and same-session continuation.

## 4. Enforce the destination scaffold boundary

- [ ] 4.1 Run the existing helper read-only in the fresh destination for the exact change, branch, checkpoint, title, path, and worktree isolation.
- [ ] 4.2 Independently require ordinary generic Git placement and reject a correct plain Git worktree that lacks the exact Paseo workspace.
- [ ] 4.3 Refuse wrong title, path, isolation, branch/checkpoint, duplicate workspace, or conflicting worktree state before scaffold.
- [ ] 4.4 Invoke `openspec new change <name> --schema <schema>` exactly once only after both gates pass, then immediately run ordinary existing-change preflight.
- [ ] 4.5 Preserve a successful scaffold and stop before planning writes if subsequent ordinary preflight fails; do not implement destructive rollback.

## 5. Implement whole-response continuation

- [ ] 5.1 Define one canonical Change Initiate continuation envelope containing exact workflow, repository, change, branch, base, checkpoint, workspace identity, lifecycle position, and destination instructions.
- [ ] 5.2 Embed the complete applicable External Governed Work Packet when it materially informs a pre-incorporation first plan, preserving it without silent summarization.
- [ ] 5.3 Label the packet as prior inbound work; require host-dependent validation and faithful materialization without redispatch or reconstruction.
- [ ] 5.4 Stop first-plan authoring when required advisory input is missing, truncated, inaccessible, or materially inconsistent.
- [ ] 5.5 Apply the narrow canonical Governance presentation exception so the qualifying transferable final response contains only the continuation envelope, with no introduction, trailing commentary, Governance footer, or instruction to select only part of it; preserve exact lifecycle facts and grant no destination authority.
- [ ] 5.6 Keep immediate transport separate from durable source preservation and introduce no temporary handoff file, packet registry/store, automatic session transfer, or advisory-only transport commit.

## 6. Update canonical guidance and projections

- [ ] 6.1 Update `osgk-change-initiate` around bootstrap → existing helper → terminal whole-response handoff → destination verification → scaffold while preserving native initiation.
- [ ] 6.2 Add narrow harness-workspaces and Operations clarifications that the selected Paseo-hosted transition narrows generic workspace mechanics without changing ordinary generic placement.
- [ ] 6.3 Add the narrow External Advisory rule that required pre-incorporation work must cross an agent/session boundary in full or through one verified destination-accessible locator; never presume conversation transfer.
- [ ] 6.4 Update the governed Git lineage owner journey and only the necessary OpenSpec integration wording; avoid duplicating the transition algorithm across consumers.
- [ ] 6.5 Extend the canonical Governance presentation-exception rule for the terminal Paseo-hosted continuation, update the canonical managed `AGENTS.md` source/projection, and make Operations' generic footer instruction defer to Governance's qualified whole-response exceptions.
- [ ] 6.6 Reconcile source/distribution projections and manifest coverage for all modified canonical guidance and helper surfaces.

## 7. Add source and destination regression evidence

- [ ] 7.1 Add a repository-shaped fixture beginning in a primary default checkout with no target branch or scaffold.
- [ ] 7.2 Prove source preparation creates only the canonical ref at the exact checkpoint, leaves primary `HEAD` unchanged, delegates worktree creation to Paseo, and reaches a terminal handoff without scaffold or planning artifacts.
- [ ] 7.3 Prove the identical helper invocation without `--apply` performs no ref mutation, including when the canonical ref is absent or disagrees.
- [ ] 7.4 Reproduce the incident with a manually created correct Git worktree and no matching Paseo workspace; prove generic placement can pass while destination continuation refuses before scaffold.
- [ ] 7.5 Prove one exact Paseo workspace plus correct generic placement permits one scaffold and immediate ordinary preflight.
- [ ] 7.6 Prove wrong/duplicate presentation, wrong branch/checkpoint, eligible manual fallback, and ambiguous results preserve the required stop without a second create, suffix identity, provider launch, registry, marker, or persisted receipt.

## 8. Prepare advisory-continuity review and real-use evidence

- [ ] 8.1 Prepare Change Review to inspect whether the canonical instructions prescribe the exact complete packet and lifecycle identity in one whole-response continuation, without treating prose searches as proof of agent conduct.
- [ ] 8.2 Define the bounded real source-to-destination observation used in task 10.2 to show that the complete packet crosses the session boundary and materially informs first-plan authoring without redispatch.
- [ ] 8.3 Define one bounded missing, truncated, inaccessible, or inconsistent packet observation through an existing faithful agent path, with a required stop before planning writes and no reconstruction.
- [ ] 8.4 Confirm through instruction review that inline continuity does not itself force permanent packet retention and the existing durable-preservation route remains available when needed.
- [ ] 8.5 Do not introduce a response generator, parser, agent-compliance harness, or representative packet fixture unless an existing executable seam genuinely consumes it.

## 9. Verify non-regression and evidence reuse

- [ ] 9.1 Prove native Change Initiate and ordinary post-handoff generic placement remain Paseo-independent and later lifecycle skills gain no transition dependency.
- [ ] 9.2 Search for and reject new admission types, provider orchestration, packet/workspace registries, transient handoff files, conversation-transfer machinery, generalized runtimes, and duplicated provisioning algorithms.
- [ ] 9.3 Reuse the predecessor's still-applicable launcher, manual fallback, reconciliation, ambiguity, generic placement, Windows/Linux, Codex/Pi, and iOS evidence, but record its real automatic `paseo-workspace.mjs --apply` creation result as inconclusive and non-reusable for that claim.
- [ ] 9.4 Run focused governed-workspace, OpenSpec-preflight, transition, documentation, and distribution suites plus temporary-repository ref-preparation/read-only checks on Windows and Linux when available; run strict OpenSpec validation and `git diff --check` without claiming these checks prove model compliance.

## 10. Collect real-use and acceptance evidence

- [ ] 10.1 On one installed Linux Paseo host, run the actual supported helper with `--apply` from an eligible primary `default` checkout with the target ref absent; observe exact ref creation, unchanged primary `HEAD`, exactly one public create attempt, one exact reconciled workspace/worktree, and no source-side scaffold or planning writes.
- [ ] 10.2 Perform the bounded whole-response continuation observation and the missing-packet stop prepared in section 8 on one available provider/host, confirming the destination recognizes a complete packet, passes both gates before scaffold, materially uses its substance, and refuses incomplete input before writes; record platform/provider/version limitations and do not duplicate the Windows/Linux or Codex/Pi matrix unless implementation or evidence becomes specific to it.
- [ ] 10.3 Preserve any materially unchanged real-use observation for later presentation without converting it into Human Acceptance; keep the post-review Paseo iOS copy/paste journey as the single owner-visible acceptance action.
- [ ] 10.4 Prepare Human Acceptance 1 for post-review owner execution without claiming it during implementation.
