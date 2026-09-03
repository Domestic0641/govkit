# Proportional test and evidence architecture

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, test-removal, or other lifecycle authority.

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The remaining problem is durable product verification architecture: after a
behavior has been approved, a project needs the smallest coherent body of
tests and other retained checks that proves the implementation and protects
credible regressions at justified recurring cost.

Current Governance Kit rules already say that tests must protect a named risk,
earn their implementation and maintenance cost, use the least elaborate
faithful method, and receive no permanent entitlement merely because they
exist. Current repository evidence nevertheless shows expensive integration
families, fixture-coupled structural checks, broad-suite failures unrelated to
focused changes, and decision apparatus whose permanent regression value has
not been assessed separately from the experiment that created it. An installed
project shows the same operational gap at a larger scale: written unit-suite
and marker policies no longer describe the measured portfolio.

The desired outcome is a proportional product-verification portfolio in which
material families can be explained by the product claim, recurring risk,
unique value, cheapest faithful level, recurring cost, execution trigger, and
retirement condition. Ordinary cheap checks need only short planning and
review reasoning. Materially expensive families warrant deeper justification.

## Three different evidence questions

### Decision investigation

Decision investigation asks: **What should we build, choose, or continue?** It
includes repository and external research, spikes, prototypes, option
comparisons, pilots, and controlled experiments. Its evidence changes a
development or product decision.

This work remains owned primarily by the canonical research-and-decisions
method and the specialist proof-method and experiment-readiness rules. The
accepted `prevent-proof-system-overbuild` change already delivered least-
elaborate evidence selection, the Proof Method Gate for material apparatus,
parent-relative proof reset, broad-evidence reuse, and controlled-experiment
activation and recovery boundaries. This packet does not propose another
experiment method, proof gate, or decision-evidence classifier.

### Durable product verification

Product verification asks: **Did we correctly implement the approved behavior,
and what evidence should remain to protect it against regression?** Unit,
contract, component, integration, end-to-end, and release checks belong here
when they protect accepted behavior. Test-driven development also belongs here
once the intended behavior has been selected; writing a test first does not
establish that the feature or architecture was the right choice.

This is the packet's unresolved primary scope. It concerns the complete
retained portfolio, not only proof apparatus or one slow command.

### Human acceptance

Human acceptance asks: **Is the delivered outcome understandable, usable,
operationally acceptable, and satisfactory where automation cannot establish
that?** It remains separate from both decision investigation and automated
product verification. A passing test cannot prove comprehension or owner
satisfaction, and a favorable human observation does not replace deterministic
or integration proof for a material regression risk.

## Current evidence

Current measurements and their limitations are preserved in
[`evidence.md`](evidence.md). The principal observations are:

- OSGK declares 22 fast and 4 integration test files. The measured fast
  invocation completed in about 20 seconds with 165 passing checks and one
  file-level Pi adapter load failure caused by an unavailable
  `pi-web-access` dependency. The integration invocation passed 41 of 41 in
  about 146 seconds.
- Integration cost is concentrated in bootstrap, Toolkit Sync, temporary Git
  repositories, subprocesses, installation, upgrade, release, and archive
  fixtures. These families protect material distribution and lifecycle
  contracts; cost alone does not make them wasteful.
- The experiment-readiness maintenance harness cheaply executes 15 cases but
  contains a synthetic validator, scorer, generation state machine, recovery,
  aggregation, redaction, and runtime-truth model. Some assertions protect
  accepted experiment-readiness contracts. Other machinery simulates a runtime
  product OSGK does not ship. Retention therefore needs a product-verification
  decision rather than automatic preservation or wholesale deletion.
- Recent focused OSGK changes encountered unrelated Pi dependency, assertion,
  and improvement-inventory failures during broad runs. Focused evidence still
  proved the changed surfaces.
- Current Dagster collection is 948 cases across 70 test modules: 806 selected
  as unit, 9 as integration, 6 as functional, and 133 selected by neither unit
  nor integration. The measured unit invocation took about 138 seconds against
  a written target below 30 seconds.
- That Dagster run reported 792 passes, 5 skips, and 9 failures, but the
  research worktree reused an editable environment that resolved some imports
  from the original checkout. The failures are therefore not reliable evidence
  of nine current product defects. The elapsed cost and marker-policy mismatch
  remain valid portfolio observations.
- Dagster has 45 test modules using temporary-path fixtures, 48 using mocks or
  monkeypatching, and 17 mentioning subprocess or process execution. Several
  large families contain 46 to 68 declared test functions. These counts locate
  candidates for family-level assessment; they do not establish low value.
- The archived RDP experiment repeatedly ran an approximately 749-case unit
  suite while its change-local apparatus expanded. A later broad run was
  stopped after 268 passes, 5 skips, and no failures. Terminal record-only
  reconciliation correctly omitted another broad run because no production,
  shared-runtime, definition, integration, or test-infrastructure surface had
  changed.
- A bounded family-level inventory at canonical main commit `ab36ab7` measured
  the materially significant OSGK families separately. Most policy and
  documentation files completed in less than one second. OpenSpec preflight
  took about 13.5 seconds, Toolkit Sync about 25.8 seconds, and bootstrap about
  84.1 seconds. The results show that the current `fast` and `integration`
  labels do not by themselves express dependency needs, recurring cost, or
  the reason a family should run.
- That inventory found credible distinct protection in bootstrap, Toolkit
  Sync, archive transaction, release, preflight, and Pi qualification. It also
  identified bounded overlap questions between wrapper-level and engine-level
  installation journeys, dependency-sensitive Pi execution inside the default
  tier, and accepted experiment-readiness contracts mixed with a synthetic
  experiment runtime.
- The later `install-or-upgrade-without-checkout` change supplied a direct
  correction trace for that bootstrap/engine overlap. Its reviewed Evidence
  Plan required every installer terminal result to be replayed through the new
  source-free wrapper. Delivery added focused acquisition checks and a broad
  composed wrapper journey even though unchanged incoming-installer tests
  already protected most classification, cancellation, failure, checkpoint,
  and recovery semantics. Owner review then narrowed retention to the two new
  public handoffs plus focused acquisition risks and reused the engine family
  for unchanged behavior. This corroborates the proposed family-level account;
  it does not make the focused identity, containment, redaction, target-lease,
  platform, or cleanup checks disproportionate.
- A later native Windows release and installation trace made the recurring
  cost concrete. Release qualification spent about 24 to 28 seconds preparing
  Pi dependencies and about 107 to 113 seconds in the declared fast tier. A
  composed bootstrap journey ran twice at about 451 and 455 seconds, while a
  clean-install case took about 114 seconds. Human Acceptance then exposed
  several minutes of silent pre-approval target assessment caused by a broad
  history walk and repeated Git subprocesses. During the unfinished
  correction, a focused structural check for that pathological mechanism ran
  in about 0.3 milliseconds. This one-environment trace does not decide test
  removal or final tier membership; it strengthens the case for separating
  cheap regression protection from intentionally triggered end-to-end proof.

## Decision-apparatus promotion

**Decision apparatus is disposable by default. It becomes permanent product
verification only through an explicit justified promotion decision.**

Promotion proportionately establishes:

- an accepted product behavior or contract that the retained check protects;
- a credible recurring regression risk;
- that the retained automation is the cheapest faithful verification;
- justified recurring runtime, fixture, operator, and maintenance burden;
- an intentional execution trigger; and
- a reconsideration or retirement condition.

Expensive construction, successful use in one investigation, or the ability to
test an apparatus does not supply this promotion. Nor does disposable-by-
default mean automatic deletion: safety, privacy, parser, state-transition, or
other apparatus behavior may merit retention when it satisfies the criteria.

## Recommendation and residual scope

The bounded family-level forensic decision pass is complete. Its family table
and experiment-readiness promotion mapping are preserved in
[`evidence.md`](evidence.md#bounded-family-decision-pass). The pass preserves
bootstrap, Toolkit Sync upgrade, archive, release, privacy, recovery, and
platform proof while identifying narrower re-tiering and simplification
candidates.

There is enough evidence for a narrow future Change Initiate, but this packet
does not authorize it or predetermine any test deletion, consolidation, or tier
movement. The exact minimum reusable gap is that existing planning and review
rules do not explicitly require a materially expensive retained verification
family—or promotion of decision apparatus into permanent product
verification—to be justified by its accepted claim, credible recurring risk,
unique value, cheapest faithful level, intentional trigger, and
reconsideration condition.

The same correction should require broader verification only when a named
changed shared assumption, component, integration or release boundary,
migration risk, test-infrastructure surface, or comparable risk makes narrower
or earlier evidence insufficient. Exact commands, markers, thresholds, and
tier membership remain project-owned.

Planning should preserve the inventory's family-level account:

- the accepted product claim or contract protected;
- the credible failure or regression risk;
- unique value beyond other checks;
- the cheapest faithful verification level;
- fixture, setup, runtime, debugging, operator, and maintenance burden;
- the intended execution trigger; and
- the condition for narrowing, consolidation, slower placement, release-only
  use, or retirement.

The evidence supports only this short responsibility within existing Evidence
and Acceptance planning and review. It needs no new artifact, phase, registry,
database, score, quota, or orchestration framework. Any project-local
portfolio repair remains separately authorized and justified by the protected
claim and recurring risk of each affected family.

Candidate execution tiers are fast default verification, affected-surface
verification, intentional integration verification, release qualification,
and human or real-use acceptance where necessary. The inventory may support a
simpler project-owned arrangement. A broad suite should run when a named
changed assumption, shared component, integration boundary, release contract,
migration risk, or comparable surface makes narrower or earlier evidence
insufficient; it should not be repeatedly rerun merely because a local
correction occurred.

Existing checks have no permanent entitlement. Separately authorized work may
retain, narrow, consolidate, remove, or move them to a slower or release-only
tier when incremental risk reduction no longer earns recurring cost. This
packet decides none of those outcomes in advance.

## Related proposals and roadmap fit

The completed `prevent-proof-system-overbuild` roadmap work owns decision-
oriented proof selection and reset. This packet begins after behavior has been
selected and asks what verification should remain as a product asset.

The archived
[`isolate-controlled-experiment-infrastructure`](../../archive/2026-09-01-isolate-controlled-experiment-infrastructure/improvement.md)
packet supplied the experiment-harness provenance preserved here. Its
specialist activation and canonical-ownership outcome was delivered by
`prevent-proof-system-overbuild`; its undelivered permanent-test concern now
belongs to this packet. Human acceptance remains governed by the existing
testing-and-evidence and lifecycle review rules rather than being absorbed into
this proposal.

No active roadmap adopts this packet. The bounded inventory has resolved the
prerequisite uncertainty sufficiently for a narrowly scoped Change Initiate,
but initiation still requires separate owner authority and must leave exact
test outcomes open to planning and delivery evidence.

## Optional supporting material

- Current measurements and forensic traces: [`evidence.md`](evidence.md)
- Proposed principles, options, and phasing:
  [`support-brief.md`](support-brief.md)

## Boundaries and limitations

This proposal does not authorize deleting or rewriting tests, changing tier
membership, modifying Dagster, changing standards, initiating a change, or
weakening safety, permission, privacy, migration, recovery, integration, or
release proof. It recommends no universal coverage percentage, test count,
tests-per-line ratio, runtime cap, central registry, per-test form, test
database, semantic classifier, or orchestration platform.

The measurements do not establish that high test counts, large families,
mocks, fixtures, or integration tests are inherently wasteful. The completed
inventory does not identify exact checks to retire or prove every suspected
overlap. Dagster supplies cross-project evidence, not authority to modify that
project. Targeted history and affected-family inspection remain necessary
before any exact retirement, consolidation, or tier decision.
