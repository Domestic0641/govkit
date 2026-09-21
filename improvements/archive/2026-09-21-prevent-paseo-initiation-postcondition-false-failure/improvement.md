# Prevent false failure after Paseo initiation workspace creation

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent false failure after Paseo initiation workspace creation
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

During a new governed Change Initiate, the Paseo workspace-admission adapter
successfully created and verified the required branch and worktree, then
returned a failure because its final postcondition ran `openspec status` for
the change before the OpenSpec scaffold existed.

The admission result should distinguish a successfully created pre-scaffold
workspace from a genuine failure. Callers should be able to continue the
required bootstrap-preflight and scaffold sequence without interpreting an
expected missing change as failed workspace creation or retrying a completed
state-changing operation.

## Current understanding and evidence

- The observation occurred in this repository on Linux with Paseo CLI `0.8.0`
  while initiating `canonicalize-openspec-preflight-root-identity`.
- The mandatory bootstrap preflight detected the active Paseo harness, refused
  mutation from the Local checkout, and reported that a dedicated workspace
  could be created.
- `paseo-workspace-admission.mjs --apply --phase initiation` created branch
  `change/canonicalize-openspec-preflight-root-identity` and a Paseo-owned
  worktree at the qualified base checkpoint. Read-only inspection afterward
  confirmed the intended branch, exact checkpoint, and a clean worktree.
- After those successful effects, `applyDecision()` unconditionally evaluated
  `openspec status --change <name> --json` whenever `--change` was present.
  OpenSpec returned nonzero because the initiation sequence had not yet reached
  scaffold creation, so the adapter exited with an overall failure.
- The required initiation order is workspace creation and handoff, bootstrap
  preflight, scaffold creation, ordinary existing-change preflight, then
  Status-driven artifact work. Existing-change Status cannot be an immediate
  postcondition of pre-scaffold workspace creation.

This is direct evidence of one adapter invocation and its resulting repository
state. It does not establish behavior for other Paseo versions, operating
systems, providers, or workspace operations.

## Exploration, ideas, and options

Treating any failed Status call as success would hide real failures after a
change exists. Running Status before workspace creation would retain the same
ordering error. Automatically scaffolding from the admission adapter would
also combine separate authority and mutation boundaries.

The smallest complete correction is phase-aware: for a new initiation whose
change has not been scaffolded, do not require existing-change Status as an
immediate postcondition. Report it explicitly as not yet applicable while
still requiring successful workspace identity, branch, checkpoint, and
cleanliness checks. Retain ordinary Status validation once the scaffold
exists and for established-change admission.

## Recommendation and likely value

After verified pre-scaffold workspace creation, return a successful, copyable
fresh-session handoff and record OpenSpec Status as deferred until after
bootstrap admission and scaffolding. Continue to fail closed on workspace
creation, identity, branch, checkpoint, dirt, ambiguity, and genuine
post-scaffold Status failures.

Add focused coverage proving:

1. initial creation succeeds when the named OpenSpec change does not yet exist;
2. its result clearly identifies Status as not applicable before scaffolding;
3. workspace identity, branch, checkpoint, and cleanliness remain mandatory;
4. established or post-scaffold changes still run and enforce Status; and
5. a retry after successful creation reuses the existing workspace rather than
   creating a duplicate or reporting the earlier effect as absent.

This should remove a false stop and reduce unsafe retry risk without weakening
workspace or OpenSpec validation.

## Related proposals and roadmap fit

No active proposal was found for this exact lifecycle-ordering defect. The
archived `prevent-paseo-change-mutation-in-the-local-checkout` packet and change
introduced the admission boundary where the defect is observed, but their
completed scope should not be reopened. The active
`canonicalize-openspec-preflight-root-identity` change concerns filesystem path
identity and should not absorb this separate adapter postcondition defect.

No active roadmap item owns this correction. The packet remains standalone
advisory input unless a later authorized workflow adopts it.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

This packet does not propose an open-ended registry for future Paseo defects.
New observations should receive their own evidence-backed packet, or enhance
this packet only when they share its root cause and intended outcome.

The packet does not authorize changes to Paseo, OpenSpec CLI semantics,
workspace-verification requirements, the active path-identity change, or the
completed Paseo-local-checkout change. It grants no roadmap, OpenSpec change,
implementation, publication, pull-request, merge, release, or deployment
authority. The evidence is limited to this repository, Linux, Paseo CLI
`0.8.0`, and one observed initiation journey.
