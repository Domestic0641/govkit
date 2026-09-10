## Context

See [proposal.md](proposal.md) for the observed failures and selected outcome. The accepted branch-governance change established ordinary Git branches, meaningful checkpoint reliance, exact-ref publication, no-fast-forward integration, and conservative cleanup. Its first two real completion journeys exposed contradictions between those rules and older checkpoint, handoff, archive, and evidence procedures.

The evidence has three limits. Switching the primary checkout did not demonstrate interference and the accepted design permits compatible workspace adoption, so this change does not mandate a second worktree. Asking once for a missing repository policy was required, so the correction targets its owner-facing presentation and later reuse. Post-merge facts genuinely become known after merge and cleanup, so the design must give them a durable Git home rather than merely prohibit the observed follow-up commits.

## Goals / Non-Goals

**Goals:**

- Make routine first publication, review, correction, acceptance, archive, integration, and cleanup continue without avoidable owner intervention.
- Preserve every checkpoint that has become a review, publication, evidence, acceptance, handoff, or downstream reliance boundary.
- Make archive and integration transitions validate the state they will actually leave behind.
- Make automated evidence establish the behavior it claims, including distinct cross-change tips and semantic scenario reconciliation.
- Keep practical owner decisions understandable while preserving exact technical recovery evidence.

**Non-Goals:**

- Rewriting completed history or retroactively changing its recorded waivers.
- Requiring a pull request, remote publication, remote deletion, or a separate linked worktree for every environment.
- Adding a branch registry, controller, daemon, lock service, generalized archive simulator, or semantic-scoring system.
- Treating a local review as proof that a checkpoint was never published elsewhere.

## Decisions

### Separate identity reliance from remote availability

A substantive local review makes a commit immutable because a reviewer relied on its identity. It does not make the commit remotely necessary. Publication requires a named remote consumer: another machine or repository, pull-request use, remote-cited evidence, or remote integration. This removes the causal chain in which an unnecessary push made a correction immutable, exhausted the successor rule, and forced an exceptional acceptance-record commit.

First publication will resolve the canonical repository and exactly one compatible remote independently of branch tracking configuration. It will use the same named explicit ref, verify the expected predecessor and resulting tip, and configure tracking only when useful for later resumption. More than one plausible destination, mismatched endpoints, divergence, or missing authority still stops.

The alternative of requiring every new change branch to have an upstream at creation is rejected because local-only work is valid and branch creation must not imply publication.

### Treat successors as correction batches, not a lineage-wide quota

Each relied checkpoint remains immutable. One correction batch produces one linked successor and folds its bounded review records into that tip while safe. A known Human Acceptance record belongs to the same review journey and should be collected before optional publication of the corrected result. If genuine reliance already froze that successor, later explicit acceptance or a newly discovered within-plan defect uses another normally classified linked checkpoint. The framework will not call preservation of the earlier identity an owner override.

This preserves the anti-noise purpose of consolidation without turning “one successor” into a lifetime cap. A commit per finding remains prohibited.

### Preflight the archive transition against outgoing and incoming dependencies

Completion will inventory links and executable dependencies both inside the moving change and elsewhere when they target its exact active directory. Tests expected after archive must use a durable accepted or archived source. Precomputed link rewrites remain exact and bounded; no repository-wide link repair or speculative rewrite is introduced.

The observed active-delta test and stale improvement disposition link become focused regression cases. Archive validation will check the resulting post-archive source paths, not only the pre-archive tree.

### Reconcile recovery ancestry before integration

Completion will compare the live governed branch tip, accepted checkpoint, completion descendant, and every recovery checkpoint created during the current completion journey. Necessary recovery content must be incorporated into the completion descendant before integration. If a recovery branch must remain because its content is intentionally excluded, cleanup reports it as an ongoing recovery container rather than claiming ordinary branch closure.

This avoids the Item 7 result where copied prose preserved meaning but the unmerged recovery commit still prevented normal branch deletion.

### Finalize the merge record without a post-boundary lifecycle commit

Completion checkpoint C will hold every file-based archive, specification, roadmap, link, validation, and pre-integration evidence result. The no-fast-forward merge is provisional until integration validation and local cleanup finish. While it remains unpublished, dependency-free `HEAD`, Completion may amend only its message—keeping its tree and parents fixed—to record the actual integration and cleanup result, then reverify the final merge identity.

This makes the final merge commit the terminal durable Git boundary and avoids a later `complete:` commit directly on the integration branch. If cleanup cannot finish or the provisional merge becomes relied upon before finalization, Completion retains the exact recovery state and does not pretend the boundary is final.

Alternatives were rejected: a post-merge evidence commit recreates default-branch leakage; predicting the merge hash in C is impossible; Git notes add a less visible parallel record; and a second merge solely for evidence creates another artificial boundary.

### Reconcile semantic scenario identity and prove distinct composition

Plan Review's delta applicability check will compare scenario names and meaning, flagging duplicates and overlapping formulations as well as omissions. OpenSpec 1.8 currently treats the four duplicated accepted scenario names as required multiplicity, so the planning delta must temporarily preserve them to pass truthful pre-archive validation. Completion will perform one explicitly reviewed post-synchronization normalization that removes only the repeated blocks, then run strict validation and exact scenario comparison against the intended unique inventory. The plan and review record will identify this migration rather than presenting the delta alone as sufficient.

The cross-change fixture will create two distinct branch tips with independently observable content, compose both in a disposable worktree, verify the combined contents, and verify both canonical refs remain unchanged. Dirty-state cleanup refusal stays a separate case. Prior evidence will be described as limited rather than rewritten as a historical pass.

### Put practical choices before Git notation

Publication-policy selection will describe whether work stays on one machine, is published when another environment needs it, or uses pull-request collaboration. Recovery requests will state what failed, what result will be preserved, what the agent proposes, which checks follow, and the relevant risk. Exact refs and checkpoint identities remain mandatory in durable evidence and subordinate details.

## Risks / Trade-offs

- **[A merge-message amendment could change an already relied identity]** → Permit it only while the provisional merge is unpublished, dependency-free `HEAD`; reverify its unchanged tree and parents and report only the final identity.
- **[Later checkpoints recreate commit noise]** → Require one checkpoint per coherent later correction or acceptance record, never one per finding, and keep known pending records in the current safe tip.
- **[Incoming-reference discovery becomes an unbounded repository sweep]** → Search only for the exact retiring active-change path and inspect matched owners and executable consumers.
- **[A unique remote name is mistaken for qualified authority]** → Require canonical repository identity, matching fetch/push endpoints, complete head mapping, exact-ref safety, and standing or explicit publication authority.
- **[Semantic duplicate detection becomes subjective]** → Use exact duplicate names as deterministic evidence and require Plan Review judgment only for materially overlapping scenario meaning.
- **[OpenSpec rejects removal of existing duplicate scenarios]** → Preserve current multiplicity in the pre-archive delta, authorize one exact post-synchronization normalization, and verify the final accepted requirement contains every intended scenario exactly once.
- **[The change overclaims user experience]** → Use a bounded real governed-change observation for publication, correction, acceptance, archive, integration, and cleanup; preserve environment and harness limitations.

## Migration Plan

Delivery updates the shared Operations and lifecycle skills first, then owner guidance and focused fixtures. Accepted specifications synchronize only during Change Complete. Existing commits and archived evidence remain unchanged; the plan records their limitations and uses them as regression inputs.

Rollback is an ordinary revert before later changes rely on the corrected contracts. Once a later governed change relies on the new continuation behavior, any rollback must preserve that change's published and reviewed identities and assess its recovery state.

## Documentation Plan

- **Canonical procedure:** Revise `.openspec-kit/standards/operations-and-handoffs.md` as the single owner of remote resolution, reliance, successor, archive-transition, integration-record, and cleanup mechanics.
- **Lifecycle consumers:** Update only the local trigger and consequence in Change Initiate, Plan Review, Change Review, and Change Complete. Keep shared Git criteria out of consumer skills.
- **Owner guide:** Revise `.openspec-kit/docs/governed-git-lineage.md` so publication and recovery choices begin with practical outcomes and accurately describe the terminal merge record and retained recovery cases.
- **Navigation and other guides:** Inspect affected references during delivery; update only a directly invalidated route or explanation. No new guide or glossary is planned.
