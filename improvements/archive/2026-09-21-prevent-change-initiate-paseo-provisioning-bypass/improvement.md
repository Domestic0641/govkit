# Prevent Change Initiate from bypassing Paseo provisioning

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Prevent Change Initiate from bypassing Paseo provisioning
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

A Paseo-hosted Change Initiate run created the canonical change branch and a
plain Git worktree directly, then scaffolded the OpenSpec change and began
writing planning artifacts in the same session. It did not invoke the shared
Paseo workspace provisioning operation, verify a Paseo-managed destination, or
stop for the owner to open that workspace and start a fresh agent.

This affects owners and maintainers because Git alone can report correct
placement while the run bypasses the visible workspace and fresh-session
boundary required by the accepted Change Initiate contract. The supported
initiation path should make that boundary observable and fail before any
scaffold or protected planning write when it has not been satisfied.

## Current understanding and evidence

The incident occurred while initiating
`reconcile-checkpoint-amendment-rules` from the repository's Paseo `default`
workspace:

- the session exposed `PASEO_AGENT_ID` and `PASEO_AGENT_CWD`, identifying the
  active Paseo harness and primary checkout;
- the agent ran `git branch` and `git worktree add` directly for
  `change/reconcile-checkpoint-amendment-rules`;
- Git then reported one registered non-primary worktree on the canonical branch
  at the expected checkpoint;
- public `paseo workspace ls --json` reported only the repository's `default`
  workspace and no workspace titled
  `change/reconcile-checkpoint-amendment-rules`;
- the same session invoked `openspec new change`, moved the selected improvement
  into its proposed archive, and wrote `proposal.md` and `disposition.md`; and
- those partial planning mutations remained uncommitted when the mismatch was
  diagnosed.

The current accepted `change-initiation` requirement and the installed
`osgk-change-initiate` skill already require a different sequence: create only
the canonical branch ref in the primary checkout, use the shared bounded Paseo
operation to create or reuse the exact workspace, return the verified handoff,
stop for the owner to open it and start a fresh agent, and scaffold only from
that destination session after generic Git placement succeeds.

The current generic OpenSpec preflight behaved as designed. Bootstrap preflight
checks bootstrap-safe OpenSpec facts but does not prove Paseo provisioning, and
ordinary preflight accepts the unique canonical Git branch and registered
worktree without depending on Paseo health or inventory. A manually created Git
worktree can therefore satisfy generic placement even though it is not the
required Paseo-managed destination.

This is one directly observed Change Initiate failure. It establishes that the
existing prose contract and generic placement check did not prevent this
bypass; it does not establish how often agents skip the sequence or that every
Paseo, provider, or platform behaves the same way.

## Exploration, ideas, and options

1. **Add another prose reminder to Change Initiate.** The existing skill and
   accepted requirement already state the correct order and stop. Repetition
   would not address the observed failure mode.
2. **Make generic Git placement depend on Paseo again.** This would conflict
   with the accepted architecture that deliberately separates Git mutation
   placement from optional harness provisioning and retired the broader Paseo
   admission system.
3. **Make the supported Change Initiate transition executable and observable.**
   Reuse the existing provisioning implementation, but give initiation one
   bounded path that binds canonical branch creation, exact Paseo provisioning,
   verified handoff, and the mandatory pre-scaffold stop. Focused evidence
   should prove that this path rejects a manually created worktree as completed
   initiation provisioning and does not authorize scaffolding in the producing
   session.

The third option is the smallest credible direction. Planning must decide the
exact enforcement surface after comparing the existing provisioning helper,
Change Initiate consumer, bootstrap boundary, and accepted specifications. The
result should keep generic placement independent of Paseo after the destination
session begins.

## Recommendation and likely value

Adopt this packet through a bounded standalone change. Establish one
Change Initiate-specific executable transition that uses the existing shared
Paseo provisioning operation and returns a terminal handoff before scaffolding.
Make the transition expose enough structured outcome for focused tests and
later diagnosis to distinguish:

- branch creation without workspace provisioning;
- verified automatic or eligible manual provisioning;
- the required owner-started fresh destination session; and
- destination placement that may proceed to the scaffold.

The supported correction path should fail closed when a Paseo-hosted initiation
substitutes a plain Git worktree, while preserving the accepted generic Git
placement model for ordinary change-relative work. This would reduce the chance
that a procedurally plausible run silently bypasses the owner-visible workspace
and session boundary.

## Related proposals and roadmap fit

The completed `make-governed-paseo-workspaces-predictable` change established
the current architecture: generic Git placement plus bounded Paseo provisioning
for initiation. This proposal reports a later enforcement failure against that
accepted result rather than reopening its broader architecture.

The archived `prevent-paseo-change-mutation-in-the-local-checkout` work used a
broader admission and probe design that the later architecture intentionally
retired. Its evidence explains why prose-only sequencing had been considered
insufficient, but its retired global gate is not the recommended fix here.

No active improvement or open draft pull request duplicates this failure. The
active `deterministic-governance-action-packets` roadmap is focused on the Plan
Review CLI experiment and is not a credible owner for this independent
Change Initiate correctness defect. Later adoption should therefore use a
standalone Change Initiate unless Roadmap Develop selects a new relationship.

## Boundaries and limitations

- Keep the proposal advisory; it grants no roadmap, change, implementation,
  acceptance, publication, cleanup, or external authority.
- Do not alter or clean up the partial
  `reconcile-checkpoint-amendment-rules` worktree as part of capture.
- Do not restore daemon, provider, model, version, or agent-health admission.
- Do not make ordinary post-handoff Git placement depend on Paseo availability.
- Do not add a registry, controller, persistent admission record, new lifecycle
  stage, or generalized workflow runtime.
- Reuse the existing provisioning helper and accepted workspace architecture
  unless planning evidence proves a narrowly scoped change is necessary.
- Do not claim universal agent compliance. Focus proof on the supported
  initiation path and preserve direct-command bypass as an explicit limitation
  unless a proportionate existing boundary can reject it.
- Inline evidence is sufficient for this packet; no `evidence.md` or
  `support-brief.md` is needed.
