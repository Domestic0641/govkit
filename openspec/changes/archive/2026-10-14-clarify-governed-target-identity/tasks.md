## 1. Branch target fact

- [x] 1.1 In `.openspec-kit/lib/agent-action-runtime/targets.mjs`, export `SLUG` and add `branchTarget(root, branch)` with the bounded `lstat` checks in design Decision 1 (marker file, non-symlink parents, reserved `archive`); no catalog scan or marker parsing.
- [x] 1.2 Register `git.branch-target` in `.openspec-kit/config/agent-actions/facts.yaml` and `facts.mjs`: registry entry, `baseFactIds`, base collection wiring, pure fact selection, validator, provenance, `unknown` failure behavior, and the `git.branch` dependency read from the invocation source cache (Decision 1).
- [x] 1.3 Add the fact after `git.branch` in `governance/establish-frame.yaml` and `governance/continue-frame.yaml`.
- [x] 1.4 Add the branch-target presenter to `factPresenters` in `.openspec-kit/lib/agent-action-runtime/template.mjs` with the Decision 1 text; leave the `git.branch` value and presenter unchanged.

## 2. Recoverable target errors

- [x] 2.1 In `governance/command.mjs`, after `validateWorkingStateInput` succeeds and before `observations.ensure(['target.selected'])`, reject a non-slug GOVERNED identity with `frame-target-invalid` (Decision 2). Leave earlier parser/schema refusals unchanged.
- [x] 2.2 Build the fix from one function using exactly the Decision 3 template; apply it to `frame-target-invalid` and `target-entry-incompatible`. Omit the branch line when no target exists or its observation fails; never replace the original code. No suggestions, normalization or owner-resolution sentence.

## 3. Exact identity rule

- [x] 3.1 Add the Decision 4 sentence (existing and new targets, no prefix, display-only footer) to `.openspec-kit/standards/governed-routing.md#submission` and regenerate the AGENTS managed block.

## 4. Tests

- [x] 4.1 `tests/governance-fact-catalog.test.mjs`: one compact table covering active marker, default branch, detached HEAD, `change/archive`, archived-only, markerless and symlinked cases, using existing bounded fixtures; one assertion that `git.branch` is collected once.
- [x] 4.2 `tests/agent-action-runtime.test.mjs`, reusing its command fixtures: prefixed target fails as `frame-target-invalid`; branch line present only on a matching change branch; catalog instruction and resubmit sentence always present; `target-entry-incompatible` uses the same fix; injected branch-hint failure keeps the original code. Add an empty/whitespace case to `tests/frame-cli-mode.test.mjs` only if existing coverage is missing.
- [x] 4.3 Establish and Continue renders show the branch target fact.

## 5. Documentation and validation

- [x] 5.1 Update `command.failures` descriptions in `governance/command.mjs`, then regenerate generated references with `node .openspec-kit/bin/generate-agent-action-catalog.mjs` (no hand edits); inspect actual renders and error output.
- [x] 5.2 Run the affected fact-catalog, runtime/command and any changed parser tests, `generate-agent-action-catalog.mjs --check`, affected documentation-link checks, `openspec validate clarify-governed-target-identity --strict` and `git diff --check`. Run broader groups only for a named shared risk. Record commands, results, limitations and evidence reuse in `evidence.md`.
- [x] 5.3 Record the overlap status with `retain-qualified-frames-within-workflows` (Decision 5) in `evidence.md`.
