## Why

The mandatory OpenSpec compatibility preflight selects npm's extensionless
POSIX shim on managed Windows instead of the working `.cmd` launcher, so a
valid OpenSpec 1.8.0 installation cannot enter governed work. The correction
must restore the ordinary Windows path without changing machine policy or
weakening the preflight contract, and its proof must remain smaller than the
defect it verifies.

The owner confirmed this standalone outcome and the adoption of the advisory
[`support-windows-openspec-preflight-command-resolution`](../../../../improvements/archive/2026-08-31-support-windows-openspec-preflight-command-resolution/improvement.md)
packet on 2026-08-31. The confirmed sequence is complete planning, Plan Review,
separately authorized delivery, focused automated checks, a final managed work
laptop observation, Change Review, and human acceptance. Planning grants no
implementation or external-machine authority.

## What Changes

- Resolve bare OpenSpec commands on Windows with Windows executable lookup
  semantics, including the applicable `PATHEXT` candidates, while preserving
  the current non-Windows path.
- Recognize absolute and separator-containing Windows executable paths and
  invoke resolved `.cmd` launchers directly through `ComSpec`/`cmd.exe` with
  autorun and delayed expansion disabled, a quoted launcher path, and
  fail-closed rejection of unsupported paths or dynamic argument tokens.
- Preserve executable identity, best-effort package reporting, version, Doctor, structured-contract,
  schema/template provenance, and before/after identity checks across both
  platform paths.
- Preserve complete useful live process-launch diagnostics when a child
  process supplies no string output, while keeping private machine paths and
  configuration out of durable repository evidence.
- Prove only the changed resolution, invocation, failure, and platform-isolation
  risks with focused automated checks, one existing non-Windows preflight
  smoke run, and one final ordinary managed-work-laptop run. Do not add a
  validator, scorer, experiment framework, dedicated proof venue, controlled
  comparison, broad environment matrix, or repeated full-suite regime.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `openspec-runtime-integration`: Extend the exact global OpenSpec runtime
  prerequisite so preflight honors native Windows command resolution and safe
  launcher invocation while retaining existing admission guarantees elsewhere.

## Impact

- Runtime code: `.openspec-kit/bin/openspec-preflight.mjs` and its distributed
  copy through the existing kit payload.
- Focused proof: `tests/openspec-preflight.test.mjs`; existing distribution or
  documentation checks run only if their affected contracts change.
- Documentation: the OpenSpec integration guide needs an update only if the
  supported operator contract or troubleshooting guidance changes; no machine
  setup or PowerShell-policy instruction is planned.
- Dependencies: Node.js standard-library path and process APIs only; no new
  package, wrapper, configuration surface, or platform-specific installation.
- External evidence: one sanitized observation on the owner-authorized managed
  work laptop is the final delivery task and is not authorized by this plan.
- Roadmap: none. The active roadmap concerns deterministic governance task
  contracts and does not govern this bounded portability defect.

## Evidence and Acceptance Plan

- **Automated Evidence 1:** Focused resolver cases prove native Windows suffix
  selection and explicit-path handling.
- **Automated Evidence 2:** Focused launcher and failure cases prove the
  supported token/path boundary, rejection behavior, and actionable diagnostics.
- **Automated Evidence 3:** The existing preflight module plus one ordinary VPS
  smoke run prove preserved admission contracts and non-Windows behavior.
- **Automated Evidence 4:** Strict OpenSpec, archive-applicability, diff, and
  affected distribution/documentation checks prove plan and payload coherence.
- **Human Acceptance 1:** The final delivery task uses one owner-authorized
  managed-work-laptop session for a tiny supported argument/path round-trip
  immediately followed by the sanitized ordinary preflight observation.
- **Human Acceptance 2:** After independent review, the owner confirms that
  every retained check protects a named risk and the proof regime did not grow
  into a second implementation.

The full checks, expected results, timing, privacy limits, and proportionality
argument are defined in [design.md](design.md#evidence-and-acceptance-plan).
