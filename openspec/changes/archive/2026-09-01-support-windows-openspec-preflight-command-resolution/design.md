## Context

See [proposal.md](proposal.md) for the confirmed outcome and packet adoption.
The current preflight uses POSIX-only explicit-path recognition, checks only an
extensionless `PATH` candidate, invokes every target directly, and assumes
failed child processes provide string output. Those choices work on the VPS but
mis-handle the ordinary npm launcher set on Windows.

The fix changes one platform boundary in one existing utility. The active
[`proportional-test-evidence-architecture`](../../../../improvements/archive/2026-09-06-proportional-test-evidence-architecture/improvement.md)
packet and its support brief were inspected only as advisory evidence. Their
relevant warning is directly applicable: proof machinery can become a second
implementation and displace the practical Windows outcome. This plan therefore
requires a named-risk account for every check and prefers one bounded real
observation over a new proof venue or experiment apparatus.

## Goals / Non-Goals

**Goals:**

- Isolate Windows resolution and invocation behind the smallest platform-aware
  boundary that preserves all later admission checks.
- Make command selection and argument handling deterministic, fail-closed, and
  testable without relying on the developer host's platform.
- Retain useful launch diagnostics even when process creation yields no output.
- Prove the Windows fix and non-Windows isolation with the least costly body of
  evidence capable of detecting the named regressions.

**Non-Goals:**

- No general subprocess framework, command registry, shell abstraction,
  validator, scorer, experiment runner, dedicated Windows proof venue, or
  exhaustive Windows/Node/package-manager matrix.
- No PowerShell invocation or execution-policy inspection, bypass, or change.
- No change to OpenSpec 1.8.0 pinning, upstream bare-command ownership,
  structured-contract checks, machine configuration, or global packages.
- No distinct RDP behavior: RDP is a connection method, not a command-runtime
  contract.
- No full-suite repetition unless implementation changes a shared surface not
  currently identified by this plan; that would require recorded risk-based
  requalification rather than automatic expansion.

## Decisions

### Use one platform adapter for resolution and invocation

Keep the preflight sequence and its downstream checks intact. Replace only the
resolver/runner boundary with behavior selected from the actual platform.
Non-Windows keeps direct executable lookup and `spawnSync` invocation. Windows
uses native path classification, ordered executable-suffix lookup derived from
applicable `PATHEXT`, and a narrowly supported `.cmd` invocation mechanism.

This is smaller than a general command abstraction and makes it possible to
inject a platform value into focused tests without pretending a Linux process
is a complete Windows integration environment.

Alternatives rejected:

- PowerShell would couple compatibility to execution policy and does not solve
  the ordinary npm launcher contract.
- Unrestricted `shell: true` or an interpolated command string would widen the
  quoting and injection boundary.
- Resolving npm package internals would assume a package-manager layout and
  weaken executable identity.
- Renaming/deleting shims or changing machine policy would shift the product
  defect to the user.

### Invoke `.cmd` through one restricted `cmd.exe` contract

For a resolved `.cmd` target, spawn `process.env.ComSpec` when present and
otherwise the platform `cmd.exe` directly. Pass the command processor switches
`/d /s /v:off /c`, then one serialized command in cmd's required outer-quote
form: `""<resolved .cmd>" <fixed and validated tokens>"`. Dynamic change and
schema identifiers must match `^[a-z][a-z0-9-]*$`; fixed flags are selected
from the preflight's closed probe definitions.

The adapter is deliberately not a general Windows-shell serializer. It rejects
before launch any command-script path containing `"`, `%`, CR, or LF and any
dynamic argument outside the established identifier grammar. It never uses
`shell: true`, PowerShell, `exec()`, or unrestricted
input interpolation. Focused tests prove selection, serialization, and
rejection. One tiny real Windows round-trip in the already required final
laptop session proves that the supported path-with-spaces and identifier-token
contract reaches the child as intended.

The accepted resolved-executable identity checks remain before and after all
probes. Existing package identity remains best-effort reporting; deriving a
package from an npm launcher is not required. More permissive PowerShell policy
therefore cannot create an alternate or less protected route.

### Normalize launch failures before formatting output

Treat process-creation errors, signal/status failures, and captured output as
separate optional facts. The live failure diagnostic records every accepted
known path fact, error code, available status, selected command identity, and
available output. It never calls string methods on absent values. The later
repository evidence records only sanitized basename/type, contract stage,
status or error code, and result class; it never records private work-laptop
paths or configuration.

### Use a minimum viable evidence portfolio

Each planned check protects one material claim:

- Focused resolver/runner unit cases protect Windows suffix ordering, explicit
  path recognition, supported serialization and rejection, launch failure reporting, and
  the condition that non-Windows never enters Windows behavior.
- The existing `tests/openspec-preflight.test.mjs` module protects integration
  with identity, version, Doctor, contract, and admission behavior already
  owned by the utility. Extend this module rather than create a new harness.
- One ordinary VPS preflight smoke run protects the real unchanged POSIX path.
- One final managed-work-laptop session contains two consecutive observations:
  a tiny round-trip of the supported path/token contract, then the ordinary
  preflight proving that a standard npm `openspec.cmd` installation completes
  the normal path.

No check is planned merely for count, coverage, ceremony, or apparatus. The
work-laptop observations replace—not supplement with—a dedicated Windows
venue, scorer, controlled comparison, RDP matrix, or repeated end-to-end
fixture. They reuse one already required session and require no durable
apparatus. Restrictive versus permissive PowerShell policy needs no separate
matrix because the design neither invokes PowerShell nor branches on its
policy; focused inspection plus the real restrictive environment proves the
material boundary. RDP needs no separate run because the program observes the
same Windows process environment and has no session-type branch.

A broader suite is justified only if the delivered diff changes a named shared
runtime, distribution, or integration surface beyond the utility and its
existing focused test. Prior unrelated broad evidence remains valid otherwise.

## Documentation Plan

### Scope element: Windows preflight command behavior

- **Audience and lasting need:** Governance Kit operators need to know that a
  standard npm Windows installation is supported without changing PowerShell
  policy or machine configuration.
- **Document and location:** `.openspec-kit/docs/openspec-integration.md`, only
  if its current command or troubleshooting guidance would otherwise be
  incomplete or misleading.
- **Action:** `UPDATE` if the lasting operator contract changes; otherwise
  `NONE` with the execution evidence recording why existing guidance remains
  complete.
- **References to update:** Distributed kit payload copy is the same source
  path; no generated mirror is planned.
- **Proof:** Focused documentation test/link check when updated, or recorded
  comparison against the accepted guide when `NONE`.

### Scope element: Internal resolver and launcher design

- **Audience and lasting need:** Maintainers need the rationale and security
  boundary while implementing and reviewing this change.
- **Document and location:** This design and the changed source/test names.
- **Action:** `NONE` for separate enduring documentation because the design,
  code, and focused regression names carry the maintenance contract.
- **References to update:** None.
- **Proof:** Change Review compares implementation and focused tests with this
  decision record.

## Evidence and Acceptance Plan

### Automated Evidence

#### Automated Evidence 1: Windows resolution and explicit paths are correct

- **Check:** Run the focused preflight test module with cases for standard npm
  `.cmd` lookup, applicable suffix order, absolute/relative backslash paths,
  and paths containing spaces.
- **Expected result:** The Windows adapter selects the intended target and
  never treats an explicit Windows path as a `PATH` search term.

#### Automated Evidence 2: Windows invocation preserves the safety boundary

- **Check:** Run focused cases that pass spaces and representative Windows
  supported identifier tokens, rejected unsupported tokens/paths, a missing
  launcher, and process-creation failure without string output.
- **Expected result:** Supported commands serialize deterministically;
  unsupported input fails before launch; live failures remain one actionable
  structured diagnostic without interpolation or crash.

#### Automated Evidence 3: Existing admission and non-Windows behavior remain intact

- **Check:** Run `node --test tests/openspec-preflight.test.mjs`, then run one
  ordinary preflight command on the project VPS for this change.
- **Expected result:** The existing exact-version, identity, Doctor, contract,
  and admission cases pass, and the real VPS preflight reports `ready` through
  the unchanged direct path.

#### Automated Evidence 4: Plan and distribution structure remain coherent

- **Check:** Run strict OpenSpec validation, delta archive-applicability
  comparison, `git diff --check`, and only the existing distribution or
  documentation focused check whose owned contract is changed by the final
  diff.
- **Expected result:** The delta preserves all accepted scenarios, the kit
  payload remains coherent, and no unrelated broad suite is introduced or
  rerun without a named invalidated claim.

### Human Acceptance

#### Human Acceptance 1: Supported Windows invocation and ordinary preflight work

- **Observation or decision:** As the final delivery task, an owner-authorized
  operator uses one managed-work-laptop session first for a tiny disposable
  round-trip of a launcher path containing spaces and the exact supported
  identifier-token shape, then runs the ordinary preflight entry command where
  `openspec.cmd --version` reports 1.8.0. Persist no helper or test venue.
  Record only sanitized command identity, exit/result class, and whether
  expected structured admission completed; do not record username, private
  path, credentials, institutional configuration, or policy details.
- **Expected result:** The round-trip preserves the supported path and tokens;
  preflight resolves the standard Windows launcher,
  completes applicable structured checks, reports `ready`, and requires no
  PowerShell-policy or machine-configuration change.
- **Timing:** Final delivery task after focused automated and VPS evidence pass;
  the formal satisfaction decision occurs after independent Change Review.

#### Human Acceptance 2: Evidence remains proportional to the objective

- **Observation or decision:** Owner confirms that the evidence above proves
  the changed Windows boundary and preserved non-Windows contract without new
  apparatus, a dedicated proof venue, controlled comparison, repeated broad
  suites, or work shifted back to ordinary users.
- **Expected result:** Every retained check maps to a named material risk and no
  cheaper faithful observation was omitted in favor of infrastructure.
- **Timing:** After independent review, using the actual delivered diff and
  evidence record.

## Risks / Trade-offs

- **Node/Windows command-script semantics differ from the specified contract**
  → fail closed in focused checks and require the tiny real round-trip before
  the ordinary laptop preflight can support delivery.
- **A synthetic platform case overstates real Windows compatibility** → use it
  only for deterministic boundary cases and require the final ordinary work
  laptop observation for the integrated claim.
- **A single managed laptop cannot establish universal Windows compatibility**
  → limit the claim to the standard npm/OpenSpec 1.8.0 environment exercised;
  do not claim every Node, package-manager, or Windows version.
- **Avoiding a broad suite could miss an unrelated regression** → the changed
  utility's existing focused module already covers its downstream admission
  contracts; expand only if the implementation diff invalidates another named
  shared-surface claim.
- **Sanitization could remove useful failure facts** → retain result class,
  error code, command basename/type, and contract stage while excluding private
  paths and configuration.

## Migration Plan

Distribute the corrected preflight through the existing kit payload with no
configuration or data migration. Rollback is the source revert; no machine
state, dependency, or accepted specification outside this change is mutated by
the runtime correction.
