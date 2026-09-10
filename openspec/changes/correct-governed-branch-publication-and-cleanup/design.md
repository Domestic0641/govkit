## Context

See [proposal.md](proposal.md) for the observed problem and confirmed outcome. The current Operations contract combines publication cadence and collaboration style in `local-only | publish-on-reliance | pull-request`. Its recommended middle policy publishes a topic branch when a remote consumer needs it, but successful completion can leave the integrated default branch unpublished and the remote topic branch retained. Paseo then compares a later branch with a stale published base and displays already integrated local history as part of the later change.

The two predecessor changes established one governed lineage, immutable relied-upon checkpoints, exact non-force publication, no-fast-forward integration, and conservative cleanup. This correction preserves those safeguards. Direct repository evidence establishes the stale-base mechanism: local `main` was ahead of `origin/main`, and Paseo's committed view matched the combined `origin/main..HEAD` range. The inference that completion publication corrects later views will be proved in a disposable two-change fixture during delivery rather than treated as established fact now.

The active deterministic-governance-action-packets roadmap has completed its Git-lineage item and explicitly excludes the broader publication and cleanup topology. This standalone correction therefore changes no roadmap status, sequence, or next-action pointer. The active `governed-change-git-lineage` improvement remains advisory and is neither adopted nor dispositioned.

## Goals / Non-Goals

**Goals:**

- Give owners three memorable choices whose names describe who initiates publication and how often it occurs.
- Make remote-aware branch views truthful under the recommended policy by keeping the published default branch current after completion.
- Close both local and remote temporary lineage when safe and authorized, while preserving exact recovery state otherwise.
- Migrate old declarations explicitly because the new completion push and remote deletion are new external authority.
- Give existing repositories a bounded, inspectable way to reconcile accumulated worktrees and branches.

**Non-Goals:**

- Performing this repository's migration, pushing its current `main`, or deleting any current local or remote branch or worktree during planning or implementation.
- Rewriting either predecessor archive, completed evidence, or relied-upon Git history.
- Adding a branch manager, registry, daemon, lock, hidden state, age-based deletion rule, force operation, automatic conflict resolution, or mandatory pull request.
- Guaranteeing the behavior of every Git user interface; the contract covers a remote-aware consumer when its comparison base can be identified and checked.

## Decisions

### Use `manual | balanced | always` as publication cadence

`Manual` means every remote effect needs exact authority. It replaces the ambiguous impression that `local-only` prohibits an owner-authorized later push. `Balanced` keeps provisional work local, publishes a durable checkpoint only for remote reliance, and closes completion by publishing the integrated default branch and deleting an eligible remote topic branch. `Always` publishes every durable checkpoint and uses the same completion closure.

`Balanced` is recommended because it avoids remote noise during speculative work while ensuring a remote-aware tool sees a current default base after completion. `On-demand` was rejected because it could mean either asking the owner each time or automatically acting when reliance appears. `Default` was rejected because Git already uses “default branch,” making the policy name hard to distinguish from its completion target.

### Keep pull requests independent from publication cadence

A pull request describes a collaboration and integration route, not when checkpoints become remotely available. Before integrating on GitHub, OSGK resolves the qualified repository and default branch, reads all active rules returned for that branch, and checks classic branch protection when it may apply. A `pull_request` rule, classic required-pull-request protection, or an owner decision selects the PR route alongside any cadence. Repository settings constrain the route but do not supply credentials, publication authority, Human Acceptance, merge authority, or permission to bypass a rule.

The effective-rule check includes organization-level rules returned for the branch. An empty repository-ruleset list alone is not proof that direct integration is allowed. If the APIs are unavailable, contradictory, incomplete for a protected branch, or cannot be tied to the qualified repository and branch, OSGK stops before direct integration and reports the unresolved rule. This is a small read-only GitHub-policy resolver rather than another durable collaboration preference.

When a PR is required, the governed completion descendant is published on its topic branch and integrated through the qualified PR after all OSGK and GitHub gates pass. No direct default-branch push or bypass is attempted. Post-merge facts that cannot be committed before the merge use the durable GitHub PR/merge record and independently verified remote refs. The evidence-only successor remains available only when the effective integration route permits its direct non-force publication; it is not forced through a second change-specific PR.

### Compose with GitHub automatic head-branch deletion

GitHub's `delete_branch_on_merge` repository setting is observable automation, not OSGK cleanup authority. OSGK reads it before authorizing a PR merge because GitHub can remove the topic ref as part of that merge. Any recovery dependency that still needs the ref blocks the merge until another qualified recovery container preserves it.

After merge, OSGK verifies the actual remote ref. An already absent expected ref is recorded as GitHub-deleted only when the merge and ref observations establish that result; OSGK sends no duplicate deletion. If the ref remains, `balanced`, `always`, or separate exact `manual` authority may delete it only after the existing expected-tip, containment, protection, and recovery checks pass. A rule may prevent GitHub's configured deletion, so the checkbox is never treated as proof of outcome. Unknown setting or ref state retains the ref and exact recovery facts.

### Make completion the remote-base synchronization point

Under `balanced` and `always`, Change Complete first finalizes the accepted completion descendant and qualifies the integration route. A permitted direct route creates the exact no-fast-forward merge locally, verifies it, performs eligible local cleanup, and publishes the exact integrated default ref without force. A required-PR route publishes the topic checkpoint, uses an authorized merge-commit PR, and verifies the host-created merge and remote default tip before eligible local cleanup. Only after the integrated result is durable may OSGK delete a remaining same-named remote governed branch whose expected tip is contained in that result and not required for recovery.

On a route that permits direct default-branch publication, those remote results become known after the merge is immutable. Completion therefore creates exactly one successor commit on the default branch whose only tree change is the durable completion evidence recording the verified default push and the remote deletion or retained-ref result. It then publishes and independently verifies that successor as the final default-branch tip. The merge remains the integration boundary; the successor is the terminal governed completion checkpoint. If the first default push succeeds but deletion fails, the successor records the retained ref and exact recovery facts rather than retrying, force-deleting, or rolling back the safe published integration. On a required-PR route, the PR merge is the integration publication; GitHub's durable PR/merge record and independently verified refs record the post-merge outcome, and Completion creates no direct-push successor or second change-specific PR.

Publishing earlier than the final local merge was rejected because it could expose an incomplete integration boundary. Deleting the remote topic branch before verifying the default branch was rejected because it could remove the convenient recovery ref before the integrated result is remotely durable. Leaving post-publication results only in conversation was rejected because Operations requires durable consequential evidence. Tags, Git notes, side branches, and a registry were rejected as less visible parallel state. Treating GitHub's automatic branch deletion as universally sufficient was rejected because it depends on repository policy, merge route, and observable verification.

### Treat remote-aware presentation as reliance on both branch and base

For Paseo-style viewing or review, the relevant identity is not only the topic tip; the published comparison base must also contain the branch's qualified base. Before calling the displayed change bounded, the workflow checks that relationship. `Balanced` or `always` publishes the authorized base or checkpoint required by its policy. `Manual` may publish under separate exact authority. With any policy, a verified current base is reported as current; only an insufficient or unknown relationship that cannot be corrected safely is reported as unable to establish a bounded comparison.

The design does not add a Paseo-specific registry or API. It uses the same remote ref and ancestry facts already required by Operations, with harness guidance explaining when the check applies.

### Require explicit migration from every legacy value

The legacy values remain recognizable only as migration inputs. They map conceptually—`local-only` toward `manual`, `publish-on-reliance` toward `balanced`, and `pull-request` toward a separate collaboration choice—but the workflow will not apply those mappings automatically. `Balanced` and `always` authorize a completion push and remote deletion that the old middle policy did not necessarily authorize; an explicit owner selection is therefore required.

New installations and repositories without a declaration receive the three choices and a `balanced` recommendation. The implementation updates this source repository's sample and installation guidance, but it does not change this repository's live declaration as an incidental implementation action; applying the policy here is a separate owner-authorized migration.

### Use existing Git safety primitives for historical cleanup

The legacy procedure inventories exact worktree paths, branches, tips, occupancy, dirt, merge reachability, remote refs, and recovery dependencies. Local removal is eligible only for a contained clean worktree followed by ordinary deletion of a branch merged into the selected local target. Remote removal additionally needs exact or standing authority and proof that the expected remote tip is contained in the published default branch. Missing-directory administrative records use `git worktree prune --dry-run` before any authorized prune.

This is a documented operational procedure, not an implementation-time cleanup of the current inventory and not a persistent branch inventory. Bulk deletion, force deletion, and age as a sufficiency criterion are rejected because they cannot distinguish completed containers from unmerged or recovery state.

### Prove the remote-base result with one bounded two-change fixture

The cheapest faithful proof is a disposable local bare remote plus two sequential governed branch histories. A direct prose check cannot establish Git reachability or the displayed diff range. The fixture will observe the first integration, remote default publication, remote topic deletion, and the second branch's comparison range. It will exercise `manual`, `balanced`, and `always` only across the distinct state transitions needed for their claims and reuse shared setup rather than create a new generalized harness.

This repository-shaped apparatus protects publication, ancestry, and cleanup behavior that depends on repository topology. Its lifetime is one test run; it uses no live credentials or network remote and leaves no persistent repository. It belongs with the existing Git/OpenSpec integration family unless implementation reveals an existing narrower fixture owner. Update [docs/testing.md](../../../docs/testing.md) only if the selected family's purpose, setup, trigger, or reconsideration condition materially changes. Narrow or retire new cases if a smaller accepted upstream contract later proves the same transitions.

### Prove GitHub policy discovery with bounded API fixtures

A small read-only resolver will consume fixture responses shaped like GitHub's repository metadata, active rules-for-branch endpoint, and classic branch-protection endpoint. Repository metadata supplies the default branch, enabled merge strategies, and `delete_branch_on_merge`; effective rules supply required-PR and allowed-merge-method constraints. Tests will cover repository and organization rules, classic protection, unprotected branches, disabled or disallowed merge commits, insufficient access, inconsistent repository/default-branch identity, and automatic deletion. Workflow fixtures will then assert the chosen route and post-merge cleanup action. Live GitHub mutation is unnecessary and would make the proof less deterministic.

## Risks / Trade-offs

- **[A policy name is mistaken for unlimited remote authority]** → Specify the exact routine effects for each mode and retain repository, ref, predecessor, divergence, and verification gates for every operation.
- **[Default-branch publication succeeds but topic deletion fails]** → Preserve the published integration, retain and report the topic ref in the one completion-record successor, publish that result, and permit later exact cleanup without rolling back a safe push.
- **[The completion-record successor looks like ordinary post-merge leakage]** → Permit exactly one successor only for actual remote completion results, constrain its tree to the completion evidence record, publish it as the final default tip, and prove the next branch's remote-base range excludes it.
- **[A pull-request repository cannot use the local no-fast-forward completion order]** → Compose the separately qualified repository merge contract and stop on incompatibility; the publication cadence does not bypass repository rules.
- **[Historical cleanup removes recovery state]** → Require per-container cleanliness, occupancy, reachability, expected-tip, and recovery checks; retain anything uncertain and prohibit force or age-only decisions.
- **[The fixture overclaims Paseo internals]** → Prove the Git comparison-base contract and record the original Paseo observation separately; do not claim control over undisclosed UI behavior.
- **[The nomenclature migration breaks installed repositories]** → Fail closed on legacy values, provide an explicit migration explanation, and update installation and upgrade guidance in the same delivery.
- **[Another active change edits shared lifecycle skills or tests]** → Reinspect exact overlap at execution and review, sequence inseparable edits, and rerun only evidence whose basis changed.

## Migration Plan

1. Update the canonical Operations policy and accepted delta owners, then update only thin lifecycle and harness consumers.
2. Update installation, upgrade, owner-facing governed-Git guidance, and this repository's project-owned policy example so the accepted values and explicit migration requirement agree. Do not silently change a live installed repository's selection.
3. Add focused disposable-remote cases for cadence, current and stale base detection under `manual`, separately authorized manual publication, completion publication, eligible remote deletion, the one completion-record successor, final default-tip verification, migration refusal, and retained unsafe cleanup state.
4. Run narrow affected tests, strict OpenSpec validation, distribution and documentation link checks, then the broader affected integration tier only for named shared risks.
5. During formal Human Acceptance, show the policy descriptions and actual sequential-fixture result. Acceptance decides usability; automation proves Git transitions.

Rollback before later repositories migrate is an ordinary revert. After a repository selects a new policy or relies on a completion publication, rollback must preserve published checkpoints and remote refs and must not silently restore a legacy value as authority.

## Documentation Plan

- **Canonical policy and command safeguards:** Revise `.openspec-kit/standards/operations-and-handoffs.md`.
- **Lifecycle consumers:** Revise Change Initiate, Change Execute, Change Review where remote reliance is assessed, and Change Complete with only their local triggers and consequences.
- **Harness behavior:** Revise `.openspec-kit/standards/harness-workspaces.md` for the remote comparison-base check without duplicating publication mechanics.
- **Owner journey:** Revise `.openspec-kit/docs/governed-git-lineage.md` to explain `manual`, `balanced`, and `always`, independent pull-request use, completion effects, stale Paseo views, migration, and historical cleanup.
- **GitHub settings:** Add a focused owner section naming the default-branch PR rule, allowed merge-method compatibility, and optional automatic head-branch deletion setting, including the exact OSGK discovery and fallback behavior.
- **Installation and upgrade:** Inspect `.openspec-kit/README.md`, installer/updater templates, generated payload mirrors, root source-repository guidance, and accepted upgrade contracts; update every directly affected source through the repository's distribution boundary.
- **Testing guidance:** Reuse `docs/testing.md` and `scripts/test-inventory.mjs`; change the guide only if delivery changes a test family's durable rationale or trigger, and keep executable membership in the inventory.
- **Historical records:** Leave both predecessor archive directories unchanged and cite them as evidence only.
