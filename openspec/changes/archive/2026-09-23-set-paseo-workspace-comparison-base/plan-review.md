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
[profile standard](../../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer)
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


## Corrected-plan automatic Review Preflight

Frozen plan: `dbd9c9949059434cabf78226383b8cb4f39f40dc`, tree
`6c0cbefe1f417f3b6986e519c6d5113a79432b27`, successor of correction base
`2352cce049d6c8dc5b048d6b0e4a3892f66b97b8`. Entry is automatic from Change
Update, not a new human-requested review. Fresh OpenSpec 1.8.0 preflight passed;
Git placement and clean frozen plan were verified. Status reports all four
artifacts complete, Apply reports nine unstarted tasks and ready. One Evidence
and Acceptance Plan, Automated Evidence 1–4, Human Acceptance 1 and one
Documentation Plan are present and mapped to delivery tasks.

Coverage: **effectively new**. The objective is narrower, but replacing external
metadata mutation with creation-owned branch-off changes the provisioning
contract, branch ownership, manual fallback and proof. The old review cannot
establish this mechanism by checking prose differences alone. Risk is bounded
to initial creation, exact identity and checkpoint, native independence and
truthful verification. Complexity falls because no writer coordination is
needed; uncertainty remains in native Windows execution, actual helper/daemon
creation and visible UI behavior. Source/prototype evidence supports feasibility,
not delivery. Reversibility is local plan correction; unexpected created resources
must be retained rather than deleted. Credible alternatives (argument-only
change, live patch, upstream setter, offline repair) are explicitly reconciled
against the narrowed outcome. Selected rigor: **Focused challenge**.

Automatic/effectively-new/Focused selects one isolated read-only Stage 1 for
this new frozen baseline. Current-session owner selection “astra medum” remains
applicable to this change's required review; no replacement choice was supplied.
Selected/requested configuration: `gpt-6-astra`, reasoning `medium`; actual
runtime identity independently unavailable. Agent
`/root/creation_only_plan_review` received a fresh contained packet without
conversation history, bound to the commit/tree above. It may inspect only and
cannot mutate, disposition, delegate or grant lifecycle authority.

Presiding direct checks: all nine original provisioning scenario titles remain
in the complete renamed/modified requirement, with explicit changed new-branch
conditions; three new scenarios add refusal/native/race coverage. ADDED
comparison requirement has six scenarios. Structured Show recognizes ADDED,
MODIFIED and RENAMED; strict validation passes. `skip_specs` remains absent.
Current main changes different writing requirements, not the provisioning owner.
No accepted spec was mutated and no archive operation was performed.

Evidence reuse was checked against the archived workspace evidence and its
findings: terminal partial/inconclusive automatic-wrapper creation remains
unproved, and earlier waiver does not transfer. The revised plan requires fresh
native OS creation and limits inherited results to their unchanged claims.
Unrelated provider auth/reviewer, release and full lifecycle reruns are excluded;
platform transport and short destination checks cover the affected boundaries.
Local links resolve and whitespace checks pass. Review result remains pending
Stage 1 and presiding Stage 2; no delivery evidence is marked complete.


## Corrected-plan Stage 1 and presiding Stage 2 result

Isolated reviewer `/root/creation_only_plan_review` returned **no material
findings** against frozen plan `dbd9c9949059434cabf78226383b8cb4f39f40dc`.
It inspected every plan artifact and directly affected accepted requirement,
helper, lifecycle guidance, archived evidence and installed Paseo implementation.
The reviewer made no edits. Selected and requested configuration matched Astra
medium; actual runtime identity remained independently unavailable.

Stage 1 confirmed creation-owned initial metadata, read-only verification,
qualified local ref/checkpoint, absent branch, suffix/moved-base refusal, manual
creation verification, legacy reuse exclusion and independent native Git entry.
It independently compared all accepted provisioning scenarios and the evidence
reuse limits. The presiding Stage 2 rechecked those conclusions against the
actual artifacts and current source rather than treating the advisory result
as authority.

Additional branch-naming challenge: installed
`server/server/paseo-worktree-service.js:167` marks branch-off worktrees eligible
for first-agent naming. Pending metadata alone does not prove a rename on this
workflow. `worktree-session.js:367` schedules it only with creation-time
`firstAgentContext`; public CLI workspace creation supplies source/title only.
`agent/create-agent-lifecycle-dispatch.js:10–17` returns without worktree creation
when an ordinary existing-workspace agent request has no worktree target. No
rename trigger was found on the planned separate-session entry path. Retain
native provider destination identity observations; do not add a private metadata
write or claim all Paseo agent-creation modes equivalent.

Stage 2 disposition of original Review Finding 1: **resolved for the corrected
creation-only scope**. The external metadata writer has been removed from the
plan, not declared safe. Legacy repair and upstream changes are excluded by
owner Direction. The new method keeps Paseo optional and does not replace
Operations' native branch/worktree creation. The existing requirement is
explicitly revised, so accepted semantics are not bypassed by an additive-only
delta. No new findings require another correction or review cycle.

Evidence preview: Automated Evidence 1–2 cover changed command/identity/failure
and native-independence risks; Evidence 3 requires native Linux and Windows
helper/daemon creation, new argument transport and short Codex/Pi destination
observations with exact-claim reuse; Evidence 4 covers affected guidance and
registered tests. The small Git fixtures protect real lineage behavior. No
new test framework, full four-cell lifecycle, provider-authentication or
unrelated release rerun is justified. Human Acceptance 1 remains a distinct
visible Changes-pane observation after independent delivery review. Missing
host access remains unproved delivery evidence, never an inferred pass.

Final checks: fresh OpenSpec 1.8.0 preflight, complete schema artifacts,
nine unchecked tasks, absent skip_specs, recognized rename/modify/add deltas,
direct archive-applicability comparison, strict validation, local links and
whitespace all pass. The reviewed four artifacts remain byte-identical to the
frozen plan. Only this review record changes in the review successor. Main's
unrelated writing-rule differences and existing shared test/guidance overlap
must be rechecked during delivery; they do not invalidate this planning result.

Result: **stable plan; ready for separately authorized Change Execute**.
No implementation, native Windows run, provider session launch, UI acceptance,
publication or completion occurred in this review. Prior checkpoints remain
preserved. The review successor records this conclusion without altering the
frozen plan or marking any delivery task complete.

Communication reconciliation for this review: the assessment and owner result
were rewritten around optional Paseo creation, preserved Git-only operation and
what the new tests must prove. “Resolved” explicitly applies only to the
creation-only scope. Exact checkpoints, evidence labels, source guards,
limitations and implementation-authority boundary were retained. No ambiguity
was resolved by dropping a condition.

## Owner-approved correction packet: restore support and exact session transfer

Current Direction on 2026-09-22 directly qualifies Change Update through
Governance. It names this change, workspace `wks_7445f24e63ad0460`, canonical
branch `change/set-paseo-workspace-comparison-base` and required checkpoint
`c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`. The owner explicitly approves:

1. Push and verify the exact outgoing handoff commit; fetch the named branch
   and verify the referenced commit before incoming availability/provisioning.
2. Restore workspace creation for existing Git branches. Correct comparison
   metadata in newly created workspaces is the only creation behavior change.
3. Do not repair existing workspace metadata; incorrect comparisons there
   are acceptable.
4. Require the actual Paseo-bound agent session in the branch workspace before
   governed mutation at every lifecycle stage; provision and hand off when
   needed, with no command-cwd substitution.

The same Direction explicitly preserves the installed Paseo 0.8.0 constraint:
checkout-branch rejects `--base` and records the checked-out branch as base.
No correction artifacts had been edited at entry. Prior review stability is
superseded for the changed contract; it is not evidence that these corrections
are already delivered. Execution was unfinished at the required checkpoint.

Changed protected meaning: restore existing-branch eligibility and success
obligation, extend actual session admission beyond initiation, and require
exact outgoing publication/incoming fetch ordering. Preserved meaning: native
Git independence, exact refs/history, one-shot creation, bounded read-only
reconciliation, no retry/cleanup after ambiguity, manual syntax honesty,
legacy reuse without repair, no provider launching and separate acceptance.
The existing-branch mechanism remains unresolved and must return to Plan Review;
no implementation choice or authority expansion is inferred to conceal it.

Scope and authority: the exact owner correction authorizes edits to existing
proposal.md, design.md, tasks.md, specs/governed-work/spec.md, planning-handoff.md,
plan-review.md and evidence.md in this change. Reconcile direct delivery owners
and invalidated proof in those plans; edit no implementation, accepted spec,
roadmap or generated integration. It authorizes the correction successor and
exact outgoing checkpoint push/verification to canonical origin. No repeated
artifact approval is required. The route is Change Update then automatic Plan
Review; execution remains suspended until stable-plan and execution gates pass.

Validation and dependencies: OpenSpec 1.8.0 fresh healthy ordinary preflight,
structured artifact/task discovery and Show, direct comparison of complete
accepted scenarios, strict validation, local links and whitespace. Relevant
source dependencies are the workspace helper, Git placement/session verification,
Operations/Harness/lifecycle consumers, tests and inventory. New transfer and
all-stage placement proof plus existing-branch success remain delivery work.
Current session placement was independently corroborated by Paseo agent inspect,
workspace inventory, initial cwd and PASEO_AGENT_CWD. Named-branch fetch returned
the exact clean starting commit. No workspace or metadata mutation was needed.

This is an exact same-change correction; it introduces no roadmap outcome or
adopted improvement. Earlier reviewed/published commits are relied upon and
must remain reachable. Use one linked update successor, not amendment of the
execution checkpoint. The unresolved technical constraint is a Review input,
not an Update-owned investigation or a request to reconfirm approved scope.

## Automatic Plan Review return: existing-branch mechanism unresolved

Entry is automatic from the owner-authorized Change Update. Frozen correction:
`92654f52ef0513d6c5531ac7fdb3ca02c539dfc3`, tree
`296d54bc60124042a4ed0f1d1cfa1a212f57c06c`, direct successor of
`c67bdd7d846a6a348bf0c3ed5c87e93fd3a2842e`. The prior independent plan baseline
is `dbd9c9949059434cabf78226383b8cb4f39f40dc` with its stable result in
`1a7e8ee1`; that result does not establish stability of this changed contract.
The seven-path correction packet is in planning-handoff.md. Review changes only
this record and preserves the frozen correction in a linked update successor.

### Complete-plan readiness result

Fresh ordinary OpenSpec 1.8.0 preflight passed at the frozen correction: healthy
Doctor, exact branch, registered non-primary worktree and clean HEAD. The current
Paseo session remains in workspace `wks_7445f24e63ad0460`, with actual startup
placement and PASEO_AGENT_CWD already independently corroborated at entry.
Status selects the same four complete repo-local artifacts. Apply reports ready,
12 tasks, two complete and ten pending. Proposal contains one Evidence and
Acceptance Plan with stable Automated Evidence 1-4 and Human Acceptance 1 labels;
design contains one Documentation Plan. New documentation and proof obligations
map to the task ledger, and no acceptance/review lifecycle action is a task.

Review directly compared the full placement and provisioning delta bodies to
the accepted owners. All four placement and nine provisioning scenarios remain;
their authorized session/creation changes are explicit. Totals are six and
fourteen. The two additions collide with no accepted title; rename plus modify
preserves the provisioning owner. Structured Show and strict validation agree.
skip_specs remains absent. Link/whitespace checks pass. The retained evidence
is bounded to prior tested behavior; wrong-base existing-branch refusal is no
longer proof of the required creation outcome. No implementation or accepted
spec changed during Update. Local state and packet scope show no inseparable
concurrent overlap.

Readiness result: **blocked on the existing-branch comparison mechanism**.
Artifact completeness and CLI Apply readiness are structural facts. Design
explicitly lacks a method satisfying a required supported creation route, so
planning cannot treat the gap as a deferrable implementation question or declare
stability. The owner requires preserving this uncertainty rather than removing
existing-branch support. Stage 1 rigor/mode selection and reviewer dispatch are
not entered while this readiness condition fails; no new isolated review or
substantive passing result is claimed.

The preserved constraint is precise: installed Paseo 0.8.0 checkout-branch rejects
`--base` and records the checked-out branch as base. Branch-off creates a new
branch and cannot safely substitute for the existing branch. Existing workspace
metadata repair and Paseo source changes remain outside approved scope. This
review does not claim exhaustive impossibility of every compliant mechanism.
The user supplied the constraint and asked to preserve it; this run performs
no new compatibility experiment and invents no resolution.

Next eligible action: Plan Review qualification of a compliant creation-time
mechanism for existing branches, followed by a qualified Change Update packet
and return to Plan Review if design realization changes. The four corrections
are already approved and must not be submitted for the same approval again.
Until a mechanism is qualified, execution stays suspended. No acceptance,
completion or workspace repair is authorized by this result.

The owner-facing result was rewritten from a generic review failure to the
concrete distinction: corrections are recorded, but existing-branch comparison
setup remains unresolved. Exact checkpoint, route, uncertainty and authority
conditions were retained after the rewrite attempt. This record is the durable
review return; the final outgoing successor is published and independently
verified under the owner's explicit instruction before its handoff is issued.

## Approved Option B: existing-branch comparison exception

The owner answered "approve" to the recommendation to preserve existing
branches/checkouts and accept inaccurate comparisons in their Paseo workspaces.
This supersedes the existing-branch comparison obligation and the associated
readiness blocker recorded above; it does not change the installed Paseo facts.
Immutable correction base: `884e11bfb50a183bb1e68ce3ea0410594bce6f58`.

Qualified changed meaning: new-branch branch-off retains exact default comparison
verification; existing-branch checkout and qualified local-directory attachment
require exact identity/checkpoint but no comparison-base accuracy or readback.
Preserve checkout/branch/history and report the accepted comparison limitation.
No deletion/recreation or metadata repair is authorized. Installed checkout-
branch rejecting --base is compatible with this result: do not pass --base.
A qualified existing registered non-primary checkout may receive a local workspace
record; unexpected occupancy, primary checkout, duplicate or dirty/ambiguous state
still stops. Attachment never grants ownership transfer or later deletion.

Preserved scope: native independence, exact outgoing publication/incoming fetch,
all-stage actual Paseo session placement, one-shot bounded reconciliation,
manual syntax honesty, no provider launch, no roadmap effects and separate
execution/review/acceptance gates. Paths: existing proposal, design, tasks,
specs/governed-work/spec.md, planning-handoff.md, plan-review.md and evidence.md.
The approved sequence is Change Update then Plan Review. Earlier exact outgoing
publication authority remains applicable. This approval does not start execution.

Stage 2 accepts this exact owner decision as a same-change scope correction.
It resolves the missing comparison mechanism by removing that obligation only
for existing branches, not by claiming the mechanism exists. Public CLI help
supports checkout-branch and local isolation/path syntax. Early native live tests
must establish actual attachment and retained-checkout behavior; helper fixtures
alone do not establish it. Prior branch-off evidence remains scoped to new branches.
Update validates full delta applicability, structured OpenSpec 1.8.0 output,
artifact coherence, links and whitespace, and returns the complete plan to Review.
