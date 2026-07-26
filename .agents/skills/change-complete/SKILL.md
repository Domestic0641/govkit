---
name: change-complete
description: Guard, synchronize, archive, and apply only the authorized roadmap effects for one reviewed and explicitly accepted OpenSpec change.
---

# Complete a change

Use this skill only after one change has completed execution, passed a fresh
independent review, resolved blocking findings, and received explicit
post-review human acceptance. Completion performs no implementation,
remediation, planning revision, or inferred acceptance.

The installed `openspec-sync-specs` and `openspec-archive-change` skills own
delta synchronization and change archive mechanics. This skill adds strict
zero-mutation guards, capability-migration proof, acceptance, roadmap effects,
recoverable ordering, final validation, checkpoint, and handoff.

## Check every guard before mutation

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [roadmap](../../../.openspec-kit/standards/roadmaps.md),
   [testing/evidence](../../../.openspec-kit/standards/testing-and-evidence.md),
   [documentation map](../../../.openspec-kit/standards/documentation-map.md),
   [architecture](../../../.openspec-kit/standards/architecture-and-design.md),
   and [operations](../../../.openspec-kit/standards/operations-and-handoffs.md)
   standards.
2. Name exactly one active change. Run
   `openspec status --change <name> --json`,
   `openspec instructions apply --change <name> --json`, and strict OpenSpec
   validation. Read every reported context file.
3. Require:
   - all implementation and proof tasks complete;
   - a fresh passing independent review;
   - every blocking finding resolved and freshly re-reviewed;
   - explicit owner acceptance recorded after that passing review for the
     current result;
   - closed dependencies;
   - a safe Git checkpoint and separable exact completion-owned paths;
   - exact specification-sync and archive authority; and
   - exact roadmap effect and archive paths when roadmap-linked.
4. Compare every delta with the corresponding accepted specification. For a
   capability migration, map every removed requirement and scenario to its
   verified new owner before permitting deletion of an empty superseded
   capability.
5. For a roadmap-linked non-final item, resolve before mutation:
   - the completed item and its exact Done edit;
   - exactly one successor declared by the roadmap as next in sequence or the
     sole direct successor;
   - that every successor dependency is Done and no owner gate, revision
     trigger, or material conflict blocks readiness;
   - when its current status is Proposed, the successor's exact Ready edit and
     canonical `change-initiate <successor-change-name>` next-action command;
     or
   - when the same declared successor is already Ready or Active through a
     separate authorized governed checkpoint, the provenance of that
     transition and a canonical pointer coherent with its current state:
     `change-initiate <successor-change-name>` for Ready or
     `change-execute <successor-change-name>` for Active.
   Treat the transition as mechanical only when those facts are explicit,
   mutually consistent, and change no objective, outcome, sequence,
   dependency, boundary, proof strategy, or acceptance condition.
6. If any guard fails, make no accepted-spec, active-change, archive, roadmap,
   or link mutation. Report the exact unmet condition and route it to
   execution, review, acceptance, Update, roadmap development, or owner
   authority as applicable.
   If no successor or multiple successors are credible, or dependency, gate,
   conflict, sequence, boundary, provenance, pointer, proof, or acceptance
   evidence is missing or contradictory, route the roadmap decision to
   `roadmap-develop`; do not guess.
7. When every guard passes, emit the governance state block with
   `Phase: completion`, exact owner instruction and acceptance,
   roadmap-driven or change-driven mode, selected target, precise sync,
   archive, roadmap, link, validation, and checkpoint paths, and the starting
   commit.

A request to run completion is distinct from acceptance unless it explicitly
confirms the named post-review observations.

## Perform ordered lifecycle work

Use a declared recoverable order:

1. Invoke or follow `openspec-sync-specs` and verify every added, modified,
   removed, renamed, and migrated requirement in accepted specs.
2. After full migration proof, remove an empty obsolete accepted capability
   when the approved delta requires it. Do not leave an empty or contradictory
   apparent source of truth.
3. Invoke or follow `openspec-archive-change`; do not manually fabricate
   OpenSpec archive state. Verify the accepted specs and archived artifacts.
4. For a roadmap-linked non-final item, make one reviewed roadmap edit that
   marks only the completed item Done. When the pre-resolved mechanically
   eligible successor is Proposed, also mark it Ready and update the canonical
   next-action pointer to `change-initiate <successor-change-name>`. When that
   successor is already Ready or Active through the verified separate
   checkpoint, preserve its coherent status and pointer unchanged. Validate
   the roadmap and its affected links, then stop without invoking or altering
   the successor action.
5. For a genuinely final accepted item whose evidence realizes the objective,
   mechanically preserve the roadmap and linked support documents together
   under `roadmaps/archive/` and update project-owned inbound links. Verify
   final-objective acceptance and exact paths first.
6. An owner-driven abandonment or supersession decision belongs to
   `roadmap-develop`; completion makes no strategic inference.
7. Run final strict and focused validation, review every completion-owned
   diff, run `git diff --check`, and use the operations standard for the
   completion-owned local checkpoint.

Do not copy Sync's intelligent merge or Archive's artifact and move mechanics
into this skill. Use their current instructions and reassess composition when
the upstream version changes.

## Preserve partial failure

Validate every possible guard before mutation. If a later step fails after an
earlier successful mutation, preserve the exact partial state. Report each
completed and incomplete mutation, current accepted-spec and archive paths,
roadmap and link state, validation result, and the bounded recovery authority
needed. Do not use destructive rollback or fabricate success.

## Report and stop

Report synchronized capabilities, migration proof, verified archive path,
roadmap effect, objective-archive status, validation and limitations, final
commit SHA, and remaining unrelated dirt. Recommend exactly one next governed
action only when separately authorized work remains.

Use the canonical governance footer. Stop without starting a successor,
invoking documentation management, installation, upgrade, improvement
capture, push, publication, deployment, or release.
