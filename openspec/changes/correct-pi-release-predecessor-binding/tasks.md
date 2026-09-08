## 1. Separate release lineage from compatibility support

- [x] 1.1 Rename `SUPPORTED_TAGS` to `SUPPORTED_COMPATIBILITY_TAGS` and update only compatibility-catalog consumers and focused assertions without changing the promised tag or pre-tag source sets.
- [x] 1.2 Make Pi release-binding validation and bundle construction require an explicit predecessor tag and peeled commit pair, and remove the compatibility-catalog-derived default.
- [x] 1.3 Resolve the canonical predecessor tag and peeled commit once through the existing remote stable-tag selection path for prompted and explicit release candidates, then pass that pair through the supported release command into bundle construction.
- [x] 1.4 Verify before diffing that the predecessor commit exists locally and the local tag peels to that exact commit; fail with a clear coded diagnostic for omitted, malformed, unresolved, or inconsistent identities without adding independent remote discovery.
- [x] 1.5 Give any retained lower-level bundle CLI the same explicit predecessor-identity contract and ensure every validation failure occurs before bundle creation.

## 2. Protect release behavior

- [x] 2.1 Add focused tests proving prompted and explicit candidate selection propagate the canonical predecessor tag and peeled commit and never obtain them from `SUPPORTED_COMPATIBILITY_TAGS`.
- [x] 2.2 Add the `v1.10.1` to `v1.10.2` unchanged-Pi regression case and prove the existing `v1.10.1` protocol and extension pins are preserved.
- [x] 2.3 Retain matching and mismatching changed-Pi cases that cover protocol tag, derived install specification, and extension self-tag enforcement.
- [x] 2.4 Prove the historical compatibility tag and pre-tag source identity sets and generated manifest behavior are unchanged after the internal rename.
- [x] 2.5 Exercise omitted, malformed, unresolved, and local/remote-mismatched predecessor identities; assert the intended coded diagnostics and absence of bundle or publication effects.

## 3. Documentation and validation

- [x] 3.1 Inspect `docs/release-readiness.md` against the implemented operator flow; update it only if a command, required input, or operator decision changes, and record the result in change evidence.
- [x] 3.2 Run the focused release tests, strict OpenSpec validation, directly affected broader release checks justified by any shared boundary changed, and `git diff --check`; record commands, results, and evidence-reuse limits in `evidence.md`.
- [ ] 3.3 Run a real local, non-publishing `v1.10.2` candidate build through `osgk-release`; verify the bundle and manifest, preserved Pi identities, and absence of tag or GitHub Release creation, then record the observable result for Human Acceptance 1.
