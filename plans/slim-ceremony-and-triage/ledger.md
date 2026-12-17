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

---

entry: 5
kind: approval
record: plan-ledger
plan: slim-ceremony-and-triage
action: planning
route: plan approved
date: 2026-12-16
session: 01a27d1f-0d91-7776-82a2-e202f6ada3ee
authority: Yes
base: f20c55280
summary: A new request gets a short, owner-first list of related open follow-ups; work already scoped to an item or named follow-ups shows only those records.
approved: meaning
checked: 2026-12-16T05:11:31.908Z
recorded: 2026-12-16T05:16:56.221Z


## Approved
The plan plans/slim-ceremony-and-triage/plan.md as reviewed before the ask and put to the owner (the Meaning's fingerprint 0cd325ab7ec8; the plan at f20c55280).
## Shown to the owner
### Item 1 of 1: Decouple Phase 1 backlog triage and slim owner and review ceremony

- Capability: planning (existing), owner-approvals (existing), review (existing), kit-text (existing)
- Depends on: nothing

**Contributes to**

- planning: finds candidates for new requests without making Phase 1 triage the backlog, allows merging duplicates into taken follow-ups, and blocks empty worker follow-ups.
- owner-approvals: shortens owner asks by removing repetitive boilerplate that adds reading load without aiding decisions.
- review: switches plan and delivery reviews to exception-only records so reviewers report findings instead of repeating prose.
- kit-text: lowers template and card byte limits as boilerplate is removed.
- Objective: cuts Cost and Owner's time on every change while keeping Self-improvement backlog triage clean.

**Why**

Every change currently reads and triages unrelated open follow-ups in Phase 1, authors repetitive boilerplate in items and owner asks, and writes multi-section review essays. Worker follow-ups with empty `why` or `seen` silently file placeholders, and `govkit follow-up merge` refuses to merge duplicates into `taken` follow-ups.

**What changes**

- For an ad-hoc request, Phase 1 shows a short list of potentially relevant open follow-ups. For a wanted item or an explicit follow-up scope, it shows only the linked or named records. The planner can take up directly related matches and ignore the rest without accounting for them.
- Plan and delivery reviews use an exception-only record (`Checked`, `Judgment`, `Findings`) without duplicating research reports or command-run proof prose.
- Owner asks and item templates drop `Why this is the least`, `Contributes to`, and repetitive boilerplate while keeping `Not included`, `Simpler alternatives considered` (on plans), and the Definition of Done (`You will see`, changed requirement scenarios, `owner`-confirmed observations, `### Tests`, and per-task `Verify:`/`Proof:`).
- `govkit follow-up merge` allows merging a duplicate follow-up into one already marked `taken`.
- Worker-originated follow-ups with empty `why` or `seen` are rejected rather than filed with placeholder text.

**You will see**

- Starting Phase 1 on a new request shows a short list of open matches, owner-raised first, with a count and a way to list the rest; starting with a wanted item or explicit follow-up scope shows only its links. No accounting for ignored matches is required.
- Composed owner asks omit `Contributes to` and `Why this is the least`, and plan/delivery reviews record only `Checked`, `Judgment`, and `Findings`.
- `govkit follow-up merge` succeeds when the kept follow-up is `taken`, and worker improvements without `why` or `seen` are rejected.

**Not included**

- Collapsing `item` and `plan` into `change.md` (covered by `single-change-artifact`).
- Replacing the four named paths with stateless mechanical gates (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Full backlog auditing, deduplication and prioritization, and periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).
- How follow-ups raised during a change are settled at completion.
- Automatic in-place selection or owner waivers (remains with `automatic-in-place`).

### How it will be built

- A new request gets a short, owner-first list of related open follow-ups; work already scoped to an item or named follow-ups shows only those records.
- The planner links only follow-ups the item will resolve; ignored matches need no accounting or owner decision.
- Owner asks lose the repeated rationale and contribution blocks, not the scope, alternatives, observable outcomes or proof.
- Reviews keep their checks and record a short verdict and exceptions, with independent command results retained separately.
- A duplicate can join a taken follow-up without changing its status; an incomplete worker follow-up is refused with a reason.
- This leaves the backlog commands, change file format, approval gates and planner workflow alone.

### Simpler alternatives considered

- Show only named IDs in all cases: new requests could miss relevant follow-ups that existed before the item. Showing every match instead would bring back routine backlog triage.
- Put “none” in the old review questions: it would still duplicate the form, with no clearer verdict; keep the checks and collapse just the writing.
- Remove the design and proof fields as well: the owner could no longer see the scope trade-off or how to recognize success.

### Risks and assumptions

- Assumes: both intent duplicate decisions are already filed; do not repeat them (checked: their records commits precede the intent route)
- Risk: a plausible match is missed or a noisy match is mistaken for approved scope → match across three signals, count what was omitted, and require the planner to check direct overlap. A route test proves a candidate does not block approval or get changed unless explicitly taken up.
- Risk: less prose conceals an unchecked scenario or an invalid delivery → keep the full evidence set and current independently checked results, owner confirmation instructions, historical readers and the in-task red-before-green standard. Require a finding for any scenario, including an unchanged case, without attributable still-valid proof.
- Risk: intertwined text and validators drift → change each boundary with its tests; ratchet bytes without relaxing limits. No extract-first task: policy belongs in the existing pure owners and validation/template code should shrink rather than grow; keep the queued module splits out.

### The ratings

- Risk: middle: Scoped approval validation is relaxed, so the guard-removal floor applies; existing check and verdict gates remain.
- Openness: low: The committed item fixes the outcomes and preserved proof boundary; explicit record links and short findings use existing seams.
- Reach: middle: Several adjacent intake, item and review seams change, but execution, proof, merge, path and session mechanics do not.

After your yes: it is built and checked, and you are asked to accept it. The plan is written and was reviewed before this ask.

### What this does to the size of kit text

- All kit text: 13012 words now, 12141 words planned (−871 words, −6.7%)
- govkit/cards/planning.md: 2049 words now, 2026 words planned (−23 words, −1.1%)
- govkit/rules/follow-ups.md: 195 words now, 155 words planned (−40 words, −20.5%)
- govkit/records/governance-ledger.md: 311 words now, 281 words planned (−30 words, −9.6%)
- govkit/records/items.md: 370 words now, 319 words planned (−51 words, −13.8%)
- govkit/cards/plan-review.md: 466 words now, 392 words planned (−74 words, −15.9%)
- govkit/cards/delivery-review.md: 488 words now, 422 words planned (−66 words, −13.5%)
- govkit/records/plan-ledger.md: 1333 words now, 770 words planned (−563 words, −42.2%)
- govkit/records/plan.md: 1059 words now, 1035 words planned (−24 words, −2.3%)

Removed to pay for it:
- govkit/cards/planning.md: "Read open and offered follow-ups on every path; take up fitting ones and bundle keep, merge or drop into the Phase 1 ask." (23 words)
- govkit/rules/follow-ups.md: "Planning reads open follow-ups as possible work, not approved scope." (10 words)
- govkit/rules/follow-ups.md: "Record which are taken up, left or not applicable; one taken up names the item the owner approves, and one left stays open." (23 words)
- govkit/rules/follow-ups.md: "At the next owner stop, offer every follow-up due, with a recommendation." (12 words)
- govkit/rules/follow-ups.md: "In simple or plan-free work, put it to the owner at the next ask about what is wanted." (18 words)
- govkit/records/governance-ledger.md: "Each open follow-up for these capabilities: taken up (by which item), left, or not applicable; plus any offered, duplicate, or obsolete follow-ups to keep, merge, or drop." (27 words)
- govkit/records/items.md: "## Contributes to" (3 words)
- govkit/records/items.md: "One bullet per touched capability: - <capability>: <how this serves its purpose, one sentence>." (14 words)
- govkit/records/items.md: "Then - Objective: <project objective from AGENTS.md or the owner's words, and how this serves it>." (16 words)
- govkit/records/items.md: "## Why this is the least" (6 words)
- govkit/records/items.md: "One or two plain sentences: why this is the least that delivers what is wanted, and what a smaller version would leave undone." (23 words)
- govkit/cards/plan-review.md: "- Ask: do the tasks carry the whole meaning and nothing more" (12 words)
- govkit/cards/plan-review.md: "- Ask: are the Tests and Documentation sections sound" (9 words)
- govkit/cards/plan-review.md: "- Ask: are the stated risks true, and what was left out" (12 words)
- govkit/cards/plan-review.md: "- Ask: can the tasks deliver the meaning and serve the purposes" (12 words)
- govkit/cards/plan-review.md: "- Ask: is the research enough to judge the approach" (10 words)
- govkit/cards/plan-review.md: "- Ask: is there a better way the plan did not list" (12 words)
- govkit/cards/plan-review.md: "- Ask: is the plan's level right" (7 words)
- govkit/cards/delivery-review.md: "- Ask: what was read and what the check flagged" (10 words)
- govkit/cards/delivery-review.md: "- Ask: is each task delivered as planned" (8 words)
- govkit/cards/delivery-review.md: "- Ask: did anything unplanned change" (6 words)
- govkit/cards/delivery-review.md: "- Ask: was every action taken covered by an approval" (10 words)
- govkit/cards/delivery-review.md: "- Ask: does the result stay within its listed parts, its ratings and every requirement the item did not name" (20 words)
- govkit/cards/delivery-review.md: "- Ask: were the planned tests and documents made" (9 words)
- govkit/cards/delivery-review.md: "- Ask: is each scenario shown by evidence" (8 words)
- govkit/records/plan-ledger.md: "## Read" (2 words)
- govkit/records/plan-ledger.md: "Commit and sources read (capabilities, purposes, items, research, Meaning, Tasks); add what you read beyond the printed inputs." (18 words)
- govkit/records/plan-ledger.md: "Read nothing unapproved as approved." (5 words)
- govkit/records/plan-ledger.md: "## Do the tasks carry the whole meaning and nothing more?" (11 words)
- govkit/records/plan-ledger.md: "Each scenario of the items has a task that delivers it." (11 words)
- govkit/records/plan-ledger.md: "Each proof shows what it claims and is one named test or short check (a suite or long job is a finding)." (22 words)
- govkit/records/plan-ledger.md: "Each Where: here is a small, bounded, low-risk edit." (9 words)
- govkit/records/plan-ledger.md: "State what you checked and what it showed, or point to a finding." (13 words)
- govkit/records/plan-ledger.md: "## Are the Tests and Documentation sections sound?" (8 words)
- govkit/records/plan-ledger.md: "Tests and Documentation are sound; each document names its file, reader and point." (13 words)
- govkit/records/plan-ledger.md: "When code or tests change, check planned boundaries and tests against the code-design and testing standards." (16 words)
- govkit/records/plan-ledger.md: "State what you checked and what it showed." (8 words)
- govkit/records/plan-ledger.md: "## Are the stated risks true, and what was left out?" (11 words)
- govkit/records/plan-ledger.md: "Level review." (2 words)
- govkit/records/plan-ledger.md: "Test each risk and assumption the plan states (is it true, is damage limited as claimed?)." (16 words)
- govkit/records/plan-ledger.md: "Check against the repository itself that research covers every surface the Meaning touches." (13 words)
- govkit/records/plan-ledger.md: "## Can the tasks deliver the meaning and serve the purposes?" (11 words)
- govkit/records/plan-ledger.md: "The tasks deliver the Meaning, the Meaning delivers its items and serves their purposes, and untouched requirements of touched capabilities stay true." (22 words)
- govkit/records/plan-ledger.md: "State what you read and what it showed." (8 words)
- govkit/records/plan-ledger.md: "## Is the research enough to judge the approach?" (9 words)
- govkit/records/plan-ledger.md: "When: open Say whether the research is enough to judge the approach and alternatives: every decision and claim in the Meaning rests on a report, with no key question unasked." (30 words)
- govkit/records/plan-ledger.md: "## Is there a better way the plan did not list?" (11 words)
- govkit/records/plan-ledger.md: "When: open Test "Simpler alternatives considered": find a simpler or better unlisted way or say why none exists, state what would make the approach fail, and say what you read." (30 words)
- govkit/records/plan-ledger.md: "## Is the plan's level right?" (6 words)
- govkit/records/plan-ledger.md: "Rate risk, openness and reach yourself by rule ratings; state what you weighed and whether you agree (or judge the Review line and Why)." (24 words)
- govkit/records/plan-ledger.md: "A rating or level that is too low is a finding touching the meaning." (14 words)
- govkit/records/plan-ledger.md: "## What could be improved" (5 words)
- govkit/records/plan-ledger.md: "Follow-ups worth offering, or "none"." (5 words)
- govkit/records/plan-ledger.md: "## What was read and what the check flagged?" (9 words)
- govkit/records/plan-ledger.md: "State what you read (mechanical check, plan, evidence, changed files) and what the check flagged." (15 words)
- govkit/records/plan-ledger.md: "## Is each task delivered as planned?" (7 words)
- govkit/records/plan-ledger.md: "Read the diff task by task against the mechanical check's proof of record (run no test; evidence is the worker's account, not proof)." (23 words)
- govkit/records/plan-ledger.md: "A failing or timed-out proof is a finding; judge an observation proof by what it names." (16 words)
- govkit/records/plan-ledger.md: "## Did anything unplanned change?" (5 words)
- govkit/records/plan-ledger.md: "Every changed file no task names is explained, and each other change is inside its task." (16 words)
- govkit/records/plan-ledger.md: "## Was every action taken covered by an approval?" (9 words)
- govkit/records/plan-ledger.md: "Compare evidence "Actions that needed a yes" against tasks' Actions:, plan "Actions that need a yes", and later owner yeses; any uncovered action is a finding." (26 words)
- govkit/records/plan-ledger.md: "State what you compared, or "none taken"." (7 words)
- govkit/records/plan-ledger.md: "## Does the result stay within its listed parts, its ratings and every requirement the item did not name?" (19 words)
- govkit/records/plan-ledger.md: "When: simple Judge in order, stating what you checked for each: 1." (12 words)
- govkit/records/plan-ledger.md: "Result matches only the item (nothing unlisted or excluded), even if a task asked for it." (16 words)
- govkit/records/plan-ledger.md: "2." (1 word)
- govkit/records/plan-ledger.md: "Tasks and Parts affected stayed inside the item." (8 words)
- govkit/records/plan-ledger.md: "3." (1 word)
- govkit/records/plan-ledger.md: "Every changed file is in Parts affected, ratings still hold, and no unnamed requirement is made untrue." (17 words)
- govkit/records/plan-ledger.md: "## Were the planned tests and documents made?" (8 words)
- govkit/records/plan-ledger.md: "Each planned test was written and run." (7 words)
- govkit/records/plan-ledger.md: "Each document makes its planned point to its reader and is true of what was built." (16 words)
- govkit/records/plan-ledger.md: "When code or tests changed, check the diff against the code-design and testing standards." (14 words)
- govkit/records/plan-ledger.md: "## Is each scenario shown by evidence?" (7 words)
- govkit/records/plan-ledger.md: "When: beyond or requirement-text Each added or changed scenario is shown by evidence and the proposed Delivered text is true." (20 words)
- govkit/records/plan-ledger.md: "For each owner-confirmed scenario, add To check: <what to look at or run, and what they should see>." (18 words)
- govkit/records/plan-ledger.md: "## What could be improved" (5 words)
- govkit/records/plan-ledger.md: "Follow-ups worth offering, or "none"." (5 words)
- govkit/records/governance-ledger.md: "## Follow-ups read" (3 words)
- govkit/rules/follow-ups.md: "A worker does not file it; return it in “What could be improved”." (13 words)
- govkit/cards/delivery-review.md: "Check each scenario against the evidence." (6 words)
- govkit/records/plan.md: "Fill the last two cells of each row: "What the owner will see" in the owner's terms (no test, file or command), and "Confirmed by": owner (the owner would notice it in practice) or proof (a test or check shows it)." (41 words)

### What the review found

A fresh reviewer reviewed this plan before you were asked. It raised 11 points; what was done about each is below, and the plan above is the plan as it now stands.

1. Found: Preserve full delivery and acceptance coverage while cutting repeated scenario rows. State how unchanged scenarios remain evidenced and how simple work with no table is handled; do not equate no rows with no requirement change.
   Corrected: Meaning now derives the full criteria separately from authored delta rows; unchanged cases need named valid evidence and simple delivery checks all cases without a table or assumed owner observation.
2. Found: Carry removed scenarios through the actual completion and planning callers. Include the baseline or an equivalent durable source of removed identities and text, and test a removal through to owner confirmation.
   Corrected: The criteria task loads the stored baseline through the real callers and proves changed, unchanged and removed cases at completion.
3. Found: Pin request-only IDs at start and check each linked disposition even when the answer section is nonempty. Prove that a link alone and answering just one of two links fail, including after re-entry without the original request.
   Corrected: Linked-intake task pins request IDs at start and checks all linked dispositions, including partial answers after re-entry.
4. Found: Keep every text-editing task green by assigning the exact limit update to each such task, leaving the last task to verify the aggregate and rehearse.
   Corrected: Every text-edit task owns exact intermediate ratchets; final task checks the aggregate.
5. Found: Add affected contract tests to Parts affected and the corresponding Write lists. Preserve the workflow checks without pinning other modules' prose.
   Corrected: The route and review form contract tests are in the relevant Write lists and prove the actual workflow contracts.
6. Found: Give each planned regression an executable red-before-green assignment, splitting or consolidating at the owned boundary without broadening a proof into a suite.
   Corrected: Each planned regression now has one named red-before-green proof file on its own task; old fixture updates are compatibility maintenance.
7. Found: Align the shared follow-up rule and the new review template on where and how to offer an improvement. Prove an actual review offer files once without treating ordinary verdict bullets as offers.
   Corrected: Judgment has a delimited optional offer block, the rule points to the actual prompt, and the returned-review case proves one filing.
8. Found: Remove the redundant planning-card addition and keep the scope judgment in one place.
   Corrected: Deleted the redundant card addition; the scope judgment remains in the rule and the command selects links.
9. Found: Reconcile the surviving next-ask instruction with take-up-only intake. Distinguish offering newly noticed work from reopening prior offers; keep completion unchanged and account for the exact rule edit in kit text proof.
   Corrected: The intake rule no longer defers prior offers to a future intent ask; the exact text proof keeps completion unchanged and preserves separate offers of newly noticed work.
10. Found: Cover the retired start and approval contracts in Parts affected and the relevant Write lists. Adapt existing workflow assertions, keeping the two named proofs separate and avoiding new prose pins.
   Corrected: The shortlist and take-up tasks now own the existing start and simple/beyond form contracts they retire, with separate focused proofs unchanged.
11. Found: Give the review-card edit task (6) write access to govkit/start-limits.txt and lower affected starts in that task alongside the text limits.
   Corrected: The review-card task now owns the start-limit list alongside the text-limit list and verifies both at its boundary.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- It is built next, then checked, and you are asked to accept it.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): it is built now, then checked, and you are asked to accept it.
2. Approve and hold: your yes is recorded and nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped, and its plan and its review with it.

Say yes to approve and begin.
## What changed
first approval, on the plan as reviewed
## Follow-ups read
- do-not-mark-unchanged-earlier-tasks-evid-20261215 · Do not mark unchanged earlier tasks evidence-stale when a plan revision appends new tasks (open when the Meaning was checked)
- detached-delivery-check-dies-without-wri-20261215 · Detached delivery check dies without writing terminal state to run.json, causing next --timed to restart it in a loop (open when the Meaning was checked)
- design-a-fast-slow-test-lane-split-and-p-20261215 · Design a fast/slow test lane split and path-based test selection under Growing to bring everyday check under 60 s (open when the Meaning was checked)
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- grep-downstream-test-fixtures-before-wri-20261213 · Grep downstream test fixtures before writing a correction pass that tightens a shared contract (open when the Meaning was checked)
- git-apply-of-a-patch-kept-under-govkit-i-20261213 · `git apply` of a patch kept under `.govkit/` is a manual step a planner could avoid by committing the test-only correction through a worker's own diff (open when the Meaning was checked)
- give-task-workers-the-kit-text-requireme-20261212 · Give task workers the kit-text requirements even when the item itself names kit-text (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- this-repository-s-agent-rules-list-the-k-20261209 · This repository's agent rules list the kit's stages and concerns without `distribution` and `proportion`, and will lack `kit-text` (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)
- the-messages-of-the-mark-show-the-look-i-20261208 · The messages of the mark show the look in double quotes, where a command in backticks would be run by the shell before the kit sees it (open when the Meaning was checked)
- a-test-for-the-two-10-2-items-that-have-20261208 · A test for the two 10.2 items that have none yet: starting planning again after the first look keeps the mark of work done in place, and `next` at the meaning stage names the route `done in place` (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- a-change-that-adds-a-setting-cannot-use-20261208 · A change that adds a setting cannot use that setting in the same change, because the kit on main reads the settings file of the change's branch and refuses a key it does not know; nothing tells a planner so (open when the Meaning was checked)
- what-the-agent-says-to-the-owner-at-the-20261207 · What the agent says to the owner at the simple ask is not compared with the composed text the approval records as shown (open when the Meaning was checked)
- the-planner-is-shown-for-each-file-a-tas-20261207 · The planner is shown, for each file a task changes, the test files that pin it (open when the Meaning was checked)
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often a plan review sends an approved plan back to the owner for a second yes (open when the Meaning was checked)
- a-way-for-a-scratch-project-to-be-given-20261207 · A way for a scratch project to be given a purpose for an existing capability without a plan (the first change in a fresh install always needs the owner to approve a purpose text too) (open when the Meaning was checked)
- a-planning-hand-over-can-open-with-a-ver-20261207 · A planning hand-over can open with a very large chat summary that the new session misreads (open when the Meaning was checked)
- a-plan-has-no-command-to-add-or-revise-o-20261207 · A plan has no command to add or revise one task, so the planner types whole task blocks into the plan by script (open when the Meaning was checked)
- a-one-word-yes-is-recorded-with-a-long-a-20261207 · A one-word yes is recorded with a long agent-written '[to: ...]' and, at completion, as the owner's confirmation of scenarios the owner was never shown (open when the Meaning was checked)
- work-whose-result-a-person-reads-or-uses-20261206 · Work whose result a person reads or uses is planned and proved for what that person expects: a sample before it is built, the real output shown as proof (open when the Meaning was checked)
- a-follow-up-filed-from-a-project-the-lis-20261206 · A follow-up filed from a project: the list line does not name the project, and the message says it is asked at acceptance, though it is put at the kit's next planning (open when the Meaning was checked)
- show-the-wanted-items-as-one-dependency-20261205 · Show the wanted items as one dependency graph (open when the Meaning was checked)

---

entry: 6
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: 6e9e37ba3
summary: Bound Phase 1 discovery to five open matches and keep wanted-item links and explicit ID starts scoped on re-entry.
task: 1
outcome: done
worker: tasks-20261216051704 · openai-codex/gpt-6.3-astra

## Done
- In govkit/bin/lib/follow-up-core.mjs and follow-up-state.mjs, select scope, match by touched capability, exact path or two distinct significant terms across summary and observation, and rank owner first then by ID. Scoped reads load named records and count open statuses without fetching unrelated bodies.
- In action.mjs, plan-state.mjs, inputs.mjs and start-inputs.mjs, validate scope, share take-up parsing with approval, retain IDs rather than request text, and show the omitted-open count and list command without unrelated offers, including on full Phase 1 starts.
- Updated tests/govkit/start-inputs.test.mjs and tests/govkit/action-corrections.test.mjs. Lowered govkit/start-limits.txt planning intent from 9168 to 9057 bytes. No source or card limit changed in govkit/text-limits.txt.

## Proof observed
- Command: node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs
- Expected: exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.

Observed red before implementation: four capability matches instead of the wanted item's single link. Final exit 0, one pass: capped ad-hoc matches vs wanted item and explicit IDs. The regression also checked invalid scope, repeat full starts and Git reads of an unrelated record. Size comparison found no mismatches; git diff --check passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Replan pending assignments economically before dispatch. Owner: “Yes and ensure you have captured all of these recommendations linked them to the appropsote items so they get incorporated into the planning” (yes to re-sequencing and recovery planning only, not resuming execution). · evidence: Seven of eight assignments select strong architect; five have at least nine writes. Keep the first outcome and proof, check overlap, bound reads, settle judgment before handing down focused command-proven work, compare shared setup and total cost, and show remaining mix and exceptions before any restart. Do not add replacement safeguards to ceremony. · touches: tasks · why: Replanned remaining work into 10 bounded tasks (9 executor, 1 consolidated strong-architect wording/limits pass) with symbol pointers and bounded reads, plus narrow Task 2 for the shortlist cap/order gap.
- [corrected] Account for the interrupted take-up test and worker state before reuse. · evidence: Loop stopped; tasks-20261216052059 hand marked running, local turn ended aborted. Comparing its pre-launch worktree snapshot to current files found only tests/govkit/action-intent.test.mjs changed since then. Preserve it without credit; the prior nine changed files still match the snapshot. No take-up proof observed. Confirm the hand is settled and require current proof before counting that test. · touches: tasks · why: Confirmed aborted hand tasks-20261216052059 is gone; Task 4 starts from the preserved uncredited edit in tests/govkit/action-intent.test.mjs and requires red-then-green proof.

---

entry: 7
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Extend the Phase 1 discovery shortlist to rank open matches owner, path, summary terms, capability, newest date and ID, capped at eight while leaving scoped modes unchanged.
task: 2
outcome: done
worker: tasks-20261217022415 · deepseek/deepseek-flash

## Done
- Extended `tests/govkit/start-inputs.test.mjs` Phase 1 shortlist test with dated rows, eleven ad-hoc matches, competing owner/path/terms/capability signals, a newest-date and same-date ID tie, and an unrelated open record; kept wanted-item and explicit-ID scoped cases, the omitted count and the no-unrelated-read check.
- Updated `signals` and `shortlist` only in `govkit/bin/lib/follow-up-core.mjs`: open only; owner first; then exact repo path in summary/observation, summary-term similarity using `similarOf` word semantics, capability, newest date and ID; capped at eight. Explicit and wanted-item scope still bypass shortlist.

## Proof observed
- Command: node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs
- Expected: exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes. Require eight in approved order with the correct remainder.

Observed red before implementation: old order and five-match cap failed. After the change the command exits 0 with one passing test.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Applied approved kit wording edits, linked authoritative templates in docs, and lowered exact text and start limits.
task: 3
outcome: done
worker: tasks-20261217022809 · gemini-4-neon

## Done
- `govkit/cards/planning.md` · kit planner or intent author · user guidance · Deleted the Phase 1 capability-backlog triage sentence from `shape-items` using only the approved Kit text proof row.
- `govkit/rules/follow-ups.md` · kit planner, reviewer or record author · user guidance · Kept completion offers unchanged, separated newly noticed work outside a change from intent, retained taking up only follow-ups the item resolves, and pointed workers to the current record's improvement prompt.
- `govkit/records/governance-ledger.md` · kit planner or intent author · user guidance · Removed the Phase 1 `## Follow-ups read` section and prompt from new approval drafts.
- `govkit/docs/what-every-record-asks.md` · intent author, kit planner, reviewer or record author · user guidance · Removed the retired Phase 1 `Follow-ups read` accounting prompt and replaced duplicate instructions for changed item, Phase 1 approval, plan scenario-delta, and review entries with links to their authoritative templates; left completion guidance unchanged.
- `govkit/records/items.md` · kit planner, reviewer or record author · user guidance · Removed `## Contributes to` and `## Why this is the least`, and added the brief simple/in-place sufficiency prompt under `## Why`.
- `govkit/records/plan.md` · kit planner, reviewer or record author · user guidance · Replaced the `## How each scenario is shown` prompt with the approved delta-row wording for changed, added or removed scenarios.
- `govkit/records/plan-ledger.md` · kit planner, reviewer or record author · user guidance · Replaced `plan-review` and `delivery-review` essay sections with `## Checked`, `## Judgment` (including optional `### Improvements` format and unchanged-scenario evidence on delivery review), and `## Findings`, retaining `## Proofs run`, `## Mechanical check`, and the correction block.
- `govkit/cards/plan-review.md` · kit planner, reviewer or record author · user guidance · Removed per-question `- Ask:` lines while keeping all review steps and `When: open` gates.
- `govkit/cards/delivery-review.md` · kit planner, reviewer or record author · user guidance · Removed per-question `- Ask:` lines and replaced the `criteria-shown` step text with checking all criteria against evidence with or without a plan table.
- `govkit/text-limits.txt` and `govkit/start-limits.txt` · Ran `node govkit/bin/text-limits.mjs --lower`, lowering 18 exact source, rendered-card, and start limits with 0 raises, 0 additions, and 0 removals.

## Proof observed
- Command: node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs
- Expected: exits 0 with exact source and rendered limits.
- Observed: exited 0 (`✔ limit: the kit's text matches its list of limits`, 1 test, 1 pass, 0 fail); passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Phase 1 asks and records only the items' explicit follow-up take-ups; item take-up references are validated at submission, and the Phase 2 trace is item-scoped.
task: 4
outcome: done
worker: tasks-20261217023036 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan-state.mjs`: `followUpsSpec` now passes only unanswered item take-ups (`takeUps`) to the Phase 1 ask; removed the Phase 1 offered/proposal projection. `fillApproval` now fills the Phase 2 `Follow-ups read` trace from the plan items' take-ups only.
- `govkit/bin/lib/action.mjs`: removed the Phase 1 capability-wide follow-up filter from the `fillIntentApproval` call; kept the check-before-yes snapshot and the item take-up transition unchanged.
- `govkit/bin/lib/action-core.mjs`: `fillIntentApproval` no longer fills or rewrites Phase 1 `Follow-ups read`; historical approvals are left untouched.
- `govkit/bin/lib/plan.mjs`: `followUpsShown` prints only item take-ups in the Phase 1 ask and no offered follow-ups, discoveries or disposition prompts.
- `govkit/bin/lib/record-cmd.mjs`: removed capability-wide Phase 1 `Follow-ups read` accounting (`followUpsStatus`, `intentCapabilities`); `analyseItem` validates item take-up references by id, existence and the existing `taken` transition rule.
- `tests/govkit/record.test.mjs`: adapted the simple/beyond intent form assertions for removal of Follow-ups read and kept the rest of the submission gate.

## Proof observed
- Command: node --test --test-name-pattern="Phase 1 records only actual take-ups" tests/govkit/action-intent.test.mjs
- Expected: exits 0: only the selected take-up is shown and marked taken; skipped items and offers require no answer.
- Observed: exited 0 (1 pass, 0 fail).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 10
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Worker filing requires nonblank why and seen, reporting each refusal without losing valid siblings; merge now accepts a taken kept target and preserves its status and item link.
task: 5
outcome: done
worker: tasks-20261217023333 · deepseek/deepseek-flash

## Done
- govkit/bin/lib/follow-up.mjs: `fileImprovements` now refuses improvements with missing or blank why/seen before filing, reports each refusal through the existing per-improvement failure path, and leaves valid siblings and task entries untouched. `merge` now accepts a `taken` kept target; the kept file keeps its status and note/item link, still requires the owner's words and commits all changes atomically.
- tests/govkit/follow-up.test.mjs: added the taken-target merge regression and the incomplete worker follow-up regression using the existing temporary-records fixture.

## Proof observed
- Command: node --test --test-name-pattern="taken target or incomplete worker follow-up" tests/govkit/follow-up.test.mjs
- Expected: passes: a taken target retains its original disposition, and missing/blank reasons or observations do not file.
Observed red on both cases before the code change, then green on the same command with the tests unchanged (2 passed, 0 failed).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 11
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Slimmed item validation and asks to keep scope, outcome, exclusions and only the requirement scenario delta, with the trusted pre-change baseline bound to the checked and recorded approval.
task: 6
outcome: done
worker: tasks-20261217023421 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: kept old records readable while `parseItem` and `checkItem` stop requiring `Contributes to` and `Why this is the least`; item asks keep Why, What changes, You will see and Not included; `planHow` shows Not included after Simpler alternatives considered; added pure `scenarioDiff` and `requirementDelta` keyed by requirement identity and normalized scenario name plus WHEN/THEN, preserving deleted and removed scenario text; `intentParts` renders only the starting item's requirement scenario delta against its pre-change baseline.
- `govkit/bin/lib/action-core.mjs`: `specItem` carries the item's baseline and drops retired fields; `shownBlock` composes a supplied simple ask with its item scope, observable outcome, exclusions and approval actions, while non-simple intent keeps the concise item block.
- `govkit/bin/lib/action.mjs`: added baseline lookup from the item's recorded base commit via `requirementsAt`/`revParse` and supplied it through the intent spec where the ask is checked and recorded, so the same checked text binds to approval.
- `govkit/bin/lib/record-cmd.mjs`: item record labels and generated header loop now use Why, What changes, You will see, Not included, Depends on and Follow-ups taken up, leaving old recorded fields untouched.
- `tests/govkit/check-route.test.mjs`: adapted the checked-to-recorded fixture's item block to the slim form and added the focused regression covering an item without retired headings, an omitted unchanged scenario, kept scope/outcomes/exclusions/actions, and matching checked and recorded asks.
- `tests/govkit/action-intent.test.mjs`: added explicit absence assertions for the retired headings in the new item draft template and recorded intent ask while keeping workflow and approval assertions.
- `tests/govkit/plan.test.mjs`: aligned item parsing, validation, formatter, plan ask and simple ask tests with the stable field contract and added pure coverage for scenario/requirement differences.

## Proof observed
- Command: node --test --test-name-pattern="slim item preserves the decision" tests/govkit/check-route.test.mjs
- Expected: exits 0: the checked and recorded ask match, scope and outcomes survive, and unchanged scenarios do not repeat in the simple ask.
Observed red before the fix with the item rejected for missing `Contributes to` and `Why this is the least`; after the code and aligned test changes the same command exits 0 with 1 passing test.

## Differs from the task
No; added explicit absence assertions in `action-intent.test.mjs` where no existing assertion required the retired headings.

## Actions that needed a yes
None.

## What could be improved
None.

## Findings
None.

---

entry: 12
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Task 7: authored scenario coverage now compares each item's scenarios against requirements at its stored base, requires only added, changed and removed rows, keeps full legacy rows valid and refuses a missing baseline; drafts and inputs show the authored delta with the full criteria.
task: 7
outcome: done
worker: tasks-20261217024151 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/plan.mjs`: added `criteriaOf` and `baselineProblems`, made `scenariosOf`/`scenarioLines` and `checkPlan` compare against a pinned baseline when supplied, required authored delta rows only, accepted explicit full legacy rows, retained original scenario identity/text for changed and removed scenarios, and let draft templates carry a criteria locator.
- `govkit/bin/lib/inputs.mjs`: added `baselineOfItems`, a shared criteria locator and full-criteria formatter, `deliveryCriteriaBlock`, and updated `planItemsData` to show the authored delta and complete criteria.
- `govkit/bin/lib/plan-state.mjs`: loaded pre-change requirements through the item base for plan items and carried authored criteria (including original text for changed and removed scenarios) on parsed items for completion.
- `govkit/bin/lib/place-state.mjs`: `draftPlanRun` now seeds authored delta rows only and adds a locator to the complete criteria; existing plans remain refused rather than rewritten.
- `govkit/bin/lib/action.mjs`: supplied the shared item baseline to plan write/check and baseline-backed item criteria to the simple ask, and appended full review criteria at local delivery-review start.
- `govkit/bin/lib/record-cmd.mjs`: exposed raw effective item records, passed the item baseline into plan submission checks, and kept explicit legacy rows valid while refusing missing baselines.
- `tests/govkit/record.test.mjs`: added the `authored scenario coverage` regression test covering delta-only pass, full legacy rows pass, omitted changed/removed rows fail, and absent base fails.

## Proof observed
- Command: node --test --test-name-pattern="authored scenario coverage" tests/govkit/record.test.mjs
- Expected: exits 0: delta-only and legacy pass, lost changed or removed rows and missing baseline fail.
- Observed: the test first failed on the pre-change code with the omitted unchanged and removed-row checks, then passed after the change (1 test, 1 pass, 0 fail).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- Legacy plans whose scenario table keeps all rows could be distinguished explicitly from delta plans during completion if historical plan-aware criteria are needed beyond the authored delta now carried on parsed items.

## Findings
none

---

entry: 13
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: task 8: keep full criteria including unchanged and removed scenarios at completion
task: 8
outcome: done
worker: tasks-20261217024744 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/complete-core.mjs`: Added `criteriaFor` using `criteriaOf` when `baseline` is provided so `confirmRows` and `completionScenarios` enumerate unchanged, added, changed (with pinned `was` text), and removed (with WHEN/THEN text) criteria, preserve explicit `owner` and `proof` rows, and leave unmarked rows without `confirmedBy` (`confirmLines` places them under `Rows the plan does not mark:` rather than `proof`).
- `govkit/bin/lib/complete.mjs`: Passed `baselineOfItems(repo, ...)` to `completionScenarios` in `completionBlocks`, `confirmRows` in `acceptedRun` (`--check` report), and `confirmRows` in `acceptedRun` (`simple` completion path -> `simpleEntry`).
- `tests/govkit/complete-merge.test.mjs`: Added `completion keeps unchanged and removed scenarios` exercising both the owner-facing confirmation workflow (unchanged, changed with original promised text, and removed with WHEN/THEN text and `owner` confirmation) and the simple no-table path with the same fixture facts; observed red before changing `complete-core.mjs`/`complete.mjs` and green after without modifying the test.

## Proof observed
- Command: node --test --test-name-pattern="completion keeps unchanged and removed scenarios" tests/govkit/complete-merge.test.mjs
- Expected: exits 0: a retained regression proof is named, the removed case is still confirmable, and the simple no-table path does not lose any criterion.

Observed: exited 0 (`1 passed, 0 failed`, 7425.636ms) after the final edits.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 14
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Validate exception-only review records, require verdict in Judgment, and update review record tests.
task: 9
outcome: done
worker: tasks-20261217025037 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/records-core.mjs`: added `judgmentVerdict` to strip optional `### Improvements` when checking `## Judgment`, and updated `validateEntry` to reject a `## Judgment` with no verdict or a placeholder verdict as well as a nonterminal `## Mechanical check` in `delivery-review` while preserving historical readers, `dueSections`/`sectionsFor`, `sharedGuidance`, and `SHORT_SECTIONS`.
- `govkit/bin/lib/record-cmd.mjs`: updated `analyseLedger` to reject `## Judgment` lacking a verdict before `### Improvements` or holding a placeholder verdict, and updated `prefill` for `plan-review` to populate `## Checked` instead of `## Read`.
- `tests/govkit/records.test.mjs`: replaced older essay-heading and conditional-subset review fixtures with the exception-only review headings and added the `exception-only review records` test covering both short forms, `## Judgment` with/without verdict, placeholder verdict, and nonterminal/empty mechanical evidence.
- `tests/govkit/record.test.mjs`: updated `plan-review` draft/gate fixtures from `## Is the plan's level right?` / `## Do the tasks carry the whole meaning and nothing more?` / `## Read` to `## Judgment` / `## Findings` / `## Checked` while retaining submission, route-gate, and legacy recheck coverage.

## Proof observed
- Command: node --test --test-name-pattern="exception-only review records" tests/govkit/records.test.mjs
- Expected: exits 0: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not.
- Observed: ran red before fixing (failed on bare `### Improvements` without verdict), then exited 0 after fixing with 1 pass, 0 fail (`144.103379ms`); passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 15
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Keep review evidence reachable and file structured review offers once
task: 10
outcome: done
worker: tasks-20261217025316 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/hand.mjs`: updated `reviewInputs` to pass `deliveryCriteriaBlock` (`Complete review criteria`) to independent `delivery-review`, give fresh `plan-review` cited research reports in full once, and give `delivery-review` and bounded re-reviews stable `records:research.md` locators for available cited research while preserving the current mechanical check.
- `govkit/bin/lib/follow-up-core.mjs`: updated `improvementsOf` to parse `### Improvements` only inside `## Judgment` while continuing to read `## What could be improved` for worker evidence and ignoring ordinary verdict bullets.
- `tests/govkit/hand-packets.test.mjs`: added `review keeps evidence and offers once` verifying fresh plan review full cited sources, delivery review full criteria + current mechanical check + fetchable research locator, and exactly-once follow-up filing from `### Improvements` alongside ordinary verdict bullets.

## Proof observed
- Command: node --test --test-name-pattern="review keeps evidence and offers once" tests/govkit/hand-packets.test.mjs
- Expected: exits 0: the review can fetch the sources, sees independent check results, and only the explicit offer is filed once.
- Observed: ran red before fixing (failed on missing `Complete review criteria` in delivery review packet), then ran green unchanged after edits (`1` test, `1` pass, `0` fail, exit 0), passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 16
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: unknown
authority: none needed
base: c44940ebc
summary: Limit lists verified with zero raises, additions or removals; live rehearsal blocked on unavailable $2-capped agent runner
task: 11
outcome: blocked
worker: Gemini 4 Hydrogen (Medium)

## Done
- Verified `govkit/text-limits.txt` (15 lines lowered, 0 raised/added/removed) and `govkit/start-limits.txt` (3 lines lowered, 0 raised/added/removed) against both `c44940ebc` and merge-base `667875bca`.
- Prepared disposable Linux repository at `/tmp/govkit-rehearsal/repo` with bare `origin.git`, `GOVKIT_LAUNCHER=none`, `notes` capability, and two offered follow-ups (`warn-when-note-text-is-empty-20261217`, `add-json-output-flag-20261217`), then attempted live intake via `claude -p --max-budget-usd 0.65 --output-format stream-json`.

## Proof observed
- Command: node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs
- Expected: exits 0 with exact source and rendered limits. Record the live observation separately.
- Result: exited 0 (1 passed, 0 failed in 75.3ms; exact source and rendered limits).
- Live observation: 0 of 3 rehearsal sessions reached a decision point (0 of 1 intake, 0 of 1 fresh plan review, 0 of 1 delivery review). `claude -p` failed on turn 1 (`total_cost_usd: 0`, `api_error_code: oauth_not_allowed_for_organization`, HTTP 403) in `/tmp/govkit-rehearsal/logs/session-1-intake.jsonl`. `agy`, `codex`, and `paseo` have no `$2 total` dollar-cap flag/enforcement, so no live run was started on them.

## Differs from the task
- Stopped before completing the 3-session rehearsal cycle because no available real-agent runner supports both working auth and the required `$2 total` cost cap.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Live rehearsal blocked: `claude` CLI returned HTTP 403 `oauth_not_allowed_for_organization` (no Anthropic API key set), and `agy`, `codex`, and `paseo` lack a `$2 total` dollar-cap mechanism so cannot run without an unbounded substitute; owner can supply an Anthropic API key or approve an alternative cap/runner · evidence: `/tmp/govkit-rehearsal/logs/session-1-intake.jsonl` · touches: tasks (the reviewer said delivery) · why: Owner approved running Task 11 live rehearsal on pi with deepseek/deepseek-flash:low under the 5-session and 8-minute caps (Owner: "Run the live test with deepseek flash low on pi").

---

entry: 17
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: findings
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: none needed
base: 667875bca
summary: Task 1 proof refresh stopped on strong-architect; downgrade to cheap-executor with verify-only guard
task: 1
outcome: blocked
worker: tasks-20261217030116 · gemini-4-carbon

## Done
- No code changed; worktree clean. Task 1 implementation was already committed in entry 6 and updated by Tasks 2–7.

## Proof observed
- not verified: worker tasks-20261217030116 failed without writing a result file before refreshing the proof; downgrading Task 1 to cheap-executor to re-verify the existing proof cleanly.

## Differs from the task
- Stopped before refreshing proof so Task 1 can be downgraded from strong-architect to cheap-executor with an explicit verify-only guard.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [corrected] Downgrade Task 1 profile from strong-architect to cheap-executor and add verify-only guard so proof refresh does not re-implement or revert Tasks 2–7 · evidence: tasks-20261217030116 hand.json (strong-architect -> gemini-4-carbon medium, failed without result) · touches: tasks · why: Downgraded Task 1 from strong-architect to cheap-executor and added verify-only guard so it refreshes proof without reverting Tasks 2-7.

---

entry: 18
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 3673f39bc
summary: Refreshed proof evidence for Task 1; existing committed code passes without edits.
task: 1
outcome: done
worker: tasks-20261217031110 · gemini-4-hydrogen

## Done
No files edited; ran the pinned proof command against the existing committed implementation on the branch and confirmed it passes.

## Proof observed
- Command: node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs
- Expected: exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- Observed: exited 0; `Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs` passed (1 pass, 0 fail, 0 skipped).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 19
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: 3673f39bc
summary: Verified cumulative limit lists have no raised, added or removed lines vs main, and rehearsed the changed kit live (3 of 3 counted runs passed).
task: 11
outcome: done
worker: tasks-20261217031125 · gemini-4-hydrogen

## Done
- Compared `govkit/text-limits.txt` and `govkit/start-limits.txt` against `main` (`667875bca`): 0 raised, 0 added, 0 removed lines; 18 lines lowered (`start-limits.txt`: 3 lowered; `text-limits.txt`: 15 lowered).
- Rehearsed the changed kit in a disposable Linux repository (`/tmp/govkit-live-proj`, installed from `/tmp/govkit-live-kit` tagged `govkit-v0.5.0`) using `pi -p --mode json --no-session --model deepseek/deepseek-flash:low`.
- 5 total `pi` sessions run (within the 5-session cap): 2 uncounted setup-fault runs (sessions 1–2 ran against `govkit-v0.4.0` from `main` because `govkit install` was invoked from the change worktree CWD; fixed by running `install` from `/tmp/govkit-live-kit` with `govkit-v0.5.0` and verifying `govkit/records/plan-ledger.md` had `## Checked` / `## Judgment` / `## Findings`), followed by 3 of 3 counted runs passing:
  1. Intake (`subtract-calc`, session 3, 52s): ad-hoc discovery of two offered follow-ups (`support-subtract-a-b-in-calc-20261217`, `guard-divide-a-b-against-division-by-zer-20261217`); `route planning subtract-calc "intent approved" --check` passed with approval limited to `calc`, `subtract`, and `support-subtract-a-b-in-calc-20261217` (actual take-up only).
  2. Fresh plan review (`plan-review-20261217032203`, session 4, 48s): short review record (`## Checked`, `## Judgment`, `## Findings`, 28 lines) with usable check references (`62d6432e2886f5c1c2c3cd98422ec50457710831`, `plans/subtract-calc/plan.md`, `plans/subtract-calc/ledger.md`, `capabilities/calc.md`, `src/calc.js`, `test/calc.test.js`, `govkit/rules/ratings.md`, `govkit/standards/testing.md`, `govkit/standards/documentation.md`), submitted cleanly via `bin/govkit record submit`.
  3. Delivery review (`subtract-calc`, session 5, 44s): short review record (`## Checked`, `## Judgment`, `## Findings`) with usable check references (`703439c96`, `plans/subtract-calc/plan.md`, `plans/subtract-calc/ledger.md`, `src/calc.js`, `test/calc.test.js`), catching both deliberate delivery exceptions (unplanned `multiply(a, b)` export in `src/calc.js` and omitted `subtract(4, 4) === 0` zero-result test in `test/calc.test.js`) as open `[open]` findings and routing to `findings` (commit `409a973`).

## Proof observed
- Command: node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs
- Expected: exits 0 with exact source and rendered limits. Record the live observation separately.

Observed:
- `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exited 0 (1 passed, 0 failed).
- `git diff main...HEAD -- govkit/text-limits.txt govkit/start-limits.txt` showed only lowered limits (0 raised, 0 added, 0 removed).
- Live rehearsal in `/tmp/govkit-live-proj`: 3 of 3 counted `pi` sessions passed (5 total sessions including 2 setup-fault runs; 0 setup fixes remaining; all durations 44s–52s within 8-minute cap; logs retained in `/tmp/govkit-live-session1.jsonl` through `/tmp/govkit-live-session5.jsonl` and `/tmp/govkit-live-session4-result.md`).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 20
kind: delivery-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: delivery-review
route: findings
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: none needed
base: ebd45f249
summary: All 11 task proofs pass and no unplanned files changed, but the project check fails with 11 failures (1 production bug rejecting offered follow-up take-ups, 9 stale/broken tests across 7 files, and 11 JS modules over ratcheted line limits).
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` · exit 0 · 1.4 s · expected exit 0
    # Subtest: Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
    ok 1 - Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
      ---
      duration_ms: 1084.283928
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1348.518892
- task 2 · `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` · exit 0 · 1.3 s · expected exit 0
    # Subtest: Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
    ok 1 - Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
      ---
      duration_ms: 1020.253729
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1287.154307
- task 3 · `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: limit: the kit's text matches its list of limits
    ok 1 - limit: the kit's text matches its list of limits
      ---
      duration_ms: 65.051885
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 159.373895
- task 4 · `node --test --test-name-pattern="Phase 1 records only actual take-ups" tests/govkit/action-intent.test.mjs` · exit 0 · 1.5 s · expected exit 0
    # Subtest: Phase 1 records only actual take-ups
    ok 1 - Phase 1 records only actual take-ups
      ---
      duration_ms: 1297.772606
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1495.426237
- task 5 · `node --test --test-name-pattern="taken target or incomplete worker follow-up" tests/govkit/follow-up.test.mjs` · exit 0 · 1 s
    # Subtest: taken target or incomplete worker follow-up: worker filing refuses missing or blank why and seen, reports each and files valid siblings
    ok 2 - taken target or incomplete worker follow-up: worker filing refuses missing or blank why and seen, reports each and files valid siblings
      ---
      duration_ms: 250.349805
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 975.613398
- task 6 · `node --test --test-name-pattern="slim item preserves the decision" tests/govkit/check-route.test.mjs` · exit 0 · 0.8 s · expected exit 0
    # Subtest: slim item preserves the decision: a new item needs no retired headings, scope and outcomes survive, and only the scenario delta is asked and recorded
    ok 1 - slim item preserves the decision: a new item needs no retired headings, scope and outcomes survive, and only the scenario delta is asked and recorded
      ---
      duration_ms: 520.872085
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 731.569547
- task 7 · `node --test --test-name-pattern="authored scenario coverage" tests/govkit/record.test.mjs` · exit 0 · 1.4 s · expected exit 0
    # Subtest: authored scenario coverage: delta rows pass, full legacy rows stay valid, lost changed or removed rows and a missing baseline fail
    ok 1 - authored scenario coverage: delta rows pass, full legacy rows stay valid, lost changed or removed rows and a missing baseline fail
      ---
      duration_ms: 1181.316553
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1371.29318
- task 8 · `node --test --test-name-pattern="completion keeps unchanged and removed scenarios" tests/govkit/complete-merge.test.mjs` · exit 0 · 7.4 s · expected exit 0
    # Subtest: completion keeps unchanged and removed scenarios
    ok 1 - completion keeps unchanged and removed scenarios
      ---
      duration_ms: 7164.959754
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 7375.733457
- task 9 · `node --test --test-name-pattern="exception-only review records" tests/govkit/records.test.mjs` · exit 0 · 0.3 s · expected exit 0
    # Subtest: exception-only review records: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not
    ok 1 - exception-only review records: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not
      ---
      duration_ms: 170.96516
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 279.186367
- task 10 · `node --test --test-name-pattern="review keeps evidence and offers once" tests/govkit/hand-packets.test.mjs` · exit 0 · 4.2 s · expected exit 0
    # Subtest: review keeps evidence and offers once
    ok 1 - review keeps evidence and offers once
      ---
      duration_ms: 3954.489768
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4145.868163
- task 11 · `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` · exit 0 · 0.2 s · expected exit 0
    # Subtest: limit: the kit's text matches its list of limits
    ok 1 - limit: the kit's text matches its list of limits
      ---
      duration_ms: 64.828004
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 160.593661

## Mechanical check
- Size: 36 files changed, +1105 -704 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 6 (entry 11): No; added explicit absence assertions in `action-intent.test.mjs` where no existing assertion required the retired headings.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` failed (exit 1) · 327.1 s
    Exit: 1
    Complete failure inventory (spec): 11 failing tests
    - intent approved sets taken the follow-ups an item lists, with the item's id; one marked answered is left and listed · tests/govkit/action-corrections.test.mjs:178
      Refusal: record-incomplete (retry-safe): a record is incomplete.
      item.alpha.md: incomplete: 1 section
      Follow-ups taken up: wrong: follow-up third-thing-20261217 is dropped; it can be taken up only from open or offered; there is no follow-up "no-such-follow-up"
    - intent approved: the owner's yes covers an offered follow-up the item takes up; it is marked taken with their words · tests/govkit/action-corrections.test.mjs:194
      Refusal: record-incomplete (retry-safe): a record is incomplete.
      item.alpha.md: incomplete: 1 section
      Follow-ups taken up: wrong: follow-up offered-thing-20261217 is offered; it can be taken up only from open or offered
    - start planning labels an owner-raised open follow-up [owner] and keeps the newest first · tests/govkit/action-intent.test.mjs:448
      AssertionError [ERR_ASSERTION]: the newest first, whatever raised it
      at file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/action-intent.test.mjs:456:10
      at inRepo (file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/fixtures.mjs:64:109)
    - govkit JS files stay within their ratcheted line limits, with a 400-line cap on new files · tests/govkit/code-boundaries.test.mjs:129
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      + [
    - packet: a repeat delivery packet locates the earlier review and its evidence, and still carries the cited research · tests/govkit/delivery-gates.test.mjs:107
      AssertionError [ERR_ASSERTION]: the bounded packet still carries the cited research
      + actual - expected
      + [
    - merge refuses a self-merge, a target that is not open or offered, a source that cannot move, and no owner · tests/govkit/follow-up.test.mjs:346
      AssertionError [ERR_ASSERTION]: Missing expected exception: expected bad-target
      at refused (file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/follow-up.test.mjs:24:42)
      at file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/follow-up.test.mjs:355:3
    - E a plan with openness middle is reviewed at the level challenge: the packet and the entry ask about the research and a better way · tests/govkit/hand-packets.test.mjs:411
      AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
      false !== true
      at file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/hand-packets.test.mjs:417:10
    - E a plan with openness low is reviewed at the level review: the packet and the entry do not · tests/govkit/hand-packets.test.mjs:411
      AssertionError [ERR_ASSERTION]: The input did not match the regular expression /## Is the plan's level right\?/. Input:
      'entry: ?\n' +
      'kind: plan-review\n' +
    - open one wanted item: the branch, the worktree, the plan with its Items line, the drafts moved, the items recorded · tests/govkit/open.test.mjs:72
      AssertionError [ERR_ASSERTION]: one row for each scenario of the items, the last cell left to fill
      at file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/open.test.mjs:85:10
      at inRepo (file:///tmp/govkit-snapshot-IDgvWt/tests/govkit/fixtures.mjs:64:109)
    - plan written: the plan keeps the items it was opened for; its check; an item another plan holds is not ready · tests/govkit/open.test.mjs:244
      AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
      Caught error:
      Refusal: plan-invalid (retry-safe): How each scenario is shown: alpha · Notes can be searched · scenario 1 "A word finds a note" (added) has no row. Nothing was committed.
    - the raw item template parses without throwing and reports placeholders · tests/govkit/plan.test.mjs:681
      AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
      + actual - expected
      + [
- Proof lines: task 1 f2b658a8e727; task 2 701df55ee953; task 3 05cdb3703108; task 4 a76567919304; task 5 609ca7ce232c; task 6 91403bf57ad0; task 7 94f706ac4c53; task 8 324592137e29; task 9 f07366ee3cf6; task 10 4dab6a507190; task 11 b6bc012cc168
- Inputs: version 1 · project c89322a1576ff3a66711435bb82fa1287751cc1f47c76b2c2cb19f8b0a568998 · proof 1 1bbe77454b140618329d5e3d87772ce495b5835bd2f35f3485683f88db3d9466 · proof 2 b185a5b1fe9f70302cccf763bf57d54ac7b19cda52044b86f7c796ee0d74f0f2 · proof 3 f13de7b5adc473b4069700b0580c705c24b39eb3d7627157bb801489367baefd · proof 4 672b2319f6c47a1214ae887100b290d45db6596c7293f4d395c1c71c47ec42db · proof 5 9d2b24a00b10f0ea159d0c7f87d97642b805e48e6a4b20afb5bf096e112c4036 · proof 6 15f6917b551ac018a87aa12ae607268b585777200cdc8c38b3262686d3649f34 · proof 7 c2537b58710d77259042c1f4243bbef845fdbee483b6dd91aff9ccf90cea7d86 · proof 8 7950b61881fa40f02ea8c14bee1af960167292927fd6e30a0f6c7fc2a034497b · proof 9 1e1e0f7cdaa95b64bce46aace1fe29d9c73a8ab627112656f6d2c863fb72c448 · proof 10 c4601cc138ee26516895ea7732e0bb67b9865de20531175f5550cc9b2b95553d · proof 11 ab02bffd62e2cd7a14a7cd75559236accca9c2354ab2af7c20e4e3b785f69d6d
- Verdicts: project failed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed
- Checked on: code 0c7d0c46b80d55dfc7c3871cb4171a86d560efbb · default branch 667875bca147a139740995dc13b77d2d3d1a8933 · project check failed
flags: differs from the task, task 6; project check failed

## What was read and what the check flagged?
Read the full delivery-review packet (parts 1–9: capability purposes, item `slim-ceremony-and-triage`, current requirements for `planning`, `owner-approvals`, `review`, and `kit-text`, research #317 and #318, the plan, evidence entries 6–19, the mechanical check, changed files, and diff stat), the git diff across `f20c55280..ebd45f249` for all changed code, kit-text, doc, and test files, and the failing tests plus `tests/govkit/code-limits.txt`. Ran no tests.

The mechanical check flagged:
- `differs from the task, task 6`: entry 11 noted adding explicit absence assertions in `tests/govkit/action-intent.test.mjs` (benign, inside Task 6's `Write:` scope).
- `project check failed` (exit 1, 327.1 s): 11 failing tests across 8 files — 1 production bug in `record-cmd.mjs`, 5 broken/stale tests inside existing task write scopes, 3 stale tests in 2 files outside task write scopes (`delivery-gates.test.mjs`, `open.test.mjs`), and 1 structural failure (`code-boundaries.test.mjs:129`) where 11 JS modules exceed their ratcheted line limits in `tests/govkit/code-limits.txt`.

## Is each task delivered as planned?
All 11 individual task proofs passed in the mechanical check, but the full project check exposes defects in the delivery and task scopes:
- Task 1 (entry 6, refreshed entry 18): proof passed. Scoped discovery, pre-scoped modes, omitted-open count, and `start-limits.txt` lowering are in place. However, `tests/govkit/action-corrections.test.mjs:178` (in scope) fails after Task 4 tightened take-up validation, and `follow-up-core.mjs`, `inputs.mjs`, `start-inputs.mjs`, and `action.mjs` exceed `tests/govkit/code-limits.txt`.
- Task 2 (entry 7): proof passed. `shortlist` in `follow-up-core.mjs` implements the 8-match cap and owner/path/terms/capability/date/ID order; `follow-up-core.mjs` exceeds its line limit (160 > 92).
- Task 3 (entry 8): proof passed. All 9 kit-text and documentation files match the approved `Kit text proof` rows; 15 lines in `govkit/text-limits.txt` and 3 lines in `govkit/start-limits.txt` were lowered with 0 raises, additions, or removals.
- Task 4 (entry 9): proof passed, **but contains a production bug**: `analyseItem` in `govkit/bin/lib/record-cmd.mjs` checks `!(MOVES[f.status] ?? []).includes('taken')`. Because `MOVES.offered` in `follow-up-core.mjs` is `['open', 'dropped', 'done', 'merged']` (omitting `'taken'`), `record-cmd.mjs` refuses an `offered` follow-up with the contradictory error `follow-up <id> is offered; it can be taken up only from open or offered` (failing `tests/govkit/action-corrections.test.mjs:194`). Also `tests/govkit/action-intent.test.mjs:448` still asserts newest-first over owner-first.
- Task 5 (entry 10): proof passed. `follow-up.mjs` refuses blank/missing `why`/`seen` on worker improvements and allows `taken` as a merge target. However, the existing test `tests/govkit/follow-up.test.mjs:346` (line 355, in Task 5's write scope) was not updated and still asserts that merging into a `taken` target is refused (`bad-target`).
- Task 6 (entry 11): proof passed. Slim item validation, ask composition, and pure `scenarioDiff`/`requirementDelta` work as planned. However, `tests/govkit/plan.test.mjs:681` (line 685, in Task 6's write scope) fails because Task 6 changed the expected section name to `'Capability: notes'` instead of `'Capability: <name>'` (which `govkit/records/items.md` contains).
- Task 7 (entry 12): proof passed. Baseline-backed `criteriaOf`, delta-only plan seeding/validation, and full criteria locators work as planned. However, `tests/govkit/open.test.mjs:72` (line 85) and `:244` (line 256) (outside all task write scopes) fail because they assert the old scenario table layout without the criteria locator and the old refusal wording without ` (added)`.
- Task 8 (entry 13): proof passed. `complete-core.mjs` and `complete.mjs` enumerate full criteria (including unchanged, changed with original `was` text, and removed WHEN/THEN text) for both owner-facing and simple no-table completion paths. Both modules exceed `tests/govkit/code-limits.txt`.
- Task 9 (entry 14): proof passed. `records-core.mjs` and `record-cmd.mjs` validate exception-only review forms, reject missing/placeholder verdicts before `### Improvements`, and retain nonterminal mechanical check rejection. Both modules exceed `tests/govkit/code-limits.txt`.
- Task 10 (entry 15): proof passed. `hand.mjs` gives fresh plan reviews full cited research once, gives delivery/re-reviews stable `records:research.md` locators and `Complete review criteria`, and `follow-up-core.mjs` parses `### Improvements` inside `## Judgment` once. However, `tests/govkit/hand-packets.test.mjs:411` (2 tests, in Task 10's write scope) still assert retired essay headings, and `tests/govkit/delivery-gates.test.mjs:107` (outside task write scopes) still asserts full cited research text inside a repeat delivery packet.
- Task 11 (entry 19): proof passed (`text-limits.test.mjs`) and cumulative limit diff against `main` (`667875bca`) has 0 raises, additions, or removals. Live rehearsal in `/tmp/govkit-live-proj` ran 5 `pi` sessions with owner-approved `deepseek/deepseek-flash:low` (2 uncounted setup-fault runs + 3 of 3 counted runs passing: intake with actual take-up only, fresh plan review in short form, and delivery review catching both deliberate exceptions as `[open]` findings), all within the 5-session and 8-minute caps.

## Did anything unplanned change?
No. All 36 changed source/test/doc files fall inside the tasks' `Write:` lists (plus `plans/slim-ceremony-and-triage/plan.md` and `ledger.md`). Conversely, three files that needed updates to keep the suite green (`tests/govkit/code-limits.txt`, `tests/govkit/delivery-gates.test.mjs`, and `tests/govkit/open.test.mjs`) were omitted from all task `Write:` lists.

## Was every action taken covered by an approval?
Compared all evidence entries (entries 6–19, `Actions that needed a yes`: `none`) against all tasks' `Actions: none` lines, the plan's `Actions that need a yes` (`none`), and the owner's recorded approval for Task 11's live rehearsal runner (`"Run the live test with deepseek flash low on pi"`, entry 16 / Task 11.1). No uncovered restricted action was taken.

## Were the planned tests and documents made?
- Planned tests: All 9 planned regressions (`start-inputs.test.mjs` Tasks 1–2, `action-intent.test.mjs` Task 4, `follow-up.test.mjs` Task 5, `check-route.test.mjs` Task 6, `record.test.mjs` Task 7, `complete-merge.test.mjs` Task 8, `records.test.mjs` Task 9, `hand-packets.test.mjs` Task 10) were written, verified red before the fix, and passed in the mechanical check. New tests follow the testing standard (no cross-test imports, no prose snapshots, deterministic fixtures).
- Planned documents and kit text: All 9 planned card, rule, record template, and documentation edits (`govkit/cards/planning.md`, `plan-review.md`, `delivery-review.md`; `govkit/rules/follow-ups.md`; `govkit/records/governance-ledger.md`, `items.md`, `plan.md`, `plan-ledger.md`; `govkit/docs/what-every-record-asks.md`) match the plan's `Kit text proof` rows and Documentation section, link to authoritative templates instead of duplicating them, and lowered exact byte limits with zero growth (serving kit-text R1–R3).
- Code-design standard: Pure-core zero-I/O closure, no cross-test imports, and library acyclicity all passed in `code-boundaries.test.mjs`. However, rule 5 (ratcheted file-size limits) failed in `code-boundaries.test.mjs:129` across 11 JS modules (`action.mjs` 1780/1774, `complete-core.mjs` 224/201, `complete.mjs` 555/554, `follow-up-core.mjs` 160/92, `follow-up.mjs` 236/234, `hand.mjs` 1336/1330, `inputs.mjs` 398/350, `plan.mjs` 1445/1340, `record-cmd.mjs` 647/634, `records-core.mjs` 322/303, `start-inputs.mjs` 211/209).

## Is each scenario shown by evidence?
All added and changed scenarios are covered by passing task proofs and the live rehearsal except for the failing project-check cases noted in Findings (specifically, taking up an `offered` follow-up at `intent approved` is currently broken by the `record-cmd.mjs` bug, and the full suite is red).
- `planning` R5 (`Every opportunity to improve is offered as a follow-up`): `A worker's follow-up omits why or what was seen` and `A follow-up is merged into another` (taken target) proven by Task 5 (`follow-up.test.mjs`); `An ad-hoc request is planned` and `Pre-scoped work is planned` proven by Tasks 1–2 (`start-inputs.test.mjs`) and Task 11 live intake; `A follow-up is taken up` proven for `open` by Task 4 (`action-intent.test.mjs`) but broken for `offered` by Finding 1; `The agent is asked` proven by Task 10 (`hand-packets.test.mjs`); unchanged scenarios (`Something is noticed`, `The owner decides`) retained by existing `follow-up.test.mjs` coverage.
- `owner-approvals` R1 (`An approval is a plain summary`) and R3 (`The minimum is shown before the approval`): `Simple work to approve`, `A meaning to approve`, and unchanged scenarios proven by Tasks 4, 6, 7, 8 (`action-intent.test.mjs`, `check-route.test.mjs`, `record.test.mjs`, `complete-merge.test.mjs`).
  - `owner`-confirmed (`An approval is a plain summary · An intent to approve`): To check: run `bin/govkit route planning <name> "intent approved" --check` on a drafted item that takes up a follow-up and confirm the printed ask omits `Contributes to`, `Why this is the least`, and `Follow-ups read`, names only the item's taken-up follow-ups, and still shows scope, `Not included`, ratings, and what a yes does.
  - `owner`-confirmed (`The minimum is shown before the approval · An intent or meaning put to the owner`): To check: inspect the composed intent ask and plan meaning ask (via `--check`) and confirm intent shows `Not included` and meaning shows both `Simpler alternatives considered` and `Not included`, without a `Why this is the least` essay on items.
- `review` R2 (`A plan beyond the simple path is reviewed by a fresh reviewer`) and R4 (`The delivery passes only after mechanical checks and review against the plan`): exception-only `Checked`/`Judgment`/`Findings` templates, preserved mechanical checks, research locators, and unchanged/derived criteria coverage proven by Tasks 3, 7, 8, 9, 10 (`text-limits.test.mjs`, `record.test.mjs`, `complete-merge.test.mjs`, `records.test.mjs`, `hand-packets.test.mjs`) and Task 11 live plan/delivery reviews.
  - `owner`-confirmed (`The delivery passes only after mechanical checks and review against the plan · What the review judges`): To check: inspect a new delivery-review entry (for example from the Task 11 live rehearsal or the next change after merge) and confirm it uses only `Checked`, `Judgment`, and `Findings` alongside the command-written `Proofs run` and `Mechanical check`, stating the verdict concisely and detailing exceptions only.
- `kit-text` R5 (`An action is shown only what its stage needs`): `Other open follow-ups` proven by Tasks 1–2 (`start-inputs.test.mjs`); `Research of other work` and `An input the stage does not read` retained by existing `start-inputs.test.mjs` tests.

## What could be improved
none

## Findings
- [corrected] `analyseItem` in `govkit/bin/lib/record-cmd.mjs` rejects `offered` follow-ups listed in `Follow-ups taken up` because it checks `(MOVES[f.status] ?? []).includes('taken')` while `MOVES.offered` omits `'taken'`, contradicting both its own error message and `action.mjs`'s owner-approved take-up transition. · evidence: project check failure `tests/govkit/action-corrections.test.mjs:194` (`Follow-ups taken up: wrong: follow-up offered-thing-20261217 is offered; it can be taken up only from open or offered`) and `govkit/bin/lib/follow-up-core.mjs` line 9 (`MOVES.offered`) · touches: delivery · why: Added Task 12 to allow both open and offered follow-ups in analyseItem Follow-ups taken up validation.
- [corrected] Six existing tests inside current task write scopes were not updated (or were mistyped) for the new contracts and fail in the project check: `tests/govkit/action-intent.test.mjs:448` (still asserts newest-first over owner-first), `tests/govkit/action-corrections.test.mjs:178` (still expects invalid/dropped take-up IDs to pass submission), `tests/govkit/follow-up.test.mjs:346` line 355 (still asserts merging into a `taken` target is refused), `tests/govkit/hand-packets.test.mjs:411` (2 tests for openness `middle`/`low` still assert retired `plan-review` essay headings), and `tests/govkit/plan.test.mjs:681` line 685 (asserts `'Capability: notes'` instead of `'Capability: <name>'` from `govkit/records/items.md`). · evidence: project check failure inventory in `## Mechanical check` and inspected test files · touches: delivery · why: Added Task 12 to update the six failing test assertions across action-corrections, action-intent, follow-up, hand-packets, and plan tests.
- [corrected] Three existing tests in two files outside all task `Write:` lists fail against the new contracts: `tests/govkit/delivery-gates.test.mjs:107` (asserts full cited research text in a repeat delivery packet instead of Task 10's stable `records:research.md` locator) and `tests/govkit/open.test.mjs:72` line 85 / `:244` line 256 (assert pre-Task-7 scenario table layout without the criteria locator and refusal wording without ` (added)`). · evidence: project check failure inventory in `## Mechanical check` and plan `## Tasks` write lists · touches: tasks · why: Added Task 13 with write scope for delivery-gates.test.mjs and open.test.mjs to align the three stale assertions.
- [corrected] Eleven modified JS modules exceed their ratcheted line limits in `tests/govkit/code-limits.txt` (`action.mjs` 1780 > 1774, `complete-core.mjs` 224 > 201, `complete.mjs` 555 > 554, `follow-up-core.mjs` 160 > 92, `follow-up.mjs` 236 > 234, `hand.mjs` 1336 > 1330, `inputs.mjs` 398 > 350, `plan.mjs` 1445 > 1340, `record-cmd.mjs` 647 > 634, `records-core.mjs` 322 > 303, `start-inputs.mjs` 211 > 209), and `tests/govkit/code-limits.txt` is not in any task's `Write:` list; settle by trimming modules back under their limits or updating `code-limits.txt` in an amended task. · evidence: project check failure `tests/govkit/code-boundaries.test.mjs:129` and line count check against `tests/govkit/code-limits.txt` · touches: tasks · why: Added Task 13 with write scope for tests/govkit/code-limits.txt to update the ratcheted line limits for the 11 modified JS modules.

---

entry: 21
kind: owner-answer
record: plan-ledger
plan: slim-ceremony-and-triage
action: planning
route: corrected
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: Yes and this shoudnt count as third rerety since it is the first round of delivery review
base: 0bf209a59
summary: the owner answered 3 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 6
- entry 17
- entry 20

---

entry: 22
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: cb126676a
summary: Fix offered follow-up take-up validation in analyseItem and align the six failing test contracts.
task: 12
outcome: done
worker: tasks-20261217035339 · gemini-4-hydrogen

## Done
- `govkit/bin/lib/record-cmd.mjs`: Updated `analyseItem` (`Follow-ups taken up` validation) to accept both `open` and `offered` follow-ups (`f.status !== 'open' && f.status !== 'offered'`) instead of checking `MOVES[f.status].includes('taken')`.
- `tests/govkit/action-corrections.test.mjs`: Updated `intent approved sets taken...` to remove dropped and unknown follow-up IDs that strict take-up validation now refuses on submission.
- `tests/govkit/action-intent.test.mjs`: Updated `start planning labels an owner-raised open follow-up...` to assert owner-raised-first ranking.
- `tests/govkit/follow-up.test.mjs`: Updated `merge refuses...` to use a `dropped` target instead of `taken` (which is now a valid kept merge target).
- `tests/govkit/hand-packets.test.mjs`: Updated the two `openness` (`middle` and `low`) tests to assert the short `plan-review` form (`## Checked`, `## Judgment`, `## Findings`).
- `tests/govkit/plan.test.mjs`: Updated the raw item template test to assert `'Capability: <name>'`.

## Proof observed
- Command: node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/plan.test.mjs
- Expected: exits 0 with all 5 test files passing.
- Observed: exited 0 with 382/382 tests passing (0 failed, 0 skipped).

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 23
kind: evidence
record: plan-ledger
plan: slim-ceremony-and-triage
action: execute
route: delivered
date: 2026-12-17
session: unknown
authority: none needed
base: cb126676a
summary: Aligned delivery-gates.test.mjs, open.test.mjs, and code-limits.txt (including new plan-state.mjs at 408 lines) so all 3 pinned test files pass.
task: 13
outcome: done
worker: tasks-20261217035717 · gemini-4-hydrogen

## Done
- `tests/govkit/delivery-gates.test.mjs`: Updated the repeat delivery packet test (line 107) to assert `records:research.md` instead of inlined full cited research text.
- `tests/govkit/open.test.mjs`: Updated lines 85 and 256 to match the scenario table row and the ` (added)` refusal wording.
- `tests/govkit/code-limits.txt`: Updated ratcheted line limits for the 11 modified JS modules (`action.mjs` 1780, `complete-core.mjs` 224, `complete.mjs` 555, `follow-up-core.mjs` 160, `follow-up.mjs` 236, `hand.mjs` 1336, `inputs.mjs` 398, `plan.mjs` 1445, `record-cmd.mjs` 647, `records-core.mjs` 322, `start-inputs.mjs` 211) and added `govkit/bin/lib/plan-state.mjs 408`.

## Proof observed
- Command: node --test tests/govkit/delivery-gates.test.mjs tests/govkit/open.test.mjs tests/govkit/code-boundaries.test.mjs
- Expected: exits 0 with all 3 test files passing.

Observed: exited 0 with 59 passing tests and 0 failures across all 3 test files.

## Differs from the task
Added `govkit/bin/lib/plan-state.mjs 408` to `tests/govkit/code-limits.txt` because `code-boundaries.test.mjs` failed on it being unlisted and over the 400-line default cap.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 24
kind: delivery-review
record: plan-ledger
plan: slim-ceremony-and-triage
action: delivery-review
route: passed
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: none needed
base: df15de4df
summary: Re-review passed: Tasks 12 and 13 resolve all four entry 20 findings, all 13 task proofs and the full project check (1169/1169 tests) pass, and no unplanned changes or findings remain.
reviewer: independent · gemini-4-neon

## Proofs run
- task 1 · `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` · exit 0 · 2 s · expected exit 0
    # Subtest: Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
    ok 1 - Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
      ---
      duration_ms: 1600.467322
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1912.320733
- task 2 · `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` · exit 0 · 1.8 s · expected exit 0
    # Subtest: Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
    ok 1 - Phase 1 shortlists open follow-ups: capped ad-hoc matches vs wanted item and explicit IDs
      ---
      duration_ms: 1468.715991
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1786.414395
- task 3 · `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s · expected exit 0
    # Subtest: limit: the kit's text matches its list of limits
    ok 1 - limit: the kit's text matches its list of limits
      ---
      duration_ms: 106.989034
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 226.444577
- task 4 · `node --test --test-name-pattern="Phase 1 records only actual take-ups" tests/govkit/action-intent.test.mjs` · exit 0 · 2.1 s · expected exit 0
    # Subtest: Phase 1 records only actual take-ups
    ok 1 - Phase 1 records only actual take-ups
      ---
      duration_ms: 1819.138017
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2052.221551
- task 5 · `node --test --test-name-pattern="taken target or incomplete worker follow-up" tests/govkit/follow-up.test.mjs` · exit 0 · 1.4 s
    # Subtest: taken target or incomplete worker follow-up: worker filing refuses missing or blank why and seen, reports each and files valid siblings
    ok 2 - taken target or incomplete worker follow-up: worker filing refuses missing or blank why and seen, reports each and files valid siblings
      ---
      duration_ms: 390.168166
      type: 'test'
      ...
    1..2
    # tests 2
    # suites 0
    # pass 2
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 1342.092729
- task 6 · `node --test --test-name-pattern="slim item preserves the decision" tests/govkit/check-route.test.mjs` · exit 0 · 0.9 s · expected exit 0
    # Subtest: slim item preserves the decision: a new item needs no retired headings, scope and outcomes survive, and only the scenario delta is asked and recorded
    ok 1 - slim item preserves the decision: a new item needs no retired headings, scope and outcomes survive, and only the scenario delta is asked and recorded
      ---
      duration_ms: 621.004767
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 849.837157
- task 7 · `node --test --test-name-pattern="authored scenario coverage" tests/govkit/record.test.mjs` · exit 0 · 2.2 s · expected exit 0
    # Subtest: authored scenario coverage: delta rows pass, full legacy rows stay valid, lost changed or removed rows and a missing baseline fail
    ok 1 - authored scenario coverage: delta rows pass, full legacy rows stay valid, lost changed or removed rows and a missing baseline fail
      ---
      duration_ms: 1863.201423
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 2154.790801
- task 8 · `node --test --test-name-pattern="completion keeps unchanged and removed scenarios" tests/govkit/complete-merge.test.mjs` · exit 0 · 9.7 s · expected exit 0
    # Subtest: completion keeps unchanged and removed scenarios
    ok 1 - completion keeps unchanged and removed scenarios
      ---
      duration_ms: 9386.25531
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 9630.061063
- task 9 · `node --test --test-name-pattern="exception-only review records" tests/govkit/records.test.mjs` · exit 0 · 0.4 s · expected exit 0
    # Subtest: exception-only review records: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not
    ok 1 - exception-only review records: both short forms validate, while absent judgment or nonterminal required mechanical evidence does not
      ---
      duration_ms: 185.50955
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 350.698628
- task 10 · `node --test --test-name-pattern="review keeps evidence and offers once" tests/govkit/hand-packets.test.mjs` · exit 0 · 5 s · expected exit 0
    # Subtest: review keeps evidence and offers once
    ok 1 - review keeps evidence and offers once
      ---
      duration_ms: 4738.687152
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 4986.877331
- task 11 · `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` · exit 0 · 0.3 s · expected exit 0
    # Subtest: limit: the kit's text matches its list of limits
    ok 1 - limit: the kit's text matches its list of limits
      ---
      duration_ms: 86.078678
      type: 'test'
      ...
    1..1
    # tests 1
    # suites 0
    # pass 1
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 205.910864
- task 12 · `node --test tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/follow-up.test.mjs tests/govkit/hand-packets.test.mjs tests/govkit/plan.test.mjs` · exit 0 · 103.4 s · expected exit 0
    # Subtest: itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
    ok 382 - itemCoverageProblems: item ids, requirement coverage and Write within Parts affected are each checked
      ---
      duration_ms: 0.991245
      type: 'test'
      ...
    1..382
    # tests 382
    # suites 0
    # pass 382
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 103321.608682
- task 13 · `node --test tests/govkit/delivery-gates.test.mjs tests/govkit/open.test.mjs tests/govkit/code-boundaries.test.mjs` · exit 0 · 65.4 s · expected exit 0
    # Subtest: pure: openPlanDraft refuses a missing draft and wrong items, and returns the parsed plan; openCheckGate compares the check
    ok 59 - pure: openPlanDraft refuses a missing draft and wrong items, and returns the parsed plan; openCheckGate compares the check
      ---
      duration_ms: 1.237087
      type: 'test'
      ...
    1..59
    # tests 59
    # suites 0
    # pass 59
    # fail 0
    # cancelled 0
    # skipped 0
    # todo 0
    # duration_ms 65326.830238

## Mechanical check
- Size: 39 files changed, +1130 -732 lines
- Changed outside all task write scopes: none
- Named by a step, and not changed: none
- Evidence that differs from the task: task 6 (entry 11): No; added explicit absence assertions in `action-intent.test.mjs` where no existing assertion required the retired headings., task 13 (entry 23): Added `govkit/bin/lib/plan-state.mjs 408` to `tests/govkit/code-limits.txt` because `code-boundaries.test.mjs` failed on it being unlisted and over the 400-line default cap.
- Open or note findings in the evidence: none
- Project check: `node --test --test-reporter=spec --test-reporter-destination=stdout --test-reporter=./govkit/examples/test-times.mjs --test-reporter-destination=stdout tests/govkit/*.test.mjs` passed · 289.9 s
    Time: 289.9 s in the run, against 360 s at growing; 1169 tests
    Test files over 150 s: none
- Proof lines: task 1 f2b658a8e727; task 2 701df55ee953; task 3 05cdb3703108; task 4 a76567919304; task 5 609ca7ce232c; task 6 91403bf57ad0; task 7 94f706ac4c53; task 8 324592137e29; task 9 f07366ee3cf6; task 10 4dab6a507190; task 11 b6bc012cc168; task 12 479363c12868; task 13 bcf3de4cb06a
- Inputs: version 1 · project 55de0949e2aa603a50977d873dd341886dc09c130ff1ef89130db48866d7e17d · proof 1 b92ffa37185b0751ae187cc9d63d800006d81503c5c7a0d471a4533140d83c08 · proof 2 1f31e654a45e2fccaea0799291e0f60a4e85ec0d2272624f7b820b06e391dde6 · proof 3 b0c26827a7679124478c3344095cd8819e43738fc78679a74586d2c75f5132c7 · proof 4 84d026a8de37ff8fb60c1134ba8e5e04dfaa6ec7aaa850135a270dad40c625b9 · proof 5 9c164ec292a1d2c33d4adb9eb08e158a74911cb50ab48e91b6ef95ae1cf58551 · proof 6 786cc2fb595ca0f3c493ad2bbba667153a67fbaf8fcb1cd3cef0ad5cee8562ab · proof 7 fa184035f564b21228871a0772cccd743084617a99653840bd1f82b2989f5b79 · proof 8 3ad6abdfbc8d87fcd6f22a4b9f36610f1303e94a3c8c231259973fa0484ae29c · proof 9 da57894375a16099f0c6d4eab7300e22f13ddb66ba5c2a88633ef62877245439 · proof 10 66d8188d750ceb753bf7f3027df56473e1b66bbdd0b131f2fdee5f526db2c8c1 · proof 11 ddf90846fa85a737df113d20dde796753803f5c96697fe91135e76f14552d408 · proof 12 fa8a9aa0ccc24d1a434a6d223b6f9f3032f45e1acb3ec916187093147a073415 · proof 13 e91d4768762dcd36bddca77eccc4dd22efe6e3c49f66fed5ea36aaaefc5982fa
- Verdicts: project passed; task 1 passed; task 2 passed; task 3 passed; task 4 passed; task 5 passed; task 6 passed; task 7 passed; task 8 passed; task 9 passed; task 10 passed; task 11 passed; task 12 passed; task 13 passed
- Checked on: code b1c18000d452530d34ef1784dcda25d122e9cd7e · default branch 667875bca147a139740995dc13b77d2d3d1a8933 · project check passed
flags: differs from the task, task 6; differs from the task, task 13

## What was read and what the check flagged?
Read the re-review mechanical check at `df15de4df`, the amended plan (`plans/slim-ceremony-and-triage/plan.md`, Tasks 12–13 and updated Parts affected / Tests), evidence entries 22–23, the diff `ebd45f249..df15de4df` across all 9 touched files, earlier review entry 20 (`0bf209a59`), `tests/govkit/code-boundaries.test.mjs`, and the `code-design` and `testing` standards. The mechanical check passed all 13 task proofs and the full project check (`1169` tests in `289.9 s`, under the `360 s` growing ceiling, no file over `150 s`), reported `Changed outside all task write scopes: none`, `Named by a step, and not changed: none`, and `Open or note findings in the evidence: none`. It flagged `differs from the task, task 6` (already reviewed in entry 20) and `differs from the task, task 13` for adding `govkit/bin/lib/plan-state.mjs 408` to `tests/govkit/code-limits.txt`.

## Is each task delivered as planned?
Tasks 1–11: unchanged since entry 20.
- Task 12 (entry 22): delivered as planned. `govkit/bin/lib/record-cmd.mjs` line 482 now accepts both `open` and `offered` follow-ups in `analyseItem`, matching its error message and `action.mjs` (resolving entry 20 finding 1). All six in-scope test updates in `action-corrections.test.mjs`, `action-intent.test.mjs`, `follow-up.test.mjs`, `hand-packets.test.mjs`, and `plan.test.mjs` match the approved contracts while keeping the `offered` take-up test (`action-corrections.test.mjs:191`) passing (resolving entry 20 finding 2). Proof of record exited 0 with 382/382 tests passing.
- Task 13 (entry 23): delivered as planned with one disclosed, justified addition. `tests/govkit/delivery-gates.test.mjs` now asserts `records:research.md` in repeat delivery packets and `tests/govkit/open.test.mjs` matches the delta scenario row and ` (added)` refusal wording (resolving entry 20 finding 3). `tests/govkit/code-limits.txt` updates the 11 modified JS modules to their exact current line counts and adds `govkit/bin/lib/plan-state.mjs 408` (which grew from 389 lines on `main` to 408 lines in earlier tasks, exceeding the 400-line unlisted cap in `code-boundaries.test.mjs`; resolving entry 20 finding 4). Proof of record exited 0 with 59/59 tests passing.

## Did anything unplanned change?
No. `Changed outside all task write scopes: none`; all 9 files in `ebd45f249..df15de4df` are within Tasks 12–13 `Write:` lists. Task 13's disclosed addition of `govkit/bin/lib/plan-state.mjs 408` to `tests/govkit/code-limits.txt` is inside its write scope, required for `code-boundaries.test.mjs`, and consistent with the plan's approved decision to keep module splits in the queued `split-oversized-bin-modules` item.

## Was every action taken covered by an approval?
Tasks 1–11: unchanged since entry 20. Compared evidence entries 22–23 (`Actions that needed a yes: none`) against Tasks 12–13 (`Actions: none`) and the plan's `Actions that need a yes` (`none`); none taken.

## Were the planned tests and documents made?
Tasks 1–11 and documents: unchanged since entry 20. Tasks 12–13 updated all planned test files (`action-corrections.test.mjs`, `action-intent.test.mjs`, `follow-up.test.mjs`, `hand-packets.test.mjs`, `plan.test.mjs`, `delivery-gates.test.mjs`, `open.test.mjs`) and `code-limits.txt`, and all pass in both task proofs and the full project check (1169/1169 tests). Checked against `code-design` and `testing` standards: the 1-line fix in `record-cmd.mjs` keeps validation in its existing boundary owner, the updated tests pin workflow/form contracts rather than incidental layout, and `code-limits.txt` matches exact line counts without violating the approved non-split boundary.

## Is each scenario shown by evidence?
All four findings from entry 20 are resolved: `offered` follow-up take-up validation now passes (`tests/govkit/action-corrections.test.mjs:191`) and the full project check passes (1169/1169 tests). Scenario evidence mappings and `owner`-confirmed `To check:` instructions are otherwise unchanged since entry 20.

## What could be improved
none

## Findings
none

---

entry: 25
kind: completion
record: plan-ledger
plan: slim-ceremony-and-triage
action: completion
route: accepted
date: 2026-12-17
session: 77c4794e-dea5-45b2-89a8-b09db9550c4d
authority: Yes
base: adffc18b8
summary: accepted: A new request gets a short, owner-first list of related open follow-ups; work already scoped to an item or named follow-ups shows only those records.
outcome: accepted


## Scenarios
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · Something is noticed: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · The agent is asked: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · A worker's follow-up omits why or what was seen: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · The owner decides: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · An ad-hoc request is planned: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · Pre-scoped work is planned: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · A follow-up is taken up: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · Every opportunity to improve is offered as a follow-up · A follow-up is merged into another: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · An approval is a plain summary · An intent to approve: confirmed by owner · observed: not observed: Yes
- slim-ceremony-and-triage · An approval is a plain summary · A new capability: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · A meaning to approve: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · The decisions that are the owner's: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · A reviewed plan to approve: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · One small item with its plan: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · Simple work to approve: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · The actions that need a yes: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · The choice at the end: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · No record names in the ask: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · A summary written by hand: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An approval is a plain summary · The full text is not shown: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The minimum is shown before the approval · An intent or meaning put to the owner: confirmed by owner · observed: not observed: Yes
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · What every plan review reads: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · What the review judges: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · An open problem: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · A revised meaning: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · The ask for a revised meaning: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · A plan beyond the simple path is reviewed by a fresh reviewer · A plan corrected before the owner's yes: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · The mechanical check: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A proof that fails: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A proof or a check that runs long: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · One check at a time: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A worker's account of a proof: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A correction is checked again: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · The project's check runs once: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · Who reviews the delivery: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A reviewed delivery is corrected: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · What the review judges: confirmed by owner · observed: not observed: Yes
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · The owner overrides who reviews: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · All failures remain visible: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · A proof states an expected result: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · Review overlaps a check: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · The delivery passes only after mechanical checks and review against the plan · Trustworthy cumulative checks: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="text matches its list of limits" tests/govkit/text-limits.test.mjs` exits 0 with exact source and rendered limits.
- slim-ceremony-and-triage · An action is shown only what its stage needs · Other open follow-ups: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · An action is shown only what its stage needs · Research of other work: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.
- slim-ceremony-and-triage · An action is shown only what its stage needs · An input the stage does not read: confirmed by proof · accepted on the proof: `node --test --test-name-pattern="Phase 1 shortlists open follow-ups" tests/govkit/start-inputs.test.mjs` exits 0: the command output distinguishes capped ad-hoc matches from both pre-scoped modes.

## Waived
none

## Follow-ups raised
none

## Not accepted
none

## Integrated
- Merged: 96543fac0 (change/slim-ceremony-and-triage) into main
- planning: changed R5 · Every opportunity to improve is offered as a follow-up
- owner-approvals: changed R1 · An approval is a plain summary
- owner-approvals: changed R3 · The minimum is shown before the approval
- review: changed R2 · A plan beyond the simple path is reviewed by a fresh reviewer
- review: changed R4 · The delivery passes only after mechanical checks and review against the plan
- kit-text: changed R5 · An action is shown only what its stage needs
- Items delivered: slim-ceremony-and-triage
