# Execution evidence

## Current result — Change Review complete; Human Acceptance 1 approved

All five execution tasks are complete. The reported Windows upgrade-recognition
blocker is supported as removed within tested conditions: the checkout-conversion
regression fails before the fix and passes after it, and both targeted Windows
cases pass. The full Windows suite did not pass; its eleven reported failures
are individually accounted for in “Task 2.3 — completed against corrected plan”
below. W2 (working-tree recognition after CRLF checkout) remains outside this fix
and may separately affect release readiness. The Linux integration prerequisite
failure is also disclosed, not passed.

Change Review admitted the retrieved Opus 5.5 / low response under the owner's
explicit waiver of the helper's malformed-result admission check. That check
was **waived**, not passed. Stage 2 resolved its three findings as recorded in
`findings.md`: retain the reviewed unsupported-AGENTS-shape limitation, confirm
unchanged implementation/tests since Windows proof, and place this current
summary before historical assessments. No implementation correction was needed.

**Human Acceptance 1 — approved:** after the stable review and W2 disclosure,
the owner said “Ok approve and complete.” This explicitly accepts removal of
the reported upgrade-recognition blocker and permits rebuilding `v2.3.0` in
the separate release run; this session performs no rebuild.
The release run still decides whether W2 blocks release. W2's improvement
routing needs separate approval before Change Complete. No release, completion,
publication or improvement write has occurred.

Earlier blocked and fallback entries below are chronological history. Their
full-pass criterion and external-review requirement were superseded by the
corrected plan and the owner's packet-use waiver, respectively; the original
observations remain unchanged.

## Task 1.1 — shared recognition readers

Added the committed-tree reader and optional injected readers; filesystem defaults,
drift computation, platform mode rule and managed-block hashing are preserved.
`node --test tests/osgk-updater.test.mjs`: 31 passed, 0 failed (existing tests unchanged).
The reader checks parent types and blob size before reading raw bytes. This small
adapter is required by design Decisions 1–2; no cache or new abstraction is needed.

Independent review and Human Acceptance 1 remain pending.

## Task 1.2 — committed-base preparation

Replaced only the recognition worktree with object reads; later checks retain
their order. `node --test --test-name-pattern='platform journey' tests/osgk-updater.test.mjs`:
1 passed. The fixture asserts two registered worktrees (target and prepared
upgrade), with no `osgk-recognition-` path. No replacement worktree machinery
is necessary.

## Automated Evidence 1 / Task 2.1 — checkout conversion

The new test uses repository-local `* text eol=crlf` attributes after the base
commit. With the reviewed-base updater temporarily restored,
`node --test --test-name-pattern='upgrade recognition survives' tests/osgk-updater.test.mjs`
failed: expected `active-managed-overlap`, received `managed-drift`. The fixed
updater passed the same test, including clean preparation, two-worktree inventory,
and rejection of a committed managed-file edit. The fixed source was restored
immediately after the baseline run.

Logs: [unfixed](evidence/osgk-regression-unfixed.log) and
[fixed](evidence/osgk-regression-fixed.log). This supports the claim on the Linux
attribute-driven fixture; Windows confirmation remains pending. The test reuses
existing fixture helpers and adds no new apparatus.

## Automated Evidence 2 / Task 2.2 — Linux checks

- `./osgk-test`: 75 passed, 0 failed.
- `./osgk-test --integration`: 172 passed, 1 failed, 2 skipped. The failure is
  `tests/agent-action-runtime.test.mjs`, which cannot resolve the worktree-local
  dependency `@earendil-works/pi-coding-agent`. The unchanged file has the same
  SHA-256 as the reviewed base. Running that file alone reproduces the missing
  dependency before its tests start. This is an unrelated prerequisite failure,
  not a passing integration suite; the plan permits focused-file evidence here.
- `node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs tests/default-branch-integration.test.mjs tests/branch-cleanup.test.mjs`:
  53 passed, 0 failed.
- `openspec validate fix-windows-upgrade-recognition-line-endings --strict`:
  passed; `skip_specs` remains appropriate because accepted behavior is restored.
- `git diff --check`: passed.

Logs: [fast](evidence/linux-fast.log), [integration](evidence/linux-integration.log),
and [focused](evidence/linux-focused.log). The command buffer accommodates the
existing 4 MiB managed-file limit so raw object reads do not impose a smaller
limit. Focused and fast checks were rerun after that adjustment.

## Placement, scope and writing reconciliation

The actual session and registered non-primary worktree match the canonical
branch at reviewed checkpoint `b34ddb634536c63a80c412c5f123209599f026db`.
The worktree was initially clean. Other registered branches do not supply this
change's implementation or evidence. Only the updater, its existing test group,
and this change's tasks/evidence are delivery surfaces. No roadmap, generated
workflow, accepted specification, installation state or release is changed.

Same-context rewrite covered this evidence record's task results, limitations,
and scope explanation for the owner and reviewer. The rewrite shortened the
results into commands and outcomes and kept precise error codes, counts and
paths. Captured logs and the reviewed task wording were retained verbatim.
No reusable documentation changes or testing-guide changes are needed.

## Automated Evidence 3 / Task 2.3 — blocked by host access

Implementation checkpoint: `6ad0922dbce731c66059502a4ec5e51835310a81`.
A bounded source archive from that commit (implementation, tests and required
source support, excluding historical change evidence) was prepared under
`~/.cache/paseo-windows/rdp/in/fix-windows-upgrade-recognition-source.tar.gz`.
The first `rdp.windows_put` attempt returned `rdp not approved for this session`.
No successful upload or Windows test execution is established. The operation
was not retried; no remote command or cleanup was attempted past the access
refusal. Remote residue is unverified. The owner must enable/approve this
session's configured `rdp` access before task 2.3 can resume.

Tasks 1.1, 1.2, 2.1 and 2.2 are complete. Task 2.3 remains unchecked; no other
safe execution task remains. Windows proof, independent Change Review and Human
Acceptance 1 are pending. The implementation is not represented as delivery-complete
or ready for rebuilding the release.

The final blocker explanation was rewritten for the owner to distinguish plan
authority from the tool's session-access refusal. Exact errors, checkpoint,
remaining task and unverified remote state were retained. This record is a linked
execution successor because Windows staging relied on the implementation commit;
the implementation checkpoint is preserved. No publication is performed.

## Automated Evidence 3 / Task 2.3 — retry reached Windows, suite failed

The owner said “Try again.” Session access then succeeded. The exact implementation
commit `6ad0922dbce731c66059502a4ec5e51835310a81` and its release-tag history
were staged through Linux `~/.cache/paseo-windows/rdp/in` into the remote session
folder. History was transferred as seven bounded bundle parts because the release
fixtures read historical Git objects. No host software or persistent settings
were changed. The staged checkout used command-local `core.autocrlf=false`;
updater-created worktrees retained the updater's unchanged Windows settings.

Command: `node --test tests/osgk-updater.test.mjs tests/osgk-release-bundle.test.mjs tests/default-branch-integration.test.mjs tests/branch-cleanup.test.mjs`.
Result on `BIAPRDAPP1`: **41 passed, 11 failed, 1 skipped**, exit 1.
Both `platform journey prepares an isolated committed upgrade without touching
dirty project files` and `upgrade recognition survives checkout conversion and
still rejects committed drift` passed. The targeted regression is supported on
this Windows host, but Automated Evidence 3's full-pass obligation is not met.

Failures include missing `tar` and `which`, root-command launch failures, and
`preparation commits ignored managed entries without adopting unrelated ignored
files / install`, which expected `recognized` but received `managed-drift`.
The latter concerns the unchanged installation path, not the fixed upgrade
recognition path. Its cause and baseline status have not been established;
none of these failures is waived or reported as passed. Fixing the host or
expanding installation behavior is outside this change's approved scope.

The command was polled to a terminal result, never replayed. The complete log was
retrieved to `~/.cache/paseo-windows/rdp/out/recognition-windows-focused.log`
and preserved [here](evidence/windows-focused.log) byte-for-byte (UTF-16 output,
SHA-256 `987f6caafdc60acaf36da38665fa71df4643cffed720c706daed3b159927969a`).
`windows_cleanup` returned `clean` and verified removal of the remote session
folder. No remote staging remains according to that result.

Task 2.3 stays unchecked. No other safe execution task remains. Human Acceptance 1
summary: the original upgrade failure and new regression now pass on Windows,
but the required focused suite does not; the release blocker cannot yet be
represented as fully removed. No acceptance is requested during execution.
The unmet Windows proof requires Plan Review Stage 2 assessment before any
scope or proof change; no Change Review admission or release rebuild is claimed.

Same-context rewrite covered this retry result and the owner-facing blocker
summary. The revision leads with the distinction between targeted regression
success and full-suite failure, preserves exact counts and uncertain causes,
and separates cleanup from pending proof. Error codes, commands, immutable
checkpoint and captured log were retained for precision. The retry record is
an execution-owned successor to `28608d1d`; relied-upon source identities remain
reachable and no publication is performed.

## Automated Evidence 3 / Task 2.3 — completed against corrected plan

The stable plan at `b7e17ff5` accepts the preserved Windows run at implementation
commit `6ad0922dbce731c66059502a4ec5e51835310a81`. No Windows action was taken
in this session. Earlier blocked/full-pass assessments above are historical;
this entry evaluates the same observation against the owner-approved correction
in `findings.md`, Plan Review Round 3. No failure is waived or called a pass.

Source: [Windows focused log](evidence/windows-focused.log), UTF-16, SHA-256
`987f6caafdc60acaf36da38665fa71df4643cffed720c706daed3b159927969a`.
The four-file command and cleanup are recorded in the retry entry above.
The log reports 53 tests: 41 passed, 11 failed, 1 skipped, exit 1. Both required
cases passed:

- `platform journey prepares an isolated committed upgrade without touching dirty project files`
- `upgrade recognition survives checkout conversion and still rejects committed drift`

### Every reported failure

Locations below refer to the staged source at `6ad0922d`. The log's ten failed
leaf tests plus the failed parent account for all eleven failures.

| Test | Cause observed in log and source | Independence from this fix |
| --- | --- | --- |
| `root cleanup help and refusal use the command contract` | `branch-cleanup.test.mjs:16`: direct `spawnSync('./osgk', ...)` returns status `null`, not 0, on Windows. | Unchanged test and root launcher; failure precedes updater recognition. |
| `production cleanup inventory retains missing release and removes exactly released manual merges` | `branch-cleanup.test.mjs:27`: missing `which` leaves stdout undefined; `.trim()` throws during fixture setup. | Unchanged fixture; no updater recognition runs. |
| `root dispatcher supplies help and versioned refusal, not updater fallback` | `default-branch-integration.test.mjs:20`: direct `./osgk` launch returns status `null`, not 0. | Unchanged test and launcher; recognition is not reached. |
| `real root command integrates a scoped tip without disturbing caller checkout` | `default-branch-integration.test.mjs:43`: missing `which` leaves stdout undefined; `.trim()` throws. | Unchanged fixture setup before the root integration command. |
| `legacy incoming version mismatch stops before a blank target is created` | `osgk-updater.test.mjs:86` via `createArchive`: `spawnSync tar ENOENT`. | Unchanged archive fixture fails before admission/recognition. |
| `acquisition freezes one immutable release and requires native release and asset verification` | `osgk-updater.test.mjs:192` via `createArchive`: `spawnSync tar ENOENT`. | Unchanged archive fixture fails before acquisition/recognition. |
| `reviewed local candidate requires the complete tuple and never falls back` | `osgk-updater.test.mjs:211` via `createArchive`: `spawnSync tar ENOENT`. | Unchanged archive fixture fails before candidate admission/recognition. |
| `preparation commits ignored managed entries without adopting unrelated ignored files / install` | `osgk-updater.test.mjs:413`: expected `recognized`, received `managed-drift` after the fixture's merge writes CRLF `AGENTS.md`. | W2: unchanged install path and default filesystem reader. Round 2 reproduced the behavior on Linux with command-local `core.autocrlf=true`; this change only injects the committed reader for upgrade. |
| `preparation commits ignored managed entries without adopting unrelated ignored files` (parent) | Failed because its `install` subtest failed; `upgrade` passed. | Same W2 cause, not a separate regression. |
| `upgrade recognition and transformation use verified default rather than topic managed bytes` | `osgk-updater.test.mjs:527`: `spawnSync which ENOENT` during shell-shim setup. | Unchanged fixture fails before updater entry is invoked. |
| `real updater entry approves once before install and integrates with cleanup` | `osgk-updater.test.mjs:560`: `spawnSync which ENOENT` during shell-shim setup. | Unchanged fixture fails before updater entry is invoked. |

Baseline inspection: `git diff b34ddb6 6ad0922d --` the branch-cleanup,
default-branch-integration and release-bundle test files is empty. The updater
test diff only adds the checkout-conversion regression and the two-worktree
assertions in the platform journey; none of the failing test bodies or fixture
helpers changed. The implementation diff preserves `prepareInstall`, the default
filesystem reads, and the drift comparison; only upgrade supplies committed
readers. These source comparisons support independence without claiming an
unperformed Windows baseline run. The full suite remains failed.

### Result and Human Acceptance 1 summary

Automated Evidence 3 is **supported within tested conditions** under the corrected
plan: the two targeted Windows cases pass, all other failures are accounted for,
and the earlier cleanup returned `clean`. Automated Evidence 1 and 2 remain
usable because implementation, tests and their assumptions have not changed
since the recorded runs. The Linux integration prerequisite failure remains
disclosed, not passed.

Human Acceptance 1 remains pending: the evidence supports removal of the reported
upgrade-recognition blocker, not a claim that all Windows behavior is clean.
W2 remains: filesystem recognition after CRLF checkout can report `managed-drift`,
including the runtime check in `.openspec-kit/lib/pi-bundled-source.mjs`. The
separate `v2.3.0` release run must decide whether that limitation blocks release.
Routing W2 into `improvements/features/cross-platform-line-endings` still needs
separate improvement-capture approval before Change Complete, as Round 3 records.
No acceptance, release rebuild, improvement mutation or publication is performed.

### Execution reconciliation and checkpoint scope

Same-context rewrite covered this completion entry and its acceptance summary
for the owner/reviewer. The initial grouped failure explanation was replaced
with one row per reported failure and explicit parent/subtest accounting.
Commands, names, hash, counts and uncertainty were retained. The result leads
with targeted success and separates it from the failed suite and pending human
decision; no protected plan meaning changed.

This run resumes the reviewed plan at `b7e17ff5` with task 2.3 as its only
remaining task. Its writes are only this record and `tasks.md`; the captured log
is unchanged. No other registered worktree contributes to this batch and no
unrelated dirt was present. The smallest sufficient delivery is this evidence
reconciliation, without new tests, host actions or implementation changes.

Checkpoint choice: owner-invoked Execute; prior mutation owner/prefix is Update
at `b7e17ff5` (`update: record stable plan review after 980f4d31`), substantively
reviewed and relied on by this handoff. Preserve that identity and all earlier
implementation/log checkpoints. Create one linked `execute:` successor for the
two execution-owned paths, then automatically enter Change Review Preflight.
No amendment, push or publication is authorized or attempted.

## Change Review Preflight — pending reviewer choice

Fresh exact-version preflight passed at delivery `f65df285`; Apply reports all
five tasks complete. Strict validation and `git diff --check` passed for the
execution records. No implementation/test change invalidates earlier proof.
The full scope and first-delivery classification are recorded in `findings.md`.
Stage 1 has not run; Human Acceptance 1 remains pending.

Same-context rewrite covered the Preflight explanation and owner-facing choice:
the rewrite distinguishes the reviewed plan from unreviewed delivery, leads
with the required reviewer decision, and retains baseline hashes, limitations
and the no-dispatch/no-acceptance gate. No meaning remains unresolved beyond
the owner's reviewer selection. The terminal record successor preserves the
substantively relied-on delivery identity; only findings/evidence are staged.

## Isolated Change Review attempt — malformed result

The owner selected “Opus 5.5 low.” Selected and requested pair:
`claude-bridge/claude-opus-5-5`, reasoning `low`, local `pi-reviewer`.
The configured read-only profile matched the required flags, Pi binary and
bridge path; the bridge existed. Actual model/reasoning is unavailable from
the returned result and is not inferred from the request.

Command: `node .openspec-kit/bin/session-handoff.mjs start --kind change --model claude-bridge/claude-opus-5-5 --thinking low --baseline b34ddb634536c63a80c412c5f123209599f026db`.
Reviewed checkpoint: `608526fc3b4c2f0b223d29bfa7f9fc6f2ebb3e40`.
Session: `8c33abe2-2da3-4637-b038-a96f065c355c`.
Result: `refused`, `review-result-malformed`; `cleanup: true`,
`postCheck: completed`. Git status remained clean at the reviewed checkpoint.
No partial result is admitted, no substantive finding is dispositioned, and
Stage 2 stability and Human Acceptance remain pending. The configured access
and post-check cannot detect pushes or writes outside the reviewed worktree.

The required fallback is external Stage 1; no retry or follow-up is permitted.
A copyable packet and delivery diff are retained outside the repository at
`/tmp/osgk-external-review-fix-windows-upgrade-recognition/`; the packet names
the frozen reviewed checkpoint, not this later operational record. External
access/publication has not occurred. No publication authority is inferred.

Same-context rewrite shortened the failure handoff to the exact failure,
no-admission consequence, cleanup result and external next step. Required
identifiers and uncertainty were retained. Checkpoint action: preserve the
reviewed `608526fc` identity; create one terminal `execute:` record successor
for this evidence and its matching findings entry, with the predecessor message.

## Retrieved isolated Stage 1 response — owner-admitted

The owner directed: “Just use the packet that it returned. It's perfectly fine.”
This is an exact waiver of the helper's malformed-result rejection and external
fallback prerequisite for this response only, not a waiver of substantive
findings, evidence or Human Acceptance. The helper admission check remains
**waived**, not passed; the precise parser cause was not diagnosed. Read-only
retrieval used `paseo logs` for archived session
`8c33abe2-2da3-4637-b038-a96f065c355c`; the reviewer was not resumed or messaged.
The response has findings and limitations. `paseo inspect` independently reports
model `claude-bridge/claude-opus-5-5`, thinking `low`, archived status, and the
canonical cwd. This corrects the earlier unavailable identity observation,
without claiming stronger provider-side execution attestation.

The complete returned result is preserved verbatim below; transport prompt and
subsequent thought output are not part of the admitted result.

<<<OSGK-REVIEW-RESULT
**Isolated Change Review, Stage 1: fix-windows-upgrade-recognition-line-endings**
Target: `change/fix-windows-upgrade-recognition-line-endings@608526fc`. Baseline: `b34ddb63`. This review was read-only and advisory. I did not disposition, route or mutate anything.

**Overall result:** The delivery does what it claims. `prepareUpgrade` now recognizes the installation from committed objects at the verified base (`osgk-updater.mjs:142-171`, `:456`). It no longer creates the `osgk-recognition-` worktree, so Git's checkout line-ending conversion no longer affects the result.

The fix keeps the existing outcomes:
- missing paths still report `missing`;
- a parent that is not a tree, and symlink, submodule or other non-blob modes, still raise `managed-file-type-drift`;
- the size limit still applies;
- the `win32` executable-bit exemption is unchanged.

Filesystem readers remain the default for other callers. The change matches the approved approach and stays within its boundaries: `containedGitEnv` and `cross-platform-line-endings` are untouched and no spec changes were made. The evidence includes:
- the regression test failing on the unfixed updater and passing on the fixed one;
- Linux fast and focused results;
- the disclosed integration prerequisite failure;
- a Windows log in which both targeted cases pass, with every other failure listed and attributed.

I found no material defect in the code or the regression test. Material findings and limitations:

**Review Finding 1: committed AGENTS.md is read less strictly than managed files**
- Source: Stage 1.
- Target/checkpoint: `608526fc`.
- Affected surface: `committedTreeReader` `readAgents`, `osgk-updater.mjs:167-171`.
- Claim: `readAgents` does not check the entry's type, mode or size.
  - If `AGENTS.md` is committed as a symlink (mode `120000`), the reader hashes the link-target text. The old checkout-based read followed the link.
  - If `AGENTS.md` is a tree or submodule, `cat-file blob` fails with a thrown `git-failed`. The function does not return a drift result.
- Evidence: code inspection only. No test covers these cases.
- Confidence: high on the behavior. Practical impact is low, because these are unusual repositories, and the refusal still fails closed.
- Suggested remedy: either apply the same blob, mode and size guard used by `readManaged`, or record that the difference is accepted. The proposal claims that missing-file and file-type checks "keep their current outcomes and platform behavior". That claim is slightly too broad for `AGENTS.md`.
- Permission supplied or preserved: none. This finding grants no new authority.

**Review Finding 2: the Windows proof is from an earlier commit**
- Source: Stage 1.
- Target/checkpoint: `608526fc`. The Windows log comes from `6ad0922d`.
- Affected surface: Automated Evidence 3; Task 2.3; `evidence/windows-focused.log`.
- Claim: Windows proof comes from `6ad0922d`, not the delivery head. `evidence.md:192` says no code changed after the recorded runs, and Task 2.3 was amended to accept the preserved log.
- Evidence: `tasks.md` 2.3 and `evidence.md` lines 145-192. I could not independently check the code diff between `6ad0922d` and `608526fc` with the tools available to me.
- Limitation: if any code or test file changed after `6ad0922d`, the Windows proof does not cover the delivered head.
- Suggested remedy: before Human Acceptance, confirm that `git diff 6ad0922d 608526fc -- .openspec-kit tests` is empty.
- Permission supplied or preserved: none.

**Review Finding 3: evidence.md mixes superseded and current assessments**
- Source: Stage 1, documentation review.
- Target/checkpoint: `608526fc`.
- Affected surface: `evidence.md`, which is the record the owner reads for Human Acceptance 1.
- Claim: earlier sections are kept but superseded. One example is lines 94-116, which say "Automated Evidence 3's full-pass obligation is not met." The current conclusion appears later, from line 145 onward, and says the amended obligation is satisfied. An owner reading from the top meets contradictory conclusions before the current one. Only line 145 marks the earlier sections as historical.
- Evidence: `evidence.md:94-116, 145-199, 226-236`.
- Confidence: medium. This is a readability issue, not an accuracy issue.
- Suggested remedy: put the current conclusion first, and clearly label or collapse the superseded sections.
- Permission supplied or preserved: none.

**Limitation 1: W2 is disclosed but not fixed**
Recognition of the working tree under CRLF checkout is not fixed. It affects the Windows `install` path and `pi-bundled-source.mjs`. The limitation is correctly disclosed and routed to the improvement packet. The decision on whether it blocks the release correctly stays with the `v2.3.0` release run.

**Limitation 2: Linux integration suite has one failure**
The Linux integration suite has one unrelated prerequisite failure. It is disclosed and not reported as passed. The focused-file fallback was used as the plan allows.

**Limitation 3: review method**
I read the diff and the source. I did not run any tests or Git commands.

Human Acceptance 1 is still pending, and I made no inference about it.
OSGK-REVIEW-RESULT>>>

## Presiding verification and writing reconciliation

Using change: `fix-windows-upgrade-recognition-line-endings`. Upstream Verify
was composed through fresh Status/Apply and inspection of the proposal, design,
tasks, accepted `toolkit-upgrade` spec, implementation, test diff and captured
proof. The review target is `608526fc`; later checkpoints change only review
records. No new isolation or host action occurred.

| Verify dimension | Result |
| --- | --- |
| Completeness | CLI reports 5/5 tasks complete, no unavailable tracking files. Delta Spec Coverage is not applicable (`skip_specs: true`). |
| Correctness | Delta Requirement Implementation Mapping and Scenario Coverage are not applicable. Accepted exact-committed-base behavior is restored; Automated Evidence 1–3 are supported within their reviewed conditions and disclosed limits. |
| Coherence | Design decisions and existing updater patterns are followed; shared drift logic and filesystem defaults remain. No material implementation overbuild or contradiction remains. |

- `git diff --exit-code 6ad0922d 608526fc -- .openspec-kit tests`: exit 0, no diff.
  This resolves Review Finding 2 and preserves the Windows proof's code basis.
- `git diff --exit-code 608526fc 9bc8b851 -- .openspec-kit tests`: exit 0.
  The intervening fallback records do not change delivered behavior.
- `node --test --test-name-pattern='platform journey|upgrade recognition survives' tests/osgk-updater.test.mjs`:
  2 passed, 0 failed on Linux during presiding review. This is a bounded
  delivery check, not a new Windows observation or broader-suite pass.
- Source inspection of `recognizeCurrentState` confirms `readAgents` errors
  are caught and added as drift reasons, resolving the inaccurate throw claim
  in Review Finding 1. Plan Review Round 1 N1 already records unsupported
  symlink/non-blob AGENTS shapes. No new general reader-parity claim is made.

Automated Evidence 1 retains its unfixed/fixed logs; Evidence 2 retains the
Linux fast/focused passes and unrelated integration-prerequisite failure;
Evidence 3 retains the hash-verified Windows log, targeted passes, all failure
causes and historical cleanup result. These are reused observations, not
rerun claims. W2 and human acceptance remain explicitly limited. No delta
specs exist, so delta archive-applicability is not applicable.

Same-context rewrite targets were the new current-result summary, Stage 2
dispositions, verification explanation and owner acceptance request, for the
owner and reviewer. The rewrite moved the actionable current conclusion ahead
of superseded history, reduced process explanation, and separated targeted
upgrade success from Windows/release readiness. Exact finding labels, commands,
identities, waiver and limitations were retained; the returned packet stayed
verbatim. No ambiguity or protected-meaning change required Update.

Checkpoint action: owner-authorized packet admission continues the automatic
Review run; `9bc8b851` is the relied-on terminal record predecessor, and
`608526fc` remains the immutable reviewed delivery. Preserve both and create
one linked terminal record successor with the same `execute:` prefix/message,
only `findings.md` and `evidence.md`. No amendment or publication occurs.

## Human Acceptance 1 — explicit approval and completion admission stop

After the stable Change Review at `03d0352a`, the owner said “Ok approve and
complete.” Human Acceptance 1 is **approved** with the disclosed W2 limitation.
This is post-review human acceptance, not inferred from automated proof or
the earlier packet-use waiver. Automated Evidence 1–3 retain their terminal
results and limitations.

Completion admission found the still-open prerequisite recorded in Plan Review
Round 3 and Stage 2: routing W2 into
`improvements/features/cross-platform-line-endings` requires separate
improvement-capture approval before Change Complete. No such approval or
exact prerequisite waiver is established by the completion request.
Fresh exact-version preflight passed; Apply remains 5/5 complete. Archive
instructions were loaded but archive was not invoked. No accepted spec,
archive, link, improvement, integration, publication or cleanup mutation occurred.

The bounded next choice is to authorize separate capture of the already-known
W2 limitation in that existing improvement, or explicitly waive that routing
prerequisite for this change. Waiving routing would leave W2 documented here
but absent from the improvement's durable follow-up; it would not waive W2
itself or establish release readiness. Neither choice is presumed.

Same-context rewrite covered the acceptance entry and owner-facing blocker
request: the revision leads with approval already recorded, then names the
sole known admission blocker and distinguishes follow-up routing from fixing
W2. Exact owner words, paths, limitation and no-archive boundary were retained.
Checkpoint action: preserve relied-on review checkpoint `03d0352a`; record
acceptance and the admission stop in one linked terminal record successor with
the existing `execute:` prefix/message, only findings/evidence.
