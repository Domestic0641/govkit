# Execution evidence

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
