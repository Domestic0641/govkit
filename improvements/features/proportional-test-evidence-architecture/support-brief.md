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

Apply this discipline before optimizing a test design. Review the protected
behavior and risk before investing in isolation, fixture generation,
calibration, or repeated integrated setup.

It also applies to disposable evidence apparatus. Complexity created by the
proof process is not an independent reason to preserve or regression-test that
process. First decide whether the mechanism remains the cheapest faithful way
to answer the practical question.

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

## Proposed evidence classes

Classify evidence before approving its mechanics:

- **Deterministic-contract evidence** proves stable logic, parsing,
  serialization, state transitions, or error handling.
- **Synthetic-boundary evidence** injects otherwise unsafe or unreachable
  states and proves only the represented boundary.
- **Intentional-integration evidence** proves selected real repository,
  process, installation, recovery, or other cross-component behavior.
- **Release-qualification evidence** proves the distributable artifact and its
  primary supported use path at the release gate.
- **Human acceptance** establishes owner-visible comprehension, usefulness,
  burden, and satisfaction that automation cannot decide.

A real model, agent, tool, repository engine, or subprocess does not elevate a
fabricated fixture into integration or release proof. Evidence can support more
than one class only when each claimed capability is independently justified.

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

1. Minimum sufficiency applies to tests, fixtures, evidence collection, and
   validation frequency as well as production implementation.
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
11. Every material test of disposable apparatus protects a decision-changing
    misclassification risk, material privacy or safety risk, or demonstrated
    recurring defect. Apparatus complexity alone earns no regression suite.
12. A broader suite requires a named shared-surface or integration risk
    introduced since the last relevant broader pass. Reuse prior broad evidence
    while its assumptions and covered surfaces remain unchanged.
13. Stage 2 separates review findings into outcome blockers, independently
    valuable follow-up work, and optional assurance. Only the first category is
    presumed necessary for plan stability; the others require an explicit
    reason when they are promoted into the current correction.
14. Before requiring new proof infrastructure, compare it with the smallest
    faithful real observation. A validator, scorer, experiment framework, or
    dedicated execution venue must protect a material risk that the bounded
    observation cannot adequately expose.
15. When the owner reports that testing or evidence machinery has displaced the
    practical outcome, reassess proof scope and present the minimum safe path.
    Do not interpret that feedback as permission to omit material safety,
    permission, privacy, or correctness proof.
These rules must not create a large per-test bureaucracy. A short rationale in
the plan and evidence record is enough for ordinary checks. Detailed cost and
alternative analysis belongs only to materially expensive fixtures or test
families.

## Review-driven scope expansion trace

A sanitized installed-project correction began with three concrete Windows
failures: a work laptop could not find an installed VPN client because discovery
used only `PATH`; a managed RDP session was classified as a laptop and therefore
received an inapplicable VPN blocker; and a batch launcher emitted a nonfatal
missing-label warning. The smallest useful proof was a focused code/test repair
followed by one bounded launcher smoke run on each already available Windows
environment.

Plan Review instead returned five plan-stability findings. In addition to the
three reported behaviors, it required removal of an unrelated persistent
console setting, a formally qualified Windows proof venue, implementation and
known-answer testing of an acceptance validator/scorer, stronger executable-
path trust controls, and narrower acceptance terminology. The technical
observations had value, but their combined treatment made every concern part of
one prerequisite correction and obscured the original operating problem. The
owner then explicitly identified the testing process as out of control.

The reusable lesson is not to suppress reviewer findings. It is to disposition
them proportionally. Stage 2 should first identify the minimum correction and
evidence necessary to answer the owner-visible decision. It should then ask of
each additional finding: does this block safe correction now, does it belong in
a separately governed follow-up, or is it an optional assurance improvement?
Promotion into the current plan requires a concrete consequence of deferral.
The existence of a new testing mechanism is not evidence that the mechanism is
needed.

This trace is limited to one installed-project review episode. It does not
establish that real Windows execution, executable-path safety, persistent
configuration controls, or truthful acceptance labels are generally optional.
It establishes that their relevance and required timing must be tied to the
specific decision and risk rather than accumulated automatically.

## Remote-feasibility evidence trace

One sanitized project change provides a representative proof-system failure:

- a change-local runner grew from 423 to 1,634 lines;
- its dedicated test module grew from 224 to 1,012 lines;
- focused execution grew from 24 to 66 cases;
- approximately 749 unrelated project unit tests were recorded as passing
  three times while the apparatus evolved;
- a later broad rerun was stopped by the owner after 268 passes, five skips,
  and no failures; and
- final record-only reconciliation correctly selected structural inspection
  and omitted the broad project suite because no shared production or test
  surface had changed.

Later apparatus generations stopped before the existing Windows launcher in
resolver/VPN readiness, configuration binding, and protected attendance. The
trace therefore demonstrates substantial testing of the route to the test
without resolving the practical launcher question. It does not prove that
every apparatus test was unnecessary. Privacy-safe admission, cleanup, and
terminal-state checks protected real risks. The reusable defect is the absence
of a recurring requirement to justify the apparatus portfolio and broader
suite against the decision and the risk introduced by the latest delta.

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

## Suggested phasing

### Phase 1: measure and explain

Capture stable per-family timing, setup frequency, protected claims, known
failure risks, and overlap. Establish the current fast-feedback and release
qualification needs without changing normative standards.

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
rule.

### Phase 4: make only the evidenced reusable correction

If the existing principle was clear but easy to overlook, add the smallest
operational planning or review prompt. If cumulative proof architecture was
the missing concept, add that concept once in its canonical owner and keep
workflow consumers thin. Validate the result against this repository and at
least one representative installed-project plan before claiming general value.

## Success and stopping conditions

Success means:

- routine feedback is fast enough that it is reasonable to run by default;
- expensive checks have explicit claims, risks, owners, and intentional gates;
- each retained fixture is cheaper than the risk it protects;
- release qualification remains complete without becoming the development
  loop;
- the project can detect meaningful runtime or fixture-complexity regression;
- reusable guidance remains small and project-neutral.

Stop after project-local repair if the retrospective shows that the current
Governance Kit rules are sufficient and no reusable wording or workflow change
would materially improve compliance. A governance change is not required to
validate the importance of the problem.

## Reconsideration conditions

Revisit the architecture when a new integration test family is proposed, the
fast default crosses its project-owned budget, release qualification becomes
materially slower, fixture failures dominate maintenance, a retained check no
longer protects an active contract, or users routinely skip validation because
its cost is unclear or excessive.
