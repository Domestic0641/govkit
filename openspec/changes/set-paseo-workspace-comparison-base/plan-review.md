# Plan Review

## Entry and checkpoint

Automatic entry from Change Initiate on 2026-09-22. The owner authorized
planning and review, not implementation. The exact first-plan target is
`70ec8b82bfa5a859ba08fe1aeab6a5f16fcad61c`, tree
`466ee1935580e6fd0dee0f456c9e98a141afa413`, based on
`ecf064ca3e50362d62b4f1153563e1667de2f296`. No prior reviewed plan exists.
The [producer packet](planning-handoff.md) supplies lineage, authority,
changed paths, evidence dependencies and limitations; it does not select rigor.

Repository `/home/ubuntu/Dev/openspec-governance-kit`, canonical branch
`change/set-paseo-workspace-comparison-base`, and registered worktree
`/home/ubuntu/.paseo/worktrees/2zzjpg1o/set-paseo-workspace-comparison-base`
were verified by ordinary preflight. Entry was clean. Only this record may
change during review. Publication policy remains balanced; no remote consumer
or publication is needed. This record is a linked successor contribution to
the plan checkpoint, preserving the exact plan identity used by Preflight.

## Independent complete-plan readiness

Preflight used OpenSpec 1.8.0, fresh healthy ordinary diagnostics, structured
Status, Apply Instructions, Show deltas, and strict validation. It checked
the actual schema-reported proposal, design, tasks and
`specs/governed-work/spec.md`, not just the producer's summary.

- Status: `isPlanningComplete: true`; all four artifacts done; repo-local
  action context and allowed edit root agree with this worktree.
- Required sections: one Evidence and Acceptance Plan in proposal, one
  Documentation Plan in design. Labels Automated Evidence 1–4 and Human
  Acceptance 1 are sequential, unique and fully stated.
- CLI ledger: eight delivery tasks, zero complete. Each has an identifiable
  delivery result. Documentation actions map to tasks 3.1 and 3.2; test
  registration maps to 2.3; evidence preparation maps to 3.3. No later lifecycle
  gate is a delivery checkbox.
- Archive applicability: Show reports one ADDED requirement with seven
  scenarios. Direct accepted-owner comparison confirms no title collision,
  overwritten requirement, lost accepted scenario, removal or rename. Existing
  creation/reuse, generic placement, and manual fallback remain intact;
  comparison setup applies only to helper apply. `skip_specs` is correctly absent.
- Strict validation and whitespace checks pass. Change-local file links
  resolve. The producer's writing reconciliation identifies all artifacts.

Readiness result: **ready for substantive review**. This establishes neither
plan stability nor delivery correctness.

## Coverage, rigor and mode

Coverage is **new**: there is no prior independent plan review. Factor evidence:

- Scope: one helper postcondition, creation and reuse, one additive requirement,
  associated verification and documentation; effects and dependencies are named.
- Risk: writing external runtime metadata could lose unrelated values or
  falsely report success; exact Git state and read-only modes must remain safe.
- Complexity: a small adapter composed with existing creation, with real
  linked-worktree path handling and two observed metadata versions.
- Uncertainty: private metadata compatibility, concurrent writers, consuming
  the qualified-primary-default invariant, and visible UI refresh need scrutiny.
- Reversibility: local comparison fields can be restored after identity checks;
  no planned Git-history rewrite or broad migration.
- Invalidated claims: existing identity checks do not prove comparison setup;
  old exploratory backend observations do not establish new delivery or UI proof.
- Alternatives: public base/setter composition is smaller if supported;
  inspected checkout-branch syntax does not offer branch-off's base option.
- Direct provability: focused tests can prove adapter behavior, while actual
  Paseo readers and owner UI observation are separately required.

Selected rigor: **Focused challenge**. Metadata compatibility and preservation
assumptions warrant more than narrow Verification; the bounded, reversible
scope does not require Deep or Adversarial review. Automatic/new/Focused
selects one isolated read-only Stage 1 under the shared review rule.

## Reviewer selection and dispatch

The controlling design contains no `Isolated Stage 1 reviewer` choice, and
the supplied owner continuation names none. The
[profile standard](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer)
requires an exact owner-selected model and reasoning level before dispatch.
The owner was asked to select a pair; `gpt-5.6-sol`, reasoning `high`, was
recommended. All supported models (Luna, Terra, Sol, Astra) allow low, medium,
high or xhigh reasoning. No choice is inferred from that recommendation.

- Owner selection source: subsequent exact Direction, “astra medum,” interpreted
  unambiguously as Astra with medium reasoning.
- Selected configuration: `gpt-6-astra`, reasoning `medium`.
- Requested runtime configuration: `gpt-6-astra`, reasoning `medium`.
- Actual runtime identity: independently unavailable; the dispatch request
  and reviewer self-report do not prove actual runtime identity.
- Contained packet: frozen against plan `70ec8b82` after fresh placement,
  unchanged-artifact and strict-validation checks at `4d3b86fd`.
- Stage 1: one fresh-context read-only agent, `/root/comparison_plan_review`,
  dispatched without conversation history; returned one finding and terminated.
- Stage 2: finding accepted below; plan is not stable.

The dispatched packet included the four plan artifacts, relevant accepted
requirements, direct helper and metadata-reader evidence, and the risk map.
It excluded the authoring conversation and unrelated branch history. This
continued the same automatic review episode. No implementation or acceptance
was authorized, and no second reviewer was dispatched.

## Review Finding 1: Metadata preservation lacks a qualified write boundary

Source: isolated Stage 1 against plan `70ec8b82`. The reviewer found that the
design's required quiet write interval is not established by workspace identity
reconciliation. Installed Paseo 0.8.0 can schedule background metadata writes
after creation; a helper write can overwrite one even when readback succeeds.

Primary evidence, independently inspected by the presiding reviewer:

- Installed server `dist/server/server/worktree-session.js:366–395` schedules
  background setup with `setTimeout` after creation. Its setup path calls
  `resolveWorktreeRuntimeEnv` around line 535; setup can also be requested for
  an existing workspace at lines 445–470.
- `dist/server/utils/worktree.js:463–472` obtains a port asynchronously and can
  then write runtime metadata.
- `dist/server/utils/worktree-metadata.js:196–213` reads and replaces the
  metadata object; its writer at lines 273–279 uses rename without coordination
  with the proposed helper.
- The installed public `paseo workspace --help` exposes setup, create, list,
  rename and archive, with no comparison-base setter. The inspected inventory
  route establishes workspace identity, not exclusion of metadata writers.

Confidence: source-supported concurrency capability. Neither reviewer reproduced
an actual lost update or claimed exhaustive impossibility of every safe approach.
No live metadata, daemon, workspace or Git history was changed during review.

### Stage 2 assessment and disposition

Disposition: **accept**. Governing response: **plan correction**, blocking now.
The exact protected claim is preservation of unrelated workspace metadata during
automatic creation and reuse. The design acknowledges the race but defers the
compatibility condition to execution. Current source already shows that ordinary
post-create reconciliation does not establish the condition. Successful JSON
readback cannot detect an unrelated update that was overwritten before readback.

The minimum complete result remains one helper-owned comparison update with
preservation. A smaller implementation based on a delay, unchanged-file check,
or repeated readback is incomplete because it cannot exclude that interleaving.
A supported setter or a source-proven writer-free boundary would preserve the
outcome; adding a coordination service or modifying Paseo itself is not approved.
No safe concrete mechanism has yet been established within the inspected helper
and public command boundary. Do not weaken preservation to mark the plan stable.

Affected surfaces: design's metadata update and concurrency conditions;
Automated Evidence 2 and real-use applicability in the proposal; tasks 1.1–1.2
and 2.1–2.2. The delta's preservation guarantee remains the controlling outcome.
Any correction must define how both creation and reuse qualify the safe boundary,
their failure result, and focused asynchronous-setup evidence. The rest of the
plan remains intact: exact local refs, one-shot creation, read-only inspection,
Git history, default qualification, documentation ownership, additive spec,
and separate UI acceptance. No roadmap effects or packet adoption follow.

Authority and route: existing planning authority covers read-only investigation
and a same-outcome correction once its exact mechanism is qualified. There is
currently no complete correction packet to send to Change Update. A mechanism
requiring upstream/daemon changes, new coordination, expanded permission or
weaker preservation needs a new exact owner decision before mutation. Keep this
finding unresolved; return a qualified correction through Change Update and
bounded Plan Review when the missing mechanism is established. No implementation
is authorized.

## Evidence preview and result

Automated Evidence 1 (creation/reuse), 3 (real Paseo diff/history), and 4
(documentation/inventory) have clear claims and proportional methods. Human
Acceptance 1 correctly requires visible created/reused Changes-pane observations
after independent Change Review. They remain planned, not passed. Automated
Evidence 2 must cover the asynchronous runtime writer and a demonstrated safe
boundary; testing only detected source changes would miss this finding.

Stage 1 reported no other material findings. Stage 2 preserves that bounded
result without treating it as proof of implementation. Strict OpenSpec validation
still passes; structural validity does not resolve the concurrency defect.

Result: **not stable — blocked on an unqualified safe metadata-update mechanism**.
The sole next action is to resolve Review Finding 1's design boundary, then
qualify the exact correction and return through Change Update and Plan Review.
Preserve the frozen plan and earlier review checkpoints; this review result is
one linked `initiate:` successor containing only this record.

## Communication reconciliation

The same-context rewrite covered this record's readiness conclusion and owner
selection explanation for the owner and resuming reviewer. The result states
“ready for substantive review” instead of implying a validated plan is stable,
and directly names the missing model/reasoning choice. Required checkpoint,
configuration and evidence labels remain precise. The finding explanation was
rewritten around the concrete effect—overwriting Paseo's runtime metadata—rather
than abstract concurrency terminology. The owner-facing conclusion distinguishes
a completed review from a stable plan. No unresolved wording ambiguity changes
the stop or grants permission.


## Owner-directed correction: creation only, optional Paseo

This entry supersedes the prior unresolved-design conclusion for the corrected
scope; historical findings and checkpoints above remain immutable evidence.
The owner rejected a Paseo source change, then stated: “I am only concerned
about ensuring the workspacs created by ogsk are created with correct base...
if there are legacy incorrect ones i dont care about that.” The owner also
required native branch creation without Paseo, then explicitly directed:
“ok please proceed and ensure there is robust testing to ensure this works inw
ondows/linux and fo rpi and codex. but make thesting proportional to what has
not alrady been proven as working.”

Stage 2 disposition of Review Finding 1: accept the creation-time alternative
for correction. The confirmed outcome no longer includes legacy repair. The
public branch-off operation owns initial metadata writing; OSGK only verifies.
The demonstrated external read-modify-write race therefore need not be solved.
This does not claim live repair safe or dismiss the original finding.

### Qualified Change Update packet

- Target: the same standalone change; immutable correction base
  `2352cce049d6c8dc5b048d6b0e4a3892f66b97b8`.
- Changed protected meaning: new Paseo workspace creation delegates absent
  branch creation to public branch-off from the qualified local default;
  metadata is observed only; existing branch-only cases are ineligible for new
  Paseo provisioning; legacy repair is excluded; manual fallback matches.
- Preserved meaning: native Git-only branch/worktree creation, generic admission,
  platform launchers, exact naming/checkpoint, no duplicate/retry/cleanup,
  ordinary exact reuse, terminal source handoff, fresh destination, history and
  metadata preservation, no provider launch, no implementation authority.
- Evidence: inspected installed Paseo 0.8.0 branch-off code and the disposable
  creation primitive probe; full diff/two branch commits and exact base observed.
  This is feasibility evidence, not helper/daemon/UI acceptance. Prior archived
  platform/provider results may support only their exact unchanged claims.
- Paths: existing proposal, design, tasks, specs/governed-work/spec.md,
  planning-handoff.md and this record. Delivery surfaces include initiation
  guidance because its branch-precreation instruction must change; no source
  or accepted spec is edited during this correction.
- Validation/dependencies: exact OpenSpec 1.8.0 preflight, complete-plan checks,
  direct scenario comparison, structured deltas, strict validation, links and
  whitespace. Planned native OS creation and provider seam observations cannot
  be replaced by existing checkout-branch or primitive tests.
- Route: Change Update then automatic Plan Review. No roadmap effect, adopted
  packet, publication, execution, acceptance or completion. Prior relied-upon
  checkpoints remain intact; append an update successor.

This is an owner-confirmed narrowing and necessary mechanism correction of the
same usability result. It introduces no independent outcome or new architecture.
The existing planning authority plus exact subsequent Direction covers these
artifacts; no repeated per-artifact permission request is needed.
