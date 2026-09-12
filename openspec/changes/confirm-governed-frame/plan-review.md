# Plan Review

## Status and provenance

Plan stability is blocked pending confirmation of the correction batch below.
No implementation or Human Acceptance has occurred.

The owner returned an External Governed Work Packet for `osgk-plan-review`
Stage 1 at `b7a422c0bc57044d0ef1da8519ec055815346586`. Local HEAD and the
independently queried `origin/change/confirm-governed-frame` match that exact
checkpoint; the worktree was clean before this record. Its parent,
`f176e039a6f327f706429675618e16fa91f5e0df`, is the roadmap/context baseline,
not a previously reviewed plan. The plan has no prior independent review baseline.

The external assessment is reused as completed advisory Stage 1 work. It
reports prior architectural conversation in its context and is not an internally
isolated review. No internal reviewer is dispatched. Its model and reasoning
identity are unavailable. Local Stage 2 remains with the presiding agent.

Coverage is new; rigor is Deep challenge: session applicability, authority,
storage recovery, checkpoint provenance, and legacy contract compatibility
interact consequentially. The plan is reversible and bounded to one adapter,
but passing structural checks cannot resolve these semantic and architectural
uncertainties. Several smaller storage and association arrangements are credible.

OpenSpec 1.8.0 compatibility preflight passed with healthy Doctor; Status reports
all four schema artifacts complete in the intended repo-local change; strict
validation passed. The full existing task ledger remains unchecked. Local
`show --json --deltas-only` succeeded. The three deltas are additive; no MODIFIED
scenario omission was found, but additions do not resolve the accepted-owner
conflicts in Findings 4 and 5. Structural completeness does not establish stability.

## Stage 2 findings and proposed correction

Each finding is accepted as a blocking defect, with response class `plan
correction`. The proposed remedy batch is pending owner confirmation because it
changes settled storage and association decisions and makes compatibility
contracts explicit. The earlier approval to author the original plan does not
select these replacement decisions.

### Review Finding 1 — Bind one confirmation exchange

The external reviewer identified that record revision and message identity solve
different problems. Local design Decisions 1–3 confirm that an input reference
or digest and compare-and-swap revision are specified without a full exchange.
Repeated identical messages and steering after preparation can invalidate the
result without a competing record write. This affects authority pauses and
revocations, not merely retry formatting.

Proposed remedy: the agent declares a distinct input occurrence, including each
steering message and repeated identical text. Preparation returns a token bound
to that occurrence, the prior record revision, canonical source identities and
observation identities. Submission must match that context. Once the agent
observes newer input it supersedes the pending exchange before consequential
reliance. An exact submission retry returns the existing result; a conflicting
retry fails; identical text at a new occurrence requires new qualification.
Code verifies declared consistency, not whether the declaration is the host's
newest input. The agent retains responsibility for noticing steering and
rechecking applicability before consequential work. Prior state stays an
inheritance candidate until qualification succeeds.

### Review Finding 2 — Qualify storage permissions honestly

The prior probe used temporary storage under unrestricted execution. The
committed account does not preserve an exact probe pathname or establish Git
common-directory writes under a workspace sandbox. No contrary local failure
was observed; the external sandbox compatibility concern is not a tested local
failure. No new synthetic probe was run for this assessment.

Proposed remedy: replace Git-directory session storage with a private session
directory under the supported environment's temporary runtime location,
partitioned by user, repository/worktree, Codex thread and Paseo agent. Validate
ownership, restrictive permissions and safe path handling; refuse unsafe paths
or unavailable ordinary access. Do not change sandbox settings or request
recurring escalation as part of the capability. State may disappear on cleanup
or restart: resume adopts surviving state only after requalification, and lost
state triggers reconstruction or a truthful stop with dirty work preserved.
Before the corrected plan is declared stable, qualify the exact selected
location, ordinary permissions and actual launch path with a bounded disposable
check; unrestricted success must remain explicitly limited to that environment.

### Review Finding 3 — Recover checkpoint association from Git alone

Decision 4 and task 4.2 require an untracked association record without deciding
whether it is mandatory evidence or disposable duplication. Successful commit
creation followed by failed bookkeeping is not covered. Either ambiguity affects
recovery of the promised durable checkpoint.

Proposed remedy: remove the sidecar. The explicit commit trailer identifies the
frame blob at the fixed project-owned path; verification reads the commit and its
tree. This is an observable association, not authentication of semantic authority.
An ordinary commit inheriting a snapshot without the marker is unverified. A
successful commit remains a real commit even if later session bookkeeping fails;
recovery inspects and verifies that exact commit instead of recreating it.
Cover absent runtime state, inherited snapshots, post-commit bookkeeping failure
and exact retries in one bounded temporary-Git test sequence. No notes, extra
refs, receipt commit or cache is required.

### Review Finding 4 — Separate common definitions from consumer contracts

Local `manifest.mjs` fixes contract 1.0.0, the v1 report, operation applicability
and current-invocation freshness. Accepted requirements also restrict first-slice
suppliers and unsupported operations. Simply appending Git/session definitions
can break validation or silently expand the old consumer.

Proposed remedy: one versioned shared definition source with explicit consumer
selections. Keep the existing Plan Review v1 consumer's admitted fields, order,
diagnostics, unsupported-operation behavior and fresh-only production inputs.
Give frame confirmation its own bounded observation contract/selection, including
Git/session bindings, without requiring a change identity or masquerading as
Plan Review Preflight. Generate compatibility views from that source; do not
author a second catalog. Modify affected accepted-owner delta requirements to
scope legacy restrictions to their consumer while preserving every applicable
scenario. Regression proof compares the existing v1 behavior and the new
selection, without creating a general policy engine.

### Review Finding 5 — Retain a complete compatibility projection

Accepted `Phase-first operating-mode routing` requires phase, lifecycle gate,
mode and trusted checkpoint. The proposed envelope does not locate every value.
An embedded Update can retain its parent phase, so action ID is insufficient.

Proposed remedy: retain agent-qualified phase, lifecycle gate and mode in the
session envelope's compatibility metadata, with their provenance. Retain the
trusted checkpoint as a qualified reference distinct from fresh observed HEAD.
Project those values together with core target/authority/relationships and
session decisions into the complete existing Governance view. The renderer only
formats supplied values; it does not infer phase, gate or authority. Durable
snapshots retain the qualified compatibility context needed to explain the
committed effects; temporary decisions and return status remain session data.
Reconcile the accepted requirement explicitly, preserving its behavioral
scenarios and the owner preference for one active action without nested phases.

## Combined impact, alternatives and authority

The outcome remains roadmap Item 1: one useful Codex/Paseo path with structured
continuity, canonical rules, root frame association and a visible rendered
footer. No roadmap sequencing, Pi migration, second adapter, hook, general
runtime, transition implementation or execution permission is added.

A disposable reconstruction command is smaller but omits continuity and durable
association. A trailer plus committed snapshot is a smaller complete association
than the original sidecar arrangement and is preferred. The input exchange and
compatibility projections earn their cost by preventing concrete stale-authority
and existing-consumer failures; they are not separate delivery outcomes.

After exact confirmation, Change Update will revise only the existing proposal,
design, tasks and three delta specifications, plus this review record. Storage
qualification is bounded disposable evidence, not installation or production
configuration. Reconcile documentation, recovery, privacy, supplier contracts,
Automated Evidence and Human Acceptance in those owners. No accepted specs or
roadmap files are changed during planning. Repeat exact-version validation and
direct scenario comparison, then return automatically to Plan Review for bounded
reassessment of all changed effects and invalidated assumptions.

The published predecessor is preserved. This assessment starts one local
consolidated successor for remaining planning corrections; no publication is
authorized by the inbound packet. Subsequent safe same-run writes amend that
successor under the ordinary publication and dependency checks.

## Evidence limitations and source preservation

The external reviewer inspected source and official documentation but ran no
local OpenSpec commands, probes, tests or installation checks. Its documentation
claims do not independently prove installed host behavior. No fresh-context
independence or runtime verification is claimed. Local inspection verifies the
identified plan ambiguities and fixed manifest coupling, not implementation
failures in an unbuilt feature.

Actual model-context delivery and assistant-footer visibility still require
genuine supported-client observations; assembled bytes and renderer unit tests
cannot substitute for them. Existing dispatch/updater and distribution ownership
remain acceptance dependencies. The evidence/acceptance preview cannot pass
until the corrections are reconciled; no Human Acceptance is asserted.

Source-preservation result: this normal owning record retains the external
packet's five labeled findings, mechanisms, consequences, alternatives,
limitations, proposed remedies and local dispositions, including its narrower
support for file persistence and its rejection of unnecessary harness expansion.
Together with the unchanged inspected plan, these preserve the decision-relevant
reasoning without a separate packet copy or transcript archive. The source is
the owner-supplied External Governed Work Packet bound to `b7a422c`.

The record and owner briefing received a same-context rewrite for practical
clarity. Finding labels, qualified limitations, authority and checkpoint identity
were retained; design changes remain proposals pending confirmation.

## Owner confirmation and Change Update result

After a plain-language review of each finding, the owner refined the minimum
solution and then directed: “Approve all these updates.” That exact approval
covers the five-finding correction, the following clarified protected meaning,
and the Change Update-to-Plan Review sequence. It grants no execution authority.

- Frame confirmation is agent-invoked at the beginning of every governed
  response. If the agent observes intervening owner input or contradictory
  consequential evidence, it reconfirms affected meaning before reliance. The
  first slice does not add a host message protocol or claim automatic newest-
  input detection.
- Every governed checkpoint takes the confirmed frame as required input and
  commits the root frame snapshot. Git supplies the commit-to-file association;
  no sidecar, trailer, note, or extra ref is required. File presence alone does
  not authenticate that an arbitrary commit followed Governance. A separately
  invoked governed checkpoint action remains a later candidate; this plan
  establishes its input boundary in the existing checkpoint procedure.
- The advisory qualification pilot may be replaced. The corrected plan retires
  its fixed v1 report and inventory, reuses useful suppliers, and creates one
  owner-readable fact catalog with explicit consumer selections. Plan Review
  behavior and safe failures remain required; the pilot wire format does not.
- The frame retains the current action and authorized governed sequence,
  including predecessor-supplied conditions, required returns, stops and
  provenance. Compatibility context retains the qualified lifecycle gate,
  phase, mode, scope and trusted checkpoint needed by current Governance.
- Each confirmation run produces a visible header; control return produces the
  footer. Both are deterministic projections of supplied qualified meaning and
  observations, and neither is storage or authority.

Change Update revised the existing proposal, design, tasks, and three delta
specifications. It removed the proposed checkpoint sidecar and trailer, changed
live storage from the Git common directory to a private temporary runtime
location, added missing-state recovery, replaced the pilot compatibility
requirement with an explicit breaking migration, added the current-action and
inherited-sequence contract, and added header rendering and placement.

The bounded storage check created a disposable directory and file under `/tmp`,
verified modes 0700 and 0600, read and updated the file through separate shell
processes, and removed both. It passed under the actual current unrestricted
execution profile without escalation. This supports the selected location for
the disclosed environment; it does not predict behavior under a different
sandbox or prove resume, compaction, context delivery, or visible rendering.

The corrected minimum retains one YAML action, one small fact catalog, one
session record, one root frame snapshot, the existing checkpoint procedure, and
one header/footer renderer. The disposable reconstruction-only alternative
still fails the accepted across-turn and governed-commit outcome. The removed
sidecar, marker, host-input protocol, and pilot wire compatibility have no
current requirement that earns their cost.

## Bounded Plan Review return

The Change Update return is bounded: it changes only the seven existing plan
and review artifacts named above, implements Review Findings 1–5 as one approved
batch, and preserves the roadmap objective, supported Codex/Paseo environment,
single-change boundary, authority model, direct-entry fallback, and stop before
execution. The owner-directed pilot retirement is the only breaking behavior.
No implementation, accepted specification, roadmap, installation, harness, or
consumer was changed.

All five findings are resolved in the corrected plan:

1. The beginning-of-response invocation and observed-steering recheck define
   the minimum current-input contract while disclaiming host-level detection.
2. Temporary runtime storage replaces the unqualified Git-directory location;
   its bounded permission probe passed under the disclosed unrestricted profile,
   with other profiles remaining an execution-time applicability limit.
3. The sidecar and marker are removed; the checkpoint procedure requires the
   confirmed frame and verifies the root snapshot in the commit tree.
4. All eight accepted pilot requirements are explicitly removed with reason and
   migration, and four replacement requirements define one catalog, consumer
   selection, provenance, semantic limits, and generated projections.
5. The frame and compatibility context now retain current action, inherited
   authorized sequence, lifecycle gate, phase, mode, scope, and trusted
   checkpoint; the renderer receives these qualified values and produces both
   header and footer.

Archive applicability passed by direct comparison. The delta removes every one
of the accepted `governance-action-qualification` requirements by exact title,
so no accepted scenario is silently omitted; each removal has a reason and
migration. Four replacement requirements carry forward the useful read-only,
fail-closed, provenance, semantic-separation, supplier-reuse, and deterministic-
generation behavior without preserving the pilot wire contract. The other two
capability deltas remain additive and conflict with no accepted scenario.
OpenSpec 1.8.0 Show reports the complete operation inventory and strict
validation passes.

The proof plan is proportionate. Automated Evidence 1 checks structure,
identity, revision and recovery without claiming host message detection.
Automated Evidence 2 checks real YAML assembly, model-context delivery and the
two fact consumers. Automated Evidence 3 checks the required frame input and
committed blob without inventing authentication. Automated Evidence 4 checks
header/footer projection while reserving visible placement for real use.
Automated Evidence 5 covers the deliberate pilot migration and packaging.
These groups protect distinct observable boundaries and reuse existing test
apparatus where faithful.

Human Acceptance remains correctly outstanding. Human Acceptance 1 asks the
owner to observe beginning-of-response confirmation, inheritance,
requalification, no incidental tracked write, committed frame provenance, and
the visible header/footer in Paseo. Human Acceptance 2 covers lost state,
changed HEAD, available resume/compaction behavior, unsupported adoption, and
truthful recovery. Neither can be inferred from planning or automated checks.

Plan Review therefore marks the corrected plan stable and Apply-ready at the
final checkpoint reported in the handoff. Stability grants no execution authority. The
next eligible action is Change Execute only after separate exact owner direction
for this unchanged plan.
