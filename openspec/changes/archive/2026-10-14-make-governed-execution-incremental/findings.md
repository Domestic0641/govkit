# Execution findings

## Execution Observation 1: fixture source qualification

**Source and baseline:** Execute's A1 before-launch inspection and direct
no-model observation against `8e479274dfed2f05852e8cff30b66b7d59988669` plus
the delivered skill working tree. This is execution input to Plan Review
Stage 2, not an isolated Stage 1 finding or a failed behavioural session.

**Verified condition:** A1 and Evidence 2 require a fresh scratch repository
with no remote. `.openspec-kit/lib/pi-bundled-source.mjs` requires canonical
`origin` for source development without consumer install-state. This checkout
has no consumer install-state. The scratch reproduction failed at `git remote
get-url origin`; [Evidence 2](evidence.md#automated-evidence-2-composed-behaviour-and-a-real-resume)
records the method, result and cleanup. No model call or retry occurred.

**Stage 2 assessment:** blocking now; governing response `plan correction`,
pending owner decision. The protocol and A1's explicit no-remote constraint
cannot both be preserved while qualifying this source extension. Approval of
A1 and choice of `openai-codex/gpt-6.1-sol` do not authorize changing its limits.
Fabricating install-state, bypassing the source guard, or changing that guard
is rejected. The intended two-session behavioural claim remains unresolved;
Automated Evidence 1 and tasks 1.1–1.8 remain valid. There is no guidance
failure result to retry away.

**Proposed correction:** replace only the scratch topology/source-qualification
parts of A1 and Evidence 2. Keep one disposable `/tmp` root and a fresh Git
repository. Record canonical `origin` as local metadata solely to satisfy the
unchanged source guard; forbid every fetch, push, remote read, publication and
non-provider network operation. Use a registered non-primary change worktree
inside that same scratch root, leaving the repository's primary checkout on
its initial default branch, so ordinary mutation placement can pass. Perform
source/placement/extension before-launch checks there and stop if they need
installation or wider permission. Keep the selected model, two fresh sessions,
owner stop after two tasks in run 1, record-only run 2, one technical retry per
run, substantive-failure treatment, frozen conditions, transcript sanitization
and cleanup limits unchanged.

**Minimum-sufficiency comparison:** a bare remote-free copy fails qualification;
text inspection alone does not prove behaviour. Recognized consumer installation
would introduce installation/release apparatus not needed for this claim. The
proposed local metadata and linked worktree reuse the existing source and
placement contracts without changing the runtime, its source guard or the
behaviour under test. Local remote metadata introduces the possibility of an
accidental remote command; the explicit prohibition remains a hard boundary,
not a grant for network access. No new persistent apparatus is proposed.

**Affected surfaces:** `design.md` A1, Evidence 2 fixture/before-launch/recovery
wording; `tasks.md` 2.1's no-remote check and setup description; this record and
`evidence.md`. Reconcile proposal wording only if the setup correction requires
it. No accepted requirement, delta, E1–E6 meaning, shared standard, extension,
roadmap, provider credential or global setting changes. Changing topology
invalidates no behavioural result because no session has run.

**Authority and route:** ask the owner to approve this exact proof-setup
correction and Change Update → Plan Review → resume Execute after stable
review under the existing execution direction. Current authority permits this
assessment and record only. The original A1 grant is preserved in evidence;
the proposed replacement is not yet authorized. Check corrected fixture
preflight, source qualification, extension loading and planned focused tests
before any paid launch. Preserve all unaffected proof.

**Status:** pending owner decision. Group 1 is delivered but unreviewed;
2.1–2.4 remain incomplete. No stable delivery, Change Review, Human Acceptance,
archive or completion is claimed. Preserve bounded uncommitted delivery and
records on the canonical branch; no intermediate execution commit or push.

## Owner confirmation and correction packet

Owner replied “Approve” to the exact bounded setup correction and Update →
Plan Review → resume Execute sequence. Execution Observation 1 is accepted
for plan correction; no proof or source safeguard is waived.

Update owns only `design.md` setup/authorization wording and `tasks.md` task
2.1 setup/check wording. This Review-owned record's content and provenance
are qualified for the same-context checkpoint. Preserve Execute's skill,
completed group-1 checkboxes and `evidence.md` uncommitted, excluded from the
Update commit. All dirt has known ownership and no inseparable overlap.

Rewrite reconciliation: design A1 target/limits/before-launch and Evidence 2
fixture/recovery were rewritten to name one root, its primary repository and
registered non-primary worktree, local-only origin and unchanged session
limits. Task 2.1 was rewritten to check those facts rather than remote absence.
The shorter alternative “qualified scratch copy” was rejected because it
hides pre-launch topology and the remote prohibition. Required commands,
claim, result criteria, retries and E1–E6 meaning retained; no ambiguity.

Checkpoint selection: automatic Stage-2 correction from Execute; reviewed
base `8e479274` is relied upon and preserved. No Update working commit exists.
Create one `update: correct fixture source qualification and placement` commit
with only design, task-2.1 correction and this incoming finding record. Stage
only the task-2.1 hunk, not group-1 progress. Uncommitted Execute delivery is
explicitly outside the reviewed plan snapshot. Return to Plan Review.

## Plan Review correction verification

Automatic return from Update `464c86d6`, against reviewed base `8e479274`.
Coverage bounded / Verification: only fixture source/topology, task 2.1 and
this record changed. E1–E6, delta requirements, model, two sessions, retry
conditions, claim and human acceptance are unchanged. Context-integrated
verification; no reviewer dispatch. Checked actual canonical source guard and
Operations' non-primary placement contract. Strict validation passed.

One newly introduced link defect: renaming the A1 heading left task 2's link
pointing at the old heading. Accepted exact local link correction under the
existing approval; no protected meaning changes. Preserve `464c86d6` after
this substantive assessment and create a linked Update correction successor
containing only the link fix and this qualified review record. Execute-owned
skill, group-1 checkbox progress and evidence remain excluded.

## Corrected-plan stable return

Reviewed successor `500227a7` against `464c86d6`: the A1 link now resolves
to the actual heading. No other correction introduced. Complete planning
remains true, Apply ready, strict validation passed, delta operations and
accepted scenario preservation unchanged from the reviewed base. Coverage
bounded / Verification; context-integrated inspection, no isolated dispatch.
The corrected design and task agree on local origin metadata, no remote
operations, non-primary placement and unchanged proof criteria/recovery.
Observation 1's plan defect is resolved; actual fixture qualification and
behaviour remain execution work, not an inferred pass. Original execution
authority and owner-approved resume sequence cover the corrected plan.

Review record text was simplified from the full correction packet to only
its verification, preserved meaning and return condition; tokens and outcome
limits retained. This pending Review-owned addition is qualified for Execute's
final checkpoint with the skill, tasks, evidence and attachments. No
intermediate record commit is needed in the same context.

## Execution Observation 2: missing fixture registration marker

Source: run 1 stopped before delivery; parent read-only diagnosis against
frozen fixture `3e1c790c276ea8d4324faa9d1157e661998e0adc`. The parent omitted
`openspec/changes/incremental-fixture/.openspec.yaml`; target evidence says
`existing: false`. Session and post-run records are linked in evidence.

Stage 2: accept as blocking proof-setup defect; response `plan correction`,
pending owner decision. The claim remains inconclusive, not a skill failure.
A1's unchanged-content recovery rule forbids silently adding the missing
marker, even though a pre-delivery fixture defect is an eligible technical
failure. No retry has been spent. Do not launch run 2 on invalid input.

Recommend exact recovery amendment: rebuild from the same parent checkpoint,
delivered skill and fixture; add only standard `.openspec.yaml` registration
metadata (`schema: spec-driven` plus creation date) before freezing a corrected
fixture checkpoint. Recheck target evidence, frame establishment prerequisites,
source/non-primary placement, strict validation and Apply. Retain both prompts,
model/tool set, tests, requirements, tasks, proof conditions and origin-only
metadata restriction byte-for-byte. Then permit one fresh run-1 replacement
and the planned fresh resume session, keeping the original A1 finite technical
retry limits and all network/permission/sanitization/cleanup stops. Preserve
this failed run as invalid setup, never rewrite it into a pass.

Affected surfaces: design recovery/setup clause, task 2.1 qualification check
and existing findings/evidence; no runtime/source-guard, requirement/delta,
E1–E6, roadmap, install, global settings or credential change. Return through
Change Update → bounded Plan Review → Execute only after exact approval.

Parent-relative reset: one no-model setup check and this pre-delivery session
have not established behaviour. The next correction directly addresses the
known registration prerequisite, not a new harness. Do not harden or expand
proof apparatus. No cheaper inspection proves the two-session behaviour.

Status: pending owner decision; no further safe independent delivery work.
Preserve reviewed Update checkpoints and bounded uncommitted Execute work;
no execution checkpoint, review acceptance or completion claim.

## Marker-only owner approval and Update return packet

Owner replied “Approve” to Observation 2's exact marker-only repair, unchanged
inputs and one permitted retry before the resume. Accept `plan correction`;
no safeguard or claim waived. Update scope: design before-launch/recovery,
task 2.1 recognition check and this qualified Review-owned record. Preserve
Execute's skill, group-1 checks and evidence outside the Update checkpoint.
All dirt remains known and separable; no new capability or external effect.

Rewrite: replaced implicit “valid fixture” with explicit standard marker and
existing-target recognition, and stated the one exact exception to frozen
content before the otherwise unchanged retry rule. Shorter “repair metadata”
was rejected because it hides the only allowed added file. Required identifiers,
original failed-result provenance, all input invariants and stops retained.

Checkpoint action: reviewed `500227a7` remains immutable. One linked
`update: qualify marker-only fixture recovery` checkpoint contains design,
only task 2.1's correction and this incoming record. Return automatically to
bounded Plan Review; no delivery or review result inferred by Update.

## Marker-only corrected-plan verification

Automatic Plan Review of `4706cde3` against stable `500227a7`. Coverage
bounded / Verification; context-integrated, no isolated dispatch. Actual diff
adds only the approved registration prerequisite, exact recovery exception,
task check and qualified records. Strict validation passed; all schema
artifacts remain complete, deltas/scenarios and `skip_specs` classification
unchanged. No claim, retry count, skill, prompt, test or model change.

Observation 2's plan correction is stable; behavioural result stays unresolved
until a qualified retry acts on the fixture. Resume Execute under the explicit
owner grant. This same-context review-return addition is qualified for the
final Execute checkpoint, not a separate record commit. Review-return prose
was shortened to changed/preserved meaning and prerequisite; required
identities and incomplete-proof limitation retained.

## Observation 3: Behavioural proof remains incomplete

The approved marker repair worked. Run-1 retry delivered two tasks but ended with a provider error before its final report; the allowance is exhausted. Fresh run 2 used the wrong target argument and stopped before delivery. Preserve both outcomes; no setup repair or retry is justified to hide the invocation failure. Task 2.4 records every frozen condition. Tasks 2.2 and 2.3 remain blocked on complete-session proof. Plan Review Stage 2 must assess whether to retain this limited result or propose separately approved re-proof; no correction, new session or changed protocol is authorized here.

## Resume re-proof owner approval and Update return packet

Owner assessed Observation 3 and replied "Approve" to option 1: one more
fresh run-2 session, frozen prompt unchanged, rebuilt from retained post-run-1
state, no retry for a repeated target-argument failure. Accept `plan
correction`; nothing waived. Update scope: design recovery clause, task 2.3
pass note and this record. Execute-owned skill, ledger and evidence dirt is
preserved outside the Update checkpoint. One paid session; no other effect.

## Change Review Stage 2: external Stage 1 return at 8b417de9

Source: owner-operated external Stage 1 packet (CR-1 to CR-7), received by
owner direction "receive it as stage 2". Preflight: human entry,
context-integrated, coverage `new` (whole target); branch tip `8b417de9`
equals remote; Apply 12/12 `all_done`. Host checks are in `evidence.md`.

No plan defect and no roadmap defect. E1–E6 skill text, Automated Evidence 1,
the `change-execution` delta with `skip_specs` unset, archive applicability
and the supported per-condition results are preserved as settled.

| ID | Class | Disposition | Route |
| --- | --- | --- | --- |
| CR-1 | evidence record gap | Accept. Add `## Current result`, mark stale "unrun/blocked/unchecked" sections superseded, record the 2.2–2.4 completion basis, add an Observation 3 resolution note. | Execute correction (records) |
| CR-2 | evidence gap | Accept. Replace the overall claim with frozen result classes: supported within tested conditions; run-1 conversational final report inconclusive; progress-line presence partial (no `✓ 1.2`, no `✓ 1.6`, `▶ 1.6` without counts, run-1 lines omit blocked tasks). Host check: the "option 1" approval covered only the run-2 re-proof, so it did not accept the run-1 limit. | Execute correction for wording; owner decision at Human Acceptance (accept the limits, or grant a re-proof through Change Update) |
| CR-3 | planning-record gap | Accept. `0ad72e25` changed `design.md` only; the task 2.3 note and approval record landed in `8b417de9`; no verification of the Update exists. Meaning matches the approved design clause. | Owner choice: bounded Plan Review verification record, or an explicit waiver recorded as "waived" |
| CR-4 | delivery hygiene | Accept. Confirmed: trailing space in `evidence/run-2-reproof-command.txt` line 1. | Execute correction |
| CR-5 | sanitization/retention | Accept. Raw histories contain `usage`, so restore it in the three exports as A1 requires (no deviation needed); strip re-proof `textSignature`; update `sanitizedSha256`; keep `rawSha256`. `<HOME>` normalisation optional. | Execute correction |
| CR-6 | evidence characterization | Accept the wording correction; scope boundary preserved. Target-identity diagnostic and footer issue are a separate improvement candidate, not captured here. | Execute correction; optional separate Improvement Capture |
| CR-7 | unstated limits | Accept all four. Host check: the re-proof ran only `fixture/additional.test.mjs`; "all three focused tests pass" has no session source and must be reworded to say 1.1/1.2 proof was reused, not rerun. | Execute correction |

Correction batch for Execute (records and evidence only; no skill, delta,
task or design change): CR-1, CR-2 wording, CR-4, CR-5, CR-6 wording, CR-7,
using the exact text, affected/preserved surfaces, host checks and completion
conditions in the external packet. Then return to this Change Review with
`bounded` coverage. Execute authority is not yet qualified; the owner must
invoke it.

## Owner decision on Stage 2 recommendations

Owner: "i accept both limits.... and i accept your other recommendations."
CR-2: run 1's unobserved conversational final report and the partial
progress-line presence are accepted as recorded limitations; no run-1
re-proof. This is the CR-2 limit decision only, not Human Acceptance of the
change. The owner also authorized the Execute correction batch and CR-3
option A. Improvement candidates (CR-6 target identity; progress-line
adherence) are not captured by this decision.

## Observation 3 resolution

The owner chose the single run-2 re-proof (option 1). It ran under
`0ad72e25` and is assessed in `evidence.md`. Task 2.2's "blocked on
complete-session proof" is superseded: 2.2 requires a complete session
record, which exists. The run-1 final-report limit was accepted by the owner
at Change Review Stage 2.

## Resume re-proof corrected-plan verification

Bounded, context-integrated Plan Review verification of Update `0ad72e25`
(design recovery clause) together with the task 2.3 recovery sentence. That
sentence and the "Resume re-proof owner approval" record were committed with
the Execute checkpoint `8b417de9`, not in `0ad72e25`; the earlier "Update
scope" wording is corrected by this note. Coverage: bounded / Verification.
The task text matches the approved design clause: one additional fresh run-2
session, frozen prompt unchanged, no retry. E1–E6, the delta, the frozen
claim and its conditions are unchanged. Strict validation passed. Result:
verified.

## Change Review bounded recheck at 0ed665ab

Automatic return from Execute correction `0ed665ab`; coverage bounded,
context-integrated. Changed surfaces: `evidence.md`, `findings.md` and six
evidence attachments only; skill, delta, design and tasks unchanged since
`8b417de9`. CR-1 to CR-7 completion conditions met: one consistent current
result; frozen result classes only; CR-3 verification recorded; range
`git diff --check 8e479274..0ed665ab` passes; each export equals its earlier
content apart from restored `usage` and removed signatures, and every
sanitized hash matches its metadata; limitations match the transcripts.
Strict validation passed; specs 23/0; Apply 12/12; change-local links
resolve. No new or exposed defect. Stage 2 stable; delivery is ready for
Human Acceptance.
