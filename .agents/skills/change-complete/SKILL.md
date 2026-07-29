---
name: change-complete
description: Guard, synchronize, archive, and apply only the authorized roadmap effects for one reviewed and explicitly accepted OpenSpec change.
---

# Complete a change

Use this skill only after one change has completed execution. By default it
also requires fresh independent review, resolved blocking findings, and
explicit post-review human acceptance. An exact owner override may give a
named repository-required prerequisite an honest `waived` result under
governance. Every full `Automated Evidence <number>` and `Human Acceptance
<number>` label in the proposal must have a terminal result in `evidence.md`.
Completion performs no implementation, remediation, planning revision, or
inferred acceptance.

The installed `openspec-sync-specs` and `openspec-archive-change` skills own
delta synchronization and change archive mechanics. This skill adds strict
zero-mutation guards, capability-migration proof, acceptance, roadmap effects,
archive-link preservation, recoverable ordering, final validation, checkpoint,
and handoff.

## Check every guard before mutation

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [roadmap](../../../.openspec-kit/standards/roadmaps.md),
   [testing/evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
   [documentation](../../../.openspec-kit/standards/documentation.md),
   [documentation map](../../../.openspec-kit/standards/documentation-map.md),
   [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
   and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
   standards.
2. Name exactly one active change. Run
   `openspec status --change <name> --json`,
   `openspec instructions apply --change <name> --json`, and strict OpenSpec
   validation. Read every reported context file.
3. Require the following general completion prerequisites unless governance
   supplies an exact override; the documentation-specific checks do not
   replace them:
   - all implementation and proof tasks complete;
   - every full `Automated Evidence` and `Human Acceptance` label from the
     proposal has an actual terminal result in `evidence.md`; `not applicable`
     includes a reason and `waived` includes the exact owner instruction and
     known limitation;
   - a fresh passing independent review;
   - every blocking `Feedback Item` or `Review Finding` resolved and freshly
     re-reviewed;
   - explicit owner acceptance recorded after that passing review for the
     current result;
   - the passing review includes the approved documentation plan and delivered
     documentation result;
   - every documentation-related human-acceptance ID from the proposal has an
     honest final result recorded after that passing review for the current
     result: `passed`, `delegated`, `not applicable`, or `waived`;
     `delegated` names the accepted source and its result, `not applicable`
     states why, and `waived` records the exact owner instruction and known
     limitation; review evidence for a documentation-plan entry does not
     create a separate acceptance obligation;
   - closed dependencies;
   - a safe Git checkpoint and separable exact completion-owned paths;
   - exact specification-sync and archive authority; and
   - exact roadmap effect and archive paths when roadmap-linked.
4. Compare every delta with the corresponding accepted specification. For a
   capability migration, map every removed requirement and scenario to its
   verified new owner before permitting deletion of an empty superseded
   capability.
5. For a roadmap-linked non-final item, apply the [roadmap
   standard](../../../.openspec-kit/standards/roadmaps.md#when-a-roadmap-item-may-start-and-what-happens-to-the-next-item).
   Decide whether the one declared next item should become Ready or should
   remain in its already approved Ready or Active state.
6. Handle each missing prerequisite before changing repository state:
   - If the owner's exact instruction overrides it, state what will be skipped
     and any known risk before acting. Record it as `waived`, never `passed`,
     and continue without asking the owner to confirm the same override again.
   - If no exact override applies, make no specification, active-change,
     archive, roadmap, or link change. Name what is missing and route it to
     execution, review, acceptance, `change-update`, roadmap development, or
     the owner.
   - If an operation is unsafe, unauthorized, outside scope, impossible to
     report truthfully, or fails, stop and report the exact condition. An
     override cannot make a failed operation succeed.
   - Send missing, conflicting, or strategic roadmap facts to
     `roadmap-develop`; do not guess.
7. When every guard passes, emit the governance state block with
   `Phase: completion`, exact owner instruction and acceptance,
   roadmap-driven or change-driven mode, selected target, precise sync,
   archive, roadmap, link, validation, and checkpoint paths, and the starting
   commit.

A request to run completion is distinct from acceptance unless it explicitly
confirms the named post-review observations.

## Preserve repository-local links while archiving

As the completing agent, use this sequence before archive: inventory,
classify, resolve, then mutate only when every affected target is proven.
Before any synchronization, archive, roadmap, or link mutation, inventory
every supported Markdown destination in the selected active change tree. This
includes inline links and images and reference definitions used by links or
images. For each destination, record the source file, literal destination,
classification, resolved pre-archive target when applicable, expected archived
source and target, planned destination text, and any query or fragment suffix.

Classify destinations as follows:

- **Repository-local relative path:** Resolve URL-encoded path segments as a
  repository path. Preserve their encoded meaning, optional angle brackets,
  title, query, fragment, and link or image text when calculating a rewrite.
  Mark the target as internal when it moves with the selected change tree, or
  outbound when it remains elsewhere in the repository.
- **Fragment-only, external, or protocol-relative:** Leave it unchanged. It
  does not need repository-local path rewriting.
- **Root-relative or unsupported syntax:** Do not rewrite it. This includes a
  repository path embedded only in an inline-HTML attribute. If the archive
  could affect its validity and it cannot be proved unchanged, stop before
  mutation and name the source and syntax.

Resolve the archive destination and every source-to-archived-source mapping
before mutation. For an internal target, map both source and target to their
archived locations and retain the destination when it still reaches the mapped
target. For an outbound target, calculate a destination from the archived
source to the unchanged target. Preserve target identity, not a fixed number
of parent-directory segments.

Stop before mutation when a repository-local destination is unresolved,
ambiguous, unauthorized, collides at the archive destination, uses affected
unsupported syntax, or overlaps concurrent work or proof dependencies in a
way the operations standard cannot separate safely. Report the exact source,
destination, and correction or authority needed. Do not guess a target.

## Perform ordered lifecycle work

Use a declared recoverable order:

1. Invoke or follow `openspec-sync-specs` and verify every added, modified,
   removed, renamed, and migrated requirement in accepted specs.
2. After full migration proof, remove an empty obsolete accepted capability
   when the approved delta requires it. Do not leave an empty or contradictory
   apparent source of truth.
3. Invoke or follow `openspec-archive-change`; do not manually fabricate
   OpenSpec archive state. After its move succeeds, apply only the precomputed
   archived link rewrites, then verify the complete inventory from archived
   source locations. Verify the accepted specs and archived artifacts.
4. For a roadmap-linked non-final item, apply the pre-resolved roadmap-standard
   result in one reviewed edit: mark the completed item Done, promote the
   eligible Proposed successor and its pointer or preserve the verified
   Ready/Active successor unchanged. Validate the roadmap and its affected
   links, then stop without invoking or altering the successor action.
5. For a genuinely final accepted item whose evidence realizes the objective,
   mechanically preserve the roadmap and linked support documents together
   under `roadmaps/archive/` and update project-owned inbound links. Verify
   final-objective acceptance and exact paths first.
6. An owner-driven abandonment or supersession decision belongs to
   `roadmap-develop`; completion makes no strategic inference.
7. Do not perform a fallback documentation sweep, edit delivered
   documentation, or revise its plan. Missing or invalid documentation review
   and acceptance evidence must fail the guards and route to review or the
   applicable correction workflow.
8. Run final strict and focused validation, review every completion-owned
   diff, run `git diff --check`, and use the operations standard for the
   completion-owned local checkpoint.

After every successful or failed completion operation, append the actual
specification update, archive, roadmap transition, link-inventory and rewrite
result, validation, and checkpoint result to `evidence.md` at its active or
archived path. Reconcile every proposal label and any linked findings before
claiming completion. `Not applicable` needs a reason;
`waived` needs the exact owner instruction and known limitation.

New completion checkpoints use `complete:` followed by a target-bearing
summary.

Do not copy Sync's intelligent merge or Archive's artifact and move mechanics
into this skill. Use their current instructions and reassess composition when
the upstream version changes.

## Preserve partial failure

Validate every possible guard before mutation. If a later step fails after an
earlier successful mutation, preserve the exact partial state. In particular,
if Archive succeeds before a planned rewrite or inventory check fails, leave
the change at its archived path; record every successful and failed rewrite,
the affected source and intended target, and the bounded recovery needed.
Do not move it back destructively or claim completion. Report each completed
and incomplete mutation, current accepted-spec and archive paths, roadmap and
link state, validation result, and the bounded recovery authority needed. Do
not use destructive rollback or fabricate success.

## Report and stop

Report synchronized capabilities, migration proof, verified archive path,
roadmap effect, objective-archive status, validation and limitations, final
commit SHA, and remaining unrelated dirt. Recommend exactly one next governed
action only when separately authorized work remains.

Use the canonical governance footer. Stop without starting a successor,
invoking documentation management, installation, upgrade, improvement
capture, push, publication, deployment, or release.
