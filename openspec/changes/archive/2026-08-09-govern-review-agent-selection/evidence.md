# Execution evidence

## Execution admission

- **Run:** `govern-review-agent-selection` execution.
- **Reviewed-plan checkpoint:** `14141a57f188ed1018f202be41d6fc7d1eccfc0e`.
- **Starting commit:** `07e66bc4c1b5913a06d64dc0b18cad4cf9f535ef`.
- **Runtime:** `/home/ubuntu/.hermes/node/lib/node_modules/@fission-ai/openspec/bin/openspec.js`, `@fission-ai/openspec@1.8.0`.
- **Admission result:** existing-change preflight passed on 2026-08-09. Doctor was healthy with no reported status entries; the `spec-driven` schema and all package templates matched the compatibility contract.
- **Overlap boundary:** the active `strengthen-project-exploration` change owns its own artifacts. This run must not mutate that change; repository-wide diagnostics remain attribution-limited where its known work affects them.

## Admission-waiver history

This change's initial scaffold was created under the approved one-time
new-change scaffold exception described by the reviewed plan. It was not an
ordinary existing-change admission and is recorded as **waived**, not passed.
Its replacement criterion is this delivery's bootstrap-safe admission: a
future new change must pass bootstrap admission before scaffolding and then
pass ordinary existing-change admission before its first planning-artifact
mutation. Bootstrap admission must not be reused for later mutations.

## Automated Evidence 1 — bounded routing

- **Claim:** bounded Stage 1 never dispatches an isolated reviewer; qualifying automatic complete passes retain their proportional routing.
- **Method:** focused relationship-aware Roadmap Develop, Plan Review, and Change Review tests.
- **Command:** `node --test tests/governed-review-selection.test.mjs`.
- **Result:** passed 5/5. Relationship-aware assertions cover Roadmap Develop,
  Plan Review, and Change Review human entry, bounded non-dispatch, automatic
  Verification, higher-rigor complete-pass isolation, and unbounded stops.
- **Limitation:** tests prove the supported workflow contract, not future harness behavior.

## Automated Evidence 2 — internal dispatch boundary

- **Claim:** automatic isolated Stage 1 uses exactly one internal subagent, never another harness or agent CLI; unavailable internal dispatch returns a frozen manual packet.
- **Method:** focused dispatch, fallback, packet-return, and launch-canary tests.
- **Command:** `node --test tests/governed-review-selection.test.mjs`.
- **Result:** passed. Each review workflow requires exactly one internal
  subagent, forbids cross-harness/agent-CLI launch, returns a frozen manual
  packet when unavailable, and validates returned identity and output shape.
- **Limitation:** a host's reported actual configuration remains evidence rather than an inferred fact.

## Automated Evidence 3 — deterministic selection

- **Claim:** every Codex producer row selects the approved in-family reviewer, never `max`, and always selects Terra/low for a fresh reader.
- **Method:** exhaustive mapping tests.
- **Command:** `node --test tests/governed-review-selection.test.mjs`.
- **Result:** passed. The parser recovered all twelve authoritative rows; every
  reviewer remained in-family, every xhigh row stayed xhigh, no selected cell
  used `max`, and every reader was Terra/low.
- **Limitation:** this delivery claims no mapping for an unsupported harness.

## Automated Evidence 4 — isolated Preflight configuration

- **Claim:** only automatic Preflight that selects isolated Stage 1 resolves
  the current presiding configuration; non-isolated review and universal
  declarations do not. An unambiguous current value selects the reviewer even
  when earlier transitions exist, while unavailable or conflicting current
  state fails closed.
- **Method:** declaration, ownership, routing, packet, transition, mismatch,
  failure, and privacy fixtures.
- **Commands:** `node --test tests/governed-review-selection.test.mjs
  tests/codex-current-config.test.mjs`.
- **Result:** passed 10/10. Governance and all eight declaration projections
  omit Producer. The review standard owns conditional timing; the profile
  standard alone owns the Codex command and mapping. Human and
  context-integrated paths perform no lookup. Automatic isolated Preflight
  selects from the unambiguous current value, treats earlier transitions as
  diagnostic, freezes packet identity, and preserves selected, requested, and
  actual reviewer records.
- **Helper behavior:** `node .openspec-kit/bin/codex-current-config.mjs`
  resolves the active rollout by filename, parses only allowlisted
  `turn_context` timestamp, model, and reasoning-effort fields, deduplicates
  effective transitions, and returns structured current configuration.
  Missing thread/home, no match, multiple matches, malformed JSONL, missing
  fields, unsupported shape, and conflicting latest context fail closed with
  structured diagnostics.
- **Privacy result:** prompt, response, reasoning, credential/token, thread-id,
  and source-path canaries are not emitted.
- **Real-use result:** execution admission reported current effective
  `gpt-5.6-sol/medium`; the helper also reported earlier Terra/high and
  Sol/medium transitions as diagnostic facts. Selection uses the current
  Sol/medium value rather than forming a mixed row.
- **Historical observation:** the earlier delivery spanned Terra/high and
  Sol/medium. Under the corrected contract that history remains evidence about
  the thread, not an isolated-review selection input.
- **Limitation:** Codex rollout JSONL is host-private rather than a documented
  stable API. The helper feature-detects required fields and fails closed on
  drift; it does not silently use `config.toml` as actual thread evidence.

## Automated Evidence 5 — two-stage preflight

- **Claim:** bootstrap admission is exact and read-only for a new name, and ordinary admission follows scaffold creation before substantive mutation.
- **Method:** focused preflight fixtures, including malformed contracts, collision rejection, invalid upstream scaffold, call absence, and normal admission after scaffold.
- **Commands:** `node --test tests/openspec-preflight.test.mjs`; real temporary-
  repository sequence using `openspec init`, bootstrap admission for
  `bootstrap-real-use`, rejected upstream scaffold for `Invalid Name`, valid
  scaffold creation, and ordinary admission.
- **Result:** focused fixtures passed. The real OpenSpec 1.8.0 sequence reported
  bootstrap `ready`, explicitly skipped change-dependent checks, rejected the
  invalid name without a change directory, created only the valid scaffold,
  and then reported existing-change admission `ready`.
- **Real-use location:** `/tmp/osgk-bootstrap-real-Y3HRPr` (temporary evidence,
  not a project dependency).
- **Limitation:** upstream OpenSpec remains the authority for change-name syntax.

## Automated Evidence 6 — package integrity

- **Claim:** the distributable kit, managed block, documentation, encoding, specs, and scoped diff remain coherent.
- **Method:** strict validation, parity, link, terminology, UTF-8, fresh-reader, and diff checks.
- **Commands:** `node --test tests/*.test.mjs`; `openspec validate
  govern-review-agent-selection --strict`; `openspec validate --all --strict
  --json`; direct accepted-scenario comparison for every MODIFIED requirement;
  changed-Markdown local-link and strict UTF-8 checks; `git diff --check`; and
  scoped generated-skill, roadmap, and accepted-spec diff checks.
- **Result:** the corrected full suite passed 64/64, including
  distribution-boundary and
  managed-block parity tests. Strict validation passed for this change. All
  twelve MODIFIED requirements preserved every accepted scenario title; the
  change exposes thirteen deltas in total. The seven Markdown files changed by
  the helper correction had no broken local targets and passed strict UTF-8
  decoding. The scoped
  diff and whitespace checks passed, with no generated `openspec-*` skill,
  roadmap, or accepted-spec mutation.
- **Fresh-reader profile:** selected and requested `gpt-5.6-terra/low`; actual
  model and reasoning were not exposed and remain recorded as unavailable.
  The read-only reader found no material documentation issue and confirmed the
  declaration/footer boundary, sole selection authority, bounded human-entry
  rule, internal-dispatch/manual-packet boundary, fixed reader contract, and
  two-stage bootstrap sequence. No fallback was used.
- **Correction fresh-reader:** selected and requested
  `gpt-5.6-terra/low`; actual model/reasoning was not exposed. The reader found
  no material issue and correctly recovered when to run the helper, its
  output/privacy and failure contracts, carried-evidence preservation, and the
  mixed-producer fail-closed consequence. No fallback was used.
- **Repository-wide limitation:** `openspec validate --all --strict --json`
  reported 14 of 15 items valid and failed only for the unrelated active
  `strengthen-project-exploration` change, whose four MODIFIED capability
  blocks omit accepted scenarios. This run neither attributes those defects
  to this delivery nor mutates that change.
- **Fresh-reader limitation:** the restricted reader did not perform lifecycle
  review, runtime execution, link tooling, history inspection, or actual-model
  telemetry; those checks remain separately evidenced above.

## Human Acceptance 1 — owner acceptance

- **Decision:** after independent Change Review and any remediation, the owner inspects the selection table and representative complete-pass, bounded-correction, manual-fresh-session, and unavailable-subagent behavior.
- **Status:** satisfied explicitly by the owner on 2026-08-09 after stable
  whole-delivery Change Review. This acceptance is recorded rather than
  inferred and remains distinct from lifecycle completion.

## Review correction dependency

Feedback Item 2 initially invalidated Automated Evidence 4's completeness
claim. The implemented helper, focused 4/4 fixtures, real-use result, full
64/64 suite, documentation fresh-reader pass, strict validation, applicability,
links, UTF-8, distribution parity, and scoped-diff checks now restore Automated
Evidence 4 and the affected portion of Automated Evidence 6. Automated Evidence
1–3 and 5 remained reliable throughout. Human Acceptance 1 remains pending.

The Change Update preserved all three accepted scenarios in the corrected
`State declarations use the canonical point-form presentation` requirement and
adds seven helper/snapshot scenarios. Strict validation and `git diff --check`
pass; `skip_specs` remains absent because the correction changes governed
behavior. The implementation checkpoint and helper evidence remain pending.

Bounded Plan Review independently confirmed that comparison, selected
context-integrated Verification, found no material defect, and declared the
corrected plan stable. Change Execute has now supplied and validated the helper
implementation and proof.

Bounded Change Review composed upstream Verify against correction checkpoint
`637fd17` and corrected-plan baseline `a3c3b8b`. It confirmed 23/23 tasks,
complete implementation of all seven helper/snapshot scenarios, coherent
design adherence, and no material finding. Feedback Item 2 is resolved. This
bounded pass does not replace the original whole-delivery isolated/manual
Stage 1 or imply Human Acceptance 1.

## Preflight-only Producer correction dependency

Feedback Item 3 invalidates the delivered universal declaration field,
mutation-boundary snapshot guidance, mixed-producer selection stop, and the
corresponding portions of Automated Evidence 4 and Automated Evidence 6. It
preserves the helper's demonstrated current-context resolution and privacy
allowlist, the complete reviewer table, routing and dispatch evidence,
bootstrap evidence, and all unrelated claims. Corrected proof must establish
that only automatic isolated Preflight performs current-configuration lookup,
that non-isolated paths do not, that an unambiguous current value remains
selectable despite earlier diagnostic transitions, and that missing or
conflicting current state still stops safely. Human Acceptance 1 remains
pending after remediation and independent Change Review.

Change Update ran the installed OpenSpec 1.8.0 existing-change preflight,
confirmed complete `spec-driven` planning status, passed strict validation
1/1, and reduced the delta inventory from thirteen to twelve by removing the
now-unneeded governed-work delta. Direct comparison confirms that the changed
governed-review profile-interface requirement preserves all six accepted
scenario titles and adds nine corrected-plan scenarios. The removed
governed-work delta leaves the accepted declaration requirement and all three
of its scenarios unchanged. `skip_specs` remains absent and `git diff --check`
passes. No implementation proof is claimed for Tasks 8.1-8.4.

Bounded Plan Review Finding 1 identified one declaration-ownership sentence
inside the governed-review delta. The embedded Change Update replaced it with
a review-owned dependency rule and invalidated no evidence or acceptance
obligation beyond the same Feedback Item 3 scope.

Plan Review re-ran the exact-version preflight and strict validation after the
embedded correction. The plan remained complete and strict validation passed
1/1. Direct archive-applicability comparison again found all six accepted
profile-interface scenarios in the governed-review delta plus nine new
scenarios; the accepted governed-work declaration remains untouched. Scoped
diff and whitespace checks passed. Verification found the corrected proposal,
design, requirement, Tasks 8.1-8.4, documentation ownership, proof plan, and
records coherent. Automated Evidence 4 and the affected part of Automated
Evidence 6 remain explicitly pending implementation; Human Acceptance 1
remains pending after Change Review.

## Preflight-only Producer remediation evidence

- **Implemented tasks:** 8.1-8.4.
- **Focused proof:** the combined reviewer-selection and Codex-helper suite
  passed 10/10.
- **Full proof:** `node --test tests/*.test.mjs` passed 65/65, including
  distribution-boundary, managed-block parity, documentation links, bootstrap,
  archive-transaction, and all prior workflow checks.
- **OpenSpec:** exact-version admission passed; strict validation for
  `govern-review-agent-selection` passed 1/1. Repository-wide strict validation
  reported 14/15 valid and failed only on the previously attributed
  out-of-scope `strengthen-project-exploration` scenario omissions.
- **Archive applicability:** the governed-review profile-interface delta
  preserves all six accepted scenarios and adds nine coherent scenarios. The
  governed-work delta remains absent, preserving its accepted declaration and
  all three scenarios unchanged.
- **Documentation and package checks:** distribution and managed-block parity,
  local links, strict UTF-8 decoding for changed Markdown, helper syntax,
  scoped names/diff, and `git diff --check` pass. No generated `openspec-*`
  skill, roadmap, accepted specification, acceptance, archive, push, or
  publication surface changed.
- **Fresh-reader profile:** selected and requested `gpt-5.6-terra`/low; actual
  model and reasoning were not exposed and remain unavailable. The read-only
  reader found no material issue and correctly reconstructed conditional
  automatic-isolated lookup, current-value selection, ownership, failure and
  manual-packet routes, and non-isolated non-lookup. No fallback was used.
- **Fresh-reader limitation:** restricted runtime passages only; no lifecycle
  review, helper execution, configuration telemetry, history inspection, or
  broader repository assessment.
- **Acceptance:** Automated Evidence 4 and the affected portion of Automated
  Evidence 6 are restored. Human Acceptance 1 and lifecycle acceptance remain
  pending Change Review and the owner.

## First whole-delivery isolated Change Review evidence

- **Review target:** the complete first delivery from starting base
  `07e66bc4c1b5913a06d64dc0b18cad4cf9f535ef` through checkpoint `1564e59`,
  including all 27 tasks and every later correction. The target had no prior
  whole-delivery review baseline, so automatic Preflight recorded `new`
  coverage and isolated Stage 1.
- **Producer and reviewer:** conditional Preflight resolved current Codex
  `gpt-5.6-sol`/medium immediately before packet freeze. Selection and request
  were `gpt-5.6-sol`/high; the reviewer reported actual
  `gpt-5.6-sol`/high. Earlier Terra/high -> Sol/medium transitions were retained
  only as diagnostics.
- **Reviewer result:** completeness 27/27; correctness has one blocking
  human-first-result coverage contradiction and one material wrong-type
  structured-diagnostic gap; coherence is otherwise stable. The reviewer made
  no writes and found the delivery not ready for Human Acceptance 1.
- **Commands:** exact-version preflight; OpenSpec Status and Apply
  Instructions; `node --test tests/governed-review-selection.test.mjs
  tests/codex-current-config.test.mjs`; `node --test
  tests/openspec-preflight.test.mjs`; `node --test tests/*.test.mjs`;
  `openspec validate govern-review-agent-selection --strict`; repository-wide
  strict validation; direct accepted-scenario comparison; `git diff --check`;
  and `git show --check 1564e59`.
- **Results:** focused reviewer/helper 10/10, focused preflight 19/19, full
  65/65, and strict change validation 1/1 passed. Eleven MODIFIED requirements
  omit no accepted scenario title and one requirement is added; `skip_specs`
  is correctly absent. Repository-wide validation remains 14/15 only because
  of the attributed out-of-scope `strengthen-project-exploration` failure.
- **Limitation:** passing structural and behavioral checks did not detect the
  semantic scenario contradiction or wrong-typed structured-value path. Human
  Acceptance 1 cannot replace those corrections and remains pending.

## Whole-delivery findings correction dependency

Whole-delivery Findings 1–2 invalidate the affected human-first-result routing
assertions and Automated Evidence 5's malformed-contract completeness claim.
The corrected plan requires the three lifecycle projections to retain `new`
coverage under context-integrated human entry and requires OpenSpec preflight
to reject wrong-typed structured containers and scalars with an exact-path
`contract_mismatch`. Tasks 9.1–9.4 must restore that proof through focused and
full tests, strict validation, archive applicability, and scoped diff checks.
All unaffected evidence remains reusable; Human Acceptance 1 remains pending.

Bounded Plan Review independently confirmed `bounded` coverage and
Verification rigor, used context-integrated Stage 1 without Producer lookup or
isolated dispatch, and found the corrected plan stable. Strict validation and
archive-applicability comparison pass; `skip_specs` remains absent. Automated
Evidence 5 and affected routing assertions remain implementation-pending under
Tasks 9.1–9.4, and Human Acceptance 1 remains pending the originating Change
Review.

## Whole-delivery findings remediation evidence

- **Implemented tasks:** 9.1–9.4.
- **Behavior:** human first-result projections for Change Review, Plan Review,
  and Roadmap Develop now retain `new` coverage while Stage 1 remains
  context-integrated. OpenSpec preflight validates structured types before
  required-path traversal and downstream use.
- **Wrong-type fixtures:** Doctor status, List changes, Schemas root, schema
  artifacts, and Templates proposal values fail with `contract_mismatch` at
  `doctor:status`, `list:changes`, `schemas:$`, `schemas:0.artifacts`, and
  `templates:proposal` respectively. No case falls through to generic
  `preflight_error`.
- **Focused proof:** combined Codex-helper, governed-review, and OpenSpec
  preflight tests pass 30/30.
- **Full proof:** `node --test tests/*.test.mjs` passes 66/66, including all
  distribution, managed-block, documentation, bootstrap, archive, and prior
  workflow checks.
- **Validation:** real exact-version OpenSpec admission, helper and test syntax,
  strict change validation, archive-applicability comparison, scoped diff,
  and `git diff --check` pass. Repository-wide strict validation retains only
  the attributed out-of-scope `strengthen-project-exploration` failure.
- **Acceptance:** Automated Evidence 5 and the affected routing assertions are
  restored. Human Acceptance 1 and lifecycle acceptance remain pending the
  originating whole-delivery Change Review and owner.

Bounded Change Review composed upstream Verify against corrected-plan
checkpoint `1b2a5f7` and remediation checkpoint `6e6ac24`. It confirmed 31/31
tasks, complete coverage of the three corrected lifecycle projections and five
wrong-type failure paths, coherent design adherence, and no critical, warning,
or suggestion item. The earlier isolated whole-delivery findings are resolved;
all Automated Evidence labels are satisfied. Human Acceptance 1 remains the
only pending gate and must be decided explicitly by the owner.

## Owner-selected Producer correction dependency

The owner explicitly satisfied Human Acceptance 1 and then authorized one
additional correction: if automatic isolated Preflight cannot identify a
supported current Producer, ask the owner which exact supported model and
reasoning row to use. The answer must be recorded as owner-provided,
selected-only, and non-actual; helper diagnostics remain unchanged, and no
static or historical value may be inferred. Tasks 10.1–10.4 must implement and
prove the prompt, validation, record, and non-isolated non-prompt boundaries.
Human Acceptance 1 remains satisfied; lifecycle acceptance awaits correction
review.

Bounded Plan Review confirmed Verification rigor and context-integrated Stage
1 without Producer lookup or isolated dispatch. It found the owner-choice
fallback coherent, archive-applicable, and Apply-ready: helper failure remains
truthful, one exact supported model/reasoning row is required, invalid answers
stay stopped, and non-isolated paths never prompt. Strict validation passes;
Human Acceptance 1 remains satisfied while Tasks 10.1–10.4 await execution.

## Owner-selected Producer remediation evidence

- **Implemented tasks:** 10.1–10.4.
- **Focused proof:** governed-review and Codex-helper suites pass 10/10. They
  establish automatic-isolated prompting after failed lookup, exact supported
  model/reasoning input, owner-provided selected-only non-actual labeling,
  invalid-answer stops, preserved helper diagnostics, non-isolated non-prompt,
  and selected/requested/actual records.
- **Full proof:** `node --test tests/*.test.mjs` passes 66/66, including
  distribution-boundary and managed-block parity.
- **Validation:** strict change validation passes 1/1; governed-review archive
  applicability preserves all accepted scenarios; UTF-8 and
  `git diff --check` pass. Repository-wide validation remains 14/15 only for
  the previously attributed out-of-scope `strengthen-project-exploration`
  omissions.
- **Fresh reader:** requested `gpt-5.6-terra`/low; actual configuration was not
  exposed. The reader found no material ambiguity or harmful duplication and
  reconstructed trigger, exact question, truthful record, resume condition,
  invalid-answer stop, ownership, and non-isolated boundary. No fallback was
  used.
- **Acceptance:** Human Acceptance 1 remains explicitly satisfied. Automated
  Evidence 4 is restored for the new owner-choice path; lifecycle acceptance
  awaits the originating Change Review.

Bounded Change Review composed upstream Verify against corrected-plan
checkpoint `bce6819` and remediation checkpoint `6b5586b`. It confirmed 35/35
tasks, complete owner-choice failure-path coverage, coherent ownership without
duplicated workflow procedure, and no material finding. Automated Evidence
1–6 passes and Human Acceptance 1 remains explicitly satisfied. The delivery
is acceptance-ready; Change Complete still requires its own explicit owner
invocation and guards.

## Completion and archive evidence

- **Authority and guard:** the owner invoked completion with “complete.” on
  2026-08-09 after Human Acceptance 1 was explicitly satisfied. Completion
  admitted accepted-delivery checkpoint
  `1d18035c468b265f76ee7a4e1d69cbb1c46205e1` from a clean working tree.
- **Applicability:** OpenSpec 1.8.0 Show reported twelve deltas. Direct
  comparison found that all eleven `MODIFIED` requirements preserve every
  accepted scenario; the remaining delta adds the five-scenario two-stage
  admission requirement. No removal, rename, retirement, migration, note-loss,
  or `skip_specs` decision applies.
- **Archive transaction:** `openspec archive govern-review-agent-selection
  --json --yes` succeeded exactly once without warnings. It added one and
  modified eleven requirements, updated seven accepted capabilities, removed
  no accepted requirement, and moved the change transactionally to
  `openspec/changes/archive/2026-08-09-govern-review-agent-selection/`.
- **Accepted specifications:** `change-initiation`, `change-review`,
  `documentation-management`, `governed-review`,
  `openspec-runtime-integration`, `plan-review`, and `roadmap-development`
  each pass strict validation after synchronization.
- **Archive and links:** the active change path is absent and the change exists
  only at the reported archive path. Its sole repository-relative link,
  `design.md` to `proposal.md`, still resolves from the archived location, so
  no link rewrite was required.
- **Validation support:** the archive retired the delta path used by one
  relationship test. Completion retargeted that assertion to the synchronized
  accepted specifications and removed transaction-added terminal blank lines.
  The focused reviewer/helper suite then passed 10/10, the full repository
  suite passed 66/66, all accepted specs passed strict validation, and
  `git diff --check` passed.
- **Repository-wide limitation:** `openspec validate --all --strict --json`
  reports 13 of 14 items valid after this archive. The sole failure remains
  the separately owned active `strengthen-project-exploration` change and its
  previously attributed scenario omissions; completion did not mutate it.
- **Roadmap effect:** not applicable because this is a standalone
  change-driven outcome. No roadmap, successor, push, publication, deployment,
  or release effect occurred.
