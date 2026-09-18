# Make Windows launcher and preflight diagnostics accurate

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make Windows launcher and preflight diagnostics accurate
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** `active`

## Observation and desired outcome

Three defects were observed while installing and verifying OSGK v1.12.0 on
Windows Server 2016 Datacenter. Each either fails for the wrong reason or
appears to succeed while doing nothing, and each one points the operator at the
wrong remedy. All three concern the Kit's own launcher and preflight tooling
rather than governed project work.

1. **Bundle extraction depends on an undeclared `tar` and assumes it accepts
   Windows paths.** `extractBundle` runs `tar -xzf <archive> -C <dir>` with
   Windows absolute paths. Two distinct host conditions break this: `tar` may
   be absent entirely, or present but not Windows-path-capable. `tar` is never
   declared as a prerequisite and no capability check exists, so failure
   surfaces as raw `tar` stderr under `bundle-list-failed` or
   `bundle-extraction-failed`.
2. **A missing or unspawnable `gh` is reported as an unsupported `gh` version.**
   The local `run()` helper tests only `result.status !== 0`. On spawn failure
   the status is `null`, so it throws the caller's semantic code, and
   `acquireRelease` passes `github-cli-unsupported`. An operator whose `gh`
   cannot be spawned is told their CLI version is too old.
3. **The Pi compatibility preflight is a silent no-op on Windows.** The CLI
   entry guard compares `resolve(process.argv[1])` against
   `resolve(new URL(import.meta.url).pathname)`. On Windows the URL pathname is
   `/C:/...`, which resolves to `C:\C:\...`, so the guard is never true: the
   command documented in `install-or-upgrade.md` prints nothing and exits `0`.

Desired outcome: OSGK either removes its dependency on a host `tar` or declares
and verifies it; reports a missing or unspawnable external tool as a missing
tool rather than as a version or capability problem; and the documented Pi
preflight command actually executes on Windows.

## Environment scope of each finding

The findings do not share one scope, and the risk of each fix differs
accordingly.

| Finding | Scope | Basis |
| --- | --- | --- |
| 1a `tar` absent entirely | Environment-conditional, predictable: pre-1803 Windows SKUs, minimal images, or hosts with no third-party Git install | bsdtar shipped with Windows 10 1803 and Windows Server 2019 (build 17763); `System32\tar.exe` is absent by design on the observed build |
| 1b `tar` present but not Windows-path-capable | Environment-conditional: any host whose `tar` is MSYS/GNU rather than bsdtar | GNU tar 1.35 rejects the drive letter in `C:\...` as a remote host |
| 2 Spawn failure reported as a version problem | Platform-general defect; the observing environment only supplies the trigger | Spawn returns `status: null, error.code: ENOENT`; the code never inspects `result.error` |
| 3 Pi preflight entry guard never fires | Platform-general defect on Windows; unconditional | `resolve('/C:/...')` yields `C:\C:\...`, so the guard is always false |

The Kit must remain correct on hosts where it already works. Findings 1a and 1b
describe an OS-version and toolchain condition rather than a defective machine,
and finding 2's trigger in the observing environment was a shortened `PATH`
that OSGK is not asked to repair.

## Current understanding and evidence

Observed on Windows Server 2016 Datacenter (build 14393) in a shared
multi-session host, with Node v24.13.0, GitHub CLI 2.99.0, OpenSpec 1.8.0, and
OSGK v1.12.0 verified using `gh release verify-asset`. All three defects were
re-confirmed present on canonical `main` at capture time; code sites are cited
for `main`.

1. `C:\Windows\System32\tar.exe` does not exist on this build. `tar` resolved
   only to a Git-for-Windows MSYS install of GNU tar 1.35 because that directory
   is on `PATH`. GNU tar rejects the archive path outright; adding
   `--force-local` permits listing but not `-C`, which it cannot chdir into as
   `C:\...`; extraction succeeds with a POSIX-style `-C` operand. Code sites:
   `extractBundle`
   (`.openspec-kit/bin/osgk-updater.mjs:414,415,417`). The documentation's own
   manual snippet uses the same form (`install-or-upgrade.md:72,83`), and the
   prerequisite list (Git, Node 20+, gh 2.99+, OpenSpec 1.8.0) never mentions
   `tar`.
2. The failure was a spawn error, not a version error. A `/bin/sh` launcher hop
   reduced `PATH` from 55 entries to 4, dropping the directory holding `gh.exe`.
   Code site: the local `run()`
   (`.openspec-kit/bin/osgk-updater.mjs:267-271`), reached from
   `acquireRelease` (`.openspec-kit/bin/osgk-updater.mjs:436`). Invoking the
   same upgrade logic without the `sh` hop returned `already-current`, proving
   the installation was healthy and only the diagnosis was wrong.
3. `node .openspec-kit/bin/pi-compatibility-preflight.mjs` produced no output
   and exit code `0`. Guard site:
   `.openspec-kit/bin/pi-compatibility-preflight.mjs:81` on canonical `main`
   (line 63 in the released v1.12.0 that was observed); all other cited sites
   are identical on both. The three sibling scripts (`osgk-updater.mjs`,
   `osgk.mjs`, `openspec-preflight.mjs`) already use
   `fileURLToPath(import.meta.url)` correctly. Secondary aspect:
   `run('pi', ['--version'])` at line 17 spawns `pi` directly rather than
   through the Kit's own `resolveExecutable()`, which is used for `openspec` at
   `osgk-updater.mjs:452`.

Detailed raw evidence is in `evidence.md`.

## Exploration, ideas, and options

Defect 1, ordered so that the path which already works remains the default:

1. **Prefer-then-fallback (recommended).** Attempt the current `tar` invocation
   unchanged. Only on failure, retry in this order: (a) resolve `tar` through
   `resolveExecutable` and re-attempt, which also covers `tar` reachable but not
   on the spawned `PATH`; (b) if the resolved tool is GNU tar, re-attempt with
   `--force-local` and forward-slash `-C` operands; (c) if no `tar` is available
   or every attempt fails, extract in-process using Node's built-in `zlib` and
   an in-process tar reader. Hosts where extraction works today never leave the
   first attempt.
2. **Declare and verify.** Add `tar` or the fallback to the documented
   prerequisites, including the PowerShell snippet at
   `install-or-upgrade.md:83`.
3. **Rejected:** unconditional `--force-local`, unconditional path
   normalization, vendoring a tar binary, setting `TAR_OPTIONS` on the caller's
   behalf, or branching on OS SKU or session type. Each either changes behaviour
   where OSGK already works or has OSGK repair the host instead of itself.

Any in-process fallback must preserve the current archive-safety check: today
`validateArchiveListing` consumes `tar -tvzf` output, so an equivalent
entry-type check must exist before option 1c is viable.

Defect 2: distinguish spawn failure from a non-zero exit in `run()`. When
`result.error` is present, throw a dedicated code such as `tool-unavailable`
carrying `error.code`, and reserve caller-supplied semantic codes for genuine
non-zero exits.

Defect 3: replace the guard with `fileURLToPath(import.meta.url)`. Add
`resolveExecutable` as a fallback for `pi` resolution rather than replacing the
current lookup, so hosts where `pi` resolves today are unaffected.

## Recommendation and likely value

Adopt the bounded, non-regressive fix: spawn-error classification in `run()`,
the `fileURLToPath` guard plus a fallback `pi` resolution, and for defect 1 at
minimum a prefer-then-fallback extraction with a declared prerequisite.
In-process extraction is worth a separate proposal if removing host
dependencies outright becomes a goal.

Acceptance criteria — the change must be a no-op wherever OSGK already works:

- C1 On hosts where extraction succeeds today, the listing, validation, and
  extraction commands, arguments, and results are unchanged.
- C2 No new required external tool is introduced for any host.
- C3 OSGK mutates no process environment (`PATH`, `TAR_OPTIONS`) on the
  caller's behalf.
- C4 The error-code change is confined to the spawn-failure branch
  (`result.error` present); genuine non-zero exits keep their current codes.
- C5 The success-path result JSON is unchanged.
- C6 Existing tests pass unmodified, and new tests inject spawn results rather
  than depending on a host `tar`, so Linux CI continues to exercise today's
  path unchanged.
- C7 Pi preflight outcomes are identical wherever `pi` resolves and spawns
  today; only the previously dead Windows entry point and the previously ENOENT
  lookup change.
- C8 No behaviour branch is keyed on SKU, RDP or session type, username, or
  `PATH` shape.

Likely value: an operator on a supported Windows SKU without `bsdtar` receives
a message naming the real missing capability instead of
`github-cli-unsupported`, and the Pi readiness check documented for Windows
reports a result rather than silently succeeding. Regression tests belong beside
`tests/osgk-updater.test.mjs` and `tests/pi-isolated-review.test.mjs`, and
the release bundle must be regenerated — `scripts/osgk-release-bundle.mjs`
writes the `release-manifest.json` that records managed-file hashes, and
`.openspec-kit/bin/*` are managed files.

## Related proposals and roadmap fit

No duplicate. Active `improvements/bugs/` and `improvements/features/` packets
on canonical `main` were inspected by title and summary.
`make-release-preparation-self-contained` concerns release source selection from
the caller's working directory, not archive extraction.
`force-compatible-openspec-workflow-generation` concerns OpenSpec workflow
generation, not the Pi preflight entry point or launcher diagnostics. No
credible active-roadmap relationship was identified in the originating project.

## Optional supporting material

- Detailed evidence: `evidence.md`
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

- Observed on a single Windows Server 2016 Datacenter host (build 14393) in a
  shared multi-session environment. Finding 1 is expected on any pre-1803
  Windows SKU or minimal image lacking `System32\tar.exe`. Other SKUs were not
  tested, and neither was a host with no Git for Windows at all, where `tar`
  would be absent outright (1a) rather than merely incompatible (1b).
- The `PATH` truncation that triggered finding 2 was a property of the
  observing environment and is not claimed as an OSGK defect. Only the
  resulting misdiagnosis is claimed.
- Explicit non-claims: OSGK is not asked to make an older Windows SKU equivalent
  to a modern one, to provision host tooling, or to detect that it is running on
  a shared or RDP session. This packet does not assert that OSGK misbehaves
  because of RDP.
- Not investigated and not claimed as a defect: a shared multi-session host
  makes concurrent OSGK runs by different users plausible; `mkdtemp` keeps their
  temporary paths distinct, but shared-checkout interleaving was not exercised.
  That would need its own investigation rather than being folded in here.
- No fix was implemented, no GitHub Issue was created, and no effort estimate is
  a commitment. Adopting this packet starts no roadmap and no change.
