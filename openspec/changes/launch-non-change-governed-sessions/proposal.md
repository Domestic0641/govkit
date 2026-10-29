# Launch non-change governed sessions

## Why

On 2026-10-29 an agent in dagster-etl needed new Improvement Capture and
Roadmap Develop sessions. Two problems stopped it:

1. **The helper refuses non-change entries.** `session-handoff.mjs start
   --entry osgk-improvement-capture` (or `osgk-roadmap-develop`) returns
   `lifecycle-entry-unknown`
   (`.openspec-kit/lib/session-handoff/paseo.mjs`, `ENTRIES`). A work session
   cannot stand in, because it needs a `change/<name>` branch.
2. **The fallback direct launch can land in the wrong workspace.** When an
   agent runs `paseo run` itself, Paseo uses the caller's own workspace and
   ignores `--cwd`. The "Offered direct launch" rule in
   `harness-workspaces.md` does not require `--workspace <id>` or a check of
   where the session landed. Two launches meant for the dagster-etl default
   workspace landed in a change worktree and had to be stopped.

The first is not just a bug. The accepted `governed-work` requirement
"Covered lifecycle handoffs launch a Paseo session only with owner approval"
says Roadmap Develop and Improvement Capture handoffs SHALL remain manual.
This change reverses that rule.

## What Changes

- **A. Helper launch for non-change entries.** `session-handoff.mjs start
  --entry osgk-improvement-capture|osgk-roadmap-develop --target <name>`
  launches one session in the project's default local workspace (the primary
  checkout), never a change worktree. It refuses when the primary checkout is
  not on the default branch or the workspace is not the project's
  `default`/`local` one. The packet carries the approval header, the target,
  the entry, and the source-session reference. It reuses memory admission,
  pair validation, bounded recovery, the post-launch identity and cwd check,
  and `manualHandoff` on failure. It sets no role labels and closes no source
  session. Both entries map to the `planner` role in `model-roles.yaml`.
- **B. Direct-launch rule.** An offered direct `paseo run` always passes
  `--workspace <id>` taken from `paseo workspace ls --json`, then checks the
  new session's cwd with `paseo inspect <id> --json`. On a mismatch the agent
  stops the session, sends it nothing and reports it.
- **C. Tests** in `tests/session-handoff.test.mjs` for the new launch kind,
  including an agent-scoped caller in a change worktree landing in the
  default workspace.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Roadmap Develop and Improvement Capture launches become
  covered through the helper; the direct-launch rule requires an explicit
  workspace and a cwd check.

## Impact

- Code: `.openspec-kit/lib/session-handoff/paseo.mjs`,
  `.openspec-kit/lib/session-handoff/launch.mjs` (session kinds),
  `.openspec-kit/bin/session-handoff.mjs` (`--target`, usage),
  `.openspec-kit/config/model-roles.yaml`.
- Tests: `tests/session-handoff.test.mjs`.
- Documentation: `.openspec-kit/standards/harness-workspaces.md` and
  `.openspec-kit/standards/operations-and-handoffs.md` (one sentence).
- No skill files and no `AGENTS.md` managed block change.

## Origin and roadmap trace

- **Origin:** defect report from the dagster-etl `guided-release-journey`
  planner session. The owner asked: "Open a new change initiate session in the
  OSGK repo to begin working on this immediately".
- **Confirmation:** in Pi session `01a187d6-291f-7218-a01d-789705f735c1` the
  owner confirmed the planning meaning, the effect envelope and the
  standalone route: "I approve. Please initiate this as a standalone change.
  And I agree with A, B, and C." Owner-named workspaces and a helper
  auto-stop were offered and left out.
- **Change Review addition:** after reviewing delivery, the owner asked to
  support and test launching OSGK roadmap/improvement sessions from a hosted
  project ("cuold we test this because sometimes an improvement idea for osgk
  comes up in the hosted projects and it is a common workflow") and approved
  the documentation paragraph and a temporary dagster-etl test session
  ("ok go"). This relaxes "Do not touch dagster-etl" for that one session.
- **Roadmap relationship: standalone**, with informed owner approval.
  - The owner-configured-models roadmap is frozen until the action-framework
    cutover and keeps current kit behaviour in force; this fixes current
    behaviour.
  - Action-framework roadmap item R will later move all launches behind one
    interface; it must carry these two entries over. Small, non-blocking
    overlap. No roadmap writes.
- **Improvement packet scan:** the four active packets (cheap classifier,
  line endings, domain packs, context compaction) are unrelated; none is used
  or changed.

## Smallest sufficient change

- **Outcome baseline:** fixing only the direct-launch rule (B). Rejected:
  every launch would still depend on an agent following prose, which is the
  failure that happened.
- **Plan baseline:** A and B with focused tests, reusing the existing launch,
  verify and recovery path. No new service, registry or workspace creation.
- **Removed:** owner-named workspaces (launching into another project uses
  that project's own installed helper); helper auto-stop of a wrong-cwd
  session (the helper already sends nothing).
- **Retained complexity:** the default-branch and default-workspace refusals,
  because they are what guarantees a session never lands in a change
  worktree.

## Non-goals

- No change to change-lifecycle routing, planner return, close-source or
  work sessions.
- Launched sessions still establish their own Governance and admission.
  Roadmap Develop still creates its own `roadmap/<name>` worktree;
  Improvement Capture still needs exact owner approval before writing.
- `paseo send` stays prohibited.
- dagster-etl files are not changed; it receives the fix through a later
  kit upgrade. One temporary test session runs in its workspace. No Windows hosts.
