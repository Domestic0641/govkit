# Plan review

## Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** `make-external-advisory-handoffs-remotely-accessible` at reviewed checkpoint `e6f9cc3b6b34d7300a9251e7eae4798f0d3ae364`.
- **Immutable run base:** `f148d47521a2545e3fba555b1c438df0aee12dc5`.
- **Checkpoint correction:** A concurrent checkout and unrelated commit `6f42f92cc5d7262db722b6e1f4bb86ebd3d7ba71` became the parent of `e6f9cc3`. The reviewed commit is preserved. Its five-file patch was carried without the unrelated ancestor into one successor from the immutable base; this record and the accepted corrections finalize by amending that successor. The final hash is reported in the lifecycle handoff rather than embedded recursively here.
- **Review baseline:** No prior independently reviewed plan exists for this standalone target. Accepted `governed-work` behavior and the shared external-advisory procedure are contextual baselines.
- **Coverage / rigor / mode:** `new`; Focused challenge; isolated Stage 1.
- **Reviewer configuration:** Owner Direction selected and the harness requested `gpt-5.6-sol`, reasoning `medium`, for profile `stage-1-reviewer`. Actual runtime identity was unavailable because the harness exposed no independent source.
- **Changed paths:** `.openspec.yaml`, proposal, design, tasks, and the `governed-work` delta. The correction also adds this review record.
- **Invalidated claims:** An outbound prompt never needs publication authority; a locally named commit is sufficient for external inspection; ordinary local rollback can reverse every new effect.
- **Preserved claims:** Equal governed-first and external-first entry, five eligible workflows, read-only external authority, canonical Operations ownership, packet admissibility and reuse, transient prompt transport, conditional source retention, and ordinary lifecycle gates.
- **Evidence dependencies:** Accepted `governed-work` scenarios, Governance authority rules, Operations checkpoint and external-advisory procedures, owner guidance, eligible skills, focused tests, Git remote behavior, and the active writing change's overlapping surfaces.
- **Limitations:** Review performed no remote push or credential check. The main worktree changed concurrently and contains unrelated dirt, so correction uses an isolated worktree and linked successor.

## Review findings and Stage 2 dispositions

### PR-S1-001 — Missing Documentation Plan

- **Stage 1:** Blocking. Material changes span canonical Operations guidance, thin consumers, owner documentation, distribution, and tests, but `design.md` omitted the required Documentation Plan.
- **Stage 2:** Accept as a within-plan completeness correction. Add one Documentation Plan naming each durable need, audience, canonical owner, consumers, navigation or `NONE` decision, tasks, and proof.
- **Protected meaning:** No outcome, behavior, permission, or publication effect changes.
- **Status:** Corrected in the successor.

### PR-S1-002 — Untrustworthy working-checkpoint lineage

- **Stage 1:** Blocking. The reviewed commit was not a run-owned descendant of the declared base because an unrelated commit became its parent, and concurrent checkout changes made it non-`HEAD`.
- **Stage 2:** Accept. Preserve `e6f9cc3`; do not rewrite either branch. Carry only its patch into one linked successor from `f148d47` in an isolated worktree and place all corrections and this review record there.
- **Protected meaning:** Plan content and the trusted base remain unchanged; only checkpoint representation and provenance are repaired.
- **Status:** Corrected in the current successor checkpoint.

### PR-S1-003 — Handoff appears to grant its own push authority

- **Stage 1:** Blocking. The delta said producing a handoff authorizes publication, conflicting with Governance's rule that owner Direction—not a workflow—supplies authority.
- **Stage 2:** Accept as clarification of the already confirmed intent. State that a clear, qualified owner Direction for an outbound handoff authorizes exactly one bounded safe attempt; the workflow consumes that authority and never creates it. Preserve ambiguity confirmation and every excluded effect.
- **Protected meaning:** Automatic push remains required without redundant approval; its authority source and retry boundary become explicit.
- **Status:** Corrected in the delta, design, and evidence language.

### PR-S1-004 — Remote irreversibility and negative-path proof are incomplete

- **Stage 1:** Blocking. Local Git rollback cannot retract remote disclosure, and prose assertions plus one happy path cannot prove the important Git safety failures.
- **Stage 2:** Accept. Make prevention the primary recovery control, state that remote cleanup requires separate destructive-effect authority and cannot retract fetched objects, and add safe representative Git behavior tests for destination ambiguity, divergence, reachability, failed push, and verification mismatch.
- **Protected meaning:** The automatic safe push, stop-before-handoff behavior, and external-access outcome remain unchanged; proof and recovery become honest.
- **Status:** Corrected in proposal, design, and tasks.

## Correction packet

- **Target:** `make-external-advisory-handoffs-remotely-accessible`.
- **Changed protected meaning:** None. Corrections clarify that owner Direction supplies the push authority, that one failed or ambiguous attempt is not automatically retried, and that remote exposure is not fully reversible.
- **Preserved protected meaning:** Automatic verified non-force publication before outbound handoff, conditional direction confirmation, external-agent read-only authority, five eligible workflows, inbound behavior, prompt transport, excluded external effects, standalone status, and execution-overlap stop.
- **Affected paths:** `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, and `plan-review.md`.
- **Validation:** Structured OpenSpec Status, strict validation, full scenario-name applicability comparison, focused corrected-path review, and `git diff --check`.
- **Evidence dependencies:** Governance authority rules; Operations external-advisory, remote topology, and checkpoint rules; accepted `governed-work` requirement; Git remote/ref semantics; current overlap evidence.
- **Authorized sequence:** Change Update applies all four findings in the single linked successor, then returns automatically to Plan Review for bounded context-integrated recheck. No implementation or push is authorized.

## Correction return and bounded recheck

- **Entry:** Automatic return from Change Update.
- **Coverage / rigor / mode:** `bounded`; Focused; context-integrated Stage 1. All corrected paths and consequences are known, and no second isolated reviewer is dispatched.
- **PR-S1-001:** `design.md` now has one Documentation Plan covering canonical Operations ownership, owner guidance, thin consumers, distribution/navigation decisions, tasks, and proof. Resolved.
- **PR-S1-002:** The original reviewed checkpoint remains preserved. The successor begins at the trusted base and contains only this plan's patch; concurrent main-worktree dirt remains outside it. Final amendment safety is checked before checkpointing. Resolved subject to final checkpoint verification.
- **PR-S1-003:** The requirement and design now name the owner's clear qualified Direction as authority and make the workflow a consumer of that authority. Retry and unrelated-effect exclusions are explicit. Resolved.
- **PR-S1-004:** The plan now distinguishes local rollback from irreversible remote exposure and adds representative Git behavior evidence for each material negative path while retaining honest authentication limitations. Resolved.
- **New findings:** None. Corrections add no outcome, roadmap effect, implementation mechanism, publication authority, or evidence framework.

## Validation and acceptance preview

- Structured Status and strict validation must remain passing at the final successor.
- Delta applicability must retain every accepted scenario name while adding only the reviewed publication and direction scenarios.
- **Automated Evidence 1:** Proportionate after correction: contract checks are paired with safe representative Git behavior for resolution, ancestry, non-force, exact-ref, and fail-before-handoff claims.
- **Automated Evidence 2:** Covers conditional direction confirmation and preserved authority boundaries.
- **Automated Evidence 3:** Covers documentation, distribution, and release-bundle consistency without a new proof harness.
- **Human Acceptance 1:** Remains necessary after independent delivery review to confirm a real external agent can inspect the exact published checkpoint and that clear versus ambiguous requests behave as specified.
- **Limitations:** Plan Review does not perform publication, authenticate to an external remote, prove an external agent's credentials, or resolve the separate active writing change. Execution admission must recheck that overlap.

## Result

The corrected plan is coherent, Apply-ready, and stable under Plan Review if final structured validation and successor checkpoint checks pass. Review grants no implementation, push, publication, acceptance, completion, or archive authority.

## Change Review correction authorization

- **Source:** Change Review Stage 2 at `ba42afa0622bdd8dc3b55fb780ffb60eb0e34ed1`, followed by the owner's explicit “ok approve this.”
- **Before:** The plan required the complete successful interaction to contain only the external-agent handoff, although the active runtime requires progress commentary before publication tools run.
- **After:** Safe push and exact-ref verification remain mandatory. The final response alone is the transferable handoff and contains no introduction, trailing commentary, Governance footer, or extraction instruction. Transient progress may precede it only when higher-priority runtime instructions require that output.
- **Preserved meaning:** The exact named checkpoint must be published non-force to one qualified configured destination, independently verified, and named in the handoff. Ambiguity and failure still stop before the handoff; external authority, prompt transport, excluded effects, direction handling, and standalone status remain unchanged.
- **Proof correction:** Automated Evidence 1 and Task 3.2 must no longer claim destination-resolution coverage until the fixture asserts the three-selector precedence, proves the absent-selector stop without a sole-`origin` fallback, and configures an allowed selector before its successful publication path.
- **Affected artifacts:** `proposal.md`, `design.md`, `tasks.md`, `specs/governed-work/spec.md`, and this review record. Later execution affects the canonical Operations owner, synchronized consumers and archive, focused test, findings, evidence, and task ledger.
- **Roadmap effect:** None. The correction preserves the standalone outcome and adds no service, controller, publication mechanism, permission, or independent objective.
- **Authorized sequence:** Change Update -> Plan Review -> Change Execute -> originating Change Review. Planning correction authorizes no source mutation, push, publication, acceptance, completion, or release effect by itself.

## Runtime-contract correction return and bounded Plan Review

- **Entry:** Automatic return from Change Update at
  `4da6540facd7d51440e4111f3278e995a070df0b`.
- **Coverage / rigor / mode:** `bounded`; Focused; context-integrated. The
  correction changes only the presentation boundary and the already-required
  destination-resolution proof. The exact push, verification, failure stops,
  permission boundaries, and standalone outcome remain stable.
- **Plan result:** Stable. Proposal, delta, design, tasks, proof, and Human
  Acceptance now agree that the exact named commit is pushed and verified
  before the final response, and that the final response contains only the
  canonical handoff. Transient progress is allowed solely when a
  higher-priority runtime instruction requires it.
- **Proof result:** Stable and proportionate. Task 3.7 requires direct
  assertions for the configured-selector precedence and absent-selector stop,
  configures an allowed selector before the successful fixture path, corrects
  overstated evidence, and repeats the invalidated outbound observation. It
  adds no resolver, wrapper, controller, or duplicated production decision
  implementation.
- **Archive applicability:** The corrected delta remains a coherent
  `MODIFIED` `governed-work` requirement. All prior accepted scenarios remain
  represented, and the existing transferable-handoff scenario carries the
  corrected final-response meaning; no accepted scenario is removed.
- **Documentation and owner readability:** Operations remains the canonical
  complete owner. Governance, root guidance, Getting Started, five eligible
  skills, tests, and distribution remain thin or synchronized consumers. The
  before-and-after behavior is stated directly and preserves the owner's
  simple outcome.
- **Validation:** Structured Status reports every schema artifact complete;
  exact-version preflight passed with OpenSpec `1.8.0` and healthy Doctor
  status; strict validation returned `valid: true`; `git diff --check` passed.
- **Findings:** None. The correction creates no roadmap effect, separate
  outcome, new permission, or unresolved choice.
- **Execution authority:** The owner's approved sequence expressly continues
  from stable Plan Review to Change Execute and the originating Change Review.
  Execution is limited to Tasks 3.6 and 3.7 and their directly affected
  canonical, synchronized, test, distribution, task, findings, and evidence
  surfaces. Human Acceptance 1 remains closed until corrected delivery passes
  Change Review.
