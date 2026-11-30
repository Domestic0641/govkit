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
  a throwaway clone with the revert.
- **Strategy conversion, drafted in the change folder:**
  - the action-framework idea (intent and sequence);
  - three ideas left at their intent;
  - a closing note for each retired roadmap and packet;
  - a sweep of the retired material for content worth adding.

  It goes through Fable review and the owner's approval. The records are
  written to the `ideas` branch only after cutover.
- **Roadmaps and packets (owner's waiver to edit roadmap files):**
  - all nine active packets are dispositioned in this planning checkpoint,
    with the roadmap links to them (see Origin);
  - after the owner approves the strategy, the change archives the four
    roadmaps itself, each with a closing note (design D7).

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
- Retired by delta: every requirement is removed and the spec is deleted on
  archive (`retire_capabilities: true`):
  - `agent-action-runtime`
  - `governance-action-qualification`
  - `roadmap-development`
  - `improvement-reporting`
  - `change-execution`
  - `change-review`
  - `change-update`
  - `change-completion`
  - `governed-review`
  - `documentation-management`
  - `same-context-rewrite`
  - `toolkit-upgrade`
- Retired by the swap: `governed-work`, `change-initiation` and `plan-review`.
  Each holds text outside any requirement block, which OpenSpec 1.14.1
  refuses to drop on archive (Plan Review round 1). No delta is written for
  them; the swap script deletes their folders (design D2, D6).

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

All nine active packets were read for this plan, and each is used, so each
is dispositioned in this planning checkpoint. Each is moved intact to
`improvements/archive/2026-11-30-<slug>/` with a `disposition.md`. The 12
roadmap links to them are updated in the same checkpoint, under the owner's
waiver ("I authorize this change to edit roadmap files . As a waiver .",
2026-11-30). One older broken link, to
`improvements/archive/2026-11-21-kit-work-return-across-worktrees/`, is
repaired with them.

| Packet | Result |
| --- | --- |
| [`persist-isolated-review-results`](../../../improvements/archive/2026-11-30-persist-isolated-review-results/disposition.md) | Closed (owner, 2026-11-30): the v1 review helper it describes (`.openspec-kit/lib/session-handoff/review.mjs`) retires with v1 |
| [`guard-bulk-rewrite-commands`](../../../improvements/archive/2026-11-30-guard-bulk-rewrite-commands/disposition.md) | Adopted: a v2 idea at its intent; the first real v2 change after cutover |
| [`domain-packs`](../../../improvements/archive/2026-11-30-domain-packs/disposition.md) | Adopted: a v2 idea at its intent |
| [`optimize-harness-context-compaction`](../../../improvements/archive/2026-11-30-optimize-harness-context-compaction/disposition.md) | Adopted: a v2 idea at its intent |
| [`live-check-design-lessons`](../../../improvements/archive/2026-11-30-live-check-design-lessons/disposition.md) | Adopted into the action-framework idea, item L |
| [`add-bounded-cheap-classifier`](../../../improvements/archive/2026-11-30-add-bounded-cheap-classifier/disposition.md) | Cut by the owner |
| [`area-based-test-selection`](../../../improvements/archive/2026-11-30-area-based-test-selection/disposition.md) | Cut by the owner |
| [`cross-platform-line-endings`](../../../improvements/archive/2026-11-30-cross-platform-line-endings/disposition.md) | Cut by the owner |
| [`title-close-and-resume-job-workers`](../../../improvements/archive/2026-11-30-title-close-and-resume-job-workers/disposition.md) | Cut by the owner |

The four roadmaps (`action-framework`, `action-framework-conversion`,
`owner-configured-models-toward-automated-lifecycle-handoffs` and
`test-suite-standards`) are archived by this change in task 7.6, after the
owner approves the strategy (design D7).

## Evidence and Acceptance Plan

Results are recorded in `evidence.md`. Each task in [tasks.md](tasks.md)
names its own check; the labels below are the obligations that acceptance
reads.

### Automated Evidence 1: the plan's specs archive cleanly

`openspec validate governed-cutover --strict` passes, and v1's practice
archive (`openspec-archive-rehearsal.mjs --target-ref main`) returns
`passed` with the 12 retired specs deleted and the 3 rewritten ones
replaced. Rerun at every Plan Review round and in task 8.1.

### Automated Evidence 2: the early proofs hold

Group 1 passes in throwaway copies: the time taken by v2's checks; a real
Pi load of the resolving extension file; the practice archive; and v1's
`integration-check`, `integrate-paths` and local-only `integrate` run from
a primary checkout against a swapped tip. Any failure stops for Change
Update.

### Automated Evidence 3: the fixes and self-hosting work

The new checks in v2's check groups pass (tasks 2.1 to 3.4): the planner
count across two projects, the stale line gone, the wrapper resolution in
both cases, the dirty-checkout warning, the entry-file check (equal, edited
and skipped on the swap tip), each installer refusal, the v2-source test
build, and the rendered progress rule. `check-all.mjs` passes.

### Automated Evidence 4: the swap is deterministic

`tests/cutover-swap.test.mjs` passes: refusal on a changed input hash, the
printed path list and the trailer. Task 8.1 records `swap/expect.json` and
the output tree hash.

### Automated Evidence 5: the swapped tree works and the revert restores v1

In the throwaway clone (tasks 8.2 to 8.4), all of these pass:
`check-all.mjs`, `scripts/pre-integration-check.mjs` within 600 s,
`./osgk agents-block check`, a fresh Pi load, a local-only integrate
followed by a fast-forward, and, after reverting the change's merge, v1's
fast tier.

### Automated Evidence 6: nothing is unaccounted for

`swap/test-sort.md` covers every tracked file under `tests/` and `scripts/`
exactly once (task 5.1). Each of the 11 kept specs names only commands and
paths that exist after the swap (task 6.4). Every sweep candidate has one
recorded outcome (task 7.4). Links in the change folder, `swap/files/` and
the archived roadmaps resolve.

### Human Acceptance 1: the converted strategy

The owner reads the strategy drafts, Fable's review and the sweep
candidates, and approves the drafts (task 7.5), in their own words. Timing:
before the roadmaps are archived and before Change Review.

### Human Acceptance 2: the swap and the cutover

The owner says yes to running the swap during completion (D1), after seeing
the hash comparison with the rehearsal, and separately says yes to the
cutover step in the main checkout (D3). Timing: at completion and right
after integration.

### Human Acceptance 3: go or no-go after real use

After the merge, the owner decides go or no-go from the first real v2
change (guard bulk-rewrite commands) and its quality read; no-go reverts
the change's merge (roadmap item C7b). This lies outside this change's
acceptance and is listed so the way back stays visible.

## Impact

- **Code:**
  - `openspec-kit2/bin/` (session adapter, installer, wrapper, check
    scripts, kit resolution, test-environment builder, rule block) and
    `framework.md`;
  - `scripts/` (new swap script; release bundler; integration check);
  - `tests/` and `.github/workflows/tests.yml`.
- **Removed at the swap:** v1's payload, about 52 test files and 3 scripts.
- **Content:** root `README.md`, `AGENTS.md`, `docs/`, 20 spec capabilities,
  four roadmaps archived, nine packets dispositioned.
- **Way back:** revert the change's merge and run v1's fast tier. This is
  rehearsed in task 8.4.
- **Outside the repository:**
  - the main checkout is fast-forwarded on the owner's yes;
  - the owner's `~/.pi/agent/AGENTS.md` is left to the owner;
  - the `ideas` branch is written after cutover on the owner's yes.
