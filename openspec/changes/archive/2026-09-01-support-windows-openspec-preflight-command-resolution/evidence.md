# Delivery Evidence

## Delivery state

Implementation and execution-owned evidence tasks 1.1 through 5.1 are
complete. The managed-Windows-laptop observation exposed and then confirmed a
bounded command-launch correction. No machine-policy change, Human Acceptance,
independent Change Review, or acceptance-ready delivery is claimed by this
record.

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

Accepted by the owner on 2026-09-01. In the owner-authorized
managed-work-laptop session on 2026-09-01, the first ordinary preflight reached
`cmd` command stage `--version` but returned status 1 and result class
`command_failed`; the live diagnostic showed that Node.js had escaped the
outer command-string quotes before `cmd.exe` parsed them. The bounded
correction enables `windowsVerbatimArguments` only for the already restricted
`.cmd` adapter, leaving the serialized token contract unchanged.

A disposable path containing spaces then invoked `echo-args.cmd` through the
adapter and round-tripped `status --change valid-name --json` with status 0 and
result class `supported-identifiers-round-tripped`. Immediately afterward, the
ordinary preflight selected command basename `openspec.cmd`, command type
`cmd`, reported OpenSpec 1.8.0, healthy Doctor, structured-admission status
`ready`, and passed Status, Apply Instructions, and Archive Instructions
contracts. No machine setting or PowerShell execution-policy change was
required. The disposable files and directory were removed.

The focused Windows adapter cases passed after the correction. Running the
entire focused file on native Windows also revealed an existing portability
limitation: its POSIX fixture cases use extensionless executable scripts and
one symbolic-link operation, so 17 cases fail before reaching their intended
admission assertions on this environment. The previously recorded complete
27-test pass remains the Linux VPS proof for those cases; the Windows result is
not represented as a full-suite pass.

## Human Acceptance 2: Evidence remains proportional to the objective

Accepted by the owner on 2026-09-01 after independent Change Review provided
the actual delivered diff, evidence record, focused Windows results, real-use
observation, and native-Windows limitation.

## Change Review

### Preflight

- **Entry provenance:** Automatic handoff from Change Execute.
- **Delivery checkpoint:** `b62757c56985f17dc1994fa6c18c70d99fe0fb27`,
  a clean linked successor to the published partial-execution checkpoint
  `eb1506b7afa672db654b2d392bc7def4d2348644`.
- **Baseline:** Stable reviewed-plan checkpoint `730dca4` and the accepted
  `openspec-runtime-integration` specification.
- **Coverage:** `bounded`; the return changes only the Windows `.cmd` spawn
  option, its focused assertions, task 5.1 state, and dependent evidence.
- **Stage 1 mode:** Context-integrated bounded review. No isolated reviewer was
  dispatched.
- **OpenSpec admission:** Exact-version 1.8.0 existing-change preflight passed
  with healthy Doctor and passed Status, Apply Instructions, and Archive
  Instructions contracts.
- **Overlap:** The worktree was clean at review entry. Review depends on the
  four successor paths and the unchanged delivery paths from `eb1506b`.

### Stage 1 verification

- **Completeness:** Passed. OpenSpec reports 14 of 14 nested tasks complete and
  one implemented modified requirement.
- **Correctness:** Passed within tested conditions. The adapter sets
  `windowsVerbatimArguments` only when directly spawning `cmd.exe` for a
  selected `.cmd` launcher. This preserves the reviewed `/d /s /v:off /c`
  serialized command and avoids Node.js re-escaping its outer quotes. The
  non-Windows branch does not receive this option.
- **Coherence:** Passed. The correction is the minimum implementation of the
  reviewed direct-command design and introduces no shell mode, PowerShell
  route, general escaping layer, package-layout rule, or machine change.
- **Focused checks:** Seven Windows/platform-boundary tests passed, including
  the new verbatim-argument assertion and non-Windows isolation. Three
  integration-documentation tests passed. Strict OpenSpec validation passed,
  and `git diff --check` passed.
- **Real-use check:** Supported within tested conditions. A disposable
  space-containing `.cmd` path round-tripped the supported identifier tokens;
  the immediately following ordinary preflight selected `openspec.cmd`,
  reported 1.8.0 and `ready`, and passed every structured admission contract.
- **Limitation:** The full preflight test file remains Linux-oriented for its
  older extensionless-script fixtures and one symbolic-link case. Its prior
  27-test VPS pass remains the proof for those unchanged paths; the Windows
  run proves only the seven selected platform-boundary cases plus the real
  admission.

### Archive applicability

Passed independently at OpenSpec 1.8.0. `show --deltas-only` reports one
complete `MODIFIED` requirement with 19 scenarios. All 12 scenarios in the
accepted requirement remain present, and the seven additions cover only the
reviewed Windows behavior and evidence boundary. The change is not marked
`skip_specs`.

### Stage 2 result

No Critical, Warning, Suggestion, Feedback, or Review Finding remains. The
confirmed outcome is achieved within the recorded Windows and VPS conditions:
standard npm `.cmd` discovery and invocation now work without changing
PowerShell policy or machine configuration, while non-Windows behavior and the
closed token boundary remain intact. Automated Evidence 1 through 4 is
supported within its recorded conditions. The owner explicitly approved Human
Acceptance 1 and Human Acceptance 2 on 2026-09-01. The delivery is accepted and
eligible for Change Complete; this review does not perform completion or
archive.

## Completion

- **Owner authority:** “complete and merge” on 2026-09-01, after explicit
  approval of Human Acceptance 1 and Human Acceptance 2.
- **OpenSpec admission:** Exact-version 1.8.0 existing-change preflight passed
  immediately before archive.
- **Archive result:** Structured archive succeeded as
  `2026-09-01-support-windows-openspec-preflight-command-resolution` with one
  modified accepted requirement and no additions, removals, renames, or
  warnings.
- **Accepted specification:**
  `openspec/specs/openspec-runtime-integration/spec.md` received the reviewed
  complete requirement and all 19 scenarios.
- **Roadmap effect:** Not applicable; this is a standalone change.
- **Link result:** Two repository-relative improvement links were adjusted for
  the archive directory's additional depth. Internal and fragment links remain
  unchanged.
- **Limitation:** Completion performs no push or publication. The separately
  authorized local branch merge is recorded by its resulting Git state.
