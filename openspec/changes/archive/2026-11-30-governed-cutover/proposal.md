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
    equal the default branch's, except in the completion commit, which
    regenerates them;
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
  - 24 capabilities retired (20 by delta, 4 deleted by the swap);
  - 3 rewritten for v2;
  - 2 edited (this repository's test tooling);
  - 2 added.

  After the cutover, specs cover the kit's boundary, installation and
  runtime, self-governance and this repository's test tooling. Workflows
  live in `framework.md`, and command behaviour in v2's code and checks.
- **Swap script** `scripts/cutover-swap.mjs`. It is deterministic and
  refuses unless its inputs match a recorded rehearsal. Two single commands
  run it and the steps after it, so no v1 session needs a turn after the
  swap: `scripts/cutover-complete.mjs` (swap, integration check, `v1-final`
  tag, integration) and `scripts/cutover-finish.mjs` (the main checkout's
  fast-forward and checks). It is rehearsed on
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
  - `project-runtime-selection`, `private-release-acquisition` and
    `release-readiness` (Plan Review round 1, finding 3, owner "Approve"):
    they describe v1's runtime preparation, updater bundle and release.
    Release specs are written again with item V.
  - `default-branch-integration`, `project-integration-check`,
    `line-ending-tolerance`, `evidence-driven-exploration` and
    `live-behaviour-checks` (task 6.4 escalation, owner "Approve"): the
    first three describe v1's commands, which v2 replaces with its own;
    the last two restate workflow rules that `framework.md` now holds.
- Retired by the swap: `governed-work`, `change-initiation`, `plan-review`
  and `experiment-readiness`. Each holds text outside any requirement
  block, which OpenSpec 1.14.1 refuses to drop on archive (Plan Review
  round 1; the task 6.4 escalation for the fourth). No delta is written for
  them; the swap script deletes their folders (design D2, D6).

- Edited (design D6): `test-suite-contract` (the contract moves to this
  repository's `docs/testing.md`; large-test disposal is removed; the only
  kit check is the completion step's review of added tests against the
  declared sizes) and `repository-test-limits` (CI also runs the kit's
  checks). Task 6.4 reads every requirement of both against v2 and the
  kept tooling and stops for Change Update on any mismatch.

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
| [`persist-isolated-review-results`](../../../../improvements/archive/2026-11-30-persist-isolated-review-results/disposition.md) | Closed (owner, 2026-11-30): the v1 review helper it describes (`.openspec-kit/lib/session-handoff/review.mjs`) retires with v1 |
| [`guard-bulk-rewrite-commands`](../../../../improvements/archive/2026-11-30-guard-bulk-rewrite-commands/disposition.md) | Adopted: a v2 idea at its intent; the first real v2 change after cutover |
| [`domain-packs`](../../../../improvements/archive/2026-11-30-domain-packs/disposition.md) | Adopted: a v2 idea at its intent |
| [`optimize-harness-context-compaction`](../../../../improvements/archive/2026-11-30-optimize-harness-context-compaction/disposition.md) | Adopted: a v2 idea at its intent |
| [`live-check-design-lessons`](../../../../improvements/archive/2026-11-30-live-check-design-lessons/disposition.md) | Adopted into the action-framework idea, item L |
| [`add-bounded-cheap-classifier`](../../../../improvements/archive/2026-11-30-add-bounded-cheap-classifier/disposition.md) | Cut by the owner |
| [`area-based-test-selection`](../../../../improvements/archive/2026-11-30-area-based-test-selection/disposition.md) | Cut by the owner |
| [`cross-platform-line-endings`](../../../../improvements/archive/2026-11-30-cross-platform-line-endings/disposition.md) | Cut by the owner |
| [`title-close-and-resume-job-workers`](../../../../improvements/archive/2026-11-30-title-close-and-resume-job-workers/disposition.md) | Cut by the owner |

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
archive (`openspec-archive-rehearsal.mjs --target-ref main`) completes
with the 20 specs retired by delta deleted, the 3 rewritten and 2 edited
ones updated, and no warning other than the 20 retirement warnings that
the owner waived. Rerun at every Plan Review round and in
task 8.1.

### Automated Evidence 2: the early proofs hold

Group 1 passes in throwaway copies: the time taken by v2's checks; a real
Pi load of the resolving extension file; the practice archive; and v1's
`integration-check`, `integrate-paths` and local-only `integrate` run from
a primary checkout against a swapped tip in a linked worktree, by one
command. Any failure stops for Change
Update.

### Automated Evidence 3: the fixes and self-hosting work

The new checks in v2's check groups pass (tasks 2.1 to 3.4): the planner
count across two projects, the stale line gone, the wrapper resolution in
both cases and for a v1 primary, the dirty-checkout warning, the entry-file
check (equal, edited, skipped against a v1 default branch, and accepted on
a completion commit that regenerated the files), each installer refusal,
the two manifest checks, the v2-source test
build, and the rendered progress rule. `check-all.mjs` passes.

### Automated Evidence 4: the swap is deterministic

`tests/cutover-swap.test.mjs` passes: refusal on a changed input hash,
refusal on a leftover `.openspec-kit/`, hashes keyed relative to
`--staged`, the printed path list and the trailer. Task 8.1 records `swap/expect.json` and
the output tree hash.

### Automated Evidence 5: the swapped tree works and the revert restores v1

In the throwaway layout of design D14 (tasks 8.1 to 8.4), all of these
pass: `cutover-complete.mjs` with `--local-only`, including the tag;
`check-all.mjs` and `scripts/pre-integration-check.mjs` within 600 s;
`cutover-finish.mjs`; `./osgk agents-block check`; a fresh Pi load; and
the way back procedure's revert, runtime preparation and v1's fast tier.

### Automated Evidence 6: nothing is unaccounted for

`swap/test-sort.md` covers every tracked file under `tests/` and `scripts/`
exactly once (task 5.1). Every requirement of the 2 edited specs matches
v2 and the kept tooling after the swap (task 6.4). Every sweep candidate has one
recorded outcome (task 7.4). Links in the change folder, `swap/files/` and
the archived roadmaps resolve.

### Human Acceptance 1: the converted strategy

The owner reads the strategy drafts, Fable's review and the sweep
candidates, and approves the drafts (task 7.5), in their own words. Timing:
before the roadmaps are archived and before Change Review.

### Human Acceptance 2: the swap and the cutover

The owner says yes to running the completion command (D1), which swaps,
integrates and pushes the `v1-final` tag, after seeing the hash comparison
with the rehearsal, and separately says yes to the
cutover step in the main checkout (D3). After the cutover, the owner
confirms the two commands' recorded results in the action-framework
idea's research report. Timing: at completion, right after integration,
and at v2's first act.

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
  - `scripts/` (new swap, completion and finish scripts; release bundler;
    integration check);
  - `tests/` and `.github/workflows/tests.yml`.
- **Removed at the swap:** v1's payload, about 52 test files and 3 scripts.
- **Content:** root `README.md`, `AGENTS.md`, `docs/`, 20 spec capabilities,
  four roadmaps archived, nine packets dispositioned.
- **Way back:** the procedure in design D7 (later merges, the revert,
  restoring v1's runtime and the host file). Rehearsed in task 8.4.
- **Outside the repository:**
  - the main checkout is fast-forwarded on the owner's yes;
  - the owner's `~/.pi/agent/AGENTS.md` is left to the owner;
  - the `ideas` branch is written after cutover on the owner's yes.
