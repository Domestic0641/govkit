# Change boundaries

Use this standard when shaping, updating, or reviewing an OpenSpec change.

## Choose the minimum sufficient result

At each planning decision, use **OBJECTIVE -> BASELINE -> CHALLENGE ->
RECONCILE** to choose the simplest complete result. Apply it proportionately:
a narrow correction may need only a brief comparison of its few material
differences, while a consequential plan needs enough detail to make its lower
bound credible.

1. **OBJECTIVE:** Identify the underlying need, the governing roadmap or
   standalone objective, the current change boundary, and the first useful
   complete outcome for this change. Say how to show it works and what counts
   as done. When these are unclear, help the owner settle them from what is already known. Ask only
   questions that would change the plan.
2. **BASELINE:** Establish the smallest credible complete outcome that advances
   that objective and the smallest credible complete plan that safely and
   truthfully delivers the outcome. An incomplete partial control is not a
   lower bound. Neither is an obviously oversized service, database,
   framework, registry, platform, or other comparison that avoids the real
   decision.
3. **CHALLENGE:** Compare the candidate with both baselines. Inspect every
   material difference in behavior, architecture, state, specifications,
   documentation, infrastructure, compatibility, recovery, migration,
   environment coverage, operating burden, and proof. Preserve correctness,
   security, permission, safe delivery, cleanup, and truthful evidence.
4. **RECONCILE:** Classify each material addition as necessary now, owned
   elsewhere, optional and deferred, or a separate consequential outcome that
   needs its existing owner-decision route. Remove or route unsupported work.
   For retained complexity, name the current requirement, safeguard,
   delivery need, compatibility, migration, recovery, documentation, or proof
   obligation that makes the smaller route incomplete.

Repeat only the affected comparison when feedback, evidence, or correction
materially expands the outcome, plan, proof, compatibility, infrastructure,
state, recovery, environment coverage, operating burden, roadmap allocation,
or lasting maintenance. Do not require a fixed number of alternatives or a
checklist artifact; require a credible comparison that addresses the actual
decision.

Minimum sufficiency is not minimum files, tasks, tests, components, or words.
A smaller candidate is not sufficient when it weakens required behavior,
safety, delivery, documentation, or truthful proof. Record useful excluded
work only through a separately authorized future-idea or roadmap route; an
observation or finding does not promote itself into active scope.

For example, several supported canonical writers may require authoritative
remote serialization. The minimum complete plan may retain a lease while still
rejecting a database, queue, or generalized coordination service.

### Apply the rule where each decision is made

Roadmap Develop applies the procedure to its proposed sequence of items. Change
Initiate applies the complete procedure first to the proposed change outcome
and then to the proposed plan before confirmation; it repeats the affected
comparison after material expansion. Plan Review independently challenges both
comparisons. It rejects a bare minimality conclusion, incomplete or obviously
oversized alternatives, later-item absorption, and retained complexity without
a concrete current reason. For a roadmap-origin plan, it assesses captured
origin and actual change-owned prerequisites without recurring strategy-fit
checks. Roadmap Develop Review checks strategy and sequence themselves.

After the plan is stable, Change Execute applies the plan-relative portion of
the procedure to each material implementation addition. It chooses the
smallest credible implementation that completely satisfies the approved
requirements, tasks, safeguards, documentation, and proof. It removes
unnecessary implementation complexity, records why plan-required complexity is
necessary, and routes a plan-changing result through the existing review and
update sequence. Change Review independently compares delivery with the
objective and approved plan. It distinguishes implementation overbuild, plan
defects, roadmap defects, necessary complexity, and a proposed separate
outcome, then routes the finding without implementing a remedy.

For every governed change, also explain what each important partial or
terminal result means for the confirmed outcome and include the requirements
and prerequisites needed to achieve it. Apply the complete rule in [Preserve
the confirmed outcome through
delivery](planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery).

### Keep supporting work tied to the objective that needs it

Supporting work includes prerequisites, split changes, optional reports or
helpers, and proof work. It continues to serve the objective that made it
necessary. Preserve that objective, why the work was discovered, the relevant
requirements, and its stopping conditions wherever the work is planned or
reviewed. Moving it into another file, component, roadmap item, or OpenSpec
change does not make it a separate outcome.

Supporting work may still need its own roadmap item or change when combining it
with the rest would create a material problem involving authority, safety,
permission, rollback, recovery, coherent delivery, risk, or proof. The separate
piece must deliver one coherent and safe result that can be implemented,
reviewed, and proved honestly. Its proposal records the original objective and
why the work was discovered. Its design explains why separate delivery is
necessary and which requirements from the original objective still apply.

Making supporting work its own outcome is a different decision. It requires
useful value now, such as current users or immediate risk reduction, and
explicit owner approval. Separate scheduling, technical usefulness, or possible
future reuse is not enough.

### Keep proof tied to the decision it supports

Proof apparatus, fixtures, validators, scorers, recovery, proof venues, and
evidence-only helpers remain tied to the decision they are meant to support.
They inherit its objective, practical limits, and stopping conditions. A
separate file, module, or change does not give that work its own outcome.

This is a specialist application of the supporting-work rule above. Making
proof work a durable capability with its own outcome requires explicit owner
approval and evidence that it is useful on its own now. Reconsider the
boundary when proof proposes a persistent service, privileged helper, new
configuration or credential surface, build pipeline, backup or recovery
integration, reusable CLI or API, or separate install, upgrade, or removal
lifecycle. These signs require reconsideration; they are not automatic
prohibitions.

## A sufficient change

An OpenSpec change that delivers its own outcome must satisfy all of these
criteria. Supporting work placed in a separate change for one of the material
delivery reasons above must also satisfy them for the result that change
actually delivers, while remaining tied to the original objective.

- **Coherent outcome:** it produces one understandable result, with explicit
  exclusions, rather than a bundle joined only by timing or convenience.
- **Useful now or necessarily separate:** the change either delivers value on
  its own now, or contains supporting work that must be delivered separately
  for one of the material reasons above and remains necessary for the original
  objective.
- **Everything needed to succeed:** it contains the implementation, documentation,
  migration, cleanup, and evidence required for that result to work honestly.
- **Honest proof:** its primary real-use scenario can prove the result the
  change actually delivers without pretending the original objective is already
  complete.
- **Coherent decisions and risk:** its important owner decisions, failure
  risks, proof, rollback, and reconsideration point belong together.
- **One governed execution:** it can be implemented, documented, and proved
  through one complete execution phase composed with upstream Apply, without
  an artificial intermediate stop.
- **Safe delivery:** completing it does not leave an unusable, misleading, or
  predictably unsafe project state.

A change may include research, architecture, implementation, documentation,
tests, refactoring, and migration when they are necessary to close that one
outcome. Do not split supporting work merely because it is a different kind of
task, and do not add generalized infrastructure or future extensibility the
outcome does not require.

## Combine work that is too small

Combine a deliverable with its downstream outcome when it has no standalone
present value, cannot be used or proved honestly without that outcome, and
exists only to enable it. A private helper used by one new workflow, the
workflow's required documentation, and its risk-justified regression check
normally belong to the workflow's change.

An enabling capability can be a separate change when it is independently
usable and provable now, reduces a present operational or safety risk, or has
multiple current consumers. “It may be reusable later” is not sufficient.
It may also use a separate change without providing value on its own when the
accepted [supporting-work rule](#keep-supporting-work-tied-to-the-objective-that-needs-it)
identifies a material reason for separate delivery. Without either basis,
combine it.

## Split work that is too large

Split outcomes into separate changes when each can succeed, provide present
value, be accepted, and be delivered safely without relying on the other.
Separate changes are also required when parts:

- need independent owner decisions or can reasonably be deferred separately;
- have materially different failure risks, proof, rollback, or reconsideration
  points;
- serve unrelated primary real use scenarios; or
- cannot be implemented and proved coherently in one governed execution.

Keep parts together when separation would create an unusable or unsafe
intermediate state, require a risky double migration, prevent a necessary
atomic transition, or make either change's proof depend on pretending the other
is complete. The combined change must still meet every sufficiency criterion.

Task count, file count, and estimated size are warning signals, not quotas or
substitutes for this test.

## Decide whether a correction stays in this change

A correction stays in the current change when it still produces the same
outcome, fits the same roadmap item when one exists, and can be delivered and
proved in the same execution.

Use `osgk-change-update` when owner feedback, observed behavior, or new information
makes the approved plan materially inaccurate. Update the affected
requirements, decisions, tasks, evidence, acceptance, or approach so the plan
describes the corrected result. Ordinary implementation detail already
allowed by the plan does not need a planning update.

Consider the combined effect of corrections, not only each correction by
itself. If a series of fixes would materially change the approved architecture,
infrastructure, permissions, responsibilities, operating burden, or lasting
maintenance—or no longer clearly serves the approved outcome—stop the affected
work and return through Plan Review and Change Update. The fixes are not
automatically wrong; the point is to review the changed plan as a whole.

For example, if review finds that a workflow instruction is unclear, rewriting
that instruction and updating the plan to describe the clearer wording can
remain in the same change when the behavior and risk stay the same.

## Decide when a correction needs a new decision

An implementation fix, an update that makes the plan describe that fix
accurately, and checks repeated because of the fix all remain work toward the
approved result when they add no important effect or risk. Governance decides
whether the existing approval covers that work.

Ask the owner for a new decision when the correction creates a new outcome,
expands beyond the approved files or directly related rules, importantly
changes behavior or risk, or adds a destructive, external, or permission
effect.

Use roadmap development when the roadmap's protected objective, outcome,
sequence, dependencies, boundaries, status, planned proof, or other strategic
meaning must change. Use the [roadmap-impact
taxonomy](roadmaps.md#decide-whether-a-review-response-changes-the-roadmap)
for an exact current-item text update that preserves those relationships. Use
a separate change when the correction has become an independent outcome or no
longer fits one coherent execution.

## Change versus roadmap

Use the [roadmap standard](roadmaps.md) when one functional objective
needs multiple sequenced changes and durable strategy. Research or architecture
inside one sufficient change does not by itself require a roadmap.
