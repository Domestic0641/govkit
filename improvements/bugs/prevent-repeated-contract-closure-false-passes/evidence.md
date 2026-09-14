# Retrospective evidence for contract-closure convergence

Recording this evidence grants no lifecycle or implementation authority.

## Provenance and counting method

The primary published case checkpoint is
`6ebe7245fa225dc75e2d57bfc0295b54651732a7`. The later local Change Review
record is `48301622fab8a151e5838532c36072053db5e8d2`. Canonical `main` was inspected
at `9df136cd008dd972548a160e737e8c80a7311f3f` for related proposals and
comparison changes.

The investigation used repository history and durable roadmap, plan, finding,
evidence, implementation, and comparison records. It also used owner-supplied
external review and a sanitized retrospective reportedly derived from eight
presiding-agent sessions. The underlying private sessions and the external
reviewer's test environment were not independently inspected.

A major correction episode begins when review or actual use contradicts a
delivered result and returns it to implementation. Nested correction checks
belong to that episode. Planning-only refinement, lifecycle bookkeeping, and
owner-directed product evolution are separated.

The published ancestry contains 37 descendants after roadmap development: one
roadmap-review commit and 36 change-lineage commits. These commits represent six
completed major post-delivery correction episodes, plus nested corrections and
two material owner-journey redesign episodes. The later local review opens a
seventh episode but contains no completed correction.

## Lifecycle timeline

| Event | Checkpoints | Classification |
| --- | --- | --- |
| Roadmap development and review | `ae5673a6` -> `f176e039` | Four-item strategy; two review corrections. |
| Initial Change Initiate and Plan Review | `b7a422c0` -> `7c454af3` -> `29ee8898` | First plan, then five and three planning findings. Not execution cycles. |
| Initial delivery and correction | `0828cc37` -> `a5738fef` -> `fcd093e4` -> `d0ffeb8b` -> `f9c33133` | First post-delivery episode. |
| Legacy-session real-use failure | `4c3f3d89` -> `609937de` | Second episode; bounded recovery correction. |
| Owner-journey planning and delivery | `5a77962f` through `fc82e922` | Two major owner-directed redesigns plus recovery, audit, and selection corrections. |
| Broad ER reconciliation and delivery | `a561ff51` through `7f682820` | Third episode; includes full-Governance fallback. |
| XCR correction | `6725ca91` through `54718001` | Fourth episode. |
| ECR correction | `8b2b65d3` -> `693f71f8` | Fifth episode. |
| F correction and hardening | `bc52e3f5` through `6ebe7245` | Sixth episode. |
| Comprehensive WCR incorporation | `48301622` | Seventh episode opened; correction authority remains separate. |

Commit timestamps show about 40 hours from initial roadmap development to the
published `6ebe7245` target. That wall-clock interval includes gaps and is not
engineering effort.

## Correction-cycle analysis

| Episode | Principal finding class | Replacement proof | Later result and likely cause |
| --- | --- | --- | --- |
| Initial delivery | Canonical ownership, concurrency/retry, facts, public validation, context transport, checkpoint reconciliation. Mostly explicit requirements. | Serialization, identity, validation, transport, rendering, and observation-envelope checks. | Real use immediately exposed legacy recovery. Earlier proof did not close the complete retrieval-to-submit path. |
| Legacy recovery | Submission could not reconstruct state that retrieval had correctly classified as legacy. Explicit recovery contract. | Revision-zero reconstruction test and supported-session observation. | No later evidence shows this exact repair failed. Subsequent interface changes were separate owner evolution. |
| ER | Snapshot/YAML, packet binding, instructions, facts, unresolved behavior, audit, recovery, journey, and evidence. Mostly explicit; fallback and intent refinements were owner-approved. | Reconciled plan and complete delivery at `7f682820`. | XCR reopened 45 of 56 tasks. Several controls improved, but shared contracts remained only partially proved. |
| XCR | Complete canonical units, executable facts, identity, authority/projections, audit, fallback, lineage, snapshot boundary, and evidence. Explicit or reasonably derived. | Delivery `54718001`; records report 25 focused, 19 structural, and 109 integration checks. | ECR found supported-but-wrong declarations, schema mismatches, and omitted transitive semantics. |
| ECR | Fact behavior, public validation, trusted checkpoint, schema closure, conditional instructions, and evidence. Explicit. | Delivery `693f71f8`; records report 31 focused, 19 structural, and 112 integration checks. | F found remaining fact semantics and schema-admission gaps; applicability required an approved clarification. |
| F | Fact semantics, structural equivalence, applicability identity, and dependent evidence. Explicit plus one owner-approved interpretation. | `98a17d01` and the later hardening tree represented by `6ebe7245`; records report 34 focused, 19 structural, and 115 integration checks. | WCR found remaining schema, fact, unresolved-currentness/display, audit, and provenance defects. Replacement proof remained narrower than the closure claim. |
| WCR open return | Six existing-contract defects across the same families. | Local Stage 2 at `48301622` records reproduction, scoped invalidation, preserved evidence, and an authority stop. | No correction has been completed in the inspected record. |

Historical suite counts are repository-recorded observations, not tests rerun
for this improvement investigation.

## Recurrent invariant families

| Family | Repeated progression | Closure question |
| --- | --- | --- |
| Facts and provenance | Descriptive catalog -> registry binding -> exact declarations -> incomplete value, projection, failure, and freshness semantics | Does the declaration reach the actual supplier, validator, failure path, and consumer with the promised meaning? |
| Schema and runtime | Manual checks -> whole-judgment checks -> replacement checks -> custom schema evaluator -> remaining accepted-set differences | Is the relevant accepted and rejected set established independently in both directions? |
| Canonical instructions | Heading presence -> numbered procedure -> conditional units -> applicability identity | Was the required bounded instruction inventory defined independently of the extractor? |
| Packet and currentness | Self-consistency -> issued binding -> top-level digest -> referenced schemas -> unresolved-return bypass | Does every public outcome refer to the actual current decision-bearing context? |
| Authority and observations | Duplicate ownership, stale projections, observed HEAD substituted for trust | Are mechanical observations prevented from establishing semantic authority or trusted lineage? |
| Audit | Event existence -> failure paths -> partial-success truth -> missing successful snapshot event | Does the finite event contract cover every actual public operation and exit it claims? |
| Recovery and journey | Legacy reconstruction, nonzero retry, transport burden, missing unresolved display | Has the path been exercised from the real user or agent entry point? |
| Evidence and lineage | Complete labels, unavailable reviewed objects, amended identities | Are the current claim, actual proof, and immutable checkpoint distinguishable? |

The finding count is larger than the number of causal families. Closing only
the named counterexample allowed adjacent manifestations of the same assumption
to survive.

## Representative proof gaps

- `0828cc37` reported 21 completed tasks and passing suites before external
  review found five blocking categories plus a local checkpoint defect.
- `7f682820` reported complete delivery before XCR reopened 45 of 56 tasks.
- `693f71f8` included declaration mutation tests, but several validators and
  runtime paths remained weaker than those declarations.
- `6ebe7245` hardened unknown-keyword handling, but the later whole-change
  review found other schema constructs and unvisited branches still lacked
  the promised admission behavior.
- The inspected fact implementation accepted any object for
  `openspec.health` and omitted promised compatibility or progress-state
  information from two projections. The later local review records executable
  reproduction; this investigation independently confirmed the source
  relationships, not those executions.

Historical task markers need not all be erased. The task ledger already
distinguishes some historical completion from reopened obligations. The defect
is restoring a current broad claim without adequate replacement proof.

## Checkpoint evidence

The owner-supplied external review could not resolve `61b96068...` or the older
`2a0f4eae...` checkpoint. Local inspection found authentic objects for both,
plus `5e411479...`. Reflog evidence shows that each cited object was later
replaced through amendment rather than preserved in the published ancestry.

`61b96068` and `6ebe7245` share parent `98a17d01`; their trees differ only in
findings, evidence, and snapshot attribution. This supports reuse of narrowly
matching source observations. It does not authenticate historical test runs,
restore the reviewed ancestry, or turn an unavailable remote checkpoint into
available evidence.

The later local review preserves those objects in a bounded evidence pack.
That closes local source-loss risk for the retained objects, not the historical
lineage or attribution defect. Checkpoint procedure correction remains owned by
the separate `reconcile-checkpoint-amendment-rules` proposal.

## Comparison cases

| Case | Substantive correction pattern | Use in this assessment |
| --- | --- | --- |
| `require-external-advisory-preservation-decision` | One delivery correction, then a separate archive recovery. | Shows that a narrow change can converge through one correction. Its completed interval was about 16 commit-clock minutes. |
| `preserve-reviewed-checkpoints-and-trial-isolated-change-work` | Four grouped post-delivery correction or walkthrough episodes, plus completion reconciliation. | Shows similar late owner-journey and permissive-oracle patterns in a moderately complex governance change. HA1 was waived, not passed. |
| `correct-governed-branch-publication-and-cleanup` | Several grouped returns involving happy-path proof, GitHub policy composition, pagination, fallback, simplification, unsupported rules, and evidence scope. | Shows recurrence across declaration, real operation, and proof boundaries. |

These cases are selected contrasts rather than a representative sample. File
counts, timestamps, task counts, and review labels are not comparable measures
of productivity or quality by themselves.

## Presiding-agent retrospective synthesis

The supplied retrospective reports these session-level observations that Git
does not fully preserve:

- initial feasibility explicitly left invocation, compaction, and model receipt
  unproved;
- remediation began before the owner approved Stage 2;
- owner questions exposed invocation, transport, authority, recovery, and
  explanation defects during late journey walkthroughs;
- an internal reviewer was dispatched without the required owner-selected
  route/profile and was interrupted;
- the owner introduced the full-Governance fallback;
- the owner corrected a final latest-batch handoff to require whole-history
  review; and
- large context, session transitions, and recovery caused operational friction.

These observations narrow the proposal. They support early journey diagnostics,
authority-sensitive returns, and cumulative proof reassessment. They do not
justify a transcript archive, a model-performance conclusion, or attribution
of particular defects to compaction or familiarity.

The retrospective's claim that no cumulative escalation mechanism existed is
too broad. Canonical rules already include cumulative review, proof reset, and
a two-correction limit followed by owner decision or requalification. The
evidence instead supports a gap in how replacement proof established closure.

## Source preservation and limitations

The three packet files preserve the external investigation's material
diagnosis, history, invariant analysis, alternatives, boundaries, confidence,
and retrospective influence. The complete supplied attachments are not copied
because this curated record preserves the needed reasoning without private
local or session locators. The source review remains attributed as
owner-supplied external advisory work; its test results remain reported
evidence rather than local reproduction.

Strongly supported causes are intrinsic complexity, self-hosting risk,
owner-directed evolution, implementation omissions, test-oracle weakness,
evidence overclaim, recurring adjacent contract defects, and checkpoint
handling. Correction-local scope is supported by the recurring families and
the recorded latest-batch handoff correction. Context load and familiarity are
plausible amplifiers. Intentional disregard, a single-model cause, a universal
failure rate, and a numerical avoidable-rework percentage are unsupported.
