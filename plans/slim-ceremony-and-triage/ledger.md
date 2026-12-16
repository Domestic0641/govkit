# Plan ledger: slim-ceremony-and-triage

---

entry: 1
kind: plan-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: plan-review
route: findings
date: 2026-12-16
session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
authority: none needed
base: daacad65b
summary: Correct the proof and task boundaries, linked-answer checks and reviewer guidance before approval.
reviewer: independent · openai-codex/gpt-6.3-astra
level: review
meaning-unchanged: yes

## Read
At daacad65b I read the seven packet parts: the four purposes and current requirements, wanted item, research on scope and backlog (317 and 318), unapproved meaning, tasks, rules and standards. Cross-checked the ratings and live-check rules, proportion and completion requirements, records history, planning and review cards/templates, intake, follow-up, plan, record, hand-over and completion code and affected test assertions. No build or test run.

## Do the tasks carry the whole meaning and nothing more?
The five tasks address the requested outcomes and exclude the queued workflow changes. All use workers. The named proofs are short, but the workers cannot run all promised regressions, and the proof-table change does not yet distinguish fewer written rows from fewer checks. See findings.

## Are the Tests and Documentation sections sound?
The pure selector and shared comparison are appropriate owners; real records are justified for approval snapshots and atomic merges. The document list names readers and purposes, but the proof duplicates planning guidance and leaves a conflicting worker instruction. Existing contract tests and red-before-green execution need correction below.

## Are the stated risks true, and what was left out?
Both duplicate dispositions precede the intent approval in records (abcf30fcc and 47a60fbc1 before 8bc3faa0b). Lost offers, missing checks and drift are real risks. The overlooked cases are request-only links across commands, simple completion without a table, deleted scenarios, and green intermediate boundaries. The live rehearsal has a budget and observable pass conditions; it does not replace the missing regression coverage.

## Can the tasks deliver the meaning and serve the purposes?
Shorter asks and exception records serve the four purposes if scope, owner observations and independent checks survive. Keeping the minimum rationale inside Why can preserve the simple and in-place trace (proportion R4). The completion requirement still covers each scenario of a changed requirement; cutting repetitive rows cannot silently narrow acceptance. The omitted callers and test files below make Parts affected incomplete.

## Is the plan's level right?
Middle risk: a guard is relaxed and omissions may survive first use, but this is a reversible kit change with separate verdict and approval gates. Low openness: the wanted item fixes the link boundary, record shape, retained checks and follow-up outcomes; the remaining choices concern wiring. Middle reach: a few connected intake, approval and review contracts plus their completion reader, not the execution or publishing machinery. I agree with review first, level review, then owner approval before build.

## What could be improved
none

## Findings
- [corrected] Preserve full delivery and acceptance coverage while cutting repeated scenario rows. State how unchanged scenarios remain evidenced and how simple work with no table is handled; do not equate no rows with no requirement change. · evidence: completion R2 requires each scenario for simple work; govkit/records/plan.md:74 makes the table beyond-only, complete.mjs:96,191-192 uses confirmRows for simple work, and the slim-asks task (3.6) proposes approved rows instead. A changed requirement with one changed and one unchanged scenario needs a completion regression, not just a comparison test. · touches: meaning · why: Meaning now derives the full criteria separately from authored delta rows; unchanged cases need named valid evidence and simple delivery checks all cases without a table or assumed owner observation.
- [corrected] Carry removed scenarios through the actual completion and planning callers. Include the baseline or an equivalent durable source of removed identities and text, and test a removal through to owner confirmation. · evidence: plan.mjs:429-435 skips removed requirements and enumerates only surviving scenarios; inputs.mjs:284 supplies that list to “Scenarios to show”; complete-core.mjs:103,162 enumerates it again. Neither plan-state.mjs:270 nor complete.mjs:191,265 supplies a baseline to confirmRows. The slim-asks task (3) cannot edit those callers, and a table row alone lacks the deleted WHEN/THEN. · touches: tasks · why: The criteria task loads the stored baseline through the real callers and proves changed, unchanged and removed cases at completion.
- [corrected] Pin request-only IDs at start and check each linked disposition even when the answer section is nonempty. Prove that a link alone and answering just one of two links fail, including after re-entry without the original request. · evidence: action.mjs:284-303 passes request to start inputs, whereas plan-state.mjs:56-59 reads intent and approval; record-cmd.mjs:341,483-488 checks only an empty answer. The proposed optional linked line itself makes the section nonempty. A shared selector alone does not supply missing inputs or validate answers. · touches: tasks · why: Linked-intake task pins request IDs at start and checks all linked dispositions, including partial answers after re-entry.
- [corrected] Keep every text-editing task green by assigning the exact limit update to each such task, leaving the last task to verify the aggregate and rehearse. · evidence: planning R16 expressly includes ratcheted limits at each boundary. Tasks 1, 3 and 4 change measured files but only task 5 may write govkit/text-limits.txt. · touches: tasks · why: Every text-edit task owns exact intermediate ratchets; final task checks the aggregate.
- [corrected] Add affected contract tests to Parts affected and the corresponding Write lists. Preserve the workflow checks without pinning other modules' prose. · evidence: tests/govkit/check-route.test.mjs:44-70 builds the checked and recorded ask with both retired blocks; tests/govkit/records.test.mjs:167-190 requires the old essay headings and conditional subsets. Neither file is writable by the task changing its contract. · touches: tasks · why: The route and review form contract tests are in the relevant Write lists and prove the actual workflow contracts.
- [corrected] Give each planned regression an executable red-before-green assignment, splitting or consolidating at the owned boundary without broadening a proof into a suite. · evidence: the worker card permits only the Proof file. The linked-intake, slim-asks and review tasks (1, 3, 4) respectively omit their planned start-inputs.test.mjs, plan.test.mjs and hand-packets.test.mjs from their named commands. The testing standard, “The plan's tests and the executor's”, requires each planned test red before its fix. · touches: tasks · why: Each planned regression now has one named red-before-green proof file on its own task; old fixture updates are compatibility maintenance.
- [corrected] Align the shared follow-up rule and the new review template on where and how to offer an improvement. Prove an actual review offer files once without treating ordinary verdict bullets as offers. · evidence: govkit/rules/follow-ups.md still directs every worker to “What could be improved”; the proof changes only its planning paragraph. Task 4 removes that heading, records-core.mjs:193 emits the format hint only for that heading, and follow-up-core.mjs:64 uses it to find offers. · touches: tasks · why: Judgment has a delimited optional offer block, the rule points to the actual prompt, and the returned-review case proves one filing.
- [corrected] Remove the redundant planning-card addition and keep the scope judgment in one place. · evidence: the proof adds both “Use the linked follow-ups” and “Planning considers linked follow-ups” while the command already selects them. The card row does not explain why the rule and record are insufficient (kit-text R1 and R3). · touches: tasks · why: Deleted the redundant card addition; the scope judgment remains in the rule and the command selects links.

---

entry: 2
kind: plan-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: plan-review
route: passed
date: 2026-12-16
session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
authority: none needed
base: 667875bca
summary: Corrections preserve full scenario evidence and make the shorter workflow checkable.
reviewer: same context · gpt-6.2-sol
level: review
meaning-unchanged: yes

## What was corrected
The scenario table records only the delta but delivery and acceptance use the full criteria, derived from the approved item and the old requirement text. Simple work still checks all cases without a table. The intake test now covers two pinned request links, partial answers and re-entry. The plan assigns exact limit updates to each text-editing task and one red-before-green proof file to each planned regression. The review template names an optional structured offer block, and the redundant planning instruction was dropped.

## Checked against
Fresh review entry 1 and its eight settled findings; corrected plan at 371f5a47e. Checked the scenario boundary parts and completion test against the completion criteria for simple and owner-confirmed work; the intake recurrence against the checked intent route; the revised proof commands and Write lists against the worker and testing rules; and the changed template/ratchet rows against kit-text placement. The correction keeps the same item, ratings and delivery safeguards. No code or tests were run.

## Findings
none
