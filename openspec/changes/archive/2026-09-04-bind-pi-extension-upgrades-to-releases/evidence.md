# Execution evidence

## Requalification result

- The accepted simplification architecture removed the old source-free coordinator and old `runRelease` implementation named by earlier evidence.
- The exact classifier remains current production code, but the current updater did not invoke it and the current release-bundle builder did not enforce Pi identity binding before this correction.

## Automated Evidence 1: exact read-only classifier — passed

- `node --test --test-name-pattern='Pi package and project protocol|Pi compatibility preflight' tests/pi-isolated-review.test.mjs` passed 2 selected tests.
- The table covers absent, outdated, exact, unavailable, broken, unreadable, prefixed, malformed, and duplicate observations. Unsafe state remains indeterminate; only exact supported records produce current or upgrade results.
- The path runs only `pi --version` and `pi list --no-approve`; no Pi mutation command is available.
- Declared test dependencies required `npm install --ignore-scripts --no-package-lock --no-audit --no-fund`; no lockfile or tracked dependency artifact was created.

## Automated Evidence 2: current updater composition — passed

- `node --test tests/osgk-updater.test.mjs` passed all current updater tests, including the focused compatibility-result test.
- Production now attaches the classifier object and human rendering to install, upgrade, declined-publication, completed-publication, and `already-current` results without changing global Pi state. Unavailable and indeterminate Pi remain advisory.

## Automated Evidence 3: current release binding — passed

- `node --test tests/osgk-release-bundle.test.mjs` passed all release-bundle tests, including changed-pass, changed-refuse, and unchanged cases for the current builder guard.
- Candidate construction compares the complete Pi-owned paths with the latest supported predecessor. Changed surfaces require protocol tag, derived install specification, and extension self-tag to equal the candidate; mismatch stops before bundle construction or later publication.
- No release, tag, push, draft, asset, or remote operation occurred.

## Documentation and validation — passed

- `node --test tests/toolkit-documentation.test.mjs` passed. The single canonical install-or-upgrade journey explains automatic advice and retains the direct read-only repeat command; no competing setup procedure was added.
- Strict selected-change validation and `git diff --check` passed.
- In-context writing evaluation found the additions direct and consistent with the existing journey; no separate Fresh Reader run is warranted.

## Human Acceptance 1: current Pi-user journey — passed

The owner reviewed the corrected disposable candidate install and `already-current` results. Both returned `Pi extension is current. No action required.` with structured `status: ready`, `recommendation: none`, matching Pi/runtime versions, and no instruction. The owner explicitly replied `Accept`. The run published nothing, pushed nothing, changed no external project, and performed no Pi package mutation.

## Historical Human Acceptance 2: published v1.9.1 package identity — superseded

The old item depended on the retired v1.9.1 source-free journey and combined publication, explicit Pi upgrade, and progress visibility. Its same-invocation recommendation was contradicted. The surviving compatibility outcome is represented by Automated Evidence 1–3 and accepted Human Acceptance 1 against the current release-bundled journey. No repeat publication or Pi mutation is required or authorized.

## Acceptance status

Implementation, automated evidence, and Human Acceptance are complete. The change is accepted and completion-eligible.

## Change Review: acceptance-ready

- **Stage 1:** Bounded context-integrated review found the implementation aligned with the corrected plan. Current production code owns both integration points; neither path can invoke Pi mutation or publication.
- **Stage 2:** Presiding review accepts Automated Evidence 1–3 and the documentation/validation evidence. The four additive deltas add only the surviving Pi contract and do not restore acquisition, checkpoint, credential, or old release requirements.
- **Acceptance:** Human Acceptance 1 passed through the owner's explicit review of the corrected disposable current journey. Historical Human Acceptance 2 remains terminal as superseded.
- **Disposition:** Accepted and ready for Change Complete.

## Human Acceptance observation 1: prepared-install root defect — corrected

- **Observation:** The first approved disposable candidate install returned `compatible-osgk-protocol-unavailable` because post-operation inspection used the untouched target checkout while the incoming protocol existed in the prepared worktree.
- **Disposition:** This contradicted the planned post-install recommendation and was not presented for acceptance.
- **Correction:** Prepared install/upgrade outcomes now inspect their incoming worktree; `already-current` continues to inspect the installed target. The same selection applies before and after optional PR publication without changing Pi.
- **Focused proof:** `node --test tests/osgk-updater.test.mjs` passed all 14 tests, including explicit prepared-worktree and already-current target selection. Syntax, strict selected-change validation, and `git diff --check` passed.
- **Reset:** The disposable HA observation must be repeated from a candidate containing the correction. All unrelated evidence remains applicable.

## Corrected Human Acceptance observation — passed

- A fresh local `v1.9.8` candidate was built from accepted-delivery commit `748982742f90cbf70090cff201f43e7d65dc8b20` and exercised in disposable repository `/tmp/osgk-pi-ha-corrected-p5Xn8k`.
- Both prepared install and `already-current` returned `Pi extension is current. No action required.` with structured `ready`/`none` state, matching Pi 0.84.4, and no installation instruction.
- The owner explicitly replied `Accept`. No publication, push, external-project mutation, or Pi package mutation occurred.

## Change Complete — passed

- Exact OpenSpec 1.8.0 preflight, status, Apply/Archive instructions, task completeness, terminal evidence, explicit acceptance, overlap, and archive-applicability guards passed.
- The canonical archive transaction synchronized four additive requirements into `openspec-runtime-integration`, `release-readiness`, `toolkit-installation`, and `toolkit-upgrade`, with no modification, removal, rename, or retired-architecture requirement.
- The change archived as `openspec/changes/archive/2026-09-04-bind-pi-extension-upgrades-to-releases`.
- All 20 accepted specifications validate strictly and the active-change inventory is empty. No roadmap or link effect applied.
