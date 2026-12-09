# Plan: kit-text-changes-show-proof

Items: kit-text-changes-show-proof
Risk: middle: a wrong trigger would refuse good plans or miss kit text, but it shows at the next plan check and is undone by a revert.
Openness: middle: how the principles reach the sessions has two workable answers, a check the kit owns or a general project setting.
Reach: high: the plan check, the asks, the start inputs and the worker packets, which every plan passes through, with the plan template, seven dependent code parts, the settings and two documents.

## Executive summary
- When a plan names a card, rule, record template or standard in its parts or tasks, the kit treats it as a kit-text change, whatever capability its items belong to.
- For such a plan the kit gives the kit-text requirements to the planner, the task workers, the plan reviewer and the delivery reviewer, with the rest of their inputs.
- Every plan drafted in this repository has a new section, "Kit text proof": one row per sentence added or removed, saying where the principles put it and why no command or record can hold it.
- The plan check refuses a kit-text plan whose proof is missing, or that changes a kit text file with no row, and names the file.
- Each row holds the sentence's exact text, and the kit refuses a removal it cannot find in the file; from the rows it works out each file's planned size, and your ask shows it in words and as a percent: all kit text now and after with its change, each file's words before and after, and the sentences removed to pay for it with their words; the size limits stay in bytes, out of your sight.
- The three local rules in this repository's settings that ask for the proof in words are removed, as the kit now does their job.
- Not included: checking the proof's judgments by command (the reviewers judge them), and a general setting for other projects to serve their own rules by file.

## Parts affected
- `capabilities/kit-text.md`: gains the two requirements of the item (a change proves each sentence's place; whoever changes kit text is given the requirements) · used by: every reviewer and planner of kit text.
- `govkit/bin/lib/text-size.mjs`: says whether a path is kit text, and gives a file's size on the default branch · used by: the project check, completion, and now the plan check and the inputs.
- `govkit/bin/lib/plan.mjs`: a new condition for the proof section, the proof rows read and checked against the kit text files the plan names, the sizes worked out, and a growth block in the three asks · used by: every plan check and every ask on a plan.
- `govkit/bin/lib/records.mjs`: the new condition is known where sections are made due · used by: drafting and checking every plan.
- `govkit/bin/lib/inputs.mjs`: the kit-text requirements added to the inputs of planning, plan review, execute and delivery review when the plan changes kit text · used by: every `govkit start`.
- `govkit/bin/lib/hand.mjs`: the same requirements added to the review and task packets · used by: every fresh reviewer and task worker.
- `govkit/bin/lib/action.mjs`: passes the new condition where it passes the requirement-text one · used by: every action.
- `govkit/records/plan.md`: the new "Kit text proof" section; the opening prose that no agent is shown is removed · used by: every plan drafted.
- `govkit/text-limits.txt`: the limit of the plan template lowered to its new size · used by: the project check.
- `govkit.yaml`: the three local rules about kit text removed · used by: planning, plan review and delivery review in this repository.
- `govkit/docs/placement.md`: its section on a change that edits the kit says the kit now asks for the proof, checks it and serves the requirements · used by: whoever edits kit text here.
- `govkit/trace.md`: the kit-text rows name what now carries the proof and the served requirements, instead of the removed local rules · used by: whoever checks which part serves which requirement.
- `tests/govkit/`: tests for the trigger, the refusal, the sizes, the ask and the served requirements · used by: the project check.
- Evidence read: research 113 (this change's report on the surfaces and on established practice), and research 102 and 105 to 110 (the audits that found nine plans changed kit text with no proof).

## Actions that need a yes
- none: the work runs on this host and merges under the project's publishing setting.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Trigger | the plan's parts and task steps | a path under the kit's cards, rules, records, standards or preamble, or a folder above them such as `govkit/`, makes it a kit-text plan; only a repository holding `govkit/text-limits.txt` has one |
| Served requirements | inputs of planning, plan review, execute, delivery review; review and task packets | a block "Kit text (this plan changes it)" with the kit-text requirements, left out when an item already belongs to kit-text |
| Proof section | plan template, Meaning | table: File, Change (add or remove), Sentence, Place, Why; drafted in every plan of a project with a size list, answered "not applicable" when no kit text changes |
| Plan check | plan check | refuses: the section missing or "not applicable" on a kit-text plan; a kit text file in parts or steps with no row; a row on a file that is not kit text; a remove row whose text is not in the file on the default branch |
| Sizes and ask | plan check output and the three asks | the ask: all kit text on the default branch in words, now and planned after, with the change as a percent; per file the same; each remove row (file, sentence, words); the check's output keeps bytes |
| Local rules | `govkit.yaml` | the three kit-text rules removed |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/records/plan.md` | remove | Which sections are due follows the way the work goes … outside its item. | none | The template's opening prose, outside its fence: no card, draft or render prints it, so no agent is shown it; the ratings rule and the `When:` lines the command reads hold the same. |
| `govkit/records/plan.md` | add | ## Kit text proof | record template | The proof is a judgment, which lives in a record's template. |
| `govkit/records/plan.md` | add | When: kit-text | record template | The command reads it to draft and require the section. |
| `govkit/records/plan.md` | add | One row for each sentence of kit text the tasks add or remove; a changed sentence is a remove row and an add row. | record template | How to fill the proof; only the planner writing it needs it. |
| `govkit/records/plan.md` | add | Sentence: its exact text, with `\|` for a pipe; a long removal may be its first words … its last words. | record template | The kit sums and finds the text, so it must be exact; the check refuses a removal it cannot find, but nothing can check an added sentence. |
| `govkit/records/plan.md` | add | Place: where the principles of `capabilities/kit-text.md` put it. Why: why no command or record can hold it, or why it goes. | record template | Names the two judgments per row, pointing to the principles rather than copying them. |
| `govkit/records/plan.md` | add | Or "not applicable: no kit text changes". | record template | The answer for a plan that changes no kit text, which the check accepts only then. |
| `govkit/records/plan.md` | add | \| File \| Change \| Sentence \| Place \| Why \| | record template | The shape the command reads the rows from (with its separator and placeholder rows). |

Sizes, counted by hand until the kit does it: `govkit/records/plan.md` 12,204 bytes before; about 1,214 removed and about 560 added, so about 11,550 after, about 650 smaller. No card changes. No other file of kit text changes.

## Simpler alternatives considered
- Keep the three local rules and only add the plan check: the rules never reach the fresh reviewers or the task workers (they are not in the packets), and they reach no plan of another capability in a way the kit checks; this is what failed nine times.
- Serve the requirements only through the items' capabilities, as now: the nine plans that changed kit text belonged to other capabilities, so they would still get nothing.
- Let the kit check the sizes but not ask for rows per sentence: the size limit already stops growth; only the rows let a reviewer tell a needed sentence from a misplaced one.

## Decisions

### How the kit-text requirements reach the sessions
- **Ask:** Should the kit itself decide that a plan changes kit text and serve the requirements, or should this go through a general project setting of rules served by the files a plan touches, as you suggested?
- **Choice:** The kit decides, from the files it already measures for the size limits, and adds the kit-text requirements to the inputs and to the worker packets.
- **Why:** Kit text exists only in this repository, so a general setting would have one user. The proof has to be refused by the plan check, which is the kit's code either way. Rules in the project's settings do not reach fresh reviewers or task workers today, so a setting would need that fixed too. Rules keyed to files are advice in every tool looked at (research 113); here the kit both serves the text and refuses the plan.
- **Rejected:** A general project setting (paths to the rules or requirements served): more to build and document for one user today. It is offered as a follow-up for when a project needs its own rules served by file.

### When the proof section is drafted
- **Choice:** Every plan drafted in a project that keeps a size list for kit text has the section; a plan that changes no kit text answers it "not applicable".
- **Why:** The files are not known when the draft is made, so a section that appeared only once kit files are named would come too late to guide the planner; the check refuses "not applicable" on a plan that does change kit text.
- **Rejected:** Drafting it only when the parts name kit text: it would arrive after the planner had already planned the text.

### How sizes are worked out
- **Choice:** Each row's Sentence holds the exact text (a long removal may be given as its first words … its last words). Before is the file's size on the default branch; the planned size after is before plus the bytes of the added sentences less those removed, found in the file with line breaks and quote marks ignored; a change is a remove row and an add row. The check refuses a remove row it cannot find. The ask calls the size after planned, and shows words, not bytes: words are counted as runs of characters between spaces, and the total is all kit text on the default branch, so the percent says how much the whole grows or shrinks. The limits stay in bytes.
- **Why:** The kit fills in the numbers the planner counted by hand, and a removal it cannot find cannot pay for anything; the real size after the build is still held by the limits at completion.
- **Rejected:** Measuring after the build only: the owner is asked before the build, and the ask must show the growth.

## Risks and assumptions
- Assumes: every task step names its file, so the kit text a plan changes is known from its parts and steps (checked: research 113, the plan check already refuses a step outside the parts).
- Assumes: only this repository keeps a size list for kit text, so installed projects see no new section and no new inputs (checked: research 113, `text-size.mjs` reads `govkit/text-limits.txt`, which installs do not hold).
- Risk: the planned size differs from the real size after the build (line breaks, wording changed during the build) → the ask calls it planned, the size limits at completion still hold the real size, and the delivery reviewer compares the rows with the diff.
- Risk: a plan check that wrongly refuses a plan → it shows at once, names the file, and the trigger is one function with its own tests.
- Risk: the served requirements make every kit-text start longer → only the kit-text requirements are added, about 4 KB once this item's are in, and only to plans that change kit text.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| kit-text-changes-show-proof | A change to kit text proves each sentence's place | A plan that edits a card | A plan that edits a card has a row per sentence, and the kit lists each file's size before and after with the total | proof |
| kit-text-changes-show-proof | A change to kit text proves each sentence's place | The proof is missing | A plan that edits a card with no rows is refused before you are asked, naming the file | proof |
| kit-text-changes-show-proof | A change to kit text proves each sentence's place | The owner is asked | Your ask on a plan that edits kit text shows the total growth, the files with their sizes, and what was removed | owner |
| kit-text-changes-show-proof | A change to kit text proves each sentence's place | The reviews | The reviewers are given the requirements and judge each row; a sentence a command could hold comes back as a finding | proof |
| kit-text-changes-show-proof | Whoever changes kit text is given its requirements | A plan filed under another capability | A plan under another capability that edits a card is planned, built and reviewed with the kit-text requirements in front of each session | proof |
| kit-text-changes-show-proof | Whoever changes kit text is given its requirements | A plan that changes no kit text | A plan that touches no kit text gets no extra text | proof |

## Not included
- Judging the rows by command: the reviewers judge them against the principles.
- A proof for text that commands print.
- A general project setting that serves rules by the files a plan touches (offered as a follow-up).
- Giving the project's other local rules to fresh reviewers and task workers (offered as a follow-up).
- Comparing the estimated sizes with the real sizes by command: the limits at completion hold the real ones.

## Research relied on
- #113: the kit can tell kit text from a plan's parts and steps; project rules and requirements by capability do not reach the fresh reviewers or task workers; rules keyed to files are advice elsewhere, so the refusal must be the kit's.
- #105: nine plans changed kit text with no per-sentence proof, and no review objected to placement or growth.
- #110: prose outside a template's fence is shown to no agent.

## Tasks

### Tests
> Always filled, so that the plan shows tests were considered: "none", with
> the reason (what proves the change instead); or, for each test added or
> changed, the behaviour it protects, the risk that could break it, why this is
> the cheapest test that shows it, and the task that writes it. A test earns its cost: keep it only while it protects a named accepted
> behaviour against a credible regression risk, by the cheapest faithful
> method; prior cost, apparent rigor or test count never justify keeping one.
> A materially expensive group also states its distinct value, when it runs,
> and the condition for narrowing or retiring it (`govkit standard testing`).

- Which paths are kit text, and the sizes worked out from proof rows · a path outside the five folders counted, or a sum off by a remove row · pure functions, tested in memory with no repository · task 1, in `tests/govkit/text-limits.test.mjs`.
- The proof section is drafted and due only where a size list is kept · an installed project suddenly asked for a proof, or this repository not asked · one draft each way from the existing plan fixtures · task 2, in `tests/govkit/plan.test.mjs`.
- The plan check refuses a kit-text plan with no proof, with "not applicable", or with a kit text file that has no row, naming the file; and passes a plan with full rows · the refusal that makes the rule bind silently stops firing, or refuses good plans · `checkPlan` on in-memory plan texts, no git · task 3, in `tests/govkit/plan.test.mjs`.
- The ask on a kit-text plan shows the growth block in words and percent, all kit text and each file, before and after, with the words removed · the owner asked without seeing growth · `planShown` on an in-memory plan with sizes given · task 3, in `tests/govkit/plan.test.mjs`.
- The kit-text requirements are in the inputs and packets of a plan under another capability that names kit text, once, and absent for a plan that names none · the sessions that write and review kit text never see the principles, or every plan gets 2 KB more · one case each in the existing packet fixtures, which already build a plan on a repository · task 4, in `tests/govkit/hand-packets.test.mjs`.
- The size list still matches the text (the existing `tests/govkit/text-limits.test.mjs`, run by the project's check) shows the template got smaller and its limit was lowered; no new test.

### Documentation
> Always filled, so that the plan shows documentation was considered. Only two
> things are documented: the policy or context that shaped or constrained the
> code, and documentation for users. Nothing that can be read from the code.

- `govkit/docs/placement.md` · whoever edits kit text in this repository · policy · "A change that edits the kit": the proof now lives in the plan's "Kit text proof" section (not a placement table in What changes where), the plan check refuses it when missing, and the kit gives the kit-text requirements to every session of such a plan · task 5.
- `govkit/trace.md` · whoever checks which part serves which requirement · policy · the kit-text rows name the trigger, the proof section, the check, the growth in the ask and the served requirements, and no longer the removed local rules · task 5.

### 1. Tell kit text and work out its sizes
Realizes: A change to kit text proves each sentence's place; Whoever changes kit text is given its requirements
Read: `govkit/bin/lib/text-size.mjs`, `tests/govkit/text-limits.test.mjs`, `govkit/bin/lib/deliver.mjs`
Actions: none
- 1.1 `govkit/bin/lib/text-size.mjs`: one exported test says whether a repository path is kit text (a `.md` file under `govkit/` and the kit's cards, rules, records, standards or preamble, from the same folder list `measure` uses) or a folder that holds such files (`govkit/`, `govkit/cards/`); another says whether a repository keeps a size list (`LIST_PATH` there).
- 1.2 `govkit/bin/lib/text-size.mjs`: one exported pure function takes proof rows (file, add or remove, sentence) and each file's text on the default branch, and gives per file the size before, the planned size after and the change, the total, each remove row with its bytes, and the remove rows it cannot find. A remove row is found with line breaks, `> ` quote marks and repeated spaces ignored, `\|` read as a pipe, and `first words … last words` as the span between them.
- 1.3 `tests/govkit/text-limits.test.mjs`: cases for both, including a folder path, a non-`.md` file, a path outside the folders, a file with add and remove rows, a span removal, a sentence wrapped across quoted lines, and a removal not found.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes, with the new cases run.
Where: a worker
Profile: executor: small pure functions with a clear shape, proved by their test.

### 2. The proof section and its condition
Realizes: A change to kit text proves each sentence's place
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/records.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/records/plan.md`, `govkit/text-limits.txt`, `tests/govkit/plan.test.mjs`
Actions: none
- 2.1 `govkit/bin/lib/plan.mjs`: a condition `kit-text` joins the list, and `follows` sets it from a flag the caller passes (as it does for requirement text); "Kit text proof" is a Meaning section, and the parsed plan holds its rows. `plan.mjs` does not import `text-size.mjs`: what it needs of it is passed in by the caller.
- 2.2 `govkit/bin/lib/records.mjs`: where sections are made due for a plan, the flag is taken from the caller, which reads it from the project's repository (`govkit/text-limits.txt` there), never from the kit folder; with no flag given it is false.
- 2.3 `govkit/bin/lib/action.mjs`: every place that works out what is due for a plan passes the same flag.
- 2.4 `govkit/bin/lib/inputs.mjs`: the same, where it works out what is due.
- 2.5 `govkit/bin/lib/hand.mjs`: the same, where it works out what is due.
- 2.6 `govkit/records/plan.md`: the "Kit text proof" section, with the sentences the Meaning's proof table gives and no other, sits after "What changes where" with `When: kit-text`; the opening prose from "Which sections are due …" to "… outside its item." is gone.
- 2.7 `govkit/text-limits.txt`: the plan template's limit is lowered to its new size by `node govkit/bin/text-limits.mjs --lower`; no limit rises.
- 2.8 `tests/govkit/plan.test.mjs`: a plan drafted in a repository with `govkit/text-limits.txt` holds the section; one drafted in a repository without it does not.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/text-limits.test.mjs tests/govkit/record.test.mjs tests/govkit/open.test.mjs` passes: the fixture repositories hold no size list, so their plans are not asked for the section.
Where: a worker
Profile: executor: a new condition beside an existing one, threaded through its callers.

### 3. The check refuses a missing proof, and the ask shows the growth
Realizes: A change to kit text proves each sentence's place
Read: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/text-size.mjs`, `tests/govkit/plan.test.mjs`
Actions: none
- 3.1 `govkit/bin/lib/plan.mjs`: the plan check refuses, naming the file, a plan whose parts or steps name kit text when its proof is missing or "not applicable", when a kit text file it names has no row (a folder part, `govkit/` included, needs a row on a file inside it), when a row names a file that is not kit text, or when a remove row is not found in its file (from what task 1.2 gives, passed in by the caller).
- 3.2 `govkit/bin/lib/plan.mjs`: the asks on a plan (before and after its review, and a small item with its plan) show, for a plan with rows, a block with each file's size before and planned after, the total growth, and each sentence removed to pay for it (file, sentence, bytes), from what the caller gives.
- 3.3 `govkit/bin/lib/action.mjs`: the plan check and the ask are given what task 1.2 works out from each file's text on the default branch, and the check's output lists the sizes.
- 3.4 `govkit/bin/lib/record-cmd.mjs`: `record submit` runs the same check with the same sizes.
- 3.5 `tests/govkit/plan.test.mjs`: the four refusals, a passing plan, and the growth block in the ask with a removed sentence named.
Proof: `node --test tests/govkit/plan.test.mjs` passes, with the new cases run.
Where: a worker
Profile: executor: refusals and a block beside existing ones, proved by in-memory tests.

### 4. The requirements reach every session of a kit-text plan
Realizes: Whoever changes kit text is given its requirements
Read: `govkit/bin/lib/inputs.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit/hand-packets.test.mjs`, `tests/govkit/hand-shared.mjs`
Actions: none
- 4.1 `govkit/bin/lib/inputs.mjs`: for a plan whose parts or steps name kit text, the inputs of planning, plan review, execute and delivery review hold the kit-text requirements from the default branch, under a heading that says why, once, and not when an item already belongs to kit-text.
- 4.2 `govkit/bin/lib/hand.mjs`: the review packets and the task packets hold the same, on the same terms.
- 4.3 `tests/govkit/hand-packets.test.mjs`: a plan under another capability that names a card gets the requirements in its review and task packets; a plan that names no kit text does not.
Proof: `node --test tests/govkit/hand-packets.test.mjs` passes, with the new cases run.
Where: a worker
Profile: executor: one block added at known points, proved by the packet tests.

### 5. Settings and documents follow
Realizes: A change to kit text proves each sentence's place; Whoever changes kit text is given its requirements
Read: `govkit.yaml`, `govkit/docs/placement.md`, `govkit/trace.md`, `govkit/design.md`
Actions: none
- 5.1 `govkit.yaml`: the three local rules about kit text are gone; the `actions` key goes too if nothing is left under it.
- 5.2 `govkit/docs/placement.md`: "A change that edits the kit" says what the kit now asks for, checks and serves, as Documentation gives it; nothing restates the requirement.
- 5.3 `govkit/trace.md`: the kit-text rows name the parts that carry the two new requirements, and no longer the removed local rules.
Proof: `node govkit/bin/check-cards.mjs` exits 0, and `grep -c "placement guide" govkit.yaml` prints 0.
Where: a worker
Profile: strong-architect: final wording of documents agents act on.

### 6. The ask shows words and percent, not bytes
Realizes: A change to kit text proves each sentence's place
Read: `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/plan.test.mjs`
Actions: none
- 6.1 `govkit/bin/lib/text-size.mjs`: the function of task 1.2 also gives words (runs of characters between spaces) wherever it gives bytes: each file before and planned after, the total, and each remove row; and it takes, as an optional input, the words of all kit text on the default branch, from which it gives that total before and planned after.
- 6.2 `govkit/bin/lib/action.mjs`: the proof sizes are given the words of every kit text file on the default branch (the paths at that ref that task 1.1's test calls kit text).
- 6.3 `govkit/bin/lib/plan.mjs`: the growth block in the asks shows no bytes: all kit text in words now and planned after, with the change in words and as a percent to one decimal; each file the same; each removed sentence with its words. The check's output line for the planner keeps bytes.
- 6.4 `tests/govkit/text-limits.test.mjs`: words counted for a file, a removal and the whole of kit text.
- 6.5 `tests/govkit/plan.test.mjs`: the growth block shows words and a percent, and the word "bytes" nowhere.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/plan.test.mjs` passes, with the new cases run.
Where: a worker
Profile: executor: a second unit beside the existing one, proved by in-memory tests.
