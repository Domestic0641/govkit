## Why

Paseo compares a governed branch with the published default branch, but the current `publish-on-reliance` policy can leave accepted integrations only on local `main`. A later branch then appears to contain earlier changes, while completed remote topic branches and historical local workspaces can accumulate without a clear owner-facing cleanup policy.

This is a standalone correction to the accepted behavior delivered by [`preserve-reviewed-checkpoints-and-trial-isolated-change-work`](../archive/2026-09-09-preserve-reviewed-checkpoints-and-trial-isolated-change-work/proposal.md) and [`repair-governed-git-continuation-and-recovery`](../archive/2026-09-10-repair-governed-git-continuation-and-recovery/proposal.md). Those archives remain unchanged historical evidence. The active deterministic-governance-action-packets roadmap has completed its governed-Git item and expressly leaves broader publication and cleanup topology outside its objective, so this change has no roadmap lifecycle effect.

## What Changes

- **BREAKING** Replace `local-only | publish-on-reliance | pull-request` with the plain-language repository publication policies `manual | balanced | always`; recommend `balanced` for new selections and require existing repositories to migrate explicitly rather than silently changing their remote authority.
- Define `manual` to perform no remote push, pull request, merge, setting change, or remote deletion without exact authority for that action; comparison reliability remains an observed ancestry fact, not a consequence of choosing `manual`.
- Define `balanced` to keep speculative checkpoints local, publish exact governed checkpoints when Paseo or another remote consumer relies on them, and after successful completion publish and verify the integrated repository default branch through its permitted route and delete a verified eligible integrated remote change branch when one exists.
- Define `always` to publish and verify each durable governed checkpoint, then perform the same completion publication and safe remote topic-branch cleanup as `balanced`.
- Separate pull-request collaboration from publication cadence. Discover the effective GitHub rule for the qualified default branch before integration, use a pull request when that rule or an owner decision requires it, and stop rather than assume direct integration is allowed when the rule cannot be resolved reliably.
- Treat GitHub's `delete_branch_on_merge` setting as observable repository automation rather than OSGK authority. Inspect it before a pull-request merge, preserve any needed recovery ref before that boundary, and verify the actual post-merge ref state without issuing a duplicate deletion.
- Treat a remote-aware Paseo view or review as remote reliance. Refuse to describe a later branch as cleanly bounded when its remote comparison base is stale, and make completion publication keep that base current under `balanced` and `always`.
- Keep ordinary safe cleanup of the current change's local worktree and merged branch mandatory after successful integration. Keep historical-container reconciliation as a separately invoked maintenance operation; do not make it part of ordinary completion or authorize bulk cleanup, force deletion, remote mutation, or cleanup based only on age.
- Give Operations one canonical publishing-destination rule and preserve its configured-remote precedence, sole-compatible-remote fallback, same-named remote branch, repository identity, exact refs, predecessor checks, non-force updates, independent remote-tip verification, ambiguity stops, retained recovery state, and immutable relied-upon checkpoints.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Replace publication-policy semantics, define remote-aware comparison-base reliability, completion publication, remote topic-branch cleanup, explicit migration, and bounded legacy-container reconciliation.
- `change-initiation`: Present and record the three new owner-facing publication choices, recommend `balanced`, and refuse implicit migration from an older declaration.
- `change-execution`: Apply `manual`, `balanced`, or `always` to checkpoint publication and remote-aware harness use without rewriting history.
- `change-completion`: Under `balanced` and `always`, publish and verify the integrated default branch through the permitted direct or PR route and reconcile the verified integrated remote change branch; retain safe stops and exact reporting.

## Impact

- Affected policy and guidance: the root `AGENTS.md` policy contract and examples, but not this repository's live policy selection without a later owner decision; Operations and handoffs; harness workspace guidance; the governed Git owner guide; Change Initiate, Execute, Review, and Complete where they consume publication authority.
- Affected accepted specifications: `governed-work`, `change-initiation`, `change-execution`, and `change-completion`.
- Affected proof: focused bounded temporary-Git fixtures for all three policy modes, stale and current Paseo-style comparison bases, completion push verification, remote cleanup, migration refusal, representative historical-maintenance predicates, effective GitHub ruleset and classic-protection discovery, unsupported route-affecting rule stops, unavailable or ambiguous discovery, and automatic head-branch deletion enabled, disabled, prevented, and already completed. The existing repository-shaped Git/OpenSpec test guidance will be reused and updated only if its group purpose or trigger changes.
- External effects during planning and delivery: none. Tests use disposable local remotes. Applying the new policy to this repository, pushing `main`, or deleting current branches and worktrees remains outside this change's implementation authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: Policy names have distinct and safe remote effects

Focused temporary-repository fixtures will show that `manual` performs no unapproved remote mutation, `balanced` keeps speculative work local but publishes a remotely relied-upon checkpoint, and `always` publishes every durable checkpoint. Each allowed update must use an exact non-force ref mapping, verify its expected predecessor and resulting remote tip, and stop on ambiguity or divergence.

### Automated Evidence 2: Completion leaves the remote comparison base and topic inventory coherent

A bounded end-to-end Git fixture will create two sequential governed changes against a disposable remote. Under `balanced` and `always`, completing the first change must publish and verify the integrated default branch, delete only its verified eligible integrated remote topic branch, and make the second branch's remote-base diff contain only its own work without a post-merge evidence successor or second default publication. Under `manual`, a current base must remain truthfully current; an actually stale or unknown base must be reported as unable to establish a bounded comparison unless a separately authorized update succeeds.

### Automated Evidence 3: Migration and historical cleanup fail safely

Focused cases will reject undeclared or legacy policy values as authority for the new completion effects and require explicit migration. A bounded historical-maintenance fixture will exercise representative executable boundaries—clean merged eligibility, dirty-state retention, and stale-record prune dry run—while direct semantic review verifies the remaining documented authority, containment, non-force, and retain-on-uncertainty rules. The fixture is not required to manufacture every prose-described unsafe topology.

### Automated Evidence 4: GitHub repository settings constrain integration and cleanup

Fixture-backed GitHub API responses will prove that OSGK resolves the qualified default branch and returns only a confidently direct-eligible, pull-request-required, incompatible, or unresolved result from repository merge settings, active repository and organization rules, and applicable classic protection. Missing classic-protection evidence, including HTTP 404 on a protected branch, must remain unresolved rather than be inferred absent. Known active rules that require bypass or an unsupported route, including `update` and `merge_queue`, must fail closed without adding support for those routes. Separate cases will prove that `delete_branch_on_merge` is inspected before merge, that a required recovery ref blocks merge until preserved, and that post-merge cleanup records an already absent ref, safely deletes an eligible remaining ref, or retains a protected or unverifiable ref without a duplicate or force deletion.

### Human Acceptance 1: The policy choices and Paseo result are understandable

After independent Change Review, present the owner with the three policy descriptions and the observed outcome of the sequential-change fixture. The owner should be able to select a policy; explain when checkpoint and default-branch publication occurs; explain that a required GitHub pull request changes the integration route without changing cadence; distinguish GitHub automatic head-branch deletion from OSGK's guarded cleanup; and confirm that `balanced` produces a later Paseo view containing only the later change without translating the former policy names or Git internals.

## Confirmed Outcome and Authority

The owner selected a standalone correction to the two named archived governed-Git changes and retained the `manual | balanced | always` model. The consolidated Change Review later removed the previously approved post-merge evidence successor as overbuild, required one canonical destination rule, separated historical maintenance from ordinary completion, and narrowed GitHub policy discovery to the minimum conservative route decision. Effective protection must constrain integration, missing classic-protection evidence remains unresolved, GitHub automatic deletion remains observable rather than OSGK authority, and protected repositories receive no bypassing direct push. Verified merge/default refs and actual topic-ref state carry the successful post-merge result; retained refs and exact reporting carry recovery state. Planning grants no implementation, push, pull request, merge, deletion, cleanup, setting change, acceptance, or completion authority.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the corrected spec-driven proposal, four full-path delta specifications, design, and task ledger complete under the repository-local action context. The prior delivery result remains invalidated: section 8 records the unsupported-rule stop, permission guidance, evidence reconciliation, and test simplification that execution must remediate after the corrected plan passes review.

Archive applicability still covers five `MODIFIED` requirements against their accepted owners: `Governed publication uses a qualified repository policy`, `Governed integration cleans only verified safe local state`, `Change Initiate presents publication choices as owner outcomes`, `Change Execute resumes the bound isolated workspace`, and `Change Complete integrates and cleans the governed lineage safely`. The corrected comparison must verify that every accepted scenario remains present while the added GitHub scenarios qualify direct and PR integration separately. Strict validation alone does not establish that semantic result.

The CLI-tracked ledger contains delivery-only implementation, documentation, fixture, validation, and evidence-preparation units. It does not request or record Human Acceptance, migrate this repository's live declaration, push a live remote, delete current containers, perform review, complete, archive, or alter roadmap state.
