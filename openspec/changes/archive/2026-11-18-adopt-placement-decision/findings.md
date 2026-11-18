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

## Change Review round 2 (2026-11-18)

- **Reviewed checkpoint:** `change/adopt-placement-decision@3fa8a72ff`
  (`execute:`, tasks 11.1 to 11.9).
- **Baseline:** `227523bc8`, the corrected plan, which succeeds the
  round 1 target `b8360088f`.
- **Provenance:** the automatic return from Change Execute (session
  `af79b2d5`) to this planner session. This is the one correction cycle
  that round 1 routed.
- **Coverage:** bounded: the passages changed by 11.1 to 11.9 and the
  proof that depends on them. **Rigor:** Deep.
- **Stage 1 mode:** context-integrated, in this presiding session. A
  bounded round makes no helper call.

### Preflight

- Placement matched: branch `change/adopt-placement-decision`, HEAD
  `3fa8a72ff`, a clean worktree, merge base `origin/main@0d9942017`.
- 26 of 26 tasks are done. `openspec validate --strict` is valid.
- Changed paths since `227523bc8`: `openspec-kit2/` (F, S, IR,
  harness-adapters and seven example files), plus `evidence.md` and
  `tasks.md`. Nothing outside K and this change folder changed.

### Stage 1: each round 1 item against the delivered text

| Item | Delivered text at `3fa8a72ff` | Result |
|---|---|---|
| RF1 | F:236 and F:3755 no longer cite "Governed commits" as the way drafts are found. They say that `git status` and `git.changes` do not show the ignored paths, and that the next action reads them itself by A1d's method. F:1513 says the same. `follow-up`'s Kit source (F:3761) widens A1d's open point to idea drafts. | Resolved |
| RF2 | `/ideas/` and `/follow-ups/` are anchored at F:236, F:3857, F:3860 and IR:161. `grep -i gitignore` over F and IR shows no unanchored form. | Resolved |
| RF3 | `branch-cleanup` says "Except for a withdrawn change (below)", names that change's guards, and says the integration guards do not apply. Its Effects make the local delete forced only after the archive branch is verified at the same tip, and delete the remote copy only at the observed tip. "Under every other guard" is gone. | Resolved |
| RF4 | The origin entry, the idea ledger's review and disposition, and `idea-run.md` name `a6c91d2`. The `9b3e5f1` hits left are the commit itself (`timeline.md` item 7) and later reads (`change-ledger/review.md` 27 and 30, and its `-run.md` copy at 97 and 100). Each entry still matches its copy. `check-server`: `0 problems`. | Resolved |
| RF5 | `active-changes`, the `session` overview, "Orphaned follow-ups" and `follow-up list --orphaned` state the same withdrawn-change window. `active-changes` states it as a limit. | Resolved |
| RF6 | `write-meaning`, `target-creation-check` and "Before creating a target" agree. The check runs only on a first run, treats the change's own branch as reuse, and does not run on re-entry. `write-meaning`'s `Ref:` adds the helper. | Resolved |
| RF7 | `write-meaning`, the `meaning written` route's disposition write, IR §3.2 and S §7 say where each draft is written and that the route's command reads it there. | Resolved |
| RF8 | `session start` steps 3 and 4 work by `session-label`'s rules, through its adapter. "Where it is kept" names both writers. The harness-adapters intro names both commands. | Resolved |

The executor's notes were each checked:

- The harness-adapters intro sentences are on lines 3 and 5, not 1 and 5
  as D8 says. That is a line-number slip in the plan, and both sentences
  are the right ones.
- The change ledger review lines at 30 and 100 stay at `9b3e5f1`. They
  are later reads, so the IR §3.2 ordering holds.
- S §7's draft sentence went into its existing `change.propose` bullet,
  which is within task 11.7.
- Automated Evidence 1 first failed on two wording defects that this
  delivery introduced. Both were fixed before the commit, and the record
  is in `evidence.md` §11.9.

No new defect was found. The `write-meaning` disposition text says
"even when `osgk follow-up done` runs from the change's worktree", which
is slightly loose for a disposition. It is not material: the
sentence it repeats in `write-meaning` is exact.

### Stage 2

There is no item to disposition. The review is **stable**, at the first
correction cycle of the round count. The round 1 items are closed by this
delivery.

### Automated Evidence, verified independently at `3fa8a72ff`

| Label | Command (from K unless noted) | Observed | Result |
|---|---|---|---|
| AE1 | `node bin/check-framework.mjs`; `node bin/check-server.mjs` | 41 `ok`, no other line; `0 problems` | Met |
| AE2 | The proposal's ten `grep -rn -i -E` patterns over F, `schema/`, principles, IR, rule-mechanics and `templates/`; `grep -rn "openspec list" templates/examples` | One hit, IR:343, the §3.7 bullet that marks "Planning on the default branch, forking at execution (2026-10-25)" as superseded (allowed); no `openspec list` hit | Met |
| AE3 | The proposal's one-line `grep -rn -E` over K, excluding `docs/framework-history.md` | No hit | Met |
| AE4 | `git diff` of K against `0d9942017`, read against D8 and its round 1 block | Every D8 passage and every round 1 correction passage is changed, and the extra passages are listed in `evidence.md`. No path outside K and this change folder. | Met |
| AE5 | `grep -c` in F for the Q2, Q7 and Q9 sentences (the ones whose passage this round changed) | Each found once; Q3 and Q8 untouched since round 1 | Met |
| AE6 | `openspec validate adopt-placement-decision --strict` (repository root) | Valid | Met |

### The confirmed outcome

The delivered text puts each change on its own branch and worktree from
the moment the owner approves its meaning, at `change.propose`. It keeps
ideas and follow-ups on `ideas`, committed without a checkout, and keeps
their drafts off the default branch. It reads active changes from
`change/*` branches through one helper. It keeps a withdrawn change's tip
on `archive/change/<name>`, and records Q2 to Q9 as answered. So planning
makes no commit on `main` and writes nothing into the shared primary
checkout, which is the owner's criterion. The delivery adds no work for
the owner: the only new owner action is releasing a withdrawn change to
cleanup, and the routing layer owns that release already.

### Human Acceptance

- **Human Acceptance 1:** passed. This is the one authoritative entry.
  - **What the owner was shown (2026-11-18):** the summary of the seven
    parts, the principle 15 text, the D6 table with each adopted sentence,
    and the archive branch `archive/change/<name>` with its departure from
    the roadmap's "outside the branch list" wording.
  - **The owner's questions, answered with no change requested:**
    - Archived changes are merged to `main`. A withdrawn change is never
      merged, and only it keeps an `archive/` branch.
    - Each withdrawn change has its own branch. Withdrawn ideas stay on
      `ideas`.
    - The planner session does not move at meaning approval. It writes
      into the worktree, and Paseo grouping is by the target's workspace.
      Layout line L4 is an unproven gap with a stated fallback.
    - The branch count stays small. An unmerged deleted branch's commits
      are not kept.
  - **The owner's answer:** "Ok approve and complete". This also approves
    starting Change Complete.
  - **Limitation:** the owner judged the summary, not every changed line.
- **Live agent check:** not applicable. K governs no installed agent.

### Checkpoint action

- **Entry route:** the automatic Change Review return.
- **Source mutation owner:** Change Execute, at `execute:` `3fa8a72ff`.
  It was reviewed in substance here, so it is preserved.
- **Selected action:** one terminal record successor, holding only this
  section.
- **Prefix:** `execute:`. Automatic review makes no `review:` commit.
