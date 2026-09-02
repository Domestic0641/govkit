# Complete improvement capture with draft-PR approval

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Complete improvement capture with draft-PR approval
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

After an owner approves an improvement packet, Improvement Capture can write,
validate, and checkpoint the packet locally, then describe the workflow as
complete while merely recommending that the owner later authorize a push and
draft pull request. That handoff makes an unpublished local branch look like a
finished intake and relies on the owner to remember an unstated continuation.

The owner journey should have two clear decisions:

1. approve the reviewed packet meaning and its local checkpoint; and
2. approve the exact publication sequence that pushes the dedicated branch and
   creates or updates its draft pull request.

After local capture, the workflow should always prepare the exact remote
preview and ask for the second decision. It should report completion only after
the approved draft-PR effect succeeds or after an explicit owner decision ends
that route.

## Current understanding and evidence

- The accepted `improvement-reporting` specification requires an exact preview
  of the repository, packet paths, branch, commit, push target, and draft-PR
  create-or-update effect for every Governance Kit packet or enhancement. Its
  no-authority scenario requires the workflow to return that preview and stop
  without a GitHub write.
- The current Improvement Capture skill likewise ends with a separate
  Governance Kit draft-PR gate that says to return the preview and request the
  identified remote approvals.
- A representative 2026-09-02 Capture session instead ended after the local
  checkpoint with `Control returned because: Complete` and said pushing and
  opening a draft pull request could be authorized "if desired." It did not
  supply the required remote preview or make that approval the outstanding
  decision.
- The shared improvement standard says to preview and approve each push and
  pull-request create or update separately. The accepted specification instead
  describes exact authorization for the previewed push and draft-PR effects as
  one publication sequence. This wording can cause a third owner round trip
  even when both effects and their order are already fully disclosed.
- Existing focused tests assert that remote authority is separate from local
  capture and that preview fields exist. They do not assert that Capture must
  continue to the preview after checkpointing, must return `Approval required`,
  or may request one exact authorization for the disclosed push-and-draft-PR
  sequence.

This evidence establishes both an observed workflow failure and a coverage gap.
The investigation found no active packet addressing this exact handoff defect.

## Exploration, ideas, and options

Leaving the current text unchanged and adding only a test would catch the
observed premature completion, but it would preserve ambiguity about whether
push and draft-PR creation need separate owner messages. Combining local
capture and publication into one approval would remove the external-effect
boundary and is not appropriate.

The minimum complete correction is to keep local capture and remote publication
as separate approvals while treating push plus draft-PR creation or update as
one ordered, exact remote sequence when both have been previewed together.
Maintainer edits, cleanup, merge, lifecycle adoption, and any materially
different effect should retain their own explicit gates.

## Recommendation and likely value

Clarify the accepted specification, shared improvement procedure, Capture
skill, and owner guide so a successful local checkpoint is an intermediate
Capture state for a Governance Kit packet. Require the workflow to immediately
present the exact remote preview and request publication approval. Until the
owner decides that request, the handoff should say `Approval required`, not
`Complete`.

Define one exact approval as sufficient for the already-previewed ordered
branch-push and draft-PR create-or-update sequence. Preserve separate approval
for maintainer edits, cleanup, merge, lifecycle effects, or changed remote
details. Add focused tests for the complete two-decision journey and terminal
handoff language.

This should prevent captured packets from becoming forgotten local branches,
make the remaining owner action unmistakable, and remove an unnecessary extra
approval round trip without weakening remote-effect safety.

## Related proposals and roadmap fit

No duplicate active proposal was found. The packet complements the accepted
canonical-source routing behavior by correcting the final approval handoff; it
does not change repository selection or packet ownership. No active roadmap
relationship was identified.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The packet recommends workflow and test changes but does not implement them.
It does not authorize a push, pull request, merge, roadmap adoption, OpenSpec
change, implementation, publication beyond a future explicitly approved draft
PR, or deployment. Session evidence is summarized without private paths,
credentials, or unrelated transcript content.
