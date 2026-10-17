# Execution evidence

## E1 — Bounded attestation verification (tasks 1.1 and 1.2)

Claim: publication is never retried; only an unavailable-attestation verification
step is retried, with six calls and five 5-second waits at most. Exhaustion
returns the immutable tuple and both exact verification argv; other errors
retain their identity and fail immediately.

- `node --check scripts/release.mjs`: passed.
- `node --test --test-name-pattern 'attestation|publication' tests/osgk-release-bundle.test.mjs`: 5 passed, 0 failed.
- The `v1.13.0` message is represented verbatim in the stdout delay case;
  stderr and the optional `found` wording are covered by the exhausted case.
- Limitation: fake GitHub calls and sleep prove coordination, not live GitHub
  timing or output stability. No real release was performed.
- BASELINE → CHALLENGE → RECONCILE: retain one verification helper and the
  existing publication sequence. No retry framework or persistent state is
  needed. Making publication async is necessary for the injected delay.

Writing reconciliation: rewrote this record for reviewers around claim,
command, outcome and limit; kept exact identifiers and commands.

## E2 — Canonical source and caller preservation (tasks 2.1 and 2.2)

Claim: the fetched default commit supplies both source and builder. A dirty
topic checkout remains unchanged after success, builder failure, invalid JSON
shape, source mismatch and tag conflict. Missing approval stops before fetch.

- `node --test --test-name-pattern 'canonical source|predecessor identity|attestation|publication' tests/osgk-release-bundle.test.mjs`: 7 passed, 0 failed.
- The fixture uses a local bare remote and real Git worktrees, with different
  canonical and topic builders. It compares branch, HEAD, porcelain status,
  worktree list and tags after each operation; no live network is used.
- Invalid builder output refuses before publication. Exact predecessor argv
  and worktree cwd are checked through the injected spawn boundary.
- Corrected the stray forced-tag `+` in design Decision 2's example. Task 2.1,
  the spec and Plan Review F2 already require the non-forced refspec. This is
  a faithful wording correction, not a new choice or weaker safeguard.
- BASELINE → CHALLENGE → RECONCILE: retain the existing builder CLI, one
  temporary detached worktree and finally cleanup. No clone, new builder,
  persistent coordination or test framework is introduced. Only the four
  supported builder output fields enter the candidate tuple.
- Limits: native Windows proof remains outstanding; fake GitHub metadata does
  not prove live GitHub availability or publication. Cleanup failure preserves
  the original error and reports the cleanup path separately.

Writing reconciliation: the design example retains its exact command except
for the settled removal of `+`; the evidence explanation was shortened around
its claim, result and limitations without changing the approved meaning.

## E3 — Release guide (task 3.1)

Updated only candidate-source and publication/verification passages in
`docs/release-readiness.md`. Compared each claim with `scripts/release.mjs`
and design Decisions 1–2: canonical source and builder, caller preservation,
source binding, retry bounds, code 2, verification-only recovery and the
superseding-release route are all present. Other guide content and navigation
remain unchanged; `docs/testing.md` and the existing executable inventory
retain their current purpose and trigger.

Same-context rewrite target reconciliation:
- Candidate-source paragraph, for maintainers building a candidate: simplified
  to the execution order and defined the temporary worktree as a separate
  checkout. Retained caller-preservation and missing/conflicting-tag limits.
- Publication paragraphs, for maintainers approving a release: separated source
  approval, publication and verification recovery at their action boundaries.
  Kept exact flags, error tokens, limits and permissions.
- Evidence sections E1–E3, for delivery reviewers: shortened around claims,
  commands, results and limitations. No unresolved meaning remains.

## E4 — Linux validation (task 4.2, Windows result pending)

- `node --test tests/osgk-release-bundle.test.mjs`: 18 passed, 0 failed,
  0 skipped. Includes the literal `v1.13.0` delayed-attestation regression.
- `./osgk-test`: 88 passed, 0 failed, 0 skipped (default tier).
- `openspec validate harden-release-command --strict`: valid.
- `git diff --check`: passed.
- A parallel tool batch did not start two commands; both were subsequently
  run directly. No failed test result was discarded.
- Broader check rationale: required by the reviewed plan for release-facing
  changes; focused proof exercises actual local Git/process boundaries.
- Native Windows task 4.1 and its addition here remain pending. These Linux
  results do not qualify native Windows or a real immutable publication.

## Execution checkpoint and transfer

Run: Pi session `01a1466d-dea9-77a5-bcd2-7c67fb35135b`, Execute for
`harden-release-command`, owner-approved Sol handoff. Reviewed immutable base:
`c00cd7fc2bc78ca8bf0c4dab40b92bda1635792b`. All changes are execution-owned:
`scripts/release.mjs`, `tests/osgk-release-bundle.test.mjs`,
`docs/release-readiness.md`, and this change's `design.md`, `tasks.md`,
`evidence.md`. No accepted specs, other changes or roadmap paths are edited.

No working commit exists yet; select the first `execute:` working commit,
message `execute: harden release source and attestation verification`. This
checkpoint is required by task 4.1 for the Windows bundle. Its source identity
will be relied on by that evidence, so preserve it and record final platform
results in a linked successor rather than amending it. The final Execute
packet will include both checkpoints. No push or release is authorized.

## E5 — Windows transfer blocked (task 4.1)

The full-history bundle was created from implementation checkpoint
`a96ed6ca2872f92527cc0fa438c7e9bf09fcfde8` with `git bundle create
harden-release-command.bundle HEAD --tags` in the approved Linux
`~/.cache/paseo-windows/work-laptop/in` staging area.

The approved work-laptop binary transfer returned `uncertain` /
`RPC_RESPONSE_UNAVAILABLE`, request
`5ee0ee2f-a55b-463d-9170-5c9e8333c98f`. One `windows_result` collection
returned the same uncertainty. A read-only `windows_list` found only `tmp`
in this checkout's session directory, but still reported the upload and
move as unfinished. Absence of the bundle does not prove the move terminated.

No clone or Windows test was started. The transfer was not replayed. No
fallback host was used while the first operation remained uncertain.
`windows_cleanup` has not been run because commands that may use the staged
upload have not been proved inactive. Retain the Linux bundle for recovery;
remote upload/session residue remains unresolved. Reconcile the exact request
before any retry, cleanup or fallback. Windows evidence is blocked, not passed
or waived. Task 4.2 remains incomplete only because its required Windows
result is missing; all its Linux checks passed in E4.

All safe independent implementation, documentation and Linux verification
work is finished. Remaining tasks: 4.1 (uncertain remote transfer) and 4.2
(depends on 4.1's native result). Change Review has not been entered because
delivery and required platform evidence are incomplete.

Checkpoint decision: preserve the bundled implementation identity above;
create one linked `execute:` successor containing only this blocker record.
Entry remains owner-authorized Execute; source owner is Execute. This is a
stopped-run evidence checkpoint, not acceptance or a delivery-complete claim.
Writing reconciliation: simplified the blocker report to observed result,
unknown state, prohibited replay and exact recovery prerequisite; retained
request identity, pending cleanup and evidence limits.

## E6 — Laptop recovery and partial native proof

The owner authorized the separate direct plugin manifest repair on laptop and
RDP, then directed laptop work to continue, with RDP deferred. Laptop plugin
inventory initially showed enabled/failed: exact Paseo 0.11.2 requirement versus
installed daemon 0.11.4. The approved manifest-only change to `>=0.11.2` was
readback-verified and the plugin reloaded to running. The original source edit
is in the separate `paseo-remote-exec` checkout, not this change's delivery.
RDP's configured source directory was unavailable; it was not changed.

### Transfer recovery

The old MCP result remained cached as uncertain. A direct read-only query
returned `COMMAND_RESULT_UNAVAILABLE`, not proof that the old command finished.
After the owner said “Try again” to the bounded diagnostic proposal, request
`89b8381f-4376-4299-9d5d-059e14a5c883` completed: no other process command line
referenced the exact old session/upload paths, the old destination was absent,
and the upload SHA-256 matched Linux. This is a bounded process/path observation,
not a whole-host descendant census. Session cleanup then succeeded, but the MCP
server continued reporting old upload/move residue. That residue was not deleted.

The branch had advanced through merge `67fbc6b2cd2085f813db72e2086cd630eefe7a6e`
from the completed model-role change. Inspection found no changes to this
change's tasks or evidence; fresh runtime and actual-session checks passed at
that checkpoint. A new full-history `HEAD --tags` bundle was created and staged
under a new name without replaying the uncertain move. Its verified SHA-256 was
`c89c1fdc2145e192b0a5847ed279beee3dd58a27df71b719238b951fb768999f`.

### Native attempts and stopping decision

1. Request `92d742c5-bce3-4926-831a-bee27ff931e2` failed during clone setup:
   PowerShell's terminating-error preference treated normal Git stderr as an
   error. The clone was removed; tests had not run.
2. Request `bca092ef-ca98-4bdc-9b7a-655d0bb4c492` used native exit-code checks
   and exposed Windows filename-length failures in archived evidence paths.
   The clone was removed. [Checkout log](evidence/windows-checkout-failure.log)
   proves that setup blocker, not an implementation failure.
3. Parent-relative proof reset: the unresolved decision remained the required
   full native release-file result. The cheapest faithful correction was
   command-local `GIT_CONFIG_COUNT/KEY_0/VALUE_0` selecting `core.longpaths=true`
   for Git and child Git processes, plus a shorter clone directory. No persisted
   Git, user or system setting changed. This retained full history, catalog tags,
   the exact test file and cleanup obligation; no alternate proof harness was
   introduced. It was the final permitted recovery attempt.

Request `b1bd1836-9489-4536-9c74-5b3ebab54e3b` reached the tests on laptop
`C3LV99J4`, Node `v24.20.0`, Git `2.55.0.windows.3`, then returned uncertain /
`DEADLINE` at approximately 122 seconds. Pending results were collected without
restarting the command. The [partial native log](evidence/windows-partial-tests.log)
shows 15 passing cases, including all new attestation and canonical-source
regressions. It contains no final suite summary. The full file is not passed.
The timeout may have interrupted a packaging case or cleanup; the log does not
establish which, and surviving descendant processes are not ruled out.

The log was collected through the approved Linux `/out` staging area.
`windows_cleanup` was attempted and refused with `COMMAND_MAY_BE_ACTIVE` for
session `s-8cd0aa280723`. That session/clone and original upload residue remain
unresolved. No command was replayed after the deadline. No settings, software,
release, publication or RDP effects were performed in these attempts.

Task 4.1 remains blocked: the full native result and cleanup are incomplete.
Task 4.2 remains open because it must include that complete Windows result.
E4's Linux evidence is preserved; no acceptance or waiver is inferred. No safe
independent delivery task remains. Further host recovery or a longer bounded
run requires a new owner-approved recovery envelope; do not silently increase
the retry budget or treat the 15 passing cases as the full required proof.

Checkpoint: preserve relied-upon implementation `a96ed6ca`, stopped-run record
`ef53dea6` and merged base `67fbc6b2`; create one linked `execute:` evidence-only
successor. Owned paths are this record and the two linked logs. No review or
completion authority is claimed. Writing reconciliation: simplified this
record around observed outcomes, limits and exact recovery prerequisites;
retained identifiers, raw log bytes and all unresolved cleanup conditions.

## E7 — Complete native Windows result (task 4.1)

The owner explicitly authorized the proposed extended recovery: read-only
process reconciliation followed, only after inactivity, by one unchanged test
run with a 10-minute timeout, log collection and staging cleanup. No process
termination or persistent setting change was authorized or performed.

Diagnostic `403961e3-f039-4e81-81d9-255749f29ba2` found no process referencing
the test, candidate/source fixture names or staging path; the clone remained.
The first continuation `226c2931-1a2a-4534-889b-ba1f6589e884` failed before any
test ran because Windows PowerShell could not remove long paths in that clone.
The correction used the existing Node runtime's `fs.rmSync` for the same exact
staging clone. It changed only setup/cleanup, not source, test or pass criteria.
This setup-only failure is retained here; no additional full test was run.

Request `35900a55-d173-49b2-a47c-bc1d4d88fed4` completed with exit 0 on
`C3LV99J4`, Node `v24.20.0`, Git `2.55.0.windows.3`. The unchanged command
`node --test tests/osgk-release-bundle.test.mjs` passed all 18 tests, with
0 failures, cancellations or skips. Suite duration was 112478 ms; the whole
clone/test/cleanup command took 127378 ms, within its 600000 ms deadline.
This confirms that the earlier 120-second wrapper was insufficient; E6 is
partial evidence, not a test failure or a weakened success criterion.

The [complete native log](evidence/windows-complete-tests.log) was retrieved
through the approved Linux `/out` directory; retrieved SHA-256:
`68b01fef0a48ef4c2b53936cd69de7a5b868b81cb83491c4e31ca16db670b53b`.
The log captures Git's existing CRLF warnings; these were not hidden and no
host/user configuration was changed. Command-local `core.longpaths=true`
remained limited to the fixture command and its child Git processes.

The command removed its clone through Node in `finally`; `windows_cleanup`
then reported `clean` and removed session `s-8cd0aa280723`. It still reports
historical unfinished work for the original failed upload and old destination
`s-41bad676356d` (already removed during E6). No full cleanup of that original
upload is claimed. This residue is separate from the tested clone and does not
invalidate the complete run. No destructive recovery outside staging was done.

The tested checkpoint was `67fbc6b2`; production code, test file and guide are
unchanged through `ba9e7781` (only evidence was added). The new attestation,
source/caller-preservation, source-binding and tag-conflict obligations are
supported within these native conditions. Live GitHub timing, arbitrary future
hosts and real immutable publication remain outside this proof. No real release
was run. The earlier task 4.1 block is resolved; the original-upload residue
remains a disclosed operational limitation, not a pass or waiver.

Writing reconciliation: simplified E7 for reviewers around permission, known
setup cause, complete result and separate cleanup limitation; preserved the
failed-attempt history and exact commands/identities. Copied log content is
retained as captured evidence (Git applies its existing text line-ending policy).

## E8 — Final validation and frozen Execute packet (task 4.2)

At merged checkpoint `ba9e7781` plus E7's evidence/task updates:
- `node --test tests/osgk-release-bundle.test.mjs`: 18 passed, 0 failed/skipped.
- `./osgk-test`: 89 passed, 0 failed/skipped. This refresh covers the intervening
  model-role merge; the earlier 88-test result is preserved in E4.
- `openspec validate harden-release-command --strict`: valid.
- `git diff --check`: passed.
- Windows: E7, all 18 passed without skips. The source report's literal
  `v1.13.0` delayed-attestation regression passes on both platforms.

Delivery scope from reviewed-plan base `c00cd7fc2bc78ca8bf0c4dab40b92bda1635792b`:
`scripts/release.mjs` implements bounded verification, canonical source worktree
and builder execution, non-forced tags and approved-source binding;
`tests/osgk-release-bundle.test.mjs` provides focused coordination and real Git
regressions; `docs/release-readiness.md` updates only candidate/publication
passages; this change's `design.md` fixes the settled stray forced-tag marker,
`tasks.md` records completion, and `evidence.md` plus `evidence/*.log` preserve
proof and recovery. No builder changes, accepted-spec edits, other changes or
roadmap mutations were authored by Execute. The intervening model-role merge
is upstream composition, not this delivery's review scope.

All 7 tracked tasks are complete after this record. Independent review and any
acceptance decision remain pending. The frozen result retains the exact planned
behavior, safeguards and proof obligations; `skip_specs` remains unset with a
release-readiness delta. No live release was run. No production/test/guide
change after bundled `67fbc6b2` invalidates native E7 proof. Remaining uncertainty
is live GitHub output/timing and the original upload residue described in E7,
not the native regression result. Deferred RDP plugin work remains separate.

Checkpoint decision: create one linked `execute:` successor of relied-upon
`ba9e7781`, preserving original implementation `a96ed6ca` and later evidence
checkpoints. Owned paths in this batch: `tasks.md`, `evidence.md` and
`evidence/windows-complete-tests.log`. Message:
`execute: complete native Windows proof and release delivery`.
Automatic Change Review Preflight receives the committed scope and selects
review coverage/mode; Execute makes no review-stability or acceptance claim.
Writing reconciliation: condensed the packet to changed effects, required
proof, unchanged boundaries and limitations; all durable writing targets are
accounted for in E1–E3 and E6–E8, with no unresolved protected-meaning change.

## Change Review evidence (planner session, 2026-10-16)

| Check | Command / source | Result |
| --- | --- | --- |
| Strict validation | `openspec validate harden-release-command --strict` | valid |
| Focused suite | `node --test tests/osgk-release-bundle.test.mjs` at `8c5cb918` | 18 tests, 18 pass, 0 fail, 0 skipped |
| Range whitespace | `git diff --check c00cd7fc..8c5cb918` | exit 1; only verbatim Windows logs flagged (CR-2) |
| CR-1 reproduction | scratch repo, `git worktree add` via symlinked temp path, then `prune` before delete | porcelain lists real path; residual `prunable` entry observed |
| Isolated Stage 1 | `session-handoff.mjs start --kind change --baseline c00cd7fc…` | contained `pi-reviewer`, Opus 5.5 / low, one finding |

Claim status: verification-only retry and source binding are **supported
within tested conditions** (Linux and one Windows host). The
caller-unchanged guarantee is **contradicted** for symlinked temp paths
(CR-1). Live GitHub attestation timing remains **inconclusive** and
unclaimed.

## Review correction CR-1 / CR-2 (Execute, 2026-10-16)

- **CR-1 fix:** `scripts/release.mjs` `buildCanonicalCandidate` cleanup now
  deletes the temp directory first and then runs `git worktree prune`. This
  replaces the exact-path `worktree list` match and the conditional
  `remove --force`. Prune drops any registration whose directory is gone,
  whatever path spelling Git recorded, and that includes a partial
  registration left by a failed `add`. Errors still raise
  `release-source-cleanup-failed`.
- **CR-1 proof:** the real-Git source test now repeats success and forced
  build failure with `TMPDIR` reached through a symlink, then asserts the
  caller snapshot (`worktree list --porcelain` included) is unchanged. Before
  the fix it failed with `prunable gitdir file points to non-existent
  location`; after the fix it passes. That case skips on `win32`, where
  `tmpdir()` ignores `TMPDIR` and creating a symlink may need privilege.
- **Results (Linux):** `node --test tests/osgk-release-bundle.test.mjs` gave
  18 passed, 0 failed, 0 skipped. `./osgk-test` gave 89 passed, 0 failed,
  0 skipped.
- **Windows:** E7 (18/18) predates this change to the cleanup block, so it no
  longer covers cleanup behavior on Windows. It is still valid for every
  other release surface. No Windows rerun was performed, because that needs
  separate owner approval.
- **CR-2:** the earlier statement that the whitespace checks passed covered
  authored files only. `git diff --check` over the delivery range flags the
  verbatim Windows captures under `evidence/*.log`. Those captures are kept
  byte-faithful on purpose and are excluded from that claim.
- **Windows rerun (owner-approved, blocked):** the owner approved one
  focused native run of `tests/osgk-release-bundle.test.mjs` at `98d79cc0` on
  the work laptop. A Git bundle was created in the Linux `in` staging folder.
  `windows_put` refused before any upload: `work-laptop not approved for this
  session`. Nothing ran on Windows and nothing was staged there. The run waits
  for the owner to enable session-level work-laptop approval.
- **Windows rerun, second attempt:** at the owner's "Try again", `windows_put`
  refused with `SERVER_ALREADY_RUNNING`: another server instance already
  serves this checkout. Nothing was uploaded or run. Per host policy the
  attempt stopped; the owner must close the other instance or run from it.
- **Windows rerun, third attempt (completed):** after the owner said "Try
  again", the upload succeeded (`windows_put` request
  `d2e3eb32-b010-41ef-970d-4442f49c3b34`, SHA-256 `5bc32472…`). That first
  bundle was a setup defect: it was built without `--tags`, unlike E5. On host
  `C3LV99J4` (Node v24.20.0, Git 2.55.0.windows.3) the run at `98d79cc0`
  passed 12 and failed 6. Every failure was `git rev-parse v1.x.0` on a
  missing release tag. The CR-1 source/cleanup test passed. The log is
  [windows-cr1-untagged-tests.log](evidence/windows-cr1-untagged-tests.log)
  (SHA-256 `49fa4742…`), kept as setup-failure evidence, not a code result.
- **Windows rerun, corrected setup:** the bundle was rebuilt as in E5
  (`--tags`, 59 tags). The same command, test file and pass criteria were used,
  with only setup changed. Run request `29cd6acc-daf5-4d71-b2f0-5f27d77dcc3b`
  exited 0: 18 passed, 0 failed, 0 cancelled, 0 skipped, in 125.7 s within the
  600 s limit. The [complete log](evidence/windows-cr1-complete-tests.log) has
  SHA-256 `237035ef…`. The clone was removed through Node, and
  `windows_cleanup` reported `clean` for session `s-80fbb51b241f`. CR-1
  cleanup on Windows is **supported within tested conditions**. The symlinked
  `TMPDIR` case is skipped by design on `win32`, so it was not run there.

## Change Complete — 2026-10-17

Owner requested completion after explicit Human Acceptance recorded in
`findings.md`. The stable bounded review resolved CR-1 and CR-2 and restored
native Windows proof; those dispositions establish the confirmed outcome
within the recorded tested conditions. Completion reuses that judgment, not
a new substantive review. The earlier completion stop wrongly treated the
absence of a particular sentence as missing judgment; it was retracted.

Accepted checkpoint A: `2d161b5082c3d206ad8a5c6cc0099467977aaaf1`.
Qualified published target T: `abc04f0d7a502f91899b2efee0b0c30605e475a8`.
Runtime preflight: OpenSpec 1.14.1, healthy root and exact canonical worktree.
Actual-session check passed; retained workspace `wks_6d9f5cfce1d46f67`.
Status/Apply: complete planning and all 7 tasks complete. Strict validation
passed. GitHub policy: direct-eligible, merge commits compatible. Balanced
repository policy authorizes one integrated-default publication.

This is standalone: origin-item Status preparation is a no-op. Current
published strategy retains separate CLI actions, direct integration and model
handoff objectives; release source selection and delayed verification do not
change their priority, sequence, dependencies, boundaries or objectives. No
strategic follow-up or roadmap write is warranted. Prospective merging preserves
T's roadmap tree. No historical roadmap effects occur in this change's lineage.

Used packet drift check: T's active harden-release-command packet is byte-equal
to its confirmed-plan source at `7b83bbb5`. The complete inherited history
contains only its confirmed whole adoption, archive and disposition among
improvement effects. No unrelated packet removal or rewrite enters the merge.
No unfinished completion recovery tip exists. Historical Windows upload residue
remains disclosed in E7 and is not cleanup permission.

Link inventory: five evidence links stay relative within the archived folder.
The proposal's improvement link gains one parent segment to resolve from the
archive. The adopting packet's disposition points to the archived proposal.
No other incoming active-change link or executable dependency was found.
No external or fragment-only affected destination was found. These are the
only link rewrites; link text and historical claims remain unchanged.

Accepted-spec comparison: one existing requirement changes only its delayed
attestation exception, preserving its scenario; three requirements and their
eight scenarios are added. No retirement, rename, migration, note removal or
skip_specs applies. Rehearsal validates the complete prospective merge and
strict specs. Raw whitespace is not clean: captured Windows output is retained
byte-identically under the bounded preserved-evidence policy. No normalization
or waiver is required. Full rehearsal diagnostics and byte proofs follow.

```json
{
  "status": "passed",
  "paths": [],
  "detail": null,
  "whitespace": {
    "source": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
    "target": "abc04f0d7a502f91899b2efee0b0c30605e475a8",
    "tree": "374b35c62e612b6b72ed5198121c6b7d16065c5a",
    "checks": [
      {
        "name": "synchronized-specs",
        "status": 0,
        "stdout": "",
        "stderr": ""
      },
      {
        "name": "prospective-integration",
        "status": 2,
        "stdout": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log:7: trailing whitespace.\n+ \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log:263: new blank line at EOF.\nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-complete-tests.log:7: trailing whitespace.\n+ \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-complete-tests.log:7: trailing whitespace.\n+ \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log:7: trailing whitespace.\n+ \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log:117: trailing whitespace.\n+  \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log:160: trailing whitespace.\n+  \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log:185: trailing whitespace.\n+  \nopenspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-partial-tests.log:7: trailing whitespace.\n+ \n",
        "stderr": ""
      }
    ],
    "findings": [
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log",
        "line": 7,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-checkout-failure.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log",
          "sourceBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4",
          "destinationBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log",
        "line": 263,
        "message": "new blank line at EOF.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-checkout-failure.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log",
          "sourceBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4",
          "destinationBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-complete-tests.log",
        "line": 7,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-complete-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-complete-tests.log",
          "sourceBlob": "11035f1966fff2511aabe4d1c3c59cce7d7c937c",
          "destinationBlob": "11035f1966fff2511aabe4d1c3c59cce7d7c937c"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-complete-tests.log",
        "line": 7,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-cr1-complete-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-complete-tests.log",
          "sourceBlob": "67282713f40b80438424f5ef3a35823fad9843dd",
          "destinationBlob": "67282713f40b80438424f5ef3a35823fad9843dd"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "line": 7,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "sourceBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a",
          "destinationBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "line": 117,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "sourceBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a",
          "destinationBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "line": 160,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "sourceBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a",
          "destinationBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "line": 185,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
          "sourceBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a",
          "destinationBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a"
        }
      },
      {
        "check": "prospective-integration",
        "path": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-partial-tests.log",
        "line": 7,
        "message": "trailing whitespace.",
        "disposition": "preserved-evidence",
        "proof": {
          "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
          "source": "openspec/changes/harden-release-command/evidence/windows-partial-tests.log",
          "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-partial-tests.log",
          "sourceBlob": "e4922672d011faf2cff66c73f6b1f7395a28a49f",
          "destinationBlob": "e4922672d011faf2cff66c73f6b1f7395a28a49f"
        }
      }
    ],
    "proofs": [
      {
        "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
        "source": "openspec/changes/harden-release-command/evidence/windows-checkout-failure.log",
        "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-checkout-failure.log",
        "sourceBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4",
        "destinationBlob": "dd11a73417477e3d2d38a3d76bd93eda09ea82f4"
      },
      {
        "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
        "source": "openspec/changes/harden-release-command/evidence/windows-complete-tests.log",
        "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-complete-tests.log",
        "sourceBlob": "11035f1966fff2511aabe4d1c3c59cce7d7c937c",
        "destinationBlob": "11035f1966fff2511aabe4d1c3c59cce7d7c937c"
      },
      {
        "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
        "source": "openspec/changes/harden-release-command/evidence/windows-cr1-complete-tests.log",
        "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-complete-tests.log",
        "sourceBlob": "67282713f40b80438424f5ef3a35823fad9843dd",
        "destinationBlob": "67282713f40b80438424f5ef3a35823fad9843dd"
      },
      {
        "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
        "source": "openspec/changes/harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-cr1-untagged-tests.log",
        "sourceBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a",
        "destinationBlob": "eea144cf9e61ed8395cc157fde4fd6a734909f0a"
      },
      {
        "sourceCheckpoint": "2d161b5082c3d206ad8a5c6cc0099467977aaaf1",
        "source": "openspec/changes/harden-release-command/evidence/windows-partial-tests.log",
        "destination": "openspec/changes/archive/2026-10-17-harden-release-command/evidence/windows-partial-tests.log",
        "sourceBlob": "e4922672d011faf2cff66c73f6b1f7395a28a49f",
        "destinationBlob": "e4922672d011faf2cff66c73f6b1f7395a28a49f"
      }
    ]
  }
}
```

### Actual archive and checkpoint preparation

`openspec archive harden-release-command --json --yes` succeeded once, without
warnings: 3 requirements added, 1 modified, none removed or renamed;
`specsUpdated: true`. Destination is this archived change; the active directory
is absent. The two precomputed link rewrites were applied and every local
Markdown destination in the archived records and adopting disposition resolves.
Unchanged scenario and all delta additions were verified in the accepted spec.

Completion owns this archive, `openspec/specs/release-readiness/spec.md`, and
`improvements/archive/2026-10-16-harden-release-command/disposition.md` only.
No implementation, strategy, captured output or other packet is edited.
Run: Pi session `01a14734-3292-7014-a128-064708486df1`, completion lifecycle,
accepted baseline A above. Preserve A and all reviewed execution identities.
Selected checkpoint action: first `complete:` successor for this run, message
`complete: archive and integrate harden-release-command`. It is a completion-only
descendant; no amendment or extra merge enters A..C. Final-tree validation uses
A for immutable capture proofs and the actual archive destination.

The intended merge M has first parent qualified T and second parent C.
Publication will be read back exactly once under balanced policy, with no
post-merge evidence successor. Workspace and its occupied branch are retained;
shared cleanup will assess them without forced removal or workspace archival.
Primary checkout's unrelated untracked `.osgk/` and `dist/` are preserved.
Other live worktrees own unrelated changes; their files and refs stay untouched.

Writing reconciliation: simplified completion results around authority, actual
archive, exact links, preserved evidence and limits for future maintainers.
Structured raw diagnostics and immutable identifiers were retained for recovery.
No new review or acceptance is inferred.

Actual strict accepted-spec validation: 24 passed, 0 failed. Ordinary owned
edit whitespace check passed; captured-output findings retain the exact
rehearsal policy dispositions above. Accepted-spec diff matches all four delta
requirements and preserves every pre-existing unrelated requirement/scenario.

Final prepared-tree check: an initial invocation incorrectly supplied a tree
where the checker requires a commit; it returned `merge-conflict`, empty paths
and empty detail. That invocation did not establish an actual merge conflict.
A temporary commit with parent A in quarantined Git objects corrected the input
and returned `passed`. Strict-spec whitespace status 0; prospective
integration raw status 2, with only the same byte-proven captured-output
findings preserved above. No source or acceptance change was needed. The
quarantine was removed after inspection. Final durable C will be checked again.
