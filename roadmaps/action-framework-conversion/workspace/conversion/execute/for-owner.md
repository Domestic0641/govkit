# For the owner: execute

Pass 5b, written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-09 in S3 of change `draft-execute-workflow`. It builds on two sources:
- the distiller's sheet from passes 2b–4b (Claude Fable 5.1 high, S2), whose content it replaces;
- the audit, `audit.md`, with findings AF-1 to AF-11.

Read it with:
- `drafts/execute.md`: `change.execute`, `execute.worker` and the new rule `evidence.live-behaviour-check`;
- `drafts/execute.mapping.md`;
- the drafted templates and examples under `drafts/templates/`.

Decide from this sheet; the ledger is evidence. Each question below has a recommendation. The drafts already follow the recommendations for Q1 and Q2, so a yes to either changes nothing. Q3 and Q4 come from the audit, and the drafts do not follow them yet; remediation AF-5 and AF-6 would apply them.

**Remediation needed first:** yes. The audit has 6 material findings, so a remediation sitting runs before your answers are applied. AF-1 and AF-2 restore your wording, which the drafts changed while claiming to keep it word for word.

## Conflicts

None. Three apparent conflicts are already decided by you and are classified, not raised:

- **The executor and the plan** (R69, R92b, R92c, R111b, R139a; `superseded:M6`). The kit lets Execute adjust a design sentence or a task under the existing approval. You decided that the executor never changes the plan (principle 10, M6). The executor records the difference, and `change.write` makes any correction once `review.dispose` routes it.
- **Where a stopped batch goes** (R288). The live-check standard returns an exhausted batch "to the owner". Under AU17, `change.execute` goes only to `review.dispose`, and you see the batch at that action's stop.
- **Correcting task status** (R127). Ticked tasks are frozen (AU5). An unticked task that the evidence shows done is verified and then ticked. A ticked task whose evidence falls short is finished and proved under its own number; the tick is never removed.

## Material drops and rows you might want back

- **The order for a repository-wide cleanup** (R165; AF-3). The rule is to make the shared rule and its thin lifecycle invocations usable first, then reconcile each family. The distillation says K already states this; K does not. Remediation brings it back as a held item on the tasks entry.
- **The live-check model** (R295; AF-4). The rule names "the live-check role of `model-roles`", but K's `model-roles` declares no such role. The kit's duty to "record the alias used and that its underlying build is unknown" was also dropped. Remediation restores the sentence and holds the role for A4b.
- **Every nested checkbox counted** (R11a, R78; AF-7, minor). The kit says this explicitly. K's `plan.progress` relies on the CLI's own criteria. Remediation adds the phrase or records that the CLI carries it.

## Departures (D-list)

All of these are drafted. D10 is the audit's addition.

- **D1.** The card's delegate route becomes a delegate step, `delegate-tasks`, with an act step, `do-here`, for work kept in the same context.
- **D2.** `verify-units` writes the Verification section of each evidence entry (your A3 answer 6).
- **D3.** No re-entry step. With a revised plan, `are-the-tasks-done` reads what stays and what is reverted (A3 below).
- **D4.** The archived correction is a condition on scope, not a step. It is pending A1c (A2 below).
- **D5.** `execute.worker` gains the act step `do-task`.
- **D6.** The task progress lines are step text (Q1).
- **D7.** A new rule, `evidence.live-behaviour-check` (A1 below).
- **D8.** The drafts repeat the blocked route explicitly. This is a tooling workaround, dropped at A4b.
- **D9.** The review entry is written only when a unit leaves a line open (Q2).
- **D10 (unlisted; AF-9).** `verify-units` moves from step 2 to step 6. The schema places a self-check after the step it checks, so the move is correct; it only needs listing.

## Assumptions (A-list)

- **A1.** The live-check method is one rule, linked from `change.write`, `execute.worker` and `verify-units`; it is not a paragraph in `evidence.least-elaborate-method`.
- **A2.** For an archived change, the existing steps carry a condition (the plan frozen, the recorded check failure as the one unit of work, implementation files only). If A1c retires archived-change recovery, those sentences go.
- **A3.** There is no `re-entry` step: every entry runs the whole procedure. Dropping the card's "Open for the execute workflow's pass 0" sentence rests on this assumption, and AF-1 keeps that sentence in your Note until you confirm.

## Questions for the owner

1. **Should the task progress lines stay as step text?** These are the start line on `do-task`, the completion line on `verify-units`, and the pause and control-return lines on the blocked route and at `review.dispose`'s stop. You restored them on 2026-10-28.
   - **Recommendation:** keep them as step text. The drafts already do this.
2. **May `verify-units` leave an open line?** Under the drafts, a defect in a delivered unit that bounded recovery could not clear gets a conditional review entry. A pass or a corrected result goes in the Verification section, and a plan defect takes the blocked route.
   - **Recommendation:** keep the conditional entry (D9). The drafts already do this. Without it, such a defect would have to take the blocked route, which AU17 reserves for plan problems.
3. **When a worker session stops without returning** (a rate limit or a crash, as S2 and S3 of A1a did; AF-5), what should `change.execute` do?
   - **Recommendation:** treat it as a `delegate-tasks` blocked cause. When the cause is known and temporary, such as a stated reset time, delegate the unit again once, to a fresh worker after the reset; step 1 verifies what the stopped worker left. Take the blocked route only if that also fails.
   - Under this recommendation you no longer need to type "Continue" into a worker. The alternative is to block at once and let you decide at `review.dispose`.
4. **When a plan is revised mid-run** (the constructed case below; AF-6), what happens to a stopped worker's uncommitted edits and drafted evidence for a task that the revision changed or removed?
   - **Recommendation:** discard the uncommitted edits, keep the drafted entry marked superseded, and verify drafted work only against an unchanged task. `execution-stop` names the stopped units on the disposition line.

**Constructed case (not observed):** two workers are stopped mid-task by a `correct plan` route. Ticked tasks stay frozen, and `change.write` adds the unwind tasks. The drafts do not say what becomes of the stopped task's uncommitted work once its text changes (Q4).

## Tooling

- **T1.** `information:<record>.<entry>` does not parse as a ledger destination, so the entry is named in the Note instead. This was carried forward from S1.
- **T2.** The checker reads preamble topics only from `framework.md`, so the drafts repeat the blocked route (D8). Invariant 10 does not run for `change.execute`, because no `Kind: action` command item exists for it yet.
- **T3.** Warnings rose with this change: review from 0 to 9, change from 25 to 32. The cause is execute rows cited into review and `change.write` steps, not errors. `progress.md` understated this (AF-11).

## Counts

**Ledger:** 662 rows (658 plus R436–R439), 0 `review:`.

**Checker** (identical at the start and end of S3; `--strict` matches the normal run):

| Ledger | Problems | Warnings |
|---|---|---|
| execute | 0 | 0 |
| planning | 7 | 3 |
| frame | 11 | 42 |
| change | 0 | 32 |
| review | 0 | 9 |

**Audit:**

| Measure | Count |
|---|---|
| Sample | 44 rows, seed 20261109 |
| Misses | 1: R165, condition lost (material) |
| Drafted elements checked | 39 |
| Elements without support | 0 |
| Conditions lost | 3: R165 and R295 material; R11a/R78 minor |
| Replay differences with no departure | 2 |
| Findings | 11 (6 material, 5 minor), 2 needing you (Q3, Q4) |

**Compared with the earlier audits:** planning had 1 miss in 75; review had 2 in 74, one of them material. As in review, every material loss sits in an "adds nothing" catalogue group.

## Owner answers
