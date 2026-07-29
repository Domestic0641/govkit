## Context

`change-initiate` already creates every Apply-required artifact, performs an
internal complete-plan review, reconciles owner feedback, validates strictly,
and checkpoints the pending plan. It does not currently obtain a second
context-isolated assessment before inviting execution.

The useful gap is independence, not another planning checklist or lifecycle
phase. A planner can rationalize choices it has already made. A reviewer that
receives only the completed artifacts and focused evidence can challenge those
choices without inheriting the planning conversation. However, requiring that
review for a local typo, link repair, or similarly simple reversible change
would add cost without proportionate risk reduction.

This standalone change is intentionally sequenced after
`add-toolkit-installation`. That active roadmap change can modify
`change-initiate`, `.openspec-kit/README.md`, private OpenSpec invocation, and
distribution evidence. Executing this change earlier would invalidate parts
of that pending plan or create an avoidable write overlap.

## Goals / Non-Goals

**Goals:**

- Add an explainable, risk-based decision for when independent plan critique
  is required, recommended, or not needed.
- Run critique autonomously when its value is clear and an isolated reviewer
  is available.
- Keep the reviewer read-only and keep all planning edits and dispositions
  with `change-initiate`.
- Make reviewer independence, findings, dispositions, final result, and
  limitations durable in the plan.
- Provide an honest fresh-task continuation when a required isolated reviewer
  is unavailable.
- Preserve a low-friction path for simple, reversible, familiar, directly
  provable changes.

**Non-Goals:**

- Adding a `plan-critic` lifecycle phase or changing the post-execution
  responsibility of `change-review`.
- Importing gstack, Superpowers, telemetry, review dashboards, hidden state,
  or another framework's interaction model.
- Making file count, task count, or token size a universal review threshold.
- Allowing the critic to edit artifacts, implementation, roadmap state, or
  repository documentation.
- Replacing owner approval, strict validation, execution review, or human
  acceptance.
- Enforcing a fixed number of critique-and-revision loops.

## Decisions

### Classify critique from consequences, uncertainty, and boundaries

After the artifacts are complete but before the plan is declared apply-ready,
`change-initiate` records one of three results.

**Required** applies when at least one material condition is present:

- security, trust, authentication, authorization, secrets, permissions, or
  safety boundaries change;
- destructive or difficult-to-reverse data behavior, migration,
  compatibility, public interface, or external effect changes;
- deployment, publication, installation, upgrade, distribution, recovery, or
  high-leverage governance and lifecycle behavior changes;
- several components or responsibility boundaries participate in nontrivial
  state, data, control, retry, or failure flows;
- a consequential architecture choice, assumption, dependency, or failure
  mode remains difficult to prove from direct evidence; or
- failure can create material data loss, security exposure, availability,
  operational, financial, or owner-authority consequences.

**Recommended** applies when no required condition exists but a fresh
challenge has material expected value, for example:

- the plan selects among credible designs or introduces a new abstraction or
  dependency;
- the affected area is unfamiliar, unusually broad, or has several evidence
  dependencies;
- implementation and acceptance sequencing is subtle; or
- uncertainty or removable complexity is meaningful but consequences remain
  bounded and reversible.

**Not needed** applies only when all of the following are true:

- the change is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no important permission, data, public-interface, external,
  deployment, operational, or compatibility consequence;
- direct focused evidence can establish the result; and
- no consequential assumption, boundary, or design choice needs independent
  challenge.

File count and task count are warning signals only. If the evidence falls
between categories, classify it `recommended` and state why. The planner
records the triggering or skip reasons so the owner can evaluate the decision.

Always reviewing was rejected as disproportionate. Allowing the planner to
skip without a recorded rationale was rejected because the proportional rule
would not be auditable.

### Use one bounded context-isolated review packet

The reviewer receives only:

- the completed proposal, design, delta specifications, and task ledger;
- the accepted requirements and applicable project or kit standards needed to
  judge them;
- focused current implementation, documentation, history, and active-change
  conflict evidence;
- the declared implementation write set and minimum evidence dependencies;
  and
- a direct request to identify plan defects without editing.

The packet excludes the planning conversation, brainstorming transcript,
planner's private chain of reasoning, unrelated repository context, and owner
facts not made durable in the artifacts. The reviewer may inspect a directly
relevant source when the packet identifies it; it may not broaden into
implementation or another planning action.

The reviewer assesses:

- outcome, requirement, scenario, documentation, and task coverage;
- architecture, component ownership, interfaces, state and data flow;
- unnecessary complexity and simpler credible alternatives;
- assumptions, compatibility, dependencies, sequencing, and rollback;
- failure modes, recovery, security, permissions, and operational behavior;
- validation strength, real-use evidence, human acceptance, and limitations;
  and
- contradictions, ambiguity, unauthorized scope, and future work pulled
  forward.

This composes the host's subagent facility rather than adding an orchestrator.
Use one read-only subagent with no inherited conversation and the lowest-cost
capable model and reasoning level. Additional reviewers require a distinct
unresolved risk, not a desire for consensus.

Passing the full conversation was rejected because it weakens independence.
Giving the critic no repository evidence was rejected because abstract review
would miss compatibility and reuse facts.

### Keep the critic advisory and planning ownership singular

The reviewer returns findings under:

- **Blocking:** the plan cannot honestly become apply-ready;
- **Should fix:** a material defect or avoidable risk that needs an explicit
  disposition;
- **Optional:** a nonblocking improvement or preference; and
- **Human judgment:** a consequential choice the owner must decide.

It returns one verdict: `clear`, `clear after corrections`, or `replan`.
Findings explain the affected artifact, requirement or evidence, concrete
effect, and recommended correction. Preference alone is never blocking.

The governing planning agent records the classification, reviewer isolation,
findings, accepted and rejected recommendations, resulting artifact changes,
final result, and limitations in a `Plan Critique` section of `design.md` for
a `spec-driven` change, or in one existing planning artifact when the selected
schema has no design artifact. It owns every edit, reconciles accepted
findings across all affected artifacts, and repeats the normal complete-plan
and strict-validation gate. An unresolved blocking finding or human decision
prevents Apply readiness.

Re-run critique only when a correction or new evidence materially invalidates
the review result. A fixed revision limit was rejected because one simple
correction and one architectural replan do not have the same convergence
needs.

Allowing the reviewer to edit was rejected because it would merge assessment
and authorship, obscure dispositions, and conflict with initiation's ownership
of initial artifacts.

### Degrade honestly when no isolated reviewer is available

For `required` critique:

1. Finish and internally validate the complete plan.
2. Record `required — pending independent critique` and the reasons in the
   plan-critique location selected for that schema.
3. Checkpoint only the exact planning paths.
4. Return control with an exact instruction to open a fresh task and invoke
   `change-initiate` for the named change and checkpoint, explicitly requesting
   the pending independent plan critique.
5. In the fresh task, the owner invocation re-establishes planning authority.
   The agent qualifies the unfinished plan, forms findings from the bounded
   packet before editing, then records dispositions, reconciles the plan,
   validates, and checkpoints it.

Repository state alone never resumes the phase. If the owner cannot or does
not want to use a fresh task, the existing governance override rule is the
only way to waive the required critique. A same-context self-review may be
recorded as advisory evidence, but it cannot change the pending independent
status.

For `recommended` critique, run it automatically when an isolated reviewer is
available. If not, record the limitation and return the useful plan with two
clear paths: continue the same initiation in a fresh task for critique, or
explicitly proceed without the recommendation. Declining a recommendation is
recorded as a decision, not as a waiver of a prerequisite.

For `not needed`, record the classification and reasons, perform the existing
internal quality gate, and continue normally.

Silently treating self-review as independent was rejected because it would
make the evidence false. Requiring fresh-task review for every recommended
case was rejected because it would turn a proportional benefit into a
universal gate.

### Preserve upstream and lifecycle ownership

Upstream OpenSpec continues to own artifact discovery, instructions,
generation order, dependency reporting, and strict validation.
`change-initiate` continues to own target qualification, roadmap or
standalone trace, initial artifact reconciliation, documentation planning,
evidence obligations, critique selection and reconciliation, checkpoint, and
handoff. `change-review` continues to own fresh post-execution verification.

No upstream plan-critique mechanism with equivalent isolation,
classification, and continuation behavior is currently available in the
installed OpenSpec workflow. The local addition is therefore limited to
governance-specific plan qualification. Reconsider it if upstream supplies
that behavior.

## Documentation Plan

### Plan critique procedure

- **Scope element:** Proportional classification, review packet, finding
  categories, dispositions, repeat conditions, and unavailable-reviewer
  fallback.
- **Audience and lasting need:** Planning agents need complete executable
  instructions; owners need to understand when critique runs, why it was
  skipped, and what happens when isolation is unavailable.
- **Document and location:** Put the complete agent procedure in
  `.agents/skills/change-initiate/SKILL.md`; add one concise orientation
  paragraph to `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Keep `AGENTS.md`, governance, lifecycle phase names,
  and `change-review` links unchanged because no routing or phase changes.
- **Proof:** Focused fresh-reader check, link inspection, representative
  scenario classification, and Human Acceptance 1-2.

### Accepted initiation behavior

- **Scope element:** Required, recommended, and skipped critique behavior;
  independence; plan ownership; pending continuation; and Apply-readiness
  consequences.
- **Audience and lasting need:** Implementers and independent reviewers need a
  stable behavioral contract.
- **Document and location:** Update
  `openspec/specs/change-initiation/spec.md` through this change's delta.
- **Action:** `UPDATE`.
- **References to update:** The skill and implementation evidence must trace
  every added or modified scenario.
- **Proof:** Strict OpenSpec validation and scenario-to-task/evidence mapping.

### Separate critic skill, dashboard, or external-framework guide

- **Scope element:** Additional user-facing or agent entry points.
- **Audience and lasting need:** None for the selected embedded design.
- **Document and location:** None.
- **Action:** `NONE`.
- **Reason:** A new entry point would imply another workflow and duplicate the
  initiation procedure; external references remain change-local research.
- **Proof:** Distribution and documentation-neighborhood inspection confirms
  that no undiscoverable new entry point was added.

## Implementation and Evidence Boundaries

Implementation may change only:

- `.agents/skills/change-initiate/SKILL.md`;
- `.openspec-kit/README.md`;
- `openspec/specs/change-initiation/spec.md`;
- focused checks or fixtures only if execution demonstrates that prose and
  real-use inspection cannot protect the classification contract; and
- this change's artifacts and `evidence.md`.

Minimum evidence dependencies are the completed and archived
`add-toolkit-installation` result; current governance state and override rules;
the change-boundary, architecture, evidence, documentation, and operations
standards; the accepted initiation and review contracts; upstream
OpenSpec planning instructions; host subagent semantics; the distribution
boundary; and the exact implementation checkpoint. A change to those sources
requires repeating only the affected classification, isolation,
documentation, strict-validation, or real-use check.

## Risks / Trade-offs

- **Classification becomes a disguised size threshold** → Use consequences,
  reversibility, uncertainty, and system boundaries as the decision; treat
  counts only as prompts.
- **Critique runs on trivial maintenance** → Require all `not needed`
  conditions to be considered and record a short skip reason.
- **A risky plan is mislabeled simple** → Make material permissions, data,
  public, external, operational, governance, and difficult-recovery effects
  explicit required triggers.
- **The reviewer inherits the planner's framing** → Exclude the conversation
  and private reasoning; supply artifacts plus focused facts only.
- **The reviewer proposes unrelated scope** → Keep findings tied to the
  authorized outcome and classify independent outcomes as separate work.
- **Review loops indefinitely** → Re-run only when corrections invalidate the
  earlier result; stop for unresolved owner judgment rather than debating.
- **No subagent is available** → Checkpoint required critique as pending and
  use an exact fresh-task continuation; never mislabel self-review.
- **A new session edits before forming an independent view** → Require it to
  produce findings from the bounded packet before entering reconciliation.
- **Installation work overlaps the implementation** → Do not execute until
  `add-toolkit-installation` is completed and archived, then requalify its
  delivered private-CLI and distribution behavior.

## Migration Plan

1. Confirm `add-toolkit-installation` completed and archived, then re-read its
   delivered initiation, runtime, distribution, and documentation surfaces.
2. Update the accepted `change-initiation` requirement through this delta.
3. Add the proportional classification, isolated packet, finding,
   reconciliation, repeat, and fallback procedure to `change-initiate`.
4. Add the concise human orientation without changing lifecycle routing.
5. Exercise the three classification levels with focused representative
   packets and perform a real planning use with an isolated reviewer.
6. Run the fresh-reader, link, distribution, strict OpenSpec, and diff checks;
   record results and limitations in `evidence.md`.
7. Checkpoint the exact implementation and evidence paths and stop for
   independent post-execution `change-review`.

Rollback is an ordinary revert of the implementation checkpoint. Existing
plans remain valid because no schema migration or mandatory new artifact is
introduced; a plan created after the new behavior records its critique result
in the selected schema's plan-critique location.

## Open Questions

None. The three-level classification, read-only reviewer, singular planning
owner, and fresh-task fallback resolve the choices raised during initiation.
