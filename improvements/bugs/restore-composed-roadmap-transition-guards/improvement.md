# Restore composed roadmap transition guards

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Restore composed roadmap transition guards
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

The accepted roadmap lifecycle contract requires Completion and Initiation to
leave coherent status and next-action pairs. The consumer skills do not say
plainly enough how the two actions compose. Completion can leave a successor
ambiguous instead of ready for Initiation, and Initiation can lack a clear
instruction to advance an already Active item to its Execute pointer.

Restore that accepted behavior with a small regression-protected correction;
do not add a lifecycle mechanism, state store, or approval path.

## Current understanding and evidence

The canonical sources are already exact:

- `openspec/specs/change-completion/spec.md` requires Completion to mark one
  eligible Proposed successor Ready and set its Initiate pointer, or preserve
  an already Ready or Active successor only after verifying a coherent pointer.
- `.openspec-kit/standards/roadmaps.md` requires Initiation to accept an
  eligible Ready or Active item and finish planning with Active plus its
  Execute pointer.

The current `osgk-change-complete` skill instead says only to "promote or
preserve" a successor. The current `osgk-change-initiate` skill describes the
ordinary Ready-to-Active transition but not the already-Active case. No current
test covers the composed `Proposed -> Ready/Initiate -> Active/Execute`
sequence or the observed inconsistent `Active`/Initiate pair.

An archived 2026-09-02 repair branch implemented both projections and a
focused test, but its commits are not in current `main`. Later refactoring
removed that test without an equivalent replacement. The active
minimum-sufficiency delivery does not modify Completion, lifecycle transitions,
or this missing regression coverage.

Source, accepted specifications, the roadmap standard, current tests, and Git
ancestry support this diagnosis. They do not prove that every future agent will
mishandle the transition.

## Exploration, ideas, and options

Keeping the current general wording is insufficient because it leaves the
accepted status/pointer results implicit and untested. Reapplying the old
branch wholesale is also unsuitable: its surrounding skill layout and test
file are stale after later refactoring.

The credible minimum is a new narrow correction that updates only the affected
consumer projections and adds a focused regression in the current test layout.
It should preserve the roadmap standard and accepted specifications as the
canonical owners. A generalized lifecycle synchronizer, runtime validator, or
new approval route would exceed the observed defect.

## Recommendation and likely value

Develop one bounded correction that makes Change Complete and Change Initiate
state their existing, distinct transition effects plainly and proves their
composition against current sources. The correction should reject or route
missing, conflicting, or strategically ambiguous roadmap facts rather than
infer a transition.

This would restore a deterministic handoff from Completion to Initiation and
then Execute, while keeping roadmap authority and review gates unchanged.

## Related proposals and roadmap fit

No active improvement packet or open intake duplicates this defect. The active
minimum-sufficiency change is related only as concurrent work on Governance Kit
instructions; it does not own roadmap-transition behavior. No active-roadmap
adoption is proposed by this packet.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: the retained remote branch
  `improvement/repair-composed-roadmap-transitions`

## Boundaries and limitations

This packet is advisory. It does not authorize a roadmap change, OpenSpec plan,
implementation, acceptance, completion, branch deletion, push, or pull
request. A future delivery must requalify current consumers and test placement
against its own checkpoint before reusing this diagnosis.
