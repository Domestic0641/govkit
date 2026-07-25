# Bootstrap instructions

The controlling product specification is:
`docs/openspec-governance-kit-rebuild-brief-v4.md`.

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