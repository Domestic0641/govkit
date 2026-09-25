## Why

Three defects make OSGK's launcher and preflight diagnostics wrong on Windows.
Each either blames a healthy tool or silently does nothing, so the operator is
sent to the wrong remedy:

1. Release-bundle extraction calls `tar` with Windows absolute paths. Where
   `System32\tar.exe` is absent, or the only `tar` is a GNU/MSYS build, the
   command fails with raw `tar` errors, and the guide never declares `tar` as a
   prerequisite.
2. When an external command cannot be started at all — for example `gh` is
   missing after a shell change shortens `PATH` — the updater reports an
   unsupported `gh` version instead of a missing tool.
3. The Pi compatibility command documented for operators never runs on Windows:
   its entry check builds a file path that never matches there, so the command
   prints nothing and exits `0`.

The defects are present in the current source at the change base commit and
were re-confirmed by inspection. An advisory packet captured them on Windows
Server 2016 Datacenter with only GNU tar; the owner approved adopting that
packet through a standalone change outside the active CLI-experiment roadmap.
No active change or other active packet touches the affected files.

## What Changes

- Report an external command that cannot be launched as unavailable. A command
  that cannot start raises one dedicated result (`tool-unavailable`) carrying
  the underlying start error; a command that runs and exits non-zero keeps its
  current caller-specific code.
- Make bundle extraction prefer the invocation used today, then retry with
  GNU-tar-compatible arguments (`--force-local` and forward-slash path
  operands) when the first invocation launched but rejects the Windows
  operands. When no usable `tar` exists, extraction stops with a message naming
  the missing capability. Archive path and entry-type safety checks stay in
  force for every attempt, and genuine extraction failures keep their existing
  result codes.
- Make the documented Pi compatibility command run on Windows by replacing the
  broken entry check with the same file-path conversion the sibling scripts
  use. When a direct `pi` launch fails because the command is absent, fall back
  to the kit's executable resolution for `pi` and invoke the resolved launcher
  safely: a Windows command script goes through the same `ComSpec` boundary the
  kit already uses for launcher probes, while native executables and POSIX
  launchers are spawned directly. Outcomes where `pi` already resolves and
  spawns are unchanged, and no installed launcher form is newly declared
  unsupported.
- State the bundle-extraction prerequisite and the GNU tar recovery case
  accurately in `.openspec-kit/docs/install-or-upgrade.md`, including the
  manual download-and-extract snippets.
- Require a native Windows baseline capture before any source change, using a
  frozen procedure, and repeat the same procedure after delivery for the
  operator-visible comparison.

The change is a no-op wherever OSGK already works: the first extraction
attempt, the success-path result, the archive-safety rules, commands that
already launch, and `pi` lookups that already resolve are all unchanged. It
introduces no new required external tool for a host that works today and never
mutates the caller's `PATH` or `TAR_OPTIONS`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

This change restores defective implementations of accepted behavior; it does
not alter an accepted behavior contract. No accepted requirement defines which
`tar` builds are usable, the internal extraction sequence, or the updater's
tool-launch result codes. The accepted Pi compatibility requirement that the
command reports human-readable guidance is restored on Windows, not redefined,
and the prerequisite declaration is documentation, not specification.
`.openspec.yaml` therefore sets `skip_specs: true`, and no delta specification
is created.

## Impact

Expected implementation surfaces:

- `.openspec-kit/bin/osgk-updater.mjs` (launch-failure classification and the
  extraction fallback);
- `.openspec-kit/bin/pi-compatibility-preflight.mjs` (entry guard and `pi`
  launch fallback composing with the existing shared executable resolution and
  the Windows command-script invocation boundary);
- `.openspec-kit/docs/install-or-upgrade.md` (prerequisite and recovery
  accuracy);
- the existing focused tests `tests/osgk-updater.test.mjs` and
  `tests/pi-isolated-review.test.mjs`.

The changed behavior is Windows-sensitive: it alters archive extraction,
process invocation, and launcher-adjacent diagnostics. The next release
qualification must therefore run its one native Windows journey; this change's
pre-fix baseline and post-fix comparison on the reporting host supply evidence
that journey can reuse. No committed release manifest exists in the
repository — the release bundle is built from committed source at release
time — so nothing else must be regenerated here.

No roadmap item changes. The source packet is adopted and archived with a
disposition record linked from this plan. No other improvement packet is
adopted. Planning grants no implementation, release, push, publication,
acceptance, or completion authority.

## Evidence and Acceptance Plan

### Automated Evidence 1: The three defects reproduce on Windows before any fix

- **Check:** On a native Windows host with no `Windows\System32\tar.exe` and
  only a GNU/MSYS `tar` on `PATH`, from the change base commit, run the frozen
  pre-fix procedure: (a) the updater's release acquisition/upgrade path against
  a disposable test target; (b) the same path with `gh` made unresolvable; and
  (c) `node .openspec-kit/bin/pi-compatibility-preflight.mjs`. Record host
  class, `tar` resolution and version, Node and `gh` versions, commands, and
  sanitized results.
- **Expected result:** (a) fails before target mutation with
  `bundle-list-failed` or `bundle-extraction-failed` and raw GNU tar path
  errors; (b) reports `github-cli-unsupported`; (c) prints nothing and exits
  `0`.
- **Frozen decision rule:** all three as predicted supports the plan; any
  defect absent (for example extraction succeeding, the Pi command printing a
  result, or a missing `gh` already reported as missing) contradicts the packet
  and stops implementation for reassessment; a defect that cannot be isolated
  safely on the host is recorded as a limitation and does not count as
  confirmed.

### Automated Evidence 2: A command that cannot be launched is reported as unavailable

- **Check:** Focused cases in `tests/osgk-updater.test.mjs` exercise the
  updater's command runner with a real missing command and with a command that
  exits non-zero.
- **Expected result:** the missing command raises `tool-unavailable` carrying
  the underlying launch error code; the non-zero exit keeps its caller-supplied
  code; existing behavior for callers that intentionally tolerate failure is
  unchanged.

### Automated Evidence 3: Extraction prefers today's invocation and falls back only on failure

- **Check:** Focused cases in `tests/osgk-updater.test.mjs` drive the
  extraction helper with scripted attempt results (no host `tar`): a first
  attempt that succeeds, a first attempt that launched but rejects the Windows
  operands while the GNU-compatible invocation succeeds, and a case where no
  attempt can launch.
- **Expected result:** the first attempt is byte-identical to today's command
  and arguments; the fallback is the GNU-compatible invocation with
  `--force-local` and forward-slash paths; the archive path and entry-type
  checks still run on the successful listing; genuine failures keep
  `bundle-list-failed` / `bundle-extraction-failed`; a total launch failure
  names the missing tool.

### Automated Evidence 4: The documented Pi command runs and invokes a resolved launcher from the production path

- **Check:** Run `node .openspec-kit/bin/pi-compatibility-preflight.mjs` as a
  real child process from the change commit, and use focused cases in
  `tests/pi-isolated-review.test.mjs` that inject a direct-spawn `ENOENT` plus a
  resolved launcher, exercising the real resolution-plus-launch decision: a
  resolved native executable, a resolved Windows `.cmd` observed at the spawn
  seam going through `ComSpec`, and a host where `pi` already resolves.
- **Expected result:** the documented command produces structured or
  human-readable output and a meaningful exit code; the fallback applies only
  after a direct-spawn `ENOENT`; a resolved Windows command script is invoked
  through the kit's existing `ComSpec` boundary rather than spawned raw; where
  `pi` resolves today the command and result are unchanged; an unresolvable
  `pi` still reports the skipped `pi-unavailable` result.

### Automated Evidence 5: Existing behavior and documentation structure are preserved

- **Check:** Run the affected integration test groups (`osgk-updater`,
  `pi-isolated-review`, and `openspec-preflight` if shared resolution changes
  are touched) with existing expectations unmodified, plus the fast
  documentation link/structure group. Read the revised
  `.openspec-kit/docs/install-or-upgrade.md` passages against the implemented
  behavior.
- **Expected result:** affected suites pass without changed existing
  expectations; documentation links and anchors resolve; the prerequisite and
  recovery passages match what the code now does.

### Human Acceptance 1: The fixed Windows result is correct for the operator

- **Observation or decision:** After independent review, the owner records the
  host's known Pi and installed-package state, then repeats the three frozen
  reproductions on the same native Windows host using the change commit: release
  acquisition/extraction, a missing `gh`, and the documented Pi command. If the
  environment allows it, one documented install or upgrade on a disposable
  target is included.
- **Expected result:** extraction succeeds through the fallback on the GNU tar
  host, or stops with a message that names the true missing capability; a
  missing `gh` is reported as an unavailable tool, not an unsupported version;
  the Pi command reports the correct compatibility classification or
  recommendation for the recorded Pi and package state — for example, an
  installed extension at the recommended tag reports ready with no action — and
  not merely any output. A false "Pi is not installed or unavailable" result on
  a host where Pi is present fails this check. The owner confirms the
  operator-visible outcome. If the Windows host is unavailable, the limitation
  is recorded rather than claimed as passing, and the release-time Windows
  journey remains required.
- **Timing:** After independent review.

## Confirmed Outcome and Authority

The owner confirmed the standalone route and the protected planning meaning
with “Approve both”, after receiving the roadmap-relationship disclosure and
the minimum-sufficiency comparison. The confirmed outcome is the four-part fix
above plus a required pre-fix native Windows baseline. The simpler option that
skipped the baseline and relied only on the packet's earlier evidence was
rejected because the owner requires a change-bound before-state and because the
accepted release rules already treat this boundary as Windows-sensitive. The
rejected or deferred alternatives are recorded in the design: unconditional tar
flags or path rewriting, a bundled `tar`, environment changes on the caller's
behalf, Windows-version or session branching, and in-process extraction
(deferred as a separate outcome).

This is a standalone change with no roadmap relationship. The adopting packet
[`make-windows-launcher-diagnostics-accurate`](../../../improvements/archive/2026-09-18-make-windows-launcher-diagnostics-accurate/improvement.md)
is advisory input; adopting it grants no roadmap, implementation, or other
lifecycle authority. Planning grants no implementation, release, push,
publication, acceptance, or completion authority.

## Complete-plan Readiness Result

**Result: ready for Plan Review.** OpenSpec 1.8.0 reports the spec-driven
proposal, design, and delivery-only task ledger present under the
repository-local action context, with `specs` reported `skipped` because
`.openspec.yaml` declares `skip_specs: true`. One Documentation Plan is
recorded in the design artifact and this Evidence and Acceptance Plan is
recorded once in the proposal.

- **Specification impact:** no delta files. The change restores defective
  implementations of accepted behavior; no accepted requirement or scenario is
  added, changed, or removed, so there is no delta operation to reconcile and
  the archive-applicability comparison has no changed delta requirement.
- **Evidence labels:** `Automated Evidence 1` through `Automated Evidence 5`
  and `Human Acceptance 1` appear once each, in sequential order, with the
  frozen pre-fix Windows baseline first.
- **Delivery ledger:** six delivery-only groups covering the baseline capture,
  the two updater fixes, the Pi preflight fix, documentation, and validation or
  evidence preparation. It contains no independent review, finding disposition,
  Human Acceptance, completion, archive, or roadmap transition.
- **Validation:** `openspec validate make-windows-launcher-diagnostics-accurate
  --strict` passed at OpenSpec 1.8.0; `git diff --check` is clean; the fast
  structural test group passed 36 of 36.
