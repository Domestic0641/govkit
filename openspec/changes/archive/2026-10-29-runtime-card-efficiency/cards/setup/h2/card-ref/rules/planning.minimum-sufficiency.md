## Rule `planning.minimum-sufficiency` · Minimum sufficiency

**Smallest complete result.** Choose the smallest complete result: apply it from objective to outcome, then from outcome to plan, and show what was removed and why. This applies to design as well as scope.

**Smallest design.** Prefer the smallest design that meets current requirements and observed constraints, with direct implementation. Add an abstraction, feature, configuration, compatibility path, infrastructure or extension point only for a current requirement, demonstrated reuse or a stable boundary (security, external-system volatility, operational isolation) that makes it clearer or safer. Do not distort production architecture to ease testing.

**Least disruption.** Prefer the path that is least disruptive to the existing repository and design: work within its structure and patterns, and keep any refactor or re-engineering proportional to its benefit to the objective.

**Refactoring is weighed, not excluded.** Smallest does not mean only ever adding: where a refactor or redesign would bring a demonstrable improvement in maintainability, efficiency, performance, reliability or scalability, explore it and weigh that benefit against its cost and disruption. Include it when it serves this objective; otherwise propose it as its own idea.

**Four moves at each decision.** At each planning decision choose the simplest complete result in four moves:
- OBJECTIVE: the underlying need, the governing sequence item or standalone objective, the current boundary, and the first useful complete outcome, with how to show it works and what counts as done; settle these from what is already known and ask only questions that would change the result.
- BASELINE: the smallest credible complete outcome that advances the objective, and the smallest credible complete plan that delivers it safely and truthfully. An incomplete partial control is not a lower bound, and neither is an obviously oversized service, database, framework, registry or platform.
- CHALLENGE: compare the candidate with both baselines across every material difference in behaviour, architecture, state, specifications, documentation, infrastructure, compatibility, recovery, migration, environment coverage, operating burden and proof, preserving correctness, security, permission, safe delivery, cleanup and truthful evidence.
- RECONCILE: classify each material addition as necessary now, owned elsewhere, optional and deferred, or a separate consequential outcome that needs its own owner decision; remove or route unsupported work; for retained complexity name the current requirement, safeguard, delivery need, compatibility, migration, recovery, documentation or proof obligation that makes the smaller route incomplete.

**Proportionately, where each decision is made.** A narrow correction needs a brief comparison of its few material differences; a consequential plan needs enough detail to make its lower bound credible. Apply the moves to the objective and its outcome at `idea.intent` and `change.propose`; to the sequence at `idea.propose-sequence`, keeping only the smallest sequence of independently valuable, dependency-closed, safely deliverable outcomes that reaches the next usable state; to the plan at `change.write`; and at `change.execute` to each material implementation addition.

**At implementation.** Choose the smallest implementation that completely satisfies the approved requirements, tasks, safeguards, documentation and proof, recording why plan-required complexity is necessary and sending a plan-changing result to review.

**Before each approval.** Show the credible baseline or baselines, the material differences, the work removed or routed, and the concrete reason for each retained complexity. Omit categories with no material result, but a bare claim that the comparison ran or that the result is minimal does not count.

**Repeat when the result grows.** Repeat the affected comparison whenever feedback, evidence or correction materially expands the outcome, plan, proof, risk, compatibility, infrastructure, state, recovery, environment coverage, operating burden, sequence allocation or lasting maintenance. Require no fixed number of alternatives and no checklist artifact.

**Not minimum files or words.** Minimum sufficiency is not minimum files, tasks, tests, components or words: a smaller candidate that weakens required behaviour, safety, delivery, documentation or truthful proof is not sufficient. Keep all work needed for complete and safe delivery, documentation and truthful proof, and exclude optional generality, infrastructure, compatibility, migration breadth and future extensibility that no current requirement or evidence-backed near-term consumer needs.

**Restoration needs no request.** When accepted requirements already define the intended behaviour, treat a violating implementation as restoration and remove unsupported specification or documentation effects without waiting for the owner to ask for simplicity.

**Work that changes structure.** For work that can change system structure, ownership, interfaces, dependencies or data flow: inspect the existing system before proposing a new pattern; state important assumptions and identify credible interpretations before choosing; think through required behaviour, constraints, failure modes and the simplest credible approach before changing the design; make boundaries, ownership, dependencies, side effects and data flow visible; and compare credible options and explain the trade-offs that affect the decision (`research.credible-choices`).

**In review.** Identify complexity that can be removed without losing required behaviour.
