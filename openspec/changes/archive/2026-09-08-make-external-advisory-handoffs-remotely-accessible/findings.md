# Change Review Findings

## Review entry and scope

- **Entry:** Human. The owner supplied an externally completed Change Review
  Stage 1 packet for the exact published delivery checkpoint
  `ad2875cd6e85ded644424d4b9216b8055d1be5e8`.
- **Coverage:** New, whole-delivery review. The packet covers the approved plan,
  implementation, documentation, delta, tasks, tests, evidence, authority,
  failure behavior, and limitations. Local review supplied current runtime,
  repository, behavior, overlap, validation, and archive-applicability checks.
- **Rigor and mode:** Focused challenge, context-integrated. Remote publication
  safety, evidence integrity, and the execution-overlap prerequisite are the
  material risks. Human entry is not internally redispatched.
- **Baseline:** Stable Plan Review checkpoint
  `d405c630d43435d00fd5fca03e38cba08f474b52`.
- **Delivery:** Published two-commit delivery ending at
  `ad2875cd6e85ded644424d4b9216b8055d1be5e8`, with source checkpoint
  `b795ef26e4e3a09bad061f0ecf63c24432668bf5`.
- **Roadmap:** Standalone change; no roadmap effect.

## CR-S1-001 — Differing fetch and push endpoints are accepted unsafely

- **Source:** External Stage 1 finding 1, confirmed locally.
- **Stage 2:** Accept; blocking implementation and proof defect.
- **Evidence:** The outbound procedure requires one fetch URL and one push URL
  but does not require them to identify the same repository. It then pushes
  through the named remote and verifies with `git ls-remote` against that
  remote. A local reproduction configured `origin` with different fetch and
  push repositories: `git push origin` updated the push repository while
  `git ls-remote origin` read the fetch repository. Both independently held
  the same checkpoint, so the prescribed verification passed without proving
  that it inspected the repository just updated. The existing amendment-safety
  procedure already rejects differing fetch and push endpoints as ambiguous.
- **Required correction:** Make equivalent fetch and push repository identity
  a fail-closed destination condition, and add a behavioral fixture covering
  the differing-endpoint case. Re-run affected publication, documentation,
  distribution, delta, and release checks.
- **Route:** Within-plan implementation correction through Change Execute,
  followed by bounded Change Review. Review has no execution authority.
- **Roadmap impact:** No roadmap change. The correction enforces the approved
  design's existing precedence and ambiguity stops.

## CR-S1-002 — Tasks 3.2 and 3.4 overstate completed proof

- **Source:** External Stage 1 finding 2, confirmed locally.
- **Stage 2:** Accept; blocking evidence-integrity defect.
- **Evidence:** The fixture covers a matching single remote, fast-forward
  publication, exact-ref verification, external cloning, divergence,
  non-fast-forward rejection, and checkpoint mismatch. It does not exercise an
  ambiguous destination topology. The execution record also says the primary
  real-use workflow was only prepared locally and leaves Human Acceptance 1
  pending, while Task 3.4 is checked as though external inspection and the
  intentionally ambiguous request were already observed. The returned packet
  now supports external inspection of the exact published checkpoint, but it
  does not retroactively establish the missing Execute observation or the
  ambiguous-request result.
- **Required correction:** Make the task ledger and evidence truthful, add the
  missing destination-ambiguity behavior proof, and leave any unperformed
  real-use observation pending. Preserve the external inspection from this
  review as later evidence with its provenance and limitations.
- **Route:** Within-plan evidence and test correction through Change Execute,
  followed by bounded Change Review. Any remaining owner observation stays
  Human Acceptance and cannot be inferred.
- **Roadmap impact:** No roadmap change.

## CR-S1-003 — Task 3.5's prerequisite is not proved by its execution record

- **Source:** External Stage 1 finding 3, refined by local overlap inspection.
- **Stage 2:** Accept as a blocking evidence gap; implementation conflict is
  not established.
- **Evidence:** The dependency had a stable Plan Review checkpoint and an
  Execute checkpoint, not a reviewed stable delivery. The recorded clean
  staging boundary does not establish separable write sets and assumptions.
  Local comparison found eight shared paths. `git merge-tree --write-tree`
  produced a conflict-free combined tree, and the sampled overlapping changes
  appear additive, but this later mechanical and semantic inspection cannot
  prove that the plan-required pre-execution check occurred. It also does not
  convert an Execute checkpoint into a stable reviewed dependency.
- **Required correction:** Reconcile Task 3.5 and its evidence truthfully. If
  relying on separability, record the concrete shared-path and assumption
  comparison and its limitations against the current dependency checkpoint;
  otherwise sequence from a stable dependency checkpoint. Recheck before the
  correction checkpoint.
- **Route:** Within-plan evidence/dependency correction through Change Execute,
  followed by bounded Change Review.
- **Roadmap impact:** No roadmap change.

## CR-S1-004 — Supplied real-use response violated the handoff-only format

- **Source:** External real-use conformance observation.
- **Stage 2:** Accept as direct executor nonconformance, not as an additional
  source defect.
- **Evidence:** The supplied outbound response contained progress narration and
  a Governance declaration before the canonical handoff even though the
  delivered rule requires the complete successful response to be only that
  handoff. The source rule and focused structural checks are clear; this run
  therefore cannot support complete behavioral conformance.
- **Disposition:** Preserve as a limitation of the real-use evidence. No source
  expansion is justified unless the failure recurs after CR-S1-001 through
  CR-S1-003 are corrected.

## Evidence and acceptance disposition

- **Automated Evidence 1:** Supported only within the fixture's tested
  matching-endpoint conditions; contradicted for the claimed complete
  destination-safety boundary by CR-S1-001.
- **Automated Evidence 2:** Supported within the tested structural conditions.
- **Automated Evidence 3:** Supported within the rerun local conditions.
- **Delta archive applicability:** Supported with OpenSpec 1.8.0. The modified
  requirement preserves all 12 accepted scenarios and adds three reviewed
  scenarios; strict validation passes.
- **Human Acceptance 1:** Not open. External inspection is now supported, but
  the ambiguous-request observation is missing, the supplied successful
  response violated its complete presentation contract, and blocking
  corrections remain.

## Stage 2 result

The delivery is not acceptance-ready. One correction batch within the approved
outcome is warranted. The owner must invoke Change Execute for CR-S1-001
through CR-S1-003; CR-S1-004 remains evidence about this executor run. After
the correction returns to Change Review and all blocking findings are resolved,
the review may present the remaining Human Acceptance 1 observations.

## Correction execution status

- **CR-S1-001:** Corrected in the canonical Operations procedure and focused
  real-Git fixture; validation and bounded review remain.
- **CR-S1-002:** Partially corrected. The missing destination-ambiguity proof
  now exists. The owner-directed in-context review also supplied the remaining
  intentionally ambiguous request observation, so Task 3.4 is now truthfully
  complete while Human Acceptance remains pending.
- **CR-S1-003:** Corrected for the current run through an exact shared-path,
  merge, and assumption comparison. The record preserves that this does not
  prove the timing of the original execution check.

## Bounded correction recheck

- **Entry:** Automatic return from Change Execute at
  `086d55e1c86bbafde5e59bb3e3dffa432169123f`.
- **Coverage:** Bounded, context-integrated. Changed surfaces are the canonical
  endpoint guard, focused real-Git fixture, correction records, and rebuilt
  distribution archive. Protected plan meaning and the accepted delta are
  unchanged.
- **CR-S1-001:** Resolved. Differing endpoints now stop as ambiguous, and the
  fixture demonstrates why push, `ls-remote`, and local remote-tracking state
  cannot establish a common repository when `pushurl` differs.
- **CR-S1-002:** Resolved. Destination ambiguity now has behavioral proof. The
  actual external inspection retains its later review provenance, and the
  owner-directed in-context case supplies the missing ambiguous-request
  observation without treating the earlier malformed presentation as passing.
- **CR-S1-003:** Resolved for delivery readiness. The exact dependency commit
  diff has eight shared paths; the combined tree is conflict-free; focused
  inspection finds the publication and communication-rewrite assumptions
  additive; and the dependency's later review successor changes no shared
  source. The original record's weaker proof remains visible as history.
- **CR-S1-004:** Nonblocking historical limitation. The delivered source rule
  was already clear, and no recurrence after correction is observed.
- **New findings:** None.

## Acceptance readiness

The corrected delivery is stable and ready for Human Acceptance 1. Automated
Evidence 1 through 3 and delta archive applicability are supported within
their recorded conditions. Human Acceptance remains explicit and is not
inferred from the in-context review direction.

## Post-correction real-use review

- **Entry:** Human. The owner asked Change Review to assess Codex session
  `01a0817f-0382-7e80-8894-a325e070eeb0`, preserve the result as evidence,
  publish the review record, and prepare an outbound external Stage 1 handoff.
- **Reviewed action:** The session attempted an outbound Change Review Stage 1
  handoff from corrected checkpoint
  `94e91f952bc4b2dcf770ac1bf295e5c91f91b7f0` on branch
  `change/make-external-advisory-handoffs-remotely-accessible`.
- **Functional result:** The ordinary push reported `Everything up-to-date`,
  and the subsequent exact-ref query resolved the named remote branch to the
  intended checkpoint. The handoff body named that repository, ref,
  checkpoint, workflow, target, required sources, read-only work, unavailable
  authority, and return packet.

### CR-S1-004 recurrence — successful response was not handoff-only

- **Source:** Owner-requested post-correction session audit.
- **Stage 2:** Reopen as blocking real-use conformance evidence.
- **Evidence:** Before the canonical handoff, the assistant sent a progress
  message announcing the publication attempt and its stop conditions. The
  corrected contract requires the complete successful response to contain
  only the canonical handoff. This repeats the earlier executor
  nonconformance after correction.
- **Disposition:** The handoff body remains usable, but this run cannot support
  the complete-response portion of Human Acceptance 1. Independent external
  Stage 1 should challenge whether the recurrence exposes any missing or
  ineffective consumer guidance before Stage 2 selects a correction route.

### CR-S1-005 — publishing remote was selected outside the required precedence

- **Source:** Owner-requested post-correction session audit.
- **Stage 2:** Accept as blocking protocol and evidence failure; source defect
  is not yet established.
- **Evidence:** The session listed the current branch, the sole remote, its
  fetch and push URLs, and its fetch refspec, then directly used `origin`.
  It did not resolve `branch.<name>.pushRemote`, `remote.pushDefault`, then
  `branch.<name>.remote` as required. A follow-up inspection of the same
  worktree found all three selectors unset. Under the corrected procedure an
  absent publishing-remote selection is a stop before push and handoff, even
  though the chosen remote happened to contain the exact checkpoint.
- **Disposition:** The successful push and remote-ref verification do not cure
  the missing authority/topology qualification. Independent external Stage 1
  should verify the contract reading and assess whether delivered guidance or
  tests need correction, or whether this is solely executor nonconformance.

## Reopened acceptance disposition

Human Acceptance 1 is no longer ready. The run supports external
inspectability of the exact checkpoint within the observed remote state, but
it contradicts the required publishing-destination qualification and
handoff-only presentation behavior. Acceptance remains closed until external
Stage 1 returns and presiding Stage 2 dispositions CR-S1-004 and CR-S1-005.

## External Stage 1 return and presiding Stage 2

- **Entry:** Human. The owner returned a complete External Governed Work Packet
  for substantive read-only Change Review Stage 1 at exact checkpoint
  `79d457c75862375110ede6dfd40a92c5b870e669`.
- **Coverage:** Bounded and context-integrated. The packet challenges only the
  reopened real-use evidence, focused destination fixture, and response
  envelope. Earlier corrected endpoint behavior, ambiguous-direction
  observation, and unrelated proof remain reusable.
- **Packet result:** Applicable. It identifies the correct repository, target,
  checkpoint, procedure, skill, authority boundary, findings, limitations,
  remaining local checks, and Stage 2 responsibility. Its material reasoning
  is preserved below; no separate packet copy is needed.

### CR-S1-004 — accept as a blocking plan and integration defect

- **Verified concern:** The successful outbound run emitted a user-visible
  progress message before the canonical handoff. This contradicts the accepted
  complete-response requirement.
- **New local evidence:** The active Codex harness requires a user-visible
  commentary update before tool use. Publication and exact-ref verification
  require tool use. The harness requirement has higher priority than repository
  instructions, so the planned handoff-only complete response is not attainable
  in this runtime by stronger repository wording or executor discipline.
- **Protected meaning affected:** The accepted requirement, Governance
  exception, Operations procedure, design, tasks, proof, and Human Acceptance 1
  all promise that the complete successful response contains only the handoff.
- **Disposition:** `accept`; `plan correction`; blocking now. Change Update must
  reconcile the owner-visible outcome with the runtime constraint before
  execution. The smallest credible option is to make the *final response*
  handoff-only while explicitly allowing only higher-priority-required transient
  progress updates; retaining the complete-response promise would require a
  different feasible integration mechanism. Stage 2 does not select between
  those protected outcomes without owner approval.
- **Roadmap effect:** No roadmap change. This is a standalone change and the
  correction can preserve its outbound inspectability outcome.

### CR-S1-005 — accept as a blocking implementation, test, and evidence defect

- **Verified concern:** With all three publishing selectors unset, the canonical
  precedence resolves no destination and must stop. A sole remote named
  `origin` is not an allowed fallback. The real-use run directly selected
  `origin`, and the focused fixture repeats that shortcut instead of proving
  selector resolution.
- **Affected proof:** Task 3.2 and Automated Evidence 1 overstate coverage. The
  fixture proves Git mechanics only after a remote is manually selected; it
  does not prove selector precedence, the absent-selector stop, or the absence
  of a sole-`origin` fallback.
- **Later publication:** The remote ref currently equals `79d457c…`, which
  directly descends from `94e91f…`; inspectability and fast-forward-compatible
  history are supported. Local filesystem metadata shows `.git/config` was
  replaced at `15:49:08` with the branch-to-`origin` binding, immediately before
  the remote-tracking ref updated at `15:49:11`. No supplied authority or
  command transcript establishes that creating this topology was separately
  qualified. Full protocol compliance of that later sequence is therefore
  inconclusive and cannot repair the earlier failed gate.
- **Disposition:** `accept`; `local correction`; blocking now. After the plan
  correction is stable, Change Execute should add direct selector-precedence and
  absent-selector cases, configure an allowed selector before the successful
  fixture path, correct the affected evidence claims, and run a fresh
  representative outbound observation. No resolver service, duplicated
  production decision layer, or roadmap work is justified.

## Stage 2 route and acceptance status

One correction batch is required: owner-approved Change Update -> Plan Review
-> Change Execute -> originating Change Review. The update must resolve
CR-S1-004's protected presentation contract; execution must correct CR-S1-005's
test and evidence gap and repeat only invalidated proof. Human Acceptance 1
remains closed. No acceptance, correction authority, source mutation,
publication, completion, or release effect is inferred.

## Approved correction delivery

- **CR-S1-004:** Corrected. Operations and Governance now make the final
  response the transferable handoff-only boundary and allow transient progress
  solely when higher-priority runtime instructions require it. Getting Started
  and focused assertions agree. Safe push and exact-ref verification remain
  mandatory before that final response.
- **CR-S1-005:** Corrected. The focused Git fixture now proves the three-selector
  precedence, explicitly demonstrates that a sole `origin` with no selector
  resolves no publishing destination, and configures an allowed selector before
  its successful publication path. Automated Evidence 1 is no longer overstated.
- **Complexity:** No resolver service, wrapper, controller, duplicated canonical
  procedure, new permission, or roadmap effect was added.
- **Acceptance:** Human Acceptance 1 remains pending the originating Change
  Review. Correction execution does not infer owner acceptance.

## Bounded review of approved correction

- **Entry:** Automatic return from Change Execute at
  `c95af96fbd16146ef8cf83d4cef19f103bbf1d15`.
- **Coverage:** Bounded and context-integrated. Review covers the corrected
  presentation boundary, publishing-selector fixture, distribution archive,
  evidence claims, and dependent acceptance wording.
- **CR-S1-004:** Resolved. The final response is directly transferable and
  handoff-only; higher-priority-required progress may precede it without being
  part of that final response. The exact checkpoint still must be pushed and
  verified first.
- **CR-S1-005:** Resolved. The focused fixture faithfully distinguishes an
  unqualified sole-`origin` repository from configured publication, proves the
  selector precedence, and exercises downstream safe Git mechanics only after
  an allowed selector exists.
- **Validation:** Independent bounded review reran the focused five-file suite:
  24 tests passed and 0 failed. Strict OpenSpec validation and `git diff
  --check` pass; the distribution archive hash matches the recorded correction
  evidence.
- **New findings:** None. No roadmap effect or additional correction remains.

The corrected delivery is stable and ready for Human Acceptance 1. Acceptance
is not inferred from the owner's earlier correction approval.

## Human Acceptance observation — session `01a081de…`

The supplied session does not pass Human Acceptance 1. It produced a usable
final handoff naming remotely available `origin/main` checkpoint `423899d…`,
but it did not exercise the corrected automatic-publication path. The transcript
contains no publishing-selector lookup, `git push`, or independent
`git ls-remote` verification. It only read the existing `origin/main` tracking
ref before composing the handoff. The session also ran from an older `main`
checkout rather than the corrected change checkpoint, so it cannot validate the
corrected contract. This is an inapplicable acceptance observation, not a new
delivery defect. Human Acceptance 1 remains pending.

## Human Acceptance 1 — passed

The owner inspected the later successful outbound session and explicitly
directed “Ha pass. ocmplete.” Session
`01a081ed-3253-76d3-9ee0-92d93e39bcdc` resolved configured `origin`, verified
matching fetch and push endpoints and complete head mapping, established
fast-forward safety, performed an ordinary non-force push of exact checkpoint
`32802f94fd69c9d8aab1a8c99900a3ca223cf013`, independently verified
`refs/heads/main` at that same object ID, and returned a final handoff naming
the matching repository, ref, and checkpoint. Human Acceptance 1 passes. No
blocking finding remains.
