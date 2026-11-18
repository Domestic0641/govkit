# Findings: adopt-placement-decision

Change Review records material items here, with their assessments and routes.
Proof stays in `evidence.md`, and Plan Review's dispositions of plan-level
items stay in `plan-review.md`.

## Change Review round 1 (2026-11-18)

- **Reviewed checkpoint:** `change/adopt-placement-decision@b8360088f`
  (`execute:`, tasks 1.1 to 10.1).
- **Baseline:** `f57ffed99`, the stable reviewed plan.
- **Provenance:** the automatic return from Change Execute (session
  `9f0807d1`) to this change's planner session, under the owner's
  execution authority (`confirmed-meaning.md`; `plan-review.md` round 2,
  "Result").
- **Coverage:** new (the first delivery). **Rigor:** Deep, as in Plan Review.
- **Stage 1 mode:** isolated, through
  `session-handoff.mjs start --kind change --coverage new --round 1 --baseline f57ffed99`.
  The reviewer session was `892f590c-e463-4dcc-b4d8-ebe71a17058b`
  (pi-reviewer, claude-bridge/claude-opus-5-5, high). The result was
  `completed`, the post-check passed, and validation found no problems.
- **Human feedback:** none supplied, so there are no Feedback Items.

### Preflight

- Placement matched: branch `change/adopt-placement-decision`, HEAD
  `b8360088f`, a clean worktree, merge base `origin/main@0d9942017`.
- `openspec status`: planning complete; 17 of 17 tasks done.
  `openspec validate --strict`: valid.
- Delivered paths: `openspec-kit2/` and this change folder only (16 files).

### Stage 1 summary

Every D8 passage and every extra passage that `evidence.md` names is
present in the delivered text. The scope matches the confirmed meaning. The
reviewer reported eight defects: new inconsistencies, and consequences the
plan did not foresee. The presiding session checked each claim against the
text at `b8360088f`. The checks and their results are below.

### Items and assessment

Each item's source is the Stage 1 reviewer, and its target is `b8360088f`.

| Item | Claim, as checked | Assessment | Where the defect comes from |
|---|---|---|---|
| RF1 | The `follow-ups` rule (F:236) and `follow-up` › "Committing" (F:3755) say an uncommitted draft is reported by the next action through "Governed commits" (F:1513). That rule reads fact `git.changes`, which comes from `git status --porcelain=v1 --untracked-files=all` (F:3576, F:3772). Git does not list ignored paths there, and D3 now ignores `ideas/` and `follow-ups/`. Confirmed. | Valid, high. Idea drafts were visible before this change, so this is a regression it introduced. How follow-up files are made visible stays A1d's (`follow-up` Kit source, F:3761). | Plan: D3 did not foresee it. |
| RF2 | `ideas/` and `follow-ups/` without a leading slash match at every depth. K itself has `templates/follow-ups/` (F:3429 cites its template). Confirmed. | Valid, high. | Plan: D3 gives the lines unanchored. |
| RF3 | `branch-cleanup` (F:3683) still opens with the integration guards, and its Effects (F:3686) delete "the merged local branch without force". D5's exception says "under every other guard". A withdrawn branch is unmerged and has no completion tip. Confirmed. | Valid, high. | Plan: D5's own wording. |
| RF4 | IR §3.2 item 3 now says the change's commit is made first and the `ideas` commit names it. Yet the examples have the origin entry in `2f7d8c4` naming the idea "at `9b3e5f1`", the `ideas` commit of the same transition. The idea ledger's review entry, which is itself in `9b3e5f1`, gives its source "at 9b3e5f1", which names its own commit. Confirmed in `timeline.md:26`, `change-ledger/origin.md:13,20`, `change-ledger-run.md:18,25`, `idea-ledger/review.md:14`, `idea-ledger-run.md:211,262`, `idea-ledger/disposition.md:22` and `idea-run.md:147`. | Valid, high. Already there at the base; the delivery made the rule explicit and edited neighbouring lines. | Plan: D8's example list. |
| RF5 | `active-changes` (F:3649) lists every `change/<name>` branch the default does not contain. A withdrawn change keeps that branch until the owner releases it to `branch-cleanup`. The `session` overview (F:4172) says a change counts "until it is archived or withdrawn". Confirmed. | Valid, medium. How a change is withdrawn stays the routing layer's. | Plan: D2 and D5 leave the window unstated. |
| RF6 | `target-creation-check` (F:4270) runs in `change.propose`'s write step before the branch is created. An exact collision stops creation (F:1248). `write-meaning` (F:540) reuses the change's own branch on re-entry and after an interrupted first run, and does not say how the check treats that branch. Confirmed. | Valid, medium. | Plan: D1 and D8 item 6. |
| RF7 | D3's sentence "Drafts are written wherever the action runs (the primary checkout for an idea, the change's worktree for a change's follow-ups)" is not in F, S or IR. `change.propose` writes `ideas` drafts both before and after the worktree exists (`review-solution`; `osgk follow-up done` in `write-meaning`, after "every command … runs inside its worktree"). Confirmed. | Valid, medium. | Delivery omitted D3's sentence; the split within `change.propose` is a plan gap. |
| RF8 | `session-label` "Where it is kept" (F:4222) says "read and written only through this command", and `session start` step 3 (F:4100) stores the label "through `session-label`". `session-label` acts on the calling session only. The intro of `docs/harness-adapters.md` (line 5) still speaks only of command `session`. Confirmed. | Valid, medium, low impact. | Plan: D7's wording "through `session-label`", and its "nothing else in that file changes". |

### Route

Every item needs a change to `design.md` (D1, D2, D3, D5, D7 or D8),
and RF7 also needs delivery text that D3 already decided. None of the
remedies changes the confirmed meaning: items 1 to 7, the Q2 to Q9
answers and the boundaries stay as they are. So the batch is a possible
plan change. Under `osgk-change-review` "Stage 2 and corrections", it is
recorded here and continued in Plan Review Stage 2 in this planner session.
The route after that is Change Update, then Plan Review, then Change
Execute, then this Change Review (round 2). Execution authority already
covers it (`confirmed-meaning.md`).

Automated Evidence and Human Acceptance are not assessed in this round.
Acceptance stays closed until a later round is stable.

### Checkpoint action

- **Entry route:** Change Review Stage 2, then Plan Review Stage 2 and
  Change Update, in the same context.
- **Source mutation owner:** Change Execute, at `execute:` `b8360088f`.
  It was reviewed in substance here, so it is preserved.
- **Selected action:** one linked correction successor with prefix
  `update:`. It holds this record, the `plan-review.md` section and the
  corrected plan.
- **Why a commit is needed:** the Change Execute session that delivers the
  correction is a different session, and it needs an exact SHA.
