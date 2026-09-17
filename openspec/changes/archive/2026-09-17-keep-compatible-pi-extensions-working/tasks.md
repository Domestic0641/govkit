## 1. Reconfirm the compatibility baseline

- [x] 1.1 Reconfirm the current project protocol, released extension behavior, compatibility preflight, release-binding implementation, and accepted requirement owners against the current checkout before editing.
- [x] 1.2 Confirm from direct evidence that `v1.12.0` is the compatibility floor for this correction and record why earlier distinct compiled tags remain outside the generation.

## 2. Separate compatibility from recommendation

- [x] 2.1 Make `plugin.tag` and the extension's compiled `PLUGIN_TAG` represent the compatibility generation (`v1.12.0`) rather than the moving release identity.
- [x] 2.2 Keep `plugin.installSpec` as the recommended/current extension release.
- [x] 2.3 Preserve all existing schema, contract revision, provider, profile, tool, web, isolation, timeout, and cleanup compatibility checks.

## 3. Correct Pi preflight classification

- [x] 3.1 Classify an extension below the compatibility floor as action-required.
- [x] 3.2 Classify a compatible older extension as ready with upgrade recommended while printing the exact user-run command.
- [x] 3.3 Preserve an exact-recommended extension as ready with no action.
- [x] 3.4 Treat an installed extension newer than the project's recommendation as indeterminate rather than automatically downgrading or declaring compatibility.
- [x] 3.5 Preserve absent, unavailable, malformed, ambiguous, and read-only behavior, including no package mutation.

## 4. Correct release binding

- [x] 4.1 Require the protocol compatibility tag to equal the extension compatibility tag.
- [x] 4.2 Require the recommended install specification to identify the candidate when changed Pi surfaces require a new extension release.
- [x] 4.3 Stop requiring the compatibility generation itself to equal every candidate release.
- [x] 4.4 Preserve the existing predecessor comparison and fail-closed `pi-release-binding-mismatch`.

## 5. Align documentation

- [x] 5.1 Update only directly affected canonical Pi compatibility guidance.
- [x] 5.2 Explain in plain language that a compatible older extension may continue working while upgrade is recommended.
- [x] 5.3 Explain that a compatibility-generation bump represents a breaking Pi contract, not an ordinary release.
- [x] 5.4 Remove wording that describes exact latest-extension equality as an ordinary compatibility prerequisite.

## 6. Focused verification

- [x] 6.1 Extend existing Pi tests for below-floor, compatible-old, exact-current, newer-than-known, absent, and malformed cases.
- [x] 6.2 Prove the existing runtime compatibility assertion accepts the selected older compatible extension against the corrected newer project protocol and still fails closed for a different compatibility generation.
- [x] 6.3 Extend release-binding tests for a newer candidate retaining the prior compatibility generation.
- [x] 6.4 Prove a stale recommended release identity and a mismatched compatibility identity still fail.
- [x] 6.5 Run only broader existing test groups whose assumptions this correction actually changes, recording any evidence reuse or limitation.
- [x] 6.6 Record privacy-safe evidence and confirm no Pi package mutation or other external effect occurred.
- [x] 6.7 Prove the human-readable preflight result distinguishes an advisory upgrade from a required one: a compatible older extension is reported as compatible/ready with an update available and is not described as required, an extension below the floor may state that upgrade is required, and an extension newer than the known recommendation prints no downgrade instruction.
