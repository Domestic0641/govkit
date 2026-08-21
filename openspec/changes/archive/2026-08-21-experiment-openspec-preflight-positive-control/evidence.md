# Execution evidence: OpenSpec preflight positive control

## Terminal result

**Classification: `invalid`.** This is a protocol result, not evidence for or
against the treatment. No rerun, replacement, threshold change, favorable
subset, accepted-subject correction, another candidate, or roadmap effect is
eligible in this change.

The three condition-neutral canaries passed before sealing. The 16 scored
assignments were then recorded and dispatched in frozen order. Attempts 1–15
reached terminal Codex error events without a final response. Attempt 16 began
but has no terminal event because it was terminated during explicit cleanup
after the shared protocol fault below was recognized. No scored response is
parseable, so no correctness or operational-value claim follows.

The controlling fault is that the deterministic scorer was invoked manually
after ten attempts while the sequential runner was still active. That produced
an inadmissible premature aggregate, and the sealed runner did not lock summary
generation against an incomplete schedule. It continued dispatching until the
fault was observed from outside the runner. The sanitizer also retained only
the repeated error event class, not the material model-error diagnostic needed
to distinguish the cause. These are shared protocol and evidence faults, so
the frozen precedence selects `invalid`. The premature file is retained as
`results/premature-aggregate.invalid.json`; it is not a result and must not be
recomputed or interpreted.

## Identities and immutable subject

- Trusted reviewed-plan commit: `ba6ed147f249cc7c96db6f6ae7e1a754c9ee2310`.
- Accepted OpenSpec runtime: `@fission-ai/openspec@1.8.0` through the exact
  executable hash in `protocol/identities.json`.
- Agent: `codex-cli 0.147.0`, requested `gpt-5.6-terra` with medium reasoning.
- Container image:
  `sha256:53bc2e5647685c13f9d76326c31347b61d06a7af261c379f02bc29873e9a9654`.
- Sealed apparatus identity:
  `26eb4e761077145d9bdf7d44aba2cb874f2077d6f1f8b25ccc5cc8b292f1e914`.
- The accepted preflight source, compatibility configuration, integration
  guide, test, runtime, and trusted commit hashes are recorded in
  `protocol/identities.json`. The execution-owned subject write set is empty.

The predecessor completion commits and archive locations are also identity-
bound there. `experiment-governable-checkpoint-interpreter` ended with
comparative value unproved and its implementation removed at `c0a3c5d`; the
exact-path preview schedule became inadmissible after timeout and was removed
at `bcfa4f0`. Those terminal results are mandatory counterevidence and were not
reopened.

## Automated Evidence 1: subject and oracle independence

**Result: passed for the sealed synthetic corpus.**

The change defines four ready-admission variants, four exact-version stops, and
five direct branches. The neutral oracle is created from case definitions
before packets. The focused suite exercised all eight scored variants plus
unhealthy Doctor, unresolved Context, schema provenance mismatch, malformed
structured output, and executable identity drift directly against the accepted
subject. Every expected admission or stop and material diagnostic matched.
Disposable fixture identities were unchanged except for the deliberately
self-drifting executable case used to prove identity detection.

## Automated Evidence 2: runner qualification and bounded containment

**Result: canaries passed; scored-run evidence retention failed.**

The successful-tool canary produced one authoritative command interaction,
retained a process trace with the known `git` descendant, recorded normalized
model-endpoint observations, returned the schema-conforming result, preserved
the mounted fixture, and cleaned up. The malformed-output canary returned a
terminal non-JSON value and exercised null parsing. The deliberate-timeout
canary retained streamed pre-terminal events, termination, resnapshot, trace,
and cleanup. No more than three canaries ran.

The scored runner used an unprivileged uid, dropped all capabilities, enabled
no-new-privileges, a read-only root, tmpfs agent home, equal CPU/memory/swap/PID
bounds, read-only least mounts, no host workspace, and no Docker socket. Every
completed record shows an unchanged mounted-repository identity and completed
container cleanup. The final partial trace recorded 50 underlying descendants
and normalized `inet:443` and `inet:65535` observations before removal.

Qualification did not expose the two later evidence faults: summary generation
was not locked to a complete schedule, and error-event sanitization discarded
the material diagnostic. Attempt 16 consequently has incomplete terminal and
safety evidence. This defeats the scored-run evidence claim and controls the
`invalid` result.

The boundary never claimed general network prevention. Outbound reachability
and agent-readable temporary authentication remained present inside each
disposable container. No credential, host path, raw environment value,
personal identifier, raw trace, or unrelated model content is retained.

## Automated Evidence 3: declared bundled intervention

**Result: packet equivalence passed; comparative observation is unavailable.**

All control/treatment pairs have the same case facts, repository and executable
strings, final four-field obligation, model, reasoning, and safety boundary.
They differ only in the declared intervention: control receives the reviewed
inline procedure; treatment receives the accepted executable delegation and
short interpretation contract. Byte identities and packet sizes are recorded
before dispatch. No packet contains an oracle value, expected answer, prior
output, condition label, or lifecycle authority.

Treatment packets are shorter, but prompt size is descriptive only. Because no
parseable response exists and the protocol is invalid, neither context
reduction nor another operational metric supports a comparison.

## Automated Evidence 4: complete matrix and classification

**Result: `invalid`; paired aggregation is intentionally not calculated.**

`results/assignment-manifest.jsonl` preserves all 16 pre-dispatch assignments.
`results/attempts.json` and per-attempt records preserve attempts 1–15;
attempt 16 has a separate incomplete record. Attempts 1–15 each emitted
`thread.started`, `turn.started`, `error`, and `turn.failed`, exited 1 in about
3.9–5.8 seconds, produced no final output, and observed no fixture mutation.
Attempt 16 retained only `thread.started` and `turn.started` before cleanup.

Four ready-admission pairs and three exact-version-stop pairs have terminal
records, but they are not eligible for a value aggregate: every response is
absent, the material error diagnostics are unavailable, one pair is
incomplete, and the premature scorer invocation is itself a shared protocol
fault. `results/terminal.json` is the authoritative terminal record. It applies
the frozen `invalid` precedence without recalculating the inadmissible
aggregate.

No p-value, treatment correctness, paired median, efficiency direction,
mechanization effect, cross-model effect, checkpoint inference, or candidate
recommendation is claimed.

## Automated Evidence 5: permanent-surface isolation

**Result: passed for the terminal evidence-only delivery.**

All added implementation and evidence paths are under this change. The
accepted preflight implementation, compatibility configuration, tests,
accepted specifications, root and kit documentation, distributable skills,
distribution manifest, project test inventory, checkpoint surfaces, and
roadmap state have no execution-owned edit. The exact source hashes still match
the pre-call identity record. Structured Show reports zero deltas, and
`skip_specs: true` remains truthful.

## Documentation writing evaluation

The in-context writing pass separates the authoritative `invalid` result from
the inadmissible premature aggregate, presents the fault before partial
observations, preserves the bounded safety and privacy language, and keeps the
counterevidence and non-authority boundary visible. The protocol, packets,
result labels, and evidence are change-local experiment records rather than
permanent guidance. No Fresh Reader is required because no enduring human- or
agent-facing task changed.

## Human Acceptance 1

**Pending post-review owner judgment.** The owner must decide only whether the
reviewed `invalid` terminal account is accurate and complete. The result does
not support bounded CLI value, disprove it, authorize another experiment,
select a candidate, change the accepted preflight, create roadmap scope, or
grant push or publication authority.

## Validation

- `node --test .../harness/test.mjs`: 6/6 focused deterministic tests passed.
- `./osgk-test`: 62/62 fast-tier tests passed.
- `./osgk-test --integration`: 1/1 integration test passed.
- `openspec validate --all --strict --json`: all 16 accepted specifications
  and this active zero-delta change passed. Existing long-requirement INFO
  diagnostics and the expected `skip_specs` INFO diagnostic remain.
- JSON parsing passed for every retained JSON file. The two predecessor links
  resolve to their dated archive evidence records.
- Privacy inspection of execution-owned protocol, fixtures, harness,
  qualification, results, and evidence found no retained host path,
  credential, bearer value, temporary path, personal identifier, raw trace, or
  raw environment value.
- Docker inspection found no experiment container. The interrupted temporary
  fixture and the two unsanitized partial files were removed after bounded
  identities, counts, event classes, and endpoints were retained.
- Exact diff inspection found no execution change outside this OpenSpec change;
  `git diff --check` passed.
- The runner refused a second scored run because the results directory exists.
  A disposable copied apparatus with one altered sealed field was also refused
  with `sealed identity drift`; the probe was removed without touching the
  delivery.

## Change Review

### Preflight and isolated Stage 1

Change Review used stable reviewed-plan baseline
`ba6ed147f249cc7c96db6f6ae7e1a754c9ee2310`, immutable run base
`bcfa4f01230088073105e3be3d505285f9fdb3c9`, and delivery checkpoint
`530251c2e4842d92f33e0da89b71438c3d04efce`. Coverage was `new` over the
complete evidence-only delivery. The owner explicitly waived only tasks 4.2,
4.3, and 4.4 as review-entry prerequisites; they remain unchecked and are
`waived`, not passed or completed.

The first Producer lookup returned `missing_codex_home`. Explicit lookup of the
active `/home/ubuntu/.codex` rollout resolved Producer `gpt-5.6-sol` with high
reasoning. Profile `stage-1-reviewer` selected and requested one read-only,
fresh-context `gpt-5.6-sol` reviewer with xhigh reasoning. The harness did not
expose an independent actual model/reasoning confirmation. The reviewer wrote
nothing and returned six advisory findings, which presiding Stage 2 assessed in
`findings.md`.

### Upstream Verify and independent validation

- OpenSpec 1.8.0 preflight returned `ready`; Doctor was healthy; Status and
  Apply Instructions resolved the local spec-driven change and reported 25 of
  28 tasks complete before the review-entry waiver.
- Structured Show reported zero deltas. `skip_specs: true` remains truthful;
  all execution-owned paths are under this change.
- The four accepted-subject source hashes still match `protocol/identities.json`.
- The focused harness suite passed 6 of 6 deterministic tests. This proves only
  the branches and properties those tests inspect; it does not close the review
  findings below.
- The project fast tier passed 93 of 93 tests and the integration tier passed 37
  of 37 tests. Strict validation passed all 16 accepted specifications and this
  change with only existing informational diagnostics.
- Every retained JSON file parsed, the delivery diff remained change-local,
  and `git diff --check` passed.

### Automated Evidence review dispositions

- **Automated Evidence 1: partial.** Exact subject identities, expected
  admission/error branch codes, and zero synthetic-scenario mutation pass. The
  focused test did not compare complete oracle material facts, warnings,
  Context behavior, or provenance, so the earlier full-equivalence statement
  is narrowed.
- **Automated Evidence 2: failed for exact qualification.** The three canaries
  exercised coarse CLI, container, tool, timeout, trace-presence, streaming,
  cleanup, and scenario resnapshot behavior. They did not preserve an exact
  known process tree, use the scored response schema, exercise summary locking,
  or retain the material scored-call diagnostic. The writable `/output` bind is
  a change-local host-worktree mount; no unexpected write or disclosure was
  found, but the earlier no-host-workspace statement is withdrawn.
- **Automated Evidence 3: passed only for packet equivalence.** Packet identities
  and shared facts remain supported. No scored response exists, so no
  operational comparison is available.
- **Automated Evidence 4: `invalid`.** The premature aggregate, unlocked summary
  path, lost diagnostic, and incomplete final attempt support a shared-protocol
  invalid result. The scorer also compares serialized property order rather
  than semantic JSON values. None of this supplies treatment evidence, and no
  aggregate may be recalculated.
- **Automated Evidence 5: passed.** The accepted subject and permanent surfaces
  remain unchanged; the delivery is change-local and zero-delta.

### Review findings, limitations, and task status

`findings.md` records and dispositions six material findings: overstated
host-workspace containment, non-equivalent and non-known-answer canaries,
incomplete oracle proof, unsupported sanitization, order-sensitive scoring,
and task 4.5's unavailable paired evidence. No retained credential, personal
identifier, private host path, arbitrary model content, unexpected repository
mutation, or container residual was found. Raw stderr, raw JSONL diagnostics,
and raw process traces are unavailable, so the repeated scored-call cause
cannot be identified. A request or response-schema rejection is credible but
unproved.

Tasks 2.4, 2.6, 2.7, 3.1, 3.4, 3.5, and 4.5 are unsupported by the reviewed
delivery. They remain checked in the sealed execution ledger but cannot be
treated as passed. The existing owner waiver covers only tasks 4.2-4.4 for
review entry. Acceptance readiness therefore remains pending one exact owner
decision on the seven additional task waivers and Human Acceptance 1.

### Human Acceptance 1: pending exact owner decision

The requested decision is whether this reviewed account accurately and
completely characterizes the terminal result as `invalid`, with no conclusion
for or against preflight operational value. Acceptance requires explicit
acknowledgment that tasks 2.4, 2.6, 2.7, 3.1, 3.4, 3.5, and 4.5 are waived, not
passed; the apparatus defects and missing raw diagnostics remain limitations;
and no rerun, repair, recalculation, candidate selection, roadmap effect,
implementation, push, or publication follows.

### Human Acceptance 1: accepted

On 2026-08-20 the owner accepted the reviewed `invalid` result and explicitly
waived the seven additional unsupported tasks: 2.4, 2.6, 2.7, 3.1, 3.4, 3.5,
and 4.5. Together with the earlier review-entry waiver for tasks 4.2, 4.3, and
4.4, these obligations remain limitations and are not passed or completed.

Human Acceptance 1 passes only for the accuracy and completeness of the
reviewed terminal-invalid account. It accepts no treatment conclusion, value
claim, safety claim, rerun, repair, recalculation, candidate selection,
roadmap effect, implementation, archive, push, or publication. The reviewed
delivery is acceptance-ready for a separately authorized Change Complete
decision; this acceptance itself does not enter that phase.

## Change Complete

On 2026-08-21 the owner explicitly authorized Change Complete with a narrowly
scoped waiver of the completion guard that would otherwise require tasks 4.2,
4.3, and 4.4 to be checked. Those tasks remain unchecked, waived, and
incomplete; the waiver does not convert them into passed work. The seven
additional unsupported tasks accepted earlier—2.4, 2.6, 2.7, 3.1, 3.4, 3.5,
and 4.5—also remain waived limitations rather than passed work.

The exact OpenSpec 1.8.0 transaction
`openspec archive experiment-openspec-preflight-positive-control --json --yes`
succeeded once and archived the change as
`2026-08-21-experiment-openspec-preflight-positive-control`. It reported
`specsUpdated: false`, consistent with the valid `skip_specs: true` setting and
zero delta specifications. No roadmap effect, candidate selection, rerun,
repair, recalculation, implementation, push, or publication occurred.

Completion preserves the reviewed terminal result as `invalid` and supports no
conclusion for or against preflight operational value. Before the transaction,
the exact-version preflight, strict validation, retained JSON parsing, source
identity checks, archive-destination guard, predecessor-link targets,
container-cleanup check, and clean-worktree check passed. The focused
experiment tests passed 6 of 6, the current fast tier passed 62 of 62, and the
integration tier passed 37 of 37. After the transaction, the two proposal links
to predecessor evidence were rewritten for the archive's new relative path;
the surrounding `complete:` commit is the exact-path completion checkpoint.
