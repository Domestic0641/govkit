## 1. Remove the direct skill interface

- [ ] 1.1 Delete the canonical `.agents/skills/osgk-toolkit-sync/` skill and verify the namespace-filtered distribution no longer contains or projects it.
- [ ] 1.2 Remove the direct Toolkit Sync skill route from root `AGENTS.md` and `.openspec-kit/templates/agents-block.md` while keeping both managed blocks synchronized.

## 2. Reconcile current contracts and orientation

- [ ] 2.1 Update accepted `toolkit-installation`, `toolkit-upgrade`, and `distribution-boundary` specifications from the direct-skill/stale-inventory contract to the root-command/nine-skill post-removal contract, explicitly including `osgk-improvement-capture`, without changing CLI or engine behavior.
- [ ] 2.2 Inventory current non-archived documentation and configuration for `osgk-toolkit-sync`, direct Toolkit Sync invocation, and nine-skill claims; remove or rewrite every live interface reference while preserving accurate internal-engine terminology.
- [ ] 2.3 Preserve archived changes and predecessor review, acceptance, completion, and archive records unchanged; distinguish immutable baseline `9257f27` from completed predecessor `fd9adbf` in delivery evidence.

## 3. Update focused proof

- [ ] 3.1 Update distribution, documentation, managed-block, compatibility, release, and workflow-inventory fixtures or assertions for nine canonical custom skills and no direct sync skill.
- [ ] 3.2 Add or adjust upgrade coverage proving a recognized prior installation can remove the formerly managed projected skill through the unchanged CLI and internal engine path.
- [ ] 3.3 Verify the root `osgk` coordinator still imports and delegates to `.openspec-kit/bin/toolkit-sync.mjs`, and that no public helper arguments become the documented quickstart.

## 4. Validate and record delivery

- [ ] 4.1 Run focused documentation, link, managed-block, distribution, bootstrap, Toolkit Sync engine, install, upgrade, checkpoint, and failure-ledger tests selected by the affected claims.
- [ ] 4.2 Run the complete source test suite, strict selected-change validation, delta archive-applicability comparison for all three capabilities, live-reference inventory, and `git diff --check`.
- [ ] 4.3 Record exact commands, results, changed paths, predecessor dependency, limitations, and pending Human Acceptance 1 in `evidence.md` before Change Review.
