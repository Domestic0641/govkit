# Bootstrap instructions

The controlling product background and active strategy are:

- `roadmaps/openspec-governance-kit-v1-brief.md`
- `roadmaps/openspec-governance-kit-v1-roadmap.md`

Until `establish-governance-core` is completed and archived:

- use upstream OpenSpec for planning, implementation, verification, and archive;
- build only one bounded bootstrap change;
- treat the two old repositories as read-only evidence, not source templates;
- do not copy their controller, manifest, inventory, lock, compatibility,
  migration, fixture, or prose-validation systems;
- continue through the current approved action until complete or a legitimate
  blocker;
- do not push, publish, deploy, reset, clean, checkout, stash, or rewrite
  history without explicit approval;
- persist all decision-relevant context in repository artifacts before ending a
  session;
- make local scoped commits only when explicitly requested during bootstrap.

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each coherent piece of work, explicitly select prompt-driven,
change-driven, or roadmap-driven mode. Before nontrivial state-changing work,
state the mode, action, target, authority, and allowed changes.

Follow `.openspec-kit/GOVERNANCE.md` and invoke the selected repository skill
when one exists. Governed skills name the shared standards they require. For
prompt-driven state-changing work without a skill, read only standards relevant
to the affected surface. Do not switch modes, expand scope, or begin a later
governed action without the required owner authority.
<!-- END OPENSPEC GOVERNANCE KIT -->
