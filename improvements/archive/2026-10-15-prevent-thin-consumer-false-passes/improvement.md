# Prevent false passes for thin documentation consumers

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent false passes for thin documentation consumers
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The Governance Kit can approve a Documentation Plan that assigns a complete
rule to one canonical owner and limits consumers to local timing, action,
consequence, and stops, yet delivery can still repeat most of that rule in the
consumers and pass its producer checks, focused tests, and Change Review.

This affects maintainers and installed agents because duplicated instructions
increase context size and create several copies that can drift. Delivery and
review should reject a consumer that absorbs its canonical owner's procedure
unless the approved Documentation Plan records a concrete reason for a
self-contained or synchronized copy.

## Current understanding and evidence

Item 5C, `make-first-plans-review-ready`, reproduced the defect directly:

- Its reviewed Documentation Plan assigned the complete-plan rule to
  `.openspec-kit/standards/planning-and-exploration.md` and required Change
  Initiate and Plan Review to keep only thin timing, action, and stop links.
- Tasks 2.3 and 7.1 separately required canonical ownership and thin
  consumers.
- The delivered wrappers nevertheless repeated label syntax, delta comparison
  factors, and task-decomposition policy from the shared owner.
- The focused test named `one shared rule owns plan-section checks while
  lifecycle consumers stay thin` verified the owner and links but did not
  reject copied owner-level content. Another assertion in the same file
  required several copied phrases in the wrappers, making duplication part of
  the passing contract.
- Change Review found other substantive evidence defects but did not reject
  the owner-consumer mismatch. The accepted review procedure already requires
  delivered documentation to be compared with its Documentation Plan and
  names canonical ownership, justified local content, and unnecessary
  duplication as review concerns.
- Owner inspection after review identified the mismatch. Removing the copied
  shared procedure leaves each wrapper's local invocation timing, blocking
  consequence, and failure route intact.

The evidence supports a false-pass defect in applying and proving existing
rules. It does not show that the Documentation standard lacks the intended
canonical-owner rule, nor establish how often the defect occurs elsewhere.

## Exploration, ideas, and options

The smallest credible correction is to make existing owner-consumer decisions
observable in delivery evidence and focused tests:

1. Require the producer to reconcile each materially changed consumer with
   the approved Documentation Plan before claiming the documentation work
   complete.
2. Require relationship-focused tests to protect the canonical reference and
   justified local duties while rejecting known copied canonical payload.
3. Ensure Change Review tests the actual delivered owner-consumer relationship,
   including the deletion challenge already defined by the Documentation
   standard, instead of treating links, checked tasks, or passing phrase tests
   as proof.
4. Add a focused regression scenario based on Item 5C: linked consumers that
   repeat most of the shared procedure must fail unless the plan explicitly
   justifies and protects a self-contained or synchronized copy.

A semantic duplication detector, documentation registry, new checklist
artifact, lifecycle stage, or repository-wide cleanup would add machinery
without being necessary to close the observed failure. Changing the canonical
ownership model is also unnecessary because the existing rule is correct.

## Recommendation and likely value

Adopt this packet through a bounded standalone change. Make producers prove
the planned owner-consumer relationship, make Change Review verify the actual
relationship, and add the smallest focused regression coverage. Keep
Documentation and the shared review standard as the canonical rule owners;
lifecycle skills should retain only their local invocation and consequence.

This should prevent misleading “thin consumer” evidence, reduce duplicated
agent instructions, and make future drift less likely without introducing a
new documentation subsystem.

## Related proposals and roadmap fit

The completed documentation-architecture work established the correct rule;
this packet records a later enforcement defect rather than reopening that
architecture. No active improvement packet duplicates this failure.

Roadmap Item 4 is complete. Active Item 5C supplied the reproducing case and
may correct its own delivery through its existing review route, but that does
not authorize or fully deliver this general Governance Kit safeguard. No
current roadmap item is an unambiguous owner, so later adoption should use a
standalone Change Initiate unless Roadmap Develop first selects a broader fit.

## Boundaries and limitations

- Keep the proposal advisory; it grants no roadmap, change, implementation,
  acceptance, publication, or external authority.
- Do not turn examples of copied wording into a universal phrase blacklist.
- Preserve necessary local prerequisites, permissions, safety conditions,
  recovery steps, state sources, consequences, and stops.
- Do not infer a repository-wide duplication rate from the one reproduced
  change.
- Detailed evidence remains inline; no evidence or support-brief file is
  needed for this narrow defect.
