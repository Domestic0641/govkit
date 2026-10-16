# Tasks

## 1. Governance exception (design D3)

- [ ] 1.1 In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, add `resumableArchivedChange` exactly as specified in design D3. Call it in `qualifySelectedTarget` before the archived throw, returning `{existing: true, requiredBranch: 'change/<identity>', resumption: 'archived-unintegrated'}`. Apply the catalog-row form in `qualifyTarget` (no `conflict`, every source archived with `observedBranch === row.ownBranch`). Leave `ENTRIES` and every other throw unchanged.
- [ ] 1.2 In `tests/agent-action-runtime.test.mjs`, add one admitted case for both functions, plus still-refused cases: each other change entry; an archive on the default branch, on another branch, and with no observed branch; an active/archive conflict; and an archived improvement. Do not edit the existing refusal assertions (lines ~605 and ~960). Proof: Automated Evidence 1.
- [ ] 1.3 Confirm `classifyPlacement` yields `matched` on `change/<identity>` and `mismatch` elsewhere for the admitted case (assert in the same test).

## 2. Rehearsal digests and compare mode (design D2)

- [ ] 2.1 In `.openspec-kit/bin/openspec-archive-rehearsal.mjs`, compute `syncedSpecs` (`openspec/specs/<path>` → SHA-256 hex) from the disposable copy right after strict validation and before EOF normalization, and attach it to the returned output.
- [ ] 2.2 Export `compareSynced(repo, rehearsal)` and add the CLI option `--compare-synced <rehearsal-json-path>` (requires `--change`; `--target-ref` not required in this mode). It returns `passed`, `archive-divergence` with `paths` and `detail: [{path, expected, actual}]` (`null` for a missing side), or `setup-failed`. Update the help text and the statuses line. It writes nothing.
- [ ] 2.3 In `tests/openspec-archive-rehearsal.test.mjs`, add the forced-divergence fixture: rehearse; real pinned archive in the fixture; assert `passed` on unaltered bytes; alter one byte in one synced spec and assert `archive-divergence` naming that path; assert that `syncedSpecs` reflects pre-correction bytes when `--normalize-spec-eof` corrects a file. Proof: Automated Evidence 2.

## 3. Change Complete procedure (design D1, D2, D4)

- [ ] 3.1 In `.agents/skills/osgk-change-complete/SKILL.md` step 5, record that the passing rehearsal JSON is saved outside the repository for the post-archive comparison.
- [ ] 3.2 In step 6 (currently line ~254), replace `openspec archive <change> --json --yes` with `node .openspec-kit/bin/openspec-native.mjs archive <change> --json --yes`, keeping every flag rule.
- [ ] 3.3 At the start of step 7, add the `--compare-synced` run before any correction, link or evidence effect. On `archive-divergence`, record the result in the archived `evidence.md`, stop, and name the resumption route. Do not label it a whitespace failure.
- [ ] 3.4 Add a section **Resume after the real archive** implementing design D4: when it applies, checks 1–4, permitted effects, forbidden effects and the stop. Link it from the stop in 3.3 and from the existing recoverable-failure text.

## 4. Documentation and validation

- [ ] 4.1 Run `node --test tests/`, `openspec validate resume-completion-after-unrehearsed-archive --strict`, `openspec validate --specs --strict`, the focused link check for changed Markdown, and `git diff --check`. Record the results in `evidence.md`. Proof: Automated Evidence 3.
- [ ] 4.2 Update the `openspec-archive-rehearsal` row in `docs/testing.md` to include post-archive divergence comparison.
- [ ] 4.3 Prepare Human Acceptance 1 material: the revised steps 5–7 and the resumption section.
