# Tasks

## 1. Shared helper

- [ ] 1.1 Create `.openspec-kit/lib/line-endings.mjs` with `toLf`, `splitLines`, `stripFinalNewline` and `lineEndingKind` as in design D1; verify by 1.2.
- [ ] 1.2 Add `tests/line-endings.test.mjs` covering LF, CRLF, mixed, empty and lone-CR input for all four exports. Register it in the fast tier of `scripts/test-inventory.mjs`, and verify that `node --test tests/line-endings.test.mjs` and `./osgk-test` pass (Evidence E1).

## 2. Migrate readers (design D2)

- [ ] 2.1 Replace the CR LF handling in `routes.mjs`, `targets.mjs`, `yaml.mjs`, `template.mjs` (lines 143–146 only) and `facts.mjs` under `.openspec-kit/lib/agent-action-runtime/` with the helper. Use `stripFinalNewline` for the `replace(/\r?\n$/u, '')` sites. Add one CRLF-input case per module to `tests/agent-action-runtime.test.mjs` that matches the LF result, and verify it passes (E2).
- [ ] 2.2 Replace the CR LF handling in `generate-agent-action-catalog.mjs` (`--check` comparisons) and in the `osgk-updater.mjs` line splitting with the helper. Verify with `node .openspec-kit/bin/generate-agent-action-catalog.mjs --check` and the existing updater tests (E2).
- [ ] 2.3 Replace the entry comparison in `pi-bundled-source.mjs` with `toLf`. Add `.openspec-kit/lib/line-endings.mjs` to the copied-file list at `tests/osgk-release-bundle.test.mjs:306`, which the new import requires. Add a CRLF bundled-entry case to `tests/pi-extension.test.mjs`. Verify that `node --test tests/pi-extension.test.mjs tests/osgk-release-bundle.test.mjs` passes (E2).
- [ ] 2.4 Leave the guards at `openspec-preflight.mjs:189` and `governed-workspace.mjs:176` unchanged, adding a one-line comment that names each as a deliberate CR/LF rejection. Verify that `node --test tests/openspec-preflight.test.mjs tests/governed-workspace.test.mjs` passes.

## 3. Ending-tolerant filesystem recognition (design D3)

- [ ] 3.1 Implement the D3 fallback in `recognizeCurrentState`, the `exactBytes: true` marker on `committedTreeReader`, and `toLf` for `AGENTS.md` in the default reader. Verify that the packet's W2 command passes with command-local `GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=true` (E3).
- [ ] 3.2 Add `tests/osgk-updater.test.mjs` cases: a CR LF working-tree checkout is `recognized`; a CR LF checkout with an extra content edit is `managed-drift` naming the file; and committed-base recognition still reports drift for CR LF blob bytes. Verify that all pass (E3).

## 4. Mixed-ending rehearsal check (design D4)

- [ ] 4.1 Add the two D4 scans to both practice-archive paths in `openspec-archive-rehearsal.mjs`, using `lineEndingKind` and the existing `result` shape; verify by 4.2.
- [ ] 4.2 Add `tests/openspec-archive-rehearsal.test.mjs` cases: consistent LF and CR LF artifacts pass; a mixed change artifact returns `archive-blocked` with its path, `reason: 'mixed-line-endings'` and the fix; and a CR LF delta merged into an LF accepted spec returns `specs-invalid` with the accepted spec's path, the same reason and the fix. If OpenSpec's merge leaves that result consistent, the case must instead show the rehearsal passing, and evidence must record the observed bytes; return to planning only if that contradicts the spec scenario. Verify that the tests pass (E4).

## 5. Repository renormalization (design D5)

- [ ] 5.1 Convert `improvements/archive/2026-08-17-documentation-architecture-management/support-brief.md` to LF and verify that `git ls-files --eol` shows no `i/crlf` or `i/mixed` entry except paths whose `.gitattributes` rules require CRLF (E5).

## 6. Integration and Windows evidence

- [ ] 6.1 Run `./osgk-test`, `./osgk-test --integration`, `openspec validate cross-platform-line-endings --strict` and `git diff --check`, and record the results in `evidence.md` (E7).
- [ ] 6.2 Approved `rdp` action (E6): connect `rdp`. Write `git archive --format=zip <tested checkpoint>` to `~/.cache/paseo-windows/rdp/in`. In one `windows_run`, extract it, print `node --version` and `git --version`, and run `node --test tests/line-endings.test.mjs tests/osgk-updater.test.mjs`. Collect the log through `/out`, run `windows_cleanup`, and record the results and the Linux-only limitation in `evidence.md`. If `node` or `git` is missing, stop and report; install nothing. Up to two reruns of the same command after a staging or setup slip are allowed. A Windows-only failure that the plan does not cover returns to planning.

## Workflow follow-up

- Change Review, then Change Complete, which archives the change and creates the `line-ending-tolerance` specification.
