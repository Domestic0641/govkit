# Change boundaries

Use this standard when shaping, updating, or reviewing an OpenSpec change.

## Choose the minimum sufficient result

At every planning boundary, keep the smallest complete result that reaches the
settled next usable state. Apply this hierarchy in order:

1. preserve the parent objective and its required next usable state;
2. preserve dependency closure and safe delivery, including correctness,
   security, permission, recovery, compatibility, migration, and cleanup that
   the result actually needs;
3. preserve the documentation and observable proof needed to use the result
   honestly and verify its claims; and
4. remove independently deferrable behavior, optional generality,
   infrastructure, compatibility breadth, or future extensibility that no
   current requirement or evidence-backed near-term consumer needs.

Minimum sufficiency is not minimum files or tasks. A smaller proposal is not
sufficient when it weakens required behavior, safety, delivery, documentation,
or truthful proof. Record useful excluded work only through a separately
authorized future-idea or roadmap route; an observation or finding does not
promote itself into active scope.

### Keep proof subordinate to its parent objective

Proof apparatus, fixtures, validators, scorers, recovery, proof venues,
evidence-only helpers, and subordinate prerequisite work inherit the parent
objective, decision value, effort boundary, required next usable state, and
stopping conditions. A separate file, module, or change does not give that work
independent value.

Promoting proof work into a durable independent capability requires explicit
owner authority and evidence of present independent value. Reconsider the
boundary when proof proposes a persistent service, privileged helper, new
configuration or credential surface, build pipeline, backup or recovery
integration, reusable CLI or API, or separate install, upgrade, or removal
lifecycle. These signals require reconsideration; they are not automatic
prohibitions. Preserve the distinct history of any broader objective-hierarchy
work rather than treating this narrow inherited-parent rule as its adoption.

Apply one distinct decision at each boundary: Roadmap Develop minimizes the
objective-to-sequence relationship; Change Initiate minimizes the roadmap or
legitimate standalone owner objective-to-change-outcome relationship and the
change-outcome-to-plan
relationship; Plan Review independently challenges those latter two planning
decisions and compares at least one credible simpler complete alternative when
one exists. For roadmap-linked plans it also verifies alignment with the
reviewed roadmap sequence; Roadmap Develop Review owns any challenge to the
objective-to-sequence decision itself.

After the plan is stable, Change Execute chooses the smallest implementation
that completely satisfies its approved requirements, tasks, safeguards,
documentation, and proof. It may remove unnecessary implementation complexity,
but it may not omit reviewed work or reopen parent, outcome, or plan decisions.
Change Review verifies the result through its complexity, redundancy,
maintainability, owner-intent, and direct-effect checks.

For every governed change, minimum sufficiency also explains what each
important partial or terminal result means for the confirmed outcome and
includes the requirements and prerequisites needed to achieve it. Apply the complete rule in [Preserve the confirmed
outcome through delivery](planning-and-exploration.md#preserve-the-confirmed-outcome-through-delivery).

## A sufficient change

One OpenSpec change must satisfy all of these criteria:

- **Coherent outcome:** it produces one understandable result, with explicit
  exclusions, rather than a bundle joined only by timing or convenience.
- **Standalone present value:** the result is useful now. Value may be
  functional, operational, safety-related, risk-reducing, or a reusable
  capability with present consumers.
- **Dependency closure:** it contains the implementation, documentation,
  migration, cleanup, and evidence required for that result to work honestly.
- **Independent proof:** its primary real use scenario can succeed without
  pretending an unfinished downstream outcome already exists.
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
