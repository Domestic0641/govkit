# Proposal: governed cutover, one clean break (item C7b)

## Why

The owner wants to use v2 (the action framework) to improve v2. Today this
repository is governed by v1, with v2 built beside it in `openspec-kit2/`.
Two kits, two rule sets and two sets of specs make every change to v2 run
under rules that v2 is meant to replace. The owner chose one clean break:
one change replaces v1 with v2, and the way back is reverting merges
(owner, 2026-11-30: "Isn't it better to just have a clean break?", "We can
just revert to V1 if V2 doesn't work").

## Confirmed outcome

When this change is integrated and the main checkout is updated, v2 alone
governs this repository:

- v1's payload is gone from the tree, and `openspec-kit2/` is
  `.openspec-kit/`;
- the specs, documentation, tests, scripts and CI describe and check v2;
- the kit that governs a change is always the main checkout's, never the
  copy a change edits;
- the strategy is drafted as v2 ideas, approved by the owner, and written
  to the `ideas` branch as v2's first act.

No other project moves to v2 (roadmap item H), no release is cut (item V),
and no Windows work is done.

## What Changes

- **Fixes kept from the earlier fix list:**
  - the planner lookup counts only this repository's sessions;
  - the stale "Edit in the browser" line goes from `framework.md`;
  - the lost-review-results packet is closed.
- **Self-hosting:**
  - one `osgk` wrapper and one Pi extension file for every project, which
    run the primary checkout's kit in a linked worktree;
  - a check that a change branch's rule block, wrapper and extension file
    equal the default branch's;
  - a warning when the governing checkout is not clean;
  - a method page.
- **Installer:**
  - recognises v1 by `.openspec-kit/distribution.txt` or `osgk-*` skills;
  - refuses to install over the kit it copies from;
  - the test-environment builder handles a project that already has v2.
- **BREAKING, at the swap:** v1's payload is removed, including
  `.openspec-kit/` (v1), the ten `osgk-*` skills, `osgk.cmd`,
  `.pi/extensions/osgk.ts`, v1's rule block, about 52 v1-only tests and the
  v1-only scripts. `openspec-kit2/` is renamed to `.openspec-kit/`. The root
  wrapper, Pi extension file, rule block and ignore lines are written.
- **Content for the post-swap state:**
  - README, `docs/`, the `AGENTS.md` introduction, CI, the release bundler,
    `osgk-test`, `package.json` and the integration check;
  - a draft replacement for the owner's host file `~/.pi/agent/AGENTS.md`.
    The owner applies it; this change doesn't.
- **Specs:**
  - 15 capabilities retired;
  - 3 rewritten for v2;
  - 2 added;
  - 11 kept unchanged.
- **Swap script** `scripts/cutover-swap.mjs`. It is deterministic and
  refuses unless its inputs match a recorded rehearsal. It is rehearsed on
  a throwaway clone with the two reverts.
- **Strategy conversion, drafted in the change folder:**
  - the action-framework idea (intent and sequence);
  - three ideas left at their intent;
  - a closing note for each retired roadmap and packet;
  - a sweep of the retired material for content worth adding.

  It goes through Fable review and the owner's approval. The records are
  written to the `ideas` branch only after cutover.
- **Packets:** all nine active packets are dispositioned in the separate
  roadmap lane, together with the roadmap links to them (see Origin).

## Capabilities

### New Capabilities

- `governance-framework`: `.openspec-kit/framework.md` is the normative text
  for the workflows; how rule changes are reviewed and checked; the
  `v1-final` tag.
- `kit-self-governance`: the published kit governs every change; entry files
  stay equal on a change branch; the edited kit is only tested.

### Modified Capabilities

- `distribution-boundary`: rewritten. The payload is v2's install manifest.
- `toolkit-installation`: rewritten. This covers v2's copy-in installer, its
  refusals and its entry files.
- `openspec-runtime-integration`: rewritten. The kit accepts one pinned CLI
  version and prepares no runtime.
- Retired: every requirement is removed and the spec is deleted on archive
  (`retire_capabilities: true`):
  - `agent-action-runtime`
  - `governance-action-qualification`
  - `roadmap-development`
  - `improvement-reporting`
  - `governed-work`
  - `change-initiation`
  - `change-execution`
  - `change-review`
  - `change-update`
  - `change-completion`
  - `plan-review`
  - `governed-review`
  - `documentation-management`
  - `same-context-rewrite`
  - `toolkit-upgrade`

Unchanged: `default-branch-integration`, `evidence-driven-exploration`,
`experiment-readiness`, `line-ending-tolerance`, `live-behaviour-checks`,
`private-release-acquisition`, `project-integration-check`,
`project-runtime-selection`, `release-readiness`, `repository-test-limits` and
`test-suite-contract`. v2 keeps the commands these specs name
(`integrate`, `integrate-paths`, `branch-cleanup` and `integration-check` in
`openspec-kit2/bin/osgk.mjs`; `osgk-test` stays). Task 6.4 confirms each one
against v2 and stops for Change Update on any mismatch.

## Origin and roadmap trace

- Roadmap `action-framework`, item "C7b. Governed cutover: one clean break",
  as published at `206cf7970`. Items H (move v1 projects), V (first v2
  release), L, O1, O2 and O3 follow it and are not started here.
- Owner direction, 2026-11-30, all in planner session 01a229e4:
  - the clean break;
  - "one idea per roadmap";
  - the cuts (the owner-configured-models roadmap, the test-suite-standards
    roadmap, and every packet except domain-packs, guard-bulk-rewrite-commands
    and optimize-harness-context-compaction, with live-check-design-lessons
    folded into item L);
  - "Yes to all" for the five decisions from the approach review;
  - "Appprve" for the confirmed meaning, including a sweep of the retired
    material inside the change.
- Discovery: [inventory](discovery/inventory.md),
  [approach note](discovery/approach.md) and its
  [independent review](discovery/approach-review.md) (Fable 5.2 low).

### Packet scan

All nine active packets were read for this plan. Their substance is
strategy: each is linked from the roadmaps (13 Markdown links in
`roadmaps/action-framework/`, `action-framework-conversion/` and
`test-suite-standards/`). The standard requires link updates with a
disposition, but a change's checkpoint may hold no roadmap bytes. So this
plan leaves them unchanged and routes their disposition to the one Roadmap
Develop lane that archives the roadmaps (design D7). That lane moves each
packet intact to `improvements/archive/<lane date>-<slug>/` with a
`disposition.md`, and updates the links in the same commit. This change
drafts the closing notes and the ideas the packets feed.

| Packet | Intended result in the lane |
| --- | --- |
| `bugs/persist-isolated-review-results` | Closed (owner, 2026-11-30): the v1 review helper it describes (`.openspec-kit/lib/session-handoff/review.mjs`) retires with v1 |
| `features/guard-bulk-rewrite-commands` | Adopted: a v2 idea at its intent; the first real v2 change after cutover |
| `features/domain-packs` | Adopted: a v2 idea at its intent |
| `features/optimize-harness-context-compaction` | Adopted: a v2 idea at its intent |
| `features/live-check-design-lessons` | Adopted into the action-framework idea, item L |
| `features/add-bounded-cheap-classifier` | Cut by the owner |
| `features/area-based-test-selection` | Cut by the owner |
| `features/cross-platform-line-endings` | Cut by the owner |
| `features/title-close-and-resume-job-workers` | Cut by the owner |

The roadmaps are not changed by this plan either. The same lane archives
`action-framework`, `action-framework-conversion`,
`owner-configured-models-toward-automated-lifecycle-handoffs` and
`test-suite-standards`, just before completion.

## Impact

- **Code:**
  - `openspec-kit2/bin/` (session adapter, installer, wrapper, check
    scripts, kit resolution, test-environment builder, rule block) and
    `framework.md`;
  - `scripts/` (new swap script; release bundler; integration check);
  - `tests/` and `.github/workflows/tests.yml`.
- **Removed at the swap:** v1's payload, about 52 test files and 3 scripts.
- **Content:** root `README.md`, `AGENTS.md`, `docs/`, 20 spec capabilities.
- **Way back:** revert the change's merge, then the roadmap lane's merge,
  and run v1's fast tier. This is rehearsed in task group 7.
- **Outside the repository:**
  - the main checkout is fast-forwarded on the owner's yes;
  - the owner's `~/.pi/agent/AGENTS.md` is left to the owner;
  - the `ideas` branch is written after cutover on the owner's yes.
