# Change Review — clarify-governed-target-identity

## Receipt and Preflight

The owner supplied the complete external Stage 1 packet by manual return in
this conversation. It inspected `8d4e3ba6b3305d615d46d63c22824bee4bff0462`
against stable-plan base `4f2e946a`. No Issue was published or consumed.
The reviewer reported no blocking issues, no plan defects, and two low-severity
observations. Its full 22-path review and five review-focus conclusions are
accepted subject to the gap checks below. This is external advisory work,
not an internally dispatched reviewer run.

Receipt enters Stage 2 under human provenance in the continuing Execute/Review
run. HEAD and the clean registered change worktree match the inspected commit;
OpenSpec 1.14.1 preflight is healthy, planning complete and all 13 tasks done.
Original coverage is new / Focused. Scope and effects are known: bounded branch
fact collection, target error recovery, generated identity guidance and tests.
Named risks are unsafe-path evidence, error-code preservation and source/output
coherence. Complexity is bounded and changes are reversible. Uncertainty is
limited to live-agent behavior and reviewer probe verification, not target or
plan meaning. Existing local sources and focused tests directly prove the
mechanical claims; no extra harness, live run or strategic work is warranted.

## Preserved Stage 1 result

1. Branch evidence: named `lstat` checks enforce valid change identities,
   reserved archive exclusion, safe parent directories and a regular marker.
   Collection reuses the branch cache, records provenance and reports path
   errors as unknown. It grants no target-selection authority.
2. Validation order: schema validation precedes the non-slug check, which
   precedes `target.selected`. Earlier empty/whitespace refusals are preserved.
3. Recovery: both codes use the exact approved conditional branch line,
   catalog command and one-resubmission sentence; hint failure preserves the
   original code and remaining recovery output.
4. Guidance: bare identities cover existing and owner-authorized new targets;
   the generated AGENTS copies and Establish/Continue fact lists are coherent.
5. Proportion: no dependency engine, normalization, suggestions, new code or
   persistent coordination was introduced. The current implementation is
   sufficient for the approved outcome.

The reviewer reran the three code suites and reported 107 passes with clean
Git state. It did not independently inspect generated Markdown/HTML line by
line or rerun generation consistency and strict validation. Local Stage 2
owns those gaps. Live recovery, comprehension and Pi reload remain unproved.

## Stage 2 dispositions

### CR-1 — parent-symlink test coverage

Accepted as a bounded implementation-only proof correction. The existing
change-directory symlink test does not exercise the higher parent positions,
although the implementation already refuses them. Extend the existing fixture
in `tests/governance-fact-catalog.test.mjs`: temporarily replace each of
`openspec` and `openspec/changes` with a directory symlink to its original
contents, require `branchTarget(repo, 'change/active')` to return null, and
restore the directory after each observation. Reuse this fixture; add no
harness, production change, document contract or planning task.

Repeat that test file and generator consistency. Completion requires both
parent cases to pass and source state to remain intact. Preserve runtime,
parser, rendering, validation and documentation evidence because their source
and assumptions are unchanged. Earlier proof remains valid for its original
cases; the parent-position gap closes only after the added assertions pass.
Route: Change Execute under the owner's continuing exact execution authority,
then bounded context-integrated Change Review.

### CR-2 — repeated recovery wording

Acknowledged; retain current delivery. The two failure-reference descriptions
and runtime formatter contain the same recovery wording. The reviewer offered
one shared module constant as an optional extraction and explicitly permitted
accepting the current form. There is no observed drift or behavior defect.
The approved plan requires one runtime formatter, which exists; focused tests
protect its exact output and generation derives references from the command
source. Adding a constant is not necessary to resolve this review. No waiver
of required checks is claimed. Revisit only if recovery wording changes or
drift appears. Error contracts, documents and tests remain unchanged.

## Local gap checks

- Counts reconcile: runtime 97 + fact catalog 4 + parser 6 = the reviewer's
  107. Delivery also ran two documentation tests, totaling 109. There is no
  discrepancy or duplicate-test claim.
- Generated consistency and strict validation pass at the inspected delivery;
  local generated-source and affected consumer inspection closes the
  reviewer's documentation limitation.
- The probe incident is preserved separately in evidence. No persisted action
  is associated with its tool call and no matching private attempt file remains
  in the observed temporary inventory. The guard operated after shell
  execution, so its error does not prove that the commands never ran. No
  outcome from those probes is accepted as recovery proof. Current receiving
  qualification succeeds independently.
- Delta inventory: five ADDED requirements, with no same-title counterparts
  in the current accepted specifications. No MODIFIED scenario set is being
  omitted; strict validation passes. The Decision 5 ownership overlap remains
  the second-integrating change's duty, not a present delivery defect.

## Checkpoint route

The delivery commit `8d4e3ba6` is published and substantively reviewed; preserve
it. Review transfers only this findings record and the Stage 2 evidence addition
into the same-context CR-1 correction batch. Change Execute owns only the named
test correction and those exact incoming records. One linked successor uses
`execute: clarify governed target identity`; no amendment, push, acceptance,
archive or integration effect is authorized by this receipt. Expected source
changes are limited to the fact test plus the two records.

## Status

CR-1 resolved at `1c12ec740b291ee7c2004644346dac536fa92e42`. Automatic
correction return is bounded / Verification, context-integrated: only the
existing fact test and qualified review records changed, production source and
protected plan are identical, both parent cases passed, and no new claim beyond
parent-path refusal was introduced. Direct inspection confirms fixture
restoration and unchanged group membership. No new defect was found.

Completeness: CLI Apply reports all 13 tasks complete. Correctness: all five
delta requirements and their scenarios map to reviewed source and applicable
proof. Coherence: design Decisions 1–5, generated consumers and the proportional
test boundary remain intact. Automated Evidence 1–3 are supported within their
tested conditions; the optional live check is outside scope. CR-2 remains a
nonblocking retained design. No finding, plan contradiction or required proof
gap remains open.

Stage 2 is stable and the delivered outcome is ready for Human Acceptance.
The owner must decide whether to accept the reviewed branch identity guidance
and deterministic recovery behavior, with the recorded live-use and reviewer
incident limitations. No live experiment is required for this decision. Human
Acceptance remains pending; no approval, archive or integration is inferred.

Terminal-record checkpoint: preserve reviewed correction `1c12ec74`; record
this bounded review result and its evidence in one local linked successor using
the existing `execute: clarify governed target identity` message. The successor
changes records only and neither invalidates nor reopens delivery proof.

## Changed-base reconciliation review

Owner Direction “reconcile” authorized Execute's within-plan changed-base
recovery after completion rehearsal failed. Delivery checkpoint
`8859918b0b44dcb68738455aa1263b37303cdc19` merges recovery `d2ca9c2a`
with published main `122166e5` and preserves all prior delivery/review evidence.
Automatic Preflight classifies this return as bounded / Verification,
context-integrated: source-owned effects are known, protected plan meaning is
stable, and the overlap was already anticipated by design Decision 5.
Imported main history is independently accepted baseline, not new target scope.

Direct inspection confirms the exact identity sentence in the now-canonical
agents-block template, its generated root copy, and both facts in Establish
and Continue. T's continuation/provenance rules are retained. Generated
conflicts were resolved through the canonical generator; the runtime test
conflict retains both branches' complete regression cases. No production
helper/fact/presenter/command line differs from the previously reviewed change.
Accepted specs, roadmap and improvement trees equal T. Reconciliation of the
spec conflict occurs by importing the current accepted base before archive,
not by Execute writing new accepted requirements.

Correctness and coherence are supported by 98 runtime tests and 12
fact/parser/documentation tests passing on merged source, generation
consistency, strict validation, direct tree comparisons and a passed archive
rehearsal against exact T. CLI progress remains 13/13. No new defect, plan
contradiction, omitted scenario or documentation ownership issue was found.
CR-1 remains resolved and CR-2 nonblocking. The reviewer-incident and live-use
limits remain unchanged. The five delta requirements still have no same-title
accepted counterparts and remain archive-applicable.

Stage 2 is stable. The owner’s explicit “HAS pass and comlete” accepted the
reviewed target behavior with its limits. That behavior, observable recovery
output and required guidance are unchanged; the source move was already part
of the approved Decision 5. Human Acceptance is therefore preserved for the
unchanged result, not inferred from tests or extended to new behavior. Owner
Direction “reconcile” authorizes the base incorporation; prior completion
Direction remains applicable. The terminal review-record successor supplies
the new accepted checkpoint A for completion. There is no new acceptance
label or invalidated human observation requiring another owner decision.

Checkpoint route: preserve substantively reviewed `8859918b`; one local
record-only successor retains `execute: reconcile clarify-governed-target-identity with main`.
Only this findings addition and the corresponding evidence are included.
Completion must freshly requalify target and policy and rerun rehearsal before
its real archive; no completion operation is performed by Review.
