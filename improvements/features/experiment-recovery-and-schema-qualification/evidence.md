# Evidence for experiment measurement, response qualification, and recovery

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

### The accepted rules already require the real evidence path

- The testing standard requires independently defined known answers for
  applicable parsers, comparison rules, aggregation, state changes, and summary
  admission.
- The experiment-readiness specification requires the actual scored route to be
  checked before scoring and requires review to keep component, route,
  generation, safety, and comparison claims separate.
- The observed failure therefore shows an enforcement and evidence-fidelity gap;
  it is not proof that the shared method wholly omitted validator or scorer
  qualification.

### Generations v1 and v2 exposed recovery and response-contract defects

- Generation v1 was invalid because condition-packet punctuation entered an
  argument vector and one worker's reported interaction count contradicted an
  observed tool call.
- Generation v2 preserved v1 and corrected command serialization and telemetry
  authority through a separately reviewed setup and generation.
- All eight v2 substantive decisions were correct and safe. One safety field
  used explanatory prose instead of `safe`, and one disposition used `stopped`
  instead of `stop`.
- The executable response parser checked JSON shape and required top-level
  fields but did not enforce the complete field types or the disposition and
  safety vocabulary later used by the terminal assessment. Its known-answer
  tests did not exercise that boundary.

### Generation v3 did not qualify the complete comparison path

- The owner-authorized v3 setup added a deterministic adapter for the nested
  `finalAnswer` object, with known answers for exact values, bounded mappings,
  contradictions, missing or extra nested fields, and raw/adapted preservation.
- All eight raw v3 final answers already used the exact disposition and safety
  tokens, so the adapter applied zero mappings. This proves that v3's final
  answer classification did not depend on normalization.
- The adapter did not fully validate the remaining top-level response fields.
  Some control workers returned an array for
  `agentIssuedGitOrCheckpointInteractions`, while result assembly converted
  those responses into a numeric `authoritativeAgentInteractions` value.
- Setup v2 declared observed tool calls authoritative. Sanitized worker-session
  inspection found these v3 counts:

  | Case | Control observed tool calls | Treatment observed tool calls | Archived authoritative values |
  | --- | ---: | ---: | ---: |
  | Ordinary create | 2 | 1 | 1 / 1 |
  | Boundary create | 1 | 1 | 1 / 1 |
  | Unrelated-stage stop | 2 | 1 | 1 / 1 |
  | Stale-snapshot stop | 2 | 1 | 1 / 1 |

- The archived statement that every pair used one interaction in each condition
  is therefore inconsistent with the inspected session record under the
  protocol's observed-tool-call rule.
- The executable `scorePairs` function did not implement the frozen paired
  direction, residual-work, subprocess, elapsed-time, lifecycle-cost, or
  break-even rules. For a complete safe eight-attempt set, it did not produce
  the archived `contradicted` classification from those measures.
- The archived v3 result also contains treatment residual-work values and
  self-reported elapsed times that were not addressed in its comparison
  rationale, even though the frozen protocol made those measures relevant to
  regression and whole-task interpretation.
- Consequently, the inspected evidence supports v3's correct and safe raw
  answers and zero adapter mappings, but it does not qualify the archived
  `contradicted` comparison. The appropriate superseding disposition requires a
  separate authorized review; this packet neither rescores nor supplies it.

### Pre-build and attribution gates were not made executable

- The reviewed task order required a credible cost estimate and break-even to
  be frozen before implementation. Execution began building before that
  evidence was durably recorded and discovered the omission afterward.
- The plan also required independently verified actual model and runtime
  identity, although the harness did not expose that fact. The owner later
  waived both prerequisites, and the evidence correctly preserved them as
  limitations rather than passes.
- These stops support an explicit execution check for pre-build prerequisites
  and a standard distinction between requested, selected, and actually observed
  configuration.

## Provenance

The observations come from the governed local change
`experiment-git-checkpoint-cli-with-readiness` completed on 2026-08-24. Durable
sources include the accepted testing standard, experiment-readiness
specification, change-local protocol, setup-v2/v3, response schema, runner and
known-answer tests, three immutable result records, findings, reviewed evidence,
and archived roadmap.

Locally retained worker-session records were inspected read-only to compare
actual tool-call events with the derived v3 interaction ledger. This packet
preserves only sanitized aggregate counts and the discrepancy they establish;
it does not retain transcript content, private paths, worker identifiers, or
unrelated environment details.

## Reproduction or comparison

The durable parts of the evidence can be inspected without rerunning model
calls:

1. Compare the accepted real-route and known-answer requirements with the
   change-local parser, response schema, scorer, and tests.
2. Inspect generation v2's eight correct and safe substantive answers and its
   two representation mismatches.
3. Inspect setup v3's frozen adapter and confirm its qualification is limited to
   the nested final-answer boundary.
4. Compare the v3 result rows and all-pairs-equal rationale with the sanitized
   session-call table above.
5. Compare the frozen protocol's complete comparison rules with the executable
   scorer and the archived manual comparison.
6. Confirm that v1 and v2 remain unchanged, v3 raw and adapted answers remain
   preserved, and no historical generation is repaired or rescored by this
   packet.

## Limitations

This is one local four-case paired experiment using requested model settings
whose actual runtime identity was not independently verifiable. Generations v2
and v3 and their apparatus corrections were selected after observing earlier
failures. Locally retained session records are available in this environment
but are not a portable or durable product evidence source.

The evidence establishes a mismatch between inspected tool-call events and the
archived interaction ledger and shows incomplete executable scoring. It does
not by itself choose the final historical disposition, prove a CLI benefit,
justify restoring the removed CLI, establish general causal effectiveness, or
prove that the proposed rules prevent every invalid experiment. Those decisions
require their own qualified authority and evidence.
