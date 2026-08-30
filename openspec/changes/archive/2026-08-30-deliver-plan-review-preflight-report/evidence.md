# Delivery evidence

## Change Review Stage 1 status at delivery checkpoint `844a605`

Isolated Stage 1 contradicted Automated Evidence 1, 3, 4, and 6 as recorded,
found Automated Evidence 2 and 5 inconclusive for their full claimed coverage,
and supported Automated Evidence 7 within tested conditions. The narrower
happy-path supplier composition, absence of Plan Review imports, source-level
advisory boundary, clean projection check, strict validation, full test tier,
documentation evaluation, and archive applicability remain valid. Review
Findings 1–5 in `findings.md` own the exact defects and accepted consolidated
correction. The sections below describe the original delivery observations;
their final status must be replaced only after bounded remediation and
independent recheck.

## Automated Evidence 1: OpenSpec fact parity

- **Baseline and suppliers:** OpenSpec `1.8.0` Status and Apply Instructions
  from the same production adapter invocation for
  `deliver-plan-review-preflight-report`.
- **Checks:** `tests/governance-qualification.test.mjs` compares exact supplier
  paths for `changeName`, `schemaName`, `artifactPaths`, `artifacts`,
  `isPlanningComplete`, `actionContext`, `progress`, `tasks`, `state`, and both
  `root.path` identities. The production invocation reported all 17 fields as
  facts and retained the complete nested capability path.
- **Expected / actual:** Every exposed Status or Apply value is copied exactly,
  with opaque objects and arrays retained; focused known answers and the real
  invocation passed.
- **Source identity:** Bare `openspec` resolved through the admitted OSGK
  preflight to `@fission-ai/openspec@1.8.0` in repository
  `/home/ubuntu/Dev/openspec-governance-kit`.
- **Limitation:** This establishes parity only for the exposed deterministic
  fields, not all OpenSpec behavior or substantive Plan Review parity.

## Automated Evidence 2: OSGK preflight composition

- **Baseline and supplier:** Existing
  `.openspec-kit/bin/openspec-preflight.mjs` success and failure fixtures.
- **Checks:** The adapter source invokes that executable once and preserves its
  runtime, Doctor, schema, templates, identities, command identity, and
  structured failure diagnostic. Focused qualification tests and the existing
  `tests/openspec-preflight.test.mjs` suite cover healthy, unhealthy,
  malformed, provenance-mismatch, and executable-drift paths.
- **Expected / actual:** No recreated preflight rule or fallback exists; the
  focused and existing preflight tests passed.
- **Limitation:** This proves composition of delegated preflight facts and
  diagnostics, not correctness or usefulness of the new structural rules.

## Automated Evidence 3: Plan Review remains authoritative

- **Baseline:** Existing Plan Review, reviewer-profile, lifecycle ownership,
  and documentation-writing contracts.
- **Checks:** `tests/governed-review-selection.test.mjs`,
  `tests/fresh-reader-conditional.test.mjs`,
  `tests/openspec-documentation.test.mjs`, and architecture assertions with
  report-valid, absent-by-construction, blocker, and conflict fixtures.
- **Expected / actual:** No Plan Review consumer imports qualification code;
  existing workflows still own entry, rigor, reviewer selection, findings,
  dispositions, correction routing, stability, and stops. All checks passed.
- **Limitation:** Availability does not prove agents will use the optional
  report or that it improves review outcomes.

## Automated Evidence 4: exact v1 known answers

- **Setup:** Fixture-controlled suppliers, temporary planning artifacts, and
  frozen observation time `2026-08-30T00:00:00.000Z`.
- **Checks:** All 17 admitted fields; exact result and source keys; supported,
  absent, malformed, ambiguous, and unsupported reviewer values; missing
  headings; incomplete planning; the three conflict comparisons; command
  failure; invalid request; unsupported contract versions; cached/replayed
  supplier-input rejection; class counts; attention flag; diagnostics; and
  byte-identical serialization.
- **Expected / actual:** `fact`, `unknown`, `conflict`, and
  `deterministic_blocker` mappings, summaries, provenance, and zero/nonzero
  behavior matched the frozen contract. The focused qualification suite passed
  12/12.
- **Limitation:** Fixture known answers establish implementation correctness
  under represented conditions, not real-world usefulness or burden reduction.

## Automated Evidence 5: read-only advisory boundary

- **Baseline:** Git porcelain-state SHA-256 before the real documented
  invocation: `c771c120683819017809a9cd8f553952f1ce63ecbb72d390a3b012c61c6fe0d2`.
- **Checks:** Run the production adapter on this active change; compare the
  post-invocation Git status hash; inspect dependency direction and mutation,
  dispatch, persistence, Git, and alternate-policy imports across adapter,
  probes, policy, report, and CLI.
- **Expected / actual:** The post-invocation hash was identical; the command
  returned 17 facts, zero diagnostics, `advisory: true`, and exit 0. Source
  inspection found no project/external mutation, lifecycle transition,
  dispatch, authority result, persistent state, or other lifecycle policy.
- **Limitation:** The state comparison covers repository state and the
  admitted local command boundary; it cannot prove absence of every possible
  future misuse.

## Automated Evidence 6: one reproducible rule owner

- **Baseline:** Plain-language source manifest
  `.openspec-kit/config/governance-qualification/rules.json` and its exact
  canonical source anchors.
- **Checks:** Validate schema and source owners; generate normalized JSON and
  Markdown twice; run `--check`; introduce controlled catalog drift in a test;
  simulate an unreadable source owner; compare supported reviewer values with
  the profile standard; reject unknown fields, duplicate IDs, unsupported
  operation/version, missing anchors, the historical four-category taxonomy,
  and programmable-expression fields.
- **Expected / actual:** Generation was byte-identical; check mode rejected
  drift; source-owner mismatch and invalid manifests failed; one canonical
  bounded rule owner remained. All focused checks passed.
- **Limitation:** Reproducibility does not establish the human usefulness of
  every explanation.

## Automated Evidence 7: installed entry and repository integration

- **Entry observation:** Starting from
  `.openspec-kit/docs/governance-qualification.md`, the documented production
  command ran against this change and emitted a valid v1 report with 17 facts,
  no diagnostics, and exit 0. Fixture-owned missing-object and invalid explicit
  reviewer cases emitted explainable deterministic blockers with their exact
  source observations and nonzero status semantics.
- **Documentation evaluation:** In-context evaluation confirmed progressive
  order, single-owner links, advisory boundaries, troubleshooting, shadow
  qualification, and audience-appropriate navigation. An isolated Fresh
  Reader found one rollback-route defect; the accepted correction and bounded
  rerun are recorded in `findings.md`, and the rerun returned no findings.
- **Repository checks:** Generated-projection check, focused link/structure
  suites, distribution boundary and toolkit synchronization, strict OpenSpec
  validation, direct eight-`ADDED` archive-applicability inspection, full
  `node --test tests/*.test.mjs`, and `git diff --check`. The first full run
  passed 181/182 and correctly exposed the missing test-inventory entry; that
  validation-support correction was included. The final full run passed
  183/183; strict OpenSpec validation, the generated-projection check, Apply
  progress at 24/24, and `git diff --check` also passed.
- **Rollback inspection:** The guide routes removal through an authorized
  governed change and prohibits manual deletion of installed kit paths;
  existing Plan Review and OpenSpec commands have no dependency on the new
  capability.
- **Limitation:** One safe production success plus represented blocker cases
  establishes integration, not overall Plan Review parity or superiority.

## Documentation writing evaluation

- **Audience and task:** Installed-project owners and agents invoking and
  interpreting one advisory structural report.
- **In-context result:** The maintained guide leads with the accomplishable
  task, presents inputs and result meanings before troubleshooting, keeps rule
  detail in one generated catalog, links canonical owners, and does not copy
  OpenSpec or Governance procedure.
- **Independent reading:** Required because the installed guidance is
  materially new and its authority boundary must work without authoring
  context. Requested `gpt-5.6-terra`, reasoning `low`; actual runtime identity
  was unavailable. One medium finding was accepted and corrected; the bounded
  rerun returned no findings.
- **Rerun decision:** No further rerun is required unless the reader task,
  routing/authority, safety/stop meaning, relationships, or a substantial
  passage changes.

## Human Acceptance 1: passed with feedback

After independent Change Review, the owner inspected a successful report and
an actual fixture-generated missing-object report with every value and source
explained. The owner found the report was not human readable or independently
verifiable without agent validation and explicitly instructed, “I waive ha.”
The owner initially waived acceptance because the raw report was presented as
the review surface. After inspecting the intended generated catalog and usage
guide, the owner explicitly concluded that the catalog passes Human Acceptance
with feedback. The known limitation is
that delivery has not demonstrated a usable owner-facing per-run inspection
surface; the generated Markdown projection explains the static rule contract,
not the values and conclusions of one report. Delivery does not establish
overall Plan Review parity or superiority, usefulness, burden reduction,
retention, promotion, or a decision under Roadmap Item 3.

## Bounded remediation evidence

- **Automated Evidence 1:** Direct known-answer assertions cover all 17 public
  fields, every Status and Apply value, and all identity observations. The
  production adapter also returns all 17 fields.
- **Automated Evidence 2:** A failing OSGK preflight fixture preserves its
  diagnostic while dependent observations become `unknown`; upstream
  preflight tests remain in the full suite.
- **Automated Evidence 3:** No existing Plan Review or OpenSpec consumer
  imports the report, and existing workflow/profile integration tests pass.
  No untested consumer or report-variant claim is made.
- **Automated Evidence 4:** Focused checks cover exact public bytes and key
  order, values and types, result mapping, malformed/missing comparisons,
  duplicate reviewer sections, pre-supplier request rejection, replayed input
  rejection, diagnostics, exits, and represented known answers.
- **Automated Evidence 5:** Production is compared against a Git status hash;
  success and failure fixture files are compared byte-for-byte. No external
  system is admitted.
- **Automated Evidence 6:** Two actual generations are byte-identical; JSON and
  Markdown drift are detected; supplier, check, reviewer, public-field,
  inventory, and source-anchor mutations fail validation.
- **Automated Evidence 7:** The full suite, strict OpenSpec validation,
  projection check, Apply status, production invocation, documentation
  evaluation, and diff hygiene are rerun after remediation.

The catalog precedence reread used the requested Terra-low Fresh Reader and
returned no findings after correction. These checks establish represented
implementation and integration facts, not parity, superiority, usefulness,
burden reduction, retention, promotion, or owner acceptance.

### Final remediation verification

The focused qualification suite passed 17/17 and the full repository suite
passed 188/188. Strict OpenSpec validation, generated-projection check, and
`git diff --check` passed; Apply reports 24/24 tasks complete. The final real
production invocation exited 0 with 17 facts, zero diagnostics, and
`attentionRequired: false`. Its before/after Git-status SHA-256 was identical:
`be9de547c7b2ae45e2ccccad89af081fd179a293f23c1ffd2d4a039c90d15467`.

## Subsequent Human Acceptance observation

The owner inspected the intended human-facing usage guide and generated
catalog rather than the raw JSON. The observation found that the two machine
names in each heading are unexplained, the prose is not sufficiently clear,
the catalog does not explain how each data point is ultimately used, “Rule
catalog” conflicts with the intended distinction between qualified facts and
future agent instructions, and the Shadow qualification contract is unclear.

This evidence supersedes the earlier waiver. Human Acceptance 1 is `passed
with feedback`; the accepted feedback remains planned remediation and does not
invalidate the pass. The underlying automated machine-contract evidence
remains supported within its tested conditions.

### Delivery success assessment

The delivery was technically successful within automated conditions: the
focused suite passed 17/17, the repository suite passed 188/188, strict
OpenSpec validation and generated-drift checks passed, and the production
adapter emitted 17 facts with zero diagnostics without changing repository
state. It was not successful as a complete owner-visible outcome: Human
Acceptance did not pass, the owner found the intended human surfaces unclear,
and the catalog did not communicate its fact-definition role. The result is
therefore a working machine capability with an unfulfilled human usability
outcome, not a fully successful change.

## Human-surface remediation evidence

- The generated document is now titled “Governance qualification fact
  catalog” and uses descriptive headings. Every entry separately labels its
  stable fact-definition ID and report field, then states meaning/rationale,
  provenance, value shape, structural outcomes, response, limitation, and
  excluded decisions.
- The public v1 report retains `ruleId`, and the generated compatibility path
  remains unchanged. Focused tests prove both compatibility facts and prove
  that the human catalog does not claim automatic Plan Review consumption.
- The usage guide now presents future shadow checks in actor-and-time order,
  requires a fresh direct-source comparison, defines all three classifications
  and permitted evidence, states stop conditions, and bounds Roadmap Item 3's
  non-authorizing use.
- In-context writing evaluation found the revised structure direct and
  lifecycle-neutral. A bounded Terra-low Fresh Reader check returned no
  findings for the fact identifiers, fact/rule boundary, or shadow workflow.
- Focused qualification tests passed 18/18; the full repository suite passed
  189/189; generated-projection check and `git diff --check` passed.

These observations supersede the prior owner-facing usability limitation for
the corrected surfaces while preserving Human Acceptance 1 as `passed with
feedback` and preserving all limitations on value, promotion, and authority.

### Final corrected-delivery verification

The focused suite passed 18/18 and the full repository suite passed 189/189.
Strict OpenSpec validation, generated-projection check, and diff hygiene
passed. OpenSpec Apply reports 28/28 and `all_done`. A fresh production
invocation returned 17 facts, zero diagnostics, exit 0, and an advisory
summary; its before/after Git-status SHA-256 remained identical at
`8fa3b092abf7e39b569935674913659b4d4c17e5ea2b91e6cda3bd97a87ccac0`.
Bounded Change Review found no remaining issue. Human Acceptance 1 remains
`passed with feedback`, and the accepted feedback is now implemented.

## Completion result

- **Guard:** OpenSpec preflight was ready; planning and all four artifacts were
  complete; Apply reported 28/28 and `all_done`; Automated Evidence 1–7 and
  Human Acceptance 1 had honest terminal results; bounded Change Review had no
  remaining finding; checkpoint `c0bd4df` was clean and trusted.
- **Specification synchronization:** The OpenSpec 1.8 archive transaction
  created accepted capability `governance-action-qualification` with eight
  added requirements, zero modifications, removals, or renames.
- **Archive:** The same structured transaction moved the active change to
  `openspec/changes/archive/2026-08-30-deliver-plan-review-preflight-report`.
  No archive warning was returned.
- **Links:** The archived proposal's roadmap link was rebased for its new
  location; internal proposal, design, and delta links remain relative within
  the archived directory.
- **Roadmap:** Item 2 is Done, its change link targets the archive, Item 3 is
  Ready, and the pointer names `change-initiate` for Item 3 without starting
  successor work.
- **Final validation:** Strict validation passed all 19 active accepted
  specifications; focused qualification tests passed 18/18; the complete
  repository suite passed 189/189; generated-projection check, archived-link
  inspection, and `git diff --check` passed.
