# Isolate controlled-experiment infrastructure

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Isolate controlled-experiment infrastructure
- **Classification:** feature
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

The Governance Kit built substantial controlled-experiment guidance and
maintenance machinery while historical CLI and static-packet work was trying
to establish whether deterministic automation was worth building. That work
responded to real evidence-integrity failures: incomplete response
qualification, scorer/manual-decision disagreement, raw-to-derived mismatch,
late prerequisite discovery, requested/selected/observed runtime confusion,
unsafe recovery, and apparently precise evidence paths that did not implement
their frozen decision rules.

The current incremental deterministic-automation roadmap supersedes that
proof-first strategy. It now favors one small deterministic product slice,
ordinary contract verification, naturally occurring shadow use, and
field-level retain/refine/promote/remove decisions. A controlled scored
experiment is reserved for a later specific question that genuinely requires
comparison or causal attribution and cannot be answered more cheaply.

Owners, agents, and Kit maintainers should therefore retain the minimum
controlled-experiment capability needed to prevent the demonstrated failures
without carrying experiment-specific detail through ordinary evidence and
lifecycle work. The desired outcome is an explicitly optional specialist
capability with one canonical owner, thin conditional lifecycle consumers,
concise installed guidance, and only the maintenance checks needed to protect
named current contracts. This is simplification, not weaker evidence
integrity.

## Current understanding and evidence

### Current surfaces and exposure

The installed Kit currently distributes all of `.openspec-kit/` and the four
relevant `osgk-*` lifecycle skills. The user-facing experiment surface
therefore includes:

- the experiment-value and measure-selection method in
  `.openspec-kit/standards/research-and-decisions.md`;
- about 180 lines of controlled-experiment readiness inside the 286-line
  general `.openspec-kit/standards/testing-and-evidence.md`;
- the 174-line `.openspec-kit/docs/experiment-readiness.md` walkthrough;
- conditional experiment duties in Change Initiate, Plan Review, Change
  Execute, and Change Review; and
- navigation to the walkthrough from `.openspec-kit/README.md`.

The accepted 283-line `openspec/specs/experiment-readiness/spec.md`, the
377-line `tests/experiment-readiness.test.mjs`, and its 129-line fixture are
repository-maintenance surfaces rather than installed operating guidance.
They still affect specification ownership, review, and maintenance.

The general research and testing standards and lifecycle skills are routinely
loaded for ordinary governed work, so their experiment sections add recurring
context and navigation cost even though their duties are conditional. The
walkthrough, accepted specification, and synthetic test apparatus are normally
dormant unless an experiment or related maintenance change is selected. Direct
evidence does not establish a frequency, token cost, or maintainer-time total
for that cognitive burden.

### Enduring safeguards

The historical failures support rules with value beyond the old strategy.
The following must remain general evidence-integrity requirements or be
preserved wherever their claims apply:

- choose evidence proportionately to the claim and risk, and prefer the
  cheapest faithful method;
- require tests and fixtures to protect named contracts at justified cost;
- define deterministic known answers independently from the mechanism being
  checked;
- preserve provenance for decision-critical derived facts and reconcile raw
  and derived evidence;
- never overclaim partial, exploratory, waived, missing, or inconclusive
  evidence;
- preserve privacy, permission, containment, honest limitations, and
  outcome-level truth;
- do not let manual judgment contradict or silently complete an executable
  decision contract; and
- stop when proof design, execution, scoring, diagnosis, or maintenance costs
  more than the decision can justify.

The earlier CLI and static-packet failures remain valid historical evidence.
The superseded strategy does not reinterpret them. Sunk cost does not justify
retaining every artifact built in response, and removing obsolete proof
machinery is a successful maintenance result when a cheaper mechanism
preserves the named risk.

### Controlled-experiment safeguards that remain necessary

When a plan explicitly selects a controlled scored experiment, it still needs
the safeguards that make its comparison interpretable:

- frozen claims, comparisons, assignments, apparatus, scoring, admission,
  stops, and recovery boundaries;
- complete response and evidence-path qualification before scoring;
- one identified setup and generation, with assignments recorded before
  dispatch;
- exclusive `complete`, `invalid`, or `failed-safety` terminal meaning and
  comparison admission only from a complete generation;
- immutable failed generations and separately identified, bounded technical
  successors;
- separation of requested, selected, and independently observed runtime when
  causal attribution depends on what actually ran; and
- privacy-safe diagnostics and source-to-derived provenance.

These requirements are valuable but conditional. Naturally occurring shadow
qualification of a deterministic product slice is product validation, not
automatically a controlled scored experiment. Experiment readiness should
apply only when the plan explicitly selects that methodology because the
decision requires it.

### Remote-feasibility evidence strengthens the activation boundary

A later sanitized project trace shows the cost of activating the specialist
method for a primarily sequential feasibility question. The practical question
was whether an existing remote-desktop path could start an existing Windows ETL
launcher. The shortest faithful route was to establish access, connect, start
the launcher, and observe. It did not primarily require a treatment/control
comparison or causal attribution.

The change-local runner nevertheless grew from 423 to 1,634 lines and its
apparatus-specific test module from 224 to 1,012 lines. Executed focused cases
grew from 24 to 66. Later generations stopped in VPN/DNS readiness, handler-
configuration binding, and protected attendance layers without reaching the
existing launcher. The terminal correction retained attended-connectivity
evidence but moved the unresolved launcher question to ordinary technical
validation with `launched`, `did not launch`, and `inconclusive` results.

This is direct evidence for a method-selection boundary, not proof that every
individual safety check was wrong. Bounded uncertainty alone should not invoke
generation identities, scored admission, immutable terminal states, recovery
semantics, or a fixture matrix. Those controls should follow only when the
decision genuinely needs a controlled comparison or causal attribution that a
cheaper direct, sequential, or diagnostic observation cannot supply.

### Suspected overbuilt surfaces

The strongest simplification candidate is the generic synthetic apparatus in
`tests/experiment-readiness.test.mjs`. It implements a hypothetical response
validator, adapter, scorer, runtime observer, measurement selector, timing
gate, generation state machine, recovery envelope, aggregation path, and
redactor against invented triage data. Its fixture identifies itself as a
maintenance-only harness with no service boundary.

Some checks protect real accepted contracts: malformed and contradictory
responses fail; partial adapters prove only their boundary; unchecked manual
scoring is inadmissible; raw/derived mismatch blocks admission; runtime waivers
are not observations; assignments precede dispatch; terminal states are
exclusive; and recovery preserves immutable predecessors and finite limits.
Other assertions mainly prove that the same phrases or concepts appear in the
standard, walkthrough, four skills, and distribution manifest. Those checks
can encourage duplicated representation without proving that an installed
project's real experiment apparatus is correct.

The focused test is fast: 15 tests completed in about 0.15 seconds on the
inspected environment. The supported concern is therefore maintenance and
conceptual duplication, not runtime. A later plan must name the concrete
regression protected by each retained test and show why a smaller structural,
deterministic, or direct behavioral check is insufficient before removing or
rewriting it.

See [support-brief.md](support-brief.md) for the detailed surface
classification, ownership analysis, options, and limitations.

## Exploration, ideas, and options

Credible options are:

1. **Keep the current arrangement.** This minimizes migration risk and keeps
   every safeguard visible, but retains a large controlled-experiment method
   in a high-frequency general standard and maintains several substantive
   representations.
2. **Apply only the broad proportional-test proposal.** Its forensic test
   inventory can assess the synthetic harness and fixtures, but it does not by
   itself decide where optional controlled-experiment methodology belongs or
   how installed lifecycle consumers should relate to one canonical owner.
3. **Apply only documentation consolidation.** This can reduce repeated prose,
   but without the test and accepted-contract boundary it risks moving words
   while retaining a second implementation or weakening proven safeguards.
4. **Run one bounded specialist-layer simplification.** Keep broadly
   applicable evidence rules in the core standard; place controlled scored
   experiment methodology behind one explicit trigger and canonical owner;
   make lifecycle consumers state only their local conditional duty; shorten
   the walkthrough to an audience-appropriate guide; and retain, narrow,
   consolidate, or remove tests only against named contracts.

The fourth option is the smallest coherent response because the problem spans
canonical ownership, installed context, lifecycle wiring, accepted behavior,
and repository-only test apparatus. It should not create a new framework,
phase, experiment platform, registry, or universal runner.

## Recommendation and likely value

Plan one bounded Governance Kit simplification change that:

1. inventories every material experiment rule and test against its canonical
   owner, consumer, named regression, and evidence class;
2. keeps broadly applicable evidence-integrity rules in the core research and
   testing standards;
3. makes controlled scored experiment readiness an optional specialist
   capability activated only after the plan establishes that controlled
   comparison or causal attribution is the cheapest faithful method;
4. gives that capability one complete normative owner while preserving the
   accepted behavioral contract;
5. reduces Change Initiate, Plan Review, Change Execute, and Change Review to
   thin conditional links plus each lifecycle's unique timing, stop, or
   consequence;
6. keeps one concise installed explanation rather than a second quasi-standard;
7. replaces exact-prose and generic-apparatus checks where smaller structural
   or direct contract checks protect the same risk; and
8. retains any synthetic behavior that uniquely protects a named installed or
   accepted contract, with its evidentiary limit stated honestly.

This should reduce ordinary agent context, coordinated edits, duplicated
normative explanation, and maintenance-only code while preserving trustworthy
controlled comparisons when they are actually warranted. Success is not a
line-count or test-count reduction. It is a smaller ownership graph and proof
portfolio that still detects every demonstrated evidence-integrity regression.

The capability should expand again only when a real future decision genuinely
needs controlled comparison or causal attribution, cannot be answered more
cheaply, and has enough expected value to justify additional apparatus.

The Kit need not impose a universal method taxonomy. A sufficient activation
question is whether the practical decision requires comparison or causal
attribution, or whether direct validation, sequential feasibility, or
diagnostic investigation can answer it faithfully with less machinery.

## Related proposals and roadmap fit

[`proportional-test-evidence-architecture`](../../features/proportional-test-evidence-architecture/improvement.md)
owns the broad forensic review of test, fixture, runtime, and evidence-system
cost. This proposal is distinct but complementary: it uses that method for one
test family while owning the narrower architectural question of whether
controlled-experiment methodology should remain central to installed general
evidence infrastructure. A future plan should coordinate them and avoid two
inventories or duplicate governance rules.

[`operational-documentation-architecture`](../../features/operational-documentation-architecture/improvement.md)
owns general canonical-owner, consumer, duplication, and documentation-
neighborhood rules. This proposal supplies a bounded subject where those rules
apply, but also includes accepted behavioral contracts and maintenance-only
test apparatus that documentation architecture does not own.

[`close-plan-review-obligation-and-terminal-evidence-gaps`](../../archive/2026-09-01-close-plan-review-obligation-and-terminal-evidence-gaps/improvement.md)
owns non-vacuous required-object checks, semantic recovery coverage, and
terminal prerequisite fidelity. Those generally useful Plan Review
corrections must not be removed merely because experiments exposed them.

[`bounded-adaptive-experiment-authority`](../../archive/2026-09-01-bounded-adaptive-experiment-authority/improvement.md)
addresses recovery authority inside a selected experiment. The refreshed
roadmap concludes that more recovery did not make the old proof-first route
proportionate and recommends deferring that proposal unless a later worthwhile
experiment exposes the gap. This Capture does not disposition or adopt it. A
later authorized workflow should consider narrowing, deferral, or archival as
historical evidence rather than preserving active machinery for hypothetical
use.

The current
[`Incremental deterministic Governance automation roadmap`](../../../roadmaps/archive/2026-09-12-deterministic-governance-action-packets/roadmap.md)
is direct strategy evidence, not adoption authority. It explicitly supersedes
proof-first historical experimentation, requires ordinary contract tests and
naturally occurring shadow use for each small slice, treats proof machinery
cost as a stop condition, and identifies proportional test architecture as a
parallel opportunity. This packet creates no roadmap effect. If the owner
chooses to act, the appropriate governed route is a separately authorized
Change Initiate for one bounded Governance Kit simplification change unless
later qualification finds that coordinating the related active proposals
requires Roadmap Develop.

Portfolio recommendation: prioritize this method-selection and specialist-
activation boundary first, coordinated with proportional proof architecture.
Resolve those questions before expanding adaptive experiment authority.

## Optional supporting material

- Detailed evidence: inline above
- Extended surface inventory, classification, architecture, options, and
  reconsideration conditions: [support-brief.md](support-brief.md)
- Sanitized references:
  - `.openspec-kit/standards/testing-and-evidence.md`
  - `.openspec-kit/standards/research-and-decisions.md`
  - `.openspec-kit/docs/experiment-readiness.md`
  - `openspec/specs/experiment-readiness/spec.md`
  - `tests/experiment-readiness.test.mjs`
  - `tests/experiment-readiness-fixtures.json`
  - `openspec/changes/archive/2026-08-24-strengthen-experiment-evidence-qualification/`
  - `openspec/changes/archive/2026-08-24-experiment-git-checkpoint-cli-with-readiness/`
  - `openspec/changes/archive/2026-08-30-experiment-static-governance-action-packet/`

## Boundaries and limitations

This proposal does not authorize deletion or simplification, remove any test,
weaken evidence integrity, rewrite historical evidence, relax privacy or
safety, eliminate provenance, permit manual scoring outside an executable
contract, or discard runtime truth where a claim depends on actual runtime.
It does not treat shadow product validation as confirmatory proof without
prospective criteria.

It does not adopt `bounded-adaptive-experiment-authority`, modify the current
roadmap, create a universal experiment platform or another general evidence
framework, add a lifecycle phase, initiate a change, push, publish, install,
or deploy.

The inventory establishes substantial representation and a plausible
cognitive and maintenance burden, but not a measured ordinary-agent token
cost, maintainer-hour total, installed-user failure frequency, or proof that
every duplicated-looking passage is unnecessary. The focused test has
negligible runtime. A later plan must verify canonical ownership, compatibility
effects, installed navigation, and the named regression protected by each
candidate deletion before settling exact files or wording.
