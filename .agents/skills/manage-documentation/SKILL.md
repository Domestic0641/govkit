---
name: manage-documentation
description: Improve navigation to important project documents, bring one named documentation area and its links back in line with current behavior, or audit either result without starting a lifecycle phase.
---

# Manage project documentation

Use this skill when an owner wants one focused documentation result without
changing project behavior:

- make important project documents easier for people or agents to find by
  creating or improving `docs/documentation-map.md`;
- bring one named documentation area and its direct links back in line with
  current project behavior; or
- audit either result without editing it.

This is prompt-driven work with `Phase: None`; it never starts, resumes, or
imitates an OpenSpec or roadmap lifecycle phase.

## Qualify the target before writing

1. Read root `AGENTS.md`, `.openspec-kit/GOVERNANCE.md`, the
   [documentation standard](../../../.openspec-kit/standards/documentation.md),
   [default map](../../../.openspec-kit/standards/documentation-map.md), and
   [operations standard](../../../.openspec-kit/standards/operations-and-handoffs.md).
2. Inspect the owner request and repository entry points read-only. Select
   exactly one outcome:
   - improve project navigation with `docs/documentation-map.md` because the
     project's actual locations or entry points differ from the default; or
   - update one named documentation area and the pages that link to it.
3. For a broad request such as “clean up all docs,” inspect only far enough to
   propose one named documentation area and the result to achieve before
   writing. Do not turn the target into a repository inventory.
4. Resolve the exact owning documents, affected entry points and inbound
   links, validation paths, evidence dependencies, and checkpoint paths. Apply
   the operations standard's overlap check.
5. In a project using the kit, leave installed `.openspec-kit/` and
   `.agents/skills/` files unchanged. Follow the documentation standard's
   [project-versus-kit rule](../../../.openspec-kit/standards/documentation.md#route-by-owner).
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
- the qualified project-owned paths and direct links; and
- the starting branch and commit.

## Read only what the target needs

Begin with the documentation standard, default map, project map when one
exists, the explicitly named target, and its direct links. Expand search
only when ownership is unclear, a move has unknown inbound links, or focused
evidence identifies a wider contradiction. Use tutorial, how-to, reference,
and explanation distinctions only to diagnose mixed content, not to impose a
folder taxonomy.

## Perform the authorized action

To improve project navigation:

- confirm that actual locations, audience entry points, or publication rules
  differ from the default, or that a small set of links materially improves
  navigation;
- record only those local differences and significant entry points;
- link it from the entry points used by its audience; and
- keep it a local map, not a copy of the default or a file catalog.

To update one named documentation area:

- identify the one document that owns each affected concept;
- update only the qualified project documentation and direct links;
- remove stale or contradictory guidance and material duplication;
- preserve concise orientation and progressive disclosure; and
- record any deferred correction with its reason, risk, and owning follow-up
  workflow.

Apply the shared documentation writing and ownership rules. Do not use this
action to change implementation or governance artifacts merely because
documentation exposes a problem.

## Validate, checkpoint, and stop

Re-read every changed path. Apply the documentation standard's
[new-reader check](../../../.openspec-kit/standards/documentation.md#check-the-writing-as-a-new-reader).
Check affected repository-local links, one-document ownership, placement, and
duplication. Run project-specific focused documentation checks when they
exist, then `git diff --check`.

Use the operations standard to stage and commit only the exact reviewed
project-owned paths. Report the result, evidence, limitations, commit SHA, and
remaining unrelated dirt. Stop with `Phase: None`; do not enter planning,
execution, review, completion, roadmap development, installation, upgrade,
push, publication, or deployment.
