## 1. Platform Boundary

- [x] 1.1 Refactor only the preflight resolver/runner boundary needed to accept
  an explicit platform value while preserving the current non-Windows direct path
  and every downstream admission check.
- [x] 1.2 Implement native Windows explicit-path recognition and ordered
  executable-suffix lookup for applicable `PATHEXT` candidates, including the
  standard npm `openspec.cmd` launcher.
- [x] 1.3 Implement direct `ComSpec`/`cmd.exe` invocation for resolved `.cmd`
  launchers with autorun and delayed expansion disabled, a quoted launcher
  path, `/d /s /v:off /c`, only fixed flags and dynamic identifiers matching
  `^[a-z][a-z0-9-]*$`, and fail-closed
  rejection of unsupported paths or tokens; do not add general shell escaping.
- [x] 1.4 Normalize process-creation and command-failure facts before output
  formatting so absent `stdout` or `stderr` cannot replace the underlying
  actionable diagnostic.

## 2. Focused Regression Evidence

- [x] 2.1 Extend `tests/openspec-preflight.test.mjs` with focused Windows cases
  for npm launcher precedence, absolute and relative backslash paths, paths
  containing spaces, missing targets, and launch failures without output.
- [x] 2.2 Add focused cases for deterministic serialization of supported
  identifier tokens, rejection of unsupported tokens/paths, and platform
  isolation proving non-Windows execution does not enter Windows suffix or
  command-script behavior.
- [x] 2.3 Run `node --test tests/openspec-preflight.test.mjs` and record the
  exact result and limitation for Automated Evidence 1–3.
- [x] 2.4 Run one ordinary VPS invocation of
  `node .openspec-kit/bin/openspec-preflight.mjs --change support-windows-openspec-preflight-command-resolution`
  and record that the real unchanged non-Windows path reports `ready`.

## 3. Documentation and Distribution

- [x] 3.1 Compare the delivered behavior with
  `.openspec-kit/docs/openspec-integration.md`; update only lasting Windows
  operator or troubleshooting guidance that would otherwise be incomplete, or
  record why `NONE` remains accurate.
- [x] 3.2 Run only the existing focused distribution or documentation check
  whose owned contract is changed by the final diff; do not add or run a broad
  suite without recording the newly invalidated shared-surface claim.

## 4. Plan and Evidence Integrity

- [x] 4.1 Run strict OpenSpec validation and directly compare the delta's full
  modified requirement and scenario set with the accepted
  `openspec-runtime-integration` requirement for archive applicability.
- [x] 4.2 Run `git diff --check` and prepare `evidence.md` with the stable
  Automated Evidence and Human Acceptance labels, exact observations,
  limitations, and a check-by-check proportionality account.
- [x] 4.3 Confirm from the delivered diff that no validator, scorer, experiment
  framework, dedicated proof venue, controlled comparison, PowerShell-policy
  route, RDP-specific branch, or repeated full-suite regime was introduced.

## 5. Final Real-Environment Check

- [ ] 5.1 After every preceding delivery task passes, have an owner-authorized
  operator use one managed-work-laptop session for a tiny disposable round-trip
  of a path containing spaces and the supported identifier-token contract,
  immediately followed by the ordinary preflight entry path with the standard
  npm OpenSpec 1.8.0 installation; persist no helper or proof venue and record
  only sanitized command identity, result class, structured-admission outcome,
  and whether any machine or PowerShell-policy change was required. This is the
  final delivery task and does not authorize laptop access or configuration
  changes by itself.
