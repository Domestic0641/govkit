---
name: manage-documentation
description: Create or materially revise one project documentation map, perform one bounded project-owned documentation sweep, or audit either target without entering a lifecycle phase.
---

# Manage project documentation

Use this supporting skill only for one project-owned
`docs/documentation-map.md` or one explicitly bounded standalone documentation
sweep. A read-only audit may assess either target. This is prompt-driven work
with `Phase: None`; it never starts, resumes, or imitates an OpenSpec or
roadmap lifecycle phase.

## Qualify the target before writing

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [documentation standard](../../../.openspec-kit/standards/documentation.md),
   [default map](../../../.openspec-kit/standards/documentation-map.md), and
   [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
2. Inspect the owner request and repository entry points read-only. Select
   exactly one target:
   - create or materially revise the project-owned
     `docs/documentation-map.md` because the project materially differs from
     the default; or
   - reconcile one named documentation area and its direct consumers.
3. For a broad request such as “clean up all docs,” inspect only far enough to
   propose one bounded sweep before writing. Do not turn the target into a
   repository inventory.
4. Resolve the exact project-owned canonical documents, affected entry points
   and inbound consumers, validation paths, evidence dependencies, and
   checkpoint paths. Apply the operations standard's overlap check.
5. In a consumer project, unconditionally exclude `.openspec-kit/` and
   `.agents/skills/` from the write set. They are read-only workflow inputs.
   Route a desired reusable-kit correction to governed governance-kit source
   maintenance and, after that result exists, installation or upgrade.
6. Exclude implementation, accepted specifications, active or archived
   changes, evidence, and roadmaps. If the audit finds a defect there, report
   it and name its owning workflow rather than editing it.

If the request is read-only, report the focused audit and stop without a state
declaration, file mutation, or checkpoint. If writes are authorized and the
target is safe and exact, emit the canonical state block with:

- `Phase: None`;
- the exact owner instruction as approval evidence;
- `Mode: prompt-driven`;
- no selected change or roadmap;
- the qualified project-owned paths and direct consumers; and
- the starting branch and commit.

## Load only the needed context

Begin with the documentation standard, default map, project overlay when one
exists, the explicitly named target, and its direct consumers. Expand search
only when ownership is unclear, a move has unknown inbound links, or focused
evidence identifies a wider contradiction. Use tutorial, how-to, reference,
and explanation distinctions only to diagnose mixed content, not to impose a
folder taxonomy.

## Perform the authorized action

For a project map:

- confirm material local divergence warrants it;
- record actual audiences, canonical roots, significant entry points, local
  publishing or synchronization rules, focused validation, and useful loading
  guidance;
- link it from the entry points used by its audience; and
- keep it an overlay, not a copy of the default or a file catalog.

For a bounded sweep:

- identify the one canonical owner for each affected concept;
- update only the qualified project-owned documentation and direct consumers;
- remove stale or contradictory guidance and material duplication;
- preserve concise orientation and progressive disclosure; and
- record any deferred correction with its reason, risk, and owning follow-up
  workflow.

Apply the shared documentation quality contract. Do not use this action to
change implementation or governance artifacts merely because documentation
exposes a problem.

## Validate, checkpoint, and stop

Re-read every changed path. Check affected repository-local links, direct
consumers, canonical ownership, placement, clarity, concision, coherence, and
duplication. Run project-specific focused documentation checks when they
exist, then `git diff --check`.

Use the operations standard to stage and commit only the exact reviewed
project-owned paths. Report the result, evidence, limitations, commit SHA, and
remaining unrelated dirt. Stop with `Phase: None`; do not enter planning,
execution, review, completion, roadmap development, installation, upgrade,
push, publication, or deployment.
