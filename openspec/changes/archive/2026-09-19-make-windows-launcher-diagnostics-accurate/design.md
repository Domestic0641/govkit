## Context

See [proposal.md](proposal.md) for the observed problem and the confirmed
outcome. The three defects sit in two Kit scripts:

- `.openspec-kit/bin/osgk-updater.mjs` extracts the release bundle with
  `tar -tzf`, `tar -tvzf`, and `tar -xzf ... -C <dir>` using host paths, and its
  internal `run()` helper treats a non-zero `spawnSync` status as the caller's
  semantic failure. A command that could not start leaves `status` as `null`, so
  a missing `gh` surfaces as `github-cli-unsupported`.
- `.openspec-kit/bin/pi-compatibility-preflight.mjs` guards its CLI entry with
  `resolve(new URL(import.meta.url).pathname)`. On Windows that resolves
  `/C:/...` to `C:\C:\...`, so the guard never matches. Its three sibling
  scripts already use `fileURLToPath(import.meta.url)`.

Direct repository evidence at the change base commit
`3931912765bce07a2e81e6aac1f61decaffd491f`:

- `extractBundle` calls bare `tar` at the lines the packet cites; `tar` is not
  in the documented prerequisite list.
- `run()` throws the caller's `code` whenever `result.status !== 0`, and never
  inspects `result.error`.
- The Pi entry guard uses `new URL(import.meta.url).pathname`; the sibling
  scripts use `fileURLToPath`.
- `resolveExecutable` is already exported by `openspec-preflight.mjs` and
  imported by `osgk-updater.mjs`, so the kit already owns executable
  resolution.
- The existing tests create archives with the host `tar`, so new tests must not
  depend on it.
- The repository keeps no committed release manifest; `scripts/osgk-release-bundle.mjs`
  builds the bundle and computes managed-file hashes from committed source at
  release time.

## Goals / Non-Goals

**Goals:**

- Diagnose a command that cannot be launched as a missing/unavailable tool.
- Extract the release bundle on a Windows host whose only `tar` is GNU/MSYS,
  without changing behavior where extraction already works.
- Fail with an accurate missing-capability message when no usable `tar` exists.
- Make the documented Pi compatibility command actually execute on Windows
  and report the installed package's correct compatibility result.
- Prove the change with a frozen native Windows baseline and a post-fix
  comparison on the same host.

**Non-Goals:**

- Removing the host `tar` dependency with an in-process tar reader (a separate
  outcome if the owner ever wants one).
- Unconditional tar flags, unconditional path rewriting, a bundled `tar`
  binary, `TAR_OPTIONS` shims, or any change to the caller's environment.
- Branching behavior on Windows version, SKU, RDP or session type, username, or
  `PATH` shape.
- A Windows CI runner, a repository-shaped Windows fixture, or a scripted
  Windows harness.
- Investigating concurrent OSGK runs in shared checkouts.
- Redefining which Windows Pi installations are supported, including
  declaring the observed extensionless launcher form unsupported.
- Changing release packaging, manifests, or any other accepted contract.

## Decisions

### 1. Classify launch failure separately from a non-zero exit

The updater's command runner checks the start error before the exit status.
When the command could not start, it raises one dedicated result carrying the
underlying error code; when the command started and exited non-zero, the
caller-supplied code is kept. This is the smallest correction that makes
"cannot start the tool" distinguishable from "the tool ran and failed" for
`gh`, `git`, and `tar` alike.

Alternatives considered: teaching each caller to test `status === null` was
rejected because every caller would have to duplicate the rule and future
callers could silently reintroduce the misdiagnosis. Replacing all semantic
codes with one generic code was rejected because callers depend on their
existing codes for genuine failures and acceptance requires those to remain.

### 2. Prefer today's extraction invocation, then retry only with GNU-compatible operands

Extraction, listing, and verbose listing each try, in order:

1. the command and arguments used today (`tar` with the host paths);
2. `tar` with `--force-local` and forward-slash path operands, which is what a
   GNU/MSYS `tar` accepts for a drive-letter path.

The attempt helper distinguishes a `tar` that could not start from one that
started and failed, so attempt 2 runs when the first invocation launched but
rejected the Windows operands. If the first invocation could not start at all,
no retry can change that and the missing capability is reported. The first
success wins. Where extraction works today, attempt 1 succeeds and nothing else
runs, so commands, arguments, and results are unchanged.

A middle attempt that repeated the same arguments with the path returned by
`resolveExecutable` was removed during Plan Review. It added no capability:
`extractBundle` runs under the updater's inherited `PATH`, and
`resolveExecutable` searches that same `PATH`, so the retry could neither find a
`tar` the first invocation missed nor launch a command script the raw runner
cannot. No concrete environment was identified where it behaves differently.

Alternatives considered: detecting GNU tar from `tar --version` was rejected
because version output is not a reliable capability signal and version
inference is part of what produced the original misdiagnosis; trying the
compatible form directly is cheaper and only happens after a real failure.
Unconditional `--force-local` or path normalization was rejected because it
changes behavior where OSGK already works and repairs the host instead of the
kit. In-process extraction with `zlib` was deferred: it is a larger change with
its own archive-parser and safety surface, and the confirmed outcome allows
declaring and verifying the dependency instead.

### 3. Preserve archive safety and genuine failure codes

`validateArchiveListing` still consumes the verbose listing from whichever
attempt succeeded, and the absolute-path, separator, normalization, traversal,
and entry-type rules are unchanged. When an invocation starts but fails, the
helper raises the original operation code (`bundle-list-failed` or
`bundle-extraction-failed`) with the primary diagnostic facts. Only the case
where nothing can start becomes the unavailable-tool result. This keeps
existing failure codes for real extraction failures and satisfies the no-op
acceptance boundary.

### 4. Fix the Pi entry check with the sibling pattern

Replace `resolve(new URL(import.meta.url).pathname)` with
`fileURLToPath(import.meta.url)`, imported from `node:url`, matching
`openspec-preflight.mjs`, `osgk-updater.mjs`, and `osgk.mjs`. This is a
one-line correction with no behavior change on platforms where the guard
already worked.

### 5. Bound the `pi` launch fallback to a direct-spawn `ENOENT` and invoke the resolved launcher safely

`inspectPiCompatibility` keeps its current direct `pi` spawn, so a host where
`pi` launches today is unchanged. If that spawn reports `ENOENT`, it resolves
`pi` through a non-reporting lookup built on the kit's shared executable
resolution, then invokes the resolved command. On Windows that lookup applies
`PATHEXT` candidates, so a standard npm installation is found as `pi.cmd`
rather than the extensionless POSIX shim. A native executable or POSIX launcher
is spawned directly; a resolved Windows command script is invoked through the
same `ComSpec`/`cmd.exe` boundary with the restricted quoting that
`openspec-preflight.mjs` already uses for its launcher probes. The resolved
command is then used for the package-list call. If resolution fails or the
launcher still cannot start, the existing `skipped`/`pi-unavailable` result is
preserved.

The shared resolution boundary is reused rather than copied. `resolveExecutable`
currently reports a missing command by writing an `openspec-preflight` failure
object to stderr through module-level failure state and then throwing, so the
Pi fallback needs a non-reporting lookup that neither emits that misleading
output nor breaks the updater's post-operation Pi reporting. The correction
keeps one owner for the launcher boundary and its quoting rules; it does not
duplicate them in the Pi preflight.

Alternatives considered: always resolving `pi` through `resolveExecutable` was
rejected because resolution can choose a different candidate or fail where a
direct spawn would have succeeded, which would change current outcomes.
Copying the command-script invocation logic into the Pi preflight was rejected
because that boundary already has one owner. Declaring the observed
installation form unsupported is a different protected-behavior decision and is
not made here.

### 6. Use injectable seams in the existing test style

The extraction fallback accepts an injectable attempt runner, and
`inspectPiCompatibility` keeps its injectable runner and gains an injectable
resolver, both defaulting to production behavior. The Pi tests inject at the
spawn seam so they observe the real resolution-plus-launch decision — including
the `ComSpec` invocation of a resolved Windows command script — rather than an
artificial "resolved Pi". This matches the existing `gh`, `inspect`, and `run`
injection already used by these functions, keeps the new tests independent of a
host `tar` or a Windows machine, and introduces no production complexity beyond
the dependency parameters.

### 7. Freeze the native Windows baseline before implementation

Before any source edit, the owner captures a baseline on a native Windows host
from the change base commit. The plan freezes the claim, conditions, commands,
predicted outputs, and decision rule (see Automated Evidence 1), so the
observation is confirmatory rather than reconstructed after the result is
known. The pre-fix packet evidence is reused only as the originating
observation, not as this change's proof.

The baseline is captured read-only against a disposable test target and the
already-published immutable release; it requires no build, candidate release,
or publication. Recorded evidence is sanitized: host class, `tar` identity and
version, Node and `gh` versions, command, contract stage, status or error code,
and result class are kept; private paths, usernames, and consumer identity are
omitted. Contradiction stops implementation; an inconclusive capture is
recorded as a limitation rather than treated as confirmation.

### 8. Keep the change at the source-fix boundary

The change edits source, tests, and documentation only. It does not build or
regenerate a release bundle, because no committed artifact carries managed-file
hashes; the next release is built from the merged source. Because the change
alters extraction, process invocation, and launcher-adjacent behavior, the next
release qualification must run its one native Windows journey; the change's
baseline and post-fix comparison on the reporting host are evidence that
journey can reuse rather than repeat without reason.

## Risks / Trade-offs

- **[Windows behavior cannot be exercised in this Linux environment]** → The
  pre-fix baseline and post-fix comparison run on the owner's native Windows
  host; injected tests cover the decision logic; the release-time Windows
  journey remains required and is recorded, not assumed.
- **[The baseline contradicts the packet]** → The frozen decision rule stops
  implementation for reassessment instead of building a fix for a defect that
  is not present.
- **[The fallback changes behavior where extraction works]** → Attempt 1 is
  today's exact invocation and always runs first; focused tests assert its
  arguments are unchanged.
- **[A GNU-compatible fallback is attempted on a `tar` that rejects it]** → It
  only runs after the first invocation cannot start or fails; when `tar`
  launched, its failure leaves the original operation code and diagnostic facts
  in place, and when nothing could start, extraction reports the unavailable
  tool.
- **[The unavailable-tool code changes a caller-visible result]** → The change
  is confined to the spawn-failure branch; genuine non-zero exits keep their
  codes, and tests assert both branches.
- **[The `pi` fallback masks a genuinely absent `pi`]** → The fallback only
  runs after `ENOENT`, and an unresolvable `pi` still returns the existing
  skipped result.
- **[A resolved `pi` is a Windows command script]** → It is invoked through the
  kit's existing `ComSpec` boundary with restricted quoting; native executables
  and POSIX launchers keep direct spawning.
- **[Documentation drifts from behavior]** → The revised passages are checked
  against the implementation and the fast link/structure group.

## Documentation Plan

Audience: OSGK operators installing or upgrading on Linux or Windows, and Kit
maintainers. Need: understand the release-bundle extraction prerequisite, what
OSGK does when `tar` is missing or does not accept Windows paths, and how to
recover without inventing a workaround.

- **Canonical operator guidance:** Revise
  `.openspec-kit/docs/install-or-upgrade.md`. In "Check the prerequisites", name
  the archive-extraction capability the bootstrap route needs. In "Download and
  verify the release bundle", make the Bash and PowerShell extraction steps
  accurate for a GNU/MSYS `tar` on Windows and point at the recovery when no
  usable `tar` exists. This guide is the canonical owner of the operator
  journey; the fix's own diagnostics stay in code.
- **Pi extension entry point:** `.openspec-kit/pi/package/README.md` keeps its
  command text; treatment `NONE` because the command is unchanged and the guide
  already links to the canonical installer guide.
- **Integration guide:** `.openspec-kit/docs/openspec-integration.md` keeps its
  statements about the Pi preflight; treatment `NONE` because they remain
  accurate and the correction makes the documented command work on Windows.
- **Repository orientation:** `README.md` and `docs/toolkit-setup.md` link to
  the canonical installer guide and do not restate its prerequisite list;
  treatment `NONE` after inspection.
- **Release guidance:** `docs/release-readiness.md` already requires native
  Windows evidence when extraction, launcher, or process-execution behavior
  changes; treatment `NONE` because this change falls under that existing
  trigger.

Proof: the fast documentation link and anchor group
(`tests/documentation-target-review.test.mjs`), plus a focused read of the
revised prerequisite and recovery passages against the implemented behavior.
The affected test groups keep their current purpose, risk, and trigger, so
`docs/testing.md` and the test inventory do not change.
