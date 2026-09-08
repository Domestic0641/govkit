# Change Evidence

## Automated Evidence 1: Canonical predecessor is used

**Result:** Passed.

`node --test tests/osgk-release-bundle.test.mjs` passed 10 of 10 tests. Focused cases show that both prompted patch selection and an explicit candidate pass the same canonical predecessor tag and peeled commit into bundle construction. The selected `v1.10.1` identity is not present in `SUPPORTED_COMPATIBILITY_TAGS`.

The live, read-only canonical-tag query returned predecessor tag `v1.10.1` and peeled commit `423899dd9a5690d99387cc11138a17ec4870b967`, with `v1.10.2` as the patch suggestion.

## Automated Evidence 2: Unchanged Pi pin is preserved

**Result:** Passed in focused validation; real candidate observation pending.

The focused test compares source `HEAD` with the locally verified `v1.10.1` tag and commit for candidate `v1.10.2`. It observes no Pi-owned delta and returns `changed: false`. The source compatibility protocol and extension remain pinned to `v1.10.1`.

## Automated Evidence 3: Changed Pi surfaces remain guarded

**Result:** Passed.

The focused test compares the changed Pi surface from `v1.10.0` to the current source. Candidate `v1.10.1`, whose protocol tag, derived install specification, and extension self-tag agree, passes. Candidate `v2.0.0` fails with `pi-release-binding-mismatch`.

## Automated Evidence 4: Compatibility catalog is unchanged

**Result:** Passed.

The focused test asserts the complete historical tag set from `v0.3.0` through `v1.9.7`, all three pre-tag source commits, deterministic manifest generation, and the expected managed-path boundary. The implementation diff changes only the constant name and its compatibility-catalog consumers.

## Automated Evidence 5: Candidate build completes without publication

**Result:** Pending the committed-source candidate observation.

## Automated Evidence 6: Invalid predecessor evidence fails closed

**Result:** Passed.

Focused bundle calls cover omitted, malformed, locally unresolved, and local-tag/remote-commit-mismatched predecessor identities. They return `pi-predecessor-required`, `pi-predecessor-invalid`, `pi-predecessor-unresolved`, and `pi-predecessor-mismatch`, respectively. Every case leaves the requested bundle path absent, and none enters the publication path.

## Automated Evidence 7: Repository validation remains green

**Result:** Passed for affected checks; one unrelated baseline failure remains.

- `node --test tests/osgk-release-bundle.test.mjs` passed 10 of 10 tests.
- `node --test tests/osgk-release-bundle.test.mjs tests/osgk-updater.test.mjs tests/distribution-boundary.test.mjs` passed 26 of 26 tests.
- `openspec validate correct-pi-release-predecessor-binding --strict --json` passed with the planned `skip_specs` information diagnostic.
- `git diff --check` passed.
- The broader fast tier passed 158 of 159 tests. `tests/documentation-human-readability.test.mjs` still rejects the unchanged `.openspec-kit/templates/agents-block.md` at 463 words against its 450-word limit. The file has no diff and the same 463-word count at reviewed-plan base `309d8e0`; this result does not invalidate the release-lineage checks.

Broader updater and distribution evidence remains applicable because this change does not alter updater behavior, managed paths, archive construction, launcher behavior, or platform-sensitive process and filesystem handling. Native Windows and publication journeys were not repeated because none of their code or assumptions changed.

## Documentation result

`docs/release-readiness.md` was inspected against the implemented operator flow. It remains accurate: `osgk-release` still discovers the canonical predecessor itself for prompted and explicit candidates, requires no new operator input, builds locally before any publication decision, and preserves the existing Pi pin when no Pi-owned delta exists. No documentation edit is required.

## Human Acceptance 1: Patch-release preparation no longer demands a false Pi bump

**Result:** Pending Change Review and owner confirmation.

The acceptance packet will include the real non-publishing `v1.10.2` candidate result, its source and manifest identities, the preserved `v1.10.1` Pi identities, and confirmation that no tag or GitHub Release was created.
