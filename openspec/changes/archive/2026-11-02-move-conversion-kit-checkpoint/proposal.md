# Move the conversion kit checkpoint

## Why

The action-framework conversion maps kit text into action ledgers. Every ledger
locator refers to one kit commit, the checkpoint, which is still `fdc4dc43`
(set 2026-10-25). Since then 15 changes have been archived on `main`, and the
frame sources moved the most (`governed-work` and `governed-review` specs,
`harness-workspaces` and `operations-and-handoffs` standards, the helpers and
model roles). The checker now reports 14 frame problems and 1 change problem
for statements that are not in the ledgers. Roadmap items A2 and A4a adopt
drafts whose sources have moved, and A6 must match today's launch and handoff
behaviour. A0 moves the checkpoint first so that later items work from current
text.

## What Changes

- Re-point the planning, frame and change ledgers in
  `roadmaps/action-framework-conversion/workspace/conversion/` from `fdc4dc43`
  to the base `T = 64424a6f`.
- Give every changed hunk since `fdc4dc43` in each ledger's `sources.txt`
  files a row and a disposition:
  - unchanged locators carry forward;
  - changed or new statements get new rows, and the rows they replace are
    marked superseded;
  - removed statements are marked "removed from kit".
- Add a drift register, `workspace/conversion/drift/register.md`. It gives
  each of the 15 changes archived since `fdc4dc43` exactly one disposition:
  - absorbed into a ledger;
  - held for A1a, A1b or A1c;
  - held for A6;
  - runtime roadmap;
  - no agent-behaviour content, with the reason.
- Add a "Checkpoint move" method section to `workspace/docs/mapping-brief.md`.
- Make the `STATUS.md` checkpoint line name `T`.
- Give affected drafts named held items only; no draft is rewritten.
- Add a change-scoped `model-roles.yaml` for the worker role.

## Origin

- **Roadmap:** `roadmaps/action-framework-conversion/roadmap.md`, item A0
  ("Move the kit checkpoint to current `main`"), at `main@64424a6f`. The
  roadmap's start row reads "A5, then A0"; A5 is merged. Before this change
  the item's status was Proposed. The roadmap is not edited here.
- **Owner confirmation:** 2026-11-02, "Approve" (option 1), in the planner
  session `01a19a49-d7f8-7738-b541-f015b53b347f`. Launch approval: "Start it.
  Make sure correct models are set in the change scoped model selection. /
  Approve". The confirmation covers the protected meaning below, the model
  file, and Change Execute once Plan Review returns the plan stable.
- **Packet scan:** `improvements/features/` holds four packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `domain-packs`, `optimize-harness-context-compaction`). All four are
  unrelated: they match only generic words and do not concern ledger
  checkpoints. None is used, and none changes.
- **Precedent:** the earlier move from `791b4317` to `fdc4dc43`, recorded in
  `workspace/STATUS.md` under "Checkpoint move 791b4317 → fdc4dc43".

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`. The workspace is non-normative, so the change
preserves every accepted behaviour contract.

## Boundaries and non-goals

- Write only under `roadmaps/action-framework-conversion/workspace/` and this
  change folder.
- No kit normative text, no `openspec-kit2/framework.md`, no edits to the
  roadmap (`roadmap.md`, `review.md`, `conversion-process.md`).
- No new design. A conflict that needs an owner decision goes to A3.
- The review, execute and complete workflows have no ledgers. Their changes
  are only registered, for A1a to A1c's pass 0.
- Drafts are not rewritten; they only gain named held items.

## Impact

Working files of the conversion roadmap only. No behaviour change is
expected, because no installed agent reads the workspace.
