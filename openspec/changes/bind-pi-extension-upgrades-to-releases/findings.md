# Findings

## Execution Finding 1: The extension requires an independent self-identity — resolved

- **Observation:** The initial corrected plan treated the project protocol as the only machine-owned release identity, but the installed extension must distinguish its own version from the project's required version.
- **Risk:** Removing the extension self-tag would let an older extension trust a newer project protocol as evidence of its own identity and reproduce the `v1.9.0` false-ready defect.
- **Resolution:** Owner-approved Change Update retained exactly two authoritative handshake values: protocol requirement and extension self-tag. Bounded Plan Review found that distinction necessary and simpler than runtime package-path discovery or generated identity machinery.
- **Proof effect:** The initial single-identity release check was invalidated. The corrected two-identity release matrix and current repository binding observation passed. Classifier, shared-hook, documentation, and non-mutation evidence remained applicable.

## Execution Finding 2: Pi test dependency preparation — resolved

- **Observation:** The first name-filtered Pi test command stopped before selecting tests because the existing file eagerly imports the adapter and `pi-web-access` was absent.
- **Resolution:** Ran the repository's declared dependency preparation once with `npm install --ignore-scripts --no-package-lock --no-audit --no-fund`, then reran only the selected Pi checks.
- **Disposition:** This is the known dependency-prepared Pi test condition recorded by the proportional-test improvement, not evidence for broad reruns or a new harness. The selected checks passed and no package lock or tracked dependency artifact was created.

## Change Review Finding 1: Classifier accepts ambiguous package output — resolved

- **Priority:** Blocking.
- **Observation:** Stage 1 reproduced false readiness when the canonical install specification appeared only as a substring of a larger record. It also found that malformed matching records were classified as upgrades and every failed `pi --version` invocation was treated as Pi being absent.
- **Required correction:** Accept only complete supported package-record forms, return `indeterminate` for malformed, ambiguous, or unsupported matching records, and distinguish command-not-found from other Pi version failures. Add only the corresponding cases to the existing classifier table.
- **Resolution:** The classifier now accepts only one exact canonical source-plus-SemVer record. Prefixed, malformed, and duplicate matching records return `indeterminate`; only an `ENOENT` spawn error is treated as Pi being unavailable, while other version-command failures return `indeterminate`.
- **Plan effect:** None. The stable plan already requires exact classification and fail-closed indeterminate results.

## Change Review Finding 2: Release refusal proof is structural — resolved

- **Priority:** High evidence gap.
- **Observation:** The release tests separately inspect wrapper source and unit-test the binding classifier, but do not behaviorally prove that a stale Pi binding refuses before candidate-tag creation or push.
- **Required correction:** Put the binding check inside the release orchestration boundary and add one focused existing-fixture case that observes mismatch with no local or canonical candidate tag.
- **Resolution:** `runRelease` now owns the binding guard immediately after tag/baseline selection and before source inspection or candidate preparation. One existing-fixture test observes the mismatch before confirmation and proves both local and canonical candidate refs remain absent.
- **Plan effect:** None. This is the behavioral evidence already required by the reviewed plan; no broad publication suite is warranted.

## Correction Finding 1: Predecessor-less orchestration compatibility — resolved

- **Observation:** The first correction invoked the Pi binding validator unconditionally from `runRelease`, causing five existing direct qualification fixtures without a canonical predecessor to fail with `release-baseline-required`.
- **Resolution:** The orchestration boundary invokes binding validation when a predecessor is supplied. The production root command always supplies its resolved canonical predecessor, and the stale-binding behavioral fixture supplies one explicitly. Predecessor-less custom/fixture qualification retains its prior behavior.
- **Proof effect:** The full affected release-command test file is required once; no integration or unrelated test family is implicated.
