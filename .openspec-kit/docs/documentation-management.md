# Manage documentation

The kit treats durable documentation as part of delivery, not as a cleanup
step after implementation. Most work belongs in project-owned documentation
and uses the default [documentation
map](../standards/documentation-map.md) without extra configuration.

> **Installed kit is read-only during project work.** Do not edit
> `.openspec-kit/` or `.agents/skills/` to describe a consumer project's
> behavior. The [documentation standard](../standards/documentation.md#route-by-owner)
> owns the complete source-maintenance and installation or upgrade rule.

## Documentation inside a governed change

Use the normal change lifecycle when documentation is part of a behavior,
interface, workflow, or decision change:

- [change-initiate](../../.agents/skills/change-initiate/SKILL.md) creates the
  documentation plan and delivery tasks;
- [change-update](../../.agents/skills/change-update/SKILL.md) reconciles a
  material change to that plan;
- [change-execute](../../.agents/skills/change-execute/SKILL.md) implements the
  approved actions and records proof;
- [change-review](../../.agents/skills/change-review/SKILL.md) audits the
  delivered result independently; and
- [change-complete](../../.agents/skills/change-complete/SKILL.md) requires the
  current reviewed and accepted result before completion.

The [documentation standard](../standards/documentation.md) owns the shared
plan and quality contract. The lifecycle skills retain only their local
procedure, and [governance](../GOVERNANCE.md) retains approval and correction
authority.

## One standalone documentation action

Use [manage-documentation](../../.agents/skills/manage-documentation/SKILL.md)
for either:

- one project-owned `docs/documentation-map.md` whose real project divergence
  warrants an overlay; or
- one explicitly bounded project-owned documentation sweep.

The action remains prompt-driven with `Phase: None`. It may also perform a
read-only focused audit. It does not edit implementation, accepted
specifications, changes, evidence, roadmaps, or installed kit files, and it
does not route or imitate lifecycle phases.

## Choose the smallest useful context

Start with the shared standard, default map, applicable project overlay,
current documentation plan or explicit standalone target, affected canonical
documents, and their direct consumers. Expand only when ownership is unclear,
a move has unknown inbound links, or focused evidence exposes a wider gap.

Projects normally need no overlay. Add one only for material local audiences,
canonical roots, entry points, publication or synchronization rules,
validation, or loading guidance that the default does not express.
