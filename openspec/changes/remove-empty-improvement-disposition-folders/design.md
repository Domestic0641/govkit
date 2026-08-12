## Context

See proposal.md. Improvement-proposal procedures currently mix owner guidance
and reusable agent rules across four documents. Repetition makes ownership
unclear and allowed the source-directory completion condition to be missed.
Git hides that particular failure because it does not track empty directories.

## Goals / Non-Goals

**Goals:**

- Make source-directory removal and absence verification an explicit part of
  every improvement disposition.
- Give shared improvement-proposal rules one canonical standard owner.
- Keep the owner guide task-oriented and the consuming skills locally complete
  through exact links plus their unique authority and safety invariants.
- Cover the refactor and preserved capture behavior with focused acceptance
  testing and documentation review.

**Non-Goals:**

- Refactoring the broader operational-documentation architecture or its
  improvement packet.
- Reorganizing historical archive packets, beyond repairing the observed
  outbound locator in the selected archived packet, or deleting any nonempty
  packet.
- Adding a generic filesystem utility or changing unrelated archive workflows.

## Decisions

### Verify the active directory after the intact move

Each workflow will move the selected packet, add its disposition record, then
remove the now-empty active source directory and verify it is absent. A
residual directory is a failed disposition, not cosmetic cleanup. This is
more reliable than relying on Git status, which cannot represent an empty
directory.

### Put shared procedure in an improvement-proposal standard

`.openspec-kit/standards/improvement-proposals.md` will own reusable rules for
classification and ownership, packet identity and topology, privacy, related
proposal and roadmap inspection, advisory state, exact capture authorization,
adoption, disposition, cleanup, and validation. The accepted
`improvement-reporting` specification remains the behavioral contract; the
standard is the canonical runtime procedure for agents.

### Separate human journey from agent procedure

`.openspec-kit/docs/improvement-proposals.md` will answer what owners ask for,
what the agent does, what files are created, which approval is required, what
capture does not authorize, and how enhancement, deferral, adoption, and
disposition differ. It will link to the shared standard for internal mechanics
instead of restating the complete mutation and recovery procedure.

Capture owns proposal investigation, recommendation, same-context quality
review, confirmation, and local packet writing. Roadmap owns portfolio-bounded
adoption into strategy. Initiate owns standalone adoption into a change plan.
Each skill will link exact standard anchors and retain its local permission,
handoff, checkpoint, and fail-closed requirements.

### Keep cleanup narrowly scoped to the selected source

The rule operates only on the exact source packet selected by an authorized
disposition and only after collision and archive-destination checks. It will
not recursively remove a broader classification directory or remove a
nonempty directory; either condition stops with the residual state.

### Test the contract and the observed regression

The existing improvement-organization test will assert that the formerly
archived packet has no active source directory and that the canonical contract
names removal and verification. This prevents the original gap while avoiding
a mock implementation of an agent filesystem move.

Structural tests will require the standard, exact consumer links, distributable
and index visibility, and the absence of a second complete procedural owner.
Behavioral assertions will cover classification, collisions, ownership,
related-packet enhancement, privacy limits, confirmation-before-write,
non-promotion, adoption/disposition records, and residual-directory failure.
Documentation review will use correctness/completeness, writing/audience, and
organization/relationships lenses, plus a Fresh Reader comprehension check
because the owner route has several permission boundaries.

## Risks / Trade-offs

- [A cleanup instruction could delete the wrong directory] → constrain it to
  the exact selected source path and fail closed when it is not empty.
- [Static contract testing may not prove every future agent action] → combine
  explicit workflow language, the retained archive/source topology assertion,
  and real disposition verification at runtime.
- [Thinning skills could remove a local safety invariant] → enumerate each
  consumer's unique responsibility, require exact standard links, and test the
  retained permission, fidelity, collision, and residual-state stops.

## Migration Plan

No data migration is required. The current empty local directory can be
removed as part of the regression fixture cleanup. The selected historical
packet receives only its direct locator repair; all other archive content and
the operational-documentation-architecture proposal remain unchanged. Rolling
back removes the shared standard and restores the prior guide, skill wording,
link, and focused tests.
