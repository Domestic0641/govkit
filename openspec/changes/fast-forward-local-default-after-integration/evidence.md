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
passed; `git diff --check` passed. The focused outcome matrix above maps the
published-cleanup scenarios to the corresponding sequential test steps;
the integrate-route test covers caller preservation through publication.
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

- [Setup script](evidence/live-check.py)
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
