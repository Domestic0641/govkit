---
name: osgk-change-review
description: Verify one completed OpenSpec delivery through context-integrated or isolated Stage 1 and presiding Stage 2, then resolve acceptance readiness.
---

# Review completed delivery

## Eligibility and inputs

- Use after Change Execute completes first delivery or a later correction, or
  for an exact owner request to review eligible completed delivery. Return
  incomplete execution to Change Execute and planning/strategy to their owners.
- Eligible human Feedback, Direction, comments, or a review request concerning
  completed delivery enters Change Review Stage 2 directly after Preflight
  preserves its source and qualified authority.
- For automatic entry, the frozen Execute result and scope packet are
  sufficient review-entry authority. Enter Preflight immediately without a
  new owner invocation; Change Review still performs its own eligibility,
  authority, overlap, baseline, and mode gates.
- Run Operations' structured OpenSpec diagnostics, `openspec status --change
  <name> --json`, then the installed Verify
  workflow's supported `openspec instructions apply --change <name> --json`
  context path. Use store discovery and `--store` only when applicable and
  supported; otherwise fail closed for a required store.

## Required context

- Read root `AGENTS.md`. When its managed kernel permits frame reuse, inherit
  the complete reliable frame without rereading Governance; otherwise read
  Governance's [frame and route procedure](../../../.openspec-kit/GOVERNANCE.md#establish-the-frame-once-and-process-later-messages-within-it)
  for review entry, authority, declaration, correction route, stops, and
  footer.
- Read the complete plan, stable Plan Review, roadmap trace, tasks, delivery,
  findings, evidence, history, dependencies, overlap, and delivery scope packet.
- Owner-operated external Stage 1 follows the [External Advisory
  standard](../../../.openspec-kit/standards/external-advisory.md) and Review's
  [external Stage 1 composition](../../../.openspec-kit/standards/review-and-response.md#compose-owner-operated-external-stage-1-work).
  **External advisory output:** For each supported material Stage 1 finding,
  follow Review & Response's remediation-ready rule: identify the affected
  delivery or plan surface and provide useful remediation realization when
  inspectable evidence supports it, without claiming Stage 2, routing, or
  mutation authority.
  Distinguish delivery defects, plan defects, and evidence gaps. Name affected
  and preserved delivery and proof, and the local check that could change the
  remedy. In an external return, put `# Executive Summary` immediately before
  the complete `# External Governed Work Packet`; both describe one finding
  set. Stage 2 records narrowing or rejection before remediation reuses it.
  For remote return, show the owner that summary and the entire exact packet
  preview; publish the complete packet without owner-only negotiation, as the
  shared External Advisory procedure requires. Do not end the remote-return
  interaction before showing the exact destination and asking the direct
  publication question. Conditional Issue closure waits for sufficient local
  preservation and the resulting work's stable terminal gate.
  Change Review retains Preflight, local and runtime evidence, Stage 2,
  acceptance, correction routing, records, and lifecycle authority.
  Before Change Review reports durable incorporation of returned external Stage
  1 work complete, it must record the source-preservation result required by
  Operations in `findings.md`, `evidence.md`, or its existing support-material
  decision. Without that result, Change Review remains incomplete. Retain
  material findings, remediation detail, preserved boundaries, proof and
  disposition reasons in `findings.md`, `evidence.md`, or existing change-local
  support so a later agent can continue without the return Issue.

## Consult when applicable

A listed reference is required when its stated trigger applies; otherwise do
not load it merely because it is listed.

- The review standard's [Preflight](../../../.openspec-kit/standards/review-and-response.md#preflight--scope-the-review),
  [Stage 1](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge),
  [Stage 2](../../../.openspec-kit/standards/review-and-response.md#stage-2--assess-decide-and-route),
  and [acceptance scope](../../../.openspec-kit/standards/review-and-response.md#scope-proof-and-acceptance-to-the-target):
  response classes, proof, readiness, and convergence.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Change Review's exploration ownership boundary and any protected-
  planning write triggered by Stage 2. When Stage 2's completed assessment
  would change protected plan meaning, use its
  [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning).
- **OpenSpec Explore:** Not owned here; Change Review uses its selected Stage 1
  verification mode and routes plan-changing investigation through Stage 2.
- The profile standard's [selection](../../../.openspec-kit/standards/isolated-agent-profiles.md#select-an-isolated-lifecycle-reviewer)
  and [truthful record](../../../.openspec-kit/standards/isolated-agent-profiles.md#validate-and-record-runtime-truth):
  isolated Stage 1 owner-choice validation and fallback.
- The change-boundary standard's [correction test](../../../.openspec-kit/standards/change-boundaries.md#decide-whether-a-correction-stays-in-this-change),
  plus the roadmap standard's [roadmap-impact taxonomy](../../../.openspec-kit/standards/roadmaps.md#decide-whether-a-review-response-changes-the-roadmap):
  delivery/plan boundary and bidirectional alignment.
- The [architecture rules](../../../.openspec-kit/standards/architecture-and-design.md#architecture-and-design),
  [documentation requirements](../../../.openspec-kit/standards/documentation.md#documentation-requirements),
  and [evidence completion rules](../../../.openspec-kit/standards/testing-and-evidence.md#observable-evidence-and-completion):
  implementation coherence, delivered guidance, proof, and acceptance.
- **Research, evidence, and decisions:** Apply the complete
  [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  whenever review performs claim-relative assessment of delivered external or
  local evidence.
- The operations standard's [records](../../../.openspec-kit/standards/operations-and-handoffs.md#keep-durable-records-in-their-owning-location),
  [overlap](../../../.openspec-kit/standards/operations-and-handoffs.md#resolve-overlap-proportionally),
  [governed lineage](../../../.openspec-kit/standards/operations-and-handoffs.md#keep-one-governed-git-lineage),
  [relied-upon checkpoints](../../../.openspec-kit/standards/operations-and-handoffs.md#preserve-relied-upon-checkpoints-and-correct-with-successors),
  [archive-applicability protocol](../../../.openspec-kit/standards/operations-and-handoffs.md#verify-delta-archive-applicability),
  [publication policy](../../../.openspec-kit/standards/operations-and-handoffs.md#select-a-repository-publication-policy),
  and [checkpoint](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run):
  changed delta review, selected cadence, remote-base truthfulness, working
  commit, cross-owner successor, and finalization.
- Installed `openspec-verify-change`: Stage 1 delivery verification. Discover
  its context by running status and supported Apply instructions first.
- The [same-context rewrite](../osgk-same-context-rewrite/SKILL.md): rewrite
  substantial owner-facing delivery assessments, correction recommendations,
  acceptance requests, and handoffs before presentation without changing
  review or acceptance authority.

## Authority gate and declaration

An out-of-place Paseo-bound presiding agent first applies Harness Workspaces'
transfer-before-placement rule for the delivered checkpoint. It does not create
or adopt a generic Git worktree as a substitute; it provisions or reuses the
exact workspace, returns the complete owner-started handoff, and stops. The
destination requires Operations' exact generic Git placement plus Harness
Workspaces' actual-session check. Native operation uses Operations directly.
Internal isolated Stage 1 remains checkout-free, and Change Review never
launches or monitors a replacement.

Pass only for one complete delivered result with trustworthy target, scope
packet, evidence dependencies, records, overlap, and checkpoint. Review has no
implementation, planning, roadmap, acceptance, completion, push, or publication
authority unless separately qualified.

Before any review-record mutation emit Governance's
[canonical declaration](../../../.openspec-kit/GOVERNANCE.md#7-declare-the-complete-state-before-mutation)
with these exact values:

- **Phase:** review
- **Lifecycle position / gate:** completed delivery under review
- **Approval evidence:** `<automatic handoff or exact owner review request>`
- **Mode:** `<change-driven or roadmap-driven>`
- **Change / roadmap:** `<change and roadmap item, or standalone change>`
- **Approved scope:** `<review-only findings/evidence paths and checkpoint effect>`
- **Checkpoint / commit:** `<trusted delivery checkpoint and current status>`

## Preflight and Stage 1

1. Run Preflight in the presiding context. Invoke Operations to verify and use
   the same bound branch, worktree, trusted base, and delivered tip before
   fixing the review baseline; repeat those facts before final handoff and stop
   rather than create or move a reviewer workspace when they conflict. Verify the target-specific baseline
   and full scope packet, and record `automatic` or `human` provenance plus
   factor evidence and `new`, `bounded`, `effectively new`, or `unbounded`
   coverage. Human entry always stays context-integrated; direct a user seeking
   fresh context to open a fresh session and invoke Change Review there without
   redispatch. Automatic `new` or
   `effectively new` delivery uses isolated read-only Stage 1; automatic
   `bounded` correction or revision stays context-integrated. Unreliable
   provenance or `unbounded` coverage stops without dispatch.
2. For automatic isolation apply the shared contained-packet procedure. It
   resolves the applicable owner-selected configuration through the profile
   standard immediately before packet freeze, then uses the canonical
   active-harness mechanism in the shared contained-packet procedure. If the
   mapped mechanism is unavailable, stop with the frozen manual packet and
   later validate its returned identity and output contract. The reviewer
   remains read-only and one-shot.
3. Compose upstream Verify in Stage 1. Preserve Verify output, roadmap
   alignment evidence, Automated Evidence results, and reviewer findings with
   stable sources and labels. Send eligible supplied human input directly to
   Stage 2 under its original source and qualified authority.
   Independently compare delivery and the combined effect of its corrections
   with the governing objective, the approved plan, and the smallest complete
   implementation baseline. Classify each material difference as implementation
   overbuild, a plan defect, a roadmap defect, necessary complexity, or a
   proposed separate consequential outcome. Passing tests or mechanical task
   completion do not justify lasting complexity. Route the finding through the
   existing implementation, plan, strategy, or owner-decision response without
   remediating it in Review. Preserve complexity required for correctness,
   safety, recovery, compatibility, migration, documentation, or truthful
   proof when its concrete objective- or plan-relative reason holds.
   When documentation is material, apply the shared
   [target-sensitive Documentation review](../../../.openspec-kit/standards/review-and-response.md#apply-documentation-according-to-the-review-target).
4. Before presenting a substantial delivery assessment, correction
   recommendation, Human Acceptance request, or handoff, invoke the
   [same-context rewrite](../osgk-same-context-rewrite/SKILL.md) over the
   material explanation. Preserve findings, dispositions, evidence,
   limitations, acceptance IDs, routes, and stops. Rewrite completion does not
   establish review success or Human Acceptance. Present only the rewritten
   assessment; keep operation metadata and reconciliation in the evidence
   record unless the operation itself is under review.
   Establish conformity with the approved Documentation Plan, tasks, proof,
   accepted requirements, and reviewed corrections. Then independently inspect
   every new or materially revised document, directly affected consumer,
   changed human or agent entry point, guide, reference, navigation surface,
   summary, intentional synchronized copy, required generated documentation,
   and the smallest complete related-document set. A material implementation
   defect uses the existing Execute correction route; a plan defect uses
   Change Update -> Plan Review -> Execute -> this originating Review; a
   strategic defect uses the existing roadmap route. Review remains read-only.
   Whenever Stage 1 evaluates delivered evidence against frozen claims, load
   and apply the
   [research and decisions standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions).
   Do not activate open-ended OpenSpec Explore; route plan-changing
   investigation through Stage 2.
   Reuse prior evidence when its code basis, assumptions, and claims remain
   unchanged. Require a broader rerun only for a named affected shared risk or
   invalidated assumption, following the canonical [reset and reuse rule](../../../.openspec-kit/standards/testing-and-evidence.md#reset-proof-work-when-it-stops-advancing-the-parent-decision).
   Verify that delivered tests and supporting apparatus apply the canonical
   proportional tests-and-verification rule, including total lifecycle burden.
   Verify that repository-shaped fixtures protect a named repository-level
   behavior and remain bounded. Treat exact-text checks only as evidence of a
   stable machine-consumed interface; do not infer writing quality, procedural
   compliance, sound judgment, or a governed event from ordinary prose
   presence. For repository-wide cleanup, verify that
   the rule and thin consumers preceded assessment, every in-scope group of
   related tests has one current evidence-backed decision, concrete cleanup
   exists, before-and-after evidence is truthful, and retained or replacement
   checks preserve their named protection. Do not infer Human Acceptance or
   treat an inventory without delivered cleanup as completion.
   Verify that the shared rule's proportional guidance threshold was applied.
   When guidance exists or is required, verify by direct inspection that it is
   usable, current, and coherent with the executable
   inventory, and that it does not duplicate file or tier membership. Do not
   use prescribed-word searches as proof of that qualitative judgment.
   For a selected controlled scored experiment, apply the shared
   [experiment-readiness method](../../../.openspec-kit/standards/testing-and-evidence.md#prepare-a-worthwhile-experiment)
   and assess each evidence claim separately. The linked standard owns the
   specialist procedure; Review owns its local admissibility consequence.
5. Independently compare delivered behavior with the `skip_specs`
   classification approved by the latest valid Plan Review. If a marked
   change affects an accepted
   requirement or scenario, record a blocking contradiction and route plan
   correction through Change Update before delivery can become acceptance
   ready. Do not repair metadata or create deltas during review.
6. Use CLI-reported nested task progress and schema-reported artifact,
   capability, and action-context paths. Any reported incomplete nested task
   makes delivery incomplete; do not replace that result with a flat parser.
7. When the change contains changed delta specifications, independently apply
   Operations' archive-applicability protocol before acceptance readiness and
   route any plan defect through Change Update.
8. For roadmap-linked delivery, preserve Plan Review's plan-to-roadmap
   alignment result unless changed delivery or new evidence invalidates a
   supporting claim or assumption. Reopen only the affected alignment evidence.

## Stage 2 and corrections

- Apply the full shared impact assessment and disposition to every item. If no
  item requires disposition or correction, record supplied nonblocking items,
  run scoped validation/evidence checks, and continue to acceptance readiness.
- When the completed assessment selects a protected-plan correction, load and
  apply the planning standard's
  [protected-planning extension](../../../.openspec-kit/standards/planning-and-exploration.md#add-requirements-for-protected-planning-meaning)
  through the shared Stage 2 confirmation route before Change Update. Change Review's
  lifecycle-specific return route is Change Update -> Plan Review -> Change
  Execute -> the originating Change Review, subject to execution authority.
- Scope Stage 1 and acceptance to the whole target for first/effectively-new
  delivery and to changed surfaces plus dependent proof for bounded returns.
- For every material accepted response that could change plan or roadmap
  meaning, classify `no roadmap change` or a `roadmap-layer effect`. For the
  latter recommend Roadmap Develop and ask `update now` or `defer/skip`; a
  deferral records standalone divergence and applies no roadmap lifecycle
  effect.
- Route implementation-only correction to Change Execute only under exact
  already-qualified authority. Otherwise recommend that the owner invoke
  Execute. Route plan correction through Update -> Plan Review -> Execute ->
  the originating Change Review. Route a strategic roadmap-and-plan correction
  through Roadmap Develop -> Change Update -> Plan Review -> Change Execute ->
  the originating Change Review. If execution authority is unavailable, stop
  before Change Execute; never bypass it by returning directly to review.
- Finish the source workflow checkpoint before another lifecycle workflow
  mutates. Each correcting workflow returns a factual scope packet; Preflight
  classifies it and Stage 2 decides stability.
  Allow one newly introduced/exposed-defect batch, then stop.

## Evidence and acceptance

- Before acceptance readiness, explain what every important delivered partial
  or terminal result means for the confirmed outcome under the
  [outcome-preservation rule](../../../.openspec-kit/standards/planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery).
  When user workflow or burden is material, also verify the recorded result of
  the planned check starting where the real user or operator starts. Do not
  open acceptance when the evidence fails to show that the confirmed outcome
  was achieved, delivery shifts system-owned work to the user, or evidence that
  may invalidate the plan remains unresolved.
- Independently verify every Automated Evidence label and disposition every
  proof gap. Record actual commands, observations, results, sources, paths,
  commits, and limitations in `evidence.md`.
- Compare delivered observations with frozen claims, conditions, result
  criteria, source roles, applicability, local reproduction, evidence reuse,
  and limits. Record `supported within tested conditions`, `contradicted`,
  `inconclusive`, or `superseded` separately from implementation correctness;
  never promote external support or working apparatus into local value proof.
- Only after Stage 2 is stable, present every remaining Human Acceptance label
  with evidence, requested observation/decision, expected result, and safe
  alternatives. Preserve unaffected results, repeat only invalidated
  observations, and never infer acceptance.

## Writes, validation, and checkpoint

- Shared Stage 2 writes only `findings.md` and `evidence.md` and follows
  Operations for safe record checkpointing. Isolated Stage 1 and Verify write
  nothing. Do not mutate delivery, plan, roadmap, tasks, or acceptance.
- Re-read delivery against proposal, deltas, design, tasks, roadmap, standards,
  proof, and limitations. Run strict OpenSpec validation, focused delivery
  checks, links/structure, and `git diff --check`.
- Supply Operations only exact record paths, evidence dependencies,
  predecessor mutation-owner prefix/message, handoff, and stop conditions.
- Once substantive Change Review assesses an exact commit as its baseline or
  result, preserve that commit. Use Operations' [checkpoint procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#choose-the-checkpoint-action)
  to record subsequent review results and authorized corrections. Amend only
  before anyone relies on the commit and only when Operations permits it;
  otherwise use its authorized successor or stop route. Retain the `execute:`
  prefix and message. Only a human record-only review outside an active
  Execute/Review run may use `review:`.

## Stop and return

Return only stable reviewed delivery with acceptance status, one exact
correction/decision, or concrete blocker. Human acceptance must be explicit
before Change Complete. End with the Governance footer.
