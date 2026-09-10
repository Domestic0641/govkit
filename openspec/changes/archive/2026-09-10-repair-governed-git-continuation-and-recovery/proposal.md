## Why

The first completed change using the new governed-branch contract exposed several connected failures: routine publication and acceptance created avoidable owner decisions, archive-time evidence broke on a path that archival intentionally removed, recovery commits prevented normal cleanup, and integration records appeared after the promised change boundary. The original branch-governance delivery also overstated two proof results and left duplicate accepted Plan Review scenarios. The operating rules and evidence need one coherent correction before more changes rely on them.

This standalone change adopts the owner-actionability packet at [Make completion recovery decisions owner-actionable](../../../improvements/archive/2026-09-10-make-completion-recovery-decisions-owner-actionable/improvement.md). The active deterministic-governance-action-packets roadmap expressly leaves the broader branch, publication, integration, cleanup, recovery, and portability topology outside its objective, so this correction has no roadmap lifecycle effect. The active `governed-change-git-lineage` packet remains related advisory evidence and is not dispositioned by this change.

## What Changes

- Reconcile first publication so one already-qualified repository remote and the same-named governed branch can be used without requiring pre-existing branch tracking or another routine owner decision; real destination ambiguity still stops.
- Separate local checkpoint reliance from remote availability so local review does not cause a push, while cross-machine and other declared remote reliance publishes and verifies the exact required tip.
- Give review corrections, explicit Human Acceptance records, and later corrections normal linked checkpoints without a lifetime one-successor dead end or exceptional owner override.
- Make owner-facing publication and recovery decisions lead with the practical choice, consequence, proposed action, validation, and risk while retaining exact Git identities in technical evidence.
- Make Completion detect dependencies and incoming links to the retiring active-change path, include necessary recovery commits before integration, and preserve integration and cleanup facts inside the documented change boundary.
- Reconcile the four duplicated accepted Plan Review scenarios so preservation leaves one reviewed occurrence of each.
- Correct the cross-change fixture to combine two distinct observable tips and narrow any prior claim not established by its evidence.
- Make first-plan readiness observable before checkpointing and reviewer selection, and return a missed eligibility defect through the existing planning owner without turning it into an owner-facing blocker.
- Preserve non-force history, divergence refusal, exact checkpoint evidence, proportional validation, and owner decisions for material ambiguity. No pull request, remote deletion, mandatory separate worktree, registry, controller, or rewriting of completed history is introduced.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Reconcile checkpoint reliance, first publication, remote availability, successor continuation, integration boundaries, shared first-plan readiness, exact duplicate-scenario normalization, and faithful cross-change proof.
- `change-initiation`: Make initial remote and publication-policy handling operationally resolvable and owner-readable, and apply the shared readiness rule before checkpointing or handoff.
- `plan-review`: Remove the four duplicate checkpoint scenarios, define correction continuation, and apply the shared readiness rule before reviewer selection or dispatch.
- `change-review`: Keep correction and explicit acceptance recording on the governed lineage without premature publication or exceptional successor overrides.
- `change-completion`: Add archive-transition dependency checks, recovery-tip reconciliation, owner-actionable recovery, and an explicit durable home for integration and cleanup results.

## Impact

- Affected procedures: Operations and handoffs; Change Initiate, Plan Review, Change Review, and Change Complete; related owner guidance.
- Affected proof: governed Git lineage fixtures, archive/reference checks, accepted-delta reconciliation tests, bounded first-plan eligibility observations, and bounded real-use acceptance of routine continuation.
- Affected accepted specifications: `governed-work`, `change-initiation`, `plan-review`, `change-review`, and `change-completion`.
- External effects during delivery: none. Publication remains governed by the repository's accepted `publish-on-reliance` policy and exact remote safety checks.

## Evidence and Acceptance Plan

### Automated Evidence 1: Publication and continuation preserve identity without avoidable pushes

Focused Git fixtures will prove first publication with one qualified remote and no upstream, ambiguity refusal, local review without remote publication, exact remote publication when another environment needs the tip, immutable predecessors, and ordinary later acceptance or correction checkpoints without force or override semantics.

### Automated Evidence 2: Archive and completion leave a coherent durable result

Focused repository fixtures will prove detection of an executable dependency and incoming link to the retiring active path, durable post-archive sources, recovery-tip ancestry reconciliation, exact no-fast-forward parents, merge-message finalization with unchanged tree and parents, absence of a later change-specific default-branch commit, and truthful retained recovery when finalization cannot finish.

### Automated Evidence 3: Reconciliation and composition claims match their proof

Static and Git fixtures will prove that the accepted Plan Review requirement contains each still-valid scenario once, two composition branches have distinct observable tips, the composed worktree contains both results, and neither canonical ref moves. Existing strict OpenSpec, distribution, documentation-link, and full regression checks must remain green.

### Automated Evidence 4: First-plan defects stop before reviewer dispatch and recover internally

A bounded workflow observation will use four failures from this planning run: a Documentation Plan in the wrong artifact, one checkbox containing independently provable work, an execution checkbox that requests and records Human Acceptance, and a stated specification result that disagrees with the accepted requirement, its complete scenarios, and the proposed delta operation. It will show Change Initiate recording its complete-plan reconciliation before checkpointing, Plan Review independently recording the same gate before rigor or reviewer selection, each defect stopping before isolated dispatch, and correction returning through the current planning owner before preflight repeats. The result will establish these representative cases only; it will not treat strict OpenSpec validation or a static wording assertion as proof of agent compliance.

### Human Acceptance 1: Routine continuation is understandable and needs no artificial approval

Before this change enters Change Complete, present the owner with the actual publication, correction, acceptance, and recovery prompts produced from the focused temporary Git fixtures. The owner should identify each practical choice and consequence without translating policy tokens or checkpoint letters. Automated fixtures establish the underlying Git transitions; this acceptance checks the owner-facing decisions only and does not require a second end-to-end repository or claim universal agent compliance. Genuine ambiguity or irreversible external effects may still require an owner decision.

## Confirmed Outcome and Authority

The owner agreed to every evidence-backed recommendation developed from the two completed branch-governance journeys and directed this complete standalone Change Initiate sequence after merging and archiving PR #42. The plan preserves exact checkpoint identities and material safety stops while making routine continuation operationally resolvable and owner-readable. Planning creates no implementation, acceptance, completion, release, or additional publication authority.
