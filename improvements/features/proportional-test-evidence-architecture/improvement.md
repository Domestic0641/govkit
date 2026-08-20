# Proportional test and evidence architecture

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit applies minimum sufficiency to development scope, and its
testing standard already says that automated checks must earn their cost,
fixtures must be cheaper than the risks they protect, and the narrowest useful
check should run first. Despite those principles, this source repository's
ordinary repository-wide suite grew to 115 tests and approximately 207–215
seconds on the reference environment. Much of that time is associated with
integration-style work: repeated repository clones, bootstrap, installation,
upgrade, worktree, OpenSpec preflight, recovery, subprocess, and process-cleanup
scenarios.

That cost is disproportionate for routine feedback in a project of this size.
The problem is broader than one slow command: tests and evidence machinery can
become a second implementation whose runtime, fixtures, duplication, and
maintenance burden escape the same minimum-viability discipline applied to
product scope.

The desired outcome is a proportional test and evidence architecture in which
every material check protects a named risk at justified cost, fast feedback is
the default, expensive integration proof is deliberately selected, and
planning and review can detect cumulative suite sprawl before it becomes an
accepted operating cost. Experiment effort should also remain proportional to
the likely or plausibly consequential practical result. Apparatus rigor,
technical interest, and sunk cost do not justify effort that cannot credibly
change a decision, reduce a material risk, or produce reusable evidence.

## Current understanding and evidence

Direct observation during the `streamline-release-readiness` delivery found:

- a repository-wide run of 115 tests took approximately 207–215 seconds;
- OpenSpec structural checks accounted for less than two seconds combined,
  while project tests dominated elapsed time;
- integration fixtures repeatedly exercised real Git repositories and
  subprocess workflows for bootstrap, installation, upgrade, worktree,
  checkpoint, recovery, and release behavior; and
- removing fixed sleeps improved individual interaction handling but did not
  remove the dominant integration workload.

Direct observation during the
`remove-empty-improvement-disposition-folders` acceptance pass found a smaller
maintenance-cost example in `tests/improvement-organization.test.mjs`. A test
that needed to protect one cleanup regression also carried exhaustive active
packet names, former migration names, and unrelated archive packet file lists.
Ordinary proposal creation and disposition therefore made the suite fail even
when the improvement-folder contract remained correct. Git history confirmed
that most of this inventory predated the cleanup change; the change itself
needed only the generic disposition contract and the known former-source
absence check. This is direct evidence that fast structural tests can become
disproportionate through fixture coupling and maintenance churn even when
runtime is negligible.

A later checkpoint-interpreter experiment exposed a more consequential
claim-to-evidence mismatch. Its primary value hypothesis concerned whether a
mandatory interpreter improved agent checkpoint decisions during real governed
work. The reviewed plan instead used fresh agents against fabricated repository
states, sealed synthetic holdouts, independently constructed exact-match
oracles, and a 48-attempt schedule. Fresh agents made the actors real, but did
not make their invented work real-world evidence.

Fifteen attempts consumed substantial fixture construction, calibration,
dispatch, and scoring work before a treatment integration hard stop. Exact
scoring reported zero completely correct attempts because the oracle used
abstract outcome vocabulary and prose shapes incompatible with the
interpreter's native packet contract, including for seven packet-faithful
treatment outputs. The run therefore produced useful mechanical and
integration counterevidence, but no interpretable comparison of practical
value. The plan was subsequently corrected to use reconstructable historical
checkpoint episodes and a prospective read-only canary, while retaining
synthetic checks only for deterministic conformance and otherwise unreachable
safety boundaries.

This incident is direct evidence that the existing fixture rule can be read
and still fail operationally. Planning and review protected reproducibility,
condition symmetry, contamination control, and apparent statistical rigor,
but did not first require each primary claim to be paired with evidence capable
of proving it. It also shows that “real agent” and “real-work evidence” are
different classifications.

A later OpenSpec-preflight positive-control experiment exposed a separate
apparatus-validity failure. Three simplified canaries passed, but they did not
exercise the exact scored response schema, retain exact process identities,
test the summary lock, or preserve material scored-call diagnostics. Fifteen
scored calls then failed before usage or tool execution; the sanitizer removed
the causal error, the scorer compared JSON serialization rather than semantic
values, and an unlocked summary path produced a premature aggregate before the
schedule completed. Review correctly accepted only a terminal `invalid`
account, with no conclusion about preflight value.

This third trace shows why a sealed, all-or-nothing experiment can repeatedly
consume effort without moving the practical decision. Construct validity and
apparatus validity are separate gates. A relevant claim and symmetric protocol
are insufficient when the production path, diagnostics, scorer, containment
boundary, and terminal state machine have not passed production-equivalent
qualification before the irreversible run begins.

The earlier test-tiering repair is now accepted. A current direct measurement
found the fast tier passing 93 of 93 tests in about 23 seconds and the
integration tier passing 37 of 37 tests in 86.17 seconds. Tiering materially
improved routine feedback, but the remaining integration cost still requires a
claim, risk, frequency, and cheapest-faithful-alternative account; tier
placement alone does not establish proportionality.

The current normative standard is not silent. It already requires tests to
reduce named risks and earn implementation and maintenance cost; rejects tests
for count, coverage, ceremony, or apparent rigor; prefers the narrowest useful
check; limits fixtures; and permits lower-cost inspection, static checks,
runtime observations, or human confirmation. The change-boundary and review
standards also require minimum sufficiency and assessment of routine
operational overhead and maintenance burden.

The strongest supported diagnosis is therefore an application and enforcement
failure plus a credible experiment-readiness guidance gap. The evidence does
not yet show whether individual tests were unjustified when introduced, whether
reasonable local decisions accumulated into an unreasonable whole, whether
release proof was allowed to become the development default, or which checks
are redundant. A reliable per-file timing profile and change-by-change causal
history have not yet been collected.

## Exploration, ideas, and options

The response should distinguish seven related questions:

1. Which claims and risks genuinely require automation?
2. Which automated claims require expensive integration rather than a focused
   deterministic check or bounded real-use observation?
3. When should each class run: ordinary development, affected-surface checks,
   explicit integration qualification, or release qualification?
4. How will planning and review account for cumulative runtime, fixture, and
   maintenance cost rather than assessing each addition in isolation?
5. Can the proposed evidence actually establish the primary outcome, or does
   it prove only a deterministic representation, harness, or synthetic
   boundary?
6. Is the total evidence effort proportionate to the likely result and to any
   lower-probability result consequential enough to change a practical
   decision or material risk?
7. Has the exact production evidence path been qualified so that failure will
   be attributable and useful before the irreversible scored run begins?

A one-off fast/integration split would improve feedback immediately, but it
could merely hide an unjustified integration suite. Adding universal time
budgets would make cost visible, but arbitrary thresholds could reward shallow
proof or shift work between commands. Deleting slow tests without a claim and
risk inventory could remove necessary safety evidence. The preferred approach
combines measured project-local repair with a small reusable governance rule:
minimum viability applies to tests, fixtures, evidence systems, and experiment
effort too. Consequential experiments also need a staged apparatus-readiness
gate rather than more up-front machinery inside one sealed run.

See the [support brief](support-brief.md) for the proposed forensic assessment,
test classes, decision requirements, consolidation criteria, options, and
suggested phasing.

## Recommendation and likely value

First perform a bounded forensic inventory in this repository. For each costly
test family, identify the protected claim, demonstrated failure risk,
incremental coverage, execution frequency, elapsed cost, fixture burden, and
cheapest credible evidence alternative. Use the inventory to retain, narrow,
consolidate, reclassify, or remove tests. Treat removal of duplicated or
obsolete proof as a successful outcome.

For each proposed experiment, set a proportional evidence-effort budget before
building the apparatus. Record the practical decision the result can change,
the likely or plausibly consequential outcomes, the value or risk reduction of
those outcomes, the cheapest credible evidence, the staged escalation path,
and the stop condition. If no plausible result changes action, do not run the
experiment. If inspection, deterministic checks, historical evidence, or a
small prospective observation can resolve the decision, stop there.

Then strengthen Governance Kit planning and review only where the retrospective
shows that current principles fail operationally. The smallest likely reusable
addition is an explicit instruction that minimum sufficiency applies to the
proof system itself, together with proportional review questions for expensive
fixtures, repeated end-to-end paths, default-suite placement, cumulative cost,
and cheaper credible evidence. Planning should classify primary evidence as
deterministic-contract, synthetic-boundary, historical-real-work,
prospective-real-work, or human acceptance; map each material claim to an
evidence class capable of proving it; and state the limits of every fixture.
A real agent or tool operating on fabricated state remains synthetic evidence.
Plan Review should reject elaborate fixture machinery before execution when it
cannot prove the primary outcome, and Change Review should prevent a passing
fixture from being promoted beyond its declared evidentiary scope. Fixture cost
includes agent turns, token use, construction, calibration, scoring, and
maintenance as well as test runtime. Exact commands, thresholds, markers, and
tier membership remain project-owned.

Before any scored experiment, qualify deterministic components and then a
production-equivalent canary through the exact schema, runtime, mounts,
telemetry, tracing, parser, scorer, sanitizer, and summary path. Inject
representative malformed, timeout, missing-trace, reordered-value, premature-
summary, and diagnostic-redaction failures. Use an exclusive terminal state
machine and retain sanitized causal diagnostics. A pre-score qualification
failure may be repaired and resealed under a new apparatus identity; a
post-score defect preserves the invalid generation and requires a separately
reviewed successor. Apparatus evidence, execution validity, and treatment
conclusions remain separately classified so a technical failure can be useful
without becoming product evidence.

This should produce faster routine feedback, clearer release qualification,
less fixture maintenance, fewer opaque invalid experiments, and more
trustworthy evidence claims. Its value is not a smaller test count or a more
elaborate harness by itself. The value is the minimum-cost body of proof that
still protects the project's real contracts and material risks and can
credibly change a practical decision.

## Related proposals and roadmap fit

This proposal complements
[`evidence-led-development`](../../archive/2026-08-12-evidence-led-development/improvement.md), which
addresses how evidence should guide development decisions. This packet asks
how to keep the evidence infrastructure itself proportional. It also shares
the stable-contract testing concern in
[`operational-documentation-architecture`](../operational-documentation-architecture/improvement.md),
but applies it across the complete test and evidence system rather than only
documentation structure.

[`harness-experiments`](../harness-experiments/improvement.md) can consume the
readiness and proportional-effort rules for portability studies, but continues
to own cross-harness capability and continuity claims. This packet owns the
cost, validity, failure-resilience, and claim boundaries of their evidence.

No active roadmap applies. If adopted, the proposal should enter Roadmap
Develop or another separately authorized planning route. This packet neither
selects that route nor promotes the current repository repair.

## Optional supporting material

- Detailed evidence: inline above
- Extended rationale, forensic method, options, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize deleting or rewriting tests, changing current
tier membership, repairing or rerunning an invalid experiment, building a
universal experiment platform, changing Governance Kit standards, defining a
universal runtime or effort target, weakening release proof, or substituting
test speed for correctness. It does not claim that all integration tests are
wasteful or that project size alone determines adequate evidence.

The aggregate runtime and broad cost sources are direct observations. Exact
per-test attribution, historical cause, duplication, and retained-risk
judgments remain to be established. Any later implementation must preserve
security, permission, recovery, compatibility, publication, and other material
risks that genuinely need integrated proof. The positive-control review proves
apparatus defects and missing diagnostics, but not the exact external request
failure that affected its scored calls.
