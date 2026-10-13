## 1. Runtime contract

- [ ] 1.1 Create `.openspec-kit/config/openspec-runtimes/1.14.1/` (package.json pinning `@fission-ai/openspec` 1.14.1, npm lock, descriptor with digests per `hashInputs`, nodeEngine from the package). Verify: descriptor digests recompute to the same values.
- [ ] 1.2 With owner-approved effects, run `./osgk runtime prepare --approve` for the 1.14.1 generation on Linux. Verify: the generation directory exists and the receipt reports 1.14.1.
- [ ] 1.3 Update `openspec-compatibility.json` (`requiredOpenSpecVersion`, `runtimeDescriptor`, `generatedShapeRevision`) and only the `structuredContracts` that 1.14.1 output changes. Verify: fresh `node .openspec-kit/bin/openspec-preflight.mjs --change adopt-qualified-openspec-upgrade` reports ready with `@fission-ai/openspec@1.14.1`.

## 2. Generated workflows

- [ ] 2.1 Regenerate `openspec-*` skills via `./osgk runtime exec -- update` with tracked config and selected tools. Verify: the inventory includes every current skill (including `openspec-update-change`); no hand edits.
- [ ] 2.2 Review the full generated diff and record notable 1.14.1 workflow changes (Apply `sourcePath`/`line`, blocked states, completion routing) in `evidence.md`. Verify: the record lists each changed skill.

## 3. Consumers and tests

- [ ] 3.1 Update preflight, runtime, updater, release-bundle and agent-action code only where 1.8.0 is hard-coded as the source requirement; keep legacy 1.8.0 paths. Verify: `grep` shows remaining 1.8.0 references are legacy/older-kit only.
- [ ] 3.2 Update the focused tests (`openspec-preflight`, `openspec-runtime`, `osgk-updater`, `osgk-release-bundle`, `agent-action-runtime`, `distribution-boundary`). Verify: `node --test` on those files passes.
- [ ] 3.3 Run strict validation of all specs under 1.14.1 and 1.8.0. Verify: both pass.

## 4. Upgrade guard

- [ ] 4.1 In the updater's `validatePreparedRuntime` path, when the incoming required version differs from the installed one, run incoming-runtime `validate --specs --strict --json` in the upgrade worktree and refuse with a coded result listing failing specs and preparation guidance. Verify: new focused tests for pass, fail (target unchanged) and same-version (no check) pass.

## 5. End-to-end proof

- [ ] 5.1 Linux scratch: real upgrade of a 1.8.0-kit project with valid specs succeeds; one with a strict-1.14.1-failing spec refuses and is unchanged; an older-kit 1.8.0 consumer still works with the current Pi extension. Verify: record commands and identity-bearing output in `evidence.md`.
- [ ] 5.2 Linux fresh Pi session in a 1.14.1 scratch OSGK project: plan, Apply with a checkbox update, strict validate, review handoff. Verify: record output in `evidence.md`.
- [ ] 5.3 Windows RDP host (via the remote-development MCP tools and the owner's connection instructions): prepare the 1.14.1 generation and repeat 5.2. Verify: record output in `evidence.md`; if access is unavailable, record it as open, not passed.
- [ ] 5.4 Codex qualification against 1.14.1. Verify: pass keeps Codex selected; failure is recorded and stops for an owner decision.

## 6. Documentation

- [ ] 6.1 Apply the Documentation Plan edits in `design.md`. Verify: the docs name 1.14.1, the retained 1.8.0 route, the Codex limitation and the new refusal; the links check passes.
- [ ] 6.2 Run `git diff --check` and strict change validation. Verify: clean.
