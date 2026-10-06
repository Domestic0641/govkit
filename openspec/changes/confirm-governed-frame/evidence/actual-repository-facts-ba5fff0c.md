# Facts delivered to the agent — actual repository capture

Source checkpoint: `ba5fff0c8df5d88585c2a580198fcb785ac83875`. This read-only capture uses current collectors and the same fact renderer, without a model or native history append. Branch trees are already-fetched observations, not remote freshness proof. Dirty/untracked local targets are included as observed; this is not a clean-checkout claim. [Full capture](actual-repository-facts-ba5fff0c.capture.json) contains omitted rows, title paths/ref commits and coverage; [HTML view](actual-repository-facts-ba5fff0c.html) shows the same facts. Historical fixture captures remain unchanged.

## git.branch

Purpose: Branch identity does not activate a phase.

Source: git branch --show-current

Selection: Declared action fact; complete fact-owned rendering.

Characters: 195; UTF-8 bytes: 196.

### Git branch (`git.branch`)

Branch:

```
change/confirm-governed-frame
```

Source: git branch --show-current · freshness: `every-confirmation`

Use: Branch identity does not activate a phase.

## target.catalog

Purpose: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

Source: repository roadmap, improvement, change and Git worktree inventory

Selection: Unarchived candidates and active/archive conflicts, grouped by kind; archive-only rows and successful coverage details retained only in structured evidence.

Characters: 8386; UTF-8 bytes: 8519. Counts: {"collected":181,"delivered":47,"archiveOnlyOmitted":134,"conflicts":24}.

### Governed target candidates (`target.catalog`)

#### Changes

- collect-agent-session-telemetry (branches: change/collect-agent-session-telemetry, origin/change/collect-agent-session-telemetry)
- confirm-governed-frame — Current plan — owner-manageable commands and actions
- ha-change-initiate-session-canary (branches: change/ha-change-initiate-session-canary)
- make-external-advisory-workflow-native-and-validation-ready (branches: origin/change/make-external-advisory-workflow-native-and-validation-ready) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- make-paseo-placement-advisory-and-manual (branches: change/make-paseo-placement-advisory-and-manual)
- prevent-change-initiate-paseo-provisioning-bypass (branches: change/ha-change-initiate-session-canary) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- set-paseo-workspace-comparison-base (branches: change/set-paseo-workspace-comparison-base) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check

#### Improvements

- add-bounded-semantic-decision-layer — Add a bounded semantic decision layer for agent safety and low-cost repository judgment (branches: improvement/add-bounded-semantic-decision-layer; +3 locations in structured evidence)
- allow-new-files-in-completed-glob-artifacts — Allow qualified additions to completed glob artifacts — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- canonicalize-openspec-preflight-root-identity — Canonicalize OpenSpec preflight root identity
- complete-capture-with-draft-pr-approval — Complete improvement capture with draft-PR approval — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- durable-agent-session-provenance — Associate governed Git checkpoints with durable agent sessions
- enforce-change-origins-and-preserve-workspaces-on-cleanup — Enforce change origins and preserve workspaces on cleanup (branches: change/make-external-advisory-packets-artifact-ready, improvement/prevent-paseo-initiation-postcondition-false-failure; +3 locations in structured evidence) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- establish-cross-agent-observability-and-provenance — Establish cross-agent observability and provenance (branches: change/collect-agent-session-telemetry, improvement/add-bounded-semantic-decision-layer; +7 locations in structured evidence)
- evaluate-luna-change-execution — Evaluate Luna for bounded change execution — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- force-compatible-openspec-workflow-generation — Force compatible OpenSpec workflow generation — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- isolate-install-upgrade-from-caller-state — Make installs and upgrades use the right source and settings (branches: improvement/consolidate-reviewed-portfolio)
- make-continuation-handoffs-reachable — Make continuation handoffs reachable — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- make-release-preparation-self-contained — Make release preparation self-contained — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- optimize-harness-context-compaction — Optimize harness context compaction to reduce agentic usage
- persistent-delegated-change-execute-sessions — Support persistent delegated Change Execute sessions
- preflight-windows-paseo-worktree-paths — Preflight Windows Paseo worktree paths
- prepare-releases-from-explicit-isolated-source — Prepare releases from the right source without disturbing current work (branches: improvement/consolidate-reviewed-portfolio)
- preserve-accepted-findings-across-review-returns — Preserve accepted findings across review returns (branches: improvement/preserve-accepted-findings-across-review-returns; +9 locations in structured evidence)
- prevent-automatic-review-checkpoint-type-drift — Prevent automatic-review checkpoint type drift — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-bounded-plan-review-correction-false-stability — Prevent bounded Plan Review correction false stability — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-change-initiate-paseo-provisioning-bypass — Prevent Change Initiate from bypassing Paseo provisioning (branches: improvement/prevent-change-initiate-paseo-provisioning-bypass) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-first-plan-delta-reconciliation-false-passes — Prevent first-plan delta-reconciliation false passes — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-paseo-initiation-postcondition-false-failure — Prevent false failure after Paseo initiation workspace creation (branches: improvement/prevent-paseo-initiation-postcondition-false-failure; +4 locations in structured evidence) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-premature-change-execute-returns — Prevent premature Change Execute returns (branches: improvement/simplify-cross-kit-instruction-ownership, origin/improvement/simplify-cross-kit-instruction-ownership; +1 locations in structured evidence)
- prevent-release-attestation-race-false-failure — Prevent delayed release attestations from causing false failures
- prevent-repeated-contract-closure-false-passes — Prevent repeated contract-closure false passes — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prevent-stale-roadmap-actions-from-blocking-resumption — Stop stale roadmap commands from blocking ready work (branches: improvement/consolidate-reviewed-portfolio)
- prevent-thin-consumer-false-passes — Prevent false passes for thin documentation consumers — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- prioritize-paseo-placement-before-openspec-context-diagnostics — Prioritize Paseo placement before OpenSpec context diagnostics (branches: change/make-external-advisory-packets-artifact-ready) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- reconcile-checkpoint-amendment-rules — Reconcile checkpoint amendment and successor rules (branches: change/ha-change-initiate-session-canary, change/make-external-advisory-packets-artifact-ready; +13 locations in structured evidence) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- reconcile-terminal-osgk-upgrade-worktrees — Reconcile terminal OSGK upgrade worktrees (branches: improvement/reconcile-terminal-osgk-upgrade-worktrees; +2 locations in structured evidence) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- require-affected-contract-closure — Check the whole fix before calling it done (branches: improvement/consolidate-reviewed-portfolio)
- require-owner-approval-for-fresh-context-review — Require owner approval for fresh-context review
- restore-composed-roadmap-transition-guards — Restore composed roadmap transition guards — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- simplify-cross-kit-instruction-ownership — Simplify cross-kit instruction ownership
- standardize-agent-session-evidence-and-review — Standardize agent-session evidence and independent review (branches: change/collect-agent-session-telemetry, improvement/add-bounded-semantic-decision-layer; +7 locations in structured evidence)
- target-upgrade-pull-requests-to-default-branch — Target upgrade pull requests to the default branch — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- variant-upgrades — Messy and variant upgrades — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check
- verify-documentation-owner-consumer-boundaries — Check that workflow instructions follow their documentation plan (branches: improvement/consolidate-reviewed-portfolio)

#### Roadmaps

- cli-agent-actions — Develop small CLI-mediated agent actions
- deterministic-governance-action-packets — Prepare OSGK for the CLI experiment (branches: change/converge-governed-review-corrections, change/ha-change-initiate-session-canary; +20 locations in structured evidence) — ACTIVE/ARCHIVE CONFLICT: resolve by named-target check

Coverage: complete for inspected sources. Current canonical markers and local/already-fetched remote-tracking branch trees were inspected without fetching. Archive-only rows are omitted from ordinary display; conflicts require narrow named-target checks. Unknown remote-only objects are not inspected.

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Collected but not delivered

- `repository.identity`
- `worktree.identity`

## Owner inspection

Inspect the actual list, branch-only locations, descriptive titles, conflicts and coverage above. Compare omitted/provenance rows in the capture where needed. This observation does not establish burden reduction, agent decisions or Human Acceptance; a revised paired run needs its own pinned protocol and approval.
