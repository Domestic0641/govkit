## 1. Establish canonical root guides

- [x] 1.1 Move the complete Getting Started content to `docs/getting-started.md`, repair its relative links, and preserve every setup command, prerequisite, approval boundary, pathway, and stop.
- [x] 1.2 Move the complete Toolkit Setup reference to `docs/toolkit-setup.md`, repair its relative links, and preserve every qualification, classification, install, upgrade, checkpoint, refusal, and recovery rule.

## 2. Replace distributable copies with useful routing

- [x] 2.1 Replace `.openspec-kit/docs/getting-started.md` with one concise install/upgrade page that links to the canonical GitHub repository root and repeats no clone, tag-selection, pathway, or troubleshooting procedure.
- [x] 2.2 Remove `.openspec-kit/docs/toolkit-setup.md` and redirect every consumer to the one installed page or the complete root guide.

## 3. Repair entry points and consumers

- [x] 3.1 Update `README.md` and `docs/README.md` so root project documentation clearly owns and exposes installation, upgrade, and troubleshooting guidance.
- [x] 3.2 Update `.openspec-kit/README.md`, `.openspec-kit/docs/openspec-integration.md`, and `.agents/skills/osgk-toolkit-sync/SKILL.md` so install and upgrade readers use the one installed page and canonical GitHub repository.
- [x] 3.3 Inventory and repair every affected repository-local or canonical link, confirm no consumer references the removed distributable page, and leave unrelated documentation unchanged.
- [x] 3.4 Update `scripts/release.mjs` and `tests/release-command.test.mjs` so release preflight validates automatic stable-tag selection in the two root canonical guides rather than the thin distributable landing pages.

## 4. Prove preservation and usability

- [x] 4.1 Update focused documentation tests to enforce one complete root owner, one concise distributable GitHub pointer, no distributable Toolkit Setup page, correct consumer relationships, and no repeated setup procedure.
- [x] 4.2 Reconcile evidence for the simplified installed topology while preserving proof that root procedures retain all operational content.
- [x] 4.3 Run focused documentation, Markdown-link, distribution-boundary, and Toolkit Sync checks justified by affected claims, plus strict OpenSpec validation and `git diff --check`.
- [x] 4.4 Repeat the Fresh Reader because the installed journey and packet changed materially; disposition every comment and keep Human Acceptance 1 pending after stable Change Review.
