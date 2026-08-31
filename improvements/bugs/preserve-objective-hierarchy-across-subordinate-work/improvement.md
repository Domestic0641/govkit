# Preserve objective hierarchy across subordinate work

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Preserve objective hierarchy across subordinate work
- **Classification:** bug
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

A prerequisite discovered inside a bounded governed experiment was promoted
into a standalone durable capability. The new change retained the technical
reason for the prerequisite but no longer remained constrained by the parent
experiment's decision value, effort boundary, next usable state, or stopping
conditions. Planning and review then made the new capability complete and safe
relative to its asserted objective, producing a large permanent subsystem that
was later judged disproportionate and retired before any live effect.

The Governance Kit should preserve objective alignment transitively from a
roadmap objective or legitimate standalone owner objective through change
outcomes, subordinate prerequisites, separately executed support changes, and
implementation. Creating a separate change must not establish independent
objective value or reset proportionality by itself.

## Current understanding and evidence

The current change-boundary standard already requires planners and reviewers
to preserve the parent objective first, select the minimum sufficient next
usable state, require standalone present value and independent proof, combine
enabling work that exists only for its downstream outcome, and compare a
credible simpler complete alternative. The accepted Change Initiate and Plan
Review behavior also distinguishes objective-to-change sufficiency from
change-outcome-to-plan sufficiency.

One sanitized project-local failure trace nevertheless passed those gates:

- A bounded experiment asked whether an existing Linux environment could
  control genuine RDP-only ETL through an existing managed Windows
  environment. It excluded permanent controllers and new host capabilities,
  bounded effort and effects, and stopped its first connectivity generation
  when ordinary name resolution failed.
- Read-only diagnosis showed that private name resolution was available through
  the existing VPN interface while ordinary process resolution failed. This
  established a repairable prerequisite, not the experiment's feasibility or
  a need for a permanent resolver product.
- A new standalone change then broadened an accepted host-administration
  contract to support durable regular-file resolver recovery. Its records said
  it supplied a prerequisite for a later experiment retry while also claiming
  an independently complete resolver outcome and no active parent relationship.
- Plan Review challenged the child plan's safety and completeness. Its findings
  required a coordinator state machine, crash-consistent recovery, permanent
  installation, service/timer/boot recovery, concurrency control, lifecycle
  operations, extensive proof, and completion-blocking live acceptance. It did
  not reopen whether that permanent outcome was required by the originating
  experiment.
- Delivery accumulated roughly 2,300 production lines, 1,200 focused test
  lines, three persistent service-manager units, host-admin integration, and
  lasting operator documentation. Repeated review findings further hardened
  that architecture while preserving the resolver objective.
- The owner later corrected the objective: the parent experiment needed only a
  temporary exact-host resolution test, one ordinary lookup, immediate exact
  restoration, and a stop before RDP. The permanent subsystem was removed,
  independently reviewed, accepted, and archived without any installation,
  resolver mutation, activation, RDP retry, or related Human Acceptance.

Detailed sanitized observations and checkpoint roles are preserved in
[`evidence.md`](evidence.md). This is one project-local trace and does not
establish frequency or generality.

The parent experiment later supplied a second failure form after the permanent
resolver subsystem had been retired. Subordinate machinery remained inside the
parent change, but successive corrections expanded experiment apparatus,
fixtures, prerequisite orchestration, configuration binding, recovery, and
attendance controls. Later attempts still stopped before the existing Windows
launcher. Local review improved each mechanism while the complete trajectory
became less proportionate to the parent feasibility decision.

This evidence shows that objective promotion need not create a child change.
Internal apparatus or support work can acquire an implicit objective and
proportionality budget of its own. Technical coherence, improved safety, or
internal completeness does not make that subordinate objective independently
valuable.

## Exploration, ideas, and options

Three responses were considered:

1. Add another general minimum-sufficiency or anti-complexity rule. This would
   duplicate accepted behavior and misdiagnose a provenance and enforcement
   failure as missing doctrine.
2. Require every prerequisite to remain inside its parent change. This would
   obstruct legitimate lifecycle decomposition needed for coherent authority,
   rollback, safety, or execution.
3. Preserve originating-objective provenance across decomposition and require
   explicit, evidence-backed promotion before subordinate work becomes an
   independent outcome.

The third option is the smallest credible correction. It composes with current
change-boundary and outcome-preservation rules without adding a phase, global
objective registry, rigid hierarchy artifact, or keyword checklist.

## Recommendation and likely value

Strengthen Change Initiate and Plan Review so work discovered inside an active
roadmap item, change, experiment, execution, or review retains its originating
objective and discovery reason even when another OpenSpec change owns its
execution.

Apply that originating objective transitively to child changes, internal
prerequisites, experiment apparatus, fixtures, validators and scorers, recovery
machinery, and support code. These surfaces remain constrained by the parent
decision value, effort boundary, next usable state, and stopping conditions
unless independently sufficient value is explicitly established.

Before treating discovered work as an independently owned outcome, classify it
as one of:

- **Subordinate enabling work:** it exists only to advance the current parent
  outcome and remains constrained by that outcome's decision value, effort
  boundary, next usable state, and stopping conditions.
- **Independently sufficient enabling outcome:** it has demonstrated present
  independent value, is honestly usable and provable separately, serves
  multiple current consumers, or reduces a current independent operational or
  safety risk.
- **Strategic reframing:** it changes the roadmap objective, sequence,
  dependency, boundary, or planned proof and therefore routes through Roadmap
  Develop.

Promotion from the first class to the second should require an explicit owner
decision supported by present independent value. Persistent services,
boot-time behavior, permanent privileged installation, reusable APIs or CLIs,
independent install/upgrade/remove lifecycles, reusable transaction machinery,
and substantial lasting maintenance burden are reconsideration signals, not
mechanical quotas.

Plan Review should distinguish two questions:

1. **Objective sufficiency:** Is this the smallest independently justified
   outcome needed relative to the originating parent objective?
2. **Plan sufficiency:** Given that confirmed outcome, what is the smallest
   complete way to deliver it safely and honestly?

Repeated corrections that materially increase architecture, infrastructure,
proof, privilege, or maintenance cost should trigger renewed parent-relative
objective and simpler-alternative assessment. This must not weaken legitimate
safety, recovery, permission, or evidence requirements. It should instead
allow those requirements to reveal when the selected outcome no longer repays
its originating decision value.

The same cumulative reconsideration applies within one change. Trigger it when
successive corrections improve only setup or apparatus, repeated terminal
failures provide no evidence about the decision-bearing action, or architecture,
privilege, fixture/test burden, recovery, or operator ceremony grows materially.
The response is to reconsider methodology, the parent objective, cheaper
evidence, a simpler faithful alternative, and stop or reframe—not merely to
continue hardening the locally selected mechanism. These are proportional
signals, not universal counts or complexity quotas.

The likely value is earlier rejection or reframing of locally coherent but
globally disproportionate child objectives, without forcing all prerequisite
work into one large change or preventing independently valuable capabilities
from receiving their own lifecycle.

## Related proposals and roadmap fit

The archived and adopted `preserve-user-outcomes-through-delivery` packet is
the closest foundation. It preserves confirmed outcome meaning through
planning and delivery and addresses subordinate terminal results, but it does
not explicitly preserve originating-objective provenance across a newly
separated change or require evidence before promotion to standalone value.

`bounded-adaptive-experiment-authority` may reduce unnecessary stops and
replanning inside experiments, but it owns finite adaptive authority rather
than change-boundary promotion. `proportional-test-evidence-architecture`
addresses proof-system cost; accumulated resolver tests are consequence
evidence here, not the root defect. `close-plan-review-obligation-and-terminal-
evidence-gaps` addresses missing plan obligations and inaccurate prerequisite
evidence, not creation of a self-justifying child objective.

No active packet completely owns this provenance and promotion defect. No
roadmap relationship is proposed. Adoption and prioritization remain future
Governance Kit decisions.

Portfolio recommendation: prioritize this after method selection and
proof-system proportionality, or include its narrow transitive-objective rule
in the same bounded plan when that remains coherent. Do not merge away its
distinct ownership of objective provenance and implicit subordinate outcomes.

## Optional supporting material

- Detailed evidence: [`evidence.md`](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not claim that prerequisites must always remain in their
parent change, that permanent infrastructure is inherently disproportionate,
or that implementation complexity can override required safety. It does not
prescribe one universal hierarchy artifact, automatic promotion rule, or
complexity quota.

The evidence is one detailed trace from one project. Private hostnames,
resolver values, addresses, credentials, connection paths, and unrelated
operational details are intentionally omitted. Capture grants no roadmap
adoption, OpenSpec change, implementation, remote submission, publication, or
deployment authority.
