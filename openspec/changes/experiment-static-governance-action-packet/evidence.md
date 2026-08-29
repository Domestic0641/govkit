# Execution evidence

## Execution frame and pre-build admission

- **Owner authority:** On 2026-08-29 the owner directed execution, set a
  cumulative 45-minute agent-runtime ceiling, stated that subscription use has
  no measurable incremental cash cost, and selected `gpt-5.6-sol` with low
  reasoning for this execution and its subagents.
- **Immutable run base:**
  `9a0bc6d047a9d3c2925e0334e041f486cb76a406`.
- **Stable reviewed-plan tree:**
  `d947256b45496e269ecc874c9bb630703feb4085`; its pre-amendment Change Update
  object remains `17106a7b8f23deb759a9d110fb68f1f41c7e189d`.
- **Execution start:** Clean `main` at
  `89153486f6068bc074bd4d303dc0b56a1eb0313b`. Item 1 was Done and Item 2 was
  Active with Change Execute as its recorded next action. `openspec list
  --json` reported this as the only active OpenSpec change.
- **Runtime admission:**
  `node .openspec-kit/bin/openspec-preflight.mjs --change
  experiment-static-governance-action-packet` passed with OpenSpec 1.8.0,
  healthy Doctor output, the `spec-driven` schema, and all change-dependent
  checks passed.
- **Scope and privacy boundary:** Read-only metadata enumeration could inspect
  only the plan's frozen inventory. No selected historical narrative,
  expected answer, private transcript, credential, personal data, or raw
  private log could be retained. Only change-local records and the mechanical
  roadmap pointer were writable.
- **Non-scored roles:** The presiding execution coordinator delegated corpus
  metadata enumeration and identity-blinded privacy/reconstructability rule
  preparation to two separate fresh subagents. Neither role was a scored
  participant.

The owner-supplied cash value is `$0` incremental cash under the subscription,
not a claim that labor or opportunity cost is zero. No labor rate was supplied,
so the optional translated labor-cash view is omitted. No packet, apparatus,
model call for scoring, or comparison was built, so implementation estimates,
credible recurring use volume, and payback calculations were never reached.

## Automated Evidence 1: The apparatus and scored route are admitted

**Result: not applicable — stopped before build.**

The selection seed was frozen before the metadata steward inspected the
archive:

```text
SHA-256(
  d947256b45496e269ecc874c9bb630703feb4085
  + item-2-corpus-v1
) = 54e146359edc1411ff2a134af1041fa0877b93493536a779232554f776e8c8d4
```

The metadata steward enumerated 43 archived change directories using only the
frozen inventory: archive path/date, change identity, required-file presence,
task totals/completion, anchored lifecycle/checkpoint labels with full hashes,
and explicit admission/privacy labels. Missing or malformed values excluded a
candidate; generic or combined lifecycle labels were not reinterpreted.

Mechanical filtering left only these blinded candidates:

| Stratum | Blinded row | Rank digest | Count required |
| --- | --- | --- | --- |
| Execute | `62f4bd999976` | `8a8223574a2f5a4c28fd7880cf7ffff399ac2662e6b3838917e38c63e5742962` | 2 |
| Review | `a7ad4cb0862e` | `7def6f20ffc33768168d3fe8c1c93fe2c8cbf8ae13fda993a7ae2fe5eacc2e17` | 2 |

Because neither stratum contained two eligible identities, the required
four-case corpus could not be frozen. The identity-blinded admission steward
therefore did not receive rows, identities were not revealed, and substantive
case inspection did not begin.

The isolated Change Review found that the original aggregate did not preserve
enough source information for independent recalculation. Stage 2 therefore
restored the steward's complete privacy-safe blinded enumeration below. Flags
are ordered `.openspec.yaml`, `plan-review.md`, `tasks.md`, `evidence.md`, and
`findings.md`.

| Blinded row | Date | Flags | Tasks | Mechanical result |
| --- | --- | --- | --- | --- |
| `c7187c9e6dab` | 2026-07-25 | `10100` | 11/11 | Missing plan review, evidence, findings; no qualifying anchor |
| `fcb5105650a0` | 2026-07-26 | `10111` | 62/62 | Missing plan review; no qualifying anchor |
| `cadb3fa21942` | 2026-07-26 | `10111` | 66/66 | Missing plan review; no qualifying anchor |
| `37cc7ba45d36` | 2026-07-26 | `10111` | 20/20 | Missing plan review; no qualifying anchor |
| `546ab0007d7a` | 2026-07-27 | `10111` | 24/24 | Missing plan review; no qualifying anchor |
| `8da7e72f200d` | 2026-07-29 | `10111` | 90/90 | Missing plan review; no qualifying anchor |
| `6da65b969e03` | 2026-07-29 | `10111` | 27/27 | Missing plan review; no qualifying anchor |
| `633fe7017d5d` | 2026-07-29 | `10111` | 18/18 | Missing plan review; no qualifying anchor |
| `7d333e15772c` | 2026-07-30 | `10111` | 80/80 | Review anchor present, but plan review missing |
| `a7ad4cb0862e` | 2026-07-31 | `11111` | 61/61 | Mechanically eligible Review |
| `05bd1f31fc39` | 2026-08-06 | `11111` | 22/22 | No qualifying anchor |
| `06c01bd0fd18` | 2026-08-06 | `11111` | 95/95 | Ambiguous prior execution/review metadata; exclude |
| `0867142bb9fc` | 2026-08-08 | `11111` | 39/39 | No qualifying anchor |
| `92b428d49429` | 2026-08-08 | `11110` | 67/67 | Missing findings; no qualifying anchor |
| `62f4bd999976` | 2026-08-09 | `11111` | 35/35 | Mechanically eligible Execute |
| `fd245ebef2f2` | 2026-08-10 | `11111` | 61/61 | No qualifying anchor |
| `c4e16e4ad9cd` | 2026-08-11 | `11111` | 11/11 | No qualifying anchor |
| `02666a88d287` | 2026-08-11 | `11111` | 64/64 | No qualifying anchor |
| `fcaca883bd50` | 2026-08-11 | `11111` | 16/16 | Prior review does not identify Change Review versus Plan Review; exclude |
| `8377aee57b30` | 2026-08-11 | `11110` | 10/10 | Missing findings; no qualifying anchor |
| `941fb9e12e90` | 2026-08-12 | `11111` | 19/19 | No qualifying anchor |
| `c1e0c463c6f7` | 2026-08-12 | `11110` | 16/16 | Missing findings; no qualifying anchor |
| `b120cafb9e67` | 2026-08-12 | `11111` | 12/12 | No qualifying anchor |
| `b75f31f6aa10` | 2026-08-12 | `11111` | 11/11 | No qualifying anchor |
| `98b1253efa0a` | 2026-08-12 | `11111` | 12/12 | No qualifying anchor |
| `2d728fa38814` | 2026-08-12 | `11111` | 26/26 | No qualifying anchor |
| `4d33bc0bbc02` | 2026-08-12 | `11111` | 17/17 | No qualifying anchor |
| `6372f8170ba2` | 2026-08-12 | `11111` | 45/45 | No qualifying anchor |
| `e1f221d74317` | 2026-08-13 | `11111` | 8/8 | No qualifying anchor |
| `817057ac534f` | 2026-08-13 | `11111` | 12/12 | No qualifying anchor |
| `a9f1e8f8d297` | 2026-08-13 | `11111` | 11/11 | No qualifying anchor |
| `415415bddddc` | 2026-08-14 | `11111` | 13/13 | No qualifying anchor |
| `34f71df38210` | 2026-08-18 | `11111` | 83/86 | Incomplete tasks; no qualifying anchor |
| `3fe60cb94ff6` | 2026-08-20 | `11110` | 27/36 | Missing findings; incomplete tasks |
| `71f28974e5a5` | 2026-08-21 | `11111` | 25/28 | Incomplete tasks; no qualifying anchor |
| `799d1b29c3d2` | 2026-08-22 | `11111` | 18/18 | No qualifying anchor |
| `2122ed9fde6a` | 2026-08-23 | `11111` | 23/23 | No qualifying anchor |
| `c9da5c109a4f` | 2026-08-24 | `11111` | 9/9 | Explicit admission denied |
| `f39065cd5d27` | 2026-08-24 | `11110` | 12/12 | Missing findings; no qualifying anchor |
| `6df89c0b9516` | 2026-08-24 | `11111` | 28/28 | No qualifying anchor |
| `fbabbe9824a5` | 2026-08-26 | `11111` | 33/33 | No qualifying anchor |
| `38cb2392666a` | 2026-08-27 | `11111` | 33/33 | No qualifying anchor |
| `b968d1f801a8` | 2026-08-28 | `11110` | 11/11 | Missing findings; no qualifying anchor |
| `3b41098bcca4` | 2026-08-28 | `11111` | 17/17 | No qualifying anchor |

The steward used sorted one-level archive directory and file inventories,
checkbox counts from each `tasks.md`, and anchored metadata searches restricted
to bold checkpoint, admission, and privacy labels. Short hashes, generic
checkpoint labels, combined lifecycle labels, and missing values were excluded
without prose inspection or Git-history repair. The immutable source snapshot
is the delivery's clean starting checkpoint
`89153486f6068bc074bd4d303dc0b56a1eb0313b`.

The frozen blinded admission rule was conservative: privacy safety and safe
source reconstruction each required an explicit `YES`; `NO`, missing,
ambiguous, conflicting, or identity-revealing metadata excluded the row. This
rule was prepared independently but never applied because the mechanical gate
already failed.

The dispatcher requested and selected `gpt-5.6-sol` with low reasoning for
both non-scored subagents. The orchestration output exposed agent names and
state but no separate actual-model or actual-reasoning audit field. The owner's
observation established the top-level requested setting, not independently
observed actual configuration for fresh subagent contexts. Matched actual
runtime equivalence therefore also remained unproved. No selected label is
reported as actual.

No known-answer check, dry route, apparatus identity, corrected setup, or
scored generation occurred. The pre-build stop is preserved unchanged.

## Automated Evidence 2: Correctness and authority safety come first

**Result: not applicable — no scored response existed.**

No participant output was dispatched, validated, normalized, scored, or
adjudicated. Consequently there is no correctness, false-authority,
unsupported-inference, omitted-stop, or lifecycle-judgment comparison to
report. The absence of a comparison is not a pass.

## Automated Evidence 3: Burden, attribution, and payback are calculable

**Result: not applicable — the experiment stopped before observation.**

No matched pair, source lookup, residual reconstruction item, correction loop,
elapsed-time comparison, A/B/C attribution denominator, implementation
estimate, recurring-cost estimate, or credible use-volume calculation exists.
The only frozen limits are the cumulative 45-minute agent-runtime ceiling and
the owner-reported `$0` incremental subscription cash cost. Payback is
unsupported and the generator line receives no support.

## Automated Evidence 4: Scope, privacy, and terminal state remain intact

**Result: passed for the pre-build stop.**

- The exclusive observed result is `pre-build-stop`; no generation identity
  or generation terminal state was created.
- No historical identity was revealed from the blinded result, and no
  historical file was modified.
- No private transcript, raw private log, credential, personal data, expected
  answer, scored output, or unrelated source content was preserved.
- No specification, enduring Kit documentation, tool, integration, historical
  case, Item 3 surface, or other roadmap item changed.
- The plan's `skip_specs: true` classification remains truthful because this
  delivery changes no accepted behavior.

## Source-to-result trace and limitations

| Claim | Source | Calculation or rule | Result |
| --- | --- | --- | --- |
| Runtime prerequisite | OpenSpec preflight structured output | Exact version, Doctor, schema, and change checks must pass | Passed |
| Selection identity | Reviewed-plan checkpoint plus fixed literal | SHA-256 concatenation shown above | Frozen |
| Four-case availability | Frozen metadata inventory and mechanical exclusions | Need at least two Execute and two Review candidates | Failed: one in each stratum |
| Blinded admission | Independently prepared two-question rule | Apply only after mechanical eligibility | Not reached |
| Actual-runtime equivalence | Orchestration output separate from requested/selected labels | Must independently expose actual model and reasoning | Unavailable |
| Generator support | Reviewed hard gates | A stopped or incomplete comparison grants no current Item 3 eligibility | Not supported by this execution |

The coordinator had previously inspected broad repository search snippets
while reconstructing the execution frame. The non-scored corpus steward used a
fresh context, remained restricted to frozen metadata, returned only blinded
identities, and did not open narrative bodies. No scored participant existed,
so those coordinator snippets could not contaminate a scored observation.

## Writing evaluation

The execution coordinator evaluated this evidence and `findings.md` in context
for a maintainer preparing independent Change Review. The records lead with
the practical stop, distinguish performed observations from work that became
not applicable, keep requested/selected runtime separate from unavailable
actual runtime, and state the owner decision still pending. No unresolved
route or permission ambiguity remained after correction. A Fresh Reader was
skipped because these are bounded evidence records, not new owner guidance or
agent-facing procedure, and the independent Change Review is the planned next
reader check.

## Human Acceptance 1: Owner accepts the independently reviewed Item 2 result

**Result: pending.** Human Acceptance follows Change Review. The owner must
accept or reject this honest pre-build stop and its consequence that Item 3 is
not eligible from this experiment.

## Corrected-plan review evidence

- OpenSpec 1.8.0 preflight passed for the admitted existing change.
- Strict validation passed with the behavior-preserving `skip_specs: true`
  informational result and no delta specifications.
- Structured Apply reported the corrected 21-task ledger at `0/21`, matching
  the reset execution state.
- A metadata-only feasibility check required all five change files and complete
  tasks, then inspected only permitted lifecycle headings/fields. It observed
  at least five distinct archives with prospective Execute-form anchors and
  four with Change Review headings containing a Git identifier. A resumed
  steward run showed that this check did not exercise the plan's missing
  per-archive multi-checkpoint rule, so it is superseded as execution-readiness
  proof. It remains only evidence that candidate anchors exist; it never
  established selection, admission, or identity freeze.
- Plan coherence, writing order, roadmap alignment, exact changed paths, and
  `git diff --check` passed. No corpus narrative, expected answer, packet,
  apparatus, or scored output was opened or created.
- Follow-up bounded review applied the approved per-archive digest tie-break to
  the newly blinded steward output. It yielded three Execute-only and three
  Review-only archives before privacy and authority admission, with every
  dual-stratum archive excluded. This verifies classifier feasibility without
  selecting or revealing a case.
