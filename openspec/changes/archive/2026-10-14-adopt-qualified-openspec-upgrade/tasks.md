## 1. The source runs on OpenSpec 1.14.1

- [x] 1.1 Add the 1.14.1 runtime descriptor set beside 1.8.0 (manifest pinning `@fission-ai/openspec` 1.14.1, npm lock produced under A1 item 1, descriptor with digests per `hashInputs`). Verify: recompute digests; diff `openspec-runtimes/1.8.0/`. Expect: digests match; 1.8.0 files unchanged.
- [x] 1.2 Switch `openspec-compatibility.json` to 1.14.1 (`requiredOpenSpecVersion`, `runtimeDescriptor`, `generatedShapeRevision` `openspec-1.14.1-skills-v1`) and immediately prepare the 1.14.1 generation on Linux (design Decision 8, A1 item 2); change `structuredContracts` only where preflight shows 1.14.1 removed or retyped a path. Verify: fresh `node .openspec-kit/bin/openspec-preflight.mjs --change adopt-qualified-openspec-upgrade`. Expect: ready with `@fission-ai/openspec@1.14.1`; the 1.8.0 generation still present.
- [x] 1.3 Update source-version code and focused test expectations (`openspec-preflight`, `openspec-runtime`, `agent-action-runtime`, `distribution-boundary`). Verify: `node --test` on those files; `grep -rn '1\.8\.0' .openspec-kit scripts tests`. Expect: tests pass; remaining 1.8.0 references are legacy/older-kit, the 1.8.0 descriptor, historical tag lists or fixtures.
- [x] 1.4 Update version statements per the Documentation Plan group 1, keeping the older-kit 1.8.0 route. Verify: read the edited passages; link check. Expect: 1.14.1 for this source, 1.8.0 only for older kits; links pass.
- [x] 1.5 Strictly validate all accepted specs and this change under 1.14.1. Expect: both pass.

## 2. Generated workflows match 1.14.1

- [x] 2.1 Regenerate the `openspec-*` skills through public `update` with isolated configuration (design Decision 3). Verify: list `.agents/skills/openspec-*`; `git status --porcelain`; inspect generated commands. Expect: exactly the ten tracked skills; changes only under `.agents/skills/openspec-*`; bare `openspec` retained; no hand edits.
- [x] 2.2 Record each changed skill and its notable 1.14.1 behaviour (Apply `sourcePath`/`line`, blocked states, completion routing) in `evidence.md`, and tick this checkbox through the regenerated 1.14.1 Apply. Expect: every changed skill listed; the checkbox update succeeds through `sourcePath`/`line` with refreshed progress.
- [x] 2.3 Apply Documentation Plan group 2 (isolated regeneration procedure, D1 Codex boundary). Verify: compare with what 2.1 actually ran. Expect: they match.

## 3. Upgrades regenerate and refuse unready targets

- [x] 3.1 Make the release bundle derive `openSpec` from the contract and set `integrationRevision` `openspec-1.14.1/codex-custom-v1` (design Decision 7). Verify: the existing `osgk-release-bundle` test with updated assertions. Expect: passes with both values.
- [x] 3.2 Add the upgrade guard (design Decision 4). Verify: focused `osgk-updater` tests. Expect: specs pass → upgrade continues; failing spec → coded refusal naming each spec with issues, target checkout unchanged; same version → no validation run; unreadable output → fail-closed refusal.
- [x] 3.3 Apply Documentation Plan group 3 (refusal and preparation path). Verify: compare with 3.2's actual result fields. Expect: they match.
- [x] 3.4 Build a local candidate bundle from the committed delivery checkpoint without publishing. Expect: tag, source commit, bundle and manifest SHA-256 recorded in `evidence.md`.
- [x] 3.5 Linux: upgrade a scratch project installed from published `v2.0.0` whose specs are strict-1.14.1-valid, using the candidate through the documented operator route. Expect: prepared upgrade with regenerated 1.14.1 skills and final 1.14.1 admission.
- [x] 3.6 Linux: upgrade a `v2.0.0` scratch project containing an accepted spec that passes strict 1.8.0 but fails strict 1.14.1. Expect: the refusal names that spec; the target checkout's branch, HEAD, files and installed state are unchanged.

## 4. Older consumers stay usable

- [x] 4.1 Linux: follow [design A5](design.md#manual-legacy-runtime-proof-a5) in the retained published `v1.17.0` fixture. One fresh read-only Pi session, with extensions disabled, inspects its 1.8.0-generated skills and runs unchanged bare `openspec --version`, `openspec list --json` and `openspec validate --specs --strict --json`. Expect: actual global 1.8.0, successful inventory and strict accepted-spec validation; HEAD/branch/status/files/installed state unchanged; complete delivered prompt and output recorded. Manual legacy use only: no current-extension, automatic Governance, session-continuity or successful change-scoped status claim; no scaffold, retry or continuation process.

## 5. Supported agent sessions work on Linux and Windows

- [x] 5.1 Linux: in a scratch project installed from the candidate, qualify remaining A1 session budget and apply [design A2](design.md#test-only-duplication-prerequisite-exception-a2) only to `scratch-openspec-smoke` creation (GitHub prerequisites waived, not passed; local collision and lifecycle safeguards retained). Apply [design A3 fixture setup and retry limit](design.md#disposable-candidate-fixture-correction-a3) before launch. Use only the owner-approved [A4 bounded recovery](design.md#bounded-lifecycle-recovery-a4) after A3 budget exhaustion, preserving its retained Linux plan/partial-delivery provenance. A fresh Pi session plans or corrects the small change through the owning review route, applies one task, strictly validates and reaches the review handoff. Expect: identity-bearing 1.14.1 output, including the `sourcePath`/`line` checkbox update, recorded.
- [x] 5.2 Linux: a fresh Codex session in the 5.1 project lists the generated skills (design Decision 5). Expect: all ten discovered; failure stops for Change Update.
- [x] 5.3 Windows RDP host: obtain the exact delivery checkpoint (A1 items 6–7) and prepare the 1.14.1 generation. Expect: receipt reports 1.14.1; unavailable access recorded as open, not passed.
- [x] 5.4 Windows: install the candidate into a scratch project with `osgk.cmd` and repeat the 5.1 journey under the same A2 exception and A3 fixture setup/retry limit after qualifying remaining A1 session budget or the exact [A4 additional allowance and full-prompt delivery](design.md#bounded-lifecycle-recovery-a4). Expect: the same result as 5.1, recorded.
- [x] 5.5 Windows: repeat the 3.6 refusal. Expect: the same coded refusal; target checkout unchanged.
