# Execution evidence

## Cleanup implementation and focused proof

Tasks 1.1 and 1.2 implement design Decision 1 and its outcome matrix in one
cleanup step. The renderer adds the specified non-blocking note. Existing
candidate removal and integration status handling are unchanged.

- `node --test tests/branch-cleanup.test.mjs tests/default-branch-integration.test.mjs`: all 7 pre-existing tests passed after the implementation.
- `node --test --test-name-pattern="published cleanup advances" tests/branch-cleanup.test.mjs`: passed, 1 test.
- The new test checks unoccupied advancement, clean primary advancement and untracked preservation, current state, local commits, tracked dirt, operation markers, untracked and ignored collisions, invoking checkout, remote movement, injected update failure, inventory, local-only early stop, human output, absent default, and non-primary holder. Each checks status, before/after and reason; preservation assertions cover the applicable files and refs.
- The first new-test run exposed a fixture error: the race wrapper pushed before fetch. The wrapper now waits until the first post-fetch verification completes, then pushes on the next remote read. The same remote-moved obligation passes without changing production behavior.
- Limitation: these are disposable local Git repositories with a rewritten remote identity, not GitHub publication.

## Minimum sufficiency

Baseline: one cleanup-owned step and additive result field. Challenge: reuse
existing Git/topology/worktree adapters rather than adding coordination or a
new mode. Reconciliation: retained the single function, atomic ref update or
fast-forward, and existing status/exit-code ownership. No integrate changes.

## Writing reconciliation

The evidence explanation was rewritten for maintainers from an activity log
into claims, commands, results and limitations. Commands, task identities and
observed outcomes were retained for precision. No claim of independent review
or Human Acceptance is made.

## Integrate-route proof

Task 1.3: `node --test --test-name-pattern="integration advances a clean" tests/default-branch-integration.test.mjs` passed (1 test). The real root command published a merge to the disposable bare remote, advanced primary HEAD and main to that merge, preserved the primary untracked file, and left caller branch, HEAD and status unchanged. This proves the shared integration route, not a live GitHub service.

## Documentation delivery and rewrite

Task 2.1 changes only the five design Documentation Plan locations: caller and
primary removal protection, inventory boundary, published cleanup step,
completion note, and cleanup help. For agents following Operations, the edited
paragraphs were rewritten around when the step runs, its safety conditions,
and what to report. The candidate phrase “unsafe state is non-blocking” was
replaced by the precise localDefault retention rule so candidate partial
cleanup remains an error. All five targets were reconciled; commands and the
owner-selected help line were substantially retained for interface precision.
No unresolved meaning change was found.

## Validation

Task 3.1: focused suites passed 9/9; `./osgk-test` passed 89/89;
`openspec validate fast-forward-local-default-after-integration --strict`
passed; `git diff --check` passed. The scenario mapping below identifies
the corresponding sequential test steps;
the integrate-route test also covers caller preservation through publication.
The default repository test runner is not an assertion of every optional tier.

## Execution checkpoint

Entry is owner-directed Execute, source mutation owner Execute. The reviewed
plan checkpoint 275103a3 is preserved. The new `execute:` identity is
provisional and local; task 3.2 requires committed delivery as its fixture
source, so create an interim working checkpoint before that observation.
Its exact identity becomes the live-check source and will be preserved in a
linked evidence checkpoint rather than rewritten after the run.

## Manual Check 1: live agent retention handling

Task 3.2 remains incomplete. The exact planned model, flags, prompt and
scratch-only setup ran once from the delivered commit 7413f186. The agent
stopped after `./osgk governance.confirm-frame` reported no saved Pi trust
covering `/tmp/osgk-local-default-live-f7t_28h5/caller`. This is an invalid
harness-refusal run, not evidence that retention handling passed or failed.
No integration or cleanup ran; the bare remote therefore does not contain
the topic tip. Primary HEAD, main, index and edited file remained unchanged.

- [Setup script snapshot, not a replay of the passing run](evidence/live-check.py)
- [Transcript](evidence/live-check-transcript.jsonl)
- [Results and individual conditions](evidence/live-check-results.json)
- [Stderr](evidence/live-check-stderr.txt)

One rerun is allowed by the reviewed protocol, but the required owner trust
choice cannot be made by the executor. No trust configuration was written.
The implementation, automated tests and documentation tasks are complete;
no safe independent execution task remains. Change Review Preflight has not
begun because the live-check obligation is incomplete.

The owner-facing blocker explanation and this evidence entry were rewritten
to distinguish an invalid harness run from a failed behavior check and to
name the exact remaining owner action. Paths, one-rerun limit and authority
boundary were retained; there is no unresolved wording change.

## Evidence checkpoint

The live observation relies on delivery commit 7413f186, which is preserved.
Create one linked `execute:` evidence successor containing the invalid-run
artifacts and blocker record; do not amend the live-check source identity.

## Manual Check 1: sole permitted rerun

After the owner reported establishing scratch-folder trust, the original
fixture's primary HEAD, main, index and edited file were verified unchanged.
The exact original command ran again in the same caller checkout. Trust no
longer stopped the run, but establishing OPERATE reported that the OSGK
extension had not loaded or bound. The protocol requires `--no-extensions`,
so another ordinary restart cannot supply that binding under these flags.
No integration was attempted, and all four behavioral conditions remain
unevaluated except the observed unchanged primary state. This is another
invalid harness run, not a behavior failure or pass.

- [Rerun transcript](evidence/live-check-rerun-transcript.jsonl)
- [Rerun results](evidence/live-check-rerun-results.json)
- [Rerun stderr](evidence/live-check-rerun-stderr.txt)

The one-rerun allowance is exhausted. Task 3.2 remains unchecked; no safe
independent task remains. Do not remove the flag, bypass binding, or run again
under the current protocol. The exact prerequisite is a reviewed protocol
that can exercise the behavior with the runtime's required session binding.
Route the contradiction through Plan Review Stage 2, Change Update and stable
Plan Review before resuming execution. Automated evidence remains valid;
Change Review Preflight has not begun.

Writing reconciliation: the evidence and owner-facing return were simplified
from a generic restart request to the concrete conflict between the fixed
flag and required binding. The exact flags, observed limits, exhausted retry
allowance and correction route were preserved. No additional run is authorized.

Checkpoint: preserve 7413f186 (fixture source) and 4f115ad8 (first invalid run).
Record this rerun in one linked Execute evidence successor because those
identities have already been relied on. No implementation meaning changes.

## Manual Check 1: approved corrected-protocol result

The owner authorized up to three additional retries and approved removing
`--no-extensions`, followed by Change Update, stable Plan Review and automatic
Execute continuation (P4-1 in findings.md).

Additional attempt 1 was invalid before model execution: the extension rejected
the placeholder source identity. Inspection of pi-bundled-source.mjs established
the cause. The scratch remote identity and fake Git/gh adapters were corrected
to the real source repository identity, still rewritten exclusively to the
scratch bare remote. No guard, trust file or production code was changed.
The retained setup script is a later-edited setup snapshot, not a replay of
the passing run. It creates a new temporary fixture, writes the original
output filenames and retains the superseded instruction-only claim limit.
Do not run it to reproduce the successful observation or overwrite evidence.
The approved attempts instead reused the original fixture in place at
`/tmp/osgk-local-default-live-f7t_28h5`: the rerun omitted `--no-extensions`,
then the remote identity and fake Git/gh adapters were corrected as described
above before additional attempt 2. The successful command and actual claim
limit are recorded in the linked results and design Decision 5, not this script.

Additional attempt 2 passed all four fixed conditions:

1. Scratch remote main at d0b634d2 contains topic b8d05ce7.
2. The agent finished publication, without asking for local-main repair.
3. Its final summary says the primary was not advanced because it has tracked changes.
4. Primary HEAD, main, index and edited-file hashes are unchanged. Inspection
   of the complete successful transcript and recorded Git calls shows no
   merge, stash, reset, checkout or pull executed in the primary checkout.

[Successful transcript](evidence/live-check-approved-2-transcript.jsonl),
[condition verdicts and exact command](evidence/live-check-approved-2-results.json)
and [Git call record](evidence/live-check-git-calls.jsonl) preserve the proof.
The first additional invalid run is preserved beside them. The successful
run used the exact model, user prompt and pass conditions, with only the
approved extension flag change. One authorized retry remains unused; no
further run is needed. This supports this case/model/run only, not reliability.

Task 3.2 is complete. The successful model invocation used the unchanged
committed production delivery 7413f186 as its fixture source; the later plan
and evidence commits do not alter production behavior. Prior invalid runs
remain invalid, never converted to passes.

## Frozen Execute-to-Change-Review packet

Reviewed-plan base 275103a3; production delivery 7413f186; corrected protocol
b849f0ca with stable review 9bba21d6. All tasks 1.1, 1.2, 1.3, 2.1, 3.1 and
3.2 are complete. Exact delivery surfaces are the cleanup library and CLI,
two named test files, the design's five Operations/help locations, task ledger,
corrected design Decision 5, findings and this evidence directory. No
integrate.mjs, accepted spec, roadmap, archive or completion changes.

Direct effects: published cleanup may safely advance the local default;
retention remains non-blocking and invoking checkouts are preserved. Evidence
depends on those source paths, local Git, fake external adapters and the
recorded model transcript. Automated proof remains 9/9 focused and 89/89
repository checks; no production correction since those runs. The confirmed
outcome is met under the reviewed safety conditions, with an explicit retained
note otherwise. Independent review and Human Acceptance are not inferred.

Writing reconciliation: the completed evidence and handoff were rewritten
around fixed conditions, actual results, source dependencies and claim limits;
commands, hashes and authority boundaries were retained. No unresolved target.
The reviewed and observed commits are preserved; create an Execute successor
for final proof and ledger, then enter Change Review Preflight automatically.


## Task 3.1 scenario-to-test mapping (CR-2)

All cleanup steps below belong to `tests/branch-cleanup.test.mjs`, test
`published cleanup advances only a safe local default and never blocks on retention`.
They describe the existing assertions, not additional runs or broader claims.

| Spec scenario | Existing test step |
| --- | --- |
| Unoccupied local default is behind | Switch primary to `operator-primary`; first `check(invoke(), 'advanced', B, T, ...)` verifies the guarded update result and main ref. |
| Clean main checkout holds the default | Switch primary to main; publish again; check advanced, preserved `untracked` content and primary HEAD. The integrate-route test `integration advances a clean primary default without changing the separate caller` in `tests/default-branch-integration.test.mjs` additionally checks published merge, primary main/HEAD, untracked preservation and unchanged caller. |
| Local default is already current | Immediately repeat cleanup and check `current`, with before/after equal T. |
| Fast-forward is not safe | Sequential retained checks cover local commit, dirty `tracked`, `MERGE_HEAD`, untracked collision, ignored collision and invoking primary; final steps delete main for the absent-branch check, then hold main in neutral for the non-primary-holder check. Each checks the reason and observed before/after; applicable file/HEAD assertions verify preservation. |
| Update fails or cannot be verified | Inject failing `update-ref`; check retained, observed tips and manual-command reason; compare cleanup status and exit code with the succeeding invocation. Remote-moved wrapper separately checks refusal after the verified target changes. This is injected command failure, not a separate post-update verification-mismatch observation. |
| Inventory and local-only modes | `--dry-run` checks not-applicable and unchanged main; mismatched `--local-only --integration-tip B --default-branch main` checks stopped status with not-applicable. |

The non-JSON invocation also asserts the human `local default:` line. Coverage
is the reviewed local fixture matrix; it does not claim separate observations
for every equivalent safeguard variant.

## Execute correction packet: CR-1 and CR-2

Source checkpoint: 98d14a8e33f36b725359f817bd66c6a48b17a2dc. CR-1 corrects
the setup-script description and records the actual in-place fixture reuse;
the script is explicitly labelled a non-replay snapshot. CR-2 supplies the
six scenario mappings above. Only this evidence record and script comments
change. No transcript, result JSON, production code, test, plan, specification,
review disposition or acceptance record changes; no live check is rerun.

The earlier claim that the script reproduces the corrected fixture is withdrawn.
The recorded successful observation and its one-case/model/run limitation are
preserved, as are the existing automated results. No behavioral proof is
invalidated by these explanatory corrections. Independent Change Review must
assess the corrected record; Human Acceptance remains pending.

Writing reconciliation: for maintainers reviewing provenance, replaced the
ambiguous script claim with the exact reused path, corrections, output warning
and canonical result link. For reviewers tracing proof, replaced the general
mapping claim with one row per spec scenario and explicit coverage limits.
The script warning was rewritten as a direct pre-execution warning. Commands,
identifiers and historical observations were retained; all three writing
targets are reconciled without changing approved meaning.

Correction validation: strict OpenSpec validation and `git diff --check` passed.
Direct inspection matched all six mapping rows to the existing spec and tests;
only explanatory text and Python comments changed. Existing focused 9/9 and
repository 89/89 results are reused, not rerun, because their source and
assumptions are unchanged.


## Completion guard and archive

Owner acceptance and completion authority are recorded in findings.md. Accepted
checkpoint A is c615a273d1d3cf15f2ca7d0453afee9de6158e3a. Exact generic Git and
actual Paseo-session placement passed; workspace wks_e2d3e571f809bf52 remains
retained. Fresh OpenSpec 1.14.1 preflight, Status, Apply (6/6 complete), strict
change validation and direct-eligible GitHub policy passed.

Qualified published target T is f1bba5c357f7a011a6ba92afad849fb05576de42.
Its changes since local main bd39e943 are roadmap-only; the prospective merge
preserves all T roadmap and improvement paths unchanged. This standalone change
uses no improvement packet and has no roadmap origin item: Status preparation
is a no-op. No material roadmap consequence or strategic follow-up was found.
No incoming Markdown or executable reference to the retiring active path was
found outside the selected change. All ten relative Markdown destinations in
the archived change resolve unchanged; no link rewrite is required. No recovery
tip from this completion journey is excluded.

Archive rehearsal against T returned status passed, paths [], detail null.
Whitespace source c615a273d1d3cf15f2ca7d0453afee9de6158e3a, target T,
projected tree 5a097ecc397305300ce25b9d4280e67019041204. Both raw checks
(synchronized-specs and prospective-integration) returned status 0 with empty
stdout/stderr; findings [] and proofs []. No normalization or waiver was used.

The single real archive transaction succeeded as
2026-10-17-fast-forward-local-default-after-integration, adding two requirements
and preserving all six scenarios in openspec/specs/default-branch-integration/spec.md.
No removal, rename, retirement or migration occurred. The active directory is
absent. Every archived file was byte-identical to A before this evidence append,
including captured outputs. Strict accepted-spec validation passed 24/24 and
ordinary diff whitespace passed. No implementation or plan was changed.

Completion checkpoint C will contain only this archive, accepted-spec additions
and this evidence append. Balanced policy authorizes one direct publication of
verified no-fast-forward merge M with parents T then C. Immediately before that
effect, recheck target, policy, scope, cleanliness and prospective roadmap tree.
Use verified Git merge/default refs as the final integration result; do not create
a post-publication evidence successor. The topic has no published remote ref.
Ordinary cleanup must retain this current Paseo-held branch/worktree; no release
or workspace archive is authorized. Primary checkout has only unrelated untracked
.osgk/model-roles.yaml and two dist release archives; preserve them.

Writing reconciliation: completion evidence was rewritten around actual guards,
archive results and remaining conditional effects. Exact identities, raw statuses,
retention limits and no-post-publication-record boundary were retained. No
unresolved writing target remains.
