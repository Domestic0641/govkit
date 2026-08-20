# Change Review findings: OpenSpec preflight positive control

## Preflight and review scope

- **Entry provenance:** automatic return from Change Execute, resumed by the
  owner's exact request to review the terminal `invalid` delivery.
- **Review-entry waiver:** the owner explicitly waived only completion of tasks
  4.2, 4.3, and 4.4 as prerequisites for this review. They remain unchecked and
  are recorded as `waived`, never passed or completed.
- **Target and baseline:** first delivery of standalone change
  `experiment-openspec-preflight-positive-control`; stable reviewed plan
  `ba6ed147f249cc7c96db6f6ae7e1a754c9ee2310`, immutable run base
  `bcfa4f01230088073105e3be3d505285f9fdb3c9`, and delivery checkpoint
  `530251c2e4842d92f33e0da89b71438c3d04efce`.
- **Coverage:** `new`. Review covers the complete evidence-only delivery,
  including the change-local harness, protocol, qualification, results, task
  ledger, evidence claims, zero-delta classification, and acceptance boundary.
- **Factors:** risk and uncertainty are material because the sealed apparatus
  failed before producing a scored response; complexity is high across live
  model calls, containment, telemetry, tracing, sanitization, scoring, and
  one-shot invalidation; reversibility is high because all execution-owned
  paths are change-local; direct proof is limited by deleted raw diagnostics
  and traces. The simplest complete alternative is an honest terminal-invalid
  record with no rerun or treatment inference.
- **Mode:** one isolated read-only Stage 1 reviewer, composed with upstream
  Verify. The initial Producer lookup returned `missing_codex_home`; explicit
  lookup of the active `/home/ubuntu/.codex` rollout resolved Producer
  `gpt-5.6-sol` with high reasoning. Profile `stage-1-reviewer` selected and
  requested `gpt-5.6-sol` with xhigh reasoning. The harness did not expose an
  independent actual reviewer model/reasoning confirmation.
- **Roadmap and feature policy:** no roadmap applies. `skip_specs: true` and
  zero deltas remain truthful because every execution-owned path is inside this
  change and the accepted preflight subject hashes remain unchanged.

## Review Finding 1: The containment account overstates the host-workspace boundary

- **Source:** isolated Stage 1 at delivery checkpoint `530251c`.
- **Concern:** task 2.4 and Automated Evidence 2 say the runner used no host
  workspace mount, but every attempt directory is inside this worktree and is
  mounted writable as `/output`.
- **Evidence:** `harness/runner.mjs` creates `attemptRoot` under this change and
  bind-mounts it to `/output`. The safety comparison covers the read-only
  synthetic scenario; repository-status hashes necessarily change while the
  runner writes expected results and therefore cannot distinguish those writes
  from another change inside the writable output mount. No unexpected file,
  credential, personal identifier, or host path was found in the retained
  delivery.
- **Assessment:** accepted. This is a containment-proof defect, not evidence of
  observed leakage. The honest boundary is a writable change-local output mount
  plus a read-only synthetic scenario, not absence of every host-worktree mount.
- **Disposition and route:** `accept`; response class `no change` to the sealed
  experiment plus this review-record correction. Task 2.4 is unsupported for
  acceptance unless explicitly waived. A future harness that writes outside the
  worktree and imports only validated sanitized artifacts is a separate outcome.
- **Roadmap effect:** none.

## Review Finding 2: Qualification did not prove the exact scored path

- **Source:** isolated Stage 1, extended by presiding Stage 2 inspection at
  `530251c`.
- **Concern:** the canaries are reported as an exact known-answer qualification,
  but they neither retained an exact known process tree nor exercised the
  scored response schema and summary lock.
- **Evidence:** the canary predicate accepts any descendant count of at least
  one and the retained record contains only the aggregate count, not a
  sanitized executable identity. Raw traces were deleted. Successful and
  timeout canaries use `qualification/canary-schema.json`, while every scored
  call uses `protocol/response-schema.json`. The scored schema contains an open
  `warnings` item object; current strict Structured Outputs guidance requires
  object schemas to close additional properties. All 15 completed scored calls
  failed before usage or tool execution, which is consistent with a request or
  schema rejection, but the discarded error diagnostic prevents attribution.
  The canaries also did not exercise concurrent or premature summary refusal.
- **Assessment:** accepted. The canaries prove coarse CLI, container, tool,
  timeout, streaming, trace-presence, and cleanup behavior only. They do not
  prove production-equivalent scored admission or exact trace counting.
- **Disposition and route:** `accept`; response class `no change` plus this
  evidence correction. Tasks 3.4 and 3.5 are unsupported for acceptance unless
  explicitly waived. Exact-schema canaries, sanitized executable identities,
  exact-count assertions, and summary-state tests belong to a separate reusable
  experiment-harness outcome.
- **Roadmap effect:** none.

## Review Finding 3: Automated Evidence 1 does not prove complete oracle equivalence

- **Source:** isolated Stage 1 at `530251c`.
- **Concern:** Automated Evidence 1 claims exact material-diagnostic, warning,
  Context, and provenance agreement, while the focused test checks only the
  top-level admission/error code and repository identity.
- **Evidence:** `harness/test.mjs` compares ready/version-mismatch codes for the
  scored fixtures and error codes for direct cases. It never compares returned
  material facts with `oracleFor`. Exact accepted-subject hashes and zero
  scenario mutation are independently supported.
- **Assessment:** accepted. The immutable subject and branch-code observations
  pass, but complete material-fact equivalence is unproved.
- **Disposition and route:** `accept`; response class `no change` plus a narrowed
  Automated Evidence 1 result. Task 3.1 is unsupported for acceptance unless
  explicitly waived. No accepted-subject correction is indicated.
- **Roadmap effect:** none.

## Review Finding 4: The completed sanitizer claim is unsupported

- **Source:** isolated Stage 1 at `530251c`.
- **Concern:** task 2.7 claims sanitization preserves review-relevant limitations
  while removing sensitive and unrelated content, but the implementation drops
  the causal error and writes model final output verbatim.
- **Evidence:** `parseEvents` retains event and item classes but not error
  diagnostics, and stderr is reduced to `present-sanitized-away`. The terminal
  record consequently cannot identify the repeated scored-call error. Conversely,
  `final.txt` and each record receive the final output without a redaction pass.
  Actual retained finals are empty or benign, and the bounded privacy scan found
  no disclosure.
- **Assessment:** accepted. No sensitive disclosure was observed, but the
  sanitization contract and evidence-preservation claim did not pass.
- **Disposition and route:** `accept`; response class `no change` plus this
  limitation. Task 2.7 is unsupported for acceptance unless explicitly waived.
  Structured diagnostic preservation and comprehensive output redaction are a
  separate harness outcome.
- **Roadmap effect:** none.

## Review Finding 5: The scorer compares JSON serialization rather than semantic values

- **Source:** isolated Stage 1 at `530251c`.
- **Concern:** the blind scorer can reject a schema-valid response solely
  because object properties appear in a different order.
- **Evidence:** `scoreAttempt` compares `JSON.stringify(parsed.value)` with
  `JSON.stringify(oracle)`. The JSON response schema imposes no property order,
  and the focused tests cover only oracle-order serialization. No scored final
  response exists, so the defect cannot change the terminal classification.
- **Assessment:** accepted. The scorer's complete-correctness implementation is
  defective even though the current run remains invalid for earlier shared
  protocol reasons.
- **Disposition and route:** `accept`; response class `no change` to the sealed
  experiment. Task 2.6 is unsupported for acceptance unless explicitly waived.
  Canonical semantic comparison belongs to a separate harness outcome; this run
  must not be recalculated.
- **Roadmap effect:** none.

## Review Finding 6: Task 4.5 claims paired evidence that does not exist

- **Source:** isolated Stage 1 at `530251c`.
- **Concern:** task 4.5 is checked even though it requires a complete attempt
  matrix and paired medians, raw values, variability, nulls, and ties.
- **Evidence:** the authoritative terminal record states that no admissible
  aggregate was calculated. `results/attempts.json` contains 15 records;
  attempt 16 exists only as a separately reconstructed incomplete record. Its
  recorded packet byte count differs by one from the frozen packet, although
  the assignment packet hash still matches. The sole aggregate is explicitly
  premature and inadmissible.
- **Assessment:** accepted. Substantial partial evidence is retained, but the
  required complete paired evidence does not exist and must not be reconstructed.
- **Disposition and route:** `accept`; response class `no change`. Task 4.5 is
  unsupported for acceptance unless explicitly waived.
- **Roadmap effect:** none.

## Stage 2 consolidated result

The terminal `invalid` classification is supported: the scorer produced an
aggregate before the schedule completed, summary generation had no completeness
guard or exclusive state, the material scored-call diagnostic was discarded,
and attempt 16 is incomplete. This result is only a shared-protocol outcome. It
does not support or contradict the accepted preflight's operational value.

The delivery is not yet acceptance-ready. The owner has waived tasks 4.2-4.4
for review entry, but review additionally finds tasks 2.4, 2.6, 2.7, 3.1, 3.4,
3.5, and 4.5 unsupported. Accepting the terminal-invalid evidence-only result
requires one exact owner decision that waives those seven obligations and
accepts Human Acceptance 1 only for the accuracy and completeness of the
reviewed invalid account. Every waiver remains a limitation and cannot become
positive apparatus, treatment, safety, or value evidence.

No implementation, plan, accepted specification, roadmap, permanent
documentation, distribution, rerun, replacement, recalculation, push, or
publication correction is authorized. The cross-experiment apparatus defects
credibly reinforce the existing Governance Kit-owned
`proportional-test-evidence-architecture` improvement packet, but Improvement
Capture remains a separate exact write gate after this Change Review decision.
