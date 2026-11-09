# For the owner: execute

The distiller's sheet from passes 2b–4b (Claude Fable 5.1 high, S2 of change `draft-execute-workflow`, 2026-11-09). The audit sitting (S3) writes the pass 5b sheet on top of it. Nothing here is accepted design; the ledger is evidence.

## Conflicts

None raised in pass 2b. Three apparent conflicts are already decided by you and are classified, not raised:

- **The executor and the plan** (R69, R92b, R92c, R111b, R139a; `superseded:M6`). The kit lets Execute update a design sentence, a task's text or a task split under the existing approval and record it. You decided that the executor never changes the plan and records any difference for review (principle 10, M6; the card's Purpose, "make no change to the plan"). The rule `owner.authority` says an approval can reach "updating the plan so it describes the corrected result": that describes the approval's reach, which `change.write` consumes under C2 when `review.dispose` routes the correction, not the executor's hand. Not a contradiction.
- **Where a stopped batch goes** (R288; the blocked route). The live-check standard returns an exhausted batch "to the owner". You decided that `change.execute` escalates only to `review.dispose`, never to the owner directly (AU17, 2026-10-26), and `review.dispose`'s stop is where you see it. Classified to the blocked route.
- **Correcting task status** (R127; `are-the-tasks-done`). The kit lets execution correct task status when evidence supports it; you decided that ticked tasks are frozen (forward-only narrows to ticked tasks, AU5, 2026-10-27). Read together: an unticked task the evidence shows done is verified and ticked; a ticked task whose evidence does not support completion is finished and proved under its own number, the tick never removed. Not a contradiction.

## Questions

- **Q1. The task progress lines** (register entry `2026-10-28-restore-execute-task-progress-reporting`; R8–R14a, R79–R84a, R87b, R102a, R176–R178). You restored these lines in the kit on 2026-10-28, so pass 2b keeps their specifics as step text rather than dissolving them into `owner.clear-communication`: the start line and its plain sentence on `execute.worker` › `is-each-task-done` (posted by whoever carries the task out, you in the same context or a worker), the completion line on `change.execute` › `verify-units` after the tick, the pause and control-return lines on the blocked route (the blocker entry and `plan.progress`, presented at `review.dispose`'s stop). **Recommendation:** keep them as step text; the drafts follow it, so a yes changes nothing. The alternative is one sentence on the rule and the specifics lost.

## Assumptions

- **A1. A new rule, `evidence.live-behaviour-check`** (R271–R293; `catalogue-additions.md`). The kit's "Check agent behaviour live" section is new since the change ledger; `evidence.least-elaborate-method` says only that the claim "gets a live behaviour check", and no rule or step holds the method. Pass 2b declares the method as one linked rule, cited by `change.write` (the scenarios, run count and envelope are planned), `execute.worker` (the runs) and `change.execute` › `verify-units`; the verdicts are the evidence entry's result values (item 14). The alternative, a paragraph added to `evidence.least-elaborate-method`, would be a held item on a planning rule for A4b.
- **A2. The archived correction is a scope condition, not a step** (R20b, R25, R26, R188b; KM-11). As the review drafts did for the archived-correction review (review departure D5), the execute drafts condition the existing steps for an archived change (the plan frozen, the recorded check failure the one unit of work, implementation files only) rather than adding a `correct-archived-delivery` step. If A1c retires the archived-change recovery, those sentences go.
- **A3. No `re-entry` step** (R64d; the card's Notes left one open). Every entry runs the whole procedure (schema §6b); on entry with a revised plan, `are-the-tasks-done` reads what stays (the ticked tasks) and what is reverted (the unwind and re-proof tasks `change.write` added) from the revised tasks entry and says so in the evidence entry.

## Tooling

- **T1.** `information:<record>.<entry>` does not parse as a destination (the checker reads `change-ledger.evidence` as the item id); the entry is named in the Note, as the review ledger does. Carried from S1.
