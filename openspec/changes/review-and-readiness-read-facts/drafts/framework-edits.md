# Instruction and card edits

Drafted by change.write for change `review-and-readiness-read-facts`. Each edit is shown **before and after** (owner, at the approval: "if you are changing any instrucitons/card surfaces please show me the before and after and make sure the reveiewr can rewrite if needed."). Each edit is a **sentence replacement** in `.openspec-kit/framework.md` (Edits 1 to 11) or in a template (Edits 12 to 14): find the old text, which occurs once, and put the new text in its place. Line numbers are those of `framework.md` at 581e8cc53, and they are only a guide. The `AGENTS.md` rule block does not change: none of these sentences is in it.

**The plan reviewer may rewrite any of these edits.** Where the wording is unclear, wrong or longer than it needs to be, the reviewer's open line gives the replacement wording as its remedy, and change.write applies it here.

The owner's criteria for these edits, 2026-12-01: "please have fable reivew them and make sure that they are as tight as possible , we do not repeat what commands can accomplish with prose, and we are not repeating content that should have a single owner." The plan review checks each edit against them: (a) the fewest words that still say what the agent must do; (b) no sentence that restates what a command already checks, refuses or prints (a refusal's text belongs to the command, and the framework says only what the agent writes); (c) each rule stated once, at its owner named above, and cited elsewhere rather than repeated.

Readers: agents running the kit, through the cards that paste these sentences, and maintainers, through the command contracts. Canonical owners: `change.write`'s `write-plan` owns the Execution direction lines and the readiness checks (Edits 1 and 2); `review.dispose` owns "Proof is not narrowed" (Edit 5); the change ledger's write rules own the origin entry's content (Edit 7); each helper's definition owns its contract (Edits 9 to 11). The other places cite them.

## Edit 1 · `change.write`, `write-plan`, "The execution direction." (decision 6)

Before (line 698):

> When the owner names the executor's model and reasoning, one line `Executor pair: <provider/model> <level>` starts the executor on that pair, and no other line does;

After:

> When the owner names the executor's model and reasoning, one line `Executor pair: <provider/model> <level>` starts the executor on that pair, and no other line does; when the owner names the reviewers', one line `Review pair: <provider/model> <level>` starts both gate reviews' isolated reviewers on it;

## Edit 2 · `change.write`, `write-plan`, "The readiness checks." (decisions 4 and 7)

(a) Before (line 700):

> and (4b) no task's `Proof:` or `Owner observes:` waiting for the delivery review, a review entry written after execution, the owner's acceptance or `change.complete`;

After:

> and (4b) no task with a `Proof after: <action>` line, which a task carries when its proof can only be seen after a later action (the delivery review, the owner's acceptance, `change.complete`);

(b) Before (same line):

> and (6b) after a `correct plan` disposition, no backticked `Proof:` item of the reviewed plan commit removed unless the disposition's `## Owner direction` quotes the owner naming the removal.

After:

> and (6b) after a `correct plan` disposition, no backticked `Proof:` item of the reviewed plan commit removed unless the disposition names it replaced, as `` Replaced proof: `old` → `new` `` with the new item in that task's `Proof:`, or its `## Owner direction` quotes the owner naming the removal.

## Edit 3 · `review.planning`, `plan-faithful`, check (j) (decision 6)

Before (line 1120):

> the executor's pair is named only on its `Executor pair:` line.

After:

> the executor's pair is named only on its `Executor pair:` line, and the reviewers' only on its `Review pair:` line.

## Edit 4 · `review.planning`, Notes: where plan passed reads "plan only" (decision 5)

Before (line 1180):

> (its `authority` header and planning-only line; `no-approval` without them)

After:

> (its `authority` and `planning-only` properties, or the `Planning only:` line of an older origin entry; `no-approval` without them)

## Edit 5 · `review.dispose`, "Proof is not narrowed." (decision 7)

Before (line 1342):

> **Proof is not narrowed.** A disposition may add proof but may not remove or weaken a proof input the reviewed plan names; removing one needs the owner's words, recorded in the disposition.

After:

> **Proof is not narrowed.** A disposition may add proof but may not remove or weaken a proof input the reviewed plan names; removing one needs the owner's words, recorded in the disposition. Replacing a wrong proof item with one that proves the same claim is not a removal: the line's Disposition names it as `` Replaced proof: `old` → `new` ``, and the plan review checks that the new item proves the same claim.

## Edit 6 · `review.delivery`, Notes: the delivery passed route (decision 2)

Before (line 1277):

> for an archived change's correction the passing review is what lets completion resume.

After:

> for an archived change's correction the passing review is what lets completion resume. The route refuses `reviewed-commit` (retry-safe), committing nothing, unless the drafted entry's Coverage and rigor section reads `reviewed commit: <the delivery commit>`, the last `tasks done` commit, which `change.complete` admits.

## Edit 7 · `change.propose`, the origin entry it writes (decision 5)

Before (line 632):

> and, on its `Planning only:` line, the owner's "plan only" in the owner's words, or any planning-only exception, or none

After:

> and, in its `planning-only` property, the owner's "plan only" in the owner's words, or any planning-only exception, or none

## Edit 8 · `change-ledger`, write rules and properties of the origin entry (decision 5)

(a) Before (line 3650):

> and any planning-only exception: the owner's planning-only authority

After:

> and, in its `planning-only` property, the owner's "plan only" or any planning-only exception: the owner's planning-only authority

(b) Before (line 3663, the origin entry's declaration):

> `  - Properties: change, idea, item, summary`

After:

> `  - Properties: change, idea, item, planning-only, summary`

## Edit 9 · fact `review.baseline` and helper `review-baseline` (decision 3)

(a) Before (line 4165):

> The review baseline: the plan commit, or the last reviewed delivery commit for a correction.

After:

> The review baseline: the plan commit, or, for a correction, the delivery commit that the latest assessing delivery review reviewed.

(b) Before (line 5149):

> The baseline: the plan commit, or, for a correction, the last reviewed delivery commit, found from the change's ledger (`ledger-query`).

After:

> The baseline: the plan commit, or, for a correction, the delivery commit that the latest `review.delivery` review entry with a line for one of that action's review steps reviewed, found from the change's ledger (`ledger-query`); an entry with only incoming items or owner feedback is passed over, and the output names the entry used.

## Edit 10 · helper `reviewer-dispatch`, "The model." (decision 6)

Before (line 5170):

> so `model-roles` resolves the pair configured for that key, including a change's own layer.

After:

> so `model-roles` resolves the pair configured for that key, including a change's own layer. A `Review pair: <provider/model> <level>` line in the design's Execution direction is used instead, as a pair from the plan, and the Isolation section's selection source names that line.

## Edit 11 · helper `record-header`, Kit source (decision 5)

Before (line 5136):

> Change `planning-action-commands` (roadmap item C3b): the header from the label, as `follow-up add` has it since C3a, and `route` written at the commit, because an entry is often written before the route is chosen.

After:

> Change `planning-action-commands` (roadmap item C3b): the header from the label, as `follow-up add` has it since C3a, and `route` written at the commit, because an entry is often written before the route is chosen. Change `review-and-readiness-read-facts`: the origin entry's `planning-only` property, given as `--planning-only` like any declared property.

## Edit 12 · template `templates/change/tasks.md`, task 1.1's instruction (decision 4)

Before:

> Proof: <the planned check or observation and its expected result>. Depends on:

After:

> Proof: <the planned check or observation and its expected result>. Proof after: <only when the proof can be seen only after a later action, naming it; plan-readiness refuses such a task until its proof is one the task can produce>. Depends on:

## Edit 13 · template `templates/change-ledger/origin.md` (decision 5)

(a) Before, in the opening comment:

> idea (the idea's slug on the `ideas` branch), item (the sequence item, or none for a single change).

After:

> idea (the idea's slug on the `ideas` branch), item (the sequence item, or none for a single change), planning-only (the owner's 'plan only' or a planning-only exception, or none).

(b) Before, the header's last line:

> `item: <the sequence item, or none for a single change>`

After, two lines:

> `item: <the sequence item, or none for a single change>`
> `planning-only: <the owner's 'plan only', in the owner's words; or a planning-only exception ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further; or none>`

(c) Before, the last line of the section `## Roadmap item` (removed, with nothing in its place):

> Planning only: the owner's 'plan only', in the owner's words; or a planning-only exception ahead of an unmet prerequisite, naming the prerequisite, the reason, the planning-only effect and the later condition for going further; or none.

## Edit 14 · template `templates/change-ledger/review-disposition.md`, the Lines section (decision 7)

Before:

> - **Disposition**: accepted, narrowed (what is accepted and what is not) or rejected, with the reason; a rejected separate outcome names the idea it becomes through the owner.

After:

> - **Disposition**: accepted, narrowed (what is accepted and what is not) or rejected, with the reason; a rejected separate outcome names the idea it becomes through the owner; a wrong proof item replaced by one that proves the same claim, as `` Replaced proof: `old` → `new` ``.
