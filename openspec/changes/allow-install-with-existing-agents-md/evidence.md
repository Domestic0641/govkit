# Execution Evidence: allow-install-with-existing-agents-md

## Delivery

- `.openspec-kit/bin/toolkit-sync.mjs` qualifies only tracked regular root
  `AGENTS.md` as the private input to clean-install's managed-block operation.
- The original blob and exact planned result SHA-256 are derived during
  assessment and bound to the managed-block operation in the private execution
  payload. Apply verifies the input immediately before mutation and the result
  immediately afterward; public plan and installed state gain no field.
- Existing, partial, duplicate, or malformed markers; links; Git transforms;
  and every unrelated collision remain fail-closed.
- `tests/toolkit-sync.test.mjs` covers newline/no-newline, Unicode,
  multi-section, marker, symlink, transform, and unrelated collision cases.
- `tests/osgk-bootstrap.test.mjs` exercises repository-root bootstrap through
  approved apply and verified checkpoint in a disposable Git project with
  tracked project instructions.

## Automated Evidence 1: Collision admission remains narrow

- **Commands:** `node --test tests/toolkit-sync.test.mjs`; focused integration
  rerun through the release integration tier.
- **Result:** PASS. Qualified tracked root instructions advance. Marker,
  symlink, transform, and `openspec/config.yaml` collision cases stop with the
  expected fail-closed errors.

## Automated Evidence 2: Managed-block preservation is exact

- **Commands:** `node --test tests/toolkit-sync.test.mjs
  tests/osgk-bootstrap.test.mjs`.
- **Result:** PASS. Four byte patterns remain the exact installed-file prefix,
  followed only by the defined separator and canonical block. Repository-root
  bootstrap produces a clean verified checkpoint and one approval.

## Automated Evidence 3: Distribution and release readiness remain sound

- **Commands:** release check matrix through `runChecks`; explicit integration
  tier; `node --test tests/distribution-boundary.test.mjs`; `openspec validate
  --all --strict`; `git diff --check`.
- **Result:** PASS. OpenSpec 1.8.0, accepted specs, the active change, fast and
  integration tests, distribution boundary, and whitespace checks pass.
- **Version recommendation:** Patch successor `v1.0.1`; this is a compatible
  correction to documented installation behavior. No tag was created and no
  publication or downstream installation occurred.

## Documentation Decision

Existing user guidance already promises installation into an existing clean
project and project-owned root instructions, so no user document needed a
behavioral rewrite. The accepted delta is the durable correction contract.

## Limitations And Acceptance

- The downstream Dagster migration remains blocked until a reviewed successor
  release is explicitly accepted and published, then its plan is rebound.
- Human Acceptance 1 is pending independent Change Review.
- No push, tag, release publication, deployment, downstream mutation, or
  recovery was performed.

## Change Review Correction

- Isolated Stage 1 found two blocking defects at checkpoint `1d511239`: the
  planned merged-file identity was not bound during assessment, and marker
  qualification ran before recognized-current classification.
- The bounded Change Execute correction binds and verifies the private result
  identity, strips it from public operations, restores classification
  precedence, and adds regression assertions for both behaviors.
- Focused engine and repository-root bootstrap tests pass 20/20 after the
  correction. Human Acceptance 1 remains pending renewed Change Review.
