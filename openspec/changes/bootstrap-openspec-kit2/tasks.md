## 1. Import and history (Change Execute)

- [ ] 1.1 Verify the source:
  - `~/Dev/osgk-design` is clean;
  - its `HEAD` equals `osgk-design-final` = `88b464a0520b16901f52efa2255f4e7efd29e1e9`;
  - it has 259 commits.

  If any of these fails, stop and return to planning (design D6).
- [ ] 1.2 Extract `git archive osgk-design-final` from the source into `openspec-kit2/` (design D1), then commit the import as one commit.
- [ ] 1.3 Run Automated Evidence 1: blob IDs match the tag for every file.
- [ ] 1.4 Fetch `archive/osgk-design` and the tag `osgk-design-final` into the kit repository, then push both to `origin` (design D3). Record Automated Evidence 5.

## 2. README and pointers (Change Execute)

- [ ] 2.1 Replace the opening section of `openspec-kit2/README.md` with "About `openspec-kit2/`", carrying every point in design D2. The rest of the README stays byte-identical.
- [ ] 2.2 Add one orientation bullet for `openspec-kit2/` to the project-owned "Orient before acting" list in root `AGENTS.md`. Do not touch the managed block.
- [ ] 2.3 Add the same pointer to `docs/README.md`.

## 3. Verification (Change Execute)

- [ ] 3.1 Run Automated Evidence 2: `node openspec-kit2/bin/check-server.mjs` reports 0 problems.
- [ ] 3.2 Run Automated Evidence 3: the `distribution.txt` diff is empty and `./osgk-test` passes.
- [ ] 3.3 Run Automated Evidence 4: strict validation and `git diff --check`. Check the agent-behaviour surfaces by diff review. Record everything in `evidence.md`.

## 4. Host actions after integration (Change Complete, after `main` contains the import)

- [ ] 4.1 Fast-forward `~/Dev/openspec-governance-kit` to the integrated `main`, then confirm that `openspec-kit2/bin/framework-server.mjs` exists there.
- [ ] 4.2 Repoint and restart `osgk-framework.service` (design D5 step 1). Confirm it is active on `100.81.11.57:8765`.
- [ ] 4.3 Re-register the service in vps-infra (design D5 step 2), then run `./vps check`. Record Operational Evidence 6.
- [ ] 4.4 Ask the owner to open the front end and confirm the same views (Human Acceptance 1). If it fails, roll back per design D4.
- [ ] 4.5 Run the design D6 checks, then delete `~/Dev/osgk-design`, and record the result.
