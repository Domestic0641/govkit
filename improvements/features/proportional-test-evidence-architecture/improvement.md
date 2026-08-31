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
accepted operating cost.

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

The earlier test-tiering repair is now accepted. A current direct measurement
found the fast tier passing 93 of 93 tests in about 23 seconds and the
integration tier passing 37 of 37 tests in 86.17 seconds. Tiering materially
improved routine feedback, but the remaining integration cost still requires a
claim, risk, frequency, and cheapest-faithful-alternative account; tier
placement alone does not establish proportionality.

A later sanitized project trace supplies direct evidence about disposable
experiment apparatus. A change-local runner grew from 423 to 1,634 lines and
its dedicated test module from 224 to 1,012 lines; executed focused cases grew
from 24 to 66. The apparatus handled generation state, packet binding,
prerequisite orchestration, evidence admission, scoring, cleanup, and protected
attendance for a practical question that no generation ultimately reached.

The same trace records the ordinary project unit suite of approximately 749
tests passing three times during apparatus development. A later broad rerun was
stopped at the owner's direction after 268 passes, five skips, and no failures.
Final record-only reconciliation deliberately reused relevant earlier evidence
and omitted the broad suite because no production, shared-runtime, definition,
integration, or test-infrastructure surface had changed. These observations do
not retroactively invalidate the safety decisions or broad results. They show
that proof scope, proof maintenance, and validation frequency can become
detached from the risk introduced by the current delta.

A second sanitized installed-project trace shows the same failure arising
during Plan Review rather than implementation. The practical correction was
three bounded Windows behaviors: discover an already installed VPN client from
its normal installation location on a work laptop, recognize a managed RDP
session so it does not inherit the laptop's VPN prerequisite, and repair a
nonfatal batch-label lookup. Review then made plan stability depend on five
broader obligations, including removal of an unrelated console registry write,
a separately qualified Windows proof venue, a new evidence validator/scorer,
stronger executable-path threat controls, and revised acceptance terminology.
Some findings were independently useful, but the combined correction packet
displaced the immediate outcome and prompted explicit owner feedback that
testing had become overcomplicated. This evidence does not show that the
findings were technically false or that security boundaries may be ignored. It
shows that review needs to distinguish outcome-blocking proof from separable
assurance improvements before making every useful observation a prerequisite.

The current normative standard is not silent. It already requires tests to
reduce named risks and earn implementation and maintenance cost; rejects tests
for count, coverage, ceremony, or apparent rigor; prefers the narrowest useful
check; limits fixtures; and permits lower-cost inspection, static checks,
runtime observations, or human confirmation. The change-boundary and review
standards also require minimum sufficiency and assessment of routine
operational overhead and maintenance burden.

The strongest supported diagnosis is therefore an application and enforcement
failure, with a possible operational-guidance gap. The evidence does not yet
show whether individual tests were unjustified when introduced, whether
reasonable local decisions accumulated into an unreasonable whole, whether
release proof was allowed to become the development default, or which checks
are redundant. A reliable per-file timing profile and change-by-change causal
history have not yet been collected.

## Exploration, ideas, and options

The response should distinguish four related questions:

1. Which claims and risks genuinely require automation?
2. Which automated claims require expensive integration rather than a focused
   deterministic check or bounded real-use observation?
3. When should each class run: ordinary development, affected-surface checks,
   explicit integration qualification, or release qualification?
4. How will planning and review account for cumulative runtime, fixture, and
   maintenance cost rather than assessing each addition in isolation?

A one-off fast/integration split would improve feedback immediately, but it
could merely hide an unjustified integration suite. Adding universal time
budgets would make cost visible, but arbitrary thresholds could reward shallow
proof or shift work between commands. Deleting slow tests without a claim and
risk inventory could remove necessary safety evidence. The preferred approach
combines measured project-local repair with a small reusable governance rule:
minimum viability applies to tests, fixtures, and the complete verification
portfolio too.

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

Then strengthen Governance Kit planning and review only where the retrospective
shows that current principles fail operationally. The smallest likely reusable
addition is an explicit instruction that minimum sufficiency applies to the
proof system itself, together with proportional review questions for expensive
fixtures, repeated end-to-end paths, default-suite placement, cumulative cost,
and cheaper credible evidence. Planning should classify proof as
deterministic-contract, synthetic-boundary, intentional-integration,
release-qualification, or human acceptance; map each material claim about
developed functionality to a class capable of proving it; and state the limits of
every fixture. Plan Review should reject elaborate fixture machinery when a
smaller faithful check protects the same risk, and Change Review should prevent
a passing fixture from being promoted beyond its declared scope. Fixture cost
includes setup, data construction, agent or tool execution, calibration,
scoring, and maintenance as well as test runtime. Exact commands, thresholds,
markers, and tier membership remain project-owned.

Disposable evidence apparatus is not entitled to production-grade regression
coverage merely because it has become complicated. Each material apparatus
test should protect a decision-changing misclassification risk, a material
privacy or safety risk, or a demonstrated apparatus defect credible enough to
recur. Otherwise prefer focused inspection, a dry run, or the real observation.
Do not unit-test governance ceremony merely because the ceremony accumulated
complexity; first ask whether the ceremony should be simplified or removed.
This does not exclude justified tests of scorers, redaction, destructive
cleanup, permissions, or irreversible safety boundaries.

Before accepting a review-driven expansion, Stage 2 should state the minimum
safe correction that answers the owner's decision, identify which findings
actually block it, and route independently valuable findings as follow-up work
unless deferral would create a material safety, permission, or correctness
risk. A validator, scorer, experiment framework, or dedicated proof venue
should not become mandatory when a bounded real-platform smoke observation can
faithfully answer the decision at lower cost. Explicit owner feedback that the
proof process has overwhelmed the outcome is evidence requiring scope
reassessment, not by itself a request to weaken rigor.

A broader suite should require a named shared-surface or integration risk
introduced since the last relevant broader-suite pass. Prior broad evidence may
be reused while its code basis, affected assumptions, and claimed coverage
remain unchanged. A delta confined to change-local apparatus does not by itself
invalidate unrelated production tests, and a full or release suite normally
belongs at the applicable integration or release boundary unless shared
production behavior changed.

This should produce faster routine feedback, clearer release qualification,
less fixture maintenance, and more trustworthy verification claims. Its value
is not a smaller test count by itself. The value is the minimum-cost body of
proof that still protects the project's real contracts and material risks.

## Related proposals and roadmap fit

This proposal complements
[`evidence-led-development`](../../archive/2026-08-12-evidence-led-development/improvement.md), which
addresses how evidence should guide development decisions. This packet asks
how to keep the evidence infrastructure itself proportional. It also shares
the stable-contract testing concern in
[`operational-documentation-architecture`](../operational-documentation-architecture/improvement.md),
but applies it across the complete test and evidence system rather than only
documentation structure.

No active roadmap applies. If adopted, the proposal should enter Roadmap
Develop or another separately authorized planning route. This packet neither
selects that route nor promotes the current repository repair.

Portfolio recommendation: prioritize this after, or in one coherent bounded
plan with, the controlled-experiment activation boundary. Coordinate one proof
inventory and one set of canonical rules rather than creating parallel test
and experiment governance systems.

## Optional supporting material

- Detailed evidence: inline above
- Extended rationale, forensic method, options, and phasing:
  [support-brief.md](support-brief.md)
- Optional sanitized references: none

## Boundaries and limitations

This proposal does not authorize deleting or rewriting tests, changing current
tier membership, changing Governance Kit standards, defining a universal
runtime target, weakening release proof, or substituting test speed for
correctness. It does not claim that all integration tests are wasteful or that
project size alone determines adequate evidence.

The aggregate runtime and broad cost sources are direct observations. Exact
per-test attribution, historical cause, duplication, and retained-risk
judgments remain to be established. Any later implementation must preserve
security, permission, recovery, compatibility, publication, and other material
risks that genuinely need integrated proof. Research and future-idea
experiments are related evidence activities but remain outside this packet's
developed-functionality verification scope.
