---
name: osgk-change-review
description: Verify one completed OpenSpec delivery through context-integrated or isolated Stage 1 and presiding Stage 2, then resolve acceptance readiness.
---

# Review completed delivery

## Governed-frame input

Use the current confirmed target and authority under the shared
[governance rules](../../../.openspec-kit/standards/governed-routing.md).
Require `target.kind = change` and the exact existing change identity.
Routing to this skill does not admit it. This skill owns its exact prerequisites,
permitted effects, scope, records, checkpoint, and handoff. Reuse settled
meaning; return a concrete target or authority contradiction for Governance
reconsideration. Do not rewrite the frame merely to reflect this skill's phase
or repeat confirmation solely for a same-turn handoff.

Apply the Governance instructions supplied for each new owner message, including answers to this workflow’s own questions. When the current frame remains qualified and applicable, do not retrieve or resubmit unchanged confirmation.

This skill owns how approval, rejection or clarification affects its pending workflow decision. Apply current stops and limits immediately. No stored mode or frame supplies admission.
A remote-only External Advisory actor follows its exact handoff and the
external-advisory standard; it does not use this local runtime.

## Eligibility and inputs

- Use after Change Execute completes first delivery or a later correction, or
  for an exact owner request to review eligible completed delivery. Return
  incomplete execution to Change Execute and planning/strategy to their owners.
- Eligible human feedback, direction, comments, or a review request concerning
  completed delivery enters Change Review Stage 2 directly after Preflight
  preserves its source and qualified authority. Interpret the whole request in
  context without a mandatory label; preserve exact prior grants and mixed
  restrictions. Answer questions about an ongoing review under its existing qualified frame without making changes. Do not switch to READ-ONLY merely to provide an explanation. Standalone questions outside the authorized workflow follow normal mode selection.
- For automatic entry, the frozen Execute result and scope packet are
  sufficient review-entry authority. Enter Preflight immediately without a
  new owner invocation; Change Review still performs its own eligibility,
  authority, overlap, baseline, and mode gates.
- Run Operations' structured OpenSpec diagnostics, `openspec status --change
  <name> --json`, then the installed Verify
  workflow's supported `openspec instructions apply --change <name> --json`
  context path. Use store discovery and `--store` only when applicable and
  supported; otherwise fail closed for a required store.

## Archived-correction review

Governance admits an archived own-branch change to `osgk-change-review`; this
section owns eligibility and scope. Use it only when the archived `evidence.md`
records a `pre-integration-check` stop and Change Execute recorded its
correction. `openspec status` and `openspec instructions apply` do not apply to
an archived change, so Preflight's active-change diagnostics and the full
Stage 1/Stage 2 procedure do not run here; the review is the narrow check below.

Verify, and refuse with the exact state and no effect when one fails:

1. Every local marker is one archived
   `openspec/changes/archive/<date>-<name>/` destination on `change/<name>`, with
   no active copy and a clean worktree.
2. The recorded stop kind is `pre-integration-check`, followed by Execute's
   correction and its fresh check result.
3. The correction's diff since the recovery checkpoint touches implementation
   files only: no archived plan, specification, task, acceptance or earlier
   review record, and nothing outside the approved delivery paths.

Then confirm the recorded check matches the correction: it must be a `pass`
whose tree equals the correction's tip tree, or differs from it only in the
archived change's own `evidence.md`. A declaration edit
(`.osgk/integration-check.yaml`) is an unresolved finding with the exact
difference unless the owner's approval for that edit is recorded.

Record the finding as a new entry in the archived `evidence.md`, leaving every
earlier entry, acceptance outcome and review record unchanged and reopening
nothing:

- a **no-defect finding** when the conditions and the tree match hold; that
  finding is the condition for Change Complete to resume at its pre-integration
  step;
- an **unresolved finding** naming the failed condition and the exact
  difference otherwise; Change Complete does not resume.

Never implement the correction, archive again, unarchive, or record acceptance
for this change. A correction that would change accepted meaning needs a new
change, and the review reports that instead of accepting it.

## Required context

- Read root `AGENTS.md` and use the current confirmed target and authority.
  Consult the [governance rules](../../../.openspec-kit/standards/governed-routing.md) when either
  meaning is missing, stale, changed, conflicting, or untrusted, or when this
  skill's exact inputs expose a consequential contradiction. An automatic
  same-turn handoff reuses applicable meaning and still passes this skill's
  own gate.
- Read the complete plan, stable Plan Review, roadmap trace, tasks, delivery,
  findings, evidence, history, dependencies, overlap, and delivery scope packet.

## External Advisory

Apply the [shared actor boundary](../../../.openspec-kit/standards/external-advisory.md#understand-the-composition): a remote-only advisor consumes the exact handoff, while a qualified local advisor follows normal turn entry.

### External advisor task

Perform substantive `## Stage 1 — inspect and challenge` and triggered read-only
methods against the exact remotely inspectable completed-delivery checkpoint.
Develop remediation-ready affected and preserved surfaces, exact work,
test/document effects, evidence to retain or repeat, host checks, and completion
conditions. Local Preflight/reviewer setup, Stage 2, Human Acceptance, writes,
and publication decisions remain with the presiding workflow or owner.

### Outbound assignment

Supply delivery target/checkpoint, frozen scope packet, applicable plan/evidence
baseline, and bounded review focus. Point to this section and the [shared
assignment](../../../.openspec-kit/standards/external-advisory.md#establish-the-advisory-assignment);
do not copy the Change Review procedure.

Compose the Executive Summary using [Review & Response's shared scan-first
rule](../../../.openspec-kit/standards/review-and-response.md#compose-owner-operated-external-stage-1-work),
including Change Review's defect class, preserved delivery, and likely route.
Return the Executive Summary and complete packet manually under [External
Advisory's return procedure](../../../.openspec-kit/standards/external-advisory.md#return-advisory-work).

### Receiving returned advice

After local Preflight, admit applicable findings and remediation realization to
`## Stage 2 and corrections`. Perform current-host and independent review
checks, disposition each item, and retain acceptance locally.
Implementation-only remediation uses exact authorized Execute correction;
protected meaning, task decomposition, requirement meaning, document
architecture, or evidence strategy changes route through Change Update, Plan
Review, Execute, and this originating Review.

### Translation focus

Apply the [downstream-fidelity
rule](../../../.openspec-kit/standards/external-advisory.md#preserve-advisory-realization-through-downstream-work).
Keep affected/preserved surfaces, exact remediation, test/document impact,
evidence to retain/repeat, host checks, and completion conditions in
`findings.md` and `evidence.md`, with existing change-local support when needed.
For plan corrections carry specific requirement/scenario and design edits, task
additions/removals/splits, drafts and locators, Documentation Plan and Evidence
and Acceptance Plan changes, and proof consequences. Do not route merely `fix
CR-X`.

For implementation-only correction, the Execute handoff must identify the exact
remediation, affected and preserved surfaces, test and document impact, evidence
to retain or repeat, host checks, and completion condition. For a plan
correction, send Change Update actual design, requirement/scenario, task, draft,
documentation, evidence-plan, and proof changes; a finding label alone is
insufficient.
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
  commit, qualified cross-owner batch, and finalization.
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
Internal isolated Stage 1 remains checkout-free. A planner-session continuation
uses the qualified routing below, not a replacement reviewer workspace.

Pass only for one complete delivered result with trustworthy target, scope
packet, evidence dependencies, records, overlap, and checkpoint. Review has no
implementation, planning, roadmap, acceptance, completion, push, or publication
authority unless separately qualified.

Before any review-record mutation emit the shared
[canonical declaration](../../../.openspec-kit/standards/workflow-rules.md#declare-the-complete-state-before-mutation)
with these exact values:

- **Working mode:** GOVERNED
- **Target:** `<confirmed kind / identity; GOVERNED only>`
- **Authorized workflow:** `<confirmed entry; GOVERNED only>`
- **Authority evidence:** `<frame provenance when GOVERNED; automatic handoff or exact owner review request>`
- **Current workflow / gate:** osgk-change-review / completed delivery under review
- **Approved scope:** `<review-only findings/evidence paths and checkpoint effect>`
- **Branch:** `<actual qualified branch>`
- **Checkpoint / commit:** `<trusted delivery checkpoint and current status>`

## Preflight

1. After Execute, Change Review runs in the change's planner: Execute's
   `start --entry osgk-change-review` returns the delivery packet there, or
   starts a fresh labelled planner when none can take it
   ([Return to the planner](../../../.openspec-kit/standards/harness-workspaces.md#return-to-the-planner)).
   Run Preflight in that planner. An in-context Stage 1 and Stage 2 stay there. If
   Preflight selects isolated Stage 1, dispatch it from the planner under step 2;
   its findings return to it for Stage 2. Stage 2 routes: a possible plan change
   continues in Plan Review Stage 2 in this same planner; an implementation
   correction starts a new executor (`osgk-change-execute`), whose delivery
   returns here for the next round. Offer no fresh session for isolation. Outside
   the Execute handoff, run Preflight in the presiding context. Invoke Operations to verify and use
   the same bound branch, worktree, trusted base, and delivered tip before
   fixing the review baseline; repeat those facts before final handoff and stop
   rather than create or move a reviewer workspace when they conflict. Verify the target-specific baseline
   and full scope packet, and record `automatic` or `human` provenance in the review record. Before classifying coverage, count the rounds in
   `findings.md` under
   [Limit repeated correction and review](../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).
   The first round after owner direction on the review given after control
   returned (a review request, feedback, a correction approval or rejection, a
   decision-packet answer or an acceptance, recorded in `findings.md` or
   `plan-review.md`) starts a new count; read both records to find it.
   If this would be round 4 or later and the owner has not already decided
   to continue, stop under that rule with an owner decision packet: what is
   blocking, the corrections tried, the options and a recommendation. Start
   no reviewer or correction. A delivery returned after a review correction
   is `bounded`, and Stage 1 runs in this session. A correction is `bounded`
   unless it replaces the result or its framing; edit size, the number of
   requirements touched and owner-approved meaning changes do not make it
   effectively new. You may only propose `effectively new` at Stage 2
   routing, as an explicit owner question that names the coverage and what
   the correction replaces. Only a yes to that question makes it so; a yes to
   corrections or other decisions does not. A helper refusal, limitation or
   usage text never changes coverage, and `revision` is not a coverage value.
   Security, permission or other high-rigor factors raise rigor, not
   coverage. Record factor evidence and `new`, `bounded`, `effectively new`,
   or `unbounded` coverage. When the owner asks for Change Review, dispatch
   one isolated read-only Stage 1 from this session at any coverage
   (`--owner-request`), unless they ask to keep it in this session or supply
   external Stage 1 work; never tell them to open a fresh session. Automatic
   `new` delivery (the first complete delivery) uses isolated read-only Stage
   1, as does an `effectively new` one the owner approved; a later automatic
   `bounded` round stays context-integrated. Unreliable provenance or
   `unbounded` coverage stops without dispatch. Add this round's
   section to the review record.
2. For automatic isolation follow [Freeze a contained packet](../../../.openspec-kit/standards/review-and-response.md#freeze-a-contained-packet) for the local/external route under [Model roles](../../../.openspec-kit/standards/harness-workspaces.md#model-roles), validation, fallback and one-shot read-only return; record the usability decision for a flagged result before Stage 2. Pass
   `--coverage new|effectively-new` and `--round <n>` as recorded, and
   `--owner-decision <ref>` for an `effectively-new` coverage (cite the owner's
   recorded yes) or when the owner decided to continue past round 3. For an
   owner-requested review pass `--owner-request "<their words>"`. `start` blocks until it finishes (a review waits up to 600 s); run it with a Bash time limit of at least 660 s. If it returns `pending`, run the returned `review-poll` command with the same time limit until it returns a final result. Polling is not a retry; never start another reviewer for that review. Do not change anything in the worktree (no edits, staging or commits) until the final result: the repository post-check compares it with its state before the review. If a `review-poll` call is killed by its time limit, run the same `review-poll` command again.
   A bounded round makes no helper call. A helper refusal is not a setup
   failure: fix the command, or correct the classification from the review
   record, or stop for the owner. Never change the recorded values to get past
   it.

## Stage 1 — inspect and challenge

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
   defect uses the existing Execute correction route; a plan defect goes to
   Plan Review Stage 2; a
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
   requirement or scenario, record a blocking contradiction
   as a possible plan change and route it to Plan Review Stage 2 before
   delivery can become acceptance ready. Do not repair metadata or create deltas during review.
6. Use CLI-reported nested task progress and schema-reported artifact,
   capability, and action-context paths. Any reported incomplete nested task
   makes delivery incomplete; do not replace that result with a flat parser.
7. When the change contains changed delta specifications, independently apply
   Operations' archive-applicability protocol before acceptance readiness and
   route any plan defect to Plan Review Stage 2.
8. Assess delivery against reviewed change meaning, authentic authority and
   actual prerequisite evidence. Preserve captured roadmap origin without
   recurring freshness/fit checks. New evidence about a genuine change-owned
   dependency or accepted result reopens only affected claims; a later strategy
   snapshot alone does not.
9. Confirm the pre-integration record. `evidence.md` must record a `pass`
   result (or `pre-integration check: none declared`) whose tree matches the
   delivery checkpoint once the change's own `evidence.md` is excluded; use the
   helper's exported `matchesCheckpoint(recordedTree, checkpoint, { change })`
   with the change's name, rather than a hand comparison. A missing,
   mismatched, failing or `invalid-declaration` record is an unresolved finding
   unless the owner waived it under the shared override rule. Do not rerun the check; Change Complete's gate owns the run.
   Report any difference to `.osgk/integration-check.yaml` between the change's
   base and the delivery tip — added, removed or edited — as a finding for the
   owner, naming the exact difference
   ([rules](../../../.openspec-kit/standards/testing-and-evidence.md#run-the-projects-declared-pre-integration-check)).

## Stage 2 and corrections

- Apply the full shared impact assessment and disposition to every item. If no
  item requires disposition or correction, record supplied nonblocking items,
  run scoped validation/evidence checks, and continue to acceptance readiness.
- Do not disposition a possible plan change here. Record it in `findings.md`
  and continue it in Plan Review Stage 2 under
  [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch).
  Plan Review Stage 2 dispositions it and owns any protected-meaning proposal
  to the owner. Its route is Change Update -> Plan Review -> Change Execute ->
  this originating Change Review, subject to execution authority.
- Scope Stage 1 and acceptance to the whole target for first/effectively-new
  delivery and to changed surfaces plus dependent proof for bounded returns.
- Route actual protected-plan/delivery corrections through their owning
  workflow. Independent strategic corrections use separately qualified Roadmap
  Develop or remain pending; do not force standalone reclassification or bundle
  status, pointer, successor or objective effects into delivery.
- Route implementation-only correction to Change Execute only under exact
  already-qualified authority. Otherwise recommend that the owner invoke
  Execute. Route a possible plan change to Plan Review Stage 2 as above. When
  strategy and actual change meaning both
  need correction, qualify separate receiving scopes; strategic publication is
  not automatically a prerequisite or an authorized delivery effect. If execution authority is unavailable, stop
  before Change Execute; never bypass it by returning directly to review.
- Preserve the exact substantively reviewed target. For already-authorized
  same-context Execute remediation, qualify incoming Review record paths,
  content provenance, destination paths, overlap, and combined checkpoint
  scope through Operations; use a durable intermediate checkpoint when exact
  state must transfer. Each correcting workflow returns a factual scope packet.
  Preflight classifies it and Stage 2 decides stability.
  Read the earlier round sections in the current count of the review record.
  Allow one newly introduced or exposed defect batch; at the limit, stop under
  [Limit repeated correction and review](../../../.openspec-kit/standards/review-and-response.md#limit-repeated-correction-and-review).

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
- If one observation disproves an assumption shared by several accepted
  obligations, keep the broad claim invalid until replacement proof covers the
  materially affected set. Identify unaffected evidence that remains usable.
- Compare delivered observations with frozen claims, conditions, result
  criteria, source roles, applicability, local reproduction, evidence reuse,
  and limits. Record `supported within tested conditions`, `contradicted`,
  `inconclusive`, or `superseded` separately from implementation correctness;
  never promote external support or working apparatus into local value proof.
- For each agent-behaviour claim, confirm from recorded state, tool calls and
  transcript that the observation ran as planned and supports its verdict,
  that failed and invalid runs are kept, and that waivers say “waived”, under
  [live behaviour checks](../../../.openspec-kit/standards/testing-and-evidence.md#check-agent-behaviour-live).
- Record that Change Review ran, the delivery checkpoint and its finding once
  in an existing change-local review or evidence record (`findings.md` or
  `evidence.md`). Other records may reference that entry; do not require a
  duplicate success judgment, separate outcome-success statement or new format.
  A review with no actionable finding records its checkpoint and passing result without
  creating an empty `findings.md`. Substantive delivery changes require a new
  review entry; a successor that changes only records does not by itself
  invalidate coverage. Change Complete qualifies this record without
  reassessing Review's finding.
- Give each Human Acceptance obligation one honest result: `passed`,
  `delegated`, `not applicable`, or `waived`, with its source and limitation.
  Keep one authoritative change-local acceptance entry; `evidence.md` may
  reference it rather than duplicate it. Never describe a waiver as a pass
  or create `acceptance.md`.
- Only after Stage 2 is stable, present every remaining Human Acceptance label
  with evidence, requested observation/decision, expected result, and safe
  alternatives. Preserve unaffected results, repeat only invalidated
  observations, and never infer acceptance.
- When the review is ready, present Human Acceptance and ask the owner one
  question to approve completion. Start Change Complete only after yes:
  start it through
  [Owner-approved session launch](../../../.openspec-kit/standards/harness-workspaces.md#owner-approved-session-launch)
  with the worker role. That approval is the launch provenance; ask a
  separate launch question only when the configured `launch-approval`
  policy requires one. Acceptance alone does not approve completion.

## Writes, validation, and checkpoint

- Shared Stage 2 writes only `findings.md` and `evidence.md` and follows
  Operations for safe record checkpointing. Isolated Stage 1 and Verify write
  nothing. Do not mutate delivery, plan, roadmap, tasks, or acceptance.
- Re-read delivery against proposal, deltas, design, tasks, roadmap, standards,
  proof, and limitations. Run strict OpenSpec validation, focused delivery
  checks, links/structure, and the [checkpoint whitespace check](../../../.openspec-kit/standards/operations-and-handoffs.md#check-staged-whitespace-against-the-base)
  (staged paths compared with the work's base: on a change branch,
  `git merge-base HEAD <default branch>`; never the run's starting commit).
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
