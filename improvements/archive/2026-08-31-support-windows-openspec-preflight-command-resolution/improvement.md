# Improvement proposal

This is an advisory preserved packet. Completing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Support Windows OpenSpec preflight command resolution
- **Classification:** `bug`
- **Likely owner:** `Governance Kit`
- **Status:** `active`

## Observation and desired outcome

The Governance Kit's mandatory OpenSpec preflight cannot admit a standard npm
installation on managed Windows even when the required OpenSpec version works
through its generated `openspec.cmd` launcher. This blocks governed workflows
for Windows users before their planned work can run.

Preflight should resolve and invoke the installed OpenSpec command using normal
Windows executable semantics, preserve its identity and contract checks, and
report an actionable launch failure without requiring an execution-policy
bypass or machine-configuration change.

## Current understanding and evidence

The failure was reproduced on a managed Windows checkout with OpenSpec 1.8.0:

- `openspec.cmd --version` returned `1.8.0`.
- OpenSpec Status and Apply Instructions returned valid structured output when
  invoked through `cmd.exe`.
- bare preflight selected npm's extensionless POSIX shell shim instead of the
  Windows `.cmd` launcher and failed before admission.
- the preflight resolver checks only the exact extensionless name in each
  `PATH` directory and does not apply Windows `PATHEXT` lookup.
- explicit-path recognition checks for `/`, so a normal absolute Windows path
  containing backslashes is treated as a command name and joined to every
  `PATH` directory.
- when process creation does not supply string output, error handling can call
  `trim()` on an undefined `stdout` or `stderr`, replacing the useful process
  failure with `Cannot read properties of undefined (reading 'trim')`.

These observations establish the local Windows failure and its relevant code
paths. They do not establish behavior for every Node.js, shell, package-manager,
or Windows version.

## Exploration, ideas, and options

The smallest credible correction is a platform-aware command adapter inside
preflight. On Windows it should recognize absolute and separator-containing
paths with the platform path APIs, resolve supported executable suffixes using
Windows command semantics, and invoke `.cmd` shims with safe argument handling.
On other platforms it should preserve existing direct execution.

Using PowerShell execution-policy bypasses or asking users to rename or delete
npm shims would shift a Kit compatibility defect into machine configuration.
Using an unrestricted shell string would introduce avoidable quoting and
injection risk. Bypassing the shim and guessing npm's package layout would make
preflight responsible for package-manager internals and weaken its executable
identity model.

The implementation plan should select the exact Windows invocation mechanism
after testing its quoting, metacharacter, path-with-spaces, and identity
properties. Process-launch errors should be handled before reading output and
should preserve the underlying error code and sanitized command identity.

## Recommendation and likely value

Add native, fail-closed Windows resolution and invocation while retaining the
existing version, Doctor, structured-contract, schema/template provenance, and
before/after identity gates. Add focused tests for:

- standard npm `.cmd` resolution through `PATH`;
- absolute and relative explicit Windows paths;
- paths containing spaces;
- missing commands and process-launch failures;
- stable before/after executable and package identity;
- safe argument handling for every preflight-controlled command; and
- unchanged POSIX resolution and invocation.

This should restore governed workflows on Windows without weakening admission
or requiring administrator access, PowerShell policy changes, global-install
repair, or project-specific wrappers.

## Related proposals and roadmap fit

No duplicate or materially overlapping active improvement packet was found in
the observing project. This is reusable Governance Kit behavior, not a project
roadmap outcome, so no project roadmap relationship is proposed.

## Optional supporting material

- Detailed evidence: inline above
- Extended research, brainstorming, rationale, architecture, or phasing: none
- Optional sanitized references: none

## Boundaries and limitations

The packet contains no username, private machine path, credential, token,
proprietary data, or institutional configuration. It does not prescribe a
PowerShell policy change, modify OpenSpec's required version, weaken preflight,
install or repair global tooling, or authorize implementation.

Capture grants no roadmap, change, branch, push, draft pull request, merge,
release, publication, or deployment authority. A Governance Kit change must
qualify the final Windows adapter, security boundary, compatibility matrix,
tests, documentation, and release consequences before implementation.
