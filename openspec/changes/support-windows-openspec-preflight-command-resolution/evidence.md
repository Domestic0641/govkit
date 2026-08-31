# Delivery Evidence

## Delivery state

Local implementation and evidence tasks 1.1 through 4.3 are complete. The
final managed-Windows-laptop observation in task 5.1 is pending. No laptop
access, machine-policy change, Human Acceptance, independent Change Review, or
delivery checkpoint is claimed by this record.

## Automated Evidence 1: Windows resolution and explicit paths are correct

- **Command:** `node --test tests/openspec-preflight.test.mjs`
- **Result:** Passed 27 tests with no failures on 2026-08-31.
- **Observed behavior:** Focused cases exercised ordered `.EXE` then `.CMD`
  `PATHEXT` lookup without an extensionless candidate, standard npm
  `openspec.cmd` selection, explicit drive-qualified and relative-backslash
  paths, paths containing spaces, and an exhausted Windows lookup.
- **Limitation:** These cases select the Windows adapter deterministically on
  the Linux VPS. They do not establish real `cmd.exe` parsing or universal
  Windows, Node.js, or package-manager compatibility.

## Automated Evidence 2: Windows invocation preserves the safety boundary

- **Command:** `node --test tests/openspec-preflight.test.mjs`
- **Result:** Passed as part of the same 27-test run.
- **Observed behavior:** Focused cases verified direct `ComSpec` selection,
  `/d /s /v:off /c`, the planned outer-quoted launcher command, supported
  identifier tokens, rejection of a percent-bearing path and metacharacter
  token before launch, and one structured `ENOENT` diagnostic when output is
  absent.
- **Limitation:** Serialization is deterministic proof of the closed adapter
  contract, not a substitute for the planned disposable real-Windows
  round-trip.

## Automated Evidence 3: Existing admission and non-Windows behavior remain intact

- **Focused command:** `node --test tests/openspec-preflight.test.mjs`
- **Focused result:** Passed 27 tests, including all existing exact-version,
  identity, Doctor, structured-contract, bootstrap, and admission cases plus a
  direct-path platform-isolation case.
- **VPS command:** `node .openspec-kit/bin/openspec-preflight.mjs --change support-windows-openspec-preflight-command-resolution`
- **VPS result:** Reported `ok: true`, `status: ready`, OpenSpec `1.8.0`, healthy
  Doctor, repository-local `spec-driven` context, package-sourced templates,
  and passed Status, Apply Instructions, and Archive Instructions contracts.
- **Limitation:** This observation proves the current Linux VPS path only.

## Automated Evidence 4: Plan and distribution structure remain coherent

- **Strict validation:** `openspec validate support-windows-openspec-preflight-command-resolution --strict --json` passed one change with no issues.
- **Archive applicability:** `openspec show support-windows-openspec-preflight-command-resolution --json --deltas-only` reported one complete `MODIFIED` requirement. Direct scenario comparison found all 12 accepted scenarios preserved and seven Windows-specific scenarios added.
- **Documentation check:** `node --test tests/openspec-documentation.test.mjs` passed 3 tests with no failures. The guide now states the lasting standard npm Windows behavior without adding a PowerShell-policy or machine-configuration procedure.
- **Diff integrity:** `git diff --check` passed.
- **Writing evaluation:** In-context review found the three-line operator note clear, correctly located beside the preflight contract, and consistent with the plan. A Fresh Reader was skipped because the small factual addition introduces no new route, permission, prerequisite, or high-risk instruction.
- **Limitation:** No broad distribution or full repository suite ran because the final diff changes the preflight utility, its focused test, and the directly owned integration guide only; no wider shared-surface claim was invalidated.

## Evidence proportionality

Each focused case protects a planned resolution, invocation, rejection,
failure-diagnostic, or platform-isolation risk. The delivery introduced no
validator, scorer, experiment framework, dedicated proof venue, controlled
comparison, PowerShell-policy route, RDP-specific branch, or repeated
full-suite regime. The remaining real-Windows uncertainty is deliberately
reserved for the one planned disposable round-trip and ordinary preflight
observation.

## Human Acceptance 1: Supported Windows invocation and ordinary preflight work

Pending. Task 5.1 requires an owner-authorized managed-work-laptop session.
The durable result must contain only the sanitized command basename/type,
contract stage, status or error code, result class, structured-admission
outcome, and whether a machine or PowerShell-policy change was required.

## Human Acceptance 2: Evidence remains proportional to the objective

Pending until independent Change Review provides the actual delivered diff and
evidence record for the owner's satisfaction decision.
