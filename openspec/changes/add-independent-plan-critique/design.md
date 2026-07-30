## Context

`change-initiate` creates every Apply-required artifact, performs an internal
complete-plan review, reconciles owner feedback, validates strictly, and
checkpoints the pending plan. `roadmap-develop` explores a longer-term
objective, recommends the minimum viable strategic sequence, and asks the
owner to approve that recommendation before writing project-owned roadmap
artifacts. Neither workflow currently obtains a second context-isolated
assessment before its approval boundary.

The useful gap is independence, not another checklist or lifecycle phase. An
agent can rationalize choices it has already made. A reviewer that receives
only the completed planning result and focused evidence can challenge those
choices without inheriting the planning conversation. However, universal
review would burden local maintenance and clear roadmap status or wording
updates without proportionate risk reduction.

The common method belongs in one shared planning-and-exploration standard,
like the documentation standard's cold-reader method. This change owns its
independent-review section; the later `strengthen-project-exploration` change
will add a separate exploration section. Each workflow should reference the
applicable section and define only when and where its own planning result is
reviewed, reconciled, recorded, and handed back.

This change will execute before `add-toolkit-installation`. The owner selected
that order so the installation plan can be the first real independent-review
target. The later installation action must requalify its plan against the
delivered skill and standard baseline before it executes; this change does not
edit or approve the installation plan.

## Goals / Non-Goals

**Goals:**

- Add one shared, explainable, risk-based method for classifying independent
  planning review as required, recommended, or not needed.
- Cover consequential OpenSpec change plans and strategic roadmap
  recommendations without duplicating the method in either workflow.
- Require review for important architecture, elevated risk, significant
  complexity or scope, costly strategic sequencing, consequential dependency
  structure, multiple credible strategies, and material evidence gaps.
- Run review autonomously when its value is clear and an isolated reviewer is
  available.
- Keep the reviewer read-only and separate its open-ended findings and
  suggested remedies from the governing workflow's disposition and exact
  correction recommendation.
- Prefer a reviewer more capable than the planner and give hosts concrete,
  proportional model and reasoning guidance.
- Make reviewer independence, findings, dispositions, final result, and
  limitations durable in a dedicated change-plan review record or approved
  roadmap record.
- Preserve or invalidate the review baseline when owner feedback or a later
  `change-update` materially changes the reviewed plan.
- Let the owner request independent assessment of an existing plan without
  pre-authorizing a correction.
- Make direct `plan-review` validate and review any complete change plan,
  return non-actionable results directly, and send actionable findings to
  assessment-only `change-update` for one governing recommendation before any
  plan or implementation correction.
- Provide an honest manual input/output packet continuation when a required
  isolated reviewer is unavailable.
- Preserve a low-friction path for simple, reversible, familiar, directly
  provable change and roadmap work.

**Non-Goals:**

- Adding a plan-review lifecycle phase, making a direct review entry point own
  planning or implementation, adding a second public reviewer skill, or
  changing the post-execution responsibility of `change-review`.
- Letting roadmap review approve an objective, sequence, artifact path, or
  project-owned write on the owner's behalf.
- Importing gstack, Superpowers, telemetry, review dashboards, hidden state,
  or another framework's interaction model.
- Replacing or locally forking the generated upstream OpenSpec Explore skill
  as part of this change.
- Making file count, item count, task count, token size, or roadmap length a
  universal review threshold.
- Allowing the reviewer to edit artifacts, implementation, roadmap state, or
  documentation.
- Making `change-update` repeat the reviewer's open-ended critique rather than
  assess only the supplied feedback and evidence.
- Replacing owner approval, strict validation, post-execution review, or human
  acceptance.
- Enforcing a fixed number of review-and-revision loops.

## Decisions

### Establish one planning-and-exploration standard

Add `.openspec-kit/standards/planning-and-exploration.md`. This change creates
the document and its separate independent-review section, which owns:

- proportional classification;
- reviewer independence and packet construction;
- the common review dimensions;
- finding categories and verdicts;
- one feedback-assessment and owner-decision procedure shared by initiation,
  Update, and roadmap development;
- repeat and durable-record rules; and
- honest behavior when an isolated reviewer is unavailable.

Add it to the standards router in `.openspec-kit/GOVERNANCE.md`.
`change-initiate`, `change-update`, and `roadmap-develop` link directly to the
independent-review section and retain only their phase-specific timing, inputs,
record locations, authority, and stops.

Embedding the method in `change-initiate` was rejected because roadmap
development would either duplicate it or depend on a change-specific skill.
Putting it solely in the architecture standard was rejected because the review
also covers outcome, scope, evidence, sequencing, rollback, permissions, and
operational risk. A planning-and-exploration standard preserves cohesion
across two related planning-quality methods without making either a new
action.

The document keeps independent review and exploration in separate named
sections because they occur at different times and have different outputs and
independence requirements. This change must not pre-implement the exploration
method. It establishes the shared owner and independent-review section; the
later exploration change adds its section, direct wrapper, substantial
handoff, and additional consumers.

### Classify review from consequences, uncertainty, and decision cost

The shared standard defines three outcomes.

**Required** applies when at least one material condition is present:

- security, trust, authentication, authorization, secrets, permissions,
  privacy, compliance, or safety boundaries change;
- destructive or difficult-to-reverse data behavior, migration,
  compatibility, public interface, external effect, deployment, publication,
  installation, upgrade, distribution, or recovery changes;
- important architecture, system boundaries, ownership, state, data flow, or
  cross-component failure behavior is selected;
- significant complexity or scope spans several components, change outcomes,
  dependencies, stakeholders, environments, or operational stages;
- choosing the wrong objective, change boundary, dependency, sequence,
  parallelization, rollback, or proof strategy would be costly to reverse;
- multiple credible strategies or architectures have materially different
  consequences that are not settled by direct evidence;
- important assumptions depend on unfamiliar domains, volatile external
  behavior, weak evidence, or unresolved feasibility; or
- failure can create material data loss, security exposure, availability,
  operational, financial, legal, reputational, or owner-authority effects.

**Recommended** applies when no required condition exists, independent review
is likely to materially improve the plan or reduce meaningful uncertainty or
defect risk, its expected benefit exceeds its cost, and residual consequences
are bounded and reversible enough that proceeding without review remains
reasonable. Examples include:

- credible alternatives exist but their consequences remain bounded;
- the plan introduces a new abstraction or dependency;
- the affected area is unfamiliar or unusually broad without elevated
  consequences;
- several evidence dependencies or subtle implementation, acceptance, or
  roadmap sequencing decisions exist; or
- uncertainty, removable complexity, or long-lived precedent is meaningful
  but reversible.

**Not needed** applies only when all of the following are true:

- the work is locally bounded and follows an established pattern;
- it is straightforward to reverse;
- it introduces no important architecture, permission, data,
  public-interface, external, deployment, operational, compatibility,
  strategic, or sequencing consequence;
- direct focused evidence can establish the result; and
- no consequential assumption, boundary, design, objective, dependency,
  sequence, or proof choice needs independent challenge.

Counts and document size are warning signals only. If the evidence falls
between categories, classify it `recommended` and state why. The invoking
workflow records the triggering or skip reasons so the owner can assess the
decision.

Always reviewing was rejected as disproportionate. Allowing an unrecorded skip
was rejected because the proportional rule would not be auditable.

### Give one isolated reviewer a bounded planning packet

The shared packet defines the authorized outcome and a focused evidence
boundary; it is not limited to pasting the plan text. It contains:

- the intended outcome, audience, approved constraints, and explicit
  non-goals;
- the completed proposed plan or strategic recommendation;
- applicable accepted requirements, standards, and owner decisions;
- a manifest of focused current implementation, tests, dependencies,
  documentation, history, and active-work conflict evidence;
- proposed boundaries, dependencies, sequence, write set, rollback or
  reconsideration triggers, proof, and acceptance; and
- a direct request to identify defects, challenge the selected approach, and
  make no edit.

For `change-initiate`, the completed proposal, design, delta specifications,
task ledger, implementation boundary, and evidence dependencies form the core
packet.

For `roadmap-develop`, the completed but not yet owner-approved objective,
audience, facts, assumptions, options, recommendation, minimum sequence,
change boundaries, dependencies, conflict and parallelization assessment,
primary real-use scenarios, proof limitations, rejected paths, proposed
artifact locations, and revision triggers form the core packet.

The packet excludes the planning conversation, brainstorming transcript,
private reasoning, unrelated repository context, and owner facts not made
explicit in the packet. Within the authorized outcome, the reviewer may read
the packet-listed repository sources and follow directly relevant code,
configuration, dependency, test, history, or documentation references needed
to verify a claim. When a framework, package, service, protocol, or current
external behavior materially affects the recommendation, it may perform
targeted research against current primary sources. It must cite the paths or
sources that support a finding and may not broaden into implementation,
artifact writing, another objective, or another governed action.

The reviewer assesses:

- outcome, audience, requirement, scenario, documentation, and task or item
  coverage;
- architecture, ownership, interfaces, state and data flow;
- objective fit, scope and change boundaries, dependency closure, sequencing,
  conflict, and safe parallelization;
- unnecessary complexity, existing behavior that already solves the problem,
  and the smallest credible route;
- at least one materially credible challenger design when a real alternative
  exists; for consequential design choices, compare two or three approaches,
  including a minimal route and a durable architecture where they differ;
- framework built-ins, existing project patterns, packages, libraries,
  services, build-versus-buy or build-versus-reuse choices, maintenance,
  compatibility, security, licensing, lock-in, and operational burden;
- assumptions, feasibility, external dependencies, distribution, rollback,
  and reconsideration triggers;
- failure, recovery, security, permissions, privacy, and operational behavior;
- validation strength, primary real-use evidence, human acceptance, and
  limitations; and
- contradictions, ambiguity, unauthorized scope, speculative work, and future
  outcomes pulled forward.

Use one read-only subagent with no inherited conversation. Prefer a reviewer
more capable than the planner. In Codex, recommend `gpt-5.6-sol` at medium
reasoning as the minimum useful configuration. Use high reasoning for highly
complex work, several interacting required triggers, consequential
cross-boundary architecture, security or data migration, several credible
designs, weak or conflicting evidence, or a high cost of choosing wrongly.
Use an equivalent advanced model elsewhere. When model selection is
unavailable, use the strongest available reviewer and disclose the model or
reasoning limitation rather than claiming the preferred configuration ran.
If the planner already uses the strongest available configuration,
independence comes from context isolation even though model superiority is
unavailable. Additional reviewers require a distinct unresolved risk, not a
desire for consensus.

Passing the full conversation was rejected because it weakens independence.
Giving the reviewer no repository evidence was rejected because abstract
review would miss compatibility, reuse, and feasibility facts.

This scope matches the strongest useful parts of gstack's engineering and CEO
plan reviews without importing their framework. In particular it preserves
the scope challenge, existing-solution and built-in search, mandatory
alternative consideration for consequential choices, architecture and
dependency review, production failure analysis, distribution, test and
performance scrutiny, and an outside voice that looks for simpler approaches,
unstated assumptions, feasibility, sequencing, and strategic
miscalibration. It remains proportional rather than forcing every deep-review
section on every small plan.

### Keep the reviewer advisory and planning ownership singular

The reviewer returns findings under:

- **Blocking:** the planning result cannot honestly proceed to its approval or
  execution boundary;
- **Should fix:** a material defect or avoidable risk needing an explicit
  disposition;
- **Optional:** a nonblocking improvement or preference; and
- **Human judgment:** a possible consequential choice for the governing agent
  to investigate and determine.

It returns one verdict: `Ready`, `Ready after corrections`, `Decision
required`, or `Reframe required`. Every finding names the affected artifact,
recommendation, requirement, decision, or evidence; its concrete effect; and
the smallest credible remedy or decision. That remedy is reviewer advice, not
the governing recommendation or an authorized correction. Preference alone
is never blocking.

The shared plan-feedback response requires the governing workflow to
verify the supplied evidence only as far as needed, avoid repeating the
open-ended critique, and record `accept`, `reject`, `defer`, or `pending owner
decision`. It then forms the exact correction recommendation, affected
artifacts, validation and re-review effect, applies the human-decision test,
and requests owner judgment only when the test is met. The invoking workflow
owns every edit and disposition. For a change plan,
when review runs, is explicitly requested, remains pending, is declined, or
is waived, it writes `openspec/changes/<change>/plan-review.md`. This
planning-only support record contains:

- classification and reasons;
- reviewed checkpoint and packet manifest;
- reviewer context isolation, model, and reasoning level;
- prioritized findings, evidence or confidence, and verdict;
- governing-workflow dispositions, separately recorded owner decisions, and
  resulting artifact changes;
- focused correction checks or fresh-review runs;
- final status and limitations.

`findings.md` remains owned by post-execution `change-review`; plan review
never writes planning findings there. A `not needed` classification is
recorded concisely in `design.md` or one existing planning artifact and does
not create an empty `plan-review.md`.

For roadmap work, the approved roadmap records the concise classification,
reviewer context, verdict, material dispositions, final result, and
limitations in its decision or evidence section, with material detail
  in a support brief only when the roadmap standard's support-brief test is
  satisfied by the combined reasoning. Review metadata alone does not justify
  a ceremonial support brief.

`change-initiate` applies this assessment internally, reconciles all affected
artifacts, and repeats its complete-plan and strict-validation gate.
`roadmap-develop` does the same before requesting owner approval and repeats
its objective, minimum-sequence, evidence, conflict, and artifact-path checks.
For a direct owner-requested plan review, assessment-only `change-update`
applies the same procedure and returns its governing recommendation before
any correction. The reviewer never grants owner approval.

`plan-review.md` is a record of review, not another Apply-required OpenSpec
schema artifact. It must never become an implementation task ledger or a
parallel source of requirements.

Allowing the reviewer to edit was rejected because it would merge assessment
and authorship, obscure dispositions, and conflict with the invoking
workflow's authority.

### Re-review only consequentially changed surfaces

Owner feedback before the first independent review is ordinary initial
planning input: `change-initiate` reconciles it directly, completes the plan,
then reviews the resulting current checkpoint.

After review, the governing workflow classifies the delta rather than
blindly repeating the whole review:

- editorial clarification, link repair, formatting, or an exact correction
  that introduces no new choice does not require a new cold review; the
  workflow records why the baseline remains valid and may ask the prior
  reviewer only to verify the named correction;
- a material change to objective, scope, requirements, architecture,
  ownership, interface, state or data flow, dependency or package selection,
  security or permissions, migration or compatibility, sequence,
  distribution, rollback, proof, acceptance, or risk invalidates those
  surfaces and requires a fresh context-isolated review of the current
  bounded packet;
- a fundamental reframe or several interacting invalidated surfaces requires
  a full fresh review rather than a narrow correction check.

A fresh review run receives the current plan and only the prior unresolved
findings or decisions needed to understand the target; it does not inherit
the planner conversation. The same reviewer may verify an exact correction,
but a materially new design or owner-directed alternative uses a newly
isolated reviewer to reduce anchoring.

During unfinished initial planning, `change-initiate` owns these direct
revisions. After plan-only approval or entry into execution or review,
material planning revisions use `change-update`. Embedded or standalone
Update preserves the prior `plan-review.md` baseline when the delta is
nonmaterial, marks the affected review surface stale when it is material,
and obtains required focused or full independent plan review before execution
continues. Later post-execution `change-review` does not substitute for this
pre-remediation design check.

A fixed revision limit was rejected because one local correction and one
strategic replan do not have the same convergence needs.

### Support owner-requested review of an existing change

Add `.agents/skills/plan-review/SKILL.md` as a thin supporting entry point for
one named existing OpenSpec change. It confirms that every required planning
artifact is complete, coherent, and Apply-ready, verifies that execution has
not begun, freezes the reviewed checkpoint, and runs the shared
independent-review method. Incomplete plans return to planning; executing or
executed changes use their current lifecycle or post-execution review route.

`plan-review` records the reviewer's findings, evidence, suggested remedies,
verdict, configuration, and limitations in `plan-review.md`. It owns no
finding disposition, plan edit, implementation, approval, readiness, or
delivery authority. `change-initiate` and `roadmap-develop` continue applying
the same review and plan-feedback methods internally at their ordinary
approval boundaries; they do not invoke the owner-facing entry point.

After a direct review:

- `Ready` with no actionable finding returns directly without invoking Update;
- optional advice returns directly unless the owner asks to have it assessed;
  and
- every `Blocking`, `Should fix`, or possible `Human judgment` finding flows
  immediately to assessment-only `change-update`. Optional advice follows the
  same route when the owner asks to have it assessed.

Assessment-only Update receives the review output as feedback. It does not
repeat the open-ended challenge. It verifies material claims as needed,
records its own dispositions separately from the reviewer advice, and returns
one governing recommendation with the exact correction set, affected
artifacts, validation and re-review effects, and any consequential owner
decision. It may update the advisory review record but must leave proposal,
design, specifications, tasks, roadmap state, implementation, approval, and
readiness unchanged until the owner authorizes an exact option.

This keeps public routing uniform for every eligible pre-execution plan while
preserving lifecycle ownership. The reviewer discovers what may be wrong;
Update decides what response to recommend; the owner authorizes consequential
corrections. A second public reviewer skill was rejected because automatic
subagent and owner-mediated fresh-task review are transports for this same
method, not separate workflows. Forcing non-actionable results through Update
was rejected as duplicate work.

### Apply the method before each workflow's approval boundary

`change-initiate` classifies after all Apply-required artifacts are complete
and before it declares the plan apply-ready or invites `change-execute`.

`roadmap-develop` classifies after research has produced a complete objective,
options, recommendation, minimum sequence, proof, boundaries, and proposed
artifact paths, but before it requests owner approval to write or revise the
roadmap. This timing catches strategic defects before the owner is asked to
approve them and preserves the existing no-write-before-approval rule.

Clear roadmap status, wording, or mechanically established sequence updates
can be `not needed`. A new objective does not automatically require review
merely because it is a roadmap; its actual architecture, risk, complexity,
scope, dependency, sequencing, reversibility, evidence, and decision cost
determine the result. In practice, a novel multi-change objective with
important architecture or several credible sequences will normally be
`required`.

Review after owner approval was rejected as the default because material
findings would force the owner to reconsider an approval that should not have
been requested yet.

### Choose one transport for the same review procedure

Automatic subagent review and owner-mediated fresh-task review use the same
input packet, reviewer authority, required output, and governing-workflow
handling. Only packet transport differs.

When the host cannot launch an isolated reviewer and review is `required`,
preserve the owning workflow's resumable state and return a self-contained
review input packet plus a copyable prompt. For a change, that state is the
exact checkpoint and pending `plan-review.md`. For a roadmap recommendation
that cannot yet be written, the input packet embeds the complete provisional
recommendation, facts, assumptions, options, evidence references, and
limitations without creating a project-owned artifact.

The owner sends the input packet to a fresh task with no inherited planning
conversation. That task operates in prompt-driven mode with `Phase: None`,
remains read-only, and returns a review output packet containing the actual
reviewer configuration or limitation, target and manifest, findings and
evidence, verdict, and unresolved human decisions. It makes no disposition or
repository write.

The owner returns the output packet to the paused governing workflow. When the
original context cannot continue, the owner invokes the owning workflow with
both packets. That workflow verifies target, checkpoint, and manifest identity
before it persists review, records dispositions for findings, changes any
authorized artifact, validates, or resumes.

After either transport, the governing workflow resolves evidence and exact
corrections within its authority. When a finding instead exposes a
consequential choice that evidence and existing authority cannot settle, it
asks the owner one focused decision question. The request distinguishes the
reviewer's recommendation from the governing workflow's assessment and
presents the credible options, evidence, trade-offs, recommendation, and
readiness effect. The owner decision is recorded separately before the
finding is dispositioned. An unresolved consequential human judgment prevents
readiness or approval.

For `recommended` review, run automatically when an isolated reviewer is
available. If not, state the limitation and return the useful planning result
with two clear paths: perform the same manual input/output packet exchange, or
proceed without review. The latter is a declined recommendation, not a waived
prerequisite.

For `not needed`, record the classification and reasons, perform the existing
workflow quality gate, and continue normally.

Silently treating self-review as independent was rejected because it would
make the evidence false. Creating a roadmap file merely to checkpoint an
unapproved recommendation was rejected because it violates roadmap authority.

### Separate feedback, direction, and human decisions

Independent review and feedback response are different activities. The
reviewer identifies findings, evidence, consequences, possible remedies, and
a verdict. The governing agent assesses that input, decides its disposition,
forms the governing recommendation, and determines whether existing authority
permits a correction. The shared standard will present these activities in
separate top-level sections.

Owner input is classified from its meaning:

- **Feedback** asks for assessment of an observation, concern, or suggestion.
  The agent investigates as needed, recommends no change or the smallest
  correction, and leaves mutation for existing or separately supplied
  authority.
- **Direction** identifies the correction or result the owner wants. It
  authorizes the smallest bounded route to that result without a redundant
  assess-versus-implement question.
- **Ambiguous material input** could reasonably be either feedback or
  direction and could materially change planning or implementation. The agent
  asks the owner which result is intended before mutating.

The governance contract owns this shared interpretation because it applies to
complete plans and completed implementations. Planning workflows use it when
responding to plan feedback. `change-review` uses it when completed execution
receives owner input. Direction remains subject to ordinary scope and safety
limits and does not authorize an unclear result, a new important consequence,
expanded scope, destructive or external effects, or unaccepted risk.

A reviewer may flag a possible human decision, but the governing agent applies
the final test. Human judgment is required only when focused investigation
shows that evidence, applicable requirements and standards, and existing owner
decisions do not determine one authorized response, and the remaining choice
can materially change the outcome, scope, architecture, behavior,
permissions, risk treatment, external effects, proof, acceptance, or another
consequential boundary. Resolvable factual questions, corrections determined
by accepted rules, and actions already covered by clear authority do not meet
the test.

When human judgment is required, the governing recommendation identifies the
exact decision, credible options, material consequences and trade-offs,
evidence and uncertainty, the agent's recommended option and reason, and what
remains blocked without an answer. This replaces the longer standalone
owner-question procedure with a definition of how the governing actor forms
and conveys its recommendation.

Direct `plan-review` is limited to a complete Apply-ready plan before
execution. This keeps the supporting skill at the planning approval boundary.
Incomplete targets return to planning; once execution begins, plan questions
belong to the current lifecycle workflow, and completed execution is assessed
through `change-review`. Allowing direct plan review during or after execution
was rejected because it overlaps the lifecycle review and creates competing
response routes.

### Preserve upstream and lifecycle ownership

Upstream OpenSpec continues to own Explore, artifact discovery, instructions,
generation order, dependency reporting, and strict validation.

OpenSpec Explore remains the preferred upstream thinking stance. It is strong
at grounded codebase investigation, option comparison, diagrams, risks, and
mid-change exploration, but it does not reliably require premise challenge,
current landscape research, forced alternatives, build-versus-reuse checks,
incremental owner decisions, a cold second opinion, or a decision-completeness
handoff. This change puts those missing challenges in independent review at
the approval boundary. The separate `strengthen-project-exploration` change
will add the earlier exploration method to another section of this same
standard and add a thin Governance Kit wrapper; this change does not fork the
generated Explore skill or pre-implement that later section.

This change's section of the shared standard owns the advisory review method
and the common plan-feedback response that consumes review findings.
`change-initiate` retains target qualification, roadmap or standalone trace,
initial artifacts, documentation and evidence planning, review
classification and reconciliation, checkpoint, and handoff.
`change-update` retains approved-plan correction authority, adds
assessment-only handling of direct-review findings and owner feedback, and
owns review-baseline preservation or invalidation for later plan corrections.
`roadmap-develop` retains objective qualification, Explore, research,
recommendation, owner approval, project-owned roadmap and support material,
validation, checkpoint, and strategic stop.
`plan-review` provides read-only direct review of a complete Apply-ready named
change before execution and hands actionable findings to assessment-only
Update without owning dispositions, planning edits, or a phase.
`change-review` retains fresh post-execution verification and applies the
governance-owned feedback-versus-direction and human-decision rules.

No upstream planning-review mechanism with equivalent proportional
classification, isolation, findings, and unavailable-reviewer continuation is
currently present in the installed OpenSpec workflows. Reconsider the local
method if upstream supplies it.

## Documentation Plan

### Shared independent planning review

- **Scope element:** Proportional classification, bounded packet, automatic and
  manual review transports, reviewer output, separate plan-feedback response,
  human-decision test, repeat conditions, durable record, and
  unavailable-reviewer behavior.
- **Audience and lasting need:** Every planning workflow and reviewer needs one
  canonical method; owners need consistent meaning across change and roadmap
  work.
- **Document and location:** Add
  `.openspec-kit/standards/planning-and-exploration.md` with the complete
  independent-review section and an explicit section boundary for later
  exploration rules.
- **Action:** `ADD`.
- **References to update:** Add the standard to
  `.openspec-kit/GOVERNANCE.md`; link it from the planning consumers and the
  kit README; keep post-execution feedback interpretation in governance.
- **Proof:** Fresh-reader check, link inspection, consumer responsibility map,
  classification scenarios, and Human Acceptance 1-2.

### Change-initiation consumption

- **Scope element:** Timing after complete artifacts, change-specific packet,
  `plan-review.md`, Apply-readiness effect, direct owner-requested review,
  checkpoint fallback, and execution handoff.
- **Audience and lasting need:** Planning agents need phase-specific actions
  without a copied review rubric.
- **Document and location:** Update
  `.agents/skills/change-initiate/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The shared standard and
  `openspec/specs/change-initiation/spec.md`.
- **Proof:** Strict validation, link and responsibility inspection, and real
  review of the pending `add-toolkit-installation` plan.

### Change-update consumption

- **Scope element:** Assessment-only review of an existing approved plan,
  preservation or invalidation of the review baseline, focused or full fresh
  review after material correction, and stop-before-resume behavior.
- **Audience and lasting need:** Owners and execution or review agents need a
  truthful route for later plan feedback without mixing post-execution
  findings with planning review.
- **Document and location:** Update
  `.agents/skills/change-update/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The shared standard and
  `openspec/specs/change-update/spec.md`.
- **Proof:** Pending-plan, approved-plan, embedded correction, nonmaterial
  feedback, and material redesign scenarios.

### Roadmap-development consumption

- **Scope element:** Timing before owner approval, strategic packet, roadmap or
  support-record result, no-write boundary, and manual input/output packet
  fallback.
- **Audience and lasting need:** Roadmap agents and owners need independent
  challenge of important objective, architecture, scope, sequence, dependency,
  risk, and proof decisions.
- **Document and location:** Update
  `.agents/skills/roadmap-develop/SKILL.md`.
- **Action:** `UPDATE`.
- **References to update:** The shared standard and
  `openspec/specs/roadmap-development/spec.md`.
- **Proof:** Strict validation, clear-update skip scenario, consequential
  roadmap scenario, owner-approval boundary inspection, and real roadmap use.

### Owner orientation

- **Scope element:** Why review may run before change execution or roadmap
  approval and what happens without an isolated reviewer.
- **Audience and lasting need:** Project owners need concise expectations and
  the distinction from post-execution `change-review`.
- **Document and location:** `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Link the shared standard rather than duplicating
  its rubric.
- **Proof:** Fresh-reader and link checks.

### Direct plan-review entry point

- **Scope element:** Direct owner invocation for independent review of one
  named complete Apply-ready pre-execution OpenSpec change plan, direct return
  for non-actionable results, and assessment-only Update for actionable
  feedback.
- **Audience and lasting need:** Owners need one review command and one
  governing correction recommendation; agents need an unambiguous
  non-duplicative handoff.
- **Document and location:** Add
  `.agents/skills/plan-review/SKILL.md`; route it from
  `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/README.md`.
- **Action:** `ADD`.
- **References to update:** The shared planning-and-exploration standard and
  the change-initiation and change-update capability deltas.
- **Proof:** Fresh-reader check, complete, incomplete, executing, and executed
  target scenarios, `Ready`, optional, and actionable-finding handoffs,
  responsibility-map search, skill discovery, links, distribution,
  and Human Acceptance 1.

### Shared owner-input and change-review response

- **Scope element:** Feedback, direction, ambiguous material input, the
  governing-agent human-decision test, and post-execution review routing.
- **Audience and lasting need:** Owners need clear instructions to have their
  intent followed without redundant questions; review agents need one test for
  when a recommendation must return for human judgment.
- **Document and location:** Update `.openspec-kit/GOVERNANCE.md`,
  `.agents/skills/change-review/SKILL.md`,
  `.agents/skills/change-execute/SKILL.md`, and the concise owner orientation
  in `.openspec-kit/README.md`.
- **Action:** `UPDATE`.
- **References to update:** Add `governed-work` and `change-review` capability
  deltas and link planning feedback handling to the governance-owned intent
  rule.
- **Proof:** Feedback, direction, ambiguous-input, factual-resolution,
  consequential-choice, and post-execution review scenarios plus a
  fresh-reader check.

## Implementation and Evidence Boundaries

Implementation may change only:

- `.openspec-kit/standards/planning-and-exploration.md`;
- the affected owner-input link in
  `.openspec-kit/standards/operations-and-handoffs.md`;
- `.openspec-kit/GOVERNANCE.md` and `.openspec-kit/README.md`;
- `.agents/skills/plan-review/SKILL.md`;
- `.agents/skills/change-initiate/SKILL.md`,
  `.agents/skills/change-update/SKILL.md`, and
  `.agents/skills/roadmap-develop/SKILL.md`;
- `.agents/skills/change-review/SKILL.md`;
- `.agents/skills/change-execute/SKILL.md`;
- `openspec/specs/change-initiation/spec.md`,
  `openspec/specs/change-update/spec.md`, and
  `openspec/specs/roadmap-development/spec.md`;
- focused checks or fixtures only if execution demonstrates that prose and
  real-use inspection cannot protect the classification contract; and
- this change's artifacts and `evidence.md`.

Minimum evidence dependencies are the current pending
`add-toolkit-installation` plan as the first real-use target; current
governance state and override rules; the change-boundary, roadmap,
architecture, research, testing and evidence, documentation, and operations
standards; the accepted initiation, Update, roadmap-development,
governed-work, and review contracts; upstream OpenSpec planning and Explore
instructions; host subagent and model-selection semantics; the distribution
boundary; and the exact implementation checkpoint. A change to those sources
requires repeating only the affected classification, isolation, documentation,
approval-boundary, strict-validation, or real-use check.

## Risks / Trade-offs

- **Classification becomes a disguised size threshold** → Use consequences,
  reversibility, uncertainty, decision cost, and boundaries; treat counts only
  as prompts.
- **Review runs on trivial maintenance or clear roadmap updates** → Require all
  `not needed` conditions to be considered and record a short skip reason.
- **A risky plan or strategy is mislabeled simple** → Make architecture,
  permissions, data, public, external, operational, strategic, sequencing,
  proof, and difficult-recovery effects explicit required triggers.
- **The standard becomes an abstract universal checklist** → Keep one bounded
  method and require each consumer to supply phase-specific packets, record
  locations, authority, and stops.
- **The reviewer inherits the planner's framing** → Exclude the conversation
  and private reasoning; supply completed planning results plus focused facts.
- **The reviewer proposes unrelated scope** → Tie findings to the authorized
  outcome and route independent outcomes to their owning workflow.
- **Review loops indefinitely** → Re-run only when corrections invalidate the
  earlier result; stop for unresolved owner judgment rather than debating.
- **No subagent is available** → Use the shared manual input/output packet
  exchange and never mislabel self-review.
- **Roadmap fallback creates an unapproved artifact** → Embed the unwritten
  recommendation in the review input packet; preserve the
  no-write-before-approval rule.
- **Planning findings become confused with execution defects** → Use
  `plan-review.md` only for plan review and reserve `findings.md` for
  post-execution review.
- **The direct entry point becomes a competing workflow** → Keep it
  review-only, give it no phase or planning ownership, and send only
  actionable feedback to assessment-only Update while the common method
  remains in the shared standard.
- **Review and Update duplicate analysis** → Let review discover issues and
  suggest remedies; require Update to assess only the supplied feedback,
  verify material claims as needed, and form the governing correction
  recommendation.
- **A curious review request silently becomes remediation** → Permit only
  the advisory record and read-only Update assessment, and always return an
  explicit owner choice before changing the plan, approval state, readiness,
  or implementation.
- **A later correction relies on stale review** → Record the reviewed
  checkpoint and surfaces, invalidate only material deltas, and block
  execution until required focused or full re-review completes.
- **Model guidance becomes host-specific fiction** → State Codex's
  recommended configuration, allow an equivalent advanced reviewer elsewhere,
  and disclose when selection or reasoning control is unavailable.
- **Package suggestions are speculative or stale** → Require repository
  evidence and current primary documentation when dependency choice matters.
- **The installation plan drifts after this overlapping delivery** → Use it
  as the first real review target and requalify its current planning baseline
  before execution.

## Migration Plan

1. Re-read the current pending `add-toolkit-installation` plan and record its
   exact checkpoint and overlap as a later real-use target, not a prerequisite.
2. Add the shared planning-and-exploration standard, its independent-review
   section, and governance router link without pre-implementing the later
   exploration section.
3. Update the initiation, Update, and roadmap-development accepted contracts
   through this change's deltas.
4. Update `change-initiate`, `change-update`, and `roadmap-develop` with only
   their phase-specific consumption, record, invalidation, and fallback
   behavior.
5. Add concise owner orientation without changing lifecycle routing.
6. Exercise classification, dedicated record, owner feedback, Update
   invalidation, and model selection across focused change and roadmap
   packets.
7. After implementation is available, independently review the current
   `add-toolkit-installation` plan as the first real-use case and preserve its
   owner-controlled correction route.
8. Inspect the no-isolated-reviewer branches, manual packet reconstruction,
   roadmap no-write boundary, responsibility map, links, distribution,
   strict OpenSpec validation, and exact diff; record evidence and
   limitations.
9. Checkpoint the exact implementation and evidence paths and stop for
   independent post-execution `change-review`.
10. Add the owner-approved thin `plan-review` supporting entry point, update
    only its shared routing and orientation, exercise pending and approved
    change routes, and return the correction for fresh independent review.
11. Attenuate direct `plan-review` routes to review-only authority, require an
    owner handoff after every verdict, exercise unchanged, discussion,
    plan-only, and bounded plan-and-delivery choices, and return for fresh
    independent review.
12. Replace state-based direct-review routing with one complete-plan review
    route: return non-actionable results directly and send actionable findings
    to assessment-only Update.
13. Put one feedback-assessment procedure in the shared standard, make
    initiation and Update consume it without repeating critique, preserve
    proportional exploration and re-review, validate, checkpoint, and return
    for fresh independent review.

Rollback is an ordinary revert of the implementation checkpoint. Existing
plans and roadmaps remain valid because `plan-review.md` is an optional
planning support record rather than a new Apply-required schema artifact.

## Open Questions

None. The shared-standard ownership, proportional criteria, dedicated
planning-review record, three consumer boundaries, thin direct supporting
entry point, and shared manual input/output packet protocol resolve the
expanded scope.
