# Evidence for experiment recovery and schema qualification

Recording this evidence grants no lifecycle or implementation authority.

## Direct observations

- The accepted experiment-readiness rule permits distinct bounded successor
  generations but prohibits repairing or reinterpreting a scored generation in
  place.
- The observed experiment's first generation was invalid because command
  punctuation entered an argument vector and worker telemetry contradicted the
  presiding record.
- Its second generation completed safely and made all eight substantive
  decisions correctly. It was declared invalid because one safety value used
  explanatory prose instead of the exact token and one disposition used a
  synonymous past-tense value.
- The executable response parser at that point checked JSON shape and required
  top-level fields but did not encode the closed disposition/safety vocabulary
  later used by the terminal assessment. Known-answer tests likewise did not
  exercise that boundary.
- An owner-authorized third generation added a separate deterministic adapter
  with known answers for exact values, permitted mappings, contradictions,
  missing/extra fields, and raw/adapted preservation.
- The third generation completed all eight assignments correctly and safely.
  The adapter applied zero mappings, demonstrating that the final comparison did
  not depend on normalization. The valid result contradicted the tested
  workflow-benefit claim for an independent reason: neither condition reduced
  authoritative agent-visible interactions.

## Provenance

Observed during the governed local change
`experiment-git-checkpoint-cli-with-readiness` on 2026-08-24. Durable sources
include its accepted testing standard, change-local protocol, setup-v2/v3,
runner and known-answer tests, three immutable result records, findings, and
reviewed evidence. Disposable repository paths, worker internals, and unrelated
environment details are intentionally omitted.

## Reproduction or comparison

The evidence can be inspected without rerunning model calls:

1. Compare the required-fields-only historical parser and response schema with
   the terminal vocabulary applied to generation-v2.
2. Inspect generation-v2's eight correct/safe substantive answers and its two
   representation mismatches.
3. Inspect setup-v3's frozen adapter rules and known-answer cases.
4. Inspect generation-v3's raw/adapted pairs, zero mappings, complete terminal
   state, and contradicted comparison.
5. Confirm that generations v1/v2 remain unchanged and were never rescored.

## Limitations

This is one local four-case paired experiment using requested model settings
whose actual runtime identity was not independently verifiable. The third
generation and its adapter were selected after observing earlier failures. The
evidence supports improving readiness and recovery guidance; it does not prove
that the proposed rules prevent every invalid experiment, that synonym mapping
is always semantically safe, or that the removed Git CLI should be retained.
