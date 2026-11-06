# Enforce roadmap publication and cleanup

## Why

`osgk-roadmap-develop` describes entry cleanup and stable-review publication
only in prose ("Placement and conditional publication"). Its numbered
Authoring steps end at the `roadmap:` checkpoint and Review handoff, and no
numbered step reaches publication or cleanup. Agents therefore publish a
reviewed roadmap with a manual `git merge --no-ff` and `git push`, and leave
merged `roadmap/*` branches and worktrees behind.

Telling agents to run `./osgk integrate` is not enough on its own. Without the
owner's release (`--release-file` and `--operation-id`) its embedded cleanup
keeps the roadmap branch, and it must run from the checkout where the session
started, not from the roadmap worktree it would clean up.

## What Changes

- **Entry inventory step.** Add a numbered step at the start of the Roadmap
  Develop Authoring procedure. It runs `./osgk branch-cleanup --sweep
  --dry-run --json` from the checkout where the session started. The initial
  approval request lists each merged `roadmap/*`, `improvement/*` and
  `change/*` leftover with its tip, worktree and the reason the command would
  keep it, and asks the owner to release them by exact branch, together with
  the current roadmap branch once publication succeeds. Branches the owner
  does not release stay in place and are reported.
- **Publish and clean up procedure.** Add a numbered "Publish and clean up"
  procedure after stable Review, used only when publication was authorized:
  1. run `./osgk integrate-paths`;
  2. write the release file;
  3. run `./osgk integrate … --release-file … --operation-id …` from the
     checkout where the session started (the primary checkout if that is the
     roadmap worktree), never from the roadmap worktree;
  4. delete the release file.
  Manual `git merge` or `git push` is never a substitute. When `integrate`
  stops, R stays pending and the agent reports the reason.
- **Cleanup reporting.** The return reports every candidate as removed, or as
  kept with the command's own reason. Without publication authority the
  roadmap branch is reported as kept and unpublished.
- **Operations alignment.** Steps 3 and 4 of "Publish reviewed roadmap-only
  work" in `.openspec-kit/standards/operations-and-handoffs.md` say the same
  thing.
- **Spec.** Add requirements to `roadmap-development` for the above.

No code changes. Every retention safeguard in `branch-cleanup` and
`integrate` is unchanged.

## Non-goals

- Detecting a manual merge after the fact (option C, rejected).
- A separate cleanup prompt (option D). It is folded into the initial
  approval, and used only when entry has no approval to attach it to, such as
  review-only entry.
- A helper that writes the release file. Reconsider only if a live check shows
  agents cannot build a correct file.
- Changes to Change Complete, the planning standard or the updater.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `roadmap-development`: adds four requirements: numbered entry inventory
  with exact release (refining "Roadmap entry and integration invoke safe
  cleanup"), exact-branch cleanup of released leftovers, a numbered
  publication procedure using `integrate` with a release file from a neutral
  checkout other than the roadmap worktree and never a manual merge or push
  (refining "Roadmap publication composes the shared direct integration
  command"), and reporting of every cleanup candidate.

## Impact

- Skill: `.agents/skills/osgk-roadmap-develop/SKILL.md` (distributable).
- Standard: `.openspec-kit/standards/operations-and-handoffs.md`, section
  "Publish reviewed roadmap-only work", steps 3 and 4.
- Spec: `openspec/specs/roadmap-development/spec.md` via delta.
- No code, test or command-interface change.

## Origin

- **Owner direction:** owner request on 2026-11-06 from the dagster-etl
  session, for the Kit repository only; dagster-etl is not touched. Planning
  meaning confirmed by the owner ("Approve") in Pi session
  `01a1aebd-925f-7633-9ae2-cd6be11c4fab` (Paseo agent
  `7e9625f1-31a9-4e95-a8b7-d1c18c5008f5`).
- **Roadmap relationship:** standalone. No roadmap item covers this; no
  roadmap bytes are written.
- **Improvement packet scan:** no packet is used. Two archived, already
  adopted packets are related only:
  `2026-09-21-reconcile-terminal-osgk-upgrade-worktrees` and
  `2026-09-21-enforce-change-origins-and-preserve-workspaces-on-cleanup`.
  Neither is changed.
- **Overlap:** low with in-flight change `add-caller-branch-prefixes` (branch `change/add-caller-branch-prefixes`), which edits
  other sections of `operations-and-handoffs.md`.
- **Publication policy:** `balanced`, reused from root `AGENTS.md`.
