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

## Automated Evidence 4 — producer records

- **Claim:** declarations and isolated-review packets preserve compact producer identity and truthful selected, requested, and actual configuration records.
- **Method:** declaration, packet, and mismatch fixtures.
- **Command:** `node --test tests/governed-review-selection.test.mjs`.
- **Result:** passed. Governance and all eight mutation-capable workflows carry
  the compact Producer field; the footer omits it; packets and record contracts
  retain producer plus selected/requested/actual detail.
- **Producer record for this execution:** harness `codex`. Read-only
  inspection of the host's thread-specific rollout record recovered the
  effective `turn_context` values. The run began with
  `gpt-5.6-terra/high` at 2026-08-09 01:37:06 UTC. Thread settings selected
  `gpt-5.6-sol/high` at 01:43:47, changed its reasoning setting to `medium` at
  01:43:49, and exposed `gpt-5.6-sol/medium` as effective from 01:43:55
  through the delivery commit at 02:06:42. No work turn exposed Sol/high as
  effective. The truthful compact producer is therefore
  `codex · mixed Terra/high → Sol/medium`, not one inferred table row.
- **Source boundary:** the selected configuration is also present in local
  Codex configuration, but the thread-specific `turn_context` record is the
  evidence for effective values because it captures session overrides and the
  mid-run switch. No prompt content, private reasoning, credential, or token
  value was read or copied into this record.
- **Limitation:** the supported selector table contains only single-producer
  rows. It defines no multi-producer reduction rule, so this mixed record
  remains fail-closed for automatic isolated Stage 1.
- **Correction implementation:**
  `node .openspec-kit/bin/codex-current-config.mjs` now resolves the exact
  active thread rollout by filename, parses only `turn_context` timestamp,
  model, and reasoning-effort fields, deduplicates effective transitions, and
  returns structured current configuration. Missing thread/home, no match,
  multiple matches, malformed JSONL, missing fields, unsupported shape, and
  conflicting latest context fail closed with structured diagnostics.
- **Focused command:** `node --test tests/codex-current-config.test.mjs`.
- **Focused result:** passed 4/4. Privacy canaries prove prompt, response,
  reasoning, credential/token, thread-id, and source-path content is not
  emitted. Guidance checks prove boundary snapshotting, carried-evidence
  preservation, and mixed-run fail-closed selection.
- **Real-use result:** the helper reported current effective
  `gpt-5.6-sol/medium` and two effective transitions: Terra/high at
  01:37:06 UTC and Sol/medium at 01:43:55 UTC. Its output contained only the
  allowlisted structured fields.
- **Correction limitation:** Codex rollout JSONL is host-private rather than a
  documented stable API. The helper feature-detects required fields and fails
  closed on drift; it does not silently use `config.toml` as actual thread
  evidence.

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
- **Status:** pending owner acceptance; not implied by implementation or automated checks.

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
