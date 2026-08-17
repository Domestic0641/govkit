# Change Review findings: experiment-governable-checkpoint-interpreter

## Review Finding 1: Evidence provenance is not enforced

**Stage 1 severity:** Critical
**Stage 2 disposition:** Accepted; implementation correction required; no
roadmap change.

`scripts/checkpoint-shadow.mjs` checks evidence-field presence and snapshot
identity but does not validate unique kinds, owner/issuer roles, target, scope,
non-empty provenance, freshness, or response vocabulary before constructing
transition inputs. Stage 2 reproduced a successful create preview using empty
provenance, a wrong target, and `delegate` as every issuer. The correction must
fail closed on each malformed or unauthorized field and add direct negative
tests.

**Remediation evidence:** Implemented pending originating Change Review
verification. Evidence now validates unique known kinds, code-owned issuer
roles, exact target and ordered scope, governed-frame paths, parseable time,
non-empty source/invalidation/redaction, response vocabulary, and current
snapshots before constructing any transition input. Direct negative tests
cover each malformed class.

## Review Finding 2: Canonical checkpoint coverage is incomplete

**Stage 1 severity:** Critical
**Stage 2 disposition:** Accepted; implementation correction required; no
roadmap change.

The source manifest includes checkpoint action selection, exact-path staging,
commit/amend safety, review packet, failure stops, and handoff. The 16-entry
ledger and create/amend model do not represent several included action-table
states and ordinary-procedure steps, including non-lifecycle creation,
provisional working hashes, consolidated successors, manual review
checkpoints, staging, and handoff packet construction. The correction must
complete the frozen ledger, model, oracle, projection, and conformance evidence
without adding lifecycle automation.

**Owner-authorized terminal correction:** The owner selected “Authorize final
bounded revision.” The corrected plan requires complete element-level coverage
and independent cross-check before any new agent call, keeps lifecycle route
and handoff ownership outside CLI output, invalidates the current 20-call
positive epoch when model identity changes, and permits one final fresh epoch
under a cumulative 36-call ceiling. Any remaining coverage defect, treatment
regression, safety/packet failure, exhausted ceiling, or unproved value now
requires removal without another revision cycle.

**Final Plan Review closure batch:** Focused Stage 1 identified and Stage 2
accepted three directly implied plan defects: terminal removal needed an
archive-safe delta-withdrawal route; the two replacement slots needed a
nonselective pre-task harness-failure rule; and current-work plus
documentation/Fresh Reader proof needed reopening after model identity changes.
The corrected plan now resolves all three through FINAL-1, FINAL-2, and
FINAL-3 in `plan-review.md` without changing the terminal outcome.

**Final Plan Review result:** Resolved. Context-integrated Verification found
the corrected plan stable and Apply-ready with 77/86 tasks. Review Finding 2
returns to Change Execute under the complete coverage-first, identity-refresh,
36-call, and terminal-removal contract.

**Final bounded remediation evidence:** Implemented pending originating Change
Review verification. The 26-element independent coverage matrix reconciles all
eight action-table states and every ordinary checkpoint step. The executable
graph now requires checkpoint state, metadata, validation, and amendment safety
before previewing ordered staging, create/amend, factual result-packet, and
exact-state-report steps. Lifecycle selection and ownership remain rejected.
The corrected model identity is
`47a438ede6d10bea071165c81da47d5137b30557c4a0f2e5f72ee89193010f6f`.

**Terminal removal review:** Verified at execute checkpoint `eba9985`. The
implementation, commands, guidance, generated surfaces, replay material, and
focused test are absent, while sanitized terminal evidence remains in the
change record. The owner waived only the 86/86 review prerequisite; tasks 6.18,
6.20, and 7.9 remain truthfully incomplete and grant no retention claim. The
eight `ADDED` deltas now describe an absent capability, so the accepted FINAL-1
route proceeds through Change Update to withdraw them and add
`skip_specs: true`, followed by stable Plan Review and return to this
originating Change Review. Acceptance and archive remain blocked.

## Review Finding 3: Git adapter execution is not structurally read-only

**Stage 1 severity:** High
**Stage 2 disposition:** Accepted; implementation correction required; no
roadmap change.

Operational execution runs model-provided adapter argv after applying a short
denylist. Commands such as `git reset --hard` or `git update-ref` are not
rejected by that contract. The correction must bind each adapter ID to one
code-owned exact argv allowlist, reject every deviation, and add interception
tests for alternative Git writers.

**Remediation evidence:** Implemented pending originating Change Review
verification. Runtime execution resolves argv only from the code-owned adapter
table, model validation requires exact table equality, and tests intercept
both `git reset --hard` and `git update-ref` substitutions.

## Review Finding 4: Positive real-work value is not independently auditable

**Stage 1 severity:** High
**Stage 2 disposition:** Accepted; evidence correction required; no roadmap
change.

The active version-2 inventory contains only four eligible operations rather
than a complete anchor/disposition ledger. The result record summarizes scores
but does not retain current shared prompts/facts, sanitized outputs, and
condition-blind score records. The correction must preserve those privacy-safe
primary artifacts and complete attempt accounting or return comparative value
to unproved. Existing synthetic and invalidated results remain
counterevidence.

**Remediation evidence:** Corrected pending originating Change Review
verification. The active inventory now contains the complete 12-anchor
pre-lineage census and each active-v2 disposition. `real-work-audit.json`
retains the shared prompt and fact boundary, all 14 accepted privacy-safe typed
outputs and blind scores, six excluded/interrupted attempts, and complete
20-of-24 call accounting.

## Review Finding 5: JSON Schema is weaker than the claimed contract

**Stage 1 severity:** Medium
**Stage 2 disposition:** Accepted; implementation correction required; no
roadmap change.

`checkpoint.schema.json` constrains only top-level container types. It does not
describe required nested metadata, inputs, adapters, nodes, conditions, ports,
effects, or outcomes. The correction must implement the complete
checkpoint-specific schema and prove parity with runtime validation.

**Remediation evidence:** Implemented pending originating Change Review
verification. The draft 2020-12 schema now defines closed metadata, typed
inputs, exact adapters, recursive conditions, every node variant, effects, and
outcomes. Runtime validation enforces the corresponding nested shape and the
focused suite checks schema/runtime contract surfaces and mutations.

## Review Finding 6: Post-review acceptance is inside the implementation ledger

**Stage 1 severity:** Medium
**Stage 2 disposition:** Accepted; protected-plan correction requires exact
owner confirmation; no roadmap change.

OpenSpec reports 77 of 78 tasks complete because task 7.7 requires an action
after stable Change Review. Change Review eligibility requires completed
delivery, so the sequence cannot satisfy both constraints. The recommended
plan correction removes task 7.7 from the implementation ledger while
retaining its exact hands-on root-overlay criteria in the proposal,
specification, and pending Human Acceptance 2 record.

**Bounded Plan Review result:** Resolved. Owner confirmation “Authorize task
7.7 correction” authorized the exact Change Update. OpenSpec now reports 77 of
77 tasks complete, while Human Acceptance 2 remains pending with the same
criteria outside the implementation ledger. No proposal, requirement, design,
roadmap, implementation, or acceptance meaning changed.

## Review Finding 7: The evidence opening presents a historical stop as current

**Stage 1 severity:** Low
**Stage 2 disposition:** Accepted and corrected in the review record; no
roadmap change.

The opening evidence block described an earlier failed schedule as the current
execution state. It is now labeled historical and points readers to the latest
review status without deleting the counterevidence.
