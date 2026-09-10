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

Plan Review's delta applicability check will detect repeated scenario names and compare the repeated blocks before choosing the reviewed occurrence to retain. OpenSpec 1.8 currently treats the four duplicated accepted scenario names as required multiplicity, so the planning delta must temporarily preserve them to pass truthful pre-archive validation. Completion will perform one explicitly reviewed post-synchronization normalization that removes only the repeated blocks, then run strict validation and exact scenario comparison against the intended unique inventory. The plan does not add a general semantic-overlap detector.

The exact post-synchronization normalization retains the first, corrected occurrence of each duplicated scenario and removes only the later duplicate blocks titled `Successive plan corrections remain one commit`, `Published plan checkpoint cannot be amended`, `First-plan boundary is incomplete`, and `Complete-plan boundary fails after initiation`. It preserves every intervening normative paragraph. The resulting requirement must contain exactly these 14 unique scenario titles: `Modified requirement contains duplicate scenario meaning`; the four titles just named; `Preflight fails before reviewer selection`; `Isolated reviewer exposes a missed eligibility defect`; `Simple first complete plan arrives`; `Higher-rigor first complete plan arrives`; `Bounded Update returns`; `Update makes the plan effectively new`; `Plan becomes stable`; `Delta validation and archive applicability disagree`; and `First complete plan arrives`. Final comparison is bound to that inventory, the retained first-occurrence blocks, and all non-scenario requirement text, so delivery prepares and proves the reviewed mechanical removal before Completion applies it.

The cross-change fixture will create two distinct branch tips with independently observable content, compose both in a disposable worktree, verify the combined contents, and verify both canonical refs remain unchanged. Dirty-state cleanup refusal stays a separate case. Prior evidence will be described as limited rather than rewritten as a historical pass.

### Put practical choices before Git notation

Publication-policy selection will describe whether work stays on one machine, is published when another environment needs it, or uses pull-request collaboration. Recovery requests will state what failed, what result will be preserved, what the agent proposes, which checks follow, and the relevant risk. Exact refs and checkpoint identities remain mandatory in durable evidence and subordinate details.

### Make first-plan readiness visible before review dispatch

The shared complete-plan rule in `planning-and-exploration.md` will own one readiness-result contract: the checked schema-reported artifacts and task ledger, canonical section placement, stable evidence labels, delta applicability, coherent delivery-only tasks, result, and failure route. When a plan states the specification result of its proposed delta operations, readiness will compare that result with the actual accepted requirements, their complete scenarios, and the proposed operations before recording readiness. This includes any planned removal of duplicate scenarios. Completion may apply the reviewed operation, but it cannot be the first phase to discover a discrepancy already visible in those planning sources. The rule does not require planning to predict results that depend on implementation or runtime state. Its delivery-ledger check will distinguish execution work that prepares acceptance material from requesting, inferring, or recording Human Acceptance, which belongs to Change Review. Change Initiate will invoke the result immediately before checkpointing. Plan Review will invoke it independently in the presiding context before selecting rigor, resolving an isolated-reviewer configuration, freezing a packet, or dispatching Stage 1. Each consumer will retain only its local trigger, consequence, and link to the shared rule.

When either preflight finds a defect, the current planning owner corrects it under the existing qualified scope and preflight repeats. A defect missed by the presiding context and returned by an isolated reviewer retains its evidence and its limitation that substantive coverage did not begin, but it does not become an owner-facing decision when the correction is already authorized. A first-plan eligibility failure returns to Change Initiate; a defect introduced by a later Change Update returns to that Update route. This correction adds no new lifecycle stage or general task-scoring system.

## Risks / Trade-offs

- **[A merge-message amendment could change an already relied identity]** → Permit it only while the provisional merge is unpublished, dependency-free `HEAD`; reverify its unchanged tree and parents and report only the final identity.
- **[Later checkpoints recreate commit noise]** → Require one checkpoint per coherent later correction or acceptance record, never one per finding, and keep known pending records in the current safe tip.
- **[Incoming-reference discovery becomes an unbounded repository sweep]** → Search only for the exact retiring active-change path and inspect matched owners and executable consumers.
- **[A unique remote name is mistaken for qualified authority]** → Require canonical repository identity, matching fetch/push endpoints, complete head mapping, exact-ref safety, and standing or explicit publication authority.
- **[Duplicate reconciliation expands into an unbounded semantic checker]** → Limit detection to repeated scenario names and direct comparison of those blocks against the reviewed final inventory.
- **[OpenSpec rejects removal of existing duplicate scenarios]** → Preserve current multiplicity in the pre-archive delta, authorize one exact post-synchronization normalization, and verify the final accepted requirement contains every intended scenario exactly once.
- **[The change overclaims user experience]** → Let focused fixtures prove Git behavior and ask the owner only to assess the concrete prompts and consequences produced from those cases.
- **[A recorded preflight result is mistaken for proof of all semantic judgment]** → Exercise the two observed failure cases and keep the claim limited to their correct detection, routing, and redispatch prevention.

## Migration Plan

Delivery updates the shared Operations and complete-plan rules first, then lifecycle consumers, owner guidance, and focused fixtures. Before formal acceptance, Human Acceptance 1 uses the concrete prompts and results produced by those temporary fixtures; it does not create a second end-to-end repository. Accepted specifications synchronize only during Change Complete. Existing commits and archived evidence remain unchanged; the plan records their limitations and uses them as regression inputs.

Rollback is an ordinary revert before later changes rely on the corrected contracts. Once a later governed change relies on the new continuation behavior, any rollback must preserve that change's published and reviewed identities and assess its recovery state.

## Documentation Plan

- **Canonical procedure:** Revise `.openspec-kit/standards/operations-and-handoffs.md` as the single owner of remote resolution, reliance, successor, archive-transition, integration-record, and cleanup mechanics.
- **Shared plan readiness:** Revise `.openspec-kit/standards/planning-and-exploration.md` as the single owner of the complete-plan readiness result and failure route.
- **Lifecycle consumers:** Update only the local trigger and consequence in Change Initiate, Plan Review, Change Review, and Change Complete. Keep shared Git criteria out of consumer skills.
- **Owner guide:** Revise `.openspec-kit/docs/governed-git-lineage.md` so publication and recovery choices begin with practical outcomes and accurately describe the terminal merge record and retained recovery cases.
- **Navigation and other guides:** Inspect affected references during delivery; update only a directly invalidated route or explanation. No new guide or glossary is planned.
