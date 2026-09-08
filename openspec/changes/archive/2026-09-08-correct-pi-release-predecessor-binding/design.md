## Context

See `proposal.md` for the observed failure and approved outcome. Two unrelated concepts currently share one value by accident:

- `SUPPORTED_TAGS` is the finite set of historical releases whose installed source commits the updater promises to recognize.
- the canonical predecessor is the latest stable release selected from the canonical repository when preparing a new candidate.

`validatePiReleaseBinding` currently takes the second value from the first list. The compatibility set stopped at `v1.9.7`, while canonical releases advanced to `v1.10.1`. Release `v1.10.1` changed the Pi extension and correctly advanced its identities; `HEAD` has no later Pi-owned delta. The current default therefore detects that already released change again and rejects `v1.10.2`.

The supported operator entry point is `osgk-release`, which already queries canonical stable tags to display and select candidate versions. Candidate construction must remain local and must precede any publication confirmation or external publication effect.

## Goals / Non-Goals

**Goals:**

- Give Pi release-binding validation the same canonical predecessor tag and immutable source commit used for candidate version selection.
- Make the historical compatibility allowlist's role explicit and prevent it from supplying release-lineage state again.
- Preserve changed-surface identity enforcement and the exact compatibility support set.
- Keep candidate construction deterministic after canonical predecessor selection and before publication.

**Non-Goals:**

- Expand, regenerate, or remove historical upgrade support.
- Change Pi protocol, extension, package, or install identities.
- Change version suggestion rules, publication authority, GitHub operations, or release immutability behavior.
- Add a release-state store, infer a predecessor from the candidate version, or hard-code the current release.
- Publish `v1.10.2` or any other release.

## Decisions

### Separate compatibility support from release lineage

Rename `SUPPORTED_TAGS` to `SUPPORTED_COMPATIBILITY_TAGS` and keep it private to compatibility-manifest construction and its direct verification. Naming is part of the correction because the generic current name enabled the invalid coupling.

The alternative of extending this list through `v1.10.1` is rejected. The accepted compatibility requirement intentionally promises a finite set through `v1.9.7`; expanding it is a separate behavioral decision and would only make the release gate appear correct until the next release.

### Bind the canonical tag to its immutable predecessor commit

Require candidate bundle construction and Pi validation to receive a predecessor identity containing both the canonical tag and its peeled commit. The release command already inspects canonical remote tags. It will retain the selected tag's peeled commit for both prompted and explicit candidates and pass the pair into the bundle builder.

Before diffing, the bundle boundary must verify that the commit exists locally and that the local predecessor tag peels to that exact commit. It must fail with a clear coded diagnostic when the pair is absent, malformed, unresolved, or inconsistent. It must never let an unverified local tag choose the diff base. Do not add a second canonical-tag discovery implementation or remote query to the bundle module.

Inferring the predecessor by subtracting one semantic version is rejected because canonical versions can have gaps. Selecting a local reachable tag is rejected because local tags need not match the canonical repository. Reading the Pi protocol tag is rejected because that identity may intentionally lag across releases with no Pi delta and is the value being validated, not independent lineage evidence.

### Preserve the existing Pi comparison and identity checks

After it receives the correct predecessor, `validatePiReleaseBinding` retains its current algorithm:

1. diff root `package.json` and `.openspec-kit/pi/package/extensions/**` between predecessor and source;
2. return unchanged without advancing Pi identities when the diff is empty; and
3. otherwise require protocol tag, derived install specification, and extension self-tag to match the candidate.

This is an input correction, not a weakened guard or new release policy.

### Keep evidence focused on the failed boundary

Use deterministic unit coverage for predecessor propagation, unchanged and changed Pi cases, and compatibility-catalog identity. Use one real non-publishing `osgk-release` candidate build for the operator-visible composition. Broader publication, updater, Windows, and Pi-runtime journeys are unchanged and their existing evidence remains applicable unless implementation unexpectedly changes one of their assumptions.

No proof-specific service, fixture framework, or controlled experiment is needed.

## Documentation Plan

- **Knowledge and audience:** Maintainers need the existing release procedure and compatibility promise to remain accurate; users need no new instruction because the supported command and interaction do not change.
- **Canonical owners:** `docs/release-readiness.md` owns the maintainer release procedure, while `openspec/specs/release-readiness/spec.md` owns behavior. The implementation and focused tests own internal parameter names and propagation.
- **Planned changes:** Inspect `docs/release-readiness.md` during implementation. Update it only if the final implementation changes a command, required input, or operator decision; otherwise record it as inspected and unchanged. Do not modify the accepted specification because its current requirements already describe the intended behavior.
- **Consumers and navigation:** No new documentation page or navigation entry is warranted. If the lower-level bundle script retains a direct invocation contract, keep any necessary developer-facing usage beside that script rather than adding an operator path.
- **Verification:** Compare the implemented operator flow with the documented commands and confirm that no new manual predecessor input is imposed on `osgk-release` users.

## Risks / Trade-offs

- **Explicit candidate tags could bypass predecessor discovery** → Resolve the canonical base before branching between prompted and explicit candidate selection, and test both paths.
- **A caller could omit, forge, or locally shadow the predecessor** → Require the remote-derived tag and peeled commit as a pair, verify their local resolution before diffing, and fail with a coded diagnostic before bundle creation.
- **The rename could accidentally change catalog contents** → Compare the complete tag and pre-tag source identity set before and after and retain focused catalog tests.
- **A real Pi delta could stop being detected** → Retain positive matching and negative stale-identity cases against an explicitly supplied predecessor.
- **Canonical identity discovery could add another network lookup** → Parse and reuse the tag and peeled commit from one remote inspection within each release invocation.

## Migration Plan

Implement the rename and predecessor plumbing together. Run focused validation before the real local candidate build. If review finds ambiguous predecessor provenance or a supported entry path that cannot supply it safely, revert the source and test changes together. No installed-project migration, data migration, Pi upgrade, tag operation, or remote cleanup is required.
