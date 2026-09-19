# Execution evidence

## Automated Evidence 1: The three defects reproduce on Windows before any fix

**Result: passed.** The frozen baseline ran from reviewed-plan checkpoint
`ce2291566314e9861cb59deabd7b78070de5f3c4` before source changes on Microsoft
Windows Server 2016 Datacenter 10.0.14393 (build 14393). The host had Node
v24.13.0, GitHub CLI 2.99.0, no `C:\Windows\System32\tar.exe`, and one resolved
`tar`: Git for Windows GNU tar 1.35.

- Release acquisition called the production `acquireRelease()` path with a new
  disposable temporary destination. It stopped before target mutation with
  `bundle-list-failed`, status 2, operation `tar`, and the predicted
  `Cannot connect to C: resolve failed` diagnostic. The temporary download was
  removed.
- The updater CLI ran against a disposable target with a process-local `PATH`
  containing Node but not `gh`. It stopped before target mutation with
  `github-cli-unsupported`.
- `node .openspec-kit/bin/pi-compatibility-preflight.mjs` printed nothing and
  exited 0.

All three results match the frozen decision rule. No baseline defect was absent
or inconclusive.

## Automated Evidence 2: A command that cannot be launched is reported as unavailable

**Result: passed.** `node --test tests/osgk-updater.test.mjs` exercised a real
missing command, a child that exited 7, and an `allowFailure` caller. The
missing command produced `tool-unavailable` with underlying `ENOENT`; the real
exit retained its caller-specific code; the tolerant caller retained the raw
result. The complete updater group passed 16 of 16 tests.

## Automated Evidence 3: Extraction prefers today's invocation and falls back only on failure

**Result: passed.** Focused injected attempts proved that first-attempt success
uses the original argument array unchanged, a launched failure retries with
`--force-local` and forward-slash path operands, a launch error reports
`tool-unavailable`, and genuine failures retain `bundle-list-failed` or
`bundle-extraction-failed`. Existing archive traversal and entry-type checks
remain in the passing updater group.

A post-fix native Windows supporting observation ran the same production
release-acquisition path against a new disposable destination. It acquired and
validated immutable release `v1.12.2` through GNU tar 1.35 and returned manifest
schema `osgk-release-manifest/v1`; the destination was removed. This observation
supports delivery but does not replace post-review Human Acceptance.

## Automated Evidence 4: The documented Pi command runs and invokes a resolved launcher from the production path

**Result: passed.** `node --test tests/pi-isolated-review.test.mjs` passed 23 of
23 tests. The new cases prove direct-spawn `ENOENT` is the only fallback trigger,
a resolved `.cmd` uses the shared `ComSpec` boundary with
`windowsVerbatimArguments`, and both version and package-list calls use that
resolved launcher. Existing direct-launch outcomes remain covered.

The documented command also ran as a real child process on the native Windows
host. It exited 0 and accurately reported that the installed extension is
compatible, a newer extension is available, and the recommended action is:

```text
pi install git:github.com/Domestic0641/openspec-governance-kit@v1.12.1
```

The same post-fix missing-`gh` observation reported `tool-unavailable` instead
of `github-cli-unsupported`.

## Automated Evidence 5: Existing behavior and documentation structure are preserved

**Result: passed.** These checks passed:

- `node --test tests/osgk-updater.test.mjs` — 16/16;
- `node --test tests/pi-isolated-review.test.mjs` — 23/23;
- `node --test tests/openspec-preflight.test.mjs` — 26/26;
- fast structural group — 36/36, including documentation links and anchors.

The operator guide now declares gzip tar extraction as a prerequisite, gives a
GNU/MSYS-compatible PowerShell extraction command, and explains missing-`tar`
recovery without asking operators to mutate `TAR_OPTIONS` or `PATH`. Its wording
was re-read against the implementation: the current invocation remains first,
the compatible retry follows only a launched failure, and an unavailable tool
is reported directly.

## Validation

- OpenSpec compatibility preflight: exact 1.8.0, Doctor healthy.
- `openspec validate make-windows-launcher-diagnostics-accurate --strict`: passed.
- `git diff --check`: passed.

## Post-fix Windows comparison and Human Acceptance preparation

After independent Change Review, repeat on this same host and record the formal
`Human Acceptance 1` result:

1. Record the host class, Node, `gh`, resolved `tar`, Pi version, and installed
   canonical OSGK Pi package state.
2. Run release acquisition or a documented disposable install/upgrade. Confirm
   GNU tar extraction succeeds through the compatible retry, or that absence of
   every usable tar reports `tool-unavailable` naming `tar`.
3. Run the updater with `gh` omitted from only that child process's `PATH`.
   Confirm `tool-unavailable`, not `github-cli-unsupported`.
4. Run `node .openspec-kit/bin/pi-compatibility-preflight.mjs`. Confirm its
   classification and recommendation match the recorded Pi and package state;
   any false `pi-unavailable` result fails acceptance.

Keep only sanitized commands, result classes, versions, and diagnostics. Omit
usernames, private paths, and consumer identities. The pre-review supporting
comparison above is preserved but is not formal Human Acceptance.

## Human Acceptance 1: The fixed Windows result is correct for the operator

**Result: pending.** Formal owner acceptance follows independent Change Review.

## Same-context rewrite reconciliation

The materially revised operator guide and this evidence record were rewritten
for directness before stabilization. The rewrite retained every decision-bearing
condition and identifier: `tool-unavailable`, `ENOENT`, `--force-local`,
`ComSpec`, the first-attempt no-op boundary, archive-safety checks, the native
Windows host conditions, sanitized evidence limits, and pending Human
Acceptance. No protected plan meaning changed.
