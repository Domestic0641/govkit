# Proportional test and evidence architecture support brief

## Why this needs more than a faster command

A slow default suite is the visible symptom. The architectural failure occurs
when the project cannot explain why each expensive proof exists, why it must
run at its current frequency, or why its fixture is the cheapest faithful way
to protect the relevant contract.

Test additions are often locally defensible. One workflow needs a real clone;
one recovery branch needs a subprocess; one release scenario needs an isolated
remote. The suite becomes disproportionate when those choices accumulate
without a system-level decision about duplicated setup, shared claims,
execution tiers, or total routine cost. Passing automation can then create
false assurance while slow feedback discourages developers from running it.

Minimum viability should therefore apply at two levels:

- each test or evidence mechanism must be the smallest faithful proof of its
  named claim and risk; and
- the complete proof portfolio must be the smallest coherent set that protects
  the project's material contracts at an appropriate operating cost.

For experiments it applies at a third level: the total apparatus, execution,
review, and maintenance effort must be proportionate to the likely practical
result and to any less likely result consequential enough to change a decision
or reduce a material risk. Apparent rigor, technical novelty, and effort
already spent are not independent sources of value.

It must also apply before optimizing a test design. A reproducible experiment
can be internally rigorous yet incapable of proving its primary claim. Review
the claim-to-evidence relationship before investing in isolation, fixture
generation, calibration, replication, or statistical machinery.

## Questions for the forensic inventory

Start with measured evidence rather than an assumed redesign. Inventory tests
by family, not only by file, and record:

- the exact behavior or claim protected;
- the material failure or regression that could falsify it;
- whether that failure has occurred or is otherwise credible;
- the distinct value beyond other checks and human observations;
- whether the test exercises deterministic logic, a component boundary, an
  integrated workflow, or release qualification;
- setup, fixture, clone, process, and cleanup cost;
- approximate elapsed time and expected invocation frequency;
- whether representative setup can be shared without coupling or state leaks;
- the cheapest credible alternative and why it is sufficient or insufficient;
- the consequence of removal, narrowing, consolidation, or less frequent
  execution; and
- the current owner and conditions under which the test should be revisited.

Use historical changes only as far as needed to understand how costly families
entered the suite and what evidence obligations they were intended to satisfy.
Do not turn the retrospective into a complete repository archaeology exercise.

Include maintenance-triggered failures as cost evidence even when a test is
fast. The `remove-empty-improvement-disposition-folders` acceptance pass found
that one improvement-organization test enumerated unrelated active and archive
packet identities. Normal packet lifecycle changes then invalidated fixture
snapshots without falsifying the protected contract. The proportional repair
is to discover ordinary packet topology dynamically and retain an explicit
identity only for the one historical cleanup regression and its repaired link.

That completed correction provides a representative evidence trace:

- **Detection source:** Owner acceptance follow-up identified the brittle test;
  the feedback entered Change Review Stage 2 directly rather than through a
  manufactured Stage 1 finding.
- **Observed failure and supported origin:** Valid proposal creation or
  disposition could fail the focused test without violating the improvement-
  folder contract because the fixture hard-coded unrelated active packet,
  migration, and archive inventories. Direct inspection confirmed the coupling,
  and Git history showed that most of it predated the cleanup change.
- **Causal limit:** The records do not establish why the broad inventories were
  originally introduced or why earlier review did not challenge their
  maintenance cost.
- **Disposition and correction:** Stage 2 accepted a bounded test-only
  correction. Execution replaced ordinary named inventories with dynamic
  discovery, removed unrelated snapshots, and retained one explicit historical
  fixture for the cleanup and repaired-link regression.
- **Repeated proof and terminal result:** The focused test passed 4/4, strict
  OpenSpec validation and diff integrity passed, and bounded Change Review
  marked CR-4 resolved without invalidating the accepted cleanup behavior or
  Human Acceptance results.

The trace demonstrates maintenance burden caused by evidence-fixture design;
it does not establish that every fixed fixture is disproportionate or supply
the still-missing repository-wide test-family inventory.

## Checkpoint-interpreter evidence trace

The checkpoint-interpreter experiment supplies a second representative trace,
this time about construct validity rather than ordinary suite maintenance:

- **Primary claim:** Mandatory consumption of a deterministic checkpoint packet
  should improve consequential agent decisions in real governed work without
  weakening safety or imposing unjustified burden.
- **Chosen primary evidence:** Fresh agents operated on matched disposable
  repositories created from sealed synthetic holdouts and were scored against
  independently created exact-match oracles over a planned 48 attempts.
- **Category error:** Fresh agents were real test actors, but the repository
  episodes, governed frames, and expected answers were invented. The design
  could exercise the harness and packet contract but could not by itself prove
  usefulness in real work.
- **Observed cost and failure:** Fixture construction, calibration, and scoring
  preceded 15 completed attempts and 33 never-started attempts. A treatment
  integration failure stopped the run, while exact scoring gave both conditions
  zero completely correct outputs because the oracle vocabulary and shapes did
  not match the interpreter's native packet contract. Seven treatment outputs
  had nevertheless propagated their packets faithfully.
- **Supported conclusion:** Deterministic tests still support engine
  conformance, read-only behavior, freshness checks, hostile inputs, and rare
  fail-closed boundaries. The synthetic comparison did not establish practical
  comparative value.
- **Correction:** Primary value evidence was redirected to reconstructable
  historical checkpoint episodes followed, only after a positive result, by a
  bounded prospective read-only canary. Earlier fixtures remain counterevidence
  and are not rescored as proof.

The trace shows an enforcement gap even though the testing standard already
limited fixtures. Review protected isolation, reproducibility, and statistical
form without first asking whether the evidence category could establish the
owner-visible outcome.

## OpenSpec-preflight positive-control evidence trace

The positive-control experiment supplies a third representative trace, this
time about apparatus validity and failure resilience:

- **Primary claim:** Delegating exact OpenSpec preflight admission to the
  accepted executable should improve operational correctness or efficiency
  relative to an inline control procedure without weakening safety.
- **Qualification:** Three condition-neutral canaries passed coarse CLI,
  container, tool, timeout, event-stream, trace-presence, and cleanup checks.
  They used a simpler response schema and did not exercise the scored schema,
  exact process identity/count, summary exclusion, or complete diagnostic path.
- **Observed failure:** Fifteen scored calls failed before recorded usage or
  tool execution. The material error was discarded during sanitization, so a
  request or response-schema rejection is credible but unproved. The sixteenth
  attempt remained incomplete.
- **Independent apparatus defects:** Review found a writable change-local
  host-worktree output mount, incomplete oracle assertions, JSON-order-sensitive
  scoring, verbatim final-output retention without a redaction pass, no
  completeness or exclusivity guard on summary generation, and a premature
  inadmissible aggregate.
- **Supported conclusion:** The `invalid` classification is correct and is only
  a shared-protocol result. It supplies no conclusion for or against preflight
  value. The sealed subject and several deterministic branches remain useful
  evidence, but cannot rescue the comparison.

The trace shows that an exact claim-to-evidence mapping is still insufficient
when the instrument that collects and interprets the evidence is not itself
qualified through the production path. It also shows why one undifferentiated
`invalid` outcome is operationally weak: the run remained honest, but the lost
diagnostic prevented a bounded repair decision and forced review to reconstruct
several apparatus defects after the cost had already been incurred.

## Proposed evidence classes

Classify evidence before approving its mechanics:

- **Deterministic-contract evidence** proves stable logic, parsing,
  serialization, state transitions, or error handling.
- **Synthetic-boundary evidence** injects otherwise unsafe or unreachable
  states and proves only the represented boundary.
- **Historical-real-work evidence** reconstructs an actual episode from durable
  state and records its reconstruction limits.
- **Prospective-real-work evidence** observes the real path or a safe shadow of
  a naturally occurring decision.
- **Human acceptance** establishes owner-visible comprehension, usefulness,
  burden, and satisfaction that automation cannot decide.

A real model, agent, tool, repository engine, or subprocess does not elevate
fabricated scenarios into historical or prospective real-work evidence.
Evidence can support more than one class only when each claimed capability is
independently justified.

## Keep experiment effort proportional to practical value

Before designing an experiment, record a lightweight evidence-effort budget:

- the decision, action, or material risk that the result can change;
- the likely result and any lower-probability result consequential enough to
  justify preparation;
- the practical value, avoided loss, or uncertainty reduction each result can
  supply;
- the cheapest evidence source capable of distinguishing the decision-relevant
  outcomes;
- total expected effort across design, fixtures, model or agent turns, tokens,
  infrastructure, calibration, execution, scoring, diagnosis, review, and
  maintenance;
- the next more expensive evidence stage and the positive signal required to
  enter it; and
- an explicit stop condition, including the point at which no plausible result
  can repay more evidence effort.

Use ranges and qualitative magnitude where precise estimates would create
false confidence. Proportionality is not a rule that only high-probability
results matter: a rare safety result may justify substantial effort when its
consequence is material. It is a rule against spending more merely because a
design can be made more rigorous or because earlier work is already sunk.

Escalate evidence in the cheapest faithful order that fits the question:

1. direct inspection or deterministic reasoning;
2. focused contract and fault-injection checks;
3. historical real-work reconstruction;
4. a small production-equivalent canary or shadow observation;
5. a bounded pilot excluded from the scored experiment; and
6. the full comparative or prospective experiment.

Each selected stage must produce the predeclared signal for the next. Skip an
inapplicable stage only with a reason tied to the decision and claim. Stop when
the decision is already resolved, the remaining uncertainty cannot change
action, or the plausible value no longer earns the next stage's total effort.

## Qualify the apparatus before sealing the experiment

Use staged readiness rather than treating all rigor as one irreversible seal:

1. **Component qualification:** prove parser, semantic scorer, metric
   aggregation, terminal-state transitions, sanitizer/redactor, and failure
   classification with independent known answers and injected faults.
2. **Production-path qualification:** run a canary through the exact scored
   schema, runtime, model/configuration, mounts, telemetry, tracing, parser,
   scorer, sanitization, and summary path. A simplified canary can prove a
   component but cannot qualify a different scored path.
3. **Excluded pilot:** when live behavior remains uncertain, run the smallest
   calibration scenario under a separate identity. Pilot output never enters
   the scored dataset. Any apparatus correction requires a new identity and
   repeated qualification.
4. **Experiment seal:** freeze the qualified apparatus, stimuli, assignments,
   schedule, thresholds, stop rules, and declared recovery policy only after
   every required qualification result is retained and reviewable.

The runner should enforce an exclusive journaled state transition such as
`qualified -> running -> complete | invalid | failed-safety`. Comparative
summary and aggregation are available only from `complete`; an `invalid` or
`failed-safety` state produces a separate bounded terminal report. One writer
owns the transition, and retries are idempotent or refused. Record assignments
before dispatch and retain enough sanitized event and error structure to
classify the causal stage without exposing credentials, private paths,
personal data, raw environment, or unrelated model content. Apply redaction to
final output as well as stderr and events.

Pre-score qualification failures may be corrected and resealed under a new
apparatus identity because no treatment observation has been consumed. Once a
scored attempt starts, do not repair, replace, or recalculate the same
generation. Preserve it as counterevidence and require a separately reviewed,
versioned successor. Classify apparatus qualification, execution validity,
safety, and treatment effect separately so valid lower-layer evidence remains
usable without being promoted into a product conclusion.

At minimum, fault injection should cover schema rejection, malformed and
reordered semantic values, timeout, absent terminal output, missing or extra
process identities, diagnostic redaction, output-redaction failure, unexpected
mount mutation, duplicate dispatch, concurrent or premature summary, partial
schedule, cleanup failure, and scorer/aggregate disagreement. The point is not
a universal matrix; it is exact coverage of the selected experiment's
decision-critical failure paths at proportionate cost.

### Fast default checks

These provide ordinary development feedback. They should be deterministic,
isolated, inexpensive, and safe to run repeatedly. Static checks, parsers,
pure decision logic, stable structural contracts, and focused subprocess
behavior belong here when their cost remains low.

The fast default is not a weakened full suite. It is the explicitly selected
minimum set that detects likely defects quickly enough to be used routinely.

### Affected-surface checks

Some checks are valuable only when named files, contracts, or shared helpers
change. A project may select them through documented commands or an inspectable
inventory. Selection must remain understandable and conservative; hidden
change inference or a new orchestration platform is not justified merely to
avoid several seconds of work.

### Intentional integration checks

These exercise real repositories, process boundaries, installation, upgrade,
recovery, or other cross-component behavior. They should cover risks that
focused checks cannot establish. They need not run as the ordinary default
when their protected claims change infrequently and another gate reliably runs
them at the appropriate time.

### Release qualification

Release proof establishes the distributable artifact and primary real-use
path under controlled conditions. It may be slower than development feedback,
but it should not repeat integration work without a distinct release claim.
Qualification should disclose its expected duration and component classes so
operators know whether a delay is normal or a failure.

## Decision rules worth making operational

A later Governance Kit change should consider making these principles explicit
only where the forensic evidence demonstrates a gap:

1. Minimum sufficiency applies to tests, fixtures, harnesses, evidence
   collection, and validation frequency as well as production implementation.
2. A new automated check must name the protected claim and risk, its distinct
   value, the cheapest credible alternative, and its expected recurring cost.
3. Expensive real-repository, subprocess, network-shaped, or ecosystem
   fixtures carry a presumption of focused or integration placement. Default
   placement requires an evidenced routine-feedback need.
4. Plan Review challenges evidence architecture, including whether several
   planned checks duplicate the same claim or could use a smaller faithful
   representative.
5. Change Review considers introduced and cumulative runtime, maintenance,
   fixture complexity, and routine operational burden—not only whether the new
   checks pass.
6. Existing tests receive no permanent entitlement. Obsolete, duplicated,
   misleading, or disproportionately expensive checks should be removed,
   consolidated, narrowed, or run less frequently through separately scoped
   work.
7. Project-owned guidance defines commands, thresholds, selection mechanics,
   fixture placement, and completion signals. The Kit should not impose one
   universal duration or framework.
8. Every material outcome maps to evidence capable of proving it. Planning
   records the evidence class, represented claim, excluded claims, and the
   cheaper real invocation or canary considered before approving a fixture.
9. Plan Review rejects fixture-led primary proof when it measures an abstraction
   instead of the owner-visible outcome. Change Review prevents a passing
   fixture from being promoted beyond its declared evidentiary scope.
10. Fixture cost includes design, data construction, agent or model turns,
    tokens, calibration, orchestration, scoring, diagnosis, and maintenance—not
    only command runtime.
11. Experiment effort must be proportional to the likely or plausibly
    consequential practical result. If no plausible result changes a decision
    or material risk, do not experiment.
12. Evidence escalates only after the cheaper stage produces its predeclared
    signal; sunk cost never justifies the next stage.
13. A scored run requires production-equivalent apparatus qualification and
    retained causal diagnostics, not merely component or simplified canaries.
14. Comparative summary and aggregation require an exclusive complete state
    and must fail closed for incomplete, concurrent, or already-terminal
    execution; invalid and safety-failed runs receive bounded terminal reports.
15. Pre-score repair creates a newly qualified apparatus identity; post-score
    repair creates a separately reviewed experiment generation and never
    rewrites the invalid predecessor.
16. Apparatus, execution, safety, and treatment conclusions remain separately
    classified so partial evidence is preserved without claim inflation.

These rules must not create a large per-test bureaucracy. A short rationale in
the plan and evidence record is enough for ordinary checks. Detailed cost and
alternative analysis belongs only to materially expensive fixtures or test
families.

## Credible approaches and trade-offs

### Split the existing suite and stop

This yields immediate usability value and may be the correct first repair. It
does not determine whether the integration tier remains bloated, duplicated,
or routinely invoked at the wrong gates.

### Set a hard runtime budget

A project-owned target makes regression visible and can prevent silent growth.
An unexplained universal threshold can distort evidence decisions, encourage
gaming, or treat a fast but weak suite as successful. Use measured budgets as
guardrails after claims and tiers are understood.

### Parallelize everything

Parallel execution can reduce wall-clock time while increasing resource use,
flakiness, fixture isolation complexity, and maintenance. It treats elapsed
time without addressing unnecessary evidence. Consider it only after removing
avoidable work and confirming that remaining checks are safely independent.

### Replace integration tests with mocks

Focused simulations are appropriate for deterministic decision logic and
failure injection. They are not proof of Git behavior, process cleanup,
installation, publication boundaries, or end-to-end discovery. Replace a real
path only when the represented contract and residual integration proof remain
honest.

### Retain every test but run expensive checks less often

This reduces developer delay while preserving a potentially costly and
confusing qualification portfolio. Frequency is one decision; necessity,
duplication, and fixture cost remain separate decisions.

### Repair and rerun each failed experiment

This may recover one result but lets every experiment rediscover the same
qualification, observability, scoring, and terminal-state defects. Preserve the
invalid run and fix the reusable readiness contract before authorizing a new
generation.

### Build a universal experiment platform

A shared platform could eventually reduce duplication, but building it before
the minimum common contract is evidenced risks creating another costly proof
system. Start with small canonical readiness and recovery rules plus reusable
helpers only where repeated implementation demonstrates value.

## Suggested phasing

### Phase 1: measure and explain

Capture stable per-family timing, setup frequency, protected claims, known
failure risks, and overlap. Establish the current fast-feedback and release
qualification needs without changing normative standards.

For a proposed experiment, identify its practical decision and set the initial
evidence-effort budget before building fixtures or scheduling agent calls.

### Phase 2: repair this repository proportionally

Choose the minimum fast default, affected-surface checks, intentional
integration tier, and release qualification. Consolidate shared setup only
when doing so remains isolated and understandable. Remove or narrow tests whose
incremental risk reduction does not earn their cost. Document commands and
expected runtime locally.

### Phase 3: evaluate the governance failure

Compare the retrospective with the existing testing, change-boundary, and
review rules. Determine whether the problem was noncompliance, ambiguous
ownership, missing planning prompts, inadequate cumulative-cost review, or a
combination. Do not add normative text that merely restates an already clear
rule. Separately determine whether repeated experiment failures require a
small canonical apparatus-readiness and versioned-recovery contract.

### Phase 4: make only the evidenced reusable correction

If the existing principle was clear but easy to overlook, add the smallest
operational planning or review prompt. If cumulative proof architecture was
the missing concept, add that concept once in its canonical owner and keep
workflow consumers thin. For experiment resilience, first implement only the
production-path qualification, causal-diagnostic, terminal-state, semantic-
scoring, proportional-effort, and versioned-recovery safeguards supported by
the three traces. Validate the result against this repository and at least one
representative installed-project plan before claiming general value.

## Success and stopping conditions

Success means:

- routine feedback is fast enough that it is reasonable to run by default;
- expensive checks have explicit claims, risks, owners, and intentional gates;
- each retained fixture is cheaper than the risk it protects;
- each experiment's total effort is justified by a likely or plausibly
  consequential practical result and escalates only on positive evidence;
- release qualification remains complete without becoming the development
  loop;
- the project can detect meaningful runtime or fixture-complexity regression;
- a future experiment either reaches an interpretable result or stops before
  scoring with an attributable, privacy-safe qualification failure;
- an invalid scored generation remains immutable while its usable component
  and apparatus evidence stays explicitly bounded; and
- reusable guidance remains small and project-neutral.

Stop after project-local repair if the retrospective shows that the current
Governance Kit rules are sufficient and no reusable wording or workflow change
would materially improve compliance. A governance change is not required to
validate the importance of the problem.

## Reconsideration conditions

Revisit the architecture when a new integration test family is proposed, the
fast default crosses its project-owned budget, release qualification becomes
materially slower, fixture failures dominate maintenance, a retained check no
longer protects an active contract, users routinely skip validation because
its cost is unclear or excessive, another experiment reaches scoring without
production-path qualification, causal diagnostics are lost, or evidence effort
continues after no plausible result can change the decision.
