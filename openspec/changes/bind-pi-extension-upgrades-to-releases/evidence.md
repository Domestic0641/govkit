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

## Human Acceptance 1: current Pi-user journey — pending owner observation

A Pi user must run one current candidate install, upgrade, or `already-current` journey and confirm that the returned human message makes the separately user-run action or no-action result clear. Automated proof establishes composition and wording but cannot substitute for the owner's usability observation. No publication or Pi installation is required; this run did not mutate Dagster or another external target.

## Historical Human Acceptance 2: published v1.9.1 package identity — superseded

The old item depended on the retired v1.9.1 source-free journey and combined publication, explicit Pi upgrade, and progress visibility. Its same-invocation recommendation was contradicted. The surviving compatibility outcome is represented by Automated Evidence 1–3 and pending Human Acceptance 1 against the current release-bundled journey. No repeat publication or Pi mutation is required or authorized.

## Acceptance status

Implementation and automated evidence are complete. The change is acceptance-ready but not completion-eligible until Human Acceptance 1 receives an honest terminal result.

## Change Review: acceptance-ready

- **Stage 1:** Bounded context-integrated review found the implementation aligned with the corrected plan. Current production code owns both integration points; neither path can invoke Pi mutation or publication.
- **Stage 2:** Presiding review accepts Automated Evidence 1–3 and the documentation/validation evidence. The four additive deltas add only the surviving Pi contract and do not restore acquisition, checkpoint, credential, or old release requirements.
- **Limit:** Human Acceptance 1 remains pending. This acceptance gate, rather than an implementation defect, blocks Change Complete and archive synchronization.
- **Disposition:** Acceptance-ready; return to the owner for one non-mutating current-journey observation.
