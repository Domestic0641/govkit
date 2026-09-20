# Execution evidence

## Automated Evidence 1: The three defects reproduce on Windows before any fix

**Result: passed.** The frozen baseline ran from reviewed-plan checkpoint
`ce2291566314e9861cb59deabd7b78070de5f3c4` before source changes on Microsoft
Windows Server 2016 Datacenter 10.0.14393 (build 14393). The host had Node
v24.13.0, GitHub CLI 2.99.0, no `C:\Windows\System32\tar.exe`, and one resolved
`tar`: Git for Windows GNU tar 1.35.

- Release acquisition called the production `acquireRelease()` path with a new
  disposable temporary destination. The retained sanitized invocation was:

  ```sh
  node --input-type=module -e 'import { acquireRelease } from "./.openspec-kit/bin/osgk-updater.mjs"; try { await acquireRelease({destination: process.argv[1]}); console.log(JSON.stringify({status:"unexpected-success"})); } catch (error) { console.log(JSON.stringify({code:error.code,status:error.status,operation:error.operation,stderr:error.stderr})); process.exitCode=1; }' "<disposable-destination>"
  ```

  It stopped before target mutation with `bundle-list-failed`, status 2,
  operation `tar`, and the predicted `Cannot connect to C: resolve failed`
  diagnostic. The temporary download was removed.
- The updater CLI ran against a disposable target with a process-local `PATH`
  containing Node but not `gh`. The retained sanitized PowerShell invocation
  was:

  ```powershell
  $node = (Get-Command node).Source
  $nodeDir = Split-Path $node
  $old = $env:Path
  $env:Path = $nodeDir
  try {
    & $node '.openspec-kit/bin/osgk-updater.mjs' upgrade --prepare --target (Join-Path $env:TEMP 'osgk-disposable-missing-gh')
  } finally {
    $env:Path = $old
  }
  ```

  It stopped before target mutation with `github-cli-unsupported`.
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

**Result: passed.** After stable bounded Change Review, the owner asked the
presiding agent to perform the available terminal checks and then explicitly
responded `Accept` to the reported results and limitation.

The delegated observation ran on Microsoft Windows Server 2016 Datacenter
10.0.14393 with Node v24.13.0, GitHub CLI 2.99.0, Pi 0.84.4, no
`System32\\tar.exe`, and GNU tar 1.35. It established:

- verified release asset `v1.12.2`;
- the ordinary extraction form failed with GNU tar's drive-letter diagnostic;
- the documented GNU/MSYS `--force-local` and forward-slash recovery succeeded
  and produced `release-manifest.json`;
- missing `gh` and missing `tar` each produced operator-visible
  `tool-unavailable` with the correct operation and `ENOENT`; and
- the Pi compatibility command reported a compatible installed extension and
  the expected upgrade recommendation for the recorded package state.

The disposable extraction and missing-tool targets were removed. This host has
no built-in Windows libarchive bsdtar, so direct execution of the ordinary form
on that implementation remains unobserved. The owner accepted the result with
that limitation visible. Human Acceptance is recorded as passed within these
tested conditions; it does not generalize the GNU observation to bsdtar.

Paseo workspace admission for this acceptance-record mutation was **waived**,
not passed, by the owner's exact instruction. Git and OpenSpec identity checks
still passed. The waiver grants no completion, archive, integration, or
publication authority.

## Same-context rewrite reconciliation

The materially revised operator guide and this evidence record were rewritten
for directness before stabilization. The rewrite retained every decision-bearing
condition and identifier: `tool-unavailable`, `ENOENT`, `--force-local`,
`ComSpec`, the first-attempt no-op boundary, archive-safety checks, the native
Windows host conditions, sanitized evidence limits, and pending Human
Acceptance. No protected plan meaning changed.

# Change Review evidence

## External Stage 1 applicability

The owner-supplied External Governed Work Packet names Change Review Stage 1,
this repository, this standalone change, and delivery checkpoint
`4e8ce4c3c0372eb1fc84a929c6cedfbad6bd77fd`. Local Git inspection confirmed a
clean matching worktree on
`change/make-windows-launcher-diagnostics-accurate`; the delivery checkpoint's
direct parent is reviewed-plan base `ce2291566314e9861cb59deabd7b78070de5f3c4`,
and the same-named remote ref resolves to the delivery checkpoint.

OpenSpec compatibility preflight passed with exact version 1.8.0 and healthy
Doctor output. Structured Status reported planning complete, `specs` skipped,
and all artifacts present. Apply instructions reported 15 of 15 tasks complete.
The external packet is therefore applicable; its limitations remain those
stated in `findings.md`.

## Paseo admission waiver

Paseo 0.8.0 admission observed the matching current workspace and exact clean
checkpoint but returned `blocked` because its provider inventory did not
recognize the active Pi provider and therefore marked all declared capabilities
unavailable. The owner instructed `WAIVE` because this change repairs the
launcher-diagnostic area implicated by that failure. The admission prerequisite
is recorded as **waived**, not passed, only for this Stage 2 record and its
checkpoint. Risk retained: Paseo did not independently confirm provider
capability or placement. The waiver does not cover implementation, correction
proof, Human Acceptance, completion, archive, publication, or other safety
checks.

## Stage 2 verification and proof limits

Local inspection confirmed that the updater's top-level failure JSON omits the
existing `operation` and `errorCode` fields, the PowerShell guide presents
`--force-local` as compatible with Windows `tar.exe`, and the updater test's
archive fixture passes `--force-local` unconditionally. These observations
support the three accepted dispositions in `findings.md`.

Automated Evidence 1 remains supported within its recorded Windows Server
2016/GNU tar 1.35 conditions, but its release-acquisition and missing-`gh`
commands are not recorded as exact sanitized invocations. That command-record
gap is unresolved. The implementation corrections invalidate operator-visible
missing-tool proof, the manual PowerShell extraction guidance, and the affected
archive-fixture portability claim. Other Pi fallback and unchanged-behavior
evidence remains reusable because those code paths and assumptions are not part
of the accepted correction.

`Human Acceptance 1` remains pending and must not begin until the correction
batch returns through bounded Change Review and Stage 2 is stable.

## Consolidated correction evidence

The correction preserves `operation` and `errorCode` in the updater's top-level
failure payload while continuing to omit the raw error cause. Focused cases
exercise both `gh` and `tar` payloads. The PowerShell guide now uses the ordinary
Windows tar form first and labels `--force-local` with forward-slash operands as
GNU/MSYS recovery only. The archive fixture follows the same order rather than
requiring a GNU-specific option on every host.

The retained execution-session record supplied the two previously omitted
sanitized baseline invocations, now recorded under Automated Evidence 1. This
resolves Evidence Limitation 1 without repeating or reinterpreting the original
baseline observation.

Affected integration checks passed 66 of 66 across:

```text
node --test tests/osgk-updater.test.mjs tests/pi-isolated-review.test.mjs tests/openspec-preflight.test.mjs
```

The corrected updater group contains 17 tests. The documentation link check
also passed. Final strict validation and diff checks are recorded after the
complete correction diff is frozen.

The materially revised PowerShell procedure and correction-evidence passages
were rewritten for directness. The rewrite retained the normal-first order,
GNU/MSYS-only recovery condition, unavailable-tool fields, original baseline
provenance, and pending Human Acceptance. No protected plan meaning changed.

## Bounded Change Review evidence

Two direct Windows updater CLI observations used disposable targets and
process-local `PATH` values. With `gh` omitted, stderr contained:

```json
{
  "status": "failed",
  "code": "tool-unavailable",
  "operation": "gh",
  "errorCode": "ENOENT"
}
```

With `gh` available and `tar` omitted, stderr contained:

```json
{
  "status": "failed",
  "code": "tool-unavailable",
  "operation": "tar",
  "errorCode": "ENOENT"
}
```

Both commands exited non-zero before target mutation, and both disposable
targets were removed. PowerShell also emitted a provider-initialization warning
because each process-local `PATH` intentionally omitted ordinary system tools;
the warning did not alter the updater JSON or its result.

The bounded review reused the 66-of-66 affected integration result and the
passing documentation check because the review-record write changed no code,
guide, fixture, or covered assumption. Fresh OpenSpec preflight remained healthy
before the review-record mutation. `Human Acceptance 1` remains pending.

## Completion

The owner invoked Change Complete after stable review and explicit Human
Acceptance. Paseo workspace admission remained unable to recognize the active
Pi provider; the owner explicitly waived that prerequisite for archive,
integration, publication, and cleanup. The waiver is not a pass and does not
change the independently verified Git, OpenSpec, or GitHub facts.

Immediately before archive, OpenSpec 1.8.0 preflight was healthy, all 15 tasks
were complete, strict validation passed, `skip_specs: true` remained coherent,
and no delta specification existed. The single command

```text
openspec archive make-windows-launcher-diagnostics-accurate --json --yes
```

succeeded without warnings as
`openspec/changes/archive/2026-09-19-make-windows-launcher-diagnostics-accurate`.
It reported `specsUpdated: false`, as required by the reviewed feature policy.
The active change path no longer exists. The improvement disposition link was
updated to the archived proposal; other name-only historical references remain
accurate and require no rewrite.

Accepted checkpoint **A** is
`8b0c23496a3eeb17fb83ad2d1b23b2d33a7890b6`. The qualified integration target
**T** is local and remote `main` at
`3931912765bce07a2e81e6aac1f61decaffd491f`. Repository policy is `balanced`,
and the current GitHub policy report is `direct-eligible` with merge commits
compatible. The completion checkpoint **C** and no-fast-forward merge **M** are
verified and reported by the completion handoff after their identities exist;
the merge/default ref and independently verified topic-ref result are the
durable post-commit evidence, so no post-merge evidence successor is created.
