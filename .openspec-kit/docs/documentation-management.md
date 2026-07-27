# Manage documentation

Documentation management keeps the project's lasting instructions accurate,
useful, and easy to find. It works in two ways:

- When a governed change alters behavior, documentation is planned, delivered,
  and reviewed with the rest of that change.
- When no behavior change is needed, the standalone action can improve one
  named documentation area or make important project documents easier to find.

Most projects use the default [documentation
map](../standards/documentation-map.md) without extra configuration.

## What happens during a governed change

Documentation uses the same lifecycle and task ledger as implementation:

1. [change-initiate](../../.agents/skills/change-initiate/SKILL.md) decides
   what future people or agents need to know, which document should own it, and
   how the result will be checked. Each documentation action becomes a delivery
   task.
2. [change-execute](../../.agents/skills/change-execute/SKILL.md) completes
   those tasks alongside implementation, validation, and cleanup. It does not
   wait for a separate documentation pass.
3. [change-review](../../.agents/skills/change-review/SKILL.md) checks the
   delivered documents and their links independently, including whether a new
   reader can understand the instructions.
4. [change-complete](../../.agents/skills/change-complete/SKILL.md) requires
   that review and any planned owner acceptance before completion.

If delivery reveals that the plan itself is wrong,
[change-update](../../.agents/skills/change-update/SKILL.md) corrects the plan
before the changed result is implemented.

The [documentation standard](../standards/documentation.md) defines what is
worth documenting, the plan fields, writing rules, and reader check.

## What the standalone action can accomplish

Use [manage-documentation](../../.agents/skills/manage-documentation/SKILL.md)
when you want to:

- make important guides easier for people or agents to find by creating or
  improving the project's `docs/documentation-map.md`;
- bring one named documentation area and the pages that link to it back in
  line with current project behavior; or
- receive a read-only assessment of either target.

This focused action does not start a change lifecycle or edit implementation,
specifications, active changes, evidence, or roadmaps. If the documentation
problem depends on changing one of those surfaces, it reports the correct
workflow instead.

## When a project needs a local documentation map

Most projects do not need one. Add `docs/documentation-map.md` only when the
project uses different top-level documentation locations, has audience entry
points the default does not cover, has local publication rules, or benefits
from a small set of project-specific navigation links.

## When the requested edit is inside the installed kit

A project using the kit owns its project documentation but not the installed
`.openspec-kit/` and `.agents/skills/` files. Leave those files unchanged and
follow the documentation standard's complete
[project-versus-kit rule](../standards/documentation.md#route-by-owner).
