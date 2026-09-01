## Why

Improvement Capture classifies likely ownership before capture, but it does not use that result to select the durable write repository early enough. A Governance Kit-owned proposal can therefore be created or enhanced in a consuming project or on the Kit repository's local default branch before the canonical draft-pull-request route is qualified, creating duplicate identity, stale preview, cleanup, and undiscoverable-intake risks.

## What Changes

- Make ownership classification select the capture destination before approval paths or durable writes are named for both new packets and later enhancements.
- Route every Governance Kit-owned packet to the canonical Kit source on a dedicated intake branch and draft pull request, including packets discovered in the Kit repository itself.
- Keep local packet writes and checkpoints distinct from separately authorized branch push and draft-pull-request creation or update effects.
- Stop with a sanitized manual handoff, without creating a competing active packet, when the canonical source or authorized remote route is unavailable or ambiguous.
- Define a non-destructive correction route for already misrouted packets: establish the canonical copy first, then remove only the wrong active copy under exact authority while preserving Git history.
- Update owner and agent guidance and focused regression checks for the unified new-and-enhanced proposal route.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `improvement-reporting`: Require destination qualification before every new or enhanced Kit-owned packet write and use one canonical branch-and-draft-PR intake while preserving separate remote-effect authorization.

## Evidence and Acceptance Plan

### Automated Evidence 1: Destination qualification precedes packet mutation

Focused structural tests will inspect the shared standard and Capture skill and show that Kit destination qualification follows ownership classification but precedes path naming, approval, writing, and checkpointing for both create and enhance routes.

### Automated Evidence 2: Remote effects remain separately authorized

Focused tests will show that local write/checkpoint authority does not authorize push or draft-PR creation/update and that the preview names each exact remote effect.

### Automated Evidence 3: Fail-closed and correction behavior is preserved

Focused tests will cover unavailable or ambiguous canonical routes, zero/one/multiple intake candidates, cross-repository duplicate prevention, fork head/base and maintainer-edit authorization, same-intake enhancement behavior, and canonical-checkpoint/push/open-draft-PR establishment before history-preserving misroute cleanup. Each withheld or failed authority and effect will have a finite residual-state result.

### Automated Evidence 4: Distribution and documentation remain coherent

The distribution check, focused documentation/link inspection, strict OpenSpec validation, relevant test suite, and `git diff --check` will pass for the changed canonical and distributed surfaces. Documentation evidence will record the required Fresh Reader dispatch-or-skip decision, result or limitation, and disposition.

### Human Acceptance 1: Owner can follow the complete intake journey

After independent Change Review, the owner will inspect one new-proposal walkthrough, one enhancement walkthrough, and one representative unavailable, conflicting, or misroute-correction walkthrough from ownership classification through canonical local checkpoint and separate remote previews. The expected result is that repository, head/base branch, draft-PR state, maintainer-edit setting, authority boundaries, and residual stop outcomes are clear without hidden context.

### Human Acceptance 2: Owner accepts the safety boundary

After independent Change Review, the owner will decide whether the delivered route prevents competing active Kit packets and local-default-branch backlog while retaining explicit control over every push and draft-PR effect. The expected result is explicit satisfaction or a recorded non-pass disposition.

## Impact

The change affects the Improvement Capture skill, the shared improvement-proposal procedure, owner-facing improvement guidance, the accepted `improvement-reporting` contract, and focused tests. It changes no GitHub permission model and introduces no registry, controller, telemetry, credential, or hidden cross-repository state. GitHub's current official pull-request guidance supports dedicated branches, fork fallback, draft pull requests, and continued updates to the same pull-request branch; the Kit remains responsible for stronger identity and authorization safeguards.

The standalone plan adopts the advisory packet from `improvements/bugs/route-kit-owned-improvements-to-canonical-source/` into the [archived supporting packet](../../../../improvements/archive/2026-09-01-route-kit-owned-improvements-to-canonical-source/improvement.md). Owner confirmation was given in this conversation after the result, boundaries, research basis, paths, disposition, and planning-to-review sequence were explained. That confirmation authorizes planning and packet adoption only, not implementation or remote effects.
