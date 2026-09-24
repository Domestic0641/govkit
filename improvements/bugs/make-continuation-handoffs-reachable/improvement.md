# Make continuation handoffs reachable

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make continuation handoffs reachable
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

An agent gave an owner a continuation prompt for a second machine that named a
local commit absent from the remote branch. The receiving agent could not fetch
that commit and correctly stopped. The prompt looked ready to use, but the
handoff had not transferred the state needed to continue.

Before giving a continuation prompt, the sending agent should establish an
access route for the exact named commit. For a remote route, it should verify
the published branch contains that commit. If transfer lacks authority or
fails, it should report the pending approval or blocker instead of presenting
the prompt as runnable.

## Current understanding and evidence

- The source machine had a clean committed change tip three commits beyond its
  published topic branch. The receiving Windows machine had only the older
  published tip and no local copy of the required commit. Its workspace
  admission stopped before the production operation. [The sanitized incident
  sequence](evidence.md) records the observations and limits.
- The shared Operations standard says the `balanced` policy publishes for
  remote reliance. Its cross-machine handoff section also says publication
  occurs only when separately authorized and that a handoff alone grants no
  publication authority. The sending agent deferred transfer, then supplied
  the continuation prompt anyway. Its reason for deferral is inferred from its
  owner-visible explanation, not established by the Git evidence.
- OSGK v1.15.0 added a receiving-side fetch and exact-checkpoint check. That
  makes an unavailable commit fail clearly at the destination. The sending-side
  publication wording and handoff order remain the same in that release and
  the inspected canonical source.

These facts establish a failed handoff and a guidance gap. They do not prove
that every continuation prompt needs a remote push: an exact shared workspace
may already make the checkpoint available.

## Exploration, ideas, and options

The smallest credible fix is a sending-side access check and a clear result for
each supported transfer route. A blanket push for every agent handoff would
publish commits even when agents share a verified workspace. Relying only on
the v1.15.0 receiving-side check leaves the owner with a prompt that cannot
start the intended work.

For a different machine, the existing `balanced` policy appears intended to
authorize publication for remote reliance, while `manual` requires an exact
owner decision. The conflicting cross-machine wording should be reconciled
explicitly rather than left to agent interpretation. Keep the ordinary push
safety checks and the separate authorization for the next lifecycle action.

## Recommendation and likely value

Correct Operations and the guidance that invokes it so the sending agent:

1. Identifies the recipient's access route before composing a continuation
   prompt and verifies that route against the exact checkpoint.
2. For a different machine under `balanced` or `always`, uses the applicable
   publication authority to push the committed branch tip safely, then checks
   that the remote contains the named commit. Under `manual`, requests exact
   publication approval before that effect.
3. Uses a verified shared local or harness transfer without an unnecessary
   remote push. If recipient access is unknown, establishes it or treats the
   handoff as pending rather than assuming availability.
4. Returns the runnable prompt only after transfer proof; otherwise reports
   the one required approval or concrete blocker. It does not infer authority
   to run the receiving machine's production operation.

Add focused checks for cross-machine `balanced` and `manual` handoffs, shared
local handoffs, failed transfer, and the destination's exact-checkpoint check.
This should prevent an owner from carrying an unusable prompt between machines
while preserving the existing publication safety boundary.

## Related proposals and roadmap fit

No active packet for this exact sender-side defect was found. The active
`complete-capture-with-draft-pr-approval` packet concerns the approval handoff
for Improvement Capture itself; it does not address change-continuation state
transfer. No active roadmap relationship was identified.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The incident account omits repository identity, physical host identity,
private paths, and operational data. A future change must confirm the intended
authority of `balanced` publication and test the sender and receiver journey.
This packet does not authorize a branch push, production run, OpenSpec change,
implementation, roadmap adoption, release, merge, or deployment.
