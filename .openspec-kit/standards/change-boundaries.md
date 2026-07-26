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

## Correcting an approved plan

Use a planning update only when new information, owner feedback, observed
behavior, or a changed owner preference requires a material revision to an
approved plan. The correction may add, remove, narrow, or expand local scope;
revise requirements, decisions, tasks, research, validation, documentation,
evidence, acceptance, or approach; and change local intent when it still
pursues the same ultimate outcome, fits the same roadmap objective and item
when one exists, and remains one coherent governed execution. Ordinary
implementation detail already permitted by the plan needs no update.

A changed roadmap objective, item, sequence, boundary, or proof belongs to
roadmap development. An independent outcome or work that no longer fits one
execution belongs in a new or split change.

## Correcting an approved result

Classify an implementation fix, matching plan wording, or repetition of
evidence invalidated by that correction as work toward the approved result
when it does not change the intended outcome or add an important effect or
risk. Classify a new outcome, expanded boundary, importantly different
behavior or risk, or new destructive, external, or permission consequence as
a new decision. The [governance
contract](../GOVERNANCE.md#approval-and-scope-rules) owns whether the existing
approval covers the classified correction.

Use `change-update` when the approved plan itself needs a material revision.
Route a changed roadmap objective, item, sequence, boundary, or proof to
roadmap development and an independent outcome to a separate change.

## Change versus roadmap

Use the [roadmap standard](roadmaps.md) when one functional objective
needs multiple sequenced changes and durable strategy. Research or architecture
inside one sufficient change does not by itself require a roadmap.
