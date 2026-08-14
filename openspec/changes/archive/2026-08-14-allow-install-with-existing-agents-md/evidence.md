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

- The reviewed successor is published as `v1.0.1`; no downstream installation
  or plan rebinding was performed by this change.
- Human Acceptance 1 passed after independent Change Review.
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
  correction. Human Acceptance 1 was held pending renewed Change Review.

## Renewed Change Review

### Preflight and scope

- **Entry provenance:** Human direction to complete the change, routed first
  through its unresolved renewed-review gate.
- **Review baseline:** Delivered commit `411ab9a`; bounded correction from the
  two isolated findings recorded against provisional checkpoint `1d511239`.
- **Coverage:** Bounded. Exact changed surfaces and dependent proof are
  reconstructable; protected plan meaning and all unaffected evidence remain
  stable.
- **Stage 1 mode:** Context-integrated, as required for a bounded Change Review
  return. No isolated reviewer was dispatched.
- **Archive applicability:** OpenSpec 1.8.0 reports one `ADDED`
  `toolkit-installation` requirement with four scenarios. It omits or replaces
  no accepted requirement or scenario, and strict selected-change validation
  passes.

### Verification report

| Dimension | Result |
| --- | --- |
| Completeness | PASS — 13/13 CLI-reported tasks complete; one added requirement and four scenarios covered. |
| Correctness | PASS — the tracked regular input is narrowly admitted, original and result identities are bound and verified, existing installations route to upgrade, and unsafe or unrelated collisions remain fail-closed. |
| Coherence | PASS — private execution evidence stays out of the public plan and installed state; implementation follows the reviewed design without expanding the installation or release boundary. |

No critical issue, warning, or suggestion remains from the bounded correction
scope.

### Independent automated evidence rerun

- **Command:** `node --input-type=module -e "import { runChecks } from
  './scripts/release.mjs'; await runChecks(process.cwd());"`
- **Result:** PASS. OpenSpec version, accepted specifications, active changes,
  fast tests, integration tests, and diff integrity all passed. The integration
  tier completed in approximately 50.4 seconds.
- **Direct inspection:** The delivery diff from plan commit `412927c` to
  `411ab9a` matches the added requirement and reviewed design. The exact
  managed result hash is checked immediately after writing, and assessment
  classifies recognized-current state before considering the clean-install
  input exception.

### Publication-state reconciliation

The execution-time statement that delivery created no tag or publication
remains a statement about that execution phase. Fresh local and canonical-ref
inspection during renewed review found annotated tag `v1.0.1` published later
and peeled it to exact delivery commit `411ab9a`. The tag changes neither the
reviewed delivery tree nor the bounded correction result. Its existence makes
the delivery commit immutable and removes release publication as a remaining
future effect, but it does not supply or replace Human Acceptance 1, completion,
archive authority, or downstream-plan rebinding.

### Acceptance readiness

- **Automated Evidence 1:** `passed` — collision admission remains narrow.
- **Automated Evidence 2:** `passed` — managed-block preservation and result
  identity are exact.
- **Automated Evidence 3:** `passed` — distribution and release checks remain
  sound.
- **Human Acceptance 1:** `passed` — on 2026-08-14, after the stable renewed
  Change Review was presented, the owner explicitly responded “Accept installer
  delivery” to the observation that representative existing-project guidance is
  preserved byte-for-byte and only the canonical marked OSGK block is added.

## Completion

- **Authority:** The owner explicitly accepted the reviewed installer delivery
  on 2026-08-14 and had already directed that this change be completed before
  initiating the separately governed CLI proof of concept.
- **Archive transaction:** `openspec archive
  allow-install-with-existing-agents-md --json --yes` succeeded once and moved
  the change to
  `openspec/changes/archive/2026-08-14-allow-install-with-existing-agents-md`.
- **Accepted specification:** `openspec/specs/toolkit-installation/spec.md`
  gained exactly one requirement with four scenarios. No accepted requirement
  or scenario was modified, removed, renamed, retired, or migrated.
- **Transaction follow-up:** Post-archive `git diff --check` identified one
  extra blank line at the accepted specification's EOF; the completion-owned
  formatting defect was removed without changing specification meaning.
- **Validation:** All 16 accepted specifications pass strict OpenSpec
  validation. The archived change is absent from the active changes directory,
  the accepted requirement is present, and the archive is complete.
- **Links and roadmap:** The change contains no Markdown link or image target
  requiring relocation. It is standalone, so completion has no roadmap effect.
- **Remaining limitation:** Completion performs no downstream installation or
  plan rebinding and starts no successor work.
