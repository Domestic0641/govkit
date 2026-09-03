# Findings

No implementation finding changed the reviewed plan. The fix required only Node's existing half-open server option, one connection error listener, cleanup of the server-held secret reference, and a narrow server-factory seam for deterministic transport-policy proof.

## Human Acceptance Finding 1: Canonical PowerShell bootstrap fails before the corrected launcher runs — open

- **Observation:** Native Windows selected `v1.9.3`, but `gh --jq 'select(.object.type == "tag")'` reached GitHub CLI without the quoted string literal and failed as `function not defined: tag/0`. Dependent commit/tree/content requests then failed, leaving an empty temporary file whose blob check correctly returned `bootstrap-content-binding-failed`. Direct invocation was separately blocked by the host's script execution policy. No bootstrap or target mutation occurred.
- **Cause:** The canonical guide relied on POSIX-like native argument quoting and direct script invocation rather than PowerShell-native JSON parsing and an explicitly process-scoped execution-policy route.
- **Disposition:** Same-change correction. Preserve `v1.9.3`; correct and review the Windows command, publish a superseding immutable release, then repeat native HA.

## Delivery Finding 2: Native authentication diagnostic contradicts retained focused evidence — blocking correction

- **Observation:** The unchanged named authentication slice was rerun on native Windows. Saved-login selection and injected half-open containment passed, while the real `git credential fill` assertion returned status 1 with empty diagnostics.
- **Assessment:** Tasks 3.1–3.3 did not change authentication code, but native release qualification reproduced the same status-1 result while GitHub CLI API access independently proved the selected account and repository permissions. The native observation therefore invalidates reuse of the earlier real credential-fill claim for Windows and blocks publication from the required platform.
- **Disposition:** Same-change plan correction. Repair the native transient helper route and add one finite attended same-account re-login path for classified credential rejection; keep transport and indeterminate failures terminal.

## Bounded Change Review: PowerShell bootstrap correction — stable

Context-integrated Stage 1 found no implementation defect in Tasks 3.1–3.3. The command validates the annotated-tag reference and peeled commit as PowerShell objects, resolves the immutable commit/tree/content identities, decodes the Contents API response, and performs the independent Git-blob comparison before identity display or child-process execution. The execution-policy bypass is confined to the child process; no persistent policy command or alternate content path exists. Cleanup remains in `finally`.

Stage 2 accepted the PowerShell command correction, but later native release qualification changed the authentication finding above from inconclusive to blocking. The complete change is not acceptance-ready; Tasks 4.1–4.4 must be delivered and reviewed before publication, and Task 3.4 remains pending afterward.

## Delivery Finding 3: Client half-close discards native pipe response — corrected

- **Observation:** The native server received and accepted the exact scoped request and wrote the credential response, but the responder client received no data after `socket.end(request)`.
- **Cause:** On this native Windows named-pipe path, client half-close ended the readable response path despite the server's `allowHalfOpen` policy.
- **Disposition:** Use one newline-framed request written without client half-close; respond once after the complete frame. Preserve the existing end handler as a compatibility trigger and keep connection errors contained.

## Native authentication Change Review — stable

Context-integrated Stage 1 found the newline-framed exchange faithful to the transient repository-scoped protocol and strictly smaller than adding another helper or credential channel. The duplicate-response guard preserves compatibility with an end event without allowing two credential writes. Credential rejection classification is narrow; transport, repository permission, and unknown failures cannot trigger login.

Stage 2 finds Tasks 4.1–4.4 complete with no blocking implementation finding. The same-account check, one-prompt/one-requalification control flow, cleanup, and secret-safe result boundary preserve the reviewed plan. The delivery is ready for separately authorized superseding publication, after which Task 3.4 native bootstrap and installed-launcher Human Acceptance remains required.

## HA prerequisite finding: Windows cannot spawn bare OpenSpec — corrected

- **Observation:** Release authentication and canonical version discovery succeeded, then the first `OpenSpec version` check failed with `ENOENT` before any candidate or publication effect.
- **Cause:** Node's direct spawn did not resolve the Windows npm `.cmd` launcher for the bare `openspec` command.
- **Disposition:** Resolve OpenSpec through the existing exact PATH/PATHEXT mechanism and invoke a resolved `.cmd` only through the existing safe Windows serializer. Other release commands retain direct spawning.

Bounded Change Review found no blocking issue. The correction composes the already-tested resolver and serializer rather than adding another Windows command path, preserves exact-version enforcement, and passes the affected release and authentication checks. It is stable for a fresh `v1.9.4` qualification attempt after `main` is pushed.

The next qualification proved OpenSpec resolution but exposed the same `.cmd` requirement for the subsequent npm phase. The bounded correction now resolves every release-check executable, preserving direct execution for native binaries and safe serialization for Windows command scripts.

## HA prerequisite finding: canonical fast inventory is not Windows-portable - blocking correction

- **Observation:** A fresh native Windows release candidate passed OpenSpec, accepted-specification, active-change, and npm dependency phases, then failed the canonical fast inventory. Failures include extensionless fake OpenSpec executables resolving as `command_missing`, direct bare `npm` spawning, privileged file/directory symlink creation, POSIX launcher fixtures executed without a POSIX runtime, and LF-only documentation assertions against a CRLF checkout.
- **Assessment:** These are test-fixture portability defects reached by the real Windows release path. Moving qualification to Linux or omitting the affected Windows-relevant tests would not satisfy the confirmed outcome.
- **Disposition:** Same-change correction. Preserve production checks and test meaning while supplying platform-faithful Windows fixtures, explicit POSIX applicability, native command resolution, and semantic newline handling. Re-run the complete fast inventory in the fresh Windows candidate clone before publication.

## Bounded Plan Review: native Windows release qualification - stable

Preflight verified the complete spec-driven plan, strict validation, synchronized baseline `aa810bc`, and correction checkpoint `54a1482`. Context-integrated Stage 1 found the correction outcome-preserving and smaller than a separate change because the canonical Windows release gate is a direct prerequisite of Task 3.4. The plan retains every Windows-relevant assertion, limits platform gating to explicitly POSIX launcher cases, requires privilege-free fixtures to preserve the same identity-drift observations, and does not relax production binding or release checks.

Stage 2 finds Tasks 5.1-5.4 complete and Apply-ready. Execution may change only the affected test harnesses and any shared native command-resolution seam required by them, must run focused families before the complete Windows candidate-clone inventory, and must return through Change Review. Publication, persistent execution-policy changes, and Dagster mutation remain outside this correction.

## Bounded Change Review: native Windows release qualification - stable

Context-integrated Stage 1 verified that the candidate clone preserves canonical blobs, Windows executable fixtures use the production resolver contract, directory junctions preserve identity-drift semantics without privileged symlinks, and only the two explicitly POSIX launcher executions are skipped on Windows. The Pi adapter now uses the protocol's exact runtime as a local development dependency, removing undeclared global-machine state. Path and newline adaptations preserve semantic assertions rather than weakening them.

Stage 2 finds no blocking implementation issue. The complete native Windows candidate qualification passed all required phases at the reviewed delivery, with 197 fast-test passes and two declared POSIX-only skips. Because review-record checkpointing changes commit identity, one final non-publishing qualification must run against the final reviewed commit; successful arrival at the immutable `v1.9.4` prompt will establish publication readiness. Task 3.4 remains pending until separately authorized publication and Dagster HA.

## Human Acceptance Finding 4: equivalent Windows source paths compare unequal - blocking correction

The verified `v1.9.4` bootstrap reached source qualification and stopped safely with `source-not-canonical-git-root`. Node had canonicalized the temporary source root with Windows separators while `git rev-parse --show-toplevel` reported the same directory with slash separators. Stage 2 accepts a same-change correction that applies `realpath` to Git's result before the strict identity comparison. Source/target layout, repository identity, cleanliness, history, callback, bounded-source, and blob checks remain unchanged. The corrected plan is bounded, Apply-ready, and authorized for execution; publication remains separate.

Bounded Change Review found no broader identity relaxation. The native Windows integration passed direct canonical qualification and the complete bounded-source install, upgrade, and already-current sequence. It also exposed and corrected bare `openspec` spawning in the generation canary and toolkit synchronization through the same bounded Windows command-script contract. Stage 2 finds Tasks 6.1-6.2 stable and ready for a separately authorized superseding release; Task 3.4 must then be repeated from the external PowerShell bootstrap.

## Human Acceptance Finding 5: early bootstrap dependency is unavailable - blocking correction

The verified `v1.9.5` bootstrap passed immutable binding and authentication, then Node rejected `toolkit-sync.mjs` because it imported `openspec-preflight.mjs`, which is intentionally absent from the five-file early source-free bootstrap set. No approval or Dagster mutation occurred. Stage 2 accepts the same-change correction: keep command discovery in the already-fetched `toolkit-sync.mjs` boundary and share it with `osgk.mjs`; do not broaden the bootstrap download or weaken verification.

## Human Acceptance Finding 6: target assessment performs history-wide subprocess work - corrected

- **Observation:** Immutable `v1.9.6` remained at `Assessing the selected target.` for several minutes on native Windows. The coordinator stayed responsive and repeatedly spawned Git children; termination occurred before approval and Dagster remained clean at its starting commit.
- **Cause:** v2 predecessor recognition inspected as many as 10,000 first-parent commits and launched multiple Git subprocesses for every candidate, including commits older than the recorded installation baseline. Managed-source and incoming-tree comparisons also launched Git once or twice per path.
- **Correction:** Discover candidate checkpoints only among first-parent commits that changed the installation-state path after the recorded baseline, compare only the disclosed managed paths through batched `ls-tree -r -z` maps, reuse identical Git observations within one assessment, expose exact progress steps, and terminate an individual Git operation after ten seconds with `git-operation-timeout`. The distinct post-approval assessment builds a fresh cache.

## Bounded Change Review: target-assessment performance - stable

Context-integrated Stage 1 verified the exact regression path and found no trust-boundary relaxation. Candidate discovery is tied to the managed installation-state path and recorded baseline; blob equality still proves the same managed identities, and rebase-gap inspection remains active only when normal parent identity does not match. Assessment-local caching cannot cross the approval boundary because `runBootstrap` invokes assessment again after approval. Tree batching replaces equivalent per-path object queries with Git's canonical tree object listing.

Stage 2 finds Tasks 8.1-8.3 complete and the correction stable. The focused structural and timing checks, syntax, strict OpenSpec validation, and successful end-to-end bootstrap case support the delivered claim. The unrelated complete-suite Windows fixture failures remain recorded limitations and are not reclassified as passing. Native Dagster HA and publication remain pending under separate authority.
