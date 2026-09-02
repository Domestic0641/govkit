## Context

The roadmap standard and accepted `change-initiation` specification already
assign the selected item's unambiguous activation and Execute pointer to
Change Initiate. The operative skill incompletely projects that contract. See
`proposal.md` for the confirmed outcome and scope.

## Goals / Non-Goals

**Goals:**

- Make the existing authority visible before the owner confirms planning and
  carry it consistently through declaration, plan completion, permitted
  writes, and the initiation checkpoint.
- Detect future omission with the smallest direct regression check.

**Non-Goals:**

- Changing the canonical lifecycle rule or any accepted requirement.
- Automating Change Execute or expanding Initiate into strategic roadmap work.
- Building runtime enforcement, a behavioral evaluation, or a new test
  abstraction.

## Decisions

### Amend the consumer, not canonical owners

Add concise Initiate-specific instructions at the five operative surfaces
where the accepted rule must be carried. The roadmap standard and accepted
specification remain unchanged because they already define the correct
behavior.

Alternative considered: revise Governance, the roadmap standard, or the main
specification. Rejected because it duplicates or churns settled meaning and
does not address the faulty consumer projection.

### Extend the existing structural contract test

Add assertions to `tests/first-usable-release.test.mjs` that read the actual
skill and require the selected-item activation, canonical Execute pointer,
scope, write-boundary, and same-checkpoint language. Reuse its existing
lifecycle-transition fixture as corroboration; do not create another model.

Alternative considered: add conversational or controlled agent evaluations.
Rejected because the defect is a missing static instruction, so direct text
contract assertions are the cheapest faithful proof.

### Preserve the accepted specification unchanged

Use `skip_specs: true`. This work makes an implementation artifact conform to
existing accepted behavior and introduces no new observable contract.

## Risks / Trade-offs

- **Risk: brittle phrase assertions** → Match stable semantic anchors across
  each required instruction surface without pinning whole paragraphs.
- **Risk: wording accidentally broadens authority** → State that only the
  selected, normally eligible item's mechanical fields are writable and retain
  every ambiguity and strategy stop.
- **Risk: focused tests miss unrelated regressions** → Run directly affected
  structural/distribution checks only where dependency inspection shows they
  consume the skill, plus strict OpenSpec validation and `git diff --check`.
