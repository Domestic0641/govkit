# What every record asks for

Generated from the templates in `govkit/records/` on 2026-12-07 (regenerate with the templates). For reading, not for editing: change the template, not this file.

How to read it: each **bold line** is a section or field of the record. The text under it is the instruction the agent is given when the record is created, and again whenever that part is missing or wrong. "(written by the command)" means the agent does not fill it.

A line "Due only when …" under a section gives the condition its template carries (`> When: …`): the section is drafted, asked for and required only for work whose ratings meet it (rule `ratings`). A plan with a `Review:` line and no ratings is asked for every section.

## Item (what the owner wants)

Template: `govkit/records/items.md`

### Entry: item

**<title: a plain outcome in under twelve words>**

**Why**

What is wrong today, in the owner's terms, in at most two short sentences (about 60 words). What the owner wants instead belongs under What changes. Any section may be answered "not applicable: <why>".

**Contributes to**

One bullet for each capability the item touches, named as in its Capability section: `- <capability>: <what this item does for that capability's purpose, one sentence>`. Then one Objective bullet: `- Objective: <an objective the owner has stated for the project (its rules file or the owner's words), and how this item serves it>`. The project's objectives are in its own `AGENTS.md`.

**What changes**

Three to five bullets in plain words, with no file or function names: what will be true when it is delivered, in the owner's terms. An item says what is wanted, never how it will be built.

**Why this is the least**

One or two plain sentences: why this is the least that does what is wanted, and what a smaller version would leave undone. The owner sees it when asked to approve the item.

**You will see**

One to three bullets: what the owner can look at or do to know it works.

**Not included**

What a reader might expect that this item does not do, one bullet each.

**Depends on**

"none", or one line for each item that must be delivered first: `- <id>: <the reason>` (backticks round the id are fine).

**Capability: <name>**

One section for each capability the item touches; each of the three groups below may be left out. When the item changes the project and no requirement of a capability it serves (it changes only how something is built, tested or described), the section holds the one line `No requirement changes: <why>` and no group below; it still names the capability, and the item's Contributes to has its bullet. The owner accepts a change against the scenarios of the requirements an item adds or changes. A scenario has a short name, one `- WHEN` line and one or more `- THEN` lines; its name is unique within its requirement and has no colon. A requirement is one plain sentence: what will be true; it holds no design choice. Offer concrete scenarios, the edge cases the research found among them, and ask the owner which are right, wrong or missing. A changed requirement is written whole, as it will read, with every scenario.

**Added requirements**

An added requirement takes no number: write `#### Requirement: <name>`, not `(R<n>)`. The number is given when the change is accepted.

**Requirement: <name>**

- `<One plain sentence: what will be true.>`
**Scenario: <short name>**

- `- WHEN <a situation>`
- `- THEN <what happens>`
**Changed requirements**

**Requirement: <name> (R<n>)**

- `<The requirement as it will read, whole: its sentence and every scenario.>`
**Scenario: <short name>**

- `- WHEN <a situation>`
- `- THEN <what happens>`
**Removed requirements**

**Requirement: <name> (R<n>)**

- `Because <the reason>.`
**Follow-ups taken up**

Each follow-up this item answers, by id. Or "none".

**Record**

- `- <header, as `header.md`; `summary` and `authority` are written by the`
- `command: the summary from the title, the authority from the route>`
- `- status: <wanted | dropped>`
- `- note: <dropped: the owner's words>`
## Capability: purpose and requirements

Template: `govkit/records/capability.md`

### Entry: purpose

**<capability name>**

**Purpose**

One bullet for each field, a bold label then the text: What it is: one or two sentences. Why it exists: the owner's objective it serves. Who uses it, and for what: the intended use. Scope: what it covers, then what it leaves out, after a slash. Success: how the owner will know the capability is succeeding, at the highest level. Any section may be answered "not applicable: <why>".

- `- **What it is:** <one or two sentences>`
- `- **Why it exists:** <the owner's objective it serves>`
- `- **Who uses it, and for what:** <the intended use>`
- `- **Scope:** <what it covers> / <what it leaves out>`
- `- **Success:** <how the owner will know the capability is succeeding>`
**Record**

- `- <header, as `header.md`; leave `summary` empty; the command writes it`
- `(the "What it is" text) and `authority` (from the route)>`
### Entry: requirements

**<capability name>**

**Requirements**

(written by the command) Written by completion when the owner accepts a change: the requirement changes of the items delivered. A requirement's number never changes and is never reused.

**Requirement: <name> (R<n>)**

- `<One plain sentence: what is true. Not how it is built.>`
**Scenario: <short name>**

- `- WHEN <a situation>`
- `- THEN <what happens>`
**Scenario: <another short name, an edge case among them>**

- `- WHEN <another situation>`
- `- THEN <what happens>`
- `(plan `<name>`)`
## Research

Template: `govkit/records/research.md`

### Entry: question

- `<header, as `header.md`; `summary` is the question in one line>`
- `concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>`
- `status: open (written by the command)`
**Question**

The question, and the decision it serves: what will be decided differently depending on the answer. Written after the owner has said what is wanted. The first question is always: which repository surfaces relate to this work? A question a report already answers for the present commit is cited, not asked again. One question is one entry. Several questions are several entries in the draft file: a blank line, a line `---`, a blank line, then the next question with its own header. Any section may be answered "not applicable: <why>".

**Where to look**

The repository and the project's own evidence (logs, measurements, check results, records) are always covered. A question whose answer they give needs only a short note of what was looked at and found. How far the answer goes beyond them follows the lower of the work's ratings for openness and risk (rule `research`): at middle a short look for the established practice, at high the alternatives compared from outside sources, or new evidence. Prefer current primary sources, and record each with its locator and date.

**Budget and stop**

How much effort the answer is worth, and when to stop: when the answer is firm enough for the decision, when the budget is spent, or when more looking is unlikely to change the decision. A small task needs little; a task with real choices (see "Where to look") needs enough outside reading to name the options. Research that is short still covers every part of the repository the recommendation touches.

**Handed to**

Answered here, or handed to a worker: which, and why.

### Entry: report

- `<header, as `header.md`; `summary` is the answer in one line>`
- `concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>`
- `answers: <question entry numbers> (written by the command for a handed report)`
- `outcome: <answered | stopped at the budget | blocked>`
**Answer**

The answer to each question. What was observed and what was inferred, kept apart. Confidence and limits. Any section may be answered "not applicable: <why>".

**Repository surfaces**

Every related surface found: code, tests, configuration, documents, records, other capabilities, open plans. For each: the path from the repository's top folder in backticks, what it shows, how it relates to the question, and one mark: `exists`, `exists but not used`, or `missing`. "None found" is an answer, with where was searched.

**External sources**

Each source with its locator, its date or version, and what it showed. For a task with real choices, also the options found. Or "none needed", when the repository answers the question.

**What this changes**

What the answer rules in or out for the purpose, the wanted items or the meaning.

**Not checked**

What was left unread or untested, and why.

**Supersedes**

An earlier report this one overturns, and the finding overturned. Or "none".

### Entry: note

- `<header, as `header.md`; `summary` is the answer in one line>`
- `concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>`
**Question**

The question, and the decision it serves. One or two lines. Any section may be answered "not applicable: <why>".

**What was read**

The code, tests and records read: each path from the repository's top folder in backticks. One or two lines.

**Answer**

What the repository shows, and how sure that is. One or two lines.

## Governance ledger (approvals before a plan exists)

Template: `govkit/records/governance-ledger.md`

### Entry: approval

- `<header, as `header.md`; `authority` is written by the command from the`
- `route>`
- `concerns: <the capabilities and items this approval covers, by name and id> (written by the command)`
- `checked: <time of the check> (written by the command)`
- `recorded: <time the route recorded the entry> (written by the command)`
**Approved**

(written by the command) Each purpose and each item drafted, by name or id, new or changed. The text approved is the text of those files at this commit; it is not repeated here. The command fills it from the drafts.

**Shown to the owner**

(written by the command) Written by the command from the items and purposes and the "What comes next" section: the Phase 1 ratings for what starts now, each with its reason, each item as a block, a new capability explained once, and "If you say yes". It ends with the way the work will go, for the item to begin on, and when the owner is next asked or told: done in place by this session, simple work, or work beyond simple that is asked on its plan before the review (a design choice) or after it (none). For simple work and work done in place it is the one ask the work gets: the item to begin on is shown whole, with each known action that needs a yes, and no plan and no tasks. Leave it as the template gives it; whatever is written here is replaced. The owner is shown this text, and the check fingerprints its inputs.

**Actions that need a yes**

Optional. List each known action needing the owner’s yes and where; leave empty if none is known. The ask includes each listed action.

**What it serves**

Due only when the work is on the simple path.

The capability the item serves, in one line. Then each open follow-up for that capability, read: taken up by the item, left or not applicable; or "none open".

**How it was worked out**

Due only when the work is beyond the simple path.

The request in the owner's words, and the points the conversation settled: what was proposed and changed, and what the owner ruled out.

**Research relied on**

Due only when the work is beyond the simple path.

Each research entry the intent rests on, by number, with the one thing in it that shaped the intent or ruled something out. Or "none needed: <why>".

**Capabilities and overlaps**

Due only when the work is beyond the simple path.

Why each requirement belongs to the capability it is in. Only the capabilities the request needs: an existing one when its purpose fits, a new one only when none fits, with one line each on what it covers and leaves out, and which is existing and which is new. Each overlap with another item or an open plan: taken in, kept apart (name the boundary), or sent on as a follow-up. Or "none found". Judge it by the rule `capabilities` (`govkit rule capabilities`).

**Why these items**

Due only when the work is beyond the simple path.

Why each item is needed, and why no two can be one. The fewest items that deliver what the owner wants, each one outcome the owner would accept on its own.

**What comes next**

Due only when the work is beyond the simple path.

The recommendation, which is printed last in the text the owner is shown: the item or items to work on next, and why. Also what each item depends on, or that nothing depends on anything, and what the owner said matters most.

**Follow-ups read**

Due only when the work is beyond the simple path.

Each open follow-up for these capabilities, read: taken up (by which item), left or not applicable. The command writes "none open" when none is open; answer it when some is.

### Entry: review

- `<header, as `header.md`>`
- `reviewer: <independent> · <model>`
- `concerns: <the capabilities and items reviewed>`
**What was reviewed**

The purposes and items, the research they cite and the approval entry. Any section may be answered "not applicable: <why>".

**Research sufficient**

Is there enough research and evidence to support this intent?

**Sound and minimal**

Does it serve the owner's request? Could fewer items deliver it? Is each requirement in the right capability, and are its scenarios complete?

**Findings**

One line each, or "none": `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. A line that does not touch the meaning and is harmless if left to the executor is a note: `- [note] <the claim> · evidence: <where>`.

### Entry: withdrawn

- `<header, as `header.md`; the command writes the whole entry when the owner`
- `withdraws an open plan: `authority` holds the owner's words, `summary` the`
- `plan and whether its branch was removed>`
- `concerns: <the items the plan was for>`
**What was withdrawn**

(written by the command) Any section may be answered "not applicable: <why>". The plan and its items. With nothing committed on the change's branch, the command removes the branch, its worktree, its drafts and its workspaces; a branch that holds commits is kept. Written by the command.

## Plan

Template: `govkit/records/plan.md`

### Entry: meaning

Items: the ids of the items this plan delivers, written by the command. One item is the default; several only when the owner says so or they cannot be delivered apart. Risk, Openness, Reach: the three ratings of the work (rule `ratings`), each `low`, `middle` or `high`, with one line of reason. Phase 1 ratings stay `(first guess)` until made firm, which is due before the plan is recorded or put to the owner. They decide the way the work goes, the plan review, how far research goes and who checks the result. Due for simple work and for work beyond it. The owner sees them and may change one with a word (`govkit level`). Risk: can it be undone, would a mistake show at once, how much do the objectives stand to gain or lose; the worst answer. Openness: how many workable answers the problem allows, as the owner brought it. Reach: how many parts in use, depending on each other, the work touches.

- `Items: <item id>[, <item id>]`
- `Risk: <low | middle | high> (first guess): <one line: why it is rated so>`
- `Openness: <low | middle | high> (first guess): <one line: why it is rated so>`
- `Reach: <low | middle | high> (first guess): <one line: why it is rated so>`
**Executive summary**

Due only when the work is beyond the simple path.

Short bullets, one plain sentence each: what will be built, what each item adds, what it does in practice, what is left out. It is what the owner reviews and approves, before the plan review or after it as the way the work goes gives; the rest of the Meaning is what it rests on. Any section may be answered "not applicable: <why>".

- `- <what the owner reviews and approves, one plain sentence>`
**Parts affected**

Due for simple work and for work beyond it, and written before the tasks. One bullet for each part of the repository the work affects: its path in backticks (a folder ends in `/`; `new: dir/file.ext` for a part the work creates), what changes there, and what uses it. The last bullet names the project's own evidence that was read (logs, measurements, check results, records), or says that none bears on the work. A task may touch only a file inside a listed part. Reach is rated from this list.

- `- `<path>`: <what changes there> · used by: <what uses it>`
- `- Evidence read: <the project's own evidence that was read, or "none bears on this work", with the reason>`
**Actions that need a yes**

Due for simple work and for work beyond it. One bullet for each action on the list that always needs the owner's words (rule `always`, rule 1; `govkit rule always`, plus any the project adds under "Actions that always need a yes" in its own agent rules) that the work needs: what it is, where it happens and why the work needs it. Or `- none`, with the reason. The merge and push under the project's publishing setting are not listed. It is part of what the owner approves, so a change to it needs their yes again; a task takes only the actions listed here.

- `- <the action: what it is, where it happens, why the work needs it>`
**What changes where**

Due only when the work is beyond the simple path.

Optional. The concrete thing the owner is most likely to correct later: a table or an outline of what changes where, an interface, a schema. Not a description of it, and it need not repeat the paths of Parts affected. With none, answer "not applicable: <why>".

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |
**Simpler alternatives considered**

Due only when the work is beyond the simple path.

One to three bullets, each a simpler way that was weighed and why it was not chosen; or one bullet saying this is the simplest way, and why. The owner sees it.

- `- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>`
**Decisions**

Due only when the work is beyond the simple path.

Each decision that shapes how it is built, with its choice, its reason and what was rejected. A decision that is the owner's to make carries one more line, first: `- **Ask:** <the question, in the owner's words>`. The ask on the plan opens with each decision that has it: the question, the choice recommended, what was rejected and the reason. Leave the line out of a decision that is the planner's; such a decision stays in the plan.

**<decision>**

- `- **Choice:** <what was chosen>`
- `- **Why:** <why>`
- `- **Rejected:** <the alternative, and why not>`
**Risks and assumptions**

Due only when the work is beyond the simple path.

One bullet each: `Assumes: <what is taken as true>`, ending with `(checked: <how>)` or `(not checked)`, and `Risk: <what could go wrong> → <what limits the damage>`; or "none", with the reason. The owner sees it.

- `- Assumes: <what is taken as true> (checked: <how> | not checked)`
- `- Risk: <what could go wrong> → <what limits the damage>`
**How each scenario is shown**

Due only when the work is beyond the simple path.

One row for each scenario the items add or change. The command wrote the first three cells (Item, Requirement, Scenario); leave them. Fill the other two in every row: "What the owner will see" in the owner's terms, naming no test, file or command, and "Confirmed by": `owner` (the owner looks at or runs something) or `proof` (a test or check shows it). The scenarios the owner would notice in practice are `owner`.

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| <item id> | <requirement name> | <scenario name> | <what the owner will see> | <owner or proof> |
**Not included**

Due only when the work is beyond the simple path.

What this change will not do; each boundary with another item or an open plan.

- `- <what this change will not do>`
**Research relied on**

Due only when the work is beyond the simple path.

The research entries the Meaning rests on, as `#n` each with the one thing it settled; or "none needed", with the reason.

- `- <`#n` and the one thing it settled; or "none needed", with the reason>`
### Entry: tasks

**Tasks**

The tests, the documentation, then the tasks. When they are written follows the way the work goes. For work with a design choice (openness middle or high): after the owner's approval of the Meaning, before the plan review. For work with no design choice (openness low): before the plan review, which comes before the owner is asked. For simple work: after the owner's yes to what is wanted, with no Tests or Documentation block (a test or a document it needs is a step of a task), and nothing in them goes outside the item. Read the code each task changes, at the current commit, before writing it. Hand a task whose feasibility is unclear to a research worker (`govkit hand --unit research`). Add no decision about the meaning and omit none. A task states outcomes. Each step names one file and says what becomes true there; a step with no file says `(no file)`. Do not prescribe wording: the task writes it. A task of more than about eight steps is two tasks. Each task traces to a requirement of the items.

**Tests**

Due only when the work is beyond the simple path.

Always filled, so that the plan shows tests were considered: "none", with the reason (what proves the change instead); or, for each test added or changed, the behaviour it protects, the risk that could break it, why this is the cheapest test that shows it, and the task that writes it. A test earns its cost: keep it only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method; prior cost, apparent rigor or test count never justify keeping one. A materially expensive group also states its distinct value, when it runs, and the condition for narrowing or retiring it (`govkit standard testing`).

- `- <"none", with the reason: what proves the change instead>`
- `- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>`
**Documentation**

Due only when the work is beyond the simple path.

Always filled, so that the plan shows documentation was considered. Only two things are documented: the policy or context that shaped or constrained the code, and documentation for users. Nothing that can be read from the code.

- `- <"none", with the reason>`
- `- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>`
**<n>. <task>**

Realizes: the names of the requirements it realizes, copied exactly, separated by semicolons. The draft lists the names of the items' requirements; some task names each of them. Read: the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite. Write each path in backticks, relative to the top folder: `dir/file.ext`. For a file the task creates, write `new: dir/file.ext`. Steps: `<n>.<m> <file>: <what becomes true there>`, numbered in order; the file is written the same way as in Read, or `(no file)`. Proof: one named test or one short check, and its expected result. A proof is small: the delivery review can run it once within two minutes. A suite or a long job is not a proof, and a plan that gives one has a finding. Where: `a worker` is the default, and simple work is always done by a worker. Say `here` only for other work, and only for a small, bounded, low-risk edit that is cheaper to do in the planning session, and say why it is small enough. The test is what it costs in money and in the planning session's context: will the tasks crowd that context, or is starting a worker for one small correction wasteful. A task done here means a fresh session reviews the delivery, or the owner says the planner may. A task handed to a worker lets the planning session review it.

- `Realizes: <the names of the requirements it realizes, separated by semicolons>`
- `Read: <the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite>`
- `- <n>.1 <file>: <what becomes true there>`
- `- <n>.2 (no file): <what becomes true>`
- `Proof: <one named test or one short check, and its expected result>`
- `Where: <a worker, or here: why it is small enough to do in the planning session>`
## Plan ledger (approval, reviews, evidence, completion)

Template: `govkit/records/plan-ledger.md`

### Entry: approval

- `<header, as `header.md`; `authority` is written by the command from the`
- `route. For a first approval write nothing else: the command fills the entry`
- `from the plan>`
- `summary: <the first bullet of the Executive summary> (written by the command)`
- `approved: <meaning | revised meaning | what is wanted> (written by the command)`
- `re-check: <for a revised meaning only: "in context: " and the findings the revision answers (the default); or "fresh reviewer: " and why (over half the meaning replaced, or the revision goes beyond what the findings asked). The owner is shown it and may change it>`
- `checked: <time of the check> (written by the command)`
- `recorded: <time the route recorded the entry> (written by the command)`
**Approved**

(written by the command) What the owner approved, as the `approved:` line names it. The text is not repeated here. The command fills it. `meaning` or `revised meaning`: the Meaning part of the plan at this commit, for the items it names. For a plan with no design choice it is the plan as reviewed, approved after its review. `what is wanted`: the items, as the ask about what is wanted showed them. It stands for simple work and for work done in place. The owner was not shown the plan, and the entry is no approval of its Meaning or its tasks.

**Shown to the owner**

(written by the command) Written by the command: the ask as the owner saw it, which differs by the way the work goes. A plan with a design choice, asked before its review: the decisions that are the owner's, when the plan has any; how it will be built (the summary bullets); the What changes where table when it has one; the three ratings with a line of reason each and "After your yes: …" (a plan with a Review line shows how it is reviewed instead); and "If you say yes". A plan with no design choice, asked after its review: the same, and before the choice what the review found and what was done about each point. Simple work and work done in place: the ask about what is wanted. It holds the item whole (why it is the least, and the exact text of any requirement it changes), the Phase 1 ratings with reasons, each known action that needs a yes, and the way the work goes; it holds no parts and no tasks. The owner is shown this text, and the check fingerprints it, the ratings too.

**What changed**

The command writes it: "first approval", or for a revised meaning the parts of the Meaning that changed. For a revised meaning add the finding that caused it, and fill the `re-check:` line above. Any section may be answered "not applicable: <why>".

**Follow-ups read**

(written by the command) Each open follow-up that bears on these items: taken up, left or not applicable. Or "none open". The command fills it.

### Entry: plan-review

- `<header, as `header.md`; `base` is the commit reviewed, written by the`
- `command>`
- `reviewer: written by the command: "same context" or "independent", and the model (do not type it; the command overwrites it)`
- `level: <check | review | challenge>`
- `meaning-unchanged: <yes, no, or "wording: " and the reason: whether the Meaning is as the route plan written last recorded it, approved by the owner or not yet> (written by the command)`
**Read**

What was read, in one or two lines: the commit, and the capabilities the change touches with their requirements, the purposes, items, research, Meaning and Tasks the review relied on. The command wrote the commit and the inputs it printed; add what else you read. A plan with no design choice is reviewed before the owner has approved it, and the inputs say so: read the same things and judge it the same way, and read nothing in it as approved. Any section may be answered "not applicable: <why>".

**Do the tasks carry the whole meaning and nothing more?**

Level check. Each scenario of the items has a task that delivers it. Parts affected lists every part the work touches: each file a task changes is in it or in a listed folder (a plan with a Review line has no such list). The files and entries the tasks name exist. A cheap executor can do each task as written from the repository alone. Each proof would show what it claims and is one named test or one short check (a suite or a long job is a finding). Run no test: judge a proof's size by reading it. Each Where line that keeps a task here is right: the task is a small, bounded, low-risk edit. Say what you checked and what it showed, or point to a finding ("see finding 2").

**Are the Tests and Documentation sections sound?**

Level check. The plan's Tests and Documentation sections are sound, and each document names its file, its reader and its point. Say what you checked and what it showed.

**Are the stated risks true, and what was left out?**

Level review. Test each risk and assumption the plan states: is the assumption true, and is the damage limited as the plan claims? Name one the plan leaves out, or say why there is none. The research covers every repository surface the meaning touches: check it against the repository itself, not only against the report.

**Can the tasks deliver the meaning and serve the purposes?**

Level review. The tasks can deliver the meaning. The meaning delivers its items and serves their purposes. Every requirement of the capabilities the change touches stays true, or the items change it. Say what you read and what it showed.

**Is the research enough to judge the approach?**

Due only when the work's openness is rated middle or high.

Level challenge. Say whether the research is enough to judge the approach and its alternatives, and what it rests on. If it is not, the finding is the question that must be answered first, not an opinion. Every decision and claim in the meaning rests on a report, and no question that mattered was left unasked.

**Is there a better way the plan did not list?**

Due only when the work's openness is rated middle or high.

Level challenge. Test the plan's "Simpler alternatives considered". Look for a simpler or better way that was not listed, or say why none exists, and say what would make the approach fail. You may read the code and look things up; say what you read. Write each alternative under Findings too: as a note, or as an open line when it should change the work.

**Is the plan's level right?**

The three ratings (risk, openness and reach), each with its reason, are right for this change: rate the work yourself by the rule `ratings`, and say for each what you weighed and whether you agree. A rating that is too low is a finding that touches the meaning. For a plan with a Review line, judge the level on it and the reason under Why instead; a level that is too light is a finding that touches the meaning.

**What could be improved**

Anything you noticed that could improve the project or the way it works. Offer each one as a follow-up with `govkit follow-up add` (or the draft form, `govkit record new <plan> follow-up`) and name it here by its id. Or "none". A worker does not run the command: it writes one bullet for each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an offered follow-up when the result is taken.

**Findings**

One line each, or "none": `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. A line that does not touch the meaning and is harmless if left to the executor is a note: `- [note] <the claim> · evidence: <where>`. Notes alone allow the route `passed`. Work that belongs to other work is a follow-up, not a finding. A correction that changed the meaning is a finding that touches the meaning.

### made by `govkit start delivery-review`

- `<header, as the entry above, with `reviewer: same context · <model>`>`
**What was corrected**

What the planner changed since the last review, and the finding that caused it. Any section may be answered "not applicable: <why>".

**Checked against**

What the corrected text was read against: the finding, the commit, the parts of the plan the correction touches.

**Findings**

One line each, or "none": `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. A line that does not touch the meaning and is harmless if left to the executor is a note: `- [note] <the claim> · evidence: <where>`.

### Entry: evidence

- `<header, as `header.md`; `base` is the commit at the start, written by the`
- `command. One entry for each task. Several entries in one draft are separated by a line `---` with a`
- `blank line on each side>`
- `task: <the task's number in the plan>`
- `outcome: <done | partly done | blocked>`
- `worker: <the hand that did the tasks, with its model; the command wrote "this session": change it when a worker did them>`
**Done**

What was changed, and where. For a document, its file, its reader and the point it makes (rule `documentation`: `govkit standard documentation`). Any section may be answered "not applicable: <why>".

**Proof observed**

The check that was run and its actual result, ending in one word: `passed`; `not applicable`, with the reason; `not verified`, with the reason; or `waived`, with the owner's words. A check that was skipped or could not run is `not verified`, never `passed`.

**Differs from the task**

How and why, or "no". A planner's correction of a planned test or proof, and any other detail that had to change, goes here: the delivery review judges it. Neither is a change of meaning, and neither is put to the owner. A split of the tasks among workers is explained here. On a corrected delivery each corrected task gets a new entry, with outcome `done`, which says which proofs to run again.

**What could be improved**

Anything you noticed that could improve the project or the way it works. Offer each one as a follow-up with `govkit follow-up add` (or the draft form, `govkit record new <plan> follow-up`) and name it here by its id. Or "none". A worker does not run the command: it writes one bullet for each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an offered follow-up when the result is taken.

**Findings**

One line each, or "none": `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. A line that does not touch the meaning and is harmless if left to the executor is a note: `- [note] <the claim> · evidence: <where>`. Work that belongs elsewhere is a follow-up, not a finding.

### Entry: delivery-review

- `<header, as `header.md`; `base` is the commit reviewed, written by the`
- `command. The start prints every changed file with the task that names it,`
- `or "no task">`
- `reviewer: written by the command: "same context" or "independent", and the model (do not type it; the command overwrites it)`
**Proofs run**

(written by the command) Written by the command from `govkit deliver-check`: for each task, the proof's command, its exit code, seconds and last lines. A Proof that is not a command is listed as "observation: not run by the command". A failing proof is a finding; so is a hang (stopped at the ceiling). A run that took longer than expected but passed is noted, not a finding. You run no test: this is the proof of record.

**Mechanical check**

(written by the command) Written by the command: the size, the files no step names, the evidence that differs from the task, the project check, the `Checked on` line (the code and default branch the check passed on; leave it as written) and the `flags:` line. Judge each flag.

**What was read and what the check flagged?**

The mechanical check above, the plan, the evidence entries, and the list of every changed file with the task that names it. Say what you read and what the check flagged. Any section may be answered "not applicable: <why>".

**Is each task delivered as planned?**

Read the diff task by task. The proof's result in the mechanical check shows what the task claims. Run no test. The worker's evidence is its account, not the proof. A failing proof is a finding; a run stopped at the limit is a finding that the proof is too slow; a proof that is an observation is judged from what it names.

**Did anything unplanned change?**

Every changed file no task names is explained, and each other change is inside its task.

**Does the result stay within its listed parts, its ratings and every requirement the item did not name?**

Due only when the work is on the simple path.

The owner approved the item and saw no parts and no tasks, so judge in this order:

1. The result is what the item asks for and nothing more: it does what the item says changes, and nothing the item lists as not included. A result outside the item is a finding, also where a task asked for it.
2. The planner's tasks and its Parts affected stayed inside that item. A task or a listed part the item does not call for is a finding against the plan, whatever was built from it.
3. Every changed file is in the plan's Parts affected, the work is still as its ratings say (nothing raised its risk, openness or reach), and it makes untrue no requirement the item did not name.

Say what you checked for each and what it showed.

**Were the planned tests and documents made?**

Due only when the work is beyond the simple path.

Each planned test was written and run. Each document makes its planned point to its reader and is true of what was built.

**Is each scenario shown by evidence?**

Due only when the work is beyond the simple path, or the item holds requirement text.

Each scenario of the requirements the items add or change is shown by evidence, and the Delivered text the plan proposes is true of what was built. For each scenario the plan has the owner confirm, add a line `To check: <what to look at or run, and what they should see>`.

**What could be improved**

Anything you noticed that could improve the project or the way it works. Offer each one as a follow-up with `govkit follow-up add` (or the draft form, `govkit record new <plan> follow-up`) and name it here by its id. Or "none". A worker does not run the command: it writes one bullet for each, `- <summary> · why: … · seen: … · for: <capability>`, and the command files each as an offered follow-up when the result is taken.

**Findings**

One line each, or "none": `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. A line that does not touch the meaning and is harmless if left to the executor is a note: `- [note] <the claim> · evidence: <where>`. Notes alone allow the route `passed`. Work that belongs to other work is a follow-up, not a finding. A correction that changed the meaning is a finding that touches the meaning.

### Entry: owner-answer

- `<header, as `header.md`; the command writes the whole entry when the owner`
- `answers at the third round of findings, or gives words on a route that`
- `needs no owner: `authority` holds the owner's words, `summary` says how many`
- `rounds they answer, and `route` is the route they were given on>`
**Rounds answered**

(written by the command) Any section may be answered "not applicable: <why>". The entries with the route findings or blocked since the owner's last words, which these words answer. The count of rounds starts again from this entry. For words on a route that needs none, "none", and the count does not restart. Written by the command.

### Entry: completion

- `<header, as `header.md`; `authority` is written by the command from the`
- `route>`
- `summary: <accepted or not accepted, and the Executive summary's first bullet; for work done in place, "accepted, done in place" and the plan's name> (written by the command)`
- `outcome: <accepted | not accepted> (written by the command)`
**Scenarios**

The command wrote one line for each scenario of each requirement the items add or change, with who confirms it. After `observed:` on an `owner` row, write what the owner said they saw, in their words; or, if they accepted without looking, `not observed: <the owner's words accepting>`. A `proof` row already names the proof the plan gives for it (`accepted on the proof: <the proof>`); change it if another test or check showed it. The check lists the rows. Work done in place changes no requirement: the command writes "not applicable", and asks nothing here or in the sections below. Any section may be answered "not applicable: <why>".

**Waived**

Each requirement the owner set aside for this change, with their words. The command wrote "none"; replace it when there is one. A scenario the owner accepted without looking is not a waiver: write it as `not observed: <their words>` on its row under Scenarios.

**Follow-ups raised**

Each follow-up this change raised, with its target and its status. The command wrote "none"; replace it when there is one.

**Not accepted**

The owner's reasons, one line each: `- [open] <the claim> · evidence: <where> · touches: <purpose | wanted items | meaning | tasks | delivery>`. The command wrote "none" for an acceptance; replace it with the reasons when the owner does not accept.

**Integrated**

(written by the command) Written by the command: the commit merged, the requirements added, changed and removed in each capability, and the items delivered. For work done in place it says so, with the files changed and what the look recorded in Phase 1, the kit's check of the files and the project's check showed. The entry arrives on the default branch in the merge commit itself.

## Follow-up

Template: `govkit/records/follow-ups.md`

### Entry: follow-up

**<the follow-up in one line>**

**Why it matters**

How this bears on the target's purpose or requirements, a wanted item or a plan. Write what the reader at the target will need and no more. In the short form, `--why` is one line, without `<` or `>`. Any section may be answered "not applicable: <why>".

**What was seen**

What happened, with links to the commit, file or entry that shows it. Point to the evidence; do not copy it.

**Owner's words**

(written by the command) What the owner said about it, quoted, from `--owner` when the owner raised it; else "none yet".

**Possible approach**

A likely cause or a possible fix, as advice to whoever takes it up. Or "none".

**Not checked**

What was not looked at, or "nothing".

**Record**

- `- <header, as `header.md`; `summary` is the follow-up in one line>`
- `- for: <the capability that is the target, or "new" when no capability covers it>`
- `- seen-in: <plan, or "direct work">`
- `- project: <the project it came from, when it was filed from another project; else "none">`
- `- status: <offered | open | dropped | taken | done>`
- `- note: <dropped: the owner said no; their words. done: how it was done or overtaken. taken: the wanted item that took it.>`
## Header (fields every entry carries)

Template: `govkit/records/header.md`

