# Tasks

## 1. Shared helper

- [ ] 1.1 Create `.openspec-kit/lib/line-endings.mjs` with `toLf`, `splitLines` and `lineEndingKind` as in design D1; verify by 1.2.
- [ ] 1.2 Add `tests/line-endings.test.mjs` covering LF, CRLF, mixed, empty and lone-CR input for all three exports, register it in `scripts/test-inventory.mjs`, and verify `node --test tests/line-endings.test.mjs` passes (Evidence E1).

## 2. Migrate readers (design D2)

- [ ] 2.1 Replace the CR LF handling in `routes.mjs`, `targets.mjs`, `yaml.mjs`, `template.mjs` (line 143–146 only) and `facts.mjs` under `.openspec-kit/lib/agent-action-runtime/` with the helper. Add one CRLF-input case per module to `tests/agent-action-runtime.test.mjs` that matches the LF result, and verify it passes (E2).
- [ ] 2.2 Replace the CR LF handling in `generate-agent-action-catalog.mjs` (`--check` comparisons) and in `osgk-updater.mjs` line splitting with the helper. Verify with `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and the existing updater tests (E2).
- [ ] 2.3 Replace the entry comparison in `pi-bundled-source.mjs` with `toLf`. Add a CRLF bundled-entry case to `tests/pi-extension.test.mjs` and verify it passes (E2).
- [ ] 2.4 Leave the guards at `openspec-preflight.mjs:189` and `governed-workspace.mjs:176` unchanged, adding a one-line comment that names each as a deliberate CR/LF rejection. Run `node --test tests/osgk-release-bundle.test.mjs`. If it fails because the new library file is missing from its fixture list, add the file there and verify the test passes.

## 3. Ending-tolerant filesystem recognition (design D3)

- [ ] 3.1 Implement the D3 fallback in `recognizeCurrentState`, the `exactBytes: true` marker on `committedTreeReader`, and `toLf` for `AGENTS.md` in the default reader. Verify that the packet's W2 command passes with command-local `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=true` (E3).
- [ ] 3.2 Add `tests/osgk-updater.test.mjs` cases for: a CR LF working-tree checkout is `recognized`; a CR LF checkout with an extra content edit is `managed-drift` naming the file; and committed-base recognition still reports drift for CR LF blob bytes. Verify all pass (E3).

## 4. Mixed-ending preflight check (design D4)

- [ ] 4.1 Add the D4 check to ordinary existing-change preflight in `openspec-preflight.mjs`, using `lineEndingKind`; verify by 4.2.
- [ ] 4.2 Add `tests/openspec-preflight.test.mjs` cases: all-LF and all-CRLF files pass, and a spec with an LF header and CR LF body fails with `mixed_line_endings`, its relative path and the fix text. Verify they pass (E4).

## 5. Repository renormalization (design D5)

- [ ] 5.1 Convert `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md` to LF and verify that `git ls-files --eol` shows no `i/crlf` or `i/mixed` entry except paths whose `.gitattributes` rules require CRLF (E5).

## 6. Integration and Windows evidence

- [ ] 6.1 Run `./osgk-test`, `./osgk-test --integration`, `openspec validate cross-platform-line-endings --strict` and `git diff --check`, and record the results in `evidence.md` (E7).
- [ ] 6.2 Approved `rdp` action (E6): connect `rdp`; stage the `.openspec-kit/` tree plus `tests/line-endings.test.mjs`, `tests/agent-action-runtime.test.mjs`, `tests/pi-extension.test.mjs`, `tests/openspec-preflight.test.mjs` and `tests/osgk-updater.test.mjs` through `~/.cache/paseo-windows/rdp/in`; run `node --test` on those files; collect the log through `/out`; run `windows_cleanup`; record the results in `evidence.md`. No other Windows action is approved. A Windows-only failure that the plan does not cover returns to planning.

## Workflow follow-up

- Change Review, then Change Complete, which archives the change and creates the `line-ending-tolerance` specification.
