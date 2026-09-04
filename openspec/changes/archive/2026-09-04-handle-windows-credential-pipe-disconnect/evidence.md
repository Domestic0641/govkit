# Execution evidence

## Automated Evidence 1: Connection policy — passed

`node --test --test-name-pattern='saved secure GitHub CLI login|sealed GitHub CLI credential state|credential server preserves half-open' tests/release-command.test.mjs` passed all three selected cases. The new case observed `allowHalfOpen: true`, constructed the expected credential response, emitted a connection-level `EPIPE`, and completed without an uncaught process error.

## Automated Evidence 2: Retained authentication safety — passed

The same focused invocation retained the existing real responder and Git credential-fill round trips, repository scope, secret-free public identity, authentication drift refusal, saved-login selection, and idempotent cleanup. Three selected tests passed in about 0.32 seconds; the rest of the release integration file was intentionally skipped.

## Automated Evidence 3: Structure — passed

`node --check .openspec-kit/lib/release-auth.mjs`, strict selected-change OpenSpec validation, test inventory validation, and `git diff --check` passed. The added requirement is archive-applicable and does not overlap active deltas. No documentation changed because the command and operator decision remain unchanged.

## Human Acceptance 1: Native Windows recovery and installed baseline — contradicted, correction pending

Canonical verification published `v1.9.3` with tag object `29f432e80f8407bafd470e93e38f9355f716206b`, commit `19afc21de9aa8b18481ea2523ef9f429a8394966`, and tree `f05ef424386f31a52b25fc38561de6f62c39b503`.

On native Windows PowerShell in the intended Dagster repository, stable-tag selection returned `v1.9.3`. The next documented command failed with `function not defined: tag/0`; subsequent requests had no valid tag object/commit and failed. The content file was empty, its SHA-256 was the standard empty-file digest, and the independent Git-blob comparison stopped with `bootstrap-content-binding-failed`. A later direct invocation was blocked by the host execution policy. The temporary launcher was removed. No verified launcher executed, no approval was requested, no target mutation occurred, and the socket correction itself was not exercised.

The recorded console evidence is sanitized: the user-specific temporary path is omitted, and no credential or raw authenticated output is retained.

## Automated Evidence 4: Corrected PowerShell bootstrap — passed

`node --test tests/toolkit-documentation.test.mjs` passed all four focused documentation cases. The Windows assertions require PowerShell-native `ConvertFrom-Json`, explicit `tag` and `commit` object validation, absence of quoted object-type `--jq` filters, the explicit target placeholder, and blob verification before `powershell.exe -NoProfile -ExecutionPolicy Bypass -File`. The same test now treats CRLF and LF as equivalent where its cross-platform documentation assertions depend on a line boundary.

PowerShell's parser accepted the extracted canonical Windows block with no syntax errors. Strict selected-change validation and `git diff --check` passed. No command fetched or executed the launcher, changed execution policy, published a tag, or accessed the Dagster repository.

The earlier three-case authentication result remains valid for its original environment but is not sufficient native Windows proof. A native-Windows diagnostic passed the saved-login and injected half-open cases while the real `git credential fill` assertion returned status 1 without a diagnostic. A later release attempt returned `authentication-access-failed` at authenticated `git ls-remote`, while independent GitHub CLI API checks proved the same account had private-repository admin and push access. Together these observations contradict native helper usability and require correction before publication. No credential, private endpoint, or temporary path was retained.

## Change Review

- Isolated Stage 1 found no blocking or material implementation issue. `allowHalfOpen: true` directly preserves the response side after request EOF, and the connection error listener is registered before parsing or response writes without intercepting server-listen or downstream Git failures.
- The optional server factory remains a narrow test seam; production defaults to Node's imported `createServer`. Existing real Linux responder/Git credential-fill coverage remains intact, and cleanup is idempotent and clears the server-captured secret reference.
- Limitation: the injected socket emits `EPIPE` synchronously and does not reproduce native Windows scheduling. The persistent listener provides the same containment for later asynchronous emission, but native Windows Human Acceptance remains required.
- Stage 2 finds the delivery faithful, proportional, archive-applicable, and ready for Human Acceptance after separately authorized publication.
- Final recovery-path review corrected HA sequencing: first acquisition must use the external PowerShell bootstrap, followed by the installed-launcher baseline. This changes no implementation, command contract, or automated evidence.
- Live HA invalidated the claim that the existing canonical PowerShell command was usable. The corrected plan now owns PowerShell-native parsing, verified process-scoped execution, focused command checks, a superseding release, and repeat native HA.
- Bounded correction review re-ran strict selected-change validation, all four focused documentation tests, PowerShell parser validation of the extracted command, `git diff --check`, and commit-integrity inspection at delivery checkpoint `8298d8a`; all passed. OpenSpec reports 8/9 tasks complete. Task 3.4 is intentionally pending and prevents full acceptance readiness.

## Automated Evidence 5: Native Windows release authentication — passed

Secret-safe lifecycle diagnostics established that native Git invoked the responder with `get`, the server accepted the scoped request and wrote a response, and the client received `end` without data after it had half-closed the named pipe. The retained correction uses newline framing: the client writes one complete JSON frame without half-closing, and the server responds on that frame while retaining end-triggered parsing and a duplicate-response guard.

The four focused cases for credential rejection classification, saved GitHub CLI login, real transient credential state, and half-open/error containment passed on native Windows. Syntax checks passed. A read-only authenticated `git ls-remote` through the corrected transient responder resolved canonical version `v1.9.3`. No credential, private endpoint, pipe name, or temporary path was retained.

The release entry point now treats only explicit authentication-rejection diagnostics as recoverable. It asks once, runs GitHub CLI login for the same host, requalifies the credential, rejects identity drift, cleans the replaced context, and performs one subsequent canonical-version access. Other access, transport, decline, login, and repeated-rejection results remain terminal and secret-safe.

Bounded Change Review re-ran the five affected release-authentication cases, all four focused documentation cases, syntax checks, strict selected-change validation, and `git diff --check`; all passed. OpenSpec reports 12/13 tasks complete. Only Task 3.4 remains, correctly gated on a superseding publication and exact authority to operate on the Dagster target.

## Automated Evidence 6: Windows OpenSpec release check — passed

The failed release attempt selected `v1.9.4` and completed authentication without creating or publishing a tag, then stopped at `OpenSpec version` with `ENOENT`. The bounded correction resolves `openspec.cmd` through the preflight's tested Windows PATH/PATHEXT mechanism and uses its allowlisted `cmd.exe` serialization. The focused release check executed exact OpenSpec 1.8.0 successfully; affected authentication, release structure, syntax, strict selected-change, and diff checks passed.

Bounded Change Review re-ran the affected four-case release slice, strict selected-change validation, and diff checks at `30d526b`; all passed. The correction is reviewed but remains local and unpublished.

A non-interactive release qualification then passed all three OpenSpec phases and stopped with `ENOENT` at the npm dependency phase without publication. The generalized resolver correction is covered by focused real `openspec --version` and `npm --version` checks on Windows.

## Automated Evidence 7: Native Windows fast inventory - contradicted

A fresh native Windows release candidate passed all OpenSpec phases and the npm dependency phase, then failed the canonical fast-test inventory. Sanitized failures show extensionless fixture executables reported as `command_missing`, direct `npm` spawn `ENOENT`, symbolic-link creation rejected with `EPERM`, POSIX bootstrap fixtures executing without a suitable POSIX runtime, and LF-only assertions receiving CRLF text. No candidate tag was transferred or published and no external target was mutated. This evidence invalidates native Windows release readiness and opens Tasks 5.1-5.4.

The bounded implementation makes the release candidate clone preserve canonical LF blobs, gives OpenSpec fixtures native `.cmd` launchers behind privilege-free directory junctions, uses junctions for Windows directory-identity tests, and runs only the two explicitly POSIX bootstrap cases outside Windows. The Pi adapter test now consumes an exact local `@earendil-works/pi-coding-agent@0.84.4` development dependency rather than an undeclared global installation. Focused OpenSpec scaffold, Pi adapter, private acquisition, and release launcher checks passed; the two POSIX-only cases reported explicit skips on Windows.

The complete non-interactive native Windows release qualification then passed exact OpenSpec version, accepted specifications, active changes, exact local Pi dependency installation, all 199 fast tests with 197 passes and the two declared POSIX-only skips, and release-delta integrity. It reached the immutable `v1.9.4` publication prompt with candidate tag object `58842b3203bfc6dd2ebe6d64a6609a22b311fe04`, commit `62cd952670ef7eb429785d5f22e6ebf8b0352ec1`, and tree `0a6cd7601e65e7fc0ce702fe743773855a86de35`. The unattended run supplied no approval, created no local or remote tag, and performed no external target mutation.

Bounded Change Review verified the delivered fixture semantics, exact local Pi runtime binding, platform-specific applicability, strict selected-change validity, and absence of publication. The preceding successful candidate identity is retained as historical proof; final publication readiness requires the same non-interactive qualification once more after the review record is checkpointed so the offered candidate commit and tree equal the final reviewed checkpoint.

## Publication evidence: `v1.9.4`

The final non-interactive native Windows qualification at reviewed checkpoint `6f644d6787ebeb3bf8ca8aa9cdfb87428aed4b11` and tree `75de0d959f151d33b264f1ae578dd5364b534d64` passed every release phase and reached the exact publication prompt. Subsequent local and canonical remote inspection found annotated tag `v1.9.4` at tag object `d7ed64d7b8173ed16057c012142d901534071bc1`, peeled commit `6f644d6787ebeb3bf8ca8aa9cdfb87428aed4b11`, and the same tree; `origin/main` matched the peeled commit. No credential, private endpoint, temporary path, or raw authenticated response is retained. Publication satisfies the prerequisite for Task 3.4 but does not establish Dagster HA or authorize its mutation.

## Automated Evidence 8: Windows canonical source and OpenSpec execution - passed

The supplied native HA reached verified `v1.9.4` source acquisition and stopped safely at `source-not-canonical-git-root`; no approval, retained toolkit change, or cleanup obligation resulted. The correction resolves Git's reported top level through `realpath` before strict equality and resolves `openspec.cmd` for both the generation canary and install/update generation. Windows command-script invocation rejects command-shell metacharacters and uses a bounded child process without changing execution policy. The focused direct-source test passed, and the bounded-source integration completed source-free install, upgrade, and already-current in one native Windows fixture. Existing source/target separation, repository identity, clean/full-history, callback, bounded-source, and content checks remain active.

Native HA against immutable `v1.9.5` verified the exact tag, commit, tree, launcher blob, and authenticated identity, then stopped before approval with `ERR_MODULE_NOT_FOUND` for `.openspec-kit/bin/openspec-preflight.mjs` imported by the early `toolkit-sync.mjs`. The outer bootstrap reported `bootstrap-launcher-failed-1`; no Dagster mutation or retained toolkit change was reported. The correction removes that unavailable dependency and keeps Windows OpenSpec discovery inside the existing verified five-file bootstrap boundary.

After correction, syntax and direct canonical-source qualification passed, and the complete native Windows bounded-source fixture again completed source-free install, upgrade, and already-current. Bounded Change Review finds the early module graph closed over the five verified bootstrap files, the OpenSpec command resolution platform-specific but credential- and policy-neutral, and all source and target safeguards preserved. Tasks 7.1-7.2 are stable for a separately authorized superseding release and subsequent Task 3.4 retry.

## Automated Evidence 9: bounded target assessment - passed with suite limitation

Syntax checks passed for `toolkit-sync.mjs`, `osgk.mjs`, and the focused tests. The new structural regression case passed and proves checkpoint candidates come only from first-parent commits that changed the installation-state path after the recorded baseline, tree identities are batched through path-limited `ls-tree -r -z`, Git subprocesses carry the finite timeout, and timeout failure is classified as `git-operation-timeout`. A clean native Windows install-assessment fixture passed in about 6.7 seconds under its ten-second ceiling. The higher-level bootstrap fixture completed successfully and measured its assessment-to-disclosure interval at about 14.2 seconds on the first instrumented run; its ceiling is twenty seconds to avoid conflating antivirus variance with the eliminated minutes-long defect. A direct read-only assessment against the clean Dagster repository exposed and then corrected an `ENOBUFS` result from an initially unbounded whole-tree batch; the final batch is restricted to disclosed managed paths.

The complete `toolkit-sync.test.mjs` family is not reusable as clean delivery proof in this working checkout: unrelated existing Windows fixture failures include privileged `AGENTS.md` symlink creation and generated-shape/inventory mismatches during apply. Those failures occur outside the new assessment assertions. Strict selected-change validation and `git diff --check` pass. Native release HA remains required after review and separately authorized publication; no command was run against Dagster during this correction.

After `v1.9.7` exposed the whole-target-tree `ENOBUFS` failure, the path-limited successor was exercised read-only against clean Dagster `d1f558137130191e28877dee3c77be1209068e3d`. It completed every reported assessment step and returned `toolkit-upgrade-plan/v2` in 18,630 ms without target mutation. This proves the generic `git-failed` correction but does not yet satisfy the owner's preferred few-second experience; that remaining performance objective is preserved for the proposed upgrade-workflow redesign rather than misstated as complete.

## Supersession disposition

The owner directed this change to close as superseded after
`simplify-toolkit-setup-and-upgrade` completed. Automated Evidence 1–9 retain
their recorded historical results and limitations: the socket, native Git
credential, PowerShell, Windows qualification, source-root, early-bootstrap,
and target-assessment corrections were real and useful in the architecture
that existed at the time.

Human Acceptance 1 and its Task 3.4 remain factually unperformed after the last
correction. They are terminal here as `superseded`, not failed, waived, or
passed. Running the old external PowerShell bootstrap now would test a deleted
path and could not establish the current user outcome.

The accepted replacement architecture removed the custom credential responder,
copied PowerShell bootstrap, early-bootstrap module graph, old release
orchestration, and history-heavy target assessment. Its reviewed native
Windows journeys and real Dagster evidence establish the replacement route.
No further implementation, publication, external target mutation, or old-route
acceptance is applicable. The corrected plan uses `skip_specs: true` and has
zero deltas so its archive cannot regress the current acquisition contract.

The in-context writing evaluation found the controlling disposition explicit
in the proposal, design, tasks, evidence, and handoff: Task 3.4 is closed by
supersession without execution, historical results remain honest, and the
accepted replacement owner is named. No Fresh Reader is warranted for this
internal lifecycle-only record.

## Supersession Change Review

Human-entry Change Review inspected the stable supersession plan at
`0fe2d44`, the accepted acquisition, installation, upgrade, and release
specifications, current updater implementation, historical evidence, and the
archived simplification review. Coverage is bounded and context-integrated.

Stage 1 found no critical issue, warning, or suggestion. The former production
owners `release-auth.mjs` and `toolkit-sync.mjs` are absent. The accepted
acquisition contract explicitly rejects a custom credential responder and
copied release-discovery bootstrap; the accepted replacement owns release
bundles, native Windows entry points, current-state recognition, and
proportional Windows acceptance. No delivery correction is required and no
accepted spec or implementation was changed.

Stage 2 accepts the supersession disposition. Automated Evidence 1–9 retain
their exact historical passed, contradicted, and limited results and are
`superseded` for current production ownership. Human Acceptance 1 and revised
Task 3.4 are terminal as `superseded`; the old bootstrap was not run, and no
pass is claimed. Extensive native Windows and real Dagster evidence from the
accepted replacement establishes the current journey instead.

The owner explicitly directed this exact terminal treatment and closure. The
confirmed Windows usability outcome is preserved by the accepted replacement,
all historical blocking findings are either resolved or superseded with their
limitations intact, and another old-route acceptance would provide no valid
current evidence. The change is acceptance-ready for Change Complete with
`--skip-specs`. Strict selected-change validation and `git diff --check` pass.

## Change Complete

Fresh OpenSpec 1.8.0 completion diagnostics confirmed complete planning, 24
completed tasks, a skipped specs artifact, zero deltas, strict validity, and
the accepted supersession review. The owner-authorized canonical archive
transaction ran once with `--skip-specs` and moved the change to
`openspec/changes/archive/2026-09-04-handle-windows-credential-pipe-disconnect`
with `specsUpdated: false`.

The accepted-spec tree remained byte-identical to pre-archive tree
`10cecec11c17c49f529d5165b61abe94c6c31a83`. Old Task 3.4 was not run; no
implementation, documentation, roadmap, link, publication, Dagster, credential,
or Pi package effect occurred. Post-archive strict validation and `git diff
--check` passed. The pre-existing untracked `dist/osgk-release.tar.gz`
remained unstaged.
