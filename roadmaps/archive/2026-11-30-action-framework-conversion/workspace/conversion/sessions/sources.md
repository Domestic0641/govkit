# Launch, session and cleanup sources

Collected by `openspec/changes/design-planner-session-and-launches/bin/collect-session-inputs.mjs` at `1aaac999cc125f8c5cededf395aa47a45c7b2e97` (base `137ebaa3`). The ledgers were read at `64424a6f`. A6a's drift notes (`conversion/routing/drift.md`) cover `64424a6f` to `2a15af7a` for the files they name.

| Source | `64424a6f` to base | `2a15af7a` to base | Named in A6a's drift notes | Cited by rows |
|---|---|---|---|---|
| `.openspec-kit/standards/harness-workspaces.md` | +123 -79 | unchanged | yes | 16 |
| `.openspec-kit/standards/operations-and-handoffs.md` | +19 -4 | unchanged | yes | 2 |
| `.openspec-kit/standards/isolated-agent-profiles.md` | +3 -3 | +3 -3 | no | 0 |
| `.openspec-kit/templates/agents-block.md` | +2 -2 | unchanged | yes | 3 |
| `.openspec-kit/config/model-roles.yaml` | unchanged | unchanged | no | 1 |
| `.openspec-kit/config/session-admission.yaml` | unchanged | unchanged | no | 0 |
| `.openspec-kit/bin/session-handoff.mjs` | +136 -34 | +13 -4 | yes | 1 |
| `.openspec-kit/lib/session-handoff/admission.mjs` | unchanged | unchanged | no | 0 |
| `.openspec-kit/lib/session-handoff/index.mjs` | +9 -3 | +5 -2 | yes | 0 |
| `.openspec-kit/lib/session-handoff/launch.mjs` | unchanged | unchanged | no | 0 |
| `.openspec-kit/lib/session-handoff/paseo.mjs` | +235 -74 | unchanged | yes | 0 |
| `.openspec-kit/lib/session-handoff/profiles.mjs` | +17 -3 | unchanged | yes | 0 |
| `.openspec-kit/lib/session-handoff/review.mjs` | +164 -38 | +164 -38 | no | 0 |
| `.openspec-kit/lib/session-handoff/snapshot.mjs` | unchanged | unchanged | no | 0 |
| `.openspec-kit/bin/paseo-workspace.mjs` | +10 -6 | unchanged | yes | 0 |
| `.openspec-kit/lib/governed-workspace.mjs` | +9 -4 | unchanged | yes | 0 |
| `.openspec-kit/bin/branch-cleanup.mjs` | unchanged | unchanged | no | 0 |
| `.openspec-kit/lib/branch-cleanup.mjs` | +14 -4 | unchanged | yes | 0 |
| `.openspec-kit/lib/local-residue.mjs` | unchanged | unchanged | no | 0 |
| `.openspec-kit/pi/package/extensions/index.ts` | +9 -27 | +1 -1 | yes | 0 |
| `.openspec-kit/pi/package/README.md` | +1 -1 | unchanged | yes | 0 |
| `openspec/specs/governed-work/spec.md` | +302 -73 | unchanged | yes | 13 |
| `openspec/specs/roadmap-development/spec.md` | +52 -0 | unchanged | yes | 2 |
| `openspec/specs/default-branch-integration/spec.md` | +55 -3 | unchanged | yes | 0 |
| `openspec/specs/change-completion/spec.md` | +23 -8 | +23 -8 | no | 0 |
| `.agents/skills/osgk-change-initiate/SKILL.md` | +4 -3 | unchanged | yes | 1 |
| `.agents/skills/osgk-roadmap-develop/SKILL.md` | +71 -2 | unchanged | yes | 0 |
| `.agents/skills/osgk-change-complete/SKILL.md` | +19 -8 | +19 -8 | yes | 0 |
| `.agents/skills/osgk-change-execute/SKILL.md` | +16 -16 | +1 -1 | yes | 0 |
| `.agents/skills/osgk-plan-review/SKILL.md` | +1 -1 | +1 -1 | no | 0 |
| `.agents/skills/osgk-change-review/SKILL.md` | +1 -1 | +1 -1 | no | 0 |
| `.openspec-kit/standards/review-and-response.md` | +8 -5 | +6 -3 | yes | 0 |
| `.openspec-kit/docs/governance-confirmation.md` | +18 -14 | unchanged | yes | 0 |
| `.openspec-kit/lib/integrate.mjs` | +11 -6 | unchanged | yes | 0 |
| `openspec/specs/governed-review/spec.md` | +58 -8 | +58 -8 | yes | 0 |
| `openspec/specs/agent-action-runtime/spec.md` | +46 -66 | unchanged | yes | 0 |
| `AGENTS.md` | +2 -2 | unchanged | yes | 0 |

## Changed kit files outside the list (0)

Non-test files under `.openspec-kit`, `.agents/skills`, `openspec/specs`, `.pi`, `AGENTS.md` that changed between `64424a6f` and the base, are not in the table above, and have a diff line that names a launch, session or cleanup word. Expected: none.

None.

## Changes archived in the range (26)

- `2026-11-02-clean-planning-mapping`
- `2026-11-02-move-conversion-kit-checkpoint`
- `2026-11-02-skip-suite-for-untested-paths`
- `2026-11-03-adopt-planning-frame-change-drafts`
- `2026-11-03-answer-conversion-open-questions`
- `2026-11-03-runtime-renderer-parser-checker`
- `2026-11-05-allow-bracket-paths-in-integrate`
- `2026-11-06-add-caller-branch-prefixes`
- `2026-11-06-enforce-roadmap-publication-cleanup`
- `2026-11-06-fix-session-launch-placement`
- `2026-11-09-draft-execute-workflow`
- `2026-11-09-draft-review-workflow`
- `2026-11-09-reduce-session-launch-friction`
- `2026-11-09-session-handoff-work-return`
- `2026-11-10-draft-complete-workflow`
- `2026-11-10-honor-ask-on-escalation-launches`
- `2026-11-10-limit-governance-reminder-to-owner-messages`
- `2026-11-15-audit-tests`
- `2026-11-15-test-rules`
- `2026-11-16-design-routing-follow-ups-and-focus`
- `2026-11-16-fix-archive-integration-tests`
- `2026-11-16-fix-cancellation-test-race-and-failure-logging`
- `2026-11-16-fix-runtime-extension-tests-remove-pause`
- `2026-11-16-fix-updater-preflight-handoff-tests`
- `2026-11-16-poll-long-running-isolated-reviews`
- `2026-11-16-run-each-tree-once`
