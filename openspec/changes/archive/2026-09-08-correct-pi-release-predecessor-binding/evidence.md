# Change Evidence

## Automated Evidence 1: Canonical predecessor is used

**Result:** Passed.

`node --test tests/osgk-release-bundle.test.mjs` passed 10 of 10 tests. Focused cases show that both prompted patch selection and an explicit candidate pass the same canonical predecessor tag and peeled commit into bundle construction. The selected `v1.10.1` identity is not present in `SUPPORTED_COMPATIBILITY_TAGS`.

The live, read-only canonical-tag query returned predecessor tag `v1.10.1` and peeled commit `423899dd9a5690d99387cc11138a17ec4870b967`, with `v1.10.2` as the patch suggestion.

## Automated Evidence 2: Unchanged Pi pin is preserved

**Result:** Passed.

The focused test compares source `HEAD` with the locally verified `v1.10.1` tag and commit for candidate `v1.10.2`. It observes no Pi-owned delta and returns `changed: false`. The real candidate bundle confirms that the compatibility protocol tag, its derived install specification, and the extension self-tag remain pinned to `v1.10.1`.

## Automated Evidence 3: Changed Pi surfaces remain guarded

**Result:** Passed.

The focused test compares the changed Pi surface from `v1.10.0` to the current source. Candidate `v1.10.1`, whose protocol tag, derived install specification, and extension self-tag agree, passes. Candidate `v2.0.0` fails with `pi-release-binding-mismatch`.

## Automated Evidence 4: Compatibility catalog is unchanged

**Result:** Passed.

The focused test asserts the complete historical tag set from `v0.3.0` through `v1.9.7`, all three pre-tag source commits, deterministic manifest generation, and the expected managed-path boundary. The implementation diff changes only the constant name and its compatibility-catalog consumers.

## Automated Evidence 5: Candidate build completes without publication

**Result:** Passed.

`./osgk-release v1.10.2 --output <temporary-directory>/osgk-release.tar.gz` completed from working source commit `1d9fa6ba0c1f841d771da12ab8a79e2efb3d92b3` and returned `candidate-built` with `published: false`.

- Bundle SHA-256: `28b8d95f03affc37b3fa71da4c98a8aee6badade9178be54c92e950c8f0696de`
- Manifest SHA-256: `debafe8a312228f0121b0d8155ae04d192d388e6292242f3d06a0b90b377daf2`
- Manifest release: `v1.10.2` at source commit `1d9fa6ba0c1f841d771da12ab8a79e2efb3d92b3`
- Compatibility manifests: 31
- Pi protocol tag: `v1.10.1`
- Pi install specification: `git:github.com/Domestic0641/openspec-governance-kit@v1.10.1`
- Pi extension self-tag: `v1.10.1`

Before and after the command, local `refs/tags/v1.10.2`, canonical remote `refs/tags/v1.10.2`, and GitHub Release `v1.10.2` were all absent. The observation therefore created only the requested temporary local bundle.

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

**Result:** Passed; explicitly accepted by the owner on 2026-09-08.

After independent Change Review passed, the owner exercised the released updater in `Domestic0641/dagster-etl`. The upgrade selected OSGK release `v1.10.2`, reported Pi compatibility `ready`, retained the Pi extension tag and install specification at `v1.10.1`, and required no Pi action. With that observable result, the owner explicitly directed `Accept. And complete`, confirming that ordinary patch upgrade preparation no longer demands a false Pi bump. The upgrade separately created `Domestic0641/dagster-etl` pull request 8 after the owner confirmed that intended publication action.

## Change Review

### Preflight

- **Entry:** Automatic handoff from Change Execute.
- **Target:** New standalone delivery at successor checkpoint `48540a338ec19455541ae75df072fae6eeda6ef7`, tree `fc2496fb10141ec5cf1ed5a4628335c4fc7293b9`.
- **Reviewed-plan base:** `309d8e0af6bcdcccd8deb156e11aead6eb13a4fe`.
- **Source evidence dependency:** Implementation commit `1d9fa6ba0c1f841d771da12ab8a79e2efb3d92b3`, whose identity is embedded in the observed candidate manifest.
- **Coverage / rigor:** `new`; focused review of the complete delivery and its release-critical lineage boundary.
- **Stage 1 mode:** One isolated, read-only internal reviewer.
- **Reviewer configuration:** Owner-selected and requested `gpt-5.6-sol`, reasoning `medium`; actual runtime identity was unavailable because the harness exposed no independent runtime record.
- **Roadmap relationship:** None; the change remains standalone.

### Stage 1 and Stage 2 result

Stage 1 reported no material findings. At the target checkpoint, it found the delivery complete, coherent, and aligned with the stable plan and accepted `release-readiness` specification. The `skip_specs: true` classification remains valid because the implementation restores the already accepted canonical-predecessor behavior without changing a requirement or scenario.

Independent review reproduced 10 of 10 focused tests, 26 of 26 directly affected broader tests, strict OpenSpec validation, and `git diff --check`. It also confirmed canonical remote tag `v1.10.1` at commit `423899dd9a5690d99387cc11138a17ec4870b967`, absence of a canonical `v1.10.2` tag or GitHub Release, unchanged operator guidance, and the unrelated nature of the existing 463-word managed-template baseline failure.

Stage 2 accepts the no-finding result. The implementation adds no operator input, publication effect, compatibility expansion, Pi identity change, new state, second remote-discovery path, or unjustified abstraction. All Automated Evidence labels are supported within their tested conditions. The isolated reviewer did not independently rebuild the recorded candidate archive, so its exact bytes and digests rely on the execution-owned observation; independent checks found no contradiction, and that limitation does not block acceptance readiness.

### Acceptance readiness

The delivery became stable and ready for Human Acceptance 1 without inferring acceptance from review. The owner subsequently supplied the explicit passing acceptance recorded above.

## Completion

**Result:** Passed on 2026-09-08.

After explicit Human Acceptance 1 and the owner's completion direction, OpenSpec 1.8.0 archived the standalone change as `2026-09-08-correct-pi-release-predecessor-binding`. The structured transaction reported `specsUpdated: false`, consistent with the reviewed `skip_specs: true` classification and absence of delta specifications. No accepted specification, roadmap, link target, release, or publication state changed during completion.
