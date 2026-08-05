# Change boundaries

Use this standard when shaping, updating, or reviewing an OpenSpec change.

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

Use `change-update` when owner feedback, observed behavior, or new information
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

Use roadmap development when the objective, roadmap item, sequence,
dependencies, boundaries, or planned proof must change. Use a separate change
when the correction has become an independent outcome or no longer fits one
coherent execution.

## Classify a mutation return and same-session continuation

After Change Update or Change Execute mutates an approved target, return one
identity:

- `bounded run continuation` when every changed surface and direct effect is
  known, protected meaning stays stable, and earlier review and proof can be
  rechecked only where their evidence or assumptions changed;
- `effectively new target — isolated Stage 1 required` when replacement-level
  reframing, extensive interacting modifications, or cumulative effects make
  the target equivalent to a first review; or
- `unbounded — requalification required` when scope, authority, effects, or
  evidence dependencies cannot be bounded reliably.

Same-session continuation is an operational consequence, not mutation
authority. Continue only when current authority covers the exact action and
the owning review workflow accepts the return identity. A different mutation
owner finalizes the source governed workflow run and opens a linked successor;
it does not amend the predecessor. Review every changed surface and repeat
prior proof only when a dependent claim or assumption changed.

## Change versus roadmap

Use the [roadmap standard](roadmaps.md) when one functional objective
needs multiple sequenced changes and durable strategy. Research or architecture
inside one sufficient change does not by itself require a roadmap.
