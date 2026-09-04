# Windows-native handoff

## Supersession disposition — controlling state

The owner directed this change to close as superseded after completion of
`simplify-toolkit-setup-and-upgrade`. Do not resume any instruction below. The
accepted architecture removed the custom credential pipe, copied external
PowerShell bootstrap, early-bootstrap module graph, old release orchestration,
and history-heavy target assessment. It replaces them with one verified
release-bundled updater and native cross-platform install/release commands.

Task 3.4 is terminal as superseded and must not be run against
`C:\Dev\dagster-etl`. Preserve all prior observations as history; archive this
change with `--skip-specs` only after bounded Plan Review and Change Review
confirm zero current behavior or specification effect. The sections below are
historical handoffs and grant no resume authority.

## Current handoff - target-assessment correction

Immutable `v1.9.6` is contradicted by native Windows HA: after binding, authentication, source qualification, and canary success, target assessment ran for several minutes before the owner terminated the terminal. Dagster remained clean at `869c7cc92b610fdf7718d30e4e63d69220a1525b`. Tasks 8.1-8.3 remove the history-wide and per-path Git subprocess loops, reuse one assessment-local observation cache, report exact steps, and enforce a ten-second per-Git-operation timeout. The post-approval assessment remains fresh.

Return the delivery through Change Review. Do not publish, alter persistent execution policy, weaken binding, or mutate `C:\Dev\dagster-etl`. After reviewed publication under separate exact authority, repeat Task 3.4 using the canonical PowerShell block and require the assessment disclosure within seconds rather than minutes.

## Current handoff - Task 3.4 only

Published `v1.9.4` is immutable at annotated tag object `d7ed64d7b8173ed16057c012142d901534071bc1`, peeled commit `6f644d6787ebeb3bf8ca8aa9cdfb87428aed4b11`, and tree `75de0d959f151d33b264f1ae578dd5364b534d64`. Native Windows release qualification passed OpenSpec, exact local dependency installation, 197 applicable fast tests with two declared POSIX-only skips, and release-delta integrity before publication. Tasks 3.1-3.3, 4.1-4.4, and 5.1-5.4 are reviewed and complete.

Only Task 3.4 remains. Under separate exact authority to mutate `C:\Dev\dagster-etl`, confirm a clean target and capture its starting `HEAD`; run the canonical external PowerShell bootstrap; require `ConvertFrom-Json` tag/commit validation, exact Git-blob verification before child-process `-ExecutionPolicy Bypass`, exact release/target/managed-path display, and one approval. Then require a clean verified upgrade checkpoint and run `node .openspec-kit/bin/osgk-upgrade.mjs`; expect `already-current`, no no-op approval, no unhandled `EPIPE`, and unchanged second-run `HEAD`.

Do not change persistent execution policy, weaken binding, republish, or mutate Dagster without that exact authority. Preserve sanitized evidence and return Task 3.4 through Change Review. The sections below retain the historical failure and correction trail; this section is the controlling resume state.

## Objective

Resume `handle-windows-credential-pipe-disconnect` from its contradicted native Windows Human Acceptance result. Correct the canonical PowerShell bootstrap, review it, publish only under separate exact authority, and then prove both external recovery and the installed launcher in native Windows.

## Trusted release and delivery

- Published immutable release: `v1.9.3`
- Tag object: `29f432e80f8407bafd470e93e38f9355f716206b`
- Commit: `19afc21de9aa8b18481ea2523ef9f429a8394966`
- Tree: `f05ef424386f31a52b25fc38561de6f62c39b503`
- Socket correction: `createServer({ allowHalfOpen: true }, ...)` plus connection-local error containment in `.openspec-kit/lib/release-auth.mjs`
- Automated status: three named authentication cases, syntax, inventory, strict selected-change validation, and diff checks passed; native named-pipe proof remains pending.

## Native Windows observation

From PowerShell in `C:\Dev\dagster-etl`:

1. The canonical stable selector found `v1.9.3`.
2. The documented `gh --jq` tag-object filter failed with `function not defined: tag/0` because the quoted string literal did not survive native argument handling.
3. Dependent commit, tree, and contents calls consequently failed.
4. The temporary file was empty; Git blob comparison stopped with `bootstrap-content-binding-failed`.
5. Direct `.ps1` invocation was blocked by the host's execution policy.
6. The temporary launcher was removed. No verified code ran, no approval appeared, and no Dagster mutation occurred.

Do not persist the observed user-specific `%TEMP%` path or any credential material.

## Required correction

- In `docs/getting-started.md`, replace quoted `gh --jq` object-type filters with `gh api ... | ConvertFrom-Json`, then explicitly require `.object.type -eq 'tag'` and `.object.type -eq 'commit'` before using their SHAs.
- Preserve highest stable annotated-tag selection, immutable commit/tree resolution, Contents API base64 decoding, Git blob verification, identity display, and fail-closed ordering.
- After blob verification only, run the temporary launcher using a child `powershell.exe -NoProfile -ExecutionPolicy Bypass -File ...` process with the explicit target `C:\Dev\dagster-etl`. Do not call `Set-ExecutionPolicy`, alter user/machine policy, or pipe network content into PowerShell.
- Extend `tests/toolkit-documentation.test.mjs` rather than creating another test family. Run only the focused documentation test and named authentication cases plus strict structural checks.
- Return through Change Review. Do not move/delete `v1.9.3`, publish a superseding tag, or mutate Dagster without exact authority.

## Reopened release-authentication correction

Native Windows release qualification later failed at authenticated `git ls-remote` even though GitHub CLI API checks proved the same account and canonical repository permissions. Treat the real Windows credential-fill result as contradicted, not inconclusive. Before publication, complete and review Tasks 4.1–4.4: repair the transient native Git helper route, distinguish credential rejection from transport/general failure, and offer at most one explicit attended same-host/account re-login followed by one identity requalification. Preserve secret safety, cleanup, repository scope, and terminal stops for decline, unattended use, drift, repeated rejection, or indeterminate failure.

## Native Human Acceptance after superseding publication

1. Confirm Dagster is clean and capture its starting `HEAD`.
2. Run the corrected external PowerShell bootstrap against `C:\Dev\dagster-etl`.
3. Confirm exact release identity, target, managed paths, and one approval before approving.
4. Require a verified upgrade checkpoint and clean status.
5. Run `node .openspec-kit/bin/osgk-upgrade.mjs` from Dagster.
6. Expect `already-current` (or another controlled secret-safe result), no unhandled `EPIPE`, no approval for no-op, and unchanged `HEAD` on the second run.

## Resume prompt

> Resume the active OpenSpec change `handle-windows-credential-pipe-disconnect` from `openspec/changes/handle-windows-credential-pipe-disconnect/handoff.md`. Treat `v1.9.3` as immutable and its native Windows HA as contradicted before launcher execution. Use `osgk-plan-review` on the reopened PowerShell-bootstrap correction, then—only under the preserved owner authority—execute Tasks 3.1–3.3 and return through Change Review. Use PowerShell-native `ConvertFrom-Json` object validation and process-scoped execution-policy bypass only after exact Git-blob verification. Do not change persistent execution policy, weaken binding, publish, or mutate `C:\Dev\dagster-etl` without separate exact authority. Preserve sanitized evidence and stop with the corrected reviewed command and exact HA instructions.
