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

---

entry: 3
kind: plan-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: plan-review
route: findings
date: 2026-12-16
session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
authority: none needed
base: 63905d7ca
summary: The discovery change fits the pending item revision, but offer guidance, affected test contracts and start-limit ownership need correction.
reviewer: independent · openai-codex/gpt-6.3-astra
level: review
meaning-unchanged: yes

## Read
At 63905d7ca I compared the packet plan with HEAD and the last passed plan at 084185919. Read the four purposes, recorded item and pending item diff, relevant planning, kit-text, completion and approval requirements, research (317, 318), ratings, design, testing, documentation and live-check standards. Traced changed start, record, approval, rendering and size boundaries and downstream tests. Neither the revision nor the plan is approved.

## Do the tasks carry the whole meaning and nothing more?
The shortlist and take-up tasks separate candidate selection from approval, retain explicit scope on re-entry and leave completion alone. The changed proofs are bounded named checks, all work delegated. The omitted test surface and limit boundary below prevent a clean delivery.

## Are the Tests and Documentation sections sound?
The pure selector and thin records adapter fit the design standard. Start and approval prove different behaviours; actual records are justified for persisted status. Parts affected assigns discovery to the route test while Tests and the tasks assign it to the start test. Align those descriptions. Document readers and purposes are clear but a surviving instruction contradicts the new ask.

## Are the stated risks true, and what was left out?
The duplicate merges precede the intent in records (abcf30fcc and 47a60fbc1 before 8bc3faa0b). Open-only ranking can miss matches but the count and list permit recovery. The explicit take-up check limits false positives. Research names the corrections fixture but the plan misses its contrary assertion. The new start-limit allocation stops before the final card edits.

## Can the tasks deliver the meaning and serve the purposes?
The pending Phase 2 revision covers discovery, explicit scope and no accounting. The recorded item still requires linked dispositions: include the revision with the plan at the next ask as planning requires. Keeping ignored matches out of the decision serves owner time without conferring authority. Preserve the separate duty to offer newly noticed work without reintroducing a backlog stop.

## Is the plan's level right?
Agree: middle risk because an approval guard is removed but the checked snapshot and explicit take-up remain; low openness because the revised request fixes the two modes and decision boundary, leaving ranking details; middle reach because start, approval and review share a few contracts without changing execution or publication. Review first, then owner approval.

## What could be improved
none

## Findings
- [corrected] Reconcile the surviving next-ask instruction with take-up-only intake. Distinguish offering newly noticed work from reopening prior offers; keep completion unchanged and account for the exact rule edit in kit text proof. · evidence: govkit/rules/follow-ups.md:10 still directs simple or plan-free offers to the next ask about what is wanted. The planned edits change only the worker and backlog paragraphs while tasks 1–2 remove both the offered input and its decision block. · touches: tasks · why: The intake rule no longer defers prior offers to a future intent ask; the exact text proof keeps completion unchanged and preserves separate offers of newly noticed work.
- [corrected] Cover the retired start and approval contracts in Parts affected and the relevant Write lists. Adapt existing workflow assertions, keeping the two named proofs separate and avoiding new prose pins. · evidence: tests/govkit/action-corrections.test.mjs:309–323 requires unrelated project, direct and finished-plan offers on a normal Phase 1 start; no task can edit it. tests/govkit/record.test.mjs:311–323 requires Follow-ups read even on simple drafts, but its assigned work (6.9) covers only review forms. · touches: tasks · why: The shortlist and take-up tasks now own the existing start and simple/beyond form contracts they retire, with separate focused proofs unchanged.
- [corrected] Give the review-card edit task (6) write access to govkit/start-limits.txt and lower affected starts in that task alongside the text limits. · evidence: govkit/bin/lib/text-size.mjs:120–128 includes both review cards in measured starts and lines 148–153 write the two lists. Task 6 removes rendered Ask lines after the only authorized start-limit edits (1–2); the final exact-size proof (8) has no writes. · touches: tasks · why: The review-card task now owns the start-limit list alongside the text-limit list and verifies both at its boundary.

---

entry: 4
kind: plan-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: plan-review
route: passed
date: 2026-12-16
session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
authority: none needed
base: 667875bca
summary: The targeted-discovery corrections cover the scope, fixture and rendered-limit boundaries.
reviewer: same context · gpt-6.2-sol
level: review
meaning-unchanged: yes



## What was corrected
The rule keeps offers made at completion and separates new offers outside a change from a later intent ask. The discovery and take-up tasks name the affected legacy fixtures and keep their proof commands separate. The review-card task owns both exact size lists.

## Checked against
Astra’s review entry 3 and its three settlements, the plan at f4d9192c2, and the pending item revision. The planned rule edit, write lists and proof points now agree with take-up-only intake and existing completion behavior. Checked the corrected wording and assignments; no product implementation or tests were run.

## Findings
none
