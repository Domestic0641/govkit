# Prevent repeated contract-closure false passes

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent repeated contract-closure false passes
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Complex governed changes can repeatedly receive completion or
acceptance-readiness conclusions while their tests establish only part of a
shared contract. A later reviewer then finds another manifestation of the same
failed assumption, causing another implementation, review, and owner-explanation
round.

The desired outcome is fewer avoidable correction returns while preserving
independent review, authority, fail-closed behavior, truthful evidence,
proportionality, and explicit Human Acceptance.

## Current understanding and evidence

The `confirm-governed-frame` change under CLI Agent Actions Item 1 combined an
unusually broad first-of-kind runtime with self-hosting risk. It joined semantic
authority, mechanical observations, declarative YAML, JSON Schema, runtime
validation, fact suppliers, private session state, packet identity, recovery,
audit, filesystem safety, Git lineage, canonical Governance extraction, and a
real agent journey. That intrinsic complexity and legitimate owner-directed
product discovery explain substantial early work.

They do not fully explain the later recurrence. The published history supports
six completed major post-delivery correction episodes, followed by a seventh
open return at a later local review checkpoint. Later findings repeatedly
concerned obligations already required by the reviewed plan: fact declarations
had to match executable behavior; public schemas and runtime admission had to
agree; packet identity had to cover decision-bearing dependencies; canonical
instruction selection had to be complete; audit claims had to cover actual
operations; and reviewed evidence had to name inspectable checkpoints.

The recurring pattern was a proof gap rather than merely too few tests. A check
could reject an unknown declaration without testing another supported but wrong
declaration, bind a validator name without proving its behavior, find expected
headings without independently enumerating the required instruction unit, or
bind top-level schemas while omitting referenced semantics. Task and Automated
Evidence closure then described more than those assertions established.

Existing OSGK rules already require cumulative review, preserved and invalidated
evidence, independent Automated Evidence assessment, early real-user-path
checks, proof reset, and a bounded correction loop. The strongest remaining gap
is how a material counterexample changes the basis for restoring a contradicted
claim.

Detailed history, invariant families, comparisons, source classes, and
limitations are preserved in [evidence.md](evidence.md). The design options and
minimum-sufficiency comparison are in [support-brief.md](support-brief.md).

## Recommendation and likely value

Clarify the existing Review and Testing/Evidence responsibilities with one
operational rule:

> When a material finding disproves a shared contract assumption, do not
> restore the affected claim merely because the named example is repaired.
> Identify the authoritative expectation, the related obligations that depend
> on that assumption, and an independent test or observation capable of
> distinguishing compliant behavior from the previous implementation.

Use the existing finding and evidence records to retain only what the next
producer and reviewer need:

- the contradicted claim and failed assumption;
- the relevant contract boundaries and adjacent obligations;
- the source of the expected answer;
- the replacement proof and its limitations; and
- evidence that remains valid and why.

For a simple correction, one sentence and a focused check may suffice. A
difficult cross-component contract may warrant a compact table. Neither form
should become mandatory.

An authorized Change Update, a new execution run, a new finding prefix, or a
new checkpoint does not by itself resolve an outstanding proof defect. When the
existing correction limit requires requalification, the next correction should
explain what changes in the proof strategy before another closure attempt.
Preserve existing review-coverage, reviewer-selection, authority, and Human
Acceptance rules.

For example, after a supported-but-wrong fact declaration is accepted, the
corrected claim is not merely “reject this string.” It is that the selected
fact's declaration agrees with its actual supplier, projection, validator,
failure handling, freshness handling, and consumer. An independent expectation
can come from the authoritative supplier output contract. Test a valid value
and a malformed successful value, and verify the declared failure result rather
than deriving the expected answer from the implementation validator.

This should make one finding expose the affected assumption before another
reviewer discovers its next manifestation. It should also keep invalidated
claims visible across authorized correction returns while allowing unaffected
evidence to remain reusable. No numerical time, token, or cost saving is
claimed.

## Related proposals and roadmap fit

This is a separate Governance Kit bug proposal. Related proposals have narrower
owners:

- `prevent-thin-consumer-false-passes` owns documentation owner/consumer proof;
- `prevent-first-plan-delta-reconciliation-false-passes` owns omitted accepted
  specification owners and scenario reconciliation;
- `require-owner-approval-for-fresh-context-review` owns the choice and profile
  for review that leaves the presiding context;
- `reconcile-checkpoint-amendment-rules` owns conflicting amendment and
  successor instructions;
- `durable-agent-session-provenance` owns possible session-provenance
  infrastructure; and
- `governed-change-git-lineage` concerns broader lineage architecture.

The archived `proportional-test-evidence-architecture` work owns retained test
portfolio cost and execution tiers. The archived `clarify-review-evidence-traces`
work owns proportional finding traces. This proposal does not replace those
outcomes: it addresses the decision to restore a contradicted shared-contract
claim after correction.

No active roadmap unambiguously owns this process correction. Treat it as
standalone advisory input informed by CLI Agent Actions Item 1. Item 2 may offer
later observations if sufficiently comparable, but this packet does not change
its objective, eligibility, or sequence.

## Observable success and reconsideration

Useful later observations are:

- a material counterexample causes relevant adjacent obligations to be tested
  before the claim is restored;
- supported-but-wrong substitutions are tested where contract equivalence is
  promised;
- contradicted Automated Evidence remains partial or contradicted through
  authorized restarts until adequate replacement proof is reviewed;
- requalification explains why the next proof can distinguish the prior
  failure;
- early journey diagnostics affect architecture before late acceptance
  preparation; and
- simple changes acquire no mandatory new file, phase, matrix, or reviewer.

Fewer findings alone would not establish success if defects merely escape
review. Reconsider mechanization only if later comparable work shows a
specific recurring inventory or transfer omission that ordinary records and
focused evidence cannot prevent. Simplify the intervention if it produces
routine prose without changing proof coverage.

## Boundaries and limitations

This proposal does not repair `confirm-governed-frame`, authorize another
correction, restore normal CLI governance, change a roadmap, or decide Human
Acceptance. It creates no universal contract matrix, risk-profile gate,
registry, lifecycle state, session archive, automatic reviewer dispatch,
general mutation-testing platform, schema-library decision, or Git controller.

The evidence is a small, deliberately selected comparison set. It does not
establish a project-wide failure rate, a model-performance ranking, engineering
hours, or a numerical division between inherent complexity and avoidable
rework. Context load, compaction, familiarity, and assumption carry-forward
remain plausible amplifiers rather than established causes of specific defects.
