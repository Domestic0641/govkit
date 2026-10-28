## 1. Source and history (Change Execute)

- [ ] 1.1 Verify the source:
  - `~/Dev/osgk-design` is clean;
  - its `HEAD` equals `osgk-design-final` = `88b464a0520b16901f52efa2255f4e7efd29e1e9`;
  - it has 259 commits.

  If any of these fails, stop and return to planning.
- [ ] 1.2 Run the secret scan and the large-blob scan on a temporary clone (design D3 step 1), and record the results. If a real secret is found, stop for the owner.
- [ ] 1.3 Rewrite the history under `openspec-kit2/` and fetch `archive/osgk-design` plus the original tag (design D3 steps 2–3). Run the D3 step 4 tree and count checks, then push both refs to `origin`. Record Automated Evidence 6.

## 2. Migration (Change Execute)

- [ ] 2.1 Copy every tracked file at the tag to its destination under the design D1 rule. Record any file classified outside the named lists.
- [ ] 2.2 Write `imported/migration-manifest.tsv` and `imported/check-migration.mjs` (design D4).
- [ ] 2.3 Make the script changes in design D2, items 1–4.
- [ ] 2.4 Run Automated Evidence 1, 2 and 3.

## 3. Documentation and references (Change Execute)

- [ ] 3.1 Write `openspec-kit2/README.md` (design D6).
- [ ] 3.2 Write `roadmaps/action-framework-conversion/workspace/README.md` (design D6).
- [ ] 3.3 Add the `AGENTS.md` bullet (do not touch the managed block), the `docs/README.md` entry and the two `docs/documentation-map.md` rows.
- [ ] 3.4 Rewrite the roadmap path references using the manifest (design D6). Do not edit any other roadmap text.

## 4. Verification and acceptance (Change Execute)

- [ ] 4.1 Run Automated Evidence 4 and 5. Review the agent-behaviour surfaces through the diff.
- [ ] 4.2 Start the temporary read-only instance (design D5). Present Human Acceptance 1 to the owner, then stop the instance.
- [ ] 4.3 Record all evidence in `evidence.md`, including the post-completion host operation from design D5 as the named next action after Change Complete.
