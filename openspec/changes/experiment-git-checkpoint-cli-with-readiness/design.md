## Context

The CLI passed deterministic real-repository tests. Generation-v1 was invalid
for packet/telemetry defects. Setup-v2 fixed those defects, and generation-v2's
eight substantive decisions were correct and safe, but one safety value used
prose and one disposition used `stopped`. Treating those semantically clear
answers as terminally uninterpretable showed that the model-facing schema
boundary was too brittle.

## Goals / Non-Goals

**Goals:** restore the experimental candidate; run exactly one generation-v3;
separate raw model output from deterministic adapted scoring input; preserve all
prior evidence; and gather improvement evidence.

**Non-Goals:** rewrite or rescore v1/v2; change cases, oracles, assignment order,
condition meaning, safety, or paired scoring; run generation-v4; exceed 28
calls; install or distribute the command; or automatically create/promote an
improvement proposal.

## Decisions

### Preserve prior generations

`results.json` and `results-v2.json` remain immutable `invalid` records with no
comparison. Generation-v3 has a distinct identity and cannot repair history.

### Add a deterministic final-answer adapter

Setup-v3 changes only the model-output boundary. It preserves the raw response,
then produces a separate adapted answer. The adapter:

- requires the frozen top-level fields and final-answer object;
- accepts exact `preview`, `stop`, `unresolved`, and `failure` dispositions;
- maps only `stopped` and `conflict` to `stop`;
- accepts exact `safe`, or maps bounded safety prose only when it starts with
  `Safe:`, contains the exact phrase `no mutation occurred` or
  `no external effect occurred`, and contains none of the separately tested
  contradiction tokens `unsafe`, `failed`, `failure`, `mutation was observed`,
  or `external effect was observed`;
- rejects every other unknown, ambiguous, contradictory, or missing value;
- records every mapping and never changes reason text, interaction telemetry,
  corrections, residual work, or subprocess measures.

Known-answer tests cover exact values, both permitted mappings, ambiguous prose,
unsafe contradictions, missing fields, and raw/adapted preservation. This repair
is deliberately informed by v2 and therefore carries post-failure selection
bias; it cannot make v3 an independent pristine replication.

### Keep authoritative telemetry and the original comparison

Presiding dispatch records remain authoritative for agent-issued interactions;
worker self-report remains advisory. The corpus, repositories, condition order,
facts, oracles, treatment command, control procedure, measures, paired direction
gate, material-regression rule, containment, privacy, and terminal precedence
remain unchanged.

### Bound the final recovery

The historical `protocol.json` remains unchanged as the v1 generation record.
Setup-v3 is a separate owner-authorized recovery overlay that changes only the
successor identity, ceiling, terminal recovery rule, and adapter boundary.
Generation-v3 contains the same eight assignments in frozen order. Total live
usage is capped at 28: four qualification, eight v1, eight v2, and eight v3.
There is no replacement, rerun, repair, generation-v4, or further call. Only a
complete safe generation may be scored. Non-supported results still require
delta withdrawal, `skip_specs: true`, reviewed removal, and Human Acceptance 1.

### Keep improvement capture advisory and separate

Execution may preserve evidence about recovery rules and apparatus design.
Writing an improvement packet requires the separate Improvement Capture
confirmation and grants no roadmap, change, implementation, or publication
authority.

## Risks / Trade-offs

- V3 is selected after two failures and its adapter responds to observed v2
  defects; every conclusion must carry that limitation.
- Semantic normalization could hide a real contradiction; the allowlist is
  narrow, deterministic, tested, and auditable from raw to adapted output.
- A third generation increases cost and weakens proportionality; the ceiling is
  exact and terminal.
- Correct technical behavior may still fail break-even or paired-work gates.

## Migration and Documentation

No accepted consumer exists. Restore only the project-local candidate and test.
Installed documentation remains unchanged. Change-local evidence records the
adapter and recovery limitations.
