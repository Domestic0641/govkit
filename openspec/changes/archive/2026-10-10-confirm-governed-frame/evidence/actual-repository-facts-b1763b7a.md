# Facts delivered to the agent — actual repository capture

Source checkpoint: `b1763b7a042e1b1fa30c3b8f507850971d790b08`. This read-only capture uses current collectors and the same fact renderer, without a model or native history append. Branch trees are already-fetched observations, not remote freshness proof. Dirty/untracked local targets are included as observed; this is not a clean-checkout claim. [Full capture](actual-repository-facts-b1763b7a.capture.json) contains omitted rows, title paths/ref commits and coverage; [HTML view](actual-repository-facts-b1763b7a.html) shows the same facts. Historical fixture captures remain unchanged.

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

Selection: Unarchived identifiers grouped as Changes/Bugs/Features/Roadmaps; own branch only when absent from default. Titles, archive conflicts and successful coverage details are audit-only.

Characters: 2310; UTF-8 bytes: 2311. Counts: {"collected":181,"delivered":37,"archiveOnlyOmitted":144,"conflicts":24}.

### Governed target candidates (`target.catalog`)

#### Changes

- collect-agent-session-telemetry [change/collect-agent-session-telemetry]
- confirm-governed-frame [change/confirm-governed-frame]
- ha-change-initiate-session-canary [change/ha-change-initiate-session-canary]
- make-paseo-placement-advisory-and-manual [change/make-paseo-placement-advisory-and-manual]

#### Bugs

- allow-new-files-in-completed-glob-artifacts
- canonicalize-openspec-preflight-root-identity
- complete-capture-with-draft-pr-approval
- force-compatible-openspec-workflow-generation
- isolate-install-upgrade-from-caller-state
- make-continuation-handoffs-reachable [improvement/make-continuation-handoffs-reachable]
- make-release-preparation-self-contained
- preflight-windows-paseo-worktree-paths
- prepare-releases-from-explicit-isolated-source
- preserve-accepted-findings-across-review-returns
- prevent-automatic-review-checkpoint-type-drift
- prevent-bounded-plan-review-correction-false-stability
- prevent-first-plan-delta-reconciliation-false-passes
- prevent-premature-change-execute-returns
- prevent-release-attestation-race-false-failure
- prevent-repeated-contract-closure-false-passes
- prevent-stale-roadmap-actions-from-blocking-resumption
- prevent-thin-consumer-false-passes
- require-affected-contract-closure
- require-owner-approval-for-fresh-context-review
- restore-composed-roadmap-transition-guards
- target-upgrade-pull-requests-to-default-branch
- verify-documentation-owner-consumer-boundaries

#### Features

- add-bounded-semantic-decision-layer [improvement/add-bounded-semantic-decision-layer]
- durable-agent-session-provenance
- establish-cross-agent-observability-and-provenance
- evaluate-luna-change-execution
- optimize-harness-context-compaction
- persistent-delegated-change-execute-sessions
- simplify-cross-kit-instruction-ownership [improvement/simplify-cross-kit-instruction-ownership]
- standardize-agent-session-evidence-and-review
- variant-upgrades

#### Roadmaps

- cli-agent-actions

Coverage: local and fetched branches; no fetch. Archive checks apply when selecting a target.

Source: repository roadmap, improvement, change and Git worktree inventory · freshness: `invocation`

Use: Candidate identities and placement are evidence, not owner meaning or workflow readiness.

## Before and after

8386 → 2310 characters on the same candidate data; 6076 saved (72.5%). Estimated tokens: 2096.5 → 577.5; approximately 1519 saved at characters/4. Not measured model usage or billing. Current actual fact: 2310 characters. Archive checks are unchanged.

## Collected but not delivered

- `repository.identity`
- `worktree.identity`

## Owner inspection

Inspect the actual list, branch-only locations, descriptive titles, conflicts and coverage above. Compare omitted/provenance rows in the capture where needed. This observation does not establish burden reduction, agent decisions or Human Acceptance; a revised paired run needs its own pinned protocol and approval.
