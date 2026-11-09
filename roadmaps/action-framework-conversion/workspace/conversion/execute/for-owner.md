# For the owner: execute

Pass 5b, written by the converter (Claude Opus 5.5, high, fresh) on 2026-11-09 in S3 of change `draft-execute-workflow`. It builds on two sources:
- the distiller's sheet from passes 2b–4b (Claude Fable 5.1 high, S2), whose content it replaces;
- the audit, `audit.md`, with findings AF-1 to AF-11.

Brought up to date by R2 (Claude Fable 5.1 medium, work session, 2026-11-09) after your answers to Q1–Q4 (under **Owner answers**): every position below reads as the drafts stand after those answers.

Read it with:
- `drafts/execute.md`: `change.execute`, `execute.worker` and the new rule `evidence.live-behaviour-check`;
- `drafts/execute.mapping.md`;
- the drafted templates and examples under `drafts/templates/`.

The ledger is evidence. Each question below has a recommendation and, since R2, an **Applied** line. You accepted the recommendations for Q1, Q2 and Q4 and answered Q3 by approving the orchestrator's record as written; the drafts now carry all four answers (Q1 and Q2 already did). You confirmed A3 on 2026-11-09 in Change Review round 1. Nothing on this sheet waits for a decision; what remains is your read of the drafts (Human Acceptance 1, after Change Review).

**Remediation needed first:** done. R1 (Claude Fable 5.1 high, work session, 2026-11-09) applied AF-1 to AF-4 and AF-7 to AF-11 from the audit's list (nine commits, `02adc30d` to `ffb212c4`). AF-1, AF-2 and AF-9 restored your wording exactly. R2 (Claude Fable 5.1 medium, work session, the same day) applied AF-5 and AF-6 from your answers to Q3 and Q4 (four commits, `0caad728` to `bdf4db00`; each finding's line is under the audit's remediation list). Nothing needs to run before your read of the drafts.

## Conflicts

None. Three apparent conflicts are already decided by you and are classified, not raised:

- **The executor and the plan** (R69, R92b, R92c, R111b, R139a; `superseded:M6`). The kit lets Execute adjust a design sentence or a task under the existing approval. You decided that the executor never changes the plan (principle 10, M6). The executor records the difference, and `change.write` makes any correction once `review.dispose` routes it.
- **Where a stopped batch goes** (R288). The live-check standard returns an exhausted batch "to the owner". Under AU17, `change.execute` goes only to `review.dispose`, and you see the batch at that action's stop.
- **Correcting task status** (R127). Ticked tasks are frozen (AU5). An unticked task that the evidence shows done is verified and then ticked. A ticked task whose evidence falls short is finished and proved under its own number; the tick is never removed.

## Material drops and rows you might want back

- **The order for a repository-wide cleanup** (R165; AF-3). The rule is to make the shared rule and its thin lifecycle invocations usable first, then reconcile each family. The distillation said K already states this; K does not. R1 brought it back as held item H-I4 on the `change` item's tasks entry (its "Task order" paragraph), with each family's reconciliation as a task whose proof records the before-and-after result.
- **The live-check model** (R295; AF-4). The rule named "the live-check role of `model-roles`", but K's `model-roles` declares no such role. The kit's duty to "record the alias used and that its underlying build is unknown" was also dropped. R1 restored the sentence in the rule, put the alias on the evidence template's live-check line and the worker's entry fields, and holds the role's declaration for A4b as H-K12.
- **Every nested checkbox counted** (R11a, R78; AF-7, minor). The kit says this explicitly. K's `plan.progress` relies on the CLI's own criteria. R1 added it as held item H-F1 on `plan.progress`.

## Departures (D-list)

All of these are drafted. D10 is the audit's addition; D11 and D12 are your answers of 2026-11-09, applied by R2.

- **D1.** The card's delegate route becomes a delegate step, `delegate-tasks`, with an act step, `do-here`, for work kept in the same context.
- **D2.** `verify-units` writes the Verification section of each evidence entry (your A3 answer 6).
- **D3.** No re-entry step. With a revised plan, `are-the-tasks-done` reads what stays and what is reverted (A3 below), and since D12 reads each stopped unit's drafted entry as kept and superseded where its task changed or went.
- **D4.** The archived correction is a condition on scope, not a step. It is pending A1c (A2 below).
- **D5.** `execute.worker` gains the act step `do-task`.
- **D6.** The task progress lines are step text (Q1, accepted).
- **D7.** A new rule, `evidence.live-behaviour-check` (A1 below).
- **D8.** The drafts repeat the blocked route explicitly. This is a tooling workaround, dropped at A4b.
- **D9.** The review entry is written only when a unit leaves a line open (Q2, accepted).
- **D10 (AF-9; listed by R1).** `verify-units` moves from step 2 to step 6. The schema places a self-check after the step it checks, so the move is correct. R1 also restored the card's "A self-check: …" sentence exactly, which S2 had extended with a clause.
- **D11 (your Q3 answer; applied by R2).** A stopped worker session: the dispatching session inspects its record and worktree before acting on the result, a normal return included; a worker that stops without returning is a blocked return; after a temporary cause the task goes to a fresh worker once, and the blocked route only if that also fails. Your record is in `delegate-tasks` word for word and, as the general rule for every session an action or step starts (delegated workers, isolated reviewers and route-started sessions), held for `recovery.bounded` (H-R4, for A4b; your direction in Change Review count 2 round 1, OF1).
- **D12 (your Q4 answer; applied by R2, corrected in Change Review round 1, CR1).** A unit stopped by a plan revision: only its own uncommitted edits are discarded by `execution-stop` (held for A1a's command as H-K13, for A4b); the delivered work, the ticks and the evidence entries stay as they stand and the transition commit records them. The stopped unit's drafted evidence entry is kept with the outcome it had, its Result saying the plan revision superseded it where the revision changed or removed its task, and is never verified, since its edits are gone; drafted work that survived the stop (a unit that returned before it) is verified only against an unchanged task. No new outcome value.

## Assumptions (A-list)

- **A1.** The live-check method is one rule, linked from `change.write`, `execute.worker` and `verify-units`; it is not a paragraph in `evidence.least-elaborate-method`.
- **A2.** For an archived change, the existing steps carry a condition (the plan frozen, the recorded check failure as the one unit of work, implementation files only). If A1c retires archived-change recovery, those sentences go.
- **A3.** There is no `re-entry` step: every entry runs the whole procedure. Dropping the card's "Open for the execute workflow's pass 0" sentence rests on this assumption; R1 (AF-1) restored that sentence in your Note until you confirmed, and the drafting note says D3 replaces the step. **Confirmed** by you on 2026-11-09 in Change Review round 1 (change folder `findings.md`, Owner decision): the sentence is removed from the drafted Note; the K card keeps it until A4b adopts the draft.

## Questions for the owner

1. **Should the task progress lines stay as step text?** These are the start line on `do-task`, the completion line on `verify-units`, and the pause and control-return lines on the blocked route and at `review.dispose`'s stop. You restored them on 2026-10-28.
   - **Recommendation:** keep them as step text. The drafts already do this.
   - **Applied:** no change needed (the drafts already carry the recommendation; the decision is recorded on the 17 task-progress rows' Notes in `ledger.md`, in the mapping's Q1 and D6 and in the distillation's D6; `0caad728`).
2. **May `verify-units` leave an open line?** Under the drafts, a defect in a delivered unit that bounded recovery could not clear gets a conditional review entry. A pass or a corrected result goes in the Verification section, and a plan defect takes the blocked route.
   - **Recommendation:** keep the conditional entry (D9). The drafts already do this. Without it, such a defect would have to take the blocked route, which AU17 reserves for plan problems.
   - **Applied:** no change needed (the drafts already carry the recommendation; the decision is recorded on R439's Note in `ledger.md`, in the mapping's Q2 and D9 and in the distillation's D9; `ba8d5cf7`).
3. **When a worker session stops without returning** (a rate limit or a crash, as S2 and S3 of A1a did; AF-5), what should `change.execute` do?
   - **Recommendation:** treat it as a `delegate-tasks` blocked cause. When the cause is known and temporary, such as a stated reset time, delegate the unit again once, to a fresh worker after the reset; step 1 verifies what the stopped worker left. Take the blocked route only if that also fails.
   - Under this recommendation you no longer need to type "Continue" into a worker. The alternative is to block at once and let you decide at `review.dispose`.
   - **R1 (AF-5, left open for this answer).** R1 agrees with the recommendation, with one reading: the second delegation is not a new step but the ordinary loop, `are-the-tasks-done` verifying what the stopped worker left in the worktree and `next-tasks` handing the unit to a fresh worker once, after the stated reset; `recovery.bounded` already allows the one retry. The decision is yours because it adds a cause to `delegate-tasks`' Blocked if and a sentence of agent wording to the loop. If you answer yes, R2 drafts exactly that; if you prefer to block at once, R2 adds only the Blocked if cause.
   - **Applied:** your record (items 1 to 3) is in `delegate-tasks` word for word, with the fresh delegation as the ordinary loop and a second Blocked if cause (`drafts/execute.md`); the general rule is held item H-R4 for `recovery.bounded` (your direction in Change Review count 2 round 1, OF1; it was first held for `work.delegation`) and departure D11 (`drafts/execute.mapping.md`); G5 and R436 carry it (`distillation.md`, `ledger.md`; `b9f520cb`).
4. **When a plan is revised mid-run** (the constructed case below; AF-6), what happens to a stopped worker's uncommitted edits and drafted evidence for a task that the revision changed or removed?
   - **Recommendation:** discard the uncommitted edits, keep the drafted entry marked superseded, and verify drafted work only against an unchanged task. `execution-stop` names the stopped units on the disposition line.
   - **R1 (AF-6, left open for this answer).** R1 agrees with the recommendation and adds two notes for your decision. First, "superseded" needs no new outcome value: the evidence template's Result already lets a claim's evidence be superseded, so the stopped unit's drafted entry keeps its outcome (partly done or blocked) and its Result says the plan revision superseded it. Second, a judge step changes nothing, so `are-the-tasks-done` cannot itself discard the edits; R1 recommends that `execution-stop`, which already ends the worker sessions and leaves the delivered work as it stands, also leaves the worktree at its last commit, so a stopped unit's uncommitted edits are gone with its session and only its drafted entry (sanitized, committed by the next route) remains. That is a held addition to A1a's command for A4b, and `are-the-tasks-done` only reads what stays and what is reverted, as drafted. If you prefer the edits kept, R2 drafts the discard as the first act of the loop instead.
   - **Applied:** one sentence in `are-the-tasks-done` (the stopped units' own edits discarded, each drafted entry kept, superseded where its task changed or went and never verified, drafted work that survived the stop verified only against an unchanged task; `drafts/execute.md`); the stopped unit's line in the evidence template's Result (`drafts/templates/change-ledger/evidence.md`) and in H-I3; `execution-stop` discarding only the stopped units' own uncommitted edits and keeping the delivered work, the ticks and the evidence entries as held item H-K13, with departure D12 (`drafts/execute.mapping.md`); G2, R64d and R151 carry it (`distillation.md`, `ledger.md`; `bdf4db00`). Corrected in Change Review round 1 (CR1): R2 had drafted `execution-stop` as returning the whole worktree to its last commit, which would also have discarded this run's ticked, uncommitted work; the correction keeps it, as you were told when you answered ("ticked tasks are untouched").

**Constructed case (not observed):** two workers are stopped mid-task by a `correct plan` route. Ticked tasks stay frozen, and `change.write` adds the unwind tasks. Before your Q4 answer the drafts did not say what becomes of the stopped task's uncommitted work once its text changes; they now do (D12).

## Tooling

- **T1.** `information:<record>.<entry>` does not parse as a ledger destination, so the entry is named in the Note instead. This was carried forward from S1.
- **T2.** The checker reads preamble topics only from `framework.md`, so the drafts repeat the blocked route (D8). Invariant 10 does not run for `change.execute`, because no `Kind: action` command item exists for it yet.
- **T3.** Warnings rose with this change: review from 0 to 9, change from 25 to 32. The cause is execute rows cited into review and `change.write` steps, not errors. `progress.md` understated this (AF-11); R1 corrected it.

## Counts

**Ledger:** 662 rows (658 plus R436–R439), 0 `review:`.

**Checker** (identical at the start and end of S3, after R1 and after R2; `--strict` matches the normal run):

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
| Findings | 11 (6 material, 5 minor), 2 answered by you (Q3, Q4) |
| Remediated by R1 | 9 (AF-1 to AF-4, AF-7 to AF-11) |
| Remediated by R2 | 2 (AF-5, AF-6), from your answers to Q3 and Q4 |
| Held items after R2 | H-R1–H-R4, H-I1–H-I4, H-F1, H-T1–H-T6, H-K9–H-K13 |

**Compared with the earlier audits:** planning had 1 miss in 75; review had 2 in 74, one of them material. As in review, every material loss sits in an "adds nothing" catalogue group.

## Owner answers

Recorded verbatim by the Execute orchestrator (task 6.1, 2026-11-09). The
owner's messages are quoted in order; the orchestrator's questions between
them are summarized in brackets. The last message approves the record
quoted after it.

[After the four questions were presented:]

> So number one and two, I don't have a strong opinion. Tell me if there's
> any practical consequences I should be concerned about. Otherwise, I'll
> proceed with your recommendation. For number three, I'm fine treating it
> as a blocked return from the worker, but the important thing is that the
> dispatch the dispatching session should check the session record for the
> worker to see if it's there, to see what it actually did. Okay. For
> number four, I'm also fine with your recommendation, but I don't know what
> the practical consequences are.

[The orchestrator reported no practical concern for 1, 2 or 4, explained 4's
consequences (every running worker's uncommitted work is discarded on a
mid-run plan correction, not only the changed task's; ticked tasks are
untouched; the drafted evidence entries stay, marked superseded), and asked
(a) or (b) for question 3. The owner asked how the action framework handles
the footer and the task progress lines, and was answered. Then:]

> Actually, it's a general rule. Anytime that a worker stops, whether that's
> an execution worker, an execution agent, review agent, whatever, the
> session should be. Inspect it.

[The orchestrator proposed the record below. Then:]

> Okay, I approve that.

The record the owner approved (the orchestrator's words, approved as
written):

> **Where it goes.** The general version belongs in the shared delegation
> rule, `work.delegation` (`openspec-kit2/framework.md:1933`). This change may
> not edit `framework.md`, so R2 records your rule word for word as a **held
> item for A4b** in `drafts/execute.mapping.md`. Held items are additions to
> adopted rules that wait for the A4b pass. When A4b adopts it, the rule
> covers every workflow that delegates, including the review drafts already
> finished. R2 also writes the execute case into `change.execute` directly.
>
> 1. **General rule:** whenever a worker session stops, the dispatching
>    session inspects that session's record to see what it actually did,
>    before acting on the result. Its worktree is also checked. This covers
>    execution, review and any other delegated work. It includes a normal
>    return, because a worker's reply can misstate what it did.
> 2. **A worker that stops without returning** is treated as a blocked
>    return. If its record can't be read, the evidence says so.
> 3. **Next step after inspecting:** (a) if the cause is temporary, such as
>    a rate-limit reset, give the task to a fresh worker once, and take the
>    blocked route only if that also fails.
>
> For questions 1, 2 and 4, I'll record that you accept the recommendations.

Summary, for each question:

1. Accepts the recommendation (keep the task progress lines as step text).
2. Accepts the recommendation (keep the conditional review entry, D9).
3. Answered with new wording: the approved record above, option (a).
4. Accepts the recommendation (discard the stopped units' own
   uncommitted edits, keep the drafted entry marked superseded, verify
   drafted work only against an unchanged task; `execution-stop` discards
   only those edits and keeps the delivered work, the ticks and the
   evidence entries, a held addition for A4b; wording corrected in Change
   Review round 1, CR1).

### Change Review round 1 (2026-11-09)

Recorded from the change's `findings.md` (Owner decision). The owner's
words, typing slips shown in brackets and the second sentence exact:

> That's ok sounds good. And can you [confirm] that worker delegate rule
> applies to [change] execute itself being dispatched by the planner in
> addition [to] execute worker and research worker? Any session that is
> lost mid way and doesn't report back should be examined so we don't lose
> work

- **A3:** confirmed, as recommended: `change.execute` has no `re-entry`
  step; D3 resolves the 2026-10-26 Note's open sentence, now removed from
  the drafted Note.
- **OA1 (your addition):** the stopped-worker rule (Q3's record) also
  covers the planner starting `change.execute` in a fresh session, as well
  as `execute.worker` and the research workers. The drafted rule reached
  delegate steps only; your direction extends it, recorded as item 4 of
  H-R4 in your words (`drafts/execute.mapping.md`), with a note on D11
  that A4b places this part for route-started sessions.

### Change Review count 2, round 1 (2026-11-09)

Recorded from the change's `findings.md` (Change Review count 2, round 1).
The owner's words, exact (typing slip kept):

> It's a genrnal rule applies to isolated reviewers as well. It's part of
> recovery.

- **OF1 (your direction):** the stopped-session rule (Q3's record and
  OA1) also covers isolated reviewers (`review.worker`), and its home is
  recovery. H-R4 is now held for `recovery.bounded`, as a paragraph after
  "How to escalate" on a session that stops or is lost without returning.
  It applies to every session an action or step starts: delegated workers,
  isolated reviewers and sessions a route starts. Item 4 now names
  isolated reviewers, and your words are item 5. D11 says the same.
  `work.delegation` gains nothing, and `delegate-tasks` is unchanged.

### Change Review count 3, round 1 (2026-11-09)

Recorded from the change's `findings.md` (Change Review count 3, round 1),
which holds your questions in full. Your approval, exact (typing slips
kept):

> Agree. Except fable should be an option for extremely complex ,
> ambiguous work requiring extraordinary discernment and judgment and
> nuance

- **OF2 (your direction), four points with your amendment:**
  1. Execute runs in a fresh session. One orchestrator context hands out
     the work, checks it and decides the next units until the tasks are
     done or it is blocked. After a stop and a revised plan it starts
     fresh again.
  2. One delegate step replaces `do-here` and `delegate-tasks`. The work
     is always the worker's, run in context or in a fresh worker as the
     plan says, and every unit is checked the same way. The same change
     applies to `idea.research`. This needs a schema rule.
  3. The plan sets each task's context and executor level. Plan Review
     checks them, and your execution approval covers them. The
     orchestrator changes one only to recover from a failure, and never to
     a cheaper choice.
  4. Executor levels are a short ladder of model and reasoning pairs,
     mapped per host in `model-roles`: light (Haiku 5.5, after a trial),
     standard (Sonnet 5.5 low), careful (Sonnet 5.5 high or Opus 5.5 low)
     and strong (Opus 5.5 medium or high). With your amendment, Fable 5.1
     is a level above strong, for extremely complex, ambiguous work that
     needs extraordinary discernment, judgement and nuance. C1 decides
     whether escalation may reach Fable or only the plan names it.
- **Applied:** recorded as Q7 in `drafts/execute.mapping.md`, owned by
  A4b (points 1 to 3) and C1 (the schema rule, the plan's marks in the
  tasks template and the `model-roles` levels). D1 and the
  `change.execute` Context row point to it. No drafted step, nothing in K
  and nothing in `model-roles` changed.
